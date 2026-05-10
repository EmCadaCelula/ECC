import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

// Mock the DB layer and notifications BEFORE importing the router.
vi.mock("./db", () => ({
  insertPreorder: vi.fn(async () => 42),
  insertContactMessage: vi.fn(async () => 1),
  upsertUser: vi.fn(async () => undefined),
  getUserByOpenId: vi.fn(async () => undefined),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

import { insertPreorder, insertContactMessage } from "./db";
import { notifyOwner } from "./_core/notification";
import { appRouter } from "./routers";

const baseCtx: TrpcContext = {
  user: null,
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: { clearCookie: () => undefined } as unknown as TrpcContext["res"],
};

describe("preorders.create router (e2e)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("persists preorder, notifies owner and returns confirmation payload", async () => {
    const caller = appRouter.createCaller(baseCtx);
    const result = await caller.preorders.create({
      name: "Maria Silva",
      email: "maria@example.com",
      phone: "+351911222333",
      format: "pack",
      quantity: 2,
      delivery: "ctt",
      notes: "Dedicatória para a Joana",
      consent: true,
    });

    // DB called with normalised payload
    expect(insertPreorder).toHaveBeenCalledOnce();
    const dbArg = (insertPreorder as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(dbArg.name).toBe("Maria Silva");
    expect(dbArg.email).toBe("maria@example.com");
    expect(dbArg.format).toBe("pack");
    expect(dbArg.quantity).toBe(2);
    expect(dbArg.total).toBe(1999 * 2 + 500); // 4498 cents

    // Owner notification dispatched in real-time
    expect(notifyOwner).toHaveBeenCalledOnce();
    const notifyArg = (notifyOwner as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(notifyArg.title).toContain("Nova pré-encomenda");
    expect(notifyArg.title).toContain("Maria Silva");
    expect(notifyArg.content).toContain("maria@example.com");
    expect(notifyArg.content).toContain("Pack Livro + E-book");
    expect(notifyArg.content).toContain("44,98"); // currency formatted

    // Response includes auto-confirmation email payload for the buyer
    expect(result.success).toBe(true);
    expect(result.notified).toBe(true);
    expect(result.totalCents).toBe(4498);
    expect(result.confirmationEmail.to).toBe("maria@example.com");
    expect(result.confirmationEmail.subject).toContain("Em Cada Célula");
    expect(result.confirmationEmail.body).toContain("Maria Silva");
    expect(result.confirmationEmail.body).toContain("MBWay");
  });

  it("rejects payload missing consent", async () => {
    const caller = appRouter.createCaller(baseCtx);
    await expect(
      caller.preorders.create({
        name: "Joao",
        email: "joao@example.com",
        format: "livro",
        quantity: 1,
        delivery: "doc79",
        consent: false,
      }),
    ).rejects.toThrow();
    expect(insertPreorder).not.toHaveBeenCalled();
  });

  it("rejects invalid email", async () => {
    const caller = appRouter.createCaller(baseCtx);
    await expect(
      caller.preorders.create({
        name: "Joao",
        email: "not-an-email",
        format: "livro",
        quantity: 1,
        delivery: "doc79",
        consent: true,
      }),
    ).rejects.toThrow();
  });

  it("ebook with CTT does not add shipping", async () => {
    const caller = appRouter.createCaller(baseCtx);
    const r = await caller.preorders.create({
      name: "Ana",
      email: "ana@example.com",
      format: "ebook",
      quantity: 1,
      delivery: "ctt",
      consent: true,
    });
    expect(r.totalCents).toBe(999);
  });
});

describe("contact.send router (e2e)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("persists message and notifies owner", async () => {
    const caller = appRouter.createCaller(baseCtx);
    const r = await caller.contact.send({
      name: "Carlos",
      email: "carlos@example.com",
      subject: "Pergunta",
      message: "Olá Filipe, gostaria de mais informações.",
    });
    expect(r.success).toBe(true);
    expect(insertContactMessage).toHaveBeenCalledOnce();
    expect(notifyOwner).toHaveBeenCalledOnce();
    const notifyArg = (notifyOwner as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(notifyArg.title).toContain("Carlos");
  });
});
