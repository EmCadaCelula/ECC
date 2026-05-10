import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { BookOpen, Check, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { BOOK } from "@/data/book";

const FORMATS = [
  { id: "livro" as const, label: "Livro físico", price: 1299, sub: "12,99€ (lançamento)", desc: "336 páginas, capa de cartolina" },
  { id: "ebook" as const, label: "E-book", price: 999, sub: "9,99€", desc: "Download digital no dia do lançamento" },
  { id: "pack" as const, label: "Pack Livro + E-book", price: 1999, sub: "19,99€ (pack lançamento)", desc: "A poupança de quem quer tudo" },
];

const DELIVERIES = [
  { id: "ctt" as const, label: "Envio CTT", desc: "Portugal Continental — 5€", extra: 500 },
  { id: "doc79" as const, label: "Levantamento no DOC 79", desc: "Gratuito · Romil · a partir de 24/07/2026", extra: 0 },
];

function eur(cents: number) {
  return (cents / 100).toLocaleString("pt-PT", {
    style: "currency",
    currency: "EUR",
  });
}

export default function PreorderForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [format, setFormat] = useState<(typeof FORMATS)[number]["id"]>("pack");
  const [quantity, setQuantity] = useState(1);
  const [delivery, setDelivery] = useState<(typeof DELIVERIES)[number]["id"]>("ctt");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState<{ totalLabel: string; preorderId: number } | null>(null);
  const [redirectingToStripe, setRedirectingToStripe] = useState(false);

  const total = useMemo(() => {
    const fmt = FORMATS.find(f => f.id === format)!;
    const subtotal = fmt.price * quantity;
    const shipping =
      delivery === "ctt" && format !== "ebook" ? 500 : 0;
    return subtotal + shipping;
  }, [format, quantity, delivery]);

  const checkout = trpc.preorders.createCheckoutSession.useMutation({
    onSuccess: data => {
      if (data.checkoutUrl) {
        toast.info("A redirecionar para o pagamento seguro...");
        // Redirect to Stripe Checkout (same window so the success_url returns
        // the user back to our site).
        window.location.href = data.checkoutUrl;
      } else {
        setRedirectingToStripe(false);
        toast.error("Não foi possível iniciar o pagamento. Tenta novamente.");
      }
    },
    onError: err => {
      setRedirectingToStripe(false);
      // Stripe not configured — fall back to mailto confirmation flow.
      const message = err.message || "";
      if (message.includes("ainda não está ativo")) {
        toast.warning(
          "Pagamento online ainda não está ativo — vais receber instruções por email.",
        );
      } else {
        toast.error(message || "Erro a iniciar o pagamento.");
      }
    },
  });

  const create = trpc.preorders.create.useMutation({
    onSuccess: data => {
      toast.success("Pré-encomenda registada. A preparar pagamento seguro...");
      setSubmitted({ totalLabel: data.totalLabel, preorderId: data.preorderId });

      // Try to start Stripe Checkout immediately. If Stripe isn't configured
      // the mutation will throw PRECONDITION_FAILED and we fall back to mailto.
      setRedirectingToStripe(true);
      checkout.mutate(
        {
          preorderId: data.preorderId,
          name: name.trim(),
          email: email.trim(),
          format,
          quantity,
          delivery,
          origin: window.location.origin,
        },
        {
          onError: () => {
            // Stripe failed/not configured — fall back to mailto confirmation
            // so the buyer still gets a confirmation in their mailbox.
            const mailto = `mailto:${BOOK.payment.email}?subject=${encodeURIComponent(
              data.confirmationEmail.subject,
            )}&cc=${encodeURIComponent(email)}&body=${encodeURIComponent(
              data.confirmationEmail.body,
            )}`;
            const w = window.open(mailto, "_blank");
            if (!w) {
              navigator.clipboard
                ?.writeText(data.confirmationEmail.body)
                .catch(() => {});
            }
          },
        },
      );
    },
    onError: err => {
      toast.error(err.message || "Erro a registar a pré-encomenda.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      toast.error("Por favor confirma os dados antes de submeter.");
      return;
    }
    create.mutate({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      format,
      quantity,
      delivery,
      notes: notes.trim() || undefined,
      consent,
    });
  };

  if (submitted) {
    return (
      <section
        id="pre-encomenda"
        className="relative py-24 lg:py-36 bg-gradient-to-b from-petrol/20 to-transparent"
      >
        <div className="container max-w-2xl text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-20 h-20 mx-auto rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center mb-8"
          >
            <Check className="text-gold" size={40} />
          </motion.div>
          <h2 className="font-serif text-4xl lg:text-5xl text-cream mb-4">
            Obrigado, <span className="text-gold-gradient italic">{name.split(" ")[0]}</span>.
          </h2>
          <p className="text-cream/80 text-lg font-serif leading-relaxed mb-2">
            A tua pré-encomenda foi registada com sucesso.
          </p>
          <p className="text-sepia text-sm tracking-wider uppercase mb-10">
            Total: {submitted.totalLabel}
          </p>

          <div className="bg-card/40 border border-gold/20 p-6 lg:p-8 rounded-sm text-left space-y-4">
            <h3 className="font-display text-gold tracking-[0.25em] uppercase text-sm">
              Próximos passos
            </h3>
            <ol className="space-y-3 text-cream/85 text-sm lg:text-base font-serif">
              <li>
                <span className="text-gold mr-2">1.</span>
                Foi aberto automaticamente um email com a confirmação.
                Envia-o para <strong className="text-cream">{BOOK.payment.email}</strong>{" "}
                (em cópia para ti).
              </li>
              <li>
                <span className="text-gold mr-2">2.</span>
                Faz o pagamento por <strong className="text-cream">MBWay {BOOK.payment.mbway}</strong>{" "}
                (referência: o teu email) ou por transferência para{" "}
                <strong className="text-cream">{BOOK.payment.iban}</strong>.
              </li>
              <li>
                <span className="text-gold mr-2">3.</span>
                Envia o comprovativo para{" "}
                <strong className="text-cream">{BOOK.payment.email}</strong>.
              </li>
            </ol>
            <p className="pt-4 border-t border-cream/10 text-cream/70 text-sm italic">
              O Filipe foi notificado em tempo real e responder-te-á em breve.
            </p>
          </div>

          <button
            onClick={() => setSubmitted(null)}
            className="mt-8 text-gold hover:underline text-sm tracking-wider uppercase"
          >
            ← Fazer outra pré-encomenda
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="pre-encomenda"
      className="relative py-24 lg:py-36 bg-gradient-to-b from-petrol/20 to-transparent"
    >
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-gold mb-4">
            Pré-encomenda
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl text-cream mb-4">
            Reserva o teu <span className="italic text-gold-gradient">exemplar</span>
          </h2>
          <p className="text-cream/70 max-w-xl mx-auto font-serif">
            Lançamento a 24 de julho de 2026. Pré-encomenda já com preço especial.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="grid lg:grid-cols-5 gap-8 bg-card/40 backdrop-blur-md border border-gold/15 p-6 lg:p-10 rounded-sm"
        >
          {/* Left: form fields */}
          <div className="lg:col-span-3 space-y-6">
            {/* Format */}
            <fieldset>
              <legend className="text-xs tracking-[0.3em] uppercase text-gold mb-3">
                Formato
              </legend>
              <div className="space-y-2">
                {FORMATS.map(f => (
                  <label
                    key={f.id}
                    className={`flex items-center gap-4 p-4 rounded-sm border cursor-pointer transition-all ${
                      format === f.id
                        ? "border-gold bg-gold/10"
                        : "border-cream/15 hover:border-gold/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      value={f.id}
                      checked={format === f.id}
                      onChange={() => setFormat(f.id)}
                      className="accent-gold"
                    />
                    <div className="flex-1">
                      <p className="font-serif text-cream">{f.label}</p>
                      <p className="text-xs text-cream/60 mt-0.5">{f.desc}</p>
                    </div>
                    <span className="text-gold font-display text-sm tracking-wider whitespace-nowrap">
                      {f.sub}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Name + email + phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nome *" required>
                <input
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="O teu nome"
                  className="form-input"
                />
              </Field>
              <Field label="Telemóvel">
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  type="tel"
                  inputMode="tel"
                  placeholder="+351 ..."
                  className="form-input"
                />
              </Field>
            </div>

            <Field label="Email *" required>
              <input
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                inputMode="email"
                placeholder="onde queres receber a confirmação"
                className="form-input"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Quantidade">
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={quantity}
                  onChange={e => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="form-input"
                />
              </Field>
              <Field label="Entrega">
                <select
                  value={delivery}
                  onChange={e => setDelivery(e.target.value as typeof delivery)}
                  className="form-input"
                >
                  {DELIVERIES.map(d => (
                    <option key={d.id} value={d.id} className="bg-card">
                      {d.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Observações">
              <textarea
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Dedicatória, morada de envio, mensagem..."
                className="form-input resize-none"
              />
            </Field>

            <label className="flex items-start gap-3 text-sm text-cream/75 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className="accent-gold mt-1"
                required
              />
              <span>
                Confirmo que os dados estão corretos e autorizo o autor a contactar-me
                para finalizar a pré-encomenda.
              </span>
            </label>
          </div>

          {/* Right: summary */}
          <aside className="lg:col-span-2 lg:sticky lg:top-28 self-start">
            <div className="bg-ink-deep/60 border border-gold/20 p-6 rounded-sm">
              <h3 className="font-display text-gold tracking-[0.25em] uppercase text-xs mb-4">
                Resumo
              </h3>
              <dl className="space-y-3 text-sm">
                <Row k="Formato" v={FORMATS.find(f => f.id === format)!.label} />
                <Row k="Quantidade" v={quantity.toString()} />
                <Row
                  k="Subtotal"
                  v={eur(FORMATS.find(f => f.id === format)!.price * quantity)}
                />
                <Row
                  k="Envio"
                  v={
                    delivery === "ctt" && format !== "ebook"
                      ? eur(500)
                      : "Gratuito"
                  }
                />
                <div className="pt-3 mt-3 border-t border-gold/20 flex items-baseline justify-between">
                  <span className="font-display text-gold text-xs tracking-[0.25em] uppercase">
                    Total
                  </span>
                  <span className="font-display text-2xl lg:text-3xl text-gold-gradient">
                    {eur(total)}
                  </span>
                </div>
              </dl>

              {delivery === "doc79" && (
                <div className="mt-5 pt-5 border-t border-cream/10 text-xs text-cream/70 leading-relaxed">
                  <p className="flex items-center gap-2 text-gold mb-2">
                    <MapPin size={14} />
                    Levantamento gratuito
                  </p>
                  <p>
                    DOC 79 Wine Bar · Romil · noite de lançamento a 24 de julho de
                    2026, 21h00.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={create.isPending || redirectingToStripe}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-soft text-ink-deep font-medium tracking-wider uppercase text-sm py-4 rounded-sm transition-all glow-gold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {create.isPending ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    A registar...
                  </>
                ) : redirectingToStripe ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    A abrir pagamento seguro...
                  </>
                ) : (
                  <>
                    <BookOpen size={16} />
                    Pagar e pré-encomendar
                  </>
                )}
              </button>

              <p className="text-[10px] text-cream/50 mt-4 leading-relaxed text-center">
                Pagamento seguro via Stripe. Cartão, Multibanco e códigos
                promocionais aceites.
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs text-cream/60 leading-relaxed">
              <Mail size={12} className="text-gold mt-0.5 flex-shrink-0" />
              <span>
                A tua pré-encomenda notifica o autor em tempo real e dispara um email
                de confirmação para o teu inbox.
              </span>
            </div>
          </aside>
        </motion.form>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          background: oklch(0.105 0.012 225 / 0.6);
          border: 1px solid oklch(0.93 0.025 80 / 0.15);
          color: oklch(0.93 0.025 80);
          padding: 0.75rem 1rem;
          border-radius: 2px;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }
        .form-input:focus {
          outline: none;
          border-color: oklch(0.78 0.13 78);
          box-shadow: 0 0 0 1px oklch(0.78 0.13 78 / 0.4);
        }
        .form-input::placeholder { color: oklch(0.93 0.025 80 / 0.35); }
      `}</style>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span
        className={`block text-xs tracking-[0.25em] uppercase mb-2 ${
          required ? "text-gold" : "text-cream/60"
        }`}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-cream/60 text-xs tracking-wider uppercase">{k}</dt>
      <dd className="text-cream font-serif">{v}</dd>
    </div>
  );
}

// Hide unused Send import warning
void Send;
