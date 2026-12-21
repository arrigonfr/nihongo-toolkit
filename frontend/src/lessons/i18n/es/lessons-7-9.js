// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 7: pitch-accent-and-devoicing
 * - Lesson 8: how-kanji-actually-work
 * - Lesson 9: typing-japanese-ime-survival
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const WRAP_UPS_7_9 = {
  "pitch-accent-and-devoicing":
    "Las palabras japonesas tienen patrones de tono alto y bajo en lugar de acento de intensidad como el del inglés. Las vocales い y う pueden ensordecerse en ciertos contextos, incluido el final de です; el sonido de la R japonesa suele ser un toque ligero.",
  "how-kanji-actually-work":
    "Los componentes de un kanji pueden dar pistas sobre su significado o pronunciación, aunque esas pistas no son reglas universales. Muchos caracteres tienen lecturas **on'yomi** y **kun'yomi**; aprende las lecturas dentro de palabras y reconoce el okurigana como las terminaciones en kana que acompañan a algunas palabras con kanji.",
  "typing-japanese-ime-survival":
    "Un IME japonés convierte las letras latinas que escribes en kana y ofrece candidatos en kanji. Entre las convenciones más comunes están `nn` para ん, duplicar la consonante o usar `xtsu` para la っ pequeña y `wo` para を; revisa el candidato de conversión antes de confirmarlo.",
};

export const LESSONS_7_9 = {
  "pitch-accent-and-devoicing": {
    status: "draft",
    hook: {
      setting: "12:20 p. m. · Un local concurrido de udon a tres minutos de la estación de Kichijōji",
      text: "Leo practicó su frase para pedir seis veces en el pasillo y se la dice al personal del local de udon con claridad teatral: «Su-mi-ma-sen! Ha-shi o ku-da-sai!». Cada vocal sale nítida, redonda y articulada con esmero —incluida la «u» al final de «desu» cuando agrega «oishii des-UU!»—. Al otro lado de la barra de madera, Mika contiene una pequeña sonrisa detrás de su taza de té. El mesero trae los palillos encantado, así que la misión es un éxito; sin embargo, Leo nota que cuando Mika dice exactamente las mismas palabras, su japonés fluye como agua sobre piedras lisas, mientras que el suyo suena como un GPS muy educado anunciando una glorieta. «Estás pronunciando cada vocal como si pagara renta», le dice Mika. «El japonés susurra algunas de ellas… y toca una pequeña melodía de dos notas con el resto».",
    },
    sections: {
      "pitch-vs-stress": {
        heading: "Alto y bajo, no fuerte y suave: conoce el acento tonal",
        blocks: [
          {
            paragraphs: [
              "Si hablas inglés o español, estás acostumbrado a hacer una sílaba de la palabra más fuerte, larga y pesada: «to-MA-te», «ja-po-NÉS». Eso es el acento de intensidad. El japonés no golpea un pulso con volumen. En su lugar, el japonés estándar de Tokio usa acento tonal (高低アクセント): cada mora se apoya limpiamente en una nota **alta** o en una nota **baja**, como un xilófono de dos teclas.",
              "¿La mejor noticia? El acento tonal es mucho más simple que los tonos del mandarín o del vietnamita. Nunca tienes que subir y bajar dentro de una misma sílaba. En realidad solo hay una pregunta para cualquier palabra japonesa: **¿dónde, si acaso, cae el tono de Alto a Bajo?** Una vez que una palabra cae, se queda baja durante el resto de la palabra. Mejor aún, los dos primeros pulsos de cualquier palabra en el japonés estándar de Tokio siempre son distintos: si el pulso 1 es Bajo, el pulso 2 sube a Alto; si el pulso 1 empieza Alto, el pulso 2 cae de inmediato a Bajo.",
              "Esa pequeña caída de alto a bajo explica el clásico trío de manual con el que todo el mundo bromea. Di はし empezando Alto y bajando a Bajo (HA-shi), y significa **palillos** (箸). Di はし empezando Bajo, subiendo a Alto (ha-SHI) y cayendo en la partícula siguiente, y significa **puente** (橋). Mantenlo subiendo y plano hasta la partícula siguiente (ha-SHI-ga), y significa **borde** (端). Los mismos kana, el mismo ritmo… distinta melodía de dos notas.",
            ],
          },
          {
            title: "Pares tonales famosos de dos notas (¡el contexto siempre ayuda!)",
            items: [
              {
                en: "Palillos, por favor.",
                literal: "Palillos [objeto] por favor deme.",
                note: "箸 (palillos) cae justo después de は: HA-shi (Alto–Bajo). En un restaurante nadie te va a pasar un puente, así que relájate: el contexto siempre te salva.",
              },
              {
                en: "Cruzaré ese puente.",
                literal: "Ese puente [objeto] cruzo.",
                note: "橋 (puente) sube en し y cae en を: ha-SHI-o (Bajo–Alto–Bajo).",
              },
              {
                en: "Está lloviendo.",
                literal: "Lluvia [sujeto] cayendo-está.",
                note: "雨 (lluvia) empieza Alto y cae: A-me (Alto–Bajo). Inviértelo a Bajo–Alto (a-ME) y tienes 飴 (caramelo).",
              },
              {
                en: "Mi trabajo actual es divertido.",
                literal: "El trabajo de ahora, en cuanto a él, divertido es.",
                note: "Fíjate en cómo いま (I-ma, Alto–Bajo) contrasta con el patrón plano-ascendente de しごと (shi-GO-TO, Bajo–Alto–Alto).",
              },
            ],
          },
          {
            title: "NO memorices números de tono en tu tercer día",
            body: "Cada cierto tiempo, un principiante cae en un agujero negro de internet y se niega a hablar hasta memorizar diagramas de acento tonal para 5,000 palabras. ¡Por favor no hagas eso! El contexto resuelve el 99% de los homófonos automáticamente. En la Etapa 1, tu único trabajo es la conciencia auditiva: escucha la suave melodía alta/baja en el audio nativo en lugar de golpear las palabras con un acento de intensidad pesado.",
          },
        ],
      },
      "vowel-devoicing": {
        heading: "Las vocales fantasma: por qué です suena como «des» y すき suena como «ski»",
        blocks: [
          {
            paragraphs: [
              "Ahora viene el secreto que hace que tu japonés hablado suene al instante diez veces más natural: el **ensordecimiento vocálico** (母音の無声化). Escucha con atención a cualquier hablante nativo decir ありがとうございます (muchas gracias) o 好きです (me gusta). Rara vez oirás un rotundo «ma-SUUU» o «de-SUUU» al final. En su lugar, oyes un «mas» y un «des» ligeros y aireados… y 好きです suena casi como «ski-des».",
              "¿Por qué desaparecen esas vocales? En realidad no desaparecen del metrónomo de moras: tu boca sigue formándolas durante un pulso breve, solo apagas las cuerdas vocales y las susurras. En concreto, las dos vocales más cerradas del japonés —**い (i)** y **う (u)**— suelen quedar sin voz cuando quedan atrapadas entre dos consonantes sordas (como k, s, sh, t, ch, ts, h, f, p) o cuando están justo al final de una palabra formal como です o 〜ます.",
              "Mira las palabras cotidianas donde esto ocurre de forma automática: すき (好き, gustar → «s[u]ki»), ひと (人, persona → «h[i]to»), した (下, abajo → «sh[i]ta»), ききます (聞きます, escuchar → «k[i]kimas[u]») y しました (hice → «sh[i]mash[i]ta»). Nota que la vocal nunca se acentúa ni se grita: respira suavemente como el vapor que sale de un tazón caliente de udon.",
            ],
          },
          {
            title: "Pronunciar demasiado la «U» final en です y ます",
            wrong: {
              literal: "Oishii des-UUU! («u» final muy sonora y alargada).",
            },
            right: {
              en: "¡Está delicioso! («u» final ligera y susurrada, casi «oishii des»).",
            },
            explanation:
              "Aunque alargar la «u» en です se sigue entendiendo, suena rígido o demasiado dramático en una conversación normal. Deja que la う final de です y 〜ます se evapore suavemente en el aire manteniendo el pulso ordenado.",
          },
          {
            title: "Prueba de sonido en la barra de udon",
            location: "Local de udon cerca del parque Inokashira",
            lines: [
              {
                role: "probando una terminación más ligera",
                en: "Mika, de verdad me gusta este udon.",
                literal: "Mika-san, este udon, de verdad gusto es.",
              },
              {
                en: "¡Vaya, ese «suki desu» de ahorita sonó súper natural!",
                literal: "Oh, el «suki desu» de ahora, súper natural fue [énfasis]!",
              },
              {
                en: "¿De verdad? Susurré suavemente los dos sonidos de «su».",
                literal: "¿Verdad es [pregunta]? «Su» y «su» [objeto] suavemente susurré.",
              },
              {
                role: "sonriendo",
                en: "Perfecto. Ahora asegurémonos de que no confundas «lluvia» con «caramelo».",
                literal:
                  "Perfección. Lo siguiente en cuanto a ello, «lluvia» y «caramelo» [objeto] no-confundir para hagámoslo [¿verdad?].",
              },
            ],
            punchline:
              "Leo intenta susurrar しました tres veces seguidas, termina sonando como un radiador muy educado y decide que dos de tres es una victoria.",
          },
        ],
      },
      "the-japanese-r-and-n": {
        heading: "Dominando la R japonesa y la camaleónica ん",
        blocks: [
          {
            paragraphs: [
              "Dos últimos secretos de sonido completan tu oído de principiante. El primero es la famosa fila R japonesa (ら・り・る・れ・ろ). Quienes hablan inglés suelen doblar la lengua hacia atrás como un pirata («arrr»), y quienes hablan español a veces la vibran fuerte («rr»), pero ambas suenan pesadas en japonés. La R japonesa es en realidad un solo **toque** rapidísimo de la punta de la lengua contra el reborde justo detrás de los dientes superiores, casi idéntico a la «r» suave del español en «pero» o a la «d/t» rápida en medio de «water» o «butter» en inglés estadounidense. Da un toque ligero una vez para ラーメン (rāmen) y ありがとう (arigatō), y fluirá sin esfuerzo.",
              "El segundo es nuestra vieja amiga ん, el camaleón vocal. Como ん se adapta a la consonante que le sigue, no tienes que forzar una «n» rígida cada vez. Antes de p, b o m —como en しんぶん (periódico) o えんぴつ (lápiz)— tus labios se cierran antes, así que ん suena naturalmente como «m» (shimbun, empitsu). Antes de k o g —como en てんき (clima) o にほんご (japonés)— la parte trasera de la lengua sube antes, produciendo un suave sonido «ng». Antes de una vocal o al final de una palabra, se queda como un suave zumbido nasal.",
              "¡Lo mejor de todo es que tu boca ya quiere hacer esas transiciones suaves automáticamente! En cuanto dejas de pelearte con ん y dejas que la R japonesa sea un toque ligero, tus oraciones dejan de sentirse como una carrera de obstáculos y empiezan a fluir de un solo aliento.",
            ],
          },
          {
            title: "Fluidez natural con la R de toque y la ん camaleónica",
            items: [
              {
                en: "Muchas gracias.",
                literal: "Agradecido existe [formal].",
                note: "Da un toque ligero en り y susurra la す final: a-ri-ga-tō go-za-i-mas[u].",
              },
              {
                en: "Comí ramen.",
                literal: "Ramen [objeto] comí.",
                note: "Un toque limpio en ラ, mantén la barra de vocal larga ー y deja ligera la し de ました.",
              },
              {
                en: "Escribo con lápiz.",
                literal: "Con-lápiz escribo.",
                note: "Antes de ぴ, ん se convierte de forma natural en un zumbido de «m»: e-m-pi-tsu (4 pulsos).",
              },
              {
                en: "Estudiar japonés es interesante.",
                literal: "El estudio del japonés, en cuanto a él, interesante es.",
                note: "La ん antes de ご y きょ se suaviza en un ligero sonido «ng», y ろ recibe un toque rápido.",
              },
            ],
          },
          {
            title: "Existen acentos tonales regionales en todo Japón",
            body: "Si alguna vez visitas Osaka o Kioto, escucharás que los patrones tonales se invierten de forma encantadora: en el dialecto de Kansai, 橋 (puente) y 箸 (palillos) intercambian sus melodías en comparación con Tokio. Esa es una razón más para no entrar en pánico por la perfección tonal: los hablantes nativos de todo Japón se entienden sin esfuerzo aunque sus melodías tonales sean distintas.",
          },
        ],
      },
      "shadowing-habit": {
        heading: "Tu hábito auditivo de cinco minutos: hacer shadowing con audio",
        blocks: [
          {
            paragraphs: [
              "No necesitas un doctorado en lingüística para interiorizar el tono, el ensordecimiento y el ritmo. El secreto que usan los políglotas e intérpretes es ridículamente simple: el **shadowing**. Presiona el botón del altavoz en una oración japonesa corta aquí mismo en Kōza, escúchala una vez sin leer el romaji y repítela en voz alta de inmediato, imitando la melodía y la respiración de quien habla como un eco juguetón.",
              "Incluso dos minutos de shadowing por lección entrenan tu oído más rápido que una hora leyendo reglas de pronunciación. Nota dónde sube suavemente la voz, dónde se susurran い y う, y cómo cada mora avanza como un reloj tranquilo. En una semana empezarás a captar la melodía del japonés de forma automática en trenes, en anime y en conversaciones reales.",
            ],
          },
          {
            title: "Una vuelta de victoria en dos notas",
            location: "Caminando de regreso hacia la estación de Kichijōji",
            lines: [
              {
                en: "¡Muchas gracias por la comida! Estuvo delicioso.",
                literal: "¡Banquete fue! Delicioso fue.",
              },
              {
                en: "¡Ese fue un 100 de 100! Tu pronunciación se volvió súper limpia.",
                literal:
                  "El de ahora en cuanto a él, ¡100 puntos! Pronunciación [sujeto] súper limpia se volvió [¿verdad?].",
              },
              {
                en: "¡Listo! ¡Ahora voy a derrotar a los kanji!",
                literal: "¡Listo! Lo siguiente en cuanto a ello, kanji [objeto] ¡derroto!",
              },
              {
                role: "inexpresiva",
                en: "No tienes que derrotarlos; solo hazte amigo de ellos.",
                literal: "No-derrotar está bien porque, buenos-amigos vuélvete.",
              },
            ],
            punchline:
              "Leo jura paz con los 2,136 kanji jōyō… al menos hasta que ve un carácter de quince trazos en el letrero de un local de ramen.",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "palillos", note: "Tono de Tokio: Alto–Bajo (HA-shi)." },
      { meaning: "puente", note: "Tono de Tokio: Bajo–Alto (ha-SHI + partícula baja)." },
      { meaning: "lluvia", note: "Tono de Tokio: Alto–Bajo (A-me)." },
      { meaning: "caramelo", note: "Tono de Tokio: Bajo–Alto (a-ME)." },
      { meaning: "gustar, aficionado a", note: "La う en す suele ensordecerse: «s[u]ki»." },
      { meaning: "persona", note: "La い en ひ suele ensordecerse: «h[i]to»." },
      { meaning: "pronunciación", note: "4 pulsos parejos: は・つ・お・ん." },
      {
        meaning: "gracias por la comida",
        note: "Se dice después de comer; し y た fluyen con ligereza.",
      },
    ],
    miniChecks: {
      "l3-q1": {
        prompt: "¿En qué se diferencia el acento tonal del japonés del acento de intensidad del inglés o del español?",
        choices: [
          "El japonés grita la sílaba acentuada mucho más fuerte y larga",
          "El japonés usa una melodía de tono alto y bajo sobre pulsos de igual duración sin golpear con volumen",
          "El japonés usa cuatro tonos ascendentes y descendentes dentro de cada vocal",
          "El japonés no tiene cambios de tono en absoluto: cada palabra es monótona",
        ],
        explanation:
          "El japonés estándar mantiene los pulsos de mora parejos en duración y usa un contorno sencillo de tono alto/bajo en lugar de un acento fuerte de volumen.",
      },
      "l3-q2": {
        prompt: "¿Por qué palabras como です y すき suelen sonar como «des» y «ski» en el japonés natural?",
        choices: [
          "Porque los hablantes usan jerga y omiten letras al azar",
          "Porque las vocales い y う se ensordecen (se susurran) de forma natural entre consonantes sordas o en terminaciones formales",
          "Porque los caracteres す y き no tienen vocales en japonés",
          "Porque solo la gente de Tokio omite esas vocales",
        ],
        explanation:
          "El ensordecimiento vocálico es un rasgo fonético normal y natural: い y う se susurran suavemente entre consonantes sordas (como s, k, sh, t) y al final de です / ます.",
      },
      "l3-q3": {
        prompt: "¿Qué sonido se acerca más a la R japonesa en ラーメン y ありがとう?",
        choices: [
          "La «r» doblada hacia atrás del inglés en «pirate»",
          "La «rr» vibrante del español en «perro»",
          "Un toque rápido de la punta de la lengua, como la «r» suave de «pero» o la «t/d» en «water» en inglés estadounidense",
          "La «l» pesada al final de «ball»",
        ],
        explanation:
          "La R japonesa es un solo toque ligero de la punta de la lengua contra el reborde detrás de los dientes superiores, justo entre una «d», una «l» y una «r» suave del español.",
      },
      "l3-q4": {
        prompt: "¿Cómo suena naturalmente ん antes de ぴ en えんぴつ (lápiz) o antes de ぶ en しんぶん (periódico)?",
        choices: [
          "Desaparece por completo",
          "Se convierte en un sonido fuerte de «k»",
          "Suena naturalmente como «m» porque tus labios se cierran antes para p/b",
          "Se convierte en una vocal «o» larga",
        ],
        explanation:
          "La ん silábica se adapta suavemente a la siguiente consonante: se cierra en un zumbido de «m» antes de p, b y m, manteniendo siempre su pulso completo de mora.",
      },
    },
    takeaway:
      "Ahora conoces el secreto detrás de la fluidez natural del japonés: pulsos de mora parejos, una suave melodía de tono alto/bajo, vocales い/う susurradas y un solo toque ligero para la fila R. A continuación, enfrentamos al mítico jefe final de la ansiedad de principiantes —los kanji— y demostramos que son mucho más amigables que su reputación.",
    practiceTools: [
      {
        action: "Hacer shadowing con el audio de kana",
        reason:
          "Activa el audio en Kana y repite cada consigna en voz alta para practicar vocales nítidas y toques ligeros de R.",
      },
      {
        action: "Escuchar pares tonales",
        reason:
          "Busca palabras como 箸, 橋, 雨 y 好き y haz clic en el ícono del altavoz para escucharlas en contexto natural.",
      },
      {
        action: "Probar audio de vocabulario N5",
        reason:
          "Practica escuchando palabras cotidianas de N5 con el audio activado para entrenar tu oído al ensordecimiento y al ritmo.",
      },
    ],
  },

  "how-kanji-actually-work": {
    status: "draft",
    hook: {
      setting: "3:40 p. m. · Una mesa tranquila de madera al fondo de Kissaten Kohaku",
      text: "Leo desliza su cuaderno abierto sobre la barra como si entregara una nota de rescate. En la página izquierda copió el carácter 曜 (día de la semana, dieciocho trazos) doce veces con una caligrafía cada vez más desesperada, hasta que el duodécimo intento parece un pequeño accidente de bicicleta. «Hay dos mil de estos», gime Leo, apoyando la frente en la madera fresca. «¿Cómo mete alguien dos mil dibujitos en un solo cerebro humano?». Kenji-san deja una rebanada de panqué, toma la pluma de Leo y dibuja una sola línea vertical de tres gotitas —氵— junto a tres caracteres completamente distintos: 海 (mar), 泳 (nadar) y 洗 (lavar). «Estás intentando memorizar ladrillos grano de arena por grano de arena», dice Kenji-san con calma. «Los kanji no son dibujos al azar. Son sets de LEGO».",
    },
    sections: {
      "radicals-and-components": {
        heading: "Los kanji son sets de LEGO, no 2,000 dibujos al azar",
        blocks: [
          {
            paragraphs: [
              "La mayoría de los principiantes cometen exactamente el mismo error que acaba de cometer Leo: miran un kanji complejo como 語 (idioma, catorce trazos) e intentan memorizar catorce líneas individuales en orden. Eso es como intentar memorizar la palabra «increíble» recordando la geometría exacta de nueve formas curvas y rectas sin notar «in-» + «cre-» + «-íble».",
              "Casi todos los kanji complejos están armados a partir de una pequeña caja de herramientas de piezas reutilizables: unos doscientos componentes comunes, de los cuales unos cincuenta hacen la mayor parte del trabajo pesado. Mira de cerca 語 (idioma): a la izquierda está 言 (palabras/decir); arriba a la derecha está 五 (cinco); abajo a la derecha está 口 (boca). De repente, un monstruo de catorce trazos se reduce a tres piezas conocidas: «palabras dichas por cinco bocas = idioma».",
              "La pieza más importante dentro de un kanji es su **radical** (部首, bushu), que suele darte una pista enorme sobre la familia de significado del carácter. Si ves 氵 (el radical de agua de tres gotas) a la izquierda, casi seguro estás mirando líquidos o agua: 海 (océano), 泳 (nadar), 洗 (lavar), 湯 (agua caliente). Si ves 木 (árbol/madera), estás en el bosque: 林 (arboleda, ¡dos árboles!), 森 (bosque denso, ¡tres árboles!), 机 (escritorio). Si ves 亻 (persona), estás mirando acciones humanas: 休 (descansar, ¡una persona apoyada contra un árbol 木!), 体 (cuerpo), 住 (vivir).",
            ],
          },
          {
            title: "Viendo las piezas de LEGO dentro de kanji cotidianos",
            items: [
              {
                en: "Árbol → arboleda → bosque denso.",
                literal: "Un árbol → dos árboles → tres árboles.",
                note: "Una progresión pictográfica clásica: en cuanto conoces 木 (4 trazos), 林 y 森 te salen prácticamente gratis.",
              },
              {
                en: "Descansar (una persona apoyada contra un árbol).",
                literal: "Persona + árbol = descansar.",
                note: "El radical izquierdo 亻 es la forma lateral delgada de 人 (persona).",
              },
              {
                en: "Nado en el océano.",
                literal: "En-océano nado.",
                note: "Tanto 海 (océano) como 泳 (nadar) llevan el radical de agua 氵 a la izquierda.",
              },
              {
                en: "Conversación en japonés.",
                literal: "Conversación de japonés.",
                note: "Tanto 語 (idioma) como 話 (hablar) llevan el radical 言 (palabras/habla) a la izquierda.",
              },
            ],
          },
          {
            title: "Las pistas ocultas de sonido (kanji fonosemánticos)",
            body: "¡Más del 70% de los kanji combinan una **pieza de significado** con una **pieza de sonido**! Por ejemplo, el componente 青 (pronunciado sei en compuestos) aparece dentro de 清 (claro, sei), 晴 (clima soleado, sei), 静 (tranquilo, sei) y 精 (espíritu/refinado, sei). Incluso cuando te encuentras un kanji nuevo en la calle, su lado derecho a menudo te susurra su lectura.",
          },
        ],
      },
      "onyomi-vs-kunyomi": {
        heading: "Por qué un kanji tiene dos lecturas: on'yomi frente a kun'yomi",
        blocks: [
          {
            paragraphs: [
              "Luego llega la pregunta que persigue los sueños de todo recién llegado: ¿por qué rayos el mismo kanji 山 (montaña) puede leerse tanto **やま** (yama) como **さん** (san)? ¿Acaso los antiguos eruditos japoneses lanzaban una moneda cada martes?",
              "En realidad, la historia es maravillosamente lógica, ¡y en español e inglés pasa lo mismo! En español tenemos palabras cotidianas como «agua» y «mano», y también usamos raíces griegas o latinas como «hidro-» y «manu-» en palabras compuestas («hidráulico», «manual»). El japonés ya tenía un idioma hablado completo cuando llegó la escritura china hace más de mil años. Por eso, los hablantes japoneses asociaron **dos** tipos de lecturas a la mayoría de los kanji:",
              "**Kun'yomi (訓読み, «lectura de significado»)** es la palabra nativa japonesa que ya existía antes de que llegaran los kanji, como やま (montaña), みず (agua) o たべる (comer). Normalmente ves kun'yomi cuando un kanji aparece **solo** (山, 水) o lleva una cola de hiragana (食べる, 新しい). **On'yomi (音読み, «lectura de sonido»)** es la adaptación japonesa de la pronunciación china histórica, como サン (montaña), スイ (agua) o ショク (comer). Normalmente ves on'yomi cuando **dos o más kanji se toman del brazo en una palabra compuesta**: 富士山 (ふじさん, monte Fuji), 水曜日 (すいようび, miércoles) o 食事 (しょくじ, comida).",
              "Aquí está la regla de oro de estudio que ahorra cientos de horas: **aprende las lecturas dentro de palabras reales, no en tarjetas aisladas.** No te quedes mirando 生 en pánico por sus doce lecturas posibles: aprende 先生 (せんせい, maestro), 学生 (がくせい, estudiante) y 生きる (いきる, vivir). Tu cerebro recuerda palabras sin esfuerzo; las lecturas aisladas se evaporan antes del almuerzo.",
            ],
          },
          {
            title: "Kun'yomi (solo / con cola) frente a on'yomi (compuestos de kanji)",
            items: [
              {
                en: "La montaña es alta. / Monte Fuji.",
                literal: "Montaña [solo: yama] alta es. / Fuji-montaña [compuesto: san].",
                note: "山 solo usa el kun'yomi nativo やま; el compuesto 富士山 usa el on'yomi さん.",
              },
              {
                en: "Bebo agua. / Miércoles.",
                literal: "Agua [solo: mizu] bebo. / Día-de-agua [compuesto: sui].",
                note: "水 solo es みず; dentro de 水曜日 (día de agua = miércoles) cambia a すい.",
              },
              {
                en: "Un libro nuevo / periódico.",
                literal: "Nuevo [con cola: atara-shii] libro / Nuevo-escuchar [compuesto: shin-bun].",
                note: "Con la cola de hiragana しい, 新 es あたら; unido a 聞, usa el on'yomi しん.",
              },
            ],
          },
          {
            title: "Intentar memorizar todas las lecturas de un kanji desde el principio",
            wrong: {
              literal: "Memorizar una lista gigante y desconectada de sonidos para 生.",
            },
            right: {
              en: "Maestro (sensei), estudiante (gakusei), cerveza de barril (nama bīru).",
            },
            explanation:
              "Intentar meter a la fuerza todas las lecturas de un kanji de forma aislada provoca agotamiento inmediato. Aprende cada lectura de manera natural dentro de una palabra concreta que de verdad quieras decir o leer.",
          },
        ],
      },
      "okurigana-and-furigana": {
        heading: "Colas de okurigana y tu mejor amigo: el furigana",
        blocks: [
          {
            paragraphs: [
              "¿Notas esas letras de hiragana que van justo detrás de los kanji en palabras como 食べる (たべる, comer), 食べました (たべました, comí) y 高い (たかい, alto/caro)? Tienen un nombre: **okurigana** (送り仮名, «kana acompañante»). El okurigana es un diseño genial. El kanji conserva el significado central inmutable (食 = comer), mientras la cola de hiragana se encarga de todos los cambios gramaticales —pasado, negativo, formal— sin obligarte a aprender un kanji nuevo para cada conjugación.",
              "¡El okurigana también funciona como pista integrada de lectura! Mira 行く (いく, ir) frente a 行う (おこなう, llevar a cabo): las distintas colas de hiragana te dicen de inmediato qué palabra y qué lectura estás viendo. De modo similar, 食べる (たべる) termina en べる, mientras que 食事 (しょくじ, comida) no tiene ninguna cola de hiragana, lo que señala un compuesto en on'yomi.",
              "Y siempre que leas libros para estudiantes, manga, letreros de tren o aquí mismo en NihongoToolkit, unas pequeñas guías en hiragana llamadas **furigana** (振り仮名) se posan justo encima de los kanji como subtítulos útiles. Activa el Furigana en la parte superior de esta página cuando necesites una mano, ¡y desactívalo después para poner a prueba tus ojos!",
            ],
          },
          {
            title: "Descifrando juntos un letrero real de la calle",
            location: "Mesa del fondo en Kissaten Kohaku",
            lines: [
              {
                role: "escribiendo 喫茶店 en una servilleta",
                en: "Leo, mira estos tres. Boca, hierba y tienda.",
                literal: "Leo-san, estos tres [objeto] mira-prueba. Boca y hierba y tienda es [énfasis].",
              },
              {
                en: "¡Ah! ¡Arriba de 茶 está el radical de hierba (艹)! ¡Porque el té son hojas!",
                literal: "¡Ah! Encima de «té» hierba existe [¿verdad?]! El té en cuanto a él, hojas porque!",
              },
              {
                en: "Exacto. «Kissaten» significa literalmente una tienda para disfrutar té o café.",
                literal:
                  "De esa manera. «Kissaten» en cuanto a ello, té-y café [objeto] disfrutar tienda llamado significado es [énfasis].",
              },
              {
                en: "Los kanji son en realidad un poco como un juego de detectives.",
                literal: "Hablando de kanji, un poco juego de detectives parece [¿verdad?].",
              },
            ],
            punchline:
              "Leo deja de dibujar bicicletas de dieciocho trazos y empieza a detectar 艹 (hierba) y 氵 (agua) en cada toldo de la cuadra.",
          },
        ],
      },
      "stroke-order-and-lookup": {
        heading: "Tres hábitos tranquilos para aprender kanji sin lágrimas",
        blocks: [
          {
            paragraphs: [
              "No necesitas aprender los 2,136 kanji de uso diario este año, ni siquiera esta década. Dominar apenas los **primeros 100 kanji del JLPT N5** desbloquea menús, salidas de tren, fechas, precios y letreros básicos en todo Japón. Mejor aún, aprender el **orden básico de trazos** (por lo general de arriba abajo, de izquierda a derecha, horizontal antes que vertical) no es esnobismo caligráfico: hace que las aplicaciones de búsqueda a mano reconozcan tus garabatos con precisión y ayuda a tu ojo a descifrar tipografías complicadas en los letreros.",
              "Cuando veas un kanji desconocido en la calle, usa la revisión detectivesca de tres pasos: primero, busca un radical conocido (agua, árbol, persona, habla) para adivinar la familia de significado; segundo, revisa si tiene okurigana (probable kun'yomi) o está dentro de un par de kanji (probable on'yomi); tercero, búscalo en **Kanji Chizuchō** o **Kotoba** y apréndelo dentro de una o dos palabras de alta frecuencia. Los kanji son un maratón de curiosidad, no una carrera de dolor.",
            ],
          },
          {
            title: "Mochi aprueba un kanji",
            location: "Mesa junto a la ventana, Kissaten Kohaku",
            lines: [
              {
                en: "Leo, hasta el kanji de gato (猫) tiene hierba (艹) arriba a la derecha.",
                literal: "Leo, del kanji de gato «猫» en su parte superior derecha también hierba existe [énfasis].",
              },
              {
                en: "Espera… animal a la izquierda (犭), brote de arroz a la derecha (苗)… ¿un animal que protege los arrozales?",
                literal:
                  "¿Eh?, izquierda en cuanto a ella animal, derecha en cuanto a ella brote de arrozal… ¿animal que protege arrozales?",
              },
              {
                en: "¡Sí! ¡Y supuestamente la lectura antigua de 苗 incluso sonaba parecida a «miao»!",
                literal: "¡Así es! Además a «myao» [cita] del sonido del maullido también se parece, según escuché.",
              },
            ],
            punchline:
              "Mochi bosteza majestuosamente desde el alféizar, completamente indiferente a que su kanji sea un juego de palabras de 2,000 años con «miau».",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "kanji (caracteres chinos)", note: "Compuesto en on'yomi: 漢 + 字." },
      {
        meaning: "radical de kanji",
        note: "El componente clave de significado usado para clasificar kanji.",
      },
      {
        meaning: "on'yomi (lectura derivada del chino)",
        note: "Común en compuestos de varios kanji.",
      },
      {
        meaning: "kun'yomi (lectura nativa japonesa)",
        note: "Común en kanji solos o con okurigana.",
      },
      {
        meaning: "furigana (kana de apoyo a la lectura)",
        note: "Kana pequeños impresos encima de los kanji.",
      },
      { meaning: "montaña", note: "Kun'yomi やま; on'yomi サン (富士山)." },
      { meaning: "agua", note: "Kun'yomi みず; on'yomi スイ (水曜日)." },
      { meaning: "descansar", note: "Persona (亻) + árbol (木) + okurigana む." },
      { meaning: "gato", note: "Radical de animal (犭) + brote (苗)." },
    ],
    miniChecks: {
      "l4-q1": {
        prompt: "¿Qué pista útil te da el radical 氵 en 海 (océano), 泳 (nadar) y 洗 (lavar)?",
        choices: [
          "Todos tienen exactamente la misma pronunciación",
          "Todos pertenecen a la familia de significado del agua o los líquidos",
          "Todos son préstamos en katakana",
          "Todos son verbos de tres trazos",
        ],
        explanation:
          "Los radicales (部首) agrupan los kanji por familia de significado: 氵 es la forma lateral de 水 (agua), lo que da una pista inmediata de que el carácter se relaciona con el agua o los líquidos.",
      },
      "l4-q2": {
        prompt: "¿Cuándo es MÁS probable que un kanji use su on'yomi (lectura derivada del chino)?",
        choices: [
          "Cuando aparece completamente solo como sustantivo",
          "Cuando lleva una cola larga de hiragana unida a él",
          "Cuando dos o más kanji se combinan en una palabra compuesta (como 水曜日 o 新聞)",
          "Solo cuando se escribe en libros verticales",
        ],
        explanation:
          "Los compuestos de varios kanji (熟語) suelen usar on'yomi (como 水曜日 すいようび), mientras que los kanji solos (水 みず) y los kanji con okurigana (新しい あたらしい) suelen usar kun'yomi.",
      },
      "l4-q3": {
        prompt: "¿Cuál es la función del okurigana, las letras en hiragana como べる en 食べる o しい en 新しい?",
        choices: [
          "Decorar el kanji para darle equilibrio estético",
          "Mostrar terminaciones gramaticales/conjugaciones y ayudar a distinguir lecturas",
          "Reemplazar los espacios entre palabras en inglés",
          "Marcar la palabra como un préstamo extranjero",
        ],
        explanation:
          "El okurigana permite que el kanji conserve el significado central fijo mientras el hiragana final se encarga del tiempo, la formalidad y la conjugación, y además señala la lectura correcta.",
      },
      "l4-q4": {
        prompt: "¿Cuál es la forma más efectiva para que un principiante aprenda las lecturas de los kanji?",
        choices: [
          "Memorizar cada on'yomi y kun'yomi de un kanji antes de ver cualquier palabra",
          "Evitar los kanji por completo hasta el JLPT N2",
          "Aprender cada lectura de forma natural dentro de palabras reales y útiles",
          "Estudiar primero solo caracteres de 15 o más trazos",
        ],
        explanation:
          "Aprender las lecturas dentro de palabras reales (como 先生 y 学生 para 生) las fija en contexto y evita el agotamiento de memorizar listas desconectadas de sonidos.",
      },
    },
    takeaway:
      "Los kanji son sets modulares de LEGO construidos con radicales, pistas de sonido y colas de okurigana, no 2,000 dibujos al azar. A continuación, pongamos tus dedos en movimiento: cómo escribir hiragana, katakana y kanji sin esfuerzo en cualquier teléfono o computadora.",
    practiceTools: [
      {
        action: "Explorar radicales y compuestos",
        reason:
          "Busca cualquier kanji de la lección de hoy (como 水, 木, 休 o 猫) para inspeccionar sus componentes y compuestos reales.",
      },
      {
        action: "Practicar significados de kanji N5",
        reason:
          "Empieza a reconocer los significados esenciales de los kanji del JLPT N5 en rondas cortas y sin presión.",
      },
      {
        action: "Practicar on'yomi y kun'yomi",
        reason: "Filtra por N5 y entrena el reconocimiento de lecturas en cuanto empieces a aprender palabras comunes.",
      },
    ],
  },

  "typing-japanese-ime-survival": {
    status: "draft",
    hook: {
      setting: "6:12 p. m. · Esperando afuera de la estación de Kichijōji con un teclado de teléfono terco",
      text: "Leo acaba de instalar su primer teclado japonés en su laptop y su teléfono, sintiéndose desproporcionadamente orgulloso… hasta que intenta mandarle a Mika un mensaje sencillo: «Ya estoy en la estación». Diez segundos después, su pantalla tiene de algún modo una «n» suelta, una つ de tamaño completo donde debería ir una っ pequeña y una conversión de kanji que anuncia por accidente que está «en el líquido». Al otro lado de la plaza, el teléfono de Mika vibra; ella lee el mensaje de Leo, levanta la vista genuinamente asombrada y camina hacia él riéndose. «Bienvenido al IME japonés», dice tocando su pantalla. «No necesitas una máquina de escribir japonesa de 2,000 teclas; solo necesitas seis pequeños trucos de teclado».",
    },
    sections: {
      "how-an-ime-works": {
        heading: "Cómo el IME japonés convierte teclas comunes en tres escrituras",
        blocks: [
          {
            paragraphs: [
              "Si alguna vez te preguntaste cómo los oficinistas japoneses escriben a 100 palabras por minuto sin un teclado del tamaño de una mesa de ping-pong, la respuesta es un programa integrado llamado **IME** (Input Method Editor). Casi todas las computadoras y teléfonos inteligentes ya incluyen uno: solo agregas «Japonés (Romaji)» en la configuración de teclado de tu sistema. En teléfonos, mucha gente en Japón también adora el teclado «flick» de 12 teclas, donde tocas あ y deslizas a la izquierda para い, arriba para う, a la derecha para え y abajo para お: ¡siéntete libre de probar cualquiera de los dos!",
              "Con un IME de romaji, escribir funciona en dos pasos fluidos. Primero, tecleas letras fonéticas en romaji y el IME las convierte en vivo a hiragana subrayado: teclea `nihongo` y tu pantalla muestra `にほんご`. Segundo, presionas **Espacio** (o tocas una sugerencia en tu teléfono), y el IME convierte ese hiragana en el kanji o katakana correspondiente: `日本語`. Presiona **Enter** para fijarlo y sigue escribiendo.",
              "Como el japonés tiene muchísimos homófonos —palabras con la misma lectura pero distintos kanji, como はし (箸 palillos frente a 橋 puente) o かみ (紙 papel frente a 髪 cabello frente a 神 dios)—, presionar Espacio una segunda vez abre una lista desplegable de candidatos para que elijas exactamente el kanji que querías. ¡Escribir en japonés en realidad **fortalece** tu lectura, porque verificas constantemente si el kanji sugerido coincide con tu significado!",
            ],
          },
          {
            title: "De teclas en romaji a japonés terminado",
            items: [
              {
                en: "Estoy en la estación ahora mismo.",
                literal: "Ahora, en-estación existo.",
                note: "Teclea `ima` [Espacio] `,` `eki` [Espacio] `niimasu` [Enter]. ¡Siempre echa un vistazo a `駅` (estación) para no elegir `液` (líquido)!",
              },
              {
                en: "Escribo japonés.",
                literal: "Japonés [objeto] entrada-hago.",
                note: "Teclea `nihongo` `wo` `nyuuryoku` `shimasu`: recuerda que `wo` invoca a を.",
              },
              {
                en: "Bebo café.",
                literal: "Café [objeto] bebo.",
                note: "Teclea `ko-hi-` (usando la tecla de guion `-` para la barra de katakana ー) y presiona Espacio para convertir a コーヒー.",
              },
            ],
          },
          {
            title: "Puedes practicar escritura aquí mismo sin instalar nada",
            body: "Varias herramientas de práctica de NihongoToolkit —entre ellas Kana, Yomi, Katsuyō y Shiritori— incluyen conversión integrada de romaji a kana impulsada por WanaKana. Eso significa que puedes practicar exactamente los mismos hábitos de escritura IME dentro de tu navegador antes de cambiar toda tu computadora.",
          },
        ],
      },
      "the-six-ime-tricks": {
        heading: "Los seis pequeños trucos de teclado que todos hubieran querido saber el primer día",
        blocks: [
          {
            paragraphs: [
              "El noventa por ciento de la escritura en japonés es completamente obvio (`ka` → か, `sushi` → すし). El diez por ciento restante es donde todo principiante se atora, y los seis detalles caben en una sola nota adhesiva.",
              "**Truco 1: Teclea `nn` para la ん silábica.** Antes de una consonante como `t` o `k`, una sola `n` se convierte automáticamente (`kantan` → かんたん). Pero antes de una vocal, de `y` o al final de una palabra, una sola `n` espera ansiosa para combinarse (`na`, `ni`, `nya`). Teclear **`nn`** fuerza una ん limpia siempre: así `kinnyoubi` da きんようび (金曜日, viernes) en lugar de きにょうび, ¡y `konnnichiwa` da こんにちは!",
              "**Truco 2: Duplica la siguiente consonante para la っ pequeña.** ¿Quieres escribir きって (estampilla) o ちょっと (un poco)? Solo duplica la consonante justo después de la pausa: `kitte` → きって, `chotto` → ちょっと, `kissaten` → きっさてん. Y si alguna vez necesitas un kana pequeño suelto —como un dramático `あっ！` o los pequeños `ぁ・ぃ・ぅ・ぇ・ぉ・ゃ・ゅ・ょ・っ`—, solo pon **`x`** o **`l`** delante: `xtsu` o `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
              "**Truco 3: Teclea `wo` para la partícula を, `ha` para は y `he` para へ.** Aunque *digas* `wa`, `e` y `o` para esas tres partículas, tu teclado necesita sus nombres de escritura: `ha` → は, `he` → へ y `wo` → を. **Truco 4: Usa la tecla de guion `-` para la barra de vocal larga ー del katakana** (`ra-men` → ラーメン, `ko-hi-` → コーヒー). **Truco 5: Ojo con `du` / `di` frente a `zu` / `ji`.** Casi todas las palabras cotidianas con «ji» y «zu» usan `じ` (`ji`) y `ず` (`zu`); solo compuestos poco frecuentes como つづく (続く, continuar) necesitan `du` (`tsuduku` → つづく). **Truco 6: Usa `ti`/`tu` o `chi`/`tsu`**: ambos funcionan en los IME modernos, aunque `shi`, `chi`, `tsu`, `fu`, `ji` coinciden con el romaji Hepburn estándar.",
            ],
          },
          {
            title: "La trampa de la sola N que inventó un día nuevo de la semana",
            wrong: {
              literal: "Tecleó `kinyoubi` → «ki-nyo-u-bi» (¡no es un día real de la semana!).",
            },
            right: {
              en: "Reunámonos el viernes. (Teclea `kinnyoubi` → きんようび → 金曜日.)",
            },
            explanation:
              "Como `n` + `y` se fusionan en `にゃ・にゅ・にょ`, teclear una sola `n` antes de `yo` convierte きんようび en きにょうび. Teclear `nn` fija la ん antes de que empiece la `y`.",
          },
          {
            title: "Rescate de IME en vivo afuera de la estación",
            location: "Plaza norte de la estación de Kichijōji",
            lines: [
              {
                role: "mirando fijamente su teléfono",
                en: "Mika, ¡no puedo escribir la っ pequeña de «¡Ah!»!",
                literal: "Mika-san, la «tsu» pequeña de «¡ah!» [sujeto] no-puedo-escribir!",
              },
              {
                en: "Cuando no hay ningún carácter detrás, escribes «xtsu» o «ltsu».",
                literal: "Cuando atrás carácter no-existe, «xtsu» o «ltsu» es [énfasis].",
              },
              {
                role: "tecleando frenéticamente",
                en: "¡Ah! ¡Funcionó! ¿Y entonces qué pasa con la ェ pequeña de «café»?",
                literal: "¡Ah! ¡Pude! Bueno entonces, la «e» pequeña de «cafe» en cuanto a ella?",
              },
              {
                en: "Con «kafe» sale directamente. Y si se te olvida «fe», con «huxe» también funciona.",
                literal:
                  "Con «kafe» tal cual sale [énfasis]. Pero si «fe» [objeto] olvidas, hasta con «huxe» está bien.",
              },
            ],
            punchline:
              "Leo le manda a Mika un mensaje triunfal de prueba —あっ！カフェでコーヒー！— usando los seis trucos del IME en nueve caracteres.",
          },
        ],
      },
      "choosing-kanji-and-punctuation": {
        heading: "Conversión de kanji, puntuación japonesa y hábitos de ancho completo",
        blocks: [
          {
            paragraphs: [
              "Cuando tecleas una frase completa antes de presionar Espacio —como `kyouhaiitenkidesu`—, los IME japoneses modernos son lo bastante inteligentes como para convertir toda la cláusula de una vez en `今日はいい天気です`. Mejor aún, puedes ajustar los límites de cada bloque con Shift + flechas izquierda/derecha si el IME divide mal la frase, o presionar **F7** en teclados de computadora para pasar al instante tu texto subrayado a katakana.",
              "También notarás que la puntuación japonesa viste ligeramente distinto que la del español o el inglés. En lugar de un puntito `.`, las oraciones japonesas terminan con un círculo hueco limpio llamado kuten: **。**. En lugar de `,`, el japonés usa una coma diagonal limpia llamada tōten: **、**. Las comillas parecen corchetes de esquina ordenados —**「」**— ¡y se teclean con tus teclas normales `[` y `]` mientras el IME japonés está activo! Lo mejor de todo es que no tienes que buscarlas: tus teclas normales `.` y `,` producen automáticamente `。` y `、`.",
            ],
          },
          {
            title: "Puntuación limpia y revisiones de kanji",
            items: [
              {
                en: "Dije: «Buenos días».",
                literal: "«Buenos días.» [cita] dije.",
                note: "Usa `[` y `]` para las comillas japonesas de esquina 「」.",
              },
              {
                en: "Se me cayeron los palillos sobre el puente.",
                literal: "Encima del puente palillos [objeto] dejé caer.",
                note: "Ambas palabras se teclean `hashi`: presionar Espacio te permite elegir limpiamente entre 橋 (puente) y 箸 (palillos).",
              },
              {
                en: "Fiesta (usando ィ pequeña con `ti` o `thi`).",
                literal: "Pa-te-i- → Pa-ti- (fiesta).",
                note: "Teclea `pa-ti-` o `pa-thi-` para obtener la combinación natural en katakana ティ en préstamos modernos.",
              },
            ],
          },
          {
            title: "¡Nunca aplastes Enter a ciegas al convertir kanji!",
            body: "Incluso los hablantes nativos de japonés tienen una palabra para los errores graciosos del IME: 誤変換 (ごへんかん, «conversión errónea»). Teclear `kaisha ni iku` y presionar Enter a ciegas podría convertir 会社 (empresa) en 感謝 (gratitud) o 駅 (estación) en 液 (líquido). Una mirada de medio segundo antes de presionar Enter ahorra infinitos momentos incómodos y convierte cada mensaje de texto en un repaso indoloro de kanji.",
          },
        ],
      },
      "using-reading-aids-wisely": {
        heading: "Usar furigana, romaji y diccionarios sin crear una muleta",
        blocks: [
          {
            paragraphs: [
              "Justo en la parte superior de esta página están los controles en vivo de **Furigana** y **Romaji**. Los botones de reproducción junto al texto japonés te permiten escuchar la pronunciación cuando la necesites. Piensa en estas ayudas como las rueditas entrenadoras de una bicicleta. El primer día, el romaji es un salvavidas. Al final de la Etapa 1, intenta **apagar** el romaji y dejar el furigana **encendido**. Tus ojos tambalearán unas cuarenta y ocho horas y luego ocurrirá algo mágico: tu cerebro dejará de traducir a través de letras latinas y empezará a leer hiragana directamente.",
              "Más adelante, conforme avances en la Etapa 2 (N5), prueba **apagar** el furigana durante una escena de diálogo, leer todo lo que puedas y volverlo a **encender** para comprobarte. Combina eso con escribir tus propias respuestas en kana en lugar de romaji, y desarrollarás reflejos reales de lectura y escritura el doble de rápido.",
            ],
          },
          {
            title: "Cero conversiones erróneas",
            location: "Caminando por la calle comercial Sunroad",
            lines: [
              {
                role: "mostrándole su teléfono a Mika",
                en: "¡Mire! «Estoy en la estación ahora mismo». ¡Elegí bien 駅 (estación)!",
                literal: "¡Mire por favor! «Ahora, en-estación existo». Correctamente «estación» hice!",
              },
              {
                en: "¡Muy bien! Ya no es «estoy en el líquido», ¿eh?",
                literal: "¡Admirable! Ya no es «en-líquido existo» [¿verdad?].",
              },
              {
                en: "Sí, porque todavía es un poco pronto para convertirme en líquido.",
                literal: "Sí, lo de convertirse en líquido en cuanto a ello, todavía temprano es porque.",
              },
            ],
            punchline:
              "Leo se jubila oficialmente de enviar mensajes por accidente a sus compañeros desde el interior de un vaso de precipitados.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "entrada, escritura",
        note: "Teclea `nyuuryoku` (¡ojo con la doble `u`!).",
      },
      {
        meaning: "conversión (kana → kanji)",
        note: "誤変換 (ごへんかん) significa un error gracioso de conversión del IME.",
      },
      {
        meaning: "estación de tren",
        note: "Homófono de 液 (líquido): ¡revisa antes de presionar Enter!",
      },
      { meaning: "viernes", note: "Teclea `kinnyoubi` con doble `n`." },
      { meaning: "teclear, golpear", note: "キーボードを打つ (escribir en un teclado)." },
      { meaning: "carácter, letra", note: "Se usa por igual para kana, kanji y letras." },
      { meaning: "cafetería, café", note: "Teclea `kafe` directamente para la ェ pequeña." },
      {
        meaning: "bien, está bien, sin problema",
        note: "Teclea `daijoubu`: una de las palabras más útiles del japonés.",
      },
    ],
    miniChecks: {
      "l5-q1": {
        prompt:
          "¿Qué debes teclear en un IME de romaji para obtener きんようび (金曜日, viernes) sin escribir きにょうび por accidente?",
        choices: ["kinyoubi", "kinnyoubi", "kixnyoubi", "kimyoubi"],
        explanation:
          "Antes de una vocal o de `y`, una sola `n` se fusiona en `な・に・ぬ・ね・の` o `にゃ・にゅ・にょ`. Teclear `nn` (`kinnyoubi`) fija limpiamente la ん silábica.",
      },
      "l5-q2": {
        prompt: "¿Cómo tecleas una っ pequeña suelta (como en あっ！) cuando no hay ninguna consonante justo después?",
        choices: [
          "Presionar Shift + T",
          "Teclear `tsu` dos veces",
          "Teclear `xtsu` o `ltsu`",
          "Presionar la tecla de guion `-`",
        ],
        explanation:
          "Anteponer `x` o `l` a un kana produce su versión pequeña: `xtsu` / `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
      },
      "l5-q3": {
        prompt:
          "¿Qué combinaciones de teclas producen las tres partículas gramaticales は, へ y を en un IME de romaji?",
        choices: ["`wa`, `e` y `o`", "`ha`, `he` y `wo`", "`wa`, `he` y `o`", "`ha`, `e` y `wo`"],
        explanation:
          "Aunque se pronuncien wa, e y o como partículas, siempre las tecleas por su identidad de kana: `ha` → は, `he` → へ y `wo` → を.",
      },
      "l5-q4": {
        prompt: "¿Cómo tecleas la barra de vocal larga ー del katakana (como en コーヒー o ラーメン)?",
        choices: [
          "Presionando la tecla de guion/menos `-`",
          "Presionando la tecla de guion bajo `_`",
          "Tecleando `oo` tres veces",
          "Presionando Tab",
        ],
        explanation:
          "La tecla de guion `-` inserta la barra de vocal larga ー del katakana (`ko-hi-` → コーヒー, `ra-men` → ラーメン).",
      },
    },
    takeaway:
      "Con `nn`, consonantes duplicadas, `xtsu`, `wo`, `-` y una mirada rápida al kanji antes de presionar Enter, puedes escribir japonés con limpieza en cualquier dispositivo. A continuación: salir a la vida social real con saludos japoneses, presentaciones personales y las reglas implícitas de 〜さん.",
    practiceTools: [
      {
        action: "Practicar escritura Romaji → Kana",
        reason:
          "Cambia la dirección a Romaji → Hiragana o Katakana y practica escribiendo con sonidos especiales activados.",
      },
      {
        action: "Probar la búsqueda en romaji en el diccionario",
        reason:
          "Escribe romaji directamente en el buscador de Kotoba: se convierte automáticamente en kana mientras tecleas.",
      },
      {
        action: "Jugar una ronda de cadena de palabras",
        reason:
          "Pon a prueba tus reflejos escribiendo japonés en una ronda divertida de Shiritori con entrada integrada de romaji a kana.",
      },
    ],
  },
};
