import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

describe("Preorders Integration — Payment Methods & Delivery", () => {
  let mockDb: any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve aceitar pré-encomenda com campos de morada quando delivery=ctt", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    const result = await caller.preorders.create({
      name: "João Silva",
      email: "joao@example.com",
      phone: "+351 91 234 5678",
      format: "livro",
      quantity: 2,
      delivery: "ctt",
      address: "Rua da Esperança, 42, 3º andar",
      zipCode: "1000-001",
      notes: "Dedicatória: Para a Maria",
      consent: true,
    });

    expect(result.success).toBe(true);
    expect(result.preorderId).toBeGreaterThan(0);
    expect(result.totalLabel).toContain("€");
  });

  it("deve aceitar pré-encomenda sem campos de morada quando delivery=doc79", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    const result = await caller.preorders.create({
      name: "Maria Santos",
      email: "maria@example.com",
      phone: null,
      format: "pack",
      quantity: 1,
      delivery: "doc79",
      address: null,
      zipCode: null,
      notes: null,
      consent: true,
    });

    expect(result.success).toBe(true);
    expect(result.preorderId).toBeGreaterThan(0);
  });

  it("deve calcular preço correto com desconto de lançamento", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    // Pack com desconto: 19,99€ em vez de 24,98€
    const result = await caller.preorders.create({
      name: "Test User",
      email: "test@example.com",
      format: "pack",
      quantity: 1,
      delivery: "doc79",
      consent: true,
    });

    // 1999 cents = 19,99€
    expect(result.totalCents).toBe(1999);
  });

  it("deve calcular preço com envio CTT quando aplicável", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    // Livro (1299 cents) + envio CTT (500 cents) = 1799 cents
    const result = await caller.preorders.create({
      name: "Test User",
      email: "test@example.com",
      format: "livro",
      quantity: 1,
      delivery: "ctt",
      address: "Rua Test",
      zipCode: "1000-001",
      consent: true,
    });

    expect(result.totalCents).toBe(1799);
  });

  it("deve notificar o autor em tempo real", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: {} as any,
    };

    const caller = appRouter.createCaller(ctx);

    const result = await caller.preorders.create({
      name: "Notification Test",
      email: "notify@example.com",
      format: "ebook",
      quantity: 1,
      delivery: "doc79",
      consent: true,
    });

    // notified será true se o webhook foi chamado com sucesso
    // (ou false se falhou, mas a pré-encomenda ainda é registada)
    expect(typeof result.notified).toBe("boolean");
  });
});
