/**
 * Os 34 capítulos do livro "Em Cada Célula", de Filipe Febras.
 * Resumos curtos para a galeria interativa.
 */
export interface Chapter {
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  era: string;
}

export const CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Romil e a Drogaria",
    subtitle: "A casa em cima do trabalho",
    summary:
      "A Drogaria do avô Sebastião, três gerações em Romil, e a casa de cima onde a família vivia literalmente sobre o que fazia.",
    era: "Infância",
  },
  {
    number: 2,
    title: "Os avós, ou o 7-up",
    subtitle: "Gestos pequenos, gramáticas grandes",
    summary:
      "A avó Maria a passar o copo às escondidas, o avô Sebastião a perder os nomes mas nunca o da Maria, e a frase que ficou: não se pega, nem que seja numa pedra, sem pedir.",
    era: "Infância",
  },
  {
    number: 3,
    title: "Os primos, o trator, e o tio Eliaquim",
    subtitle: "A cidade dos caracóis",
    summary:
      "A cidade construída no quintal, o trator que a destruiu e a vingança fundadora. Os primos, o tio Eliaquim e o cheiro da graxa antes do cheiro dos livros.",
    era: "Infância",
  },
  {
    number: 4,
    title: "A CdR das células",
    subtitle: "A coletividade dentro de casa",
    summary:
      "A coletividade fundada em 1971, o coro infantil aos três anos, a placa do grupo folclórico, e as viagens que abriram o mundo: Reggio, Angers, Concarneau, Grécia, Açores, Castel Volturno, Ronda.",
    era: "Adolescência",
  },
  {
    number: 5,
    title: "Lamego, a tropa, o kispo",
    subtitle: "É exatamente por isso que devia vir para aqui",
    summary:
      "Voluntariar-se para os Rangers, o kispo posto em formação, o capitão sem ironia, a senhora desconhecida do comboio inundado a falar a vida inteira a um miúdo de dezoito anos.",
    era: "Juventude",
  },
  {
    number: 6,
    title: "JVideo, o Zé, e o Verão Fundador",
    subtitle: "O grupo que se desmembrou",
    summary:
      "O clube de vídeo, o Zé Carlos voluntário-de-tudo, e o verão em que tudo se cruzou — amizades fundadoras, primeiras decisões adultas, e o nome Nobel ainda por aparecer.",
    era: "Juventude",
  },
  {
    number: 7,
    title: "As cartas e o Covão da Ponte",
    subtitle: "Papel verdadeiro, mãos verdadeiras",
    summary:
      "A correspondência em papel de carta verdadeiro, o Covão da Ponte, e as raparigas de Pedraltas que, numa t-shirt da Raquel, deram o nome Nobel.",
    era: "Juventude",
  },
  {
    number: 8,
    title: "As ruturas, a Cuba, o Canadá, o regresso",
    subtitle: "Sair para perceber que é preciso voltar",
    summary:
      "As ruturas que precederam o reatamento, a primeira viagem a Cuba com o Costela, o Canadá em standby, e a decisão silenciosa de voltar.",
    era: "Adulto Jovem",
  },
  {
    number: 9,
    title: "Pedraltas, a família dela",
    subtitle: "Dez Natais à mesa da Ti Flora",
    summary:
      "A entrada na família dela, a Ti Flora, o arroz de pato em fotograma, e a sensação rara de ser recebido sem condições.",
    era: "Adulto Jovem",
  },
  {
    number: 10,
    title: "Londres, o anel",
    subtitle: "O sim antes da pergunta",
    summary:
      "Londres em fim de tarde, o anel comprado em silêncio, o pedido feito sem ensaio, e a resposta que já tinha sido dada antes da pergunta.",
    era: "Adulto Jovem",
  },
  {
    number: 11,
    title: "O missal e o casamento, 8 de setembro de 2007",
    subtitle: "Mariscos às quatro da manhã",
    summary:
      "O dia em que tudo se juntou na Beira interior — a igreja, os votos, os mariscos a chegarem à mesa às quatro da manhã, e a alegria toda numa só fotografia.",
    era: "Casamento",
  },
  {
    number: 12,
    title: "As viagens com a Raquel",
    subtitle: "Mapas dobrados de tantas vezes",
    summary:
      "Uma década inteira de viagens partilhadas, com a palavra filhos posta sem licença em alguns mapas e nunca cumprida.",
    era: "Casamento",
  },
  {
    number: 13,
    title: "Istambul e Sofia, agosto de 2011",
    subtitle: "A velha turca e a frase em silêncio",
    summary:
      "A travessia do Bósforo, a velha turca que disse com os olhos o que mais ninguém disse, e Sofia a meio do caminho como pausa para respirar.",
    era: "Casamento",
  },
  {
    number: 14,
    title: "Amesterdão e a tarde dos cogumelos",
    subtitle: "Risos num barco que se afastava",
    summary:
      "A tarde absurda em Amesterdão, a Raquel a rir às gargalhadas no barco, o Hélder ao lado, e a memória que se tornou, sem se saber, despedida.",
    era: "Casamento",
  },
  {
    number: 15,
    title: "A viagem ao Algarve",
    subtitle: "O verão antes do antes",
    summary:
      "Os últimos dias inteiros antes da assimetria começar a pesar — sal na pele, vento atlântico, e silêncios que ainda não sabiam o que iam ser.",
    era: "Casamento",
  },
  {
    number: 16,
    title: "Cidade do México, 2014-2016",
    subtitle: "Polanco e a casa que parecia outra",
    summary:
      "Os dois anos no México que mudaram tudo — a consulta da Raquel em Polanco, a luz diferente, e a sensação de que se vivia simultaneamente em duas vidas.",
    era: "México",
  },
  {
    number: 17,
    title: "Cuba 2.ª, outubro 2015",
    subtitle: "Os dois crocodilos no pátio",
    summary:
      "O regresso a Cuba, os dois crocodilos vivos num pátio em Havana, o calor pesado, e a viagem que parecia tentar segurar o que já estava a partir.",
    era: "México",
  },
  {
    number: 18,
    title: "A assimetria invisível",
    subtitle: "Aquilo que ninguém vê",
    summary:
      "O capítulo onde se nomeia o que durante anos ficou sem nome — a assimetria que vai crescendo entre duas pessoas que ainda se amam.",
    era: "México",
  },
  {
    number: 19,
    title: "Natal de 2015",
    subtitle: "O último almoço antes de tudo",
    summary:
      "O Natal em Pedraltas com a sensação de antesala, a árvore, os miúdos, e a certeza ainda não dita.",
    era: "México",
  },
  {
    number: 20,
    title: "A consulta",
    subtitle: "Polanco, Cidade do México",
    summary:
      "A sala em Polanco, o relógio na parede, a frase que mudou os tempos verbais. O depois começou ali.",
    era: "Rutura",
  },
  {
    number: 21,
    title: "A morte do nome",
    subtitle: "O que ninguém chama, deixa de existir",
    summary:
      "Em maio de 2016, com a saída da Raquel e a evaporação da família de Pedraltas, o Nobel morreu — não por decreto, por silêncio.",
    era: "Rutura",
  },
  {
    number: 22,
    title: "A chegada",
    subtitle: "Voltar a Romil sem mapa",
    summary:
      "O regresso a Portugal, a casa de Romil sempre com a porta aberta, e a aprendizagem lenta de habitar de novo um nome só.",
    era: "Regresso",
  },
  {
    number: 23,
    title: "A matéria branca",
    subtitle: "O cérebro que se reorganiza",
    summary:
      "O capítulo do diagnóstico, das ressonâncias, e da matéria branca que continua a ligar tudo mesmo quando parece que já não.",
    era: "Regresso",
  },
  {
    number: 24,
    title: "As que passaram",
    subtitle: "Capítulo curto, propositadamente",
    summary:
      "Mulheres que passaram entre 2017 e 2024 — sem ordem, sem julgamento, com o respeito de quem soube ficar pouco e bem.",
    era: "Regresso",
  },
  {
    number: 25,
    title: "A mota e a Lady Gaya",
    subtitle: "Honda Africa Twin, sábados de chuva fina",
    summary:
      "O Tavares, os passeios de mota, e a Lady Gaya que aparece como personagem permanente — silenciosa, presente, decisiva.",
    era: "Regresso",
  },
  {
    number: 26,
    title: "3 de junho de 2020",
    subtitle: "Quatro e cinquenta e uma da manhã",
    summary:
      "O WhatsApp da Raquel — vive o presente — recebido sem o conseguir ler. A mensagem que só foi entregue anos depois, por desvio.",
    era: "Regresso",
  },
  {
    number: 27,
    title: "O Daniel e a Vanessa",
    subtitle: "Em duas frases, devolveste-me o projeto",
    summary:
      "O Daniel — Frango — segundo irmão que nunca houve mas que existe; a Vanessa, irmã inesperada; e a frase de janeiro de 2026: és família.",
    era: "Reconstrução",
  },
  {
    number: 28,
    title: "O curso, o projeto, a queda",
    subtitle: "Tentar e voltar a tentar",
    summary:
      "O regresso ao estudo, o projeto adiado, a queda que doeu, e o reaprender a levantar sem fazer alarido.",
    era: "Reconstrução",
  },
  {
    number: 29,
    title: "dezembro 2025, os Natais de Pedraltas",
    subtitle: "Dez Natais que continuam aqui",
    summary:
      "A retrospectiva dos dez anos de Natais em casa da Ti Flora, escrita já com a distância de quem agradece em vez de doer.",
    era: "Reconstrução",
  },
  {
    number: 30,
    title: "2 de janeiro de 2026, o pátio",
    subtitle: "Pérgula, gin, três segundos",
    summary:
      "A frase no pátio com pérgula, dita pela Vanessa em três segundos: és família, a família não se perde. O capítulo que reabriu uma vida.",
    era: "Reconstrução",
  },
  {
    number: 31,
    title: "Em surdina",
    subtitle: "O que se faz quando ninguém vê",
    summary:
      "A vida pequena, doméstica, em surdina — café da manhã, Lady Gaya à janela, escrever devagar. Onde, afinal, está quase tudo o que importa.",
    era: "Hoje",
  },
  {
    number: 32,
    title: "Os sobrinhos",
    subtitle: "Sete vezes tio",
    summary:
      "Os sobrinhos das várias casas — Tita, Mia, Matilde, Diogo, Ticas, Toninho, Dani — e o desenho de uma menina com um peixe e um coração que fechou um arco vindo de muito longe.",
    era: "Hoje",
  },
  {
    number: 33,
    title: "O Filipe Sonhador",
    subtitle: "A casa hexagonal que não vai ser construída",
    summary:
      "Three Thousand Years of Longing, a casa imaginada com jardim interior, a mulher do sonho, os filhos que talvez não venham. Deixo-te ir porque te amo.",
    era: "Hoje",
  },
  {
    number: 34,
    title: "O livro como gratidão",
    subtitle: "Hoje acredito no meu futuro",
    summary:
      "A última manhã, o último parágrafo, o desfile dos nomes. O livro como ato de gratidão e a frase que fecha tudo: hoje acredito no meu futuro.",
    era: "Hoje",
  },
];
