import type { Express, Request, Response } from "express";
import express from "express";
import type Stripe from "stripe";
import { ENV } from "./env";
import { notifyOwner } from "./notification";
import { getStripe, isStripeConfigured } from "./stripe";
import { getPreorderByStripeSession, markPreorderPaid } from "../db";

/**
 * Registers the Stripe webhook at /api/stripe/webhook.
 *
 * IMPORTANT: must be registered BEFORE express.json() because Stripe needs the
 * raw request body to verify the signature.
 */
export function registerStripeWebhook(app: Express) {
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req: Request, res: Response) => {
      if (!isStripeConfigured()) {
        return res.status(503).json({ error: "Stripe not configured" });
      }

      const stripe = getStripe();
      const sig = req.headers["stripe-signature"];
      const secret = ENV.stripeWebhookSecret;

      let event: Stripe.Event;
      try {
        if (!sig || !secret) {
          throw new Error("Missing Stripe signature or webhook secret");
        }
        event = stripe.webhooks.constructEvent(req.body, sig, secret);
      } catch (err) {
        console.error("[Stripe Webhook] Signature verification failed:", err);
        return res.status(400).send(`Webhook Error: ${(err as Error).message}`);
      }

      // Test events from Stripe dashboard verification
      if (event.id.startsWith("evt_test_")) {
        console.log("[Stripe Webhook] Test event detected");
        return res.json({ verified: true });
      }

      try {
        switch (event.type) {
          case "checkout.session.completed":
          case "checkout.session.async_payment_succeeded": {
            const session = event.data.object as Stripe.Checkout.Session;
            const paymentIntentId =
              typeof session.payment_intent === "string"
                ? session.payment_intent
                : session.payment_intent?.id ?? null;

            await markPreorderPaid(
              session.id,
              paymentIntentId,
              session.payment_status ?? "paid",
            );

            const preorder = await getPreorderByStripeSession(session.id);
            const name =
              session.metadata?.customer_name ||
              preorder?.name ||
              session.customer_details?.name ||
              "Cliente";
            const email =
              session.metadata?.customer_email ||
              preorder?.email ||
              session.customer_details?.email ||
              "";
            const total = (session.amount_total ?? 0) / 100;

            await notifyOwner({
              title: `💳 Pagamento confirmado — ${name}`,
              content:
                `Acabou de ser confirmado um pagamento de "Em Cada Célula".\n\n` +
                `Cliente: ${name}\n` +
                `Email: ${email}\n` +
                `Total: ${total.toLocaleString("pt-PT", {
                  style: "currency",
                  currency: (session.currency ?? "EUR").toUpperCase(),
                })}\n` +
                `Formato: ${session.metadata?.format ?? "—"}\n` +
                `Quantidade: ${session.metadata?.quantity ?? "—"}\n` +
                `Entrega: ${session.metadata?.delivery ?? "—"}\n` +
                `Stripe Session: ${session.id}`,
            }).catch(() => false);
            break;
          }

          case "checkout.session.async_payment_failed":
          case "checkout.session.expired": {
            const session = event.data.object as Stripe.Checkout.Session;
            console.log(
              `[Stripe Webhook] ${event.type} for session ${session.id}`,
            );
            break;
          }

          default:
            console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
        }

        res.json({ received: true });
      } catch (err) {
        console.error("[Stripe Webhook] Handler error:", err);
        res.status(500).json({ error: (err as Error).message });
      }
    },
  );
}
