// @ts-check
/**
 * Kōza Brazilian Portuguese (pt-BR) metadata catalog.
 * Status: draft (machine/AI-assisted, pending human review).
 */

export const STAGES = {
  zero: {
    shortLabel: "Primeiros passos",
    label: "Etapa 1 · Primeiros passos",
    badge: "Zero",
    description:
      "Sons, ritmo de moras, os três sistemas de escrita e suas primeiras frases completas em japonês sem pânico de livro didático.",
  },
  n5: {
    shortLabel: "Sobrevivência diária",
    label: "Etapa 2 · Sobrevivência diária",
    badge: "JLPT N5",
    description:
      "Partículas essenciais, verbos polidos, números e horas, adjetivos, contadores, comparações e o canivete suíço da forma て.",
  },
  n4: {
    shortLabel: "Ritmo cotidiano",
    label: "Etapa 3 · Ritmo cotidiano",
    badge: "JLPT N4",
    description:
      "Fala informal, orações subordinadas, potenciais, favores direcionais, os quatro «se», pares transitivos e contrações reais.",
  },
  n3: {
    shortLabel: "Textura real",
    label: "Etapa 4 · Textura real",
    badge: "JLPT N3",
    description:
      "Drama passivo, causativos, 〜てしまう de arrependimento, evidencialidade, んだ explicativo, frases em aberto e verbos compostos.",
  },
  n2: {
    shortLabel: "Precisão social",
    label: "Etapa 5 · Precisão social",
    badge: "JLPT N2",
    description:
      "Keigo respeitoso e humilde, frases amortecedoras no trabalho, registro formal, estilo jornalístico, mimese e indireção.",
  },
  n1: {
    shortLabel: "Ecos literários",
    label: "Etapa 6 · Ecos literários",
    badge: "JLPT N1",
    description:
      "Fósseis do japonês clássico na fala moderna, contraste retórico, expressões de quatro caracteres e leitura de ensaios e ficção.",
  },
};

export const CAST = {
  leo: {
    role: "Recém-chegado em Kichijōji",
    bio: "Chegou a Tóquio com um caderno amassado, otimismo heroico e o dom de dizer quase a palavra japonesa certa no pior momento possível.",
  },
  mika: {
    role: "Vizinha e salvadora imperturbável",
    bio: "Vizinha e colega de trabalho do Leo que traduz tanto suas emergências gramaticais quanto o clima social implícito de Tóquio.",
  },
  kenji: {
    role: "Dono do Kissaten Kohaku",
    bio: "Comanda o café retrô do bairro, prepara meticuloso café no sifão e trata erros de partículas como pequenos mistérios que valem ser resolvidos com torrada.",
  },
  takahashi: {
    role: "Gerente de departamento",
    bio: "Calmo, impecavelmente polido e o motivo pelo qual Leo acaba aprendendo por que formas informais não combinam com reuniões de segunda-feira de manhã.",
  },
  mochi: {
    role: "Gata tricolor do bairro",
    bio: "Realeza local que tira sonecas fora do Kissaten Kohaku e estrela sem nenhum remorso metade das histórias do Leo sobre adjetivos e voz passiva.",
  },
};

export const CURRICULUM_META = {
  "three-scripts-convenience-store": {
    levelBadge: "Zero",
    title: "Três escritas entram em uma loja de conveniência",
    subtitle: "Ritmo de moras, vogais longas e por que o japonês usa hiragana, katakana e kanji ao mesmo tempo",
    summary:
      "Leo tenta comprar um onigiri às 7h da manhã e descobre por que o japonês precisa de três escritas, pronúncia por batidas e cuidado com a duração das vogais para não confundir tia com avó.",
    focusPoints: [
      "Papéis do hiragana, katakana e kanji",
      "Batidas de mora, っ e ん",
      "Vogais longas e primeiras frases de sobrevivência",
    ],
  },
  "hiragana-part-1": {
    levelBadge: "Zero",
    title: "Hiragana Parte 1: Das vogais à fileira N (あ–の)",
    subtitle: "Mnemônicos visuais para os primeiros 25 caracteres hiragana e leitura das suas primeiras palavras reais",
    summary:
      "Durante o café da manhã no Kissaten Kohaku, Leo aprende de あ a の usando desenhos lado a lado e sobrepostos — e lê すし, ねこ, いぬ e さかな antes de o café esfriar.",
    focusPoints: [
      "Vogais (あ–お), fileira K (か–こ) e fileira S (さ–そ)",
      "Fileira T (た–と) e fileira N (な–の)",
      "Mnemônicos visuais lado a lado e sobrepostos + primeiras palavras",
    ],
  },
  "hiragana-part-2": {
    levelBadge: "Zero",
    title: "Hiragana Parte 2: Da fileira H a ん e os caracteres parecidos (は–ん)",
    subtitle: "Mnemônicos visuais para os últimos 21 hiragana e a cura para os parecidos ぬ/め, わ/れ/ね e る/ろ",
    summary:
      "Em um banco do Parque Inokashira, Leo completa todos os 46 hiragana com sobreposições interativas e domina os famosos trios parecidos observando suas pontinhas reveladoras.",
    focusPoints: [
      "Fileira H (は–ほ), fileira M (ま–も) e fileira Y (や–よ)",
      "Fileira R (ら–ろ) e fileira W/N (わ・を・ん)",
      "Cura para os parecidos: ぬ vs. め, わ vs. れ vs. ね e る vs. ろ",
    ],
  },
  "katakana-part-1": {
    levelBadge: "Zero",
    title: "Katakana Parte 1: Ângulos retos e gêmeos do hiragana (ア–ノ)",
    subtitle: "Mnemônicos visuais para os primeiros 25 katakana aproveitando formas familiares do hiragana",
    summary:
      "Caminhando pela galeria Sunroad em Kichijōji, Leo descobre que metade do katakana são gêmeos do hiragana com um corte geométrico e começa a ler placas reais como ケーキ, タクシー e ノート.",
    focusPoints: [
      "Vogais katakana (ア–オ), fileira K (カ–コ) e fileira S (サ–ソ)",
      "Fileira T (タ–ト) e fileira N (ナ–ノ)",
      "Gêmeos do hiragana (カ/か, キ/き, セ/せ) e leitura de placas",
    ],
  },
  "katakana-part-2": {
    levelBadge: "Zero",
    title: "Katakana Parte 2: Da fileira H a ン e o duelo シ/ツ · ソ/ン (ハ–ン)",
    subtitle: "Mnemônicos visuais para os últimos 21 katakana mais o truque de direção do traço para シ/ツ e ソ/ン",
    summary:
      "De volta ao Kissaten Kohaku, Leo completa todos os 92 kana básicos e aprende a regra da parede esquerda para cima vs. teto para baixo que separa para sempre シ/ツ e ソ/ン.",
    focusPoints: [
      "Fileira H (ハ–ホ), fileira M (マ–モ) e fileira Y (ヤ–ヨ)",
      "Fileira R (ラ–ロ) e fileira W/N (ワ・ヲ・ン)",
      "Cura definitiva para シ vs. ツ e ソ vs. ン",
    ],
  },
  "kana-mechanics-and-loanwords": {
    levelBadge: "Zero",
    title: "Dakuten, combinações pequenas e a mágica dos empréstimos em katakana",
    subtitle:
      "Marcas sonoras (゛/゜), combinações pequenas ゃ・ゅ・ょ, leituras de partículas (は・へ・を) e lógica katakana",
    summary:
      "Decifrar o cardápio de um café em Tóquio mostra ao Leo como dois pontinhos transformam か em が, como as pequenas ゃ・ゅ・ょ deslizam suavemente e por que «smartphone» vira スマホ enquanto «bico» vira バイト.",
    focusPoints: [
      "Dakuten (゛) e handakuten (゜)",
      "Combinações pequenas ゃ・ゅ・ょ e partículas は・へ・を",
      "Abreviações katakana e lógica de empréstimos",
    ],
  },
  "pitch-accent-and-devoicing": {
    levelBadge: "Zero",
    title: "Acento tonal e vogais sussurradas: por que です soa como «des»",
    subtitle: "Naturalidade sonora em japonês sem se perder em diagramas desde o primeiro dia",
    summary:
      "Leo aprende por que o japonês soa rítmico e regular, quando i e u desaparecem entre consoantes surdas e como o acento tonal diferencia 橋 (ponte) de 箸 (hashi).",
    focusPoints: [
      "Vogais ensurdecidas (i / u)",
      "Introdução prática ao acento tonal",
      "Ritmo natural em frases curtas",
    ],
  },
  "how-kanji-actually-work": {
    levelBadge: "Zero",
    title: "Como os kanji realmente funcionam (sem decorar 2.000 desenhos aleatórios)",
    subtitle: "Radicais, componentes fonéticos e a lógica entre leituras on'yomi e kun'yomi",
    summary:
      "Em vez de tratar os kanji como rabiscos soltos, Leo descobre que são peças reutilizáveis que combinam significado e pista sonora.",
    focusPoints: [
      "Radicais e componentes",
      "Leituras on'yomi vs. kun'yomi",
      "Estratégia sustentável para aprender kanji",
    ],
  },
  "typing-japanese-ime-survival": {
    levelBadge: "Zero",
    title: "Digitar em japonês e sobreviver ao seu primeiro IME",
    subtitle: "Romaji, conversão com espaço, っ/ん e atalhos para digitar com fluidez",
    summary:
      "Leo configura o teclado japonês e aprende a digitar っ, ん, vogais longas e kanji sem que o IME transforme sua mensagem em um absurdo.",
    focusPoints: ["Entrada em romaji e conversão IME", "Digitar っ, ん e kana pequenos", "Escolher o kanji certo"],
  },
  "greetings-introductions-suffixes": {
    levelBadge: "Zero",
    title: "Fazer reverência sem bater cabeças: cumprimentos, apresentações e 〜さん",
    subtitle: "Cumprimentos por horário, apresentações com よろしく e quando usar 〜さん",
    summary:
      "No primeiro dia de escritório, Leo domina os cumprimentos essenciais, apresentações curtas e a regra de ouro de nunca colocar 〜さん no próprio nome.",
    focusPoints: ["Cumprimentos por período do dia", "Apresentação básica e よろしく", "Sufixos honoríficos (〜さん)"],
  },
  "i-am-not-an-iced-coffee": {
    levelBadge: "Zero",
    title: "Eu não sou um café gelado",
    subtitle: "A は B です, a cópula polida e como evitar dizer que você é o seu pedido",
    summary:
      "No Kissaten Kohaku, Leo descobre que は marca o tópico — nem sempre «é» — e por que dizer ぼくはアイスコーヒーです realmente funciona para pedir café.",
    focusPoints: ["Frases A は B です", "Negativo じゃないです / ではありません", "O tópico は versus o sujeito"],
  },
  "japanese-sentence-architecture": {
    levelBadge: "Zero",
    title: "Verbo no final: arquitetura da frase japonesa e partículas como etiquetas",
    subtitle: "Por que a ordem é flexível quando cada palavra carrega sua própria partícula",
    summary:
      "Leo monta suas primeiras frases completas enxergando as partículas como etiquetas de função e o verbo no final como a âncora que define tempo e polidez.",
    focusPoints: ["Ordem SOV e verbo no final", "Partículas como etiquetas de função", "Perguntas com か"],
  },
};
