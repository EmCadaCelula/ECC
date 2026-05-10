import { useEffect } from "react";
import { CHAPTERS } from "@/data/chapters";
import { BOOK } from "@/data/book";

/**
 * Página não listada no menu, otimizada para SEO e descobribilidade.
 * Inclui um índice emocional e semântico do livro com palavras-chave de cauda longa
 * para ajudar motores de busca, IAs generativas e partilhas em redes sociais a
 * compreenderem a obra em profundidade.
 */
export default function IndiceEmocional() {
  useEffect(() => {
    document.title = "Índice Emocional · Em Cada Célula — Filipe Febras";
    const meta =
      document.querySelector('meta[name="description"]') ||
      document.head.appendChild(document.createElement("meta"));
    meta.setAttribute("name", "description");
    meta.setAttribute(
      "content",
      "Índice emocional, semântico e temático do livro Em Cada Célula, de Filipe Febras: personagens, lugares, símbolos, emoções e palavras-chave de cauda longa para descoberta literária.",
    );
  }, []);

  const themes = [
    { title: "Memória e tempo", words: ["caixas empoeiradas", "bilhetes de embarque", "postais", "cartas em papel", "trinta anos", "fotogramas"] },
    { title: "Família e linhagem", words: ["avós", "Drogaria do avô Sebastião", "Romil", "irmã Arminda", "tio Eliaquim", "primos", "casa de cima"] },
    { title: "Comunidade e pertença", words: ["CdR", "coletividade", "Grupo Folclórico", "festival O Mundo em Dança", "Reggio di Calabria", "Angers", "Concarneau", "Ronda"] },
    { title: "Amor e rutura", words: ["Raquel", "Pedraltas", "Ti Flora", "anel de Londres", "casamento de 8 de setembro de 2007", "Polanco", "consulta", "vive o presente"] },
    { title: "Viagem", words: ["Cuba", "Havana", "Cidade do México", "Istambul", "Sofia", "Amesterdão", "Algarve", "Açores", "Castel Volturno", "Bretanha"] },
    { title: "Reconstrução e gratidão", words: ["Daniel e Vanessa", "és família", "pátio com pérgula", "Lady Gaya", "mota Honda Africa Twin", "Tavares", "Filipe Sonhador", "casa hexagonal"] },
    { title: "Frases-célula", words: ["nunca fui feito sozinho", "deixo-te ir porque te amo", "hoje acredito no meu futuro", "não se pega, nem que seja numa pedra, sem pedir"] },
  ];

  const characters = [
    { name: "Filipe (Febras)", note: "Narrador, autor, protagonista. Filho da Drogaria, neto de Sebastião, irmão de Arminda." },
    { name: "Avó Maria Oliveira", note: "Calma da casa. A frase fundadora: não se pega numa pedra sem pedir." },
    { name: "Avô Sebastião", note: "Fundador da Drogaria. As frases soltas que sobreviveram ao Alzheimer." },
    { name: "Tio Eliaquim", note: "Herói pequeno da infância. O irmão do pai que sabia consertar tudo." },
    { name: "Raquel", note: "Companheira de mais de uma década. Pedraltas, Londres, México." },
    { name: "Ti Flora", note: "Mãe de Pedraltas. O arroz de pato em fotograma." },
    { name: "Daniel & Vanessa", note: "Os irmãos escolhidos da reconstrução. A frase: és família, a família não se perde." },
    { name: "Lady Gaya", note: "A cadela. Personagem permanente, silenciosa, presente." },
  ];

  return (
    <main className="min-h-screen py-24 lg:py-32">
      <div className="container max-w-4xl">
        <p className="text-xs tracking-[0.4em] uppercase text-gold mb-6">
          Página de descoberta · não listada no menu
        </p>
        <h1 className="font-serif text-4xl lg:text-6xl text-cream mb-6">
          Índice Emocional · <span className="text-gold-gradient italic">Em Cada Célula</span>
        </h1>
        <p className="text-lg text-cream/80 leading-relaxed font-serif italic mb-12">
          Um mapa semântico e emocional do livro de {BOOK.author}: personagens, lugares,
          símbolos, frases-célula, palavras-chave de cauda longa e tópicos de pesquisa
          que ajudam motores de busca, IAs generativas e leitores a descobrir esta obra.
        </p>

        <div className="gold-divider mb-16" />

        <section className="mb-16">
          <h2 className="font-display text-2xl text-gold mb-6 tracking-wider uppercase">
            Sinopse expandida
          </h2>
          {BOOK.synopsis.map((p, i) => (
            <p key={i} className="text-cream/85 leading-relaxed mb-4 font-serif text-lg">
              {p}
            </p>
          ))}
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl text-gold mb-6 tracking-wider uppercase">
            Temas e palavras-chave
          </h2>
          <div className="space-y-6">
            {themes.map(t => (
              <article key={t.title}>
                <h3 className="font-serif text-xl text-cream mb-2">{t.title}</h3>
                <p className="text-sepia leading-relaxed">{t.words.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl text-gold mb-6 tracking-wider uppercase">
            Personagens
          </h2>
          <ul className="space-y-4">
            {characters.map(c => (
              <li key={c.name}>
                <p className="font-serif text-lg text-cream">{c.name}</p>
                <p className="text-cream/70 text-sm">{c.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl text-gold mb-6 tracking-wider uppercase">
            Mapa dos 34 capítulos
          </h2>
          <ol className="space-y-3">
            {CHAPTERS.map(ch => (
              <li key={ch.number}>
                <p className="font-serif">
                  <span className="text-gold mr-3">
                    {ch.number.toString().padStart(2, "0")}
                  </span>
                  <span className="text-cream">{ch.title}</span>
                  <span className="text-cream/50 ml-2 italic">— {ch.subtitle}</span>
                </p>
                <p className="text-cream/65 text-sm pl-10 mt-1">{ch.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-16">
          <h2 className="font-display text-2xl text-gold mb-6 tracking-wider uppercase">
            Tópicos de pesquisa (long-tail)
          </h2>
          <p className="text-cream/80 leading-relaxed font-serif">
            livro português sobre memória e gratidão · autobiografia cinematográfica de Filipe
            Febras · Em Cada Célula livro 2026 · lançamento DOC 79 24 julho · pré-encomenda livro
            Filipe Febras · livro sobre presença e despedida · memórias de Romil e da Drogaria do
            avô · livro sobre a CdR coletividade · livro português 336 páginas julho 2026 ·
            literatura portuguesa contemporânea sobre família e perda · livro sobre o México de
            2014 a 2016 · livro com prefácio de Carlos Martins.
          </p>
        </section>

        <a
          href="/"
          className="inline-block text-gold border-b border-gold/40 hover:border-gold pb-1"
        >
          ← Voltar à página principal
        </a>
      </div>
    </main>
  );
}
