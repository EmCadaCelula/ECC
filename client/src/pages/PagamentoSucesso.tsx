import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";
import { BOOK } from "@/data/book";

/**
 * Stripe Checkout success page. Reached via the success_url returned by the
 * Checkout Session. The actual fulfillment happens server-side via the
 * webhook handler (stripeWebhook.ts) — this page is purely a UX artifact
 * that confirms to the user that the payment was received.
 */
export default function PagamentoSucesso() {
  useEffect(() => {
    document.title = "Pagamento confirmado · Em Cada Célula";
    // SEO: prevent indexing of transactional pages
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex,nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <main className="min-h-screen bg-ink-deep flex items-center justify-center py-24 px-4">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-24 mx-auto rounded-full bg-gold/15 border-2 border-gold flex items-center justify-center mb-10 glow-gold"
        >
          <CheckCircle2 className="text-gold" size={52} strokeWidth={1.5} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs lg:text-sm tracking-[0.4em] uppercase text-gold mb-4"
        >
          Pagamento confirmado
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-4xl lg:text-6xl text-cream mb-6 leading-tight"
        >
          Obrigado.
          <br />
          <span className="italic text-gold-gradient">A tua história</span>{" "}
          começa aqui.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-cream/80 text-lg font-serif leading-relaxed mb-12 max-w-lg mx-auto"
        >
          A tua pré-encomenda de <span className="text-cream">"Em Cada Célula"</span> está
          confirmada. Vais receber um recibo automático no teu email e o livro
          chegará no momento do lançamento.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="bg-card/40 border border-gold/20 p-6 lg:p-8 rounded-sm text-left space-y-5"
        >
          <h2 className="font-display text-gold tracking-[0.25em] uppercase text-xs">
            Próximos passos
          </h2>

          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Mail className="text-gold" size={14} />
            </div>
            <div>
              <p className="font-serif text-cream text-base">Recibo por email</p>
              <p className="text-cream/65 text-sm mt-1 leading-relaxed">
                O Stripe envia automaticamente o recibo do pagamento para o teu
                inbox. Verifica também a pasta de spam.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <MapPin className="text-gold" size={14} />
            </div>
            <div>
              <p className="font-serif text-cream text-base">
                Lançamento — 24 de julho de 2026
              </p>
              <p className="text-cream/65 text-sm mt-1 leading-relaxed">
                Se escolheste levantamento no DOC 79, traz o nome com que
                pagaste. Caso contrário, o livro será expedido pelos CTT na
                semana do lançamento.
              </p>
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-cream/10 text-cream/65 text-sm italic font-serif">
            Para qualquer dúvida, escreve para{" "}
            <a
              href={`mailto:${BOOK.payment.email}`}
              className="text-gold hover:underline not-italic"
            >
              {BOOK.payment.email}
            </a>
            .
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gold tracking-[0.2em] uppercase text-xs hover:gap-3 transition-all"
          >
            Voltar ao livro <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
