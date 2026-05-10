import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { insertContactMessage, insertPreorder } from "./db";

const preorderSchema = z.object({
  name: z.string().min(2, "Nome demasiado curto").max(200),
  email: z.email("Email inválido").max(320),
  phone: z.string().max(40).optional().nullable(),
  format: z.enum(["livro", "ebook", "pack"]).default("livro"),
  quantity: z.number().int().min(1).max(50).default(1),
  delivery: z.enum(["ctt", "doc79"]).default("ctt"),
  notes: z.string().max(1000).optional().nullable(),
  consent: z.boolean().refine(v => v === true, "Confirmação obrigatória"),
});

const contactSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.email().max(320),
  subject: z.string().max(200).optional(),
  message: z.string().min(5).max(5000),
});

const PRICES = {
  livro: 1299,
  ebook: 999,
  pack: 1999,
} as const;

const SHIPPING_CTT = 500;

function calculateTotalCents(input: {
  format: "livro" | "ebook" | "pack";
  quantity: number;
  delivery: "ctt" | "doc79";
}) {
  const unit = PRICES[input.format];
  const subtotal = unit * input.quantity;
  const shipping = input.delivery === "ctt" && input.format !== "ebook"
    ? SHIPPING_CTT
    : 0;
  return subtotal + shipping;
}

function formatCurrency(cents: number) {
  return (cents / 100).toLocaleString("pt-PT", {
    style: "currency",
    currency: "EUR",
  });
}

function formatLabel(format: string) {
  if (format === "livro") return "Livro físico";
  if (format === "ebook") return "E-book";
  return "Pack Livro + E-book";
}

function deliveryLabel(delivery: string) {
  return delivery === "ctt" ? "Envio CTT (5€)" : "Levantamento gratuito no DOC 79";
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  preorders: router({
    /**
     * Receives a pre-order, persists it, and triggers a real-time notification
     * to the author (Filipe Febras) with all the details so he can follow up
     * with payment instructions.
     */
    create: publicProcedure
      .input(preorderSchema)
      .mutation(async ({ input }) => {
        const total = calculateTotalCents(input);

        try {
          await insertPreorder({
            name: input.name,
            email: input.email,
            phone: input.phone ?? null,
            format: input.format,
            quantity: input.quantity,
            delivery: input.delivery,
            notes: input.notes ?? null,
            total,
          });
        } catch (error) {
          console.error("[Preorder] Failed to persist:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Não foi possível registar a pré-encomenda. Tenta novamente.",
          });
        }

        const summary = [
          `Nome: ${input.name}`,
          `Email: ${input.email}`,
          input.phone ? `Telemóvel: ${input.phone}` : null,
          `Formato: ${formatLabel(input.format)}`,
          `Quantidade: ${input.quantity}`,
          `Entrega: ${deliveryLabel(input.delivery)}`,
          `Total: ${formatCurrency(total)}`,
          input.notes ? `Notas: ${input.notes}` : null,
        ]
          .filter(Boolean)
          .join("\n");

        // Real-time alert to the author
        const notified = await notifyOwner({
          title: `Nova pré-encomenda — ${input.name}`,
          content:
            `Acabaste de receber uma nova pré-encomenda de "Em Cada Célula":\n\n` +
            `${summary}\n\n` +
            `Envia o email de confirmação para ${input.email} com as instruções de pagamento ` +
            `(MBWay 919678615 ou IBAN PT50356000019001800621338).`,
        }).catch(() => false);

        return {
          success: true as const,
          totalCents: total,
          totalLabel: formatCurrency(total),
          notified,
          // Auto-confirmation payload the client uses to trigger a mailto:
          // confirmation email back to the buyer.
          confirmationEmail: {
            to: input.email,
            subject: "Em Cada Célula — Confirmação da tua pré-encomenda",
            body:
              `Olá ${input.name},\n\n` +
              `Obrigado por pré-encomendares "Em Cada Célula".\n\n` +
              `RESUMO\n${summary}\n\n` +
              `PAGAMENTO\n` +
              `MBWay: 919678615 (referência: ${input.email})\n` +
              `Transferência: PT50 3560 0019 0018 0062 1338\n\n` +
              `Após o pagamento, envia o comprovativo para emcadacelula@gmail.com.\n` +
              `Levantamento gratuito no DOC 79 a partir de 24 de julho de 2026.\n\n` +
              `Com gratidão,\nFilipe Febras`,
          },
        };
      }),
  }),

  contact: router({
    send: publicProcedure
      .input(contactSchema)
      .mutation(async ({ input }) => {
        try {
          await insertContactMessage({
            name: input.name,
            email: input.email,
            subject: input.subject || null,
            message: input.message,
          });
        } catch (error) {
          console.error("[Contact] Failed to persist:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Não foi possível enviar a mensagem.",
          });
        }

        await notifyOwner({
          title: `Nova mensagem do site — ${input.name}`,
          content:
            `${input.subject ? `Assunto: ${input.subject}\n` : ""}` +
            `De: ${input.name} <${input.email}>\n\n${input.message}`,
        }).catch(() => false);

        return { success: true as const };
      }),
  }),
});

export type AppRouter = typeof appRouter;
