// @ts-check

export const CHECKPOINT_KANJI_CUES = {
  食: "Imagina un tazón de comida tapado: levanta la tapa antes de comer.",
  飲: "Imagina comida de un lado y una boca abierta del otro, lista para beber.",
  行: "Imagina caminos que se cruzan en una intersección: elige una dirección y ve.",
  雨: "Imagina gotas de lluvia atrapadas bajo el techo de 雨.",
  私: "Imagina una etiqueta personal que dice 私 en tu propia bolsa: me pertenece a mí.",
  店: "Imagina un letrero de tienda colgando bajo un pequeño techo en 店.",
  半: "Imagina partir la carátula de un reloj por la mitad: 半 hora (media hora).",
  早: "Imagina el sol 日 saliendo sobre un despertador para empezar temprano.",
  隣: "Imagina tocar la pared entre tu casa y la del vecino en 隣.",
  趣: "Imagina un boleto de pasatiempo marcado con 趣: tus intereses te ponen en movimiento.",
  季: "Imagina un calendario de estaciones pasando de página debajo del carácter 季.",
  新: "Imagina un tren flamante y nuevo 新 brillando en el andén.",
  顔: "Imagina un rostro asomándose desde detrás del carácter 顔.",
  電: "Imagina 電 iluminándose como un letrero eléctrico durante una tormenta.",
  気: "Imagina 気 flotando en el aire como la sensación de una habitación.",
  病: "Imagina 病 sobre una cama donde alguien descansa mientras se siente enfermo.",
  箸: "Imagina un par de palillos 箸 apoyados sobre un tazón de arroz.",
  橋: "Imagina 橋 como un letrero a la entrada de un puente sobre un río.",
  願: "Imagina un deseo 願 escrito en una pequeña tarjeta y sostenido con esperanza.",
  会: "Imagina amigos reuniéndose bajo un letrero marcado con 会.",
  何: "Imagina un signo de interrogación colgando de 何 cada vez que preguntas «qué».",
  時: "Imagina un reloj con 時 en el centro, marcando la hora.",
  高: "Imagina una torre alta con 高 en su punto más elevado.",
  安: "Imagina 安 en una etiqueta de precio que deja tranquila a tu billetera.",
  上: "Imagina una flecha sobre una línea apuntando hacia arriba en 上.",
  下: "Imagina una flecha debajo de una línea apuntando hacia abajo en 下.",
  買: "Imagina una canasta de compras con 買 en la etiqueta de caja.",
  待: "Imagina 待 en una banca donde esperas a un amigo.",
  味: "Imagina 味 en una cuchara justo antes de probar una comida.",
  好: "Imagina 好 en una calcomanía con forma de corazón para algo que te gusta.",
  一: "Imagina un solo trazo recto: 一.",
  度: "Imagina un contador marcado con 度 haciendo clic una vez por cada ocasión.",
  前: "Imagina 前 en el primer letrero de una fila: viene antes que los demás.",
  後: "Imagina 後 al final de una fila, después de todos los demás.",
};

export const PILOT_QUESTIONS = {
  particle: {
    category: "Gramática",
    prompt: "¿Qué partícula marca a 誰 como el sujeto desconocido en «¿Quién vendrá?»?",
    explanation: "誰が来ますか pregunta quién vendrá: が marca al sujeto desconocido.",
  },
  grammar: {
    category: "Gramática",
    prompt: "¿Qué forma significa «no bebió» en estilo cortés?",
    explanation: "飲み es la raíz; ませんでした forma el pasado negativo cortés.",
  },
  vocabulary: {
    category: "Vocabulario",
    prompt: "¿Qué palabra significa «comer»?",
    explanation: "食べる (たべる) significa comer; 飲む significa beber.",
  },
  kanji: {
    category: "Kanji",
    prompt: "¿Qué kanji aparece en のむ («beber»)?",
    explanation: "飲 aparece en 飲む, que se lee のむ. El kana む completa esta palabra.",
  },
};

export const READING_PRACTICES_STAGE_1_2 = {
  "10-12": [
    {
      lines: [
        "Leo: Mucho gusto. Soy Leo.",
        "Mika: Mucho gusto. Soy Mika.",
        "Leo: Mika, ¿eres estudiante?",
        "Mika: No, no soy estudiante.",
      ],
    },
    {
      lines: [
        "Kenji: Aquí está tu café.",
        "Leo: Muchas gracias.",
        "Mika: Es tu café, Leo.",
        "Leo: ¡Muchas gracias!",
      ],
    },
  ],
  "13-14": [
    {
      lines: [
        "Mika: ¿Qué comiste en la mañana?",
        "Leo: Comí pan. No tomé café.",
        "Mika: ¿Hoy toca té?",
        "Leo: Sí, voy a tomar té.",
      ],
    },
    {
      lines: [
        "Leo: ¿Quién viene hoy?",
        "Mika: Viene Kenji.",
        "Leo: ¿Tú también vienes, Mika?",
        "Mika: Sí, voy para allá.",
      ],
    },
  ],
  "15-17": [
    {
      lines: [
        "Leo: Disculpe. ¿Qué es eso?",
        "Dependiente: Esto es té.",
        "Leo: ¿Cuál es rico?",
        "Dependiente: Le recomiendo este.",
      ],
    },
    {
      lines: [
        "Mika: ¿Vas a algún lado hoy?",
        "Leo: No, no voy a ningún lado.",
        "Mika: ¿Quieres tomar algo?",
        "Leo: Sí, té, por favor.",
      ],
    },
  ],
  "18-19": [
    {
      lines: [
        "Leo: ¿A qué hora nos vemos?",
        "Mika: ¿Qué tal a las cuatro y media?",
        "Leo: Sí, nos vemos en la estación.",
      ],
    },
    {
      lines: [
        "Mika: ¿Cuándo estudias japonés?",
        "Leo: Por lo general estudio treinta minutos en la noche.",
        "Mika: ¿Todos los días?",
        "Leo: Sí, y a veces también estudio en la mañana.",
      ],
    },
  ],
  "20-21": [
    {
      lines: [
        "Mika: Esta habitación es tranquila, ¿verdad?",
        "Leo: Sí. Ese gato también es tranquilo.",
        "Mika: Pero esa caja es demasiado pequeña.",
        "Leo: Tienes razón. Voy a elegir una caja grande.",
      ],
    },
    {
      lines: [
        "Leo: Este té está caliente.",
        "Leo: Lo voy a tomar despacio.",
        "Leo: Ah, ya se enfrió.",
        "Kenji: Fuiste demasiado despacio, ¿verdad?",
      ],
    },
  ],
  "22-25": [
    {
      lines: [
        "Leo: ¿Qué hay sobre el escritorio?",
        "Mika: Hay libros, plumas y otras cosas. También hay un gato.",
        "Leo: ¿Cuántas plumas hay?",
        "Mika: Hay dos.",
      ],
    },
    {
      lines: [
        "Leo: ¿Tienen té y café?",
        "Kenji: Sí, tenemos té y café.",
        "Leo: Un té, por favor.",
        "Kenji: Claro, un té.",
      ],
    },
  ],
  "26-29": [
    {
      lines: [
        "Mika: Está lloviendo, ¿verdad?",
        "Leo: Sí. ¿Trajiste paraguas?",
        "Mika: No, no traje.",
        "Leo: Por favor, usa este paraguas.",
      ],
    },
    {
      lines: [
        "Kenji: Hay un menú puesto sobre la mesa.",
        "Leo: ¿Ya puedo ordenar?",
        "Kenji: Sí. Por favor, elige sin prisa.",
      ],
    },
  ],
  "30-32": [
    {
      lines: [
        "Mika: ¿Qué te gustaría hacer este fin de semana?",
        "Leo: Me gustaría ir al parque a tomar fotos.",
        "Mika: ¿Te gusta tomar fotos?",
        "Leo: Sí, pero todavía no soy bueno en eso.",
      ],
    },
    {
      lines: [
        "Leo: Cocino mientras escucho música.",
        "Mika: ¿Qué piensas preparar hoy?",
        "Leo: Pienso preparar curry.",
      ],
    },
  ],
  "33-34": [
    {
      lines: [
        "Mika: ¿Cuál es más barata, esta tienda o aquella?",
        "Leo: Esta tienda es más barata.",
        "Mika: Entonces compremos pan aquí.",
      ],
    },
    {
      lines: [
        "Leo: ¿Alguna vez has ido al monte Takao?",
        "Mika: Sí. Caminé por la montaña y tomé fotos, entre otras cosas.",
        "Leo: Yo también quiero ir.",
      ],
    },
  ],
  "35-37": [
    {
      lines: [
        "Mika: Como está lloviendo, llevaré un paraguas.",
        "Leo: Antes de salir, ¿no quieres tomar té?",
        "Mika: Suena bien. Pero tenemos que salir temprano.",
      ],
    },
    {
      lines: [
        "Leo: ¿Vemos una película después del examen?",
        "Mika: Sí. Pero por ahora, es mejor que estudies.",
        "Leo: Tienes razón. Me esforzaré.",
      ],
    },
  ],
  "38-40": [
    {
      lines: [
        "Mika: Le di a Leo un recuerdo de Kioto.",
        "Leo: Muchas gracias. Qué caja tan bonita.",
        "Mika: Es té, fíjate.",
      ],
    },
    {
      lines: [
        "Kenji: Qué bonito paraguas.",
        "Leo: Me lo regaló Mika.",
        "Kenji: Como probablemente llueva mañana, podrás usarlo.",
      ],
    },
  ],
};
