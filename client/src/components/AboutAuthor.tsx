import { motion } from "framer-motion";
import { BOOK } from "@/data/book";
import { Instagram, Facebook } from "lucide-react";

export default function AboutAuthor() {
  return (
    <section id="autor" className="relative py-24 lg:py-36">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative mx-auto max-w-sm lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              {/* Stylized portrait placeholder using SVG */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse 70% 50% at 50% 35%, oklch(0.55 0.075 60 / 0.5) 0%, transparent 60%),
                    radial-gradient(ellipse 90% 90% at 50% 100%, oklch(0.28 0.045 220 / 0.6) 0%, transparent 70%),
                    linear-gradient(180deg, oklch(0.155 0.015 225) 0%, oklch(0.085 0.015 230) 100%)
                  `,
                }}
              />
              <svg
                viewBox="0 0 400 500"
                className="absolute inset-0 w-full h-full opacity-95"
                aria-label={`Retrato de ${BOOK.author}`}
              >
                <defs>
                  <linearGradient id="skin" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.55 0.075 60)" />
                    <stop offset="100%" stopColor="oklch(0.35 0.055 50)" />
                  </linearGradient>
                  <linearGradient id="hair" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.85 0.015 80)" />
                    <stop offset="100%" stopColor="oklch(0.5 0.01 80)" />
                  </linearGradient>
                  <linearGradient id="shirt" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.22 0.025 225)" />
                    <stop offset="100%" stopColor="oklch(0.12 0.015 225)" />
                  </linearGradient>
                </defs>
                {/* Shoulders */}
                <path
                  d="M 60 500 Q 80 360 200 340 Q 320 360 340 500 Z"
                  fill="url(#shirt)"
                />
                {/* Neck */}
                <rect x="172" y="260" width="56" height="80" fill="url(#skin)" />
                {/* Face */}
                <ellipse cx="200" cy="200" rx="85" ry="105" fill="url(#skin)" />
                {/* Hair: grisalho */}
                <path
                  d="M 115 175 Q 110 100 200 90 Q 290 100 285 180 Q 280 145 250 130 Q 200 115 150 130 Q 120 145 115 175 Z"
                  fill="url(#hair)"
                />
                {/* Beard */}
                <path
                  d="M 130 220 Q 140 290 200 305 Q 260 290 270 220 Q 260 245 230 250 Q 200 254 170 250 Q 140 245 130 220 Z"
                  fill="url(#hair)"
                  opacity="0.85"
                />
                {/* Eyes */}
                <ellipse cx="170" cy="195" rx="6" ry="3" fill="oklch(0.15 0.01 225)" />
                <ellipse cx="230" cy="195" rx="6" ry="3" fill="oklch(0.15 0.01 225)" />
                {/* Eyebrows */}
                <path d="M 158 180 Q 170 175 184 182" stroke="oklch(0.5 0.015 80)" strokeWidth="3" fill="none" />
                <path d="M 216 182 Q 230 175 242 180" stroke="oklch(0.5 0.015 80)" strokeWidth="3" fill="none" />
                {/* Nose */}
                <path d="M 200 200 Q 195 220 200 235 Q 205 232 210 230" stroke="oklch(0.4 0.06 50)" strokeWidth="2" fill="none" opacity="0.5" />
                {/* Mouth (subtle) */}
                <path d="M 185 250 Q 200 256 215 250" stroke="oklch(0.4 0.05 40)" strokeWidth="1.5" fill="none" />
              </svg>

              {/* Frame */}
              <div className="absolute inset-0 border border-warm/30 pointer-events-none" />
              <div className="absolute -top-2 -right-2 w-16 h-16 border-t border-r border-warm/50" />
              <div className="absolute -bottom-2 -left-2 w-16 h-16 border-b border-l border-warm/50" />

              {/* Caption strip */}
              <div className="absolute bottom-0 inset-x-0 bg-gray-900/80 backdrop-blur-sm border-t border-warm/20 px-4 py-3">
                <p className="font-display text-sm text-gray-900 tracking-[0.25em] uppercase">
                  {BOOK.author}
                </p>
                <p className="text-[10px] tracking-wider text-warm uppercase mt-1">
                  Romil · Portugal · 2026
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-4">
              Sobre o autor
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mb-6">
              Filipe <span className="italic text-warm-gradient">Febras</span>
            </h2>

            <div className="space-y-5 font-serif text-base lg:text-lg text-gray-900/85 leading-[1.85]">
              <p>
                Nascido em Romil em 1976, Filipe Febras cresceu entre os corredores
                da Drogaria do avô Sebastião e os ensaios da CdR — a coletividade
                que entrou na sua vida aos três anos e nunca saiu.
              </p>
              <p>
                Antes deste livro, viveu vidas suficientes para enchê-lo: a tropa em
                Lamego, o casamento em 2007, dois anos no México, uma rutura em 2016
                e um regresso silencioso a Romil. Pelo meio, viagens a Cuba, Itália,
                França, Grécia, Inglaterra, Holanda e Turquia.
              </p>
              <p>
                <em>Em Cada Célula</em> é o seu primeiro livro. Escreveu-o aos cinquenta
                anos, em casa, na cozinha, com a Lady Gaya enroscada à janela — não
                como autobiografia, mas como ato público de gratidão a quem o fez.
              </p>
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href={BOOK.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 border border-warm/30 text-gray-900/80 hover:text-warm hover:border-warm transition-all rounded-sm text-sm"
              >
                <Instagram size={16} />
                {BOOK.social.instagramHandle}
              </a>
              <a
                href="https://facebook.com/EmCadaCelula"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 border border-warm/30 text-gray-900/80 hover:text-warm hover:border-warm transition-all rounded-sm text-sm"
              >
                <Facebook size={16} />
                Facebook
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
