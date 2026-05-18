import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, BookOpen } from "lucide-react";
import { useEffect, useRef } from "react";
import { BOOK } from "@/data/book";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-12, 12]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    // Disable mouse tilt on touch devices to avoid layout overflow.
    if (window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    const handle = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        mouseX.set((e.clientX / w - 0.5) * 2);
        mouseY.set((e.clientY / h - 0.5) * 2);
      });
    };
    window.addEventListener("mousemove", handle);
    return () => {
      window.removeEventListener("mousemove", handle);
      cancelAnimationFrame(raf);
    };
  }, [mouseX, mouseY]);

  const scrollToPreorder = () => {
    document.querySelector("#pre-encomenda")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.querySelector("#sobre-livro")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] flex items-center overflow-hidden vignette pt-24 lg:pt-0"
    >
      {/* Minimalist light backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-warm-50/40 via-transparent to-warm-100/20" />
        <motion.div
          aria-hidden
          className="absolute -top-40 -right-40 w-[60vw] h-[60vw] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.045 45 / 0.12), transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-40 -left-40 w-[55vw] h-[55vw] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.92 0.025 40 / 0.2), transparent 70%)",
          }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.2, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute w-0.5 h-0.5 rounded-full bg-warm/20"
            style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 37) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.05, 0.3, 0.05],
            }}
            transition={{
              duration: 8 + (i % 5),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-12">
        {/* Left: text */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs lg:text-sm tracking-[0.4em] uppercase text-warm mb-6"
          >
            Lançamento · {BOOK.releaseLabel}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-gray-900 leading-[0.95] mb-6"
          >
            Em Cada{" "}
            <span className="italic text-warm-gradient">Célula</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base lg:text-xl text-gray-700 font-serif italic leading-relaxed max-w-xl mx-auto lg:mx-0 mb-3"
          >
            "Cada uma das minhas células tem um pouco de todas as pessoas
            que partilharam a minha vida. Não é metáfora. É descrição."
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-sm tracking-[0.25em] uppercase text-warm mb-10"
          >
            — Um livro de {BOOK.author}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={scrollToPreorder}
              className="btn-apple-primary"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={16} />
                Pré-encomendar agora
              </span>
            </button>
            <button
              onClick={scrollToAbout}
              className="btn-apple-outline"
            >
              Descobrir o livro
            </button>
          </motion.div>
        </div>

        {/* Right: 3D book */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 flex items-center justify-center perspective-[1500px] w-full max-w-full"
          style={{ perspective: 1500 }}
        >
          <motion.div
            className="relative"
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Book cover */}
            <div
              className="relative w-[min(64vw,240px)] sm:w-[320px] lg:w-[380px] aspect-[4/5] shadow-2xl mx-auto"
              style={{
                transformStyle: "preserve-3d",
                boxShadow:
                  "0 20px 60px -15px oklch(0 0 0 / 0.15), 0 0 40px oklch(0.55 0.065 50 / 0.08)",
              }}
            >
              <img
                src={BOOK.cover}
                alt={`Capa do livro ${BOOK.title} de ${BOOK.author}`}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  filter: "contrast(1.05) saturate(1.05)",
                }}
                loading="eager"
                decoding="async"
              />
              {/* Title overlay on cover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <p className="font-display text-white text-xl sm:text-2xl lg:text-3xl tracking-[0.15em] uppercase drop-shadow-2xl">
                  Em Cada
                </p>
                <p className="font-serif italic text-white text-3xl sm:text-4xl lg:text-5xl drop-shadow-2xl mt-1">
                  Célula
                </p>
                <div className="warm-divider my-3 w-24" />
                <p className="font-sans text-white/90 text-xs sm:text-sm tracking-[0.3em] uppercase drop-shadow-lg">
                  {BOOK.author}
                </p>
              </div>
              {/* Spine highlight */}
              <div
                className="absolute top-0 left-0 bottom-0 w-3"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.085 0.015 230 / 0.6), transparent)",
                  transform: "translateZ(2px)",
                }}
              />
              {/* Edge */}
              <div
                className="absolute right-0 top-0 bottom-0 w-2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.93 0.025 80 / 0.3))",
                  transform: "translateZ(2px)",
                }}
              />
              {/* Light reflection */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.99 0.001 0 / 0.15) 0%, transparent 40%, transparent 60%, oklch(0.15 0.01 0 / 0.1) 100%)",
              }}
              />
            </div>

            {/* Soft shadow under book */}
            <div
              aria-hidden
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[80%] h-12 rounded-full blur-2xl"
              style={{
                background: "oklch(0 0 0 / 0.08)",
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={scrollToAbout}
        aria-label="Continuar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 hover:text-warm transition-colors hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
