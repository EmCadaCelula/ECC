import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { BOOK } from "@/data/book";

export default function AboutBook() {
  return (
    <section
      id="sobre-livro"
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-4">
            Sobre o livro
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl text-gray-900">
            Um livro sobre{" "}
            <span className="italic text-warm-gradient">presença</span>
          </h2>
          <div className="warm-divider mt-8 max-w-xs mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Synopsis */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-7 space-y-6"
          >
            {BOOK.synopsis.map((p, i) => (
              <p
                key={i}
                className={`font-serif text-lg lg:text-xl leading-[1.85] text-gray-900/85 ${
                  i === 0 ? "dropcap" : ""
                }`}
              >
                {p}
              </p>
            ))}

            <div className="flex flex-wrap gap-4 pt-6 text-sm text-warm">
              <span className="px-4 py-2 border border-sepia/30 rounded-sm tracking-wider uppercase text-xs">
                {BOOK.pages} páginas
              </span>
              <span className="px-4 py-2 border border-sepia/30 rounded-sm tracking-wider uppercase text-xs">
                Capa de cartolina
              </span>
              <span className="px-4 py-2 border border-sepia/30 rounded-sm tracking-wider uppercase text-xs">
                E-book disponível
              </span>
              <span className="px-4 py-2 border border-sepia/30 rounded-sm tracking-wider uppercase text-xs">
                Português europeu
              </span>
            </div>
          </motion.div>

          {/* Featured pull quote */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <div className="relative bg-card/40 backdrop-blur-sm border border-warm/15 p-8 lg:p-10 rounded-sm">
              <Quote
                className="absolute -top-4 -left-3 text-warm/60 bg-background p-1"
                size={36}
              />
              <p className="font-serif italic text-2xl lg:text-3xl text-gray-900 leading-snug">
                Há partes de mim que só existem porque alguém, em algum momento,
                olhou para mim. Sem esse olhar, não existiam.
              </p>
              <p className="mt-6 text-xs tracking-[0.3em] uppercase text-warm">
                — Excerto do Cap. 00
              </p>
            </div>
          </motion.aside>
        </div>

        {/* Excerpts grid */}
        <div className="mt-24 lg:mt-32">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-xl lg:text-2xl text-warm tracking-[0.3em] uppercase text-center mb-12"
          >
            Frases-célula
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOOK.excerpts.map((e, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative bg-gradient-to-br from-card/60 to-card/20 border border-cream/8 hover:border-warm/30 p-6 lg:p-8 rounded-sm transition-all duration-500"
              >
                <span
                  aria-hidden
                  className="absolute top-3 left-4 font-display text-5xl text-warm/20 group-hover:text-warm/50 transition-colors"
                >
                  "
                </span>
                <blockquote className="font-serif italic text-base lg:text-lg text-gray-900/90 leading-relaxed pt-6">
                  {e.text}
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-cream/10 text-[11px] tracking-[0.25em] uppercase text-warm">
                  {e.from}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
