// @ts-check
/**
 * Kōza Spanish (Neutral Latin American Spanish — tú / ustedes) metadata catalog.
 * Status: draft (machine/AI-assisted, pending human review).
 */

export const STAGES = {
  zero: {
    shortLabel: "Primeros pasos",
    label: "Etapa 1 · Primeros pasos",
    badge: "Cero",
    description:
      "Sonidos, ritmo de moras, los tres sistemas de escritura y tus primeras oraciones completas en japonés sin pánico de libro de texto.",
  },
  n5: {
    shortLabel: "Supervivencia diaria",
    label: "Etapa 2 · Supervivencia diaria",
    badge: "JLPT N5",
    description:
      "Partículas esenciales, verbos corteses, números y horas, adjetivos, contadores, comparaciones y la navaja suiza de la forma て.",
  },
  n4: {
    shortLabel: "Impulso cotidiano",
    label: "Etapa 3 · Impulso cotidiano",
    badge: "JLPT N4",
    description:
      "Habla informal, cláusulas subordinadas, potenciales, favores direccionales, los cuatro «si», pares transitivos y contracciones reales.",
  },
  n3: {
    shortLabel: "Textura real",
    label: "Etapa 4 · Textura real",
    badge: "JLPT N3",
    description:
      "Drama pasivo, causativos, 〜てしまう de arrepentimiento, evidencialidad, んだ explicativo, frases abiertas y verbos compuestos.",
  },
  n2: {
    shortLabel: "Precisión social",
    label: "Etapa 5 · Precisión social",
    badge: "JLPT N2",
    description:
      "Keigo respetuoso y humilde, frases amortiguadoras en el trabajo, registro formal, estilo periodístico, mimesis e indirección.",
  },
  n1: {
    shortLabel: "Ecos literarios",
    label: "Etapa 6 · Ecos literarios",
    badge: "JLPT N1",
    description:
      "Fósiles del japonés clásico en el habla moderna, contraste retórico, modismos de cuatro caracteres y lectura de ensayos y ficción.",
  },
};

export const CAST = {
  leo: {
    role: "Recién llegado a Kichijōji",
    bio: "Llegó a Tokio con un cuaderno arrugado, un optimismo heroico y el don de decir casi la palabra japonesa correcta en el peor momento posible.",
  },
  mika: {
    role: "Vecina y rescatista imperturbable",
    bio: "Vecina y compañera de trabajo de Leo que traduce tanto sus emergencias gramaticales como el clima social implícito de Tokio.",
  },
  kenji: {
    role: "Dueño de Kissaten Kohaku",
    bio: "Dirige la cafetería retro del barrio, prepara meticuloso café en sifón y trata los errores de partículas como pequeños misterios que vale la pena resolver con pan tostado.",
  },
  takahashi: {
    role: "Jefe de departamento",
    bio: "Sereno, impecablemente cortés y la razón por la que Leo termina aprendiendo por qué las formas informales no pertenecen a las reuniones de los lunes por la mañana.",
  },
  mochi: {
    role: "Gata calicó del barrio",
    bio: "Realeza local que duerme la siesta afuera de Kissaten Kohaku y protagoniza sin remordimientos la mitad de las historias de Leo sobre adjetivos y voz pasiva.",
  },
};

export const CURRICULUM_META = {
  "three-scripts-convenience-store": {
    levelBadge: "Cero",
    title: "Tres escrituras entran a una tienda de conveniencia",
    subtitle: "Ritmo de moras, vocales largas y por qué el japonés usa hiragana, katakana y kanji al mismo tiempo",
    summary:
      "Leo intenta comprar un onigiri a las 7:00 a. m. y descubre por qué el japonés necesita tres escrituras, pronunciación por pulsos y cuidado con la duración vocal para no confundir a una tía con una abuela.",
    focusPoints: [
      "Roles del hiragana, katakana y kanji",
      "Pulsos de mora, っ y ん",
      "Vocales largas y primeras frases de supervivencia",
    ],
  },
  "hiragana-part-1": {
    levelBadge: "Cero",
    title: "Hiragana Parte 1: De las vocales a la fila N (あ–の)",
    subtitle:
      "Mnemotecnias visuales para los primeros 25 caracteres hiragana y lectura de tus primeras palabras reales",
    summary:
      "Con un café matutino en Kissaten Kohaku, Leo aprende de あ a の usando dibujos visuales lado a lado y superpuestos, y lee すし, ねこ, いぬ y さかな antes de que se enfríe su taza.",
    focusPoints: [
      "Vocales (あ–お), fila K (か–こ) y fila S (さ–そ)",
      "Fila T (た–と) y fila N (な–の)",
      "Mnemotecnias visuales lado a lado y superpuestas + primeras palabras",
    ],
  },
  "hiragana-part-2": {
    levelBadge: "Cero",
    title: "Hiragana Parte 2: De la fila H a ん y los caracteres parecidos (は–ん)",
    subtitle: "Mnemotecnias visuales para los últimos 21 hiragana y la cura para los gemelos ぬ/め, わ/れ/ね y る/ろ",
    summary:
      "En una banca del parque Inokashira, Leo completa los 46 hiragana con superposiciones interactivas y domina los famosos tríos parecidos detectando sus colitas delatoras.",
    focusPoints: [
      "Fila H (は–ほ), fila M (ま–も) y fila Y (や–よ)",
      "Fila R (ら–ろ) y fila W/N (わ・を・ん)",
      "Cura para los parecidos: ぬ vs. め, わ vs. れ vs. ね y る vs. ろ",
    ],
  },
  "katakana-part-1": {
    levelBadge: "Cero",
    title: "Katakana Parte 1: Ángulos agudos y gemelos del hiragana (ア–ノ)",
    subtitle: "Mnemotecnias visuales para los primeros 25 katakana aprovechando formas familiares del hiragana",
    summary:
      "Paseando por la galería Sunroad de Kichijōji, Leo descubre que la mitad del katakana son gemelos del hiragana con un corte geométrico y empieza a leer letreros reales como ケーキ, タクシー y ノート.",
    focusPoints: [
      "Vocales katakana (ア–オ), fila K (カ–コ) y fila S (サ–ソ)",
      "Fila T (タ–ト) y fila N (ナ–ノ)",
      "Gemelos del hiragana (カ/か, キ/き, セ/せ) y lectura de letreros",
    ],
  },
  "katakana-part-2": {
    levelBadge: "Cero",
    title: "Katakana Parte 2: De la fila H a ン y el duelo シ/ツ · ソ/ン (ハ–ン)",
    subtitle:
      "Mnemotecnias visuales para los últimos 21 katakana más el truco de dirección de trazo para シ/ツ y ソ/ン",
    summary:
      "De vuelta en Kissaten Kohaku, Leo completa los 92 kana base y aprende la regla de pared izquierda hacia arriba vs. techo hacia abajo que separa para siempre シ/ツ y ソ/ン.",
    focusPoints: [
      "Fila H (ハ–ホ), fila M (マ–モ) y fila Y (ヤ–ヨ)",
      "Fila R (ラ–ロ) y fila W/N (ワ・ヲ・ン)",
      "Cura definitiva para シ vs. ツ y ソ vs. ン",
    ],
  },
  "kana-mechanics-and-loanwords": {
    levelBadge: "Cero",
    title: "Dakuten, combinaciones pequeñas y la magia de los préstamos en katakana",
    subtitle:
      "Marcas sonoras (゛/゜), combinaciones pequeñas ゃ・ゅ・ょ, lecturas de partículas (は・へ・を) y lógica katakana",
    summary:
      "Descifrar el menú de una cafetería de Tokio le muestra a Leo cómo dos puntitos convierten か en が, cómo fluyen las pequeñas ゃ・ゅ・ょ y por qué «smartphone» se vuelve スマホ mientras «trabajo de medio tiempo» es バイト.",
    focusPoints: [
      "Dakuten (゛) y handakuten (゜)",
      "Combinaciones pequeñas ゃ・ゅ・ょ y partículas は・へ・を",
      "Abreviaciones katakana y lógica de préstamos",
    ],
  },
  "pitch-accent-and-devoicing": {
    levelBadge: "Cero",
    title: "Acento tonal y vocales susurradas: por qué です suena como «des»",
    subtitle: "Sonoridad natural en japonés sin obsesionarse con diagramas de acento desde el día uno",
    summary:
      "Leo aprende por qué el japonés suena rítmico y parejo, cuándo desaparecen i y u entre consonantes sordas y cómo el acento tonal distingue palabras como 橋 (puente) y 箸 (palillos).",
    focusPoints: [
      "Vocales ensordecidas (i / u)",
      "Introducción práctica al acento tonal",
      "Ritmo natural en frases cortas",
    ],
  },
  "how-kanji-actually-work": {
    levelBadge: "Cero",
    title: "Cómo funcionan realmente los kanji (sin memorizar 2.000 dibujos al azar)",
    subtitle: "Radicales, componentes fonéticos y la lógica entre lecturas on'yomi y kun'yomi",
    summary:
      "En lugar de tratar los kanji como garabatos aleatorios, Leo descubre que son piezas reutilizables que combinan significado y pista sonora.",
    focusPoints: [
      "Radicales y componentes",
      "Lecturas on'yomi vs. kun'yomi",
      "Estrategia sostenible para aprender kanji",
    ],
  },
  "typing-japanese-ime-survival": {
    levelBadge: "Cero",
    title: "Escribir en japonés y sobrevivir a tu primer IME",
    subtitle: "Romaji, conversión con barra espaciadora, っ/ん y atajos para escribir rápido",
    summary:
      "Leo configura su teclado japonés y aprende a escribir っ, ん, vocales largas y kanji sin que el IME convierta su mensaje en un disparate.",
    focusPoints: ["Entrada en romaji y conversión IME", "Escribir っ, ん y kana pequeños", "Elegir el kanji correcto"],
  },
  "greetings-introductions-suffixes": {
    levelBadge: "Cero",
    title: "Hacer reverencias sin chocar cabezas: saludos, presentaciones y 〜さん",
    subtitle: "Saludos según la hora, presentarse con よろしく y cuándo usar 〜さん",
    summary:
      "En su primer día en la oficina, Leo domina los saludos esenciales, las presentaciones breves y la regla de oro de nunca añadir 〜さん a su propio nombre.",
    focusPoints: ["Saludos por momento del día", "Presentación básica y よろしく", "Sufijos honoríficos (〜さん)"],
  },
  "i-am-not-an-iced-coffee": {
    levelBadge: "Cero",
    title: "Yo no soy un café helado",
    subtitle: "A は B です, la cópula cortés y cómo evitar decir que eres tu pedido",
    summary:
      "En Kissaten Kohaku, Leo descubre que は marca el tema —no siempre «es»— y por qué decir ぼくはアイスコーヒーです en realidad funciona para pedir café.",
    focusPoints: ["Oraciones A は B です", "Negativo じゃないです / ではありません", "El tema は frente al sujeto"],
  },
  "japanese-sentence-architecture": {
    levelBadge: "Cero",
    title: "Verbo al final: arquitectura de la oración japonesa y partículas como etiquetas",
    subtitle: "Por qué el orden es flexible cuando cada palabra lleva su propia partícula",
    summary:
      "Leo arma sus primeras oraciones completas viendo las partículas como etiquetas de rol y el verbo al final como el ancla que decide el tiempo y la cortesía.",
    focusPoints: ["Orden SOV y verbo al final", "Partículas como etiquetas de función", "Preguntas con か"],
  },
};
