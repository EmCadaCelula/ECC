import { motion } from "framer-motion";
import { BookMarked, Feather, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testemunhos"
      className="relative py-24 lg:py-36 bg-gray-900/40 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 20% 30%, oklch(0.55 0.075 60 / 0.2), transparent 60%), radial-gradient(ellipse at 80% 70%, oklch(0.78 0.13 78 / 0.1), transparent 60%)",
        }}
      />

      <div className="container max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-4">
            Vozes
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl text-gray-900">
            Prefácio &amp; <span className="italic text-warm-gradient">Testemunhos</span>
          </h2>
        </motion.div>

        {/* Featured: prefácio (texto autorizado pendente) */}
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto max-w-3xl bg-gradient-to-br from-card/80 to-card/30 border border-warm/20 p-8 lg:p-12 rounded-sm mb-10 glow-warm"
        >
          <Quote
            aria-hidden
            className="absolute -top-5 -left-3 text-warm bg-background p-1.5"
            size={44}
          />
          <div className="flex items-center gap-3 mb-4 text-warm">
            <Feather size={16} />
            <p className="text-[10px] tracking-[0.4em] uppercase">
              Prefácio · em revisão final
            </p>
          </div>
          <p className="font-serif italic text-lg lg:text-xl text-gray-900/90 leading-[1.6]">
            O prefácio de Em Cada Célula é assinado pelo{" "}
            <strong className="not-italic text-gray-900">Dr. Carlos Martins</strong>,
            e será partilhado integralmente nos dias que antecedem o lançamento.
            Será uma das primeiras vozes a abrir o livro — e, talvez, a primeira a
            descrevê-lo melhor do que o próprio autor.
          </p>
          <figcaption className="mt-8 pt-5 border-t border-warm/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-warm/40 to-sepia/40 flex items-center justify-center font-display text-warm-gradient text-sm">
              CM
            </div>
            <div>
              <p className="font-serif text-gray-900 text-lg">Dr. Carlos Martins</p>
              <p className="text-xs tracking-[0.2em] uppercase text-warm mt-1">
                Autor do prefácio
              </p>
            </div>
          </figcaption>
        </motion.figure>

        {/* Reader testimonials placeholder — convite para enviar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-center max-w-2xl mx-auto"
        >
          <BookMarked className="text-warm mx-auto mb-4" size={28} />
          <p className="font-serif italic text-gray-900/80 text-base lg:text-lg leading-relaxed">
            Os testemunhos dos primeiros leitores vão sendo publicados aqui à
            medida que o livro chega às mãos certas. Se já tiveste acesso a um
            excerto e quiseres partilhar a tua leitura,{" "}
            <a
              href="#contacto"
              className="text-warm underline underline-offset-4 decoration-gold/40 hover:decoration-gold transition-all not-italic"
            >
              escreve-nos
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}
