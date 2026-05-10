import Stripe from "stripe";
import { ENV } from "./env";

let _stripe: Stripe | null = null;

/**
 * Lazy singleton — only instantiate the SDK if the secret key is present.
 * Allows local/test environments to skip Stripe wiring entirely.
 */
export function getStripe(): Stripe {
  if (_stripe) return _stripe;
  if (!ENV.stripeSecretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY não está configurado. Vai a Settings → Payment para ativar.",
    );
  }
  _stripe = new Stripe(ENV.stripeSecretKey, {
    apiVersion: "2026-04-22.dahlia",
    typescript: true,
  });
  return _stripe;
}

export function isStripeConfigured() {
  return Boolean(ENV.stripeSecretKey);
}
