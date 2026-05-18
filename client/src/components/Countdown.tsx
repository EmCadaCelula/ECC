import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BOOK } from "@/data/book";

function calc(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export default function Countdown() {
  const [t, setT] = useState(() => calc(BOOK.releaseDate));

  useEffect(() => {
    const id = setInterval(() => setT(calc(BOOK.releaseDate)), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "Dias", value: t.d },
    { label: "Horas", value: t.h },
    { label: "Minutos", value: t.m },
    { label: "Segundos", value: t.s },
  ];

  return (
    <section className="relative py-16 lg:py-24 bg-gray-900/40 border-y border-warm/10">
      <div className="container max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-3"
        >
          Lançamento oficial
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-3xl lg:text-5xl text-gray-900 mb-2"
        >
          24 de julho de 2026 · 21h00
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-900/70 italic font-serif mb-12"
        >
          No DOC 79 Wine Bar — também aniversário do autor
        </motion.p>

        {t.done ? (
          <p className="text-2xl lg:text-3xl font-serif text-warm-gradient italic">
            O livro está lançado.
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-3 lg:gap-6 max-w-3xl mx-auto">
            {items.map((it, i) => (
              <motion.div
                key={it.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="relative group"
              >
                <div className="relative bg-card/40 backdrop-blur-sm border border-warm/15 rounded-sm py-5 lg:py-8 px-2 lg:px-4 overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-warm/40" />
                  <p
                    className="font-display text-3xl sm:text-5xl lg:text-7xl text-warm-gradient tabular-nums leading-none"
                    aria-live="polite"
                  >
                    {it.value.toString().padStart(2, "0")}
                  </p>
                  <p className="text-[10px] lg:text-xs tracking-[0.3em] uppercase text-gray-900/60 mt-3 lg:mt-4">
                    {it.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
