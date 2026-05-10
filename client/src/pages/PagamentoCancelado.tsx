import { motion } from "framer-motion";
import { ArrowLeft, AlertCircle, RefreshCw } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";
import { BOOK } from "@/data/book";

export default function PagamentoCancelado() {
  useEffect(() => {
    document.title = "Pagamento cancelado · Em Cada Célula";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex,nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <main className="min-h-screen bg-ink-deep flex items-center justify-center py-24 px-4">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 h-20 mx-auto rounded-full bg-sepia/10 border border-sepia/40 flex items-center justify-center mb-8"
        >
          <AlertCircle className="text-sepia" size={40} strokeWidth={1.5} />
        </motion.div>

        <p className="text-xs lg:text-sm tracking-[0.4em] uppercase text-sepia mb-4">
          Pagamento não concluído
        </p>

        <h1 className="font-serif text-4xl lg:text-5xl text-cream mb-6 leading-tight">
          A tua pré-encomenda{" "}
          <span className="italic text-gold-gradient">aguarda</span>.
        </h1>

        <p className="text-cream/75 text-lg font-serif leading-relaxed mb-10 max-w-lg mx-auto">
          Cancelaste o pagamento ou houve um problema. A pré-encomenda foi
          guardada — podes tentar novamente quando quiseres.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/#pre-encomenda"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-soft text-ink-deep font-medium tracking-wider uppercase text-sm px-8 py-3.5 rounded-sm transition-all glow-gold"
          >
            <RefreshCw size={16} /> Tentar novamente
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cream/70 hover:text-gold tracking-wider uppercase text-sm px-6 py-3.5 transition-colors"
          >
            <ArrowLeft size={16} /> Voltar ao início
          </Link>
        </div>

        <p className="mt-12 text-xs text-cream/50 leading-relaxed font-serif">
          Precisas de ajuda? Escreve para{" "}
          <a href={`mailto:${BOOK.payment.email}`} className="text-gold hover:underline">
            {BOOK.payment.email}
          </a>
        </p>
      </div>
    </main>
  );
}
