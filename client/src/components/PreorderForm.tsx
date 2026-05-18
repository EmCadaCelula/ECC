import { motion } from "framer-motion";
import { BookOpen, Check, Loader2, Mail, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { BOOK } from "@/data/book";
import PaymentMethods from "./PaymentMethods";

const FORMATS = [
  { id: "livro" as const, label: "Livro físico", price: 1299, originalPrice: 1499, sub: "12,99€ (lançamento)", desc: "336 páginas, capa de cartolina" },
  { id: "ebook" as const, label: "E-book", price: 999, originalPrice: 999, sub: "9,99€", desc: "Download digital no dia do lançamento" },
  { id: "pack" as const, label: "Pack Livro + E-book", price: 1999, originalPrice: 2498, sub: "19,99€ (pack lançamento)", desc: "A poupança de quem quer tudo" },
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
  const [address, setAddress] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [format, setFormat] = useState<(typeof FORMATS)[number]["id"]>("pack");
  const [quantity, setQuantity] = useState(1);
  const [delivery, setDelivery] = useState<(typeof DELIVERIES)[number]["id"]>("doc79");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState<{ totalLabel: string; preorderId: number } | null>(null);

  const total = useMemo(() => {
    const fmt = FORMATS.find(f => f.id === format)!;
    const subtotal = fmt.price * quantity;
    const shipping = delivery === "ctt" && format !== "ebook" ? 500 : 0;
    return subtotal + shipping;
  }, [format, quantity, delivery]);

  const create = trpc.preorders.create.useMutation({
    onSuccess: data => {
      toast.success("Pré-encomenda registada! Escolhe o método de pagamento.");
      setSubmitted({ totalLabel: data.totalLabel, preorderId: data.preorderId });
    },
    onError: err => {
      toast.error(err.message || "Erro a registar a pré-encomenda.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      toast.error("Confirma que os dados estão corretos.");
      return;
    }
    create.mutate({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      format,
      quantity,
      delivery,
      address: delivery === "ctt" ? address.trim() : "",
      zipCode: delivery === "ctt" ? zipCode.trim() : "",
      notes: notes.trim(),
      consent,
    });
  };

  // Se já foi submetido, mostrar métodos de pagamento
  if (submitted) {
    return (
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <Check className="w-16 h-16 text-warm mx-auto mb-4" />
            <h2 className="font-serif text-3xl lg:text-4xl text-gray-900 mb-4">
              Pré-encomenda registada!
            </h2>
            <p className="text-gray-700 font-serif text-lg">
              Agora escolhe o método de pagamento para completar a tua encomenda.
            </p>
          </motion.div>

          <PaymentMethods
            onReset={() => {
              setSubmitted(null);
              setName("");
              setEmail("");
              setPhone("");
              setAddress("");
              setZipCode("");
              setFormat("pack");
              setQuantity(1);
              setDelivery("doc79");
              setNotes("");
              setConsent(false);
            }}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="pre-encomenda" className="py-20 px-4 bg-gray-900">
      <div className="container max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl lg:text-5xl text-gray-900 mb-4 text-center"
        >
          Pré-encomenda
        </motion.h2>
        <p className="text-center text-gray-900/70 font-serif text-lg mb-12">
          Garante a tua cópia antes do lançamento oficial.
        </p>

        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Left: form fields */}
          <div className="lg:col-span-1 space-y-5">
            <Field label="Nome completo" required>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex: Maria Silva"
                className="form-input"
                required
              />
            </Field>

            <Field label="Email" required>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="teu@email.com"
                className="form-input"
                required
              />
            </Field>

            <Field label="Telemóvel">
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+351 91 234 5678"
                className="form-input"
              />
            </Field>

            <Field label="Formato" required>
              <select
                value={format}
                onChange={e => setFormat(e.target.value as any)}
                className="form-input"
              >
                {FORMATS.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.label} — {f.sub}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Quantidade" required>
              <input
                type="number"
                min="1"
                max="100"
                value={quantity}
                onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="form-input"
              />
            </Field>

            <Field label="Entrega" required>
              <select
                value={delivery}
                onChange={e => setDelivery(e.target.value as any)}
                className="form-input"
              >
                {DELIVERIES.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </Field>

            {/* Campos de morada aparecem apenas se delivery === "ctt" */}
            {delivery === "ctt" && (
              <>
                <Field label="Morada" required>
                  <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Rua, número, andar"
                    className="form-input"
                    required
                  />
                </Field>

                <Field label="Código Postal" required>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={e => setZipCode(e.target.value)}
                    placeholder="1000-001"
                    className="form-input"
                    required
                  />
                </Field>
              </>
            )}

            <Field label="Observações">
              <textarea
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Dedicatória, mensagem..."
                className="form-input resize-none"
              />
            </Field>

            <label className="flex items-start gap-3 text-sm text-gray-900/75 cursor-pointer">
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
            <div className="bg-gray-900/60 border border-warm/20 p-6 rounded-sm">
              <h3 className="font-display text-warm tracking-[0.25em] uppercase text-xs mb-4">
                Resumo
              </h3>
              <dl className="space-y-3 text-sm">
                <Row k="Formato" v={FORMATS.find(f => f.id === format)!.label} />
                <Row k="Quantidade" v={quantity.toString()} />
                
                {/* Preço com riscado */}
                <div className="flex items-baseline justify-between gap-3 py-2">
                  <dt className="text-gray-900/60 text-xs tracking-wider uppercase">Preço unitário</dt>
                  <dd className="flex items-center gap-2">
                    <span className="line-through text-gray-900/50 text-sm">
                      {eur(FORMATS.find(f => f.id === format)!.originalPrice)}
                    </span>
                    <span className="font-display text-warm">
                      {eur(FORMATS.find(f => f.id === format)!.price)}
                    </span>
                  </dd>
                </div>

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
                <div className="pt-3 mt-3 border-t border-warm/20 flex items-baseline justify-between">
                  <span className="font-display text-warm text-xs tracking-[0.25em] uppercase">
                    Total
                  </span>
                  <span className="font-display text-2xl lg:text-3xl text-warm-gradient">
                    {eur(total)}
                  </span>
                </div>
              </dl>

              {delivery === "doc79" && (
                <div className="mt-5 pt-5 border-t border-cream/10 text-xs text-gray-900/70 leading-relaxed">
                  <p className="flex items-center gap-2 text-warm mb-2">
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
                disabled={create.isPending}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-warm hover:bg-warm-soft text-ink-deep font-medium tracking-wider uppercase text-sm py-4 rounded-sm transition-all glow-warm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {create.isPending ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    A registar...
                  </>
                ) : (
                  <>
                    <BookOpen size={16} />
                    Pré-encomendar
                  </>
                )}
              </button>

              <p className="text-[10px] text-gray-900/50 mt-4 leading-relaxed text-center">
                Após a pré-encomenda, escolherás o método de pagamento que preferires.
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs text-gray-900/60 leading-relaxed">
              <Mail size={12} className="text-warm mt-0.5 flex-shrink-0" />
              <span>
                A tua pré-encomenda notifica o autor em tempo real. Receberás
                instruções de pagamento de imediato.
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
          required ? "text-warm" : "text-gray-900/60"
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
      <dt className="text-gray-900/60 text-xs tracking-wider uppercase">{k}</dt>
      <dd className="text-gray-900 font-serif">{v}</dd>
    </div>
  );
}
