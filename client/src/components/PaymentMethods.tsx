import { motion } from "framer-motion";
import { Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BOOK } from "@/data/book";

export const PAYMENT_METHODS = [
  {
    id: "mbway" as const,
    label: "MBWay",
    icon: "📱",
    value: "919 678 615",
    instruction: "Envia o pagamento para 919 678 615 e coloca o teu email como referência.",
  },
  {
    id: "transfer" as const,
    label: "Transferência Bancária",
    icon: "🏦",
    value: "PT50 3560 0019 0018 0062 1338",
    instruction: "Transfere para a conta acima com o teu email como referência.",
  },
  {
    id: "revolut" as const,
    label: "Cartão de Crédito",
    icon: "💳",
    value: "https://checkout.revolut.com/pay/64139b0b-5409-4651-9b56-e6bf3f11dbc5",
    instruction: "Clica no link para pagar com cartão de forma segura.",
    isLink: true,
  },
];

interface PaymentMethodsProps {
  onReset?: () => void;
}

export default function PaymentMethods({ onReset }: PaymentMethodsProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    (typeof PAYMENT_METHODS)[number]["id"] | null
  >(null);

  const handlePaymentMethodClick = (method: (typeof PAYMENT_METHODS)[number]) => {
    setSelectedPaymentMethod(method.id);

    if (method.isLink) {
      // Abrir link Revolut em nova aba
      window.open(method.value, "_blank");
    } else if (method.id === "transfer") {
      // Copiar IBAN para clipboard
      navigator.clipboard?.writeText(method.value).then(() => {
        toast.success("IBAN copiado para a área de transferência!");
      });
    }
  };

  return (
    <div>
      <div className="grid gap-4 mb-8">
        {PAYMENT_METHODS.map((method, idx) => (
          <motion.button
            key={method.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => handlePaymentMethodClick(method)}
            className={`p-6 rounded-sm border-2 transition-all text-left ${
              selectedPaymentMethod === method.id
                ? "border-warm bg-warm/10"
                : "border-warm/20 bg-gray-900/40 hover:border-warm/40"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <span className="text-3xl">{method.icon}</span>
                <div>
                  <h3 className="font-display text-warm tracking-[0.25em] uppercase text-sm mb-2">
                    {method.label}
                  </h3>
                  <p className="text-gray-900/75 text-sm leading-relaxed mb-3">
                    {method.instruction}
                  </p>
                  <div className="flex items-center gap-2">
                    <code className="bg-gray-900/60 px-3 py-2 rounded text-gray-900 text-sm font-mono">
                      {method.value}
                    </code>
                    {!method.isLink && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard?.writeText(method.value);
                          toast.success("Copiado!");
                        }}
                        className="p-2 hover:bg-warm/20 rounded transition-colors"
                        title="Copiar"
                      >
                        <Copy size={16} className="text-warm" />
                      </button>
                    )}
                    {method.isLink && <ExternalLink size={16} className="text-warm" />}
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-warm-100/15 border border-sepia/30 p-6 rounded-sm mb-8"
      >
        <p className="text-gray-900/80 text-sm leading-relaxed font-serif">
          <strong className="text-gray-900">
            Por favor coloque o seu e-mail na referência de pagamento ou envie-nos o
            comprovativo por e-mail.
            <br />
            Obrigado.
          </strong>
        </p>
      </motion.div>

      <div className="text-center text-gray-900/60 text-sm">
        <p className="mb-2">
          Contacto:{" "}
          <a href={`mailto:${BOOK.payment.email}`} className="text-warm hover:underline">
            {BOOK.payment.email}
          </a>
        </p>
        {onReset && (
          <button onClick={onReset} className="text-warm hover:underline">
            Voltar ao formulário
          </button>
        )}
      </div>
    </div>
  );
}
