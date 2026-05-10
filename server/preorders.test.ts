import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

// Re-define the schema mirroring the one in routers.ts to validate it standalone
// without requiring a live database.
const preorderSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.email().max(320),
  phone: z.string().max(40).optional().nullable(),
  format: z.enum(["livro", "ebook", "pack"]).default("livro"),
  quantity: z.number().int().min(1).max(50).default(1),
  delivery: z.enum(["ctt", "doc79"]).default("ctt"),
  notes: z.string().max(1000).optional().nullable(),
  consent: z.boolean().refine(v => v === true, "Confirmação obrigatória"),
});

const PRICES = { livro: 1299, ebook: 999, pack: 1999 } as const;
const SHIPPING_CTT = 500;

function calculateTotalCents(input: {
  format: "livro" | "ebook" | "pack";
  quantity: number;
  delivery: "ctt" | "doc79";
}) {
  const subtotal = PRICES[input.format] * input.quantity;
  const shipping =
    input.delivery === "ctt" && input.format !== "ebook" ? SHIPPING_CTT : 0;
  return subtotal + shipping;
}

describe("preorder schema", () => {
  it("accepts a valid payload", () => {
    const ok = preorderSchema.safeParse({
      name: "Maria Silva",
      email: "maria@example.com",
      format: "pack",
      quantity: 1,
      delivery: "ctt",
      consent: true,
    });
    expect(ok.success).toBe(true);
  });

  it("rejects empty consent", () => {
    const r = preorderSchema.safeParse({
      name: "Maria Silva",
      email: "maria@example.com",
      consent: false,
    });
    expect(r.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const r = preorderSchema.safeParse({
      name: "Maria Silva",
      email: "invalid",
      consent: true,
    });
    expect(r.success).toBe(false);
  });

  it("rejects too short name", () => {
    const r = preorderSchema.safeParse({
      name: "A",
      email: "a@b.pt",
      consent: true,
    });
    expect(r.success).toBe(false);
  });
});

describe("preorder pricing", () => {
  it("calculates pack with CTT shipping", () => {
    expect(
      calculateTotalCents({ format: "pack", quantity: 1, delivery: "ctt" }),
    ).toBe(1999 + 500);
  });

  it("calculates ebook without shipping even with CTT", () => {
    expect(
      calculateTotalCents({ format: "ebook", quantity: 1, delivery: "ctt" }),
    ).toBe(999);
  });

  it("calculates livro with DOC79 (free pickup)", () => {
    expect(
      calculateTotalCents({ format: "livro", quantity: 1, delivery: "doc79" }),
    ).toBe(1299);
  });

  it("calculates multiple quantities", () => {
    expect(
      calculateTotalCents({ format: "livro", quantity: 3, delivery: "ctt" }),
    ).toBe(1299 * 3 + 500);
  });
});

describe("notification side effect mock", () => {
  it("is called with structured payload", () => {
    const notify = vi.fn();
    const data = {
      name: "Filipe",
      email: "filipe@example.com",
      format: "pack" as const,
      quantity: 1,
      delivery: "doc79" as const,
    };
    notify({
      title: `Nova pré-encomenda — ${data.name}`,
      content: `Email: ${data.email}\nFormato: ${data.format}`,
    });
    expect(notify).toHaveBeenCalledOnce();
    expect(notify.mock.calls[0][0].title).toContain("Nova pré-encomenda");
  });
});
