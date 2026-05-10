import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "#sobre-livro", label: "Sobre o Livro" },
  { href: "#capitulos", label: "Capítulos" },
  { href: "#autor", label: "Autor" },
  { href: "#testemunhos", label: "Testemunhos" },
  { href: "#faq", label: "FAQ" },
  { href: "#pre-encomenda", label: "Pré-encomenda", highlight: true },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 120],
    ["oklch(0.105 0.012 225 / 0)", "oklch(0.085 0.015 230 / 0.85)"],
  );
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1]);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      style={{ backgroundColor: bg }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 left-0 right-0 h-px gold-divider"
      />
      <div className="container flex items-center justify-between py-4 lg:py-5">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-base lg:text-lg tracking-[0.2em] text-cream hover:text-gold transition-colors uppercase"
        >
          Em Cada <span className="text-gold">Célula</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className={`text-sm tracking-wider transition-all hover:text-gold ${
                  link.highlight
                    ? "px-5 py-2 border border-gold/40 text-gold rounded-sm hover:bg-gold hover:text-ink-deep"
                    : "text-cream/80"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(o => !o)}
          className="lg:hidden text-cream p-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden overflow-hidden bg-ink-deep/95 backdrop-blur-md"
      >
        <ul className="container py-6 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className={`block w-full text-left py-2 text-base tracking-wide transition-colors ${
                  link.highlight ? "text-gold font-medium" : "text-cream/85 hover:text-gold"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.nav>
  );
}
