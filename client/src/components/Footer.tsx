import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { Instagram, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BOOK } from "@/data/book";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const send = trpc.contact.send.useMutation({
    onSuccess: () => {
      toast.success("Mensagem enviada. Obrigado!");
      setName("");
      setEmail("");
      setMessage("");
    },
    onError: err => toast.error(err.message || "Erro a enviar."),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    send.mutate({ name: name.trim(), email: email.trim(), message: message.trim() });
  };

  return (
    <footer id="contacto" className="relative pt-24 lg:pt-32 pb-10 border-t border-gold/10 bg-ink-deep/60">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="font-display text-2xl tracking-[0.2em] uppercase text-cream mb-4">
              Em Cada <span className="text-gold">Célula</span>
            </p>
            <p className="font-serif italic text-cream/75 leading-relaxed mb-6">
              "Nunca fui feito sozinho." — um livro de {BOOK.author} sobre presença,
              gratidão e as pessoas que ficam dentro de nós.
            </p>

            <div className="space-y-3 text-sm text-cream/70">
              <a
                href={`mailto:${BOOK.payment.email}`}
                className="flex items-center gap-3 hover:text-gold transition-colors"
              >
                <Mail size={14} className="text-gold" />
                {BOOK.payment.email}
              </a>
              <a
                href={BOOK.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-gold transition-colors"
              >
                <Instagram size={14} className="text-gold" />
                {BOOK.social.instagramHandle}
              </a>
              <p className="flex items-center gap-3">
                <MapPin size={14} className="text-gold" />
                Lançamento: DOC 79 Wine Bar, Romil
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-gold mb-3">
              Escreve-nos
            </p>
            <h3 className="font-serif text-2xl lg:text-3xl text-cream mb-6">
              Uma pergunta, uma palavra,{" "}
              <span className="italic text-gold-gradient">um abraço</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3 mb-3">
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Nome"
                className="footer-input"
              />
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                className="footer-input"
              />
            </div>
            <textarea
              required
              rows={4}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Mensagem"
              className="footer-input resize-none w-full mb-4"
            />
            <button
              type="submit"
              disabled={send.isPending}
              className="flex items-center gap-2 px-6 py-3 border border-gold/40 text-gold hover:bg-gold hover:text-ink-deep transition-all rounded-sm text-sm tracking-wider uppercase disabled:opacity-60"
            >
              {send.isPending ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Send size={14} />
              )}
              Enviar
            </button>
          </motion.form>
        </div>

        <div className="gold-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} {BOOK.author} · Em Cada Célula</p>
          <p className="tracking-wider">
            Site editorial · Desenvolvido com cuidado para 24 de julho de 2026
          </p>
        </div>
      </div>

      <style>{`
        .footer-input {
          width: 100%;
          background: oklch(0.105 0.012 225 / 0.6);
          border: 1px solid oklch(0.93 0.025 80 / 0.12);
          color: oklch(0.93 0.025 80);
          padding: 0.7rem 0.95rem;
          border-radius: 2px;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .footer-input:focus {
          outline: none;
          border-color: oklch(0.78 0.13 78);
        }
        .footer-input::placeholder { color: oklch(0.93 0.025 80 / 0.35); }
      `}</style>
    </footer>
  );
}
