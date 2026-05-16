import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { getStripe, isStripeConfigured } from "./_core/stripe";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import {
  attachStripeSessionToPreorder,
  insertContactMessage,
  insertPreorder,
} from "./db";

const preorderSchema = z.object({
  name: z.string().min(2, "Nome demasiado curto").max(200),
  email: z.email("Email inválido").max(320),
  phone: z.string().max(40).optional().nullable(),
  format: z.enum(["livro", "ebook", "pack"]).default("livro"),
  quantity: z.number().int().min(1).max(50).default(1),
  delivery: z.enum(["ctt", "doc79"]).default("ctt"),
  address: z.string().max(500).optional().nullable(),
  zipCode: z.string().max(20).optional().nullable(),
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

        let preorderId: number;
        try {
          preorderId = await insertPreorder({
            name: input.name,
            email: input.email,
            phone: input.phone ?? null,
            format: input.format,
            quantity: input.quantity,
            delivery: input.delivery,
            address: input.address ?? null,
            zipCode: input.zipCode ?? null,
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
          input.address ? `Morada: ${input.address}` : null,
          input.zipCode ? `Código Postal: ${input.zipCode}` : null,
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
          preorderId,
          totalCents: total,
          totalLabel: formatCurrency(total),
          notified,
          // Auto-confirmation payload the client uses as fallback when Stripe
          // is not yet configured (mailto: confirmation back to the buyer).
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

    /**
     * Creates a Stripe Checkout Session for an existing pre-order. The user
     * is redirected to Stripe Checkout where they can pay with card, MBWay
     * (or other local methods enabled in the Stripe dashboard).
     *
     * Returns the Checkout URL so the client can redirect.
     */
    createCheckoutSession: publicProcedure
      .input(
        z.object({
          preorderId: z.number().int().positive(),
          name: z.string().min(2).max(200),
          email: z.email().max(320),
          format: z.enum(["livro", "ebook", "pack"]),
          quantity: z.number().int().min(1).max(50),
          delivery: z.enum(["ctt", "doc79"]),
          origin: z.url(),
        }),
      )
      .mutation(async ({ input }) => {
        if (!isStripeConfigured()) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              "Pagamento online ainda não está ativo. Serás contactado por email com instruções.",
          });
        }

        const stripe = getStripe();
        const unit = PRICES[input.format];
        const lineItems: Array<{
          quantity: number;
          price_data: {
            currency: string;
            unit_amount: number;
            product_data: { name: string; description?: string };
          };
        }> = [
          {
            quantity: input.quantity,
            price_data: {
              currency: "eur",
              unit_amount: unit,
              product_data: {
                name: `Em Cada Célula — ${formatLabel(input.format)}`,
                description:
                  input.format === "ebook"
                    ? "E-book entregue por email no dia 24 de julho de 2026."
                    : input.format === "pack"
                    ? "Livro físico (336 pág.) + e-book digital. Pack de lançamento."
                    : "Livro físico, 336 páginas, capa de cartolina.",
              },
            },
          },
        ];

        // Shipping is added as a separate line item only when applicable.
        if (input.delivery === "ctt" && input.format !== "ebook") {
          lineItems.push({
            quantity: 1,
            price_data: {
              currency: "eur",
              unit_amount: SHIPPING_CTT,
              product_data: { name: "Envio CTT (Portugal Continental)" },
            },
          });
        }

        try {
          // Build the list of payment methods. Card and Multibanco are always
          // available for EUR transactions; MBWay is added but Stripe will
          // gracefully degrade if the account does not have it enabled yet.
          const baseMethods: Array<"card" | "multibanco"> = [
            "card",
            "multibanco",
          ];

          const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: baseMethods,
            line_items: lineItems,
            customer_email: input.email,
            client_reference_id: String(input.preorderId),
            allow_promotion_codes: true,
            locale: "pt",
            metadata: {
              preorder_id: String(input.preorderId),
              customer_name: input.name,
              customer_email: input.email,
              format: input.format,
              quantity: String(input.quantity),
              delivery: input.delivery,
            },
            success_url: `${input.origin}/pagamento/sucesso?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${input.origin}/pagamento/cancelado?preorder=${input.preorderId}`,
          });

          await attachStripeSessionToPreorder(input.preorderId, session.id);

          return {
            success: true as const,
            checkoutUrl: session.url ?? "",
            sessionId: session.id,
          };
        } catch (error) {
          console.error("[Stripe] Failed to create session:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message:
              "Não foi possível iniciar o pagamento. Tenta de novo ou contacta-nos.",
          });
        }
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
