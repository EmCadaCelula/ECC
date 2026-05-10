import { beforeEach, describe, expect, it, vi } from "vitest";

// Capture parameters passed into stripe.checkout.sessions.create
const sessionsCreate = vi.fn();

vi.mock("./_core/stripe", () => ({
  isStripeConfigured: () => true,
  getStripe: () => ({
    checkout: {
      sessions: {
        create: sessionsCreate,
      },
    },
  }),
}));

vi.mock("./db", async () => {
  const actual = await vi.importActual<typeof import("./db")>("./db");
  return {
    ...actual,
    insertPreorder: vi.fn().mockResolvedValue(7),
    attachStripeSessionToPreorder: vi.fn().mockResolvedValue(undefined),
  };
});

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

import type { TrpcContext } from "./_core/context";
import { appRouter } from "./routers";

function createCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: { host: "localhost" } } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as unknown as TrpcContext["res"],
  };
}

describe("preorders.createCheckoutSession", () => {
  beforeEach(() => {
    sessionsCreate.mockReset();
  });

  it("creates a Stripe Checkout Session with PT locale, multibanco and metadata", async () => {
    sessionsCreate.mockResolvedValueOnce({
      id: "cs_test_abc123",
      url: "https://checkout.stripe.com/c/pay/cs_test_abc123",
    });

    const caller = appRouter.createCaller(createCtx());
    const result = await caller.preorders.createCheckoutSession({
      preorderId: 7,
      name: "Maria Silva",
      email: "maria@example.com",
      format: "pack",
      quantity: 1,
      delivery: "ctt",
      origin: "https://emcadacelula.test",
    });

    expect(result.success).toBe(true);
    expect(result.checkoutUrl).toContain("checkout.stripe.com");
    expect(result.sessionId).toBe("cs_test_abc123");

    expect(sessionsCreate).toHaveBeenCalledTimes(1);
    const arg = sessionsCreate.mock.calls[0][0];

    // Currency, locale, prefilled email
    expect(arg.locale).toBe("pt");
    expect(arg.customer_email).toBe("maria@example.com");
    expect(arg.line_items[0].price_data.currency).toBe("eur");

    // Linkable metadata for the webhook
    expect(arg.client_reference_id).toBe("7");
    expect(arg.metadata.preorder_id).toBe("7");
    expect(arg.metadata.customer_email).toBe("maria@example.com");
    expect(arg.metadata.format).toBe("pack");

    // Methods include card and multibanco for PT customers
    expect(arg.payment_method_types).toContain("card");
    expect(arg.payment_method_types).toContain("multibanco");

    // Success URL contains the {CHECKOUT_SESSION_ID} placeholder so we can
    // resolve the session on success.
    expect(arg.success_url).toContain("{CHECKOUT_SESSION_ID}");
    expect(arg.cancel_url).toContain("preorder=7");

    // Shipping line item is added for CTT delivery + physical book.
    expect(arg.line_items.length).toBe(2);
    expect(arg.line_items[1].price_data.product_data.name).toMatch(/CTT/i);
  });

  it("does not add shipping line item when delivery is doc79 pickup", async () => {
    sessionsCreate.mockResolvedValueOnce({
      id: "cs_test_pickup",
      url: "https://checkout.stripe.com/c/pay/cs_test_pickup",
    });

    const caller = appRouter.createCaller(createCtx());
    await caller.preorders.createCheckoutSession({
      preorderId: 7,
      name: "João Santos",
      email: "joao@example.com",
      format: "livro",
      quantity: 2,
      delivery: "doc79",
      origin: "https://emcadacelula.test",
    });

    const arg = sessionsCreate.mock.calls[0][0];
    expect(arg.line_items.length).toBe(1);
    expect(arg.line_items[0].quantity).toBe(2);
  });

  it("rejects invalid origin URLs", async () => {
    const caller = appRouter.createCaller(createCtx());
    await expect(
      caller.preorders.createCheckoutSession({
        preorderId: 7,
        name: "Test",
        email: "t@test.com",
        format: "ebook",
        quantity: 1,
        delivery: "doc79",
        origin: "not-a-url",
      }),
    ).rejects.toThrow();
  });
});
