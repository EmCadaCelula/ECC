import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { X, Film } from "lucide-react";
import { CHAPTERS, type Chapter } from "@/data/chapters";

const ERAS = [
  "Todos",
  "Infância",
  "Adolescência",
  "Juventude",
  "Adulto Jovem",
  "Casamento",
  "México",
  "Rutura",
  "Regresso",
  "Reconstrução",
  "Hoje",
] as const;

export default function ChaptersGallery() {
  const [filter, setFilter] = useState<(typeof ERAS)[number]>("Todos");
  const [active, setActive] = useState<Chapter | null>(null);

  const filtered = useMemo(
    () =>
      filter === "Todos"
        ? CHAPTERS
        : CHAPTERS.filter(c => c.era === filter),
    [filter],
  );

  return (
    <section
      id="capitulos"
      className="relative py-24 lg:py-36 bg-gray-900/30"
    >
      <div className="container max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-4">
            34 capítulos
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl text-gray-900 mb-4">
            A vida em <span className="italic text-warm-gradient">fotogramas</span>
          </h2>
          <p className="text-gray-900/70 max-w-2xl mx-auto font-serif text-lg">
            Cada janela é um capítulo. Em breve, cada uma terá o seu próprio vídeo.
            Por agora, abre para ver a sinopse.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 lg:mb-14">
          {ERAS.map(era => (
            <button
              key={era}
              onClick={() => setFilter(era)}
              className={`px-4 py-2 text-xs lg:text-sm tracking-wider rounded-sm transition-all ${
                filter === era
                  ? "bg-warm text-ink-deep font-medium"
                  : "border border-cream/15 text-gray-900/70 hover:border-warm/40 hover:text-warm"
              }`}
            >
              {era}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((ch, i) => (
              <motion.button
                key={ch.number}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: (i % 10) * 0.03 }}
                onClick={() => setActive(ch)}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-petrol/40 via-card/60 to-ink-deep/80 border border-cream/8 hover:border-warm/40 transition-all text-left"
              >
                {/* Cinematic backdrop */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(ellipse at center, oklch(0.78 0.13 78 / 0.15), transparent 70%)`,
                  }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, oklch(0.28 0.045 220 / ${0.15 + (ch.number % 5) * 0.05}), transparent 70%), linear-gradient(${15 + ch.number * 7}deg, oklch(0.55 0.075 60 / 0.08), transparent 60%)`,
                  }}
                />
                {/* Film strip top/bottom */}
                <div className="absolute top-0 inset-x-0 h-3 flex justify-around items-center bg-gray-900/60 z-10">
                  {Array.from({ length: 6 }).map((_, k) => (
                    <span key={k} className="w-1.5 h-1.5 rounded-[1px] bg-cream/15" />
                  ))}
                </div>
                <div className="absolute bottom-0 inset-x-0 h-3 flex justify-around items-center bg-gray-900/60 z-10">
                  {Array.from({ length: 6 }).map((_, k) => (
                    <span key={k} className="w-1.5 h-1.5 rounded-[1px] bg-cream/15" />
                  ))}
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-4 lg:p-5 z-20">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-2xl lg:text-3xl text-warm-gradient leading-none">
                      {ch.number.toString().padStart(2, "0")}
                    </span>
                    <Film
                      size={14}
                      className="text-gray-900/30 group-hover:text-warm transition-colors"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm lg:text-base text-gray-900 leading-tight mb-1 group-hover:text-warm transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-[10px] lg:text-xs tracking-wider text-warm uppercase">
                      {ch.era}
                    </p>
                  </div>
                </div>

                {/* "Em breve" tag for video */}
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 px-3 py-1 bg-gray-900/80 backdrop-blur-sm border border-warm/30 text-warm text-[10px] tracking-[0.2em] uppercase rounded-sm">
                  Ler sinopse
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-gray-900/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.article
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-card border border-warm/20 p-8 lg:p-12 rounded-sm my-8"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 p-2 text-gray-900/60 hover:text-warm transition-colors"
              >
                <X size={20} />
              </button>
              <p className="text-xs tracking-[0.4em] uppercase text-warm mb-3">
                Capítulo {active.number.toString().padStart(2, "0")} · {active.era}
              </p>
              <h3 className="font-serif text-3xl lg:text-4xl text-gray-900 mb-3 leading-tight">
                {active.title}
              </h3>
              <p className="font-serif italic text-lg text-warm mb-6">
                {active.subtitle}
              </p>
              <div className="warm-divider mb-6 max-w-[120px]" />
              <p className="font-serif text-base lg:text-lg text-gray-900/85 leading-relaxed">
                {active.summary}
              </p>
              <div className="mt-8 pt-6 border-t border-cream/10 flex items-center justify-between">
                <p className="text-xs tracking-wider uppercase text-gray-900/50">
                  Excerto
                </p>
                <a
                  href="#pre-encomenda"
                  onClick={() => setActive(null)}
                  className="text-sm text-warm hover:underline tracking-wider uppercase"
                >
                  Pré-encomendar →
                </a>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
