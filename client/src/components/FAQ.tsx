import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "Quando é o lançamento oficial do livro?",
    a: "O lançamento oficial é a 24 de julho de 2026, às 21h00, no DOC 79 Wine Bar. É também o aniversário do autor. As pré-encomendas levantadas no DOC 79 nessa noite são gratuitas.",
  },
  {
    q: "Quanto custa o livro?",
    a: "O livro físico custa 14,99€ (preço de lançamento: 12,99€). O e-book custa 9,99€. O pack livro + e-book custa 24,98€ (pack de lançamento: 19,99€).",
  },
  {
    q: "Como faço o pagamento?",
    a: "O pagamento é imediato e seguro via Stripe. Aceitamos cartão de crédito/débito (Visa, Mastercard, American Express) e Multibanco (referência paga numa caixa multibanco ou homebanking). Recebes recibo automaticamente no email. Se preferires MBWay ou transferência, escreve para emcadacelula@gmail.com.",
  },
  {
    q: "Quanto custa o envio?",
    a: "O envio por CTT em Portugal Continental custa 5€. O levantamento gratuito está disponível no DOC 79, em Romil, a partir do dia do lançamento.",
  },
  {
    q: "Posso comprar apenas o e-book?",
    a: "Sim. O e-book é uma opção independente, ao preço de 9,99€, e fica disponível no dia do lançamento por download direto.",
  },
  {
    q: "Quando recebo a minha pré-encomenda?",
    a: "Os envios CTT começam a 25 de julho de 2026. Os levantamentos no DOC 79 podem ser feitos a partir da noite do lançamento, 24 de julho.",
  },
  {
    q: "Quantas páginas tem o livro?",
    a: "São 336 páginas, com capa de cartolina, em português europeu.",
  },
  {
    q: "O livro pode ser dedicado pelo autor?",
    a: "Sim. Os exemplares levantados pessoalmente no DOC 79, na noite de lançamento, podem ser dedicados pelo Filipe. Para envios CTT, deixa o pedido nas notas da pré-encomenda.",
  },
  {
    q: "Como posso entrar em contacto?",
    a: "Por email para emcadacelula@gmail.com ou através do formulário de contacto desta página. Pode também seguir-se a página oficial em @emcadacelula no Instagram.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-36">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-4">
            Perguntas frequentes
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-gray-900">
            FAQ
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="border border-cream/10 hover:border-warm/30 rounded-sm bg-card/30 backdrop-blur-sm transition-colors"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left"
                aria-expanded={open === i}
              >
                <span className="font-serif text-base lg:text-lg text-gray-900">
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full border border-warm/40 flex items-center justify-center text-warm"
                >
                  <Plus size={16} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 lg:px-6 pb-6 font-serif text-gray-900/80 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
