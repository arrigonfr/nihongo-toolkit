// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 62: purpose-and-necessity
 * - Lesson 63: commands-nasai-and-na
 * - Lesson 64: possibility-certainty-hazu
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_62_64 = {
  "purpose-and-necessity": {
    status: "draft",
    hook: {
      setting:
        "1:45 p. m. · El luminoso mostrador de recepción de la Biblioteca Central de Musashino, donde Leo está solicitando su primera tarjeta de biblioteca japonesa",
      text: "Espera un segundo: ¿no acabamos de aprender en la Lección 52 que **`〜のに`** significa un frustrado «¡aunque / a pesar de que!»? ¡¡Sorpresa!! Cuando **`〜のに`** sigue a un **verbo en forma de diccionario llana** y conduce a palabras de **utilidad, costo o tiempo** (`便利だ`, `役に立つ`, `使う`, `時間がかかる`, `必要だ`), ¡cambia por completo a un superpoder N4 sereno y práctico que significa **«para hacer ~ / con el fin de ~»**! Solicitar una tarjeta de biblioteca (`本を借りるのにカードが必要です`) y presupuestar un viaje a Kioto (`京都へ行くのに三万円かかります`) nos permite dominar **`V(diccionario) + のに`**, **`が必要 / 必要がある`** y el formal **`なければならない`** en una sola tarde muy clara.",
    },
    sections: {
      "purpose-usefulness-noni": {
        heading: "La segunda cara de のに: propósito y utilidad (V辞書形 + のに)",
        blocks: [
          {
            paragraphs: [
              "Toma la **forma de diccionario llana** de cualquier verbo (`切る`, `借りる`, `覚える`, `行く`) y agrega **`のに`** (literalmente el nominalizador `の` + la partícula de destino `に` = «¡para el acto de hacer V!»). Luego síguelo con un predicado sobre **utilidad, conveniencia, costo, tiempo o necesidad**:",
              "• **Utilidad (`便利だ / いい / 役に立つ / 使う`)**:\n  `このアプリは漢字を覚えるのにとても便利です` («¡Esta app es súper práctica *para* memorizar kanji!»)\n  `このはさみは花を切るのに使います` («Usamos estas tijeras *para* cortar flores.»)\n• **Tiempo y costo (`時間がかかる / お金がかかる`)**:\n  `家から会社へ行くのに四十分かかります` («Toma 40 minutos *ir* de casa a la oficina.»)\n  `引っ越しをするのに十万円かかりました` («Costó 100 000 yenes *mudarse*.»)\n• **Necesidad (`必要だ`)**:\n  `図書館で本を借りるのに、住所がわかるものが必要です` («*Para* sacar libros en la biblioteca, necesitas algo que muestre tu dirección.»)",
              "¿Cómo puedes NO confundir NUNCA el **`のに` de propósito** con el **`のに` frustrado de «aunque»**? ¡Mira la segunda mitad de la oración! Si la segunda mitad evalúa **utilidad, tiempo, dinero o necesidad** (`便利`, `使う`, `かかる`, `必要`), ¡es 100 % **`のに` de propósito** («para / con el fin de»)! Si la segunda mitad expresa un **choque inesperado** (`並んだのに売り切れた!`), ¡es el frustrado «aunque»!",
            ],
          },
          {
            title: "Expresar propósito, costo y utilidad con V(diccionario) + のに",
            items: [
              {
                en: "Este diccionario es súper útil para estudiar japonés.",
                literal: "Este diccionario japonés estudiar-para muy útil es.",
              },
              {
                en: "Para ir de Tokio a Kioto, toma un poco más de dos horas en Shinkansen.",
                literal: "Tokio-desde Kioto-hacia ir-para, Shinkansen-en 2-horas-un-poco toma.",
              },
              {
                en: "Esta habitación amplia es justo lo ideal para organizar una fiesta.",
                literal: "Esta amplia habitación fiesta organizar-para justo-buena es.",
              },
            ],
          },
        ],
      },
      "necessity-hitsuyou": {
        heading: "Decir qué necesitas: [Sustantivo] が必要 y V(diccionario) + 必要がある",
        blocks: [
          {
            paragraphs: [
              "Ahora conoce la palabra limpia y todoterreno para **«necesario / necesidad»**: **`必要 (ひつよう)`**! Funciona sin esfuerzo tanto para **cosas que necesitas** como para **acciones que necesitas hacer**:",
              "1. **Necesitar algo (`[Sustantivo] が必要です` — adjetivo な)**:\n   • `申し込みにパスポートが必要です` («Se necesita pasaporte para la solicitud.»)\n   • `明日の準備にまだ時間が必要です` («Todavía necesito tiempo para la preparación de mañana.»)\n   • `予約は必要ありません` («¡No es necesario reservar!»)\n2. **Necesitar HACER una acción (`V(diccionario) + 必要があります`)**:\n   • `出発の前に切符を買う必要があります` («Es necesario comprar los boletos antes de salir.»)\n   • `もう少し詳しく調べる必要があります` («Necesitamos investigarlo un poco más a fondo.»)\n   • Negativo: **`急ぐ必要はありません`** («¡No hay necesidad de apresurarse!» — ¡una frase de oficina súper cortés y tranquilizadora!).",
              "Nota cómo **`V(diccionario) + 必要があります`** se siente más sereno, objetivo y profesional que un personal «tengo que…» (`なくちゃ`). ¡En reuniones de trabajo, presentaciones y textos formales, **`〜必要があります`** y **`〜必要はありません`** suenan sumamente pulidos!",
            ],
          },
          {
            title: "Usa la forma de diccionario antes de 必要がある (¡nunca forma ます ni forma て!)",
            wrong: {
              literal: "La forma cortés ます y la forma て no pueden modificar al sustantivo 必要.",
            },
            right: {
              en: "Necesito practicar más. No hay necesidad de levantarse temprano.",
            },
            explanation:
              "必要 es un sustantivo («necesidad»), por lo que los verbos justo antes de él siempre usan la forma de diccionario llana (練習する必要がある, 起きる必要はない).",
          },
        ],
      },
      "formal-obligation-nakereba": {
        heading: "Obligación formal y estándar: 〜なければいけない / 〜なければならない",
        blocks: [
          {
            paragraphs: [
              "En la Lección 37 aprendiste `〜ないといけません` y `〜なくてはいけません` (informal `〜なくちゃ`). Ahora completa tu repertorio N4 de obligación con los **dos hermanos formales/escritos más nítidos**, construidos al convertir `ない` en su **condicional `ば`** (`ない` → **`なければ`**!):",
              "• **`Vなければ + いけません`** (cortés estándar y cotidiano): `明日までに本を返さなければいけません` («Tengo que devolver el libro antes de mañana.»)\n• **`Vなければ + なりません`** (formal, ensayos, noticias, normas oficiales): `図書館のカードを作るには、身分証明書を見せなければなりません` («Para sacar una tarjeta de biblioteca, debes mostrar una identificación con foto.»).\n• **Atajo informal hablado**: igual que `なくては` se acortó a `なくちゃ`, **`なければ`** se acorta limpiamente a **`なきゃ`** (`もう帰らなきゃ！` — «¡Ya me tengo que ir a casa!»).",
              "¡Ahora reconoces **el 100 % de las terminaciones japonesas de «deber / tener que»**, ya sea en un formulario oficial del gobierno (`なければならない`), en un correo cortés de oficina (`なければいけません`) o en los mensajes rápidos de Mika (`帰らなきゃ！`)!",
            ],
          },
          {
            title: "Propósito, necesidad y obligación formal — los tres juntos",
            body: "• **Propósito / utilidad**: `V(diccionario) + のに` + `便利だ / 使う / かかる / 必要だ`\n• **Necesidad**: `[Sustantivo] が必要です` / `V(diccionario) + 必要があります` (sin necesidad: `〜必要はありません`)\n• **«Deber» formal**: `Vなければ + いけません / なりません` (hablado informal: **`〜なきゃ`**)",
          },
        ],
      },
      "library-card-application-scene": {
        heading: "Solicitando la primera tarjeta de biblioteca japonesa de Leo",
        blocks: [
          {
            paragraphs: [
              "Acércate al mostrador de recepción de la Biblioteca Central de Musashino con Leo mientras saca su nueva tarjeta de biblioteca, escuchando brillar el `のに` de propósito, `が必要`, `必要がある` y `なければならない` en un trámite real del vecindario.",
              "Antes de acercarte al mostrador de la biblioteca, detente a admirar cómo el **`のに` de propósito** se combina sin esfuerzo con **presupuestos, traslados y explicaciones de herramientas** en toda la vida diaria en Japón. Cada vez que quieras decirle a un amigo cuánto tarda un trayecto (`駅まで歩くのに十五分かかります`), cuánto cuesta un pasatiempo (`カメラを買うのにお金がかかります`) o para qué sirve un utensilio de cocina (`この鍋はスープを作るのに使います`), **`V(diccionario) + のに`** te da el puente más limpio y natural del idioma, sin necesitar nunca una traducción tosca de «con el fin de».",
              "Observa también cómo **`〜必要があります`** y **`〜なければなりません`** trabajan juntos como un dúo cortés en la vida cívica y laboral. Cuando la bibliotecaria dice **`利用カードを作る必要があります`** («Es necesario hacer una tarjeta de usuario»), suena tranquila, informativa y amable. Cuando agrega **`二週間以内に返さなければなりません`** («Los libros deben devolverse en un plazo de dos semanas»), expresa la norma oficial con total claridad; y cuando tranquiliza a Leo con **`お支払いの必要はありません`** («¡No hay necesidad de pagar!»), usa la forma sustantiva de `必要` para dejarlo completamente tranquilo.",
              "Y recuerda nuestro atajo informal **`〜なきゃ`** cada vez que salgas del modo biblioteca para volver a platicar con amigos como Mika: **`早めにホテルを予約しなきゃ！`** («¡Tengo que reservar un hotel con tiempo!») concentra exactamente la misma obligación en dos sílabas ágiles.",
              "Fíjate también en lo clara que se ve la diferencia entre **obligación negativa y falta de necesidad** en N4: **`〜必要はありません`** («no hay necesidad de ~») es el primo elegante y profesional de **`〜なくてもいいです`** («no tienes que ~») de la Lección 37. Ambos le dan total libertad a quien escucha, pero `お支払いの必要はありません` («no es necesario pagar») o `そんなに急ぐ必要はありません` («no hay necesidad de apresurarse tanto») elevan de inmediato tu tono en oficinas públicas, tiendas y correos laborales. Combínalo con el `のに` de propósito y el formal `なければならない`, y podrás leer cada formulario, folleto y guía en Japón con total soltura.",
            ],
          },
          {
            title: "Necesidad cortés en trámites y oficina (必要がある y なければならない)",
            items: [
              {
                en: "Necesitamos un poco más de tiempo para el nuevo proyecto.",
                literal: "Nuevo proyecto-para, más un-poco tiempo necesario es.",
              },
              {
                en: "Debemos entregar el informe a más tardar el viernes de la próxima semana.",
                literal: "Próxima-semana-de viernes-para informe entregar-debemos.",
              },
              {
                en: "¡No hay necesidad de preocuparse tanto!",
                literal: "Tanto preocuparse-necesidad no-existe-eh.",
              },
            ],
          },
          {
            title: "En el mostrador de recepción de la Biblioteca de Musashino",
            location: "Biblioteca Central de Musashino · Mostrador del 1.er piso",
            lines: [
              {
                speaker: "Leo",
                en: "Disculpe, es mi primera vez aquí: ¿necesito una tarjeta para sacar libros?",
              },
              {
                speaker: "Bibliotecaria",
                en: "Sí, es necesario hacer una tarjeta de usuario. ¿Trae algo con lo que podamos verificar su nombre y dirección?",
              },
              {
                speaker: "Leo",
                en: "¡Sí, traigo mi tarjeta de residencia! Ah, ¿tiene algún costo?",
              },
              {
                speaker: "Bibliotecaria",
                en: "No, es gratis, así que no hay necesidad de pagar. Los libros deben devolverse en un plazo de dos semanas, así que por favor téngalo en cuenta.",
              },
            ],
            punchline:
              "Cinco minutos después, Leo sostenía su reluciente tarjeta de la Biblioteca de Musashino y de inmediato sacó dos libros graduados de cuentos cortos en japonés.",
          },
          {
            title: "Presupuestando un viaje de fin de semana en Kissaten Kohaku",
            location: "Kissaten Kohaku · Extendiendo folletos de trenes",
            lines: [
              {
                speaker: "Mika",
                en: "¡Oh, sacaste tu tarjeta de biblioteca! Oye, esta guía es súper práctica para planear nuestro próximo viaje.",
              },
              {
                speaker: "Leo",
                en: "¡Sí! Aunque para ir a Kanazawa en Shinkansen cuesta bastante dinero, ¿verdad? ¡Tengo que reservar un hotel con tiempo!",
              },
              {
                speaker: "Mika",
                en: "¡Todavía faltan dos meses, así que no hay necesidad de apurarse tanto! Busquemos con calma.",
              },
            ],
            punchline:
              "Guías gratis de la biblioteca + presupuesto tranquilo con `必要はない` = viaje a Kanazawa oficialmente en el calendario.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "para ~, con el fin de hacer ~",
        note: "Se combina con 便利, 役に立つ, 使う, かかる, 必要",
      },
      {
        meaning: "necesario, requerido",
        note: "[Sustantivo] が必要です = se necesita [Sustantivo]",
      },
      {
        meaning: "necesitar hacer ~ / no haber necesidad de hacer ~",
        note: "V(diccionario) + 必要がある",
      },
      {
        meaning: "deber hacer ~ (formal / oficial)",
        note: "Contracción informal hablada: 〜なきゃ",
      },
      {
        meaning: "confirmar, verificar, revisar",
        note: "住所を確認する = verificar la dirección",
      },
      {
        meaning: "tarjeta de residencia (para residentes extranjeros)",
        note: "Identificación esencial en Japón para bancos, teléfonos y bibliotecas",
      },
      {
        meaning: "gratuito, sin costo",
        note: "Opuesto: 有料 (ゆうりょう, de pago)",
      },
      {
        meaning: "dentro de [tiempo/cantidad]",
        note: "二週間以内に = en un plazo de dos semanas",
      },
      {
        meaning: "un poco antes, con anticipación",
        note: "早めに予約する = reservar con anticipación",
      },
      {
        meaning: "en detalle, a fondo",
        note: "詳しく調べる = investigar en detalle",
      },
    ],
    miniChecks: {
      "l62-check-noni-purpose": {
        prompt: "¿Qué oración usa のに para expresar PROPÓSITO / UTILIDAD («para hacer ~»)?",
        choices: [
          "一生懸命勉強したのに、テストに落ちた。",
          "このナイフはパンを切るのに使います。",
          "日曜日なのに、会社へ行かないといけない。",
          "高いのに、すぐ壊れてしまった。",
        ],
        explanation:
          "V(diccionario) + のに + 使う / 便利 / かかる / 必要 expresa propósito o utilidad («se usa para cortar pan»).",
      },
      "l62-check-hitsuyou-verb": {
        prompt: "¿Cómo se dice «No hay necesidad de preocuparse (心配する)» usando 必要?",
        choices: [
          "心配して必要はありません。",
          "心配するが必要はありません。",
          "心配する必要はありません。",
          "心配した必要はありません。",
        ],
        explanation:
          "Conecta la forma de diccionario llana directamente antes de 必要はありません: 心配する必要はありません.",
      },
      "l62-check-nakereba": {
        prompt: "¿Cuál forma es el equivalente formal/oficial de 返さないといけません («debe devolver»)?",
        choices: [
          "返さなければなりません。",
          "返すなければなりません。",
          "返してなければなりません。",
          "返したなければなりません。",
        ],
        explanation:
          "Convierte la forma ない (返さない) en su forma ば (返さなければ) + なりません.",
      },
      "l62-check-nakya": {
        prompt: "Mika le escribe a Leo そろそろ出かけなきゃ！ ¿Qué forma completa está contrayendo 〜なきゃ?",
        choices: [
          "出かけなくてもいい",
          "出かけなければならない / いけない",
          "出かけたばかり",
          "出かける必要がある",
        ],
        explanation:
          "En conversación informal, 〜なければいけない / ならない se contrae limpiamente a 〜なきゃ.",
      },
    },
    takeaway:
      "Usa V(diccionario) + のに con predicados de utilidad, costo, tiempo y necesidad (便利, 使う, かかる, 必要) para indicar propósito («para hacer ~»); expresa necesidad objetiva o ausencia de necesidad con [Sustantivo] が必要 y V(diccionario) + 必要がある / 必要はない; y reconoce la obligación formal 〜なければいけない / 〜なければならない junto a su ágil gemelo hablado 〜なきゃ, lo que te da dominio total sobre utilidad cotidiana, presupuestos, normas de biblioteca, trámites cívicos y obligaciones laborales sin confundir nunca el のに de propósito con el のに de contraste frustrado en conversaciones reales en Tokio, visitas a la biblioteca, presupuestos de viaje o exámenes oficiales de gramática JLPT N4 en todo Japón.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Distinguir のに de propósito vs. のに de contraste",
        reason: "Observa cómo la segunda mitad de la oración revela qué のに está actuando.",
      },
      {
        name: "言葉 · Kotoba",
        action: "Repasar vocabulario práctico de trámites y biblioteca",
        reason: "Practica las lecturas de 確認, 無料, 以内 y 必要.",
      },
    ],
  },

  "commands-nasai-and-na": {
    status: "draft",
    hook: {
      setting:
        "10:05 a. m. · Haciendo un examen de práctica del JLPT en una reunión de estudio en Kichijōji, y luego caminando junto a una zona en construcción rumbo al almuerzo",
      text: "Leo abre su cuadernillo de examen de práctica N4 y ve una instrucción directa en la parte superior de cada página: **`正しい答えを選びなさい`** («Elige la respuesta correcta»). Dos horas después, caminando hacia el almuerzo, ve un llamativo letrero amarillo de obra que grita **`入るな！`** («¡NO ENTRAR!»). ¡Ninguno de los dos usa el cortés `〜てください` ni `〜ないでください`! Bienvenido a los **mandatos directos en japonés**: el firme e instructivo **`V(raíz ます) + なさい`** (usado en exámenes, por padres, maestros y mayores afectuosos como Kenji-san) y el tajante y urgente **`V(diccionario) + な`** (usado en señales de peligro, gradas deportivas y advertencias dramáticas de anime). Conocer ambos te permite leer letreros como un nativo y evita que alguna vez regañes por accidente a un desconocido.",
    },
    sections: {
      "firm-guidance-nasai": {
        heading: "Instrucción firme y atenta: V(raíz ます) + なさい",
        blocks: [
          {
            paragraphs: [
              "Construir **`〜なさい`** es una de las conjugaciones más fáciles del japonés: toma la **raíz `ます`** de CUALQUIER verbo (`食べます` → `食べ`, `書きます` → `書き`, `します` → `し`, `来ます` → `き`) y agrégale **`なさい`**!\n• **`早く寝なさい`** («¡Vete a dormir temprano!»)\n• **`よく聞きなさい`** («¡Escucha con atención!»)\n• **`次の質問に答えなさい`** («Responde las siguientes preguntas.»)\n• **`ゆっくり休みなさい`** («¡Descansa bien!»)",
              "Nota la inconfundible **jerarquía social** integrada en **`〜なさい`**! Proviene del verbo honorífico `なさる` («hacer»), pero en el japonés moderno es estrictamente **guía de arriba hacia abajo**:\n1. **Padres a hijos** (`手を洗いなさい` — «¡Lávate las manos!»)\n2. **Maestros e instrucciones de examen** (`鉛筆で書きなさい` — «Escribe con lápiz.»)\n3. **Mayores o mentores cariñosos hacia jóvenes habituales** —justo como Kenji-san diciéndole a Leo `温かいお茶を飲んで落ち着きなさい` («¡Toma un poco de té caliente y tranquilízate!»).",
              "Como **`〜なさい`** transmite la energía de «soy la autoridad / el mayor que te guía», **¡NUNCA uses `〜なさい` con tu jefe, un compañero de trabajo, un empleado de tienda o un desconocido!** Incluso con un amigo de tu misma edad, `〜なさい` suena como si estuvieras jugando a ser su mamá. Úsalo para leer instrucciones de exámenes y entender a padres y mentores, y mantén **`〜てください`** / **`〜ていただけませんか`** para tus propias peticiones corteses.",
            ],
          },
          {
            title: "Dónde encuentras realmente 〜なさい en el Japón real",
            items: [
              {
                en: "Lee el siguiente texto y responde las preguntas.",
                literal: "Siguiente texto leyendo, pregunta-a responder-nasai.",
                note: "¡La oración n.º 1 impresa en exámenes escolares y ejercicios en Japón!",
              },
              {
                en: "Cuando llegues a casa de la calle, lávate las manos enseguida.",
                literal: "Afuera-desde volver-al, enseguida manos lavar-nasai.",
                note: "Recordatorio clásico de padres a hijos.",
              },
              {
                en: "Como tienes resfriado, hoy acuéstate temprano, ¿sí?",
                literal: "Resfriado tener-porque, hoy temprano dormir-nasai-eh.",
                note: "Agregar ね suaviza なさい en un consejo cálido y atento de una persona mayor.",
              },
            ],
          },
        ],
      },
      "prohibitive-na": {
        heading: "«¡NO!» tajante y señales urgentes de peligro: V(diccionario) + な",
        blocks: [
          {
            paragraphs: [
              "Ahora mira ese letrero amarillo brillante de obra: **`入るな！`** («¡NO ENTRAR!»). Agregar un **`な`** corto y cortante directamente a la **forma de DICCIONARIO llana** de CUALQUIER verbo crea el **mandato prohibitivo más fuerte y directo de Japón («¡NO hagas V!»)**:",
              "• **`触るな！`** («¡NO TOCAR!»)\n• **`走るな！`** («¡NO CORRER!»)\n• **`忘れるな！`** («¡NO LO OLVIDES!»)\n• **`諦めるな！`** («¡NO TE RINDAS!» — ¡grito de ánimo muy querido en deportes y anime!)\n• **`無理をするな`** («¡No te excedas!»)",
              "ESPERA: atrapa el **contraste CRÍTICO de pronunciación y gramática** para que NUNCA confundas el **`な`** prohibitivo con un amistoso **`なあ`** o el informal **`〜な` (abreviatura de `なさい`)**:\n• **Forma de diccionario + `な！` seco y descendente** = **¡NO!** (`食べるな！` — ¡No te lo comas!; `行くな！` — ¡No vayas!)\n• **Raíz `ます` + `な` suave** = **`なさい` corto informal = ¡HAZLO!** (`早く寝なよ` — «¡Duérmete temprano, anda!», de `寝なさい`).\nMíralos lado a lado: **`寝るな！`** (forma de diccionario = «¡NO duermas!») frente a **`寝な！`** (raíz `ます` = «¡Vete a dormir!»). ¡Un solo kana (`る`) invierte «¡No duermas!» en «¡Vete a dormir!» — qué detalle tan genial de detectar temprano!",
            ],
          },
          {
            title: "¡Nunca uses 〜なさい ni V(diccionario) + な con iguales en trato cortés, empleados ni jefes!",
            wrong: {
              literal: "¡Regañar a tu jefe como a un niño y ladrarle una orden de letrero de peligro a un empleado de tienda!",
            },
            right: {
              en: "Jefe, por favor tome asiento aquí. Disculpe, por favor no lo olvide, ¿sí?",
            },
            explanation:
              "なさい es de arriba hacia abajo (maestros, padres, mayores, exámenes) y V(diccionario) + な es prohibición tajante (señales de peligro, advertencias urgentes, ánimos deportivos). Para peticiones corteses a adultos, quédate siempre con 〜てください / 〜ないでください / お〜ください.",
          },
          {
            title: "Reconociendo V(diccionario) + な prohibitivo en letreros, deportes y drama",
            items: [
              {
                en: "¡Peligro! ¡No entres más allá de esta línea!",
                literal: "¡Peligro! Esta línea-desde adentro-a entrar-NO!",
              },
              {
                en: "¡No te rindas hasta el final! ¡Seguro que puedes ganar!",
                literal: "Final-hasta rendirse-NO! ¡Seguro poder-ganar!",
                note: "¡En deportes y porras, 諦めるな！ es súper cálido y motivador!",
              },
              {
                en: "¡Está caliente, así que no toques la tetera!",
                literal: "Caliente-porque, tetera-a tocar-NO-oye!",
                note: "¡Advertencia urgente de seguridad donde la rapidez importa más que la cortesía!",
              },
            ],
          },
        ],
      },
      "command-register-map": {
        heading: "El mapa completo de registros de peticiones y mandatos en japonés",
        blocks: [
          {
            paragraphs: [
              "Aleja la vista y admira toda la escalera de cortesía que ahora dominas desde la Lección 27 hasta la Lección 63:\n• **Petición ultracortés**: `〜ていただけませんか` / `お〜ください`\n• **Petición cortés estándar**: `〜てください` / `〜ないでください`\n• **Petición informal entre amigos**: `〜てね` / `〜ないでね`\n• **Guía firme de arriba hacia abajo**: `V(raíz ます) + なさい` (exámenes, padres, mentores)\n• **Prohibición urgente y tajante**: `V(diccionario) + な！` (señales de peligro, emergencias, porras deportivas).",
              "¡Tener toda la escalera de un vistazo te garantiza entender cada letrero, instrucción de examen, escena de serie y advertencia de un amigo, eligiendo siempre el peldaño cortés exacto cuando te toque hablar!",
            ],
          },
          {
            title: "Cuidado con el giro de un solo kana: 寝るな！ vs. 寝な！",
            body: "• **`V(diccionario) + な`** = **¡NO!** (`食べるな！`, `走るな！`, `忘れるな！`)\n• **`V(raíz ます) + なさい`** (corto informal: `Vます + な`) = **¡HAZLO!** (`食べなさい` / `食べな`, `早く寝なさい` / `早く寝な`)",
          },
        ],
      },
      "practice-exam-and-walk-scene": {
        heading: "Mañana de examen de práctica y letreros de zona en construcción",
        blocks: [
          {
            paragraphs: [
              "Sigue a Leo desde su examen de práctica N4 del sábado hasta una concurrida calle de Kichijōji, viendo cómo `なさい`, `な` y `てください` aparecen cada uno en su hábitat natural exacto.",
              "Observa un matiz cultural adicional al leer ambas escenas: en los estadios deportivos japoneses, las porras y las charlas motivadoras de anime, el prohibitivo **`V(diccionario) + な！`** en realidad se siente **apasionado y alentador** —como **`負けるな！`** («¡No pierdas!»), **`諦めるな！`** («¡No te rindas!») o Mika bromeando con Leo con **`そんな暗い顔をするなよ！`** («¡Anda, no pongas esa cara tan triste!»). Agregar **`よ`** al final (`するなよ`, `忘れるなよ`) suaviza una señal tajante en una broma cálida y fraternal entre amigos cercanos.",
              "Mientras tanto, mantén **`V(raíz ます) + なさい`** estrictamente en su carril real: instrucciones impresas de examen (`選びなさい`, `答えなさい`), padres guiando a sus hijos (`早く寝なさい`) y mentores mayores afectuosos como Kenji-san (`お茶を飲んで落ち着きなさい`). Reconocer ambas formas al instante —sin dirigirlas jamás a un jefe ni a un empleado de tienda— es sello de una auténtica competencia cultural de N4. Y recuerda el diminuto espejo de un solo kana que vimos antes: **`寝るな！`** (forma de diccionario + `な`) grita «¡NO duermas!», mientras que **`寝な！`** (raíz `ます` + `な`, abreviatura de `寝なさい`) le dice con cariño a un amigo cansado «¡Vete a dormir!»: una diferencia de un solo kana que vale oro.",
            ],
          },
          {
            title: "Dentro de la reunión de práctica para el N4",
            location: "Sala comunitaria de estudio de Kichijōji · 10:05 a. m.",
            lines: [
              {
                speaker: "Profesor",
                en: "Muy bien, comenzamos el examen. Lean con atención la hoja de preguntas y elijan una respuesta correcta.",
              },
              {
                speaker: "Leo (susurrando después)",
                en: "¡Uf, terminé! La última pregunta estuvo de verdad difícil…",
              },
              {
                speaker: "Mika",
                en: "¡Buen trabajo! ¡Anda, no pongas esa cara tan triste! ¡Seguro que aprobaste!",
              },
              {
                speaker: "Leo",
                en: "¡Ajaja, gracias! Sin preocuparnos hasta que salgan los resultados, ¡vamos a comer un almuerzo delicioso!",
              },
            ],
            punchline:
              "El juguetón 暗い顔をするなよ («¡No pongas cara triste!») de Mika animó a Leo al instante.",
          },
          {
            title: "Caminando junto a la zona de obras en la calle",
            location: "Calle lateral de Kichijōji · 12:15 p. m.",
            lines: [
              {
                speaker: "Leo",
                en: "¡Ah, puedo leer ese letrero amarillo de allá! Dice «¡Peligro! ¡No entrar aquí!».",
              },
              {
                speaker: "Mika",
                en: "¡Es verdad! Está en construcción. En ese letrero blanco de allá dice cortésmente: «Por favor, bájese de la bicicleta y pase».",
              },
              {
                speaker: "Leo",
                en: "Qué genial: los lugares peligrosos usan un corto «¡No entrar!» mientras que las indicaciones normales usan «por favor haga ~».",
              },
            ],
            punchline:
              "Incluso un desvío cualquiera por obras en una acera de Tokio se convirtió en un libro de gramática en vivo clarísimo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "Haz ~ (instrucción firme de arriba hacia abajo)",
        note: "V(raíz ます) + なさい; exámenes, padres, mayores",
      },
      {
        meaning: "¡No hagas ~! (prohibición tajante / peligro)",
        note: "Contrasta con el informal V(raíz ます) + な = ¡Haz ~!",
      },
      {
        meaning: "elegir, seleccionar",
        note: "答えを選びなさい = Elige la respuesta",
      },
      {
        meaning: "texto, pasaje, oraciones",
        note: "次の文章を読んで = Lee el siguiente texto",
      },
      {
        meaning: "peligro, peligroso",
        note: "Impreso en rojo/amarillo en señales de advertencia por todas partes",
      },
      {
        meaning: "en construcción",
        note: "工事 (obra) + 中 (en curso)",
      },
      {
        meaning: "hoja de preguntas del examen",
        note: "用紙 (ようし) = formulario / hoja de papel",
      },
      {
        meaning: "resultado, desenlace",
        note: "テストの結果 = resultados del examen",
      },
      {
        meaning: "tetera, hervidor",
        note: "熱いから触るなよ = ¡Está caliente, así que no la toques!",
      },
      {
        meaning: "pasar por, atravesar",
        note: "自転車から降りて通ってください",
      },
    ],
    miniChecks: {
      "l63-check-nasai-form": {
        prompt: "¿Cómo dice una instrucción de examen «Escribe (書く) tu nombre aquí» usando なさい?",
        choices: [
          "ここに名前を書くなさい。",
          "ここに名前を書いてなさい。",
          "ここに名前を書きなさい。",
          "ここに名前を書かなさい。",
        ],
        explanation: "なさい siempre se une a la raíz ます (書き + なさい → 書きなさい).",
      },
      "l63-check-prohibitive-na": {
        prompt: "¿Qué significa la señal de advertencia ここに車を止めるな！?",
        choices: [
          "Por favor, estaciona tu auto aquí.",
          "¡No estaciones tu auto aquí!",
          "Puedes estacionar tu auto aquí.",
          "Me pregunto si se puede estacionar aquí.",
        ],
        explanation:
          "La forma de diccionario llana (止める) + な crea una prohibición tajante: «¡No estaciones aquí!».",
      },
      "l63-check-contrast-flip": {
        prompt: "Compara 寝るな！ y 寝な！: ¿cuál es la diferencia?",
        choices: [
          "Ambas significan «¡Vete a dormir!».",
          "寝るな！ significa «¡NO duermas!» (diccionario + な), mientras que 寝な！ significa «¡Vete a dormir!» (abreviatura de 寝なさい).",
          "Ambas significan «¡No duermas!».",
          "寝るな！ es más cortés que 寝な！",
        ],
        explanation:
          "Forma de diccionario + な = ¡NO! (寝るな!); raíz ます + な = ¡HAZLO! informal (寝な!, abreviatura de 寝なさい).",
      },
      "l63-check-register": {
        prompt: "¿Qué situación es APROPIADA para usar 〜なさい?",
        choices: [
          "Pedirle al gerente de tu departamento que revise un archivo",
          "Pedir un café helado al empleado de una cafetería",
          "Un cuadernillo de examen que indica a los estudiantes leer un texto",
          "Pedirle indicaciones a un desconocido para llegar a la estación",
        ],
        explanation:
          "なさい es guía de arriba hacia abajo (exámenes, maestros, padres, mayores); nunca lo uses con jefes, empleados ni desconocidos.",
      },
    },
    takeaway:
      "Reconoce ambas formas de mandato directo a primera vista: V(raíz ます) + なさい para guía firme de arriba hacia abajo (exámenes, padres, mayores afectuosos) y V(diccionario) + な para prohibiciones tajantes (señales de peligro, advertencias urgentes de seguridad y porras deportivas llenas de energía), manteniendo 〜てください y 〜ていただけませんか para tus propias peticiones corteses a adultos, compañeros, empleados y jefes, de modo que leas cada letrero sin esfuerzo mientras aciertas siempre el tono respetuoso adecuado en cualquier situación en Tokio.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practicar raíces ます vs. formas de diccionario",
        reason: "Mantener nítidas la raíz ます (寝な) y la forma de diccionario (寝るな) evita inversiones graciosas.",
      },
      {
        name: "言葉 · Kotoba",
        action: "Repasar vocabulario de letreros y exámenes",
        reason: "Revisa las lecturas de 危険, 工事中, 文章 y 選ぶ.",
      },
    ],
  },

  "possibility-certainty-hazu": {
    status: "draft",
    hook: {
      setting:
        "4:20 p. m. · El escritorio de Leo en la oficina, actualizando nerviosamente su bandeja de entrada tras enviar su primer borrador de presentación en japonés al jefe Takahashi",
      text: "Han pasado diez minutos sin respuesta del jefe Takahashi, ¡y el cerebro de Leo está recorriendo todo el **medidor de certeza** japonés! Con 40 % de confianza: «Tal vez todavía no lo ha visto» (**`まだ見ていないかもしれない`**). Con 80 % de confianza: «Seguro está ocupado en una reunión» (**`きっと会議中だ`**). Con 90 % de certeza lógica: «*Debería* haber recibido el correo — ¡revisé la dirección dos veces!» (**`届いているはずだ`**). Y con 0 % de imposibilidad lógica: «¡*De ninguna manera* se lo envié a la persona equivocada!» (**`間違えたはずがない`**). Domina hoy **`かもしれない`**, **`きっと`**, **`はずだ`** y **`はずがない`**, y podrás expresar con claridad cada matiz de duda, lógica y seguridad.",
    },
    sections: {
      "maybe-kamoshirenai": {
        heading: "«Tal vez / puede que» cauteloso: 〜かもしれない (hablado 〜かも)",
        blocks: [
          {
            paragraphs: [
              "Siempre que algo sea **posible (~30–50 % de probabilidad)** —tal vez llueva, tal vez Leo olvidó su cartera, tal vez el jefe está en una reunión—, une **`かもしれません`** (llano: **`かもしれない`**; informal ágil: **`かも！`**) directamente a **formas llanas**.",
              "Observa la regla exacta de conexión —recuerda nuestra **regla de `か`** de `かどうか` y `かな` (**¡los sustantivos y adjetivos な ELIMINAN `だ`!**):\n• **Verbo**: `雨が降るかもしれません` («Puede que llueva»), `もう帰ったかもしれません` («Tal vez ya se fue a casa»)\n• **Adjetivo い**: `この靴は少し高いかもしれません` («Estos zapatos tal vez sean un poco caros»)\n• **Adjetivo な**: `明日は暇かもしれません` («Mañana tal vez esté libre» — ¡sin `だ`!)\n• **Sustantivo**: `今日は休みかもしれません` («Tal vez hoy esté cerrado» — ¡sin `だ`!).",
              "Nota también lo cortés y humilde que suena **`〜かもしれません`** al suavizar una opinión o una advertencia amable. Decir **`ちょっと難しいかもしれません`** («Tal vez sea un poco difícil») suena mucho más cálido y con más tacto en una oficina japonesa que declarar tajantemente `無理です！` («¡Imposible!»).",
            ],
          },
          {
            title: "Expresar posibilidad con 〜かもしれません / 〜かも",
            items: [
              {
                en: "Puede que llueva por la tarde, así que llevemos paraguas.",
                literal: "Tarde lluvia caer-puede-porque, paraguas llevar-vamos.",
              },
              {
                en: "¡Ah, tal vez dejé mi teléfono en el tren!",
                literal: "¡Ah, tren-en teléfono olvidé-puede!",
              },
              {
                en: "Esa tienda es popular, así que puede que hoy esté llena.",
                literal: "Esa tienda popular-porque, hoy llena-puede-eh.",
                note: "¡El informal かも (abreviatura de かもしれない) está por todas partes en el habla diaria de Tokio!",
              },
            ],
          },
        ],
      },
      "logical-expectation-hazu-da": {
        heading: "Certeza lógica («debería ser / tiene que ser»): 〜はずだ",
        blocks: [
          {
            paragraphs: [
              "¡Ahora sube el medidor de certeza al **90 % basado en lógica sólida o hechos**! **`〜はずです`** (llano: **`〜はずだ`**) significa **«Debería ser ~ / Se supone que ~ / Lógicamente estoy seguro de que ~»**, porque tienes una razón clara (un horario, un recibo, un dato que conoces).",
              "Como **`はず` (筈)** es un sustantivo, las palabras se conectan justo antes de él como un modificador de sustantivo normal:\n• **Verbo**: forma llana + **`はずです`** (`もうすぐ着くはずです` — «Debería llegar en cualquier momento»; `昨日送ったはずです` — «Debería haberlo enviado ayer»)\n• **Adjetivo い**: conserva `い` (`この店はおいしいはずです` — «¡Esta tienda debería estar deliciosa!»)\n• **Adjetivo な**: lleva **`な`** (`彼は日本が好きなはずです` — «¡A él debería gustarle Japón!»)\n• **Sustantivo**: lleva **`の`** (`明日は休みのはずです` — «¡Se supone que mañana es día festivo!»).",
              "Y mira un giro en pasado súper expresivo: **`〜はずだったのに`** («¡Se *suponía* que iba a ser ~, y sin embargo…!») captura la sorpresa clásica cuando la realidad rompe el plan: **`三時に着くはずだったのに、まだ来ない！`** («¡Se suponía que iba a llegar a las 3:00, y todavía no viene!»). *(Consejo rápido: combina **`きっと`** «seguro» con `〜はずだ` o `〜でしょう` cuando animes a alguien: **`きっと大丈夫なはずだよ！`** «¡Seguro que va a estar todo bien!».)*",
            ],
          },
          {
            title: "Usa なはず (adjetivo な) y のはず (sustantivo) antes de はずだ — ¡y elimina だ antes de かもしれない!",
            wrong: {
              literal: "Falta の antes del sustantivo はず, y sobra だ antes de かもしれない.",
            },
            right: {
              en: "Se supone que mañana es día festivo. Tal vez mañana sea día festivo.",
            },
            explanation:
              "はず es un sustantivo (así que los sustantivos llevan のはず y los adjetivos な llevan なはず). かもしれない elimina だ limpiamente (休みかもしれない, 静かかもしれない).",
          },
        ],
      },
      "impossibility-hazu-ga-nai": {
        heading: "Imposibilidad lógica («¡De ninguna manera!»): 〜はずがない",
        blocks: [
          {
            paragraphs: [
              "Ahora baja el medidor a **0 % de imposibilidad lógica**: **`〜はずがありません`** (llano: **`〜はずがない`**) = **«¡De ninguna manera ~ / Es imposible que ~!»**",
              "• **`鍵はさっきポケットに入れたから、ないはずがありません！`** («¡Metí las llaves en mi bolsillo hace un segundo, así que es imposible que no estén!»)\n• **`健司さんがそんなことを言うはずがないよ`** («¡De ninguna manera Kenji-san diría algo así!»)\n• **`毎日あんなに勉強したんだから、不合格のはずがない！`** («¡Estudiaste tantísimo todos los días, así que es imposible que hayas reprobado!»)",
              "Nota el contraste tan nítido entre **`〜ないはずだ`** («No debería ~» — esperar un resultado negativo, por ejemplo `今日は雨が降らないはずだ` «Hoy no debería llover») frente a **`〜はずがない`** («¡DE NINGUNA MANERA ~!» — fuerte negación lógica). ¡Ambos siguen exactamente las mismas reglas de conexión `の / な` antes de `はず`!",
            ],
          },
          {
            title: "Lógica e imposibilidad con 〜はずだ y 〜はずがない",
            items: [
              {
                en: "Envié el correo hace un momento, así que ya debería haber llegado.",
                literal: "Hace-un-momento correo envié-porque, ya llegado-debería-estar.",
              },
              {
                en: "¡Es imposible que Leo se equivoque en un kanji tan fácil!",
                literal: "¡Tan fácil kanji, Leo equivocarse-manera-no-existe!",
              },
              {
                en: "Se suponía que terminaba a las 5:00, ¡y todavía queda trabajo!",
                literal: "5-en-punto terminar-se-suponía-aunque, todavía trabajo queda.",
              },
            ],
          },
          {
            title: "El medidor japonés de certeza (0 % → 95 %)",
            body: "• **0 % (¡De ninguna manera!)**: `〜はずがない / はずがありません`\n• **30–50 % (Tal vez)**: `〜かもしれない / かも` (elimina `だ`)\n• **80 % (¡Seguro!)**: `きっと〜でしょう / 〜よ`\n• **90 % (Lógicamente debería ser)**: `〜はずだ / はずです` (`なはず` para adjetivo な, `のはず` para sustantivos)",
          },
        ],
      },
      "waiting-for-buchos-email": {
        heading: "Esperando los comentarios del jefe Takahashi sobre las diapositivas",
        blocks: [
          {
            paragraphs: [
              "Siéntate junto al escritorio de Leo mientras actualiza su bandeja de entrada cada doce segundos, viendo cómo `かもしれない`, `きっと`, `はずだ` y `はずがない` convierten los nervios de oficina en un gran triunfo.",
              "Antes de asomarte a la bandeja de entrada de Leo, capta un contraste súper útil entre **`〜はずです`** y **`〜でしょう`** de la Lección 38. Ambos expresan fuerte confianza, pero provienen de **dos fuentes distintas**. **`〜でしょう`** («probablemente») es una predicción general o una suposición personal (`明日は晴れるでしょう` — «Probablemente mañana esté soleado»). **`〜はずです`** («debería ser / se supone que») SIEMPRE se apoya en **lógica concreta, horarios o evidencia que ya conoces** (`さっきメールを送ったので、もう届いているはずです` — «Envié el correo hace un minuto, así que lógicamente ya debería haber llegado»).",
              "Nota también cómo **`もしかして`** («por casualidad / ¿será que…?» ) hace equipo natural con **`〜かもしれません`** (`もしかして、何かミスがあったかもしれません` — «¿Será que tal vez hubo algún error?»), mientras que **`きっと`** («¡seguro / apuesto a que!») refuerza la confianza con calidez al animar a un amigo (`きっとすぐいい返事が来ますよ！`). Dominar los cuatro peldaños del medidor de certeza te permite sonar reflexivo, lógico y genuinamente natural tanto en el trabajo como entre amigos. Un último consejo: siempre que la realidad decepcione una expectativa lógica sólida —como un paquete que debía llegar ayer o una reunión que debía terminar a las 5:00—, combina **`はずだった`** con el **`のに`** de la Lección 52 (`五時に終わるはずだったのに！`) para lograr una fluidez idiomática instantánea de N4.",
            ],
          },
          {
            title: "Comparando かもしれない, きっと y はずだ en situaciones cotidianas",
            items: [
              {
                en: "Por casualidad, puede que la tienda esté cerrada hoy.",
                literal: "Por-casualidad, hoy tienda descanso-puede-ser.",
              },
              {
                en: "Como practicaste tantísimo todos los días, ¡seguro que eres muy bueno!",
                literal: "Todos-los-días tanto practicaste-porque, seguro hábil-debería-ser.",
                note: "El adjetivo な 上手 lleva な antes de はず → 上手なはずです.",
              },
            ],
          },
          {
            title: "Actualizando la bandeja de entrada a las 4:25 p. m.",
            location: "Oficina de Leo · Fila de escritorios del 4.º piso",
            lines: [
              {
                speaker: "Leo",
                en: "Sato-san, hace un rato le envié las diapositivas de la presentación al jefe, pero todavía no hay respuesta. Tal vez hubo algún error grande…",
              },
              {
                speaker: "Sato-san",
                en: "¡No pasa nada! ¡Lo revisamos dos veces entre los dos, así que es imposible que haya un error grande! Tal vez el jefe esté en una reunión ahora mismo.",
              },
              {
                speaker: "Leo",
                en: "¡Ahora que lo pienso, se suponía que tenía una reunión desde las 4:00! Qué alivio, ya me siento un poco más tranquilo.",
              },
              {
                speaker: "Sato-san",
                en: "Mira, la reunión debería terminar a las 5:00, ¡así que seguro enseguida llega una excelente respuesta!",
              },
            ],
            punchline:
              "A las 5:03 p. m., sonó la bandeja de entrada de Leo con la respuesta del jefe: «とてもわかりやすい！完璧です！» («¡Súper claro! ¡Impecable!»).",
          },
          {
            title: "Celebrando en Kissaten Kohaku",
            location: "Kissaten Kohaku · 6:10 p. m.",
            lines: [
              {
                speaker: "Mika",
                en: "¡Guau, el jefe te felicitó! ¡Felicidades! ¡Sabía que seguro saldría bien!",
              },
              {
                speaker: "Leo",
                en: "¡Gracias! Al principio estaba nervioso y pensé que tal vez metería la pata, así que me alegro de haberme preparado bien.",
              },
              {
                speaker: "Mika",
                en: "¡Genial, la presentación real de la próxima semana también saldrá increíble sin duda! ¡Es imposible que te olvides de prepararte!",
              },
            ],
            punchline:
              "De un 40 % de nervioso かも a una celebración al 100 % de confianza: Leo ahora tiene todo el medidor japonés de certeza al alcance de la mano.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "puede que ~, tal vez ~",
        note: "Se une a formas llanas; sustantivos y adjetivos な eliminan だ",
      },
      {
        meaning: "debería ser ~, se supone que ~ (lógico)",
        note: "Adjetivo な lleva なはず; sustantivo lleva のはず",
      },
      {
        meaning: "de ninguna manera ~, es imposible que ~",
        note: "Fuerte negación lógica",
      },
      {
        meaning: "por casualidad, ¿será que…?",
        note: "Se combina naturalmente con 〜かもしれない",
      },
      {
        meaning: "presentación, anuncio",
        note: "発表の資料 = diapositivas/materiales de la presentación",
      },
      {
        meaning: "respuesta, contestación",
        note: "返事が来る = llega una respuesta",
      },
      {
        meaning: "en medio de una reunión",
        note: "Sustantivo + 中 (ちゅう) = en medio de ~",
      },
      {
        meaning: "ponerse nervioso, tensarse",
        note: "発表の前は緊張します",
      },
      {
        meaning: "fallar, cometer un error",
        note: "Opuesto: 成功する (せいこうする, tener éxito)",
      },
      {
        meaning: "el momento real, presentación/examen real",
        note: "Contrasta con 練習 (práctica)",
      },
    ],
    miniChecks: {
      "l64-check-kamo-noun": {
        prompt: "¿Cómo se dice «Puede que esa persona sea profesor (先生)»?",
        choices: [
          "あの人は先生だかもしれません。",
          "あの人は先生かもしれません。",
          "あの人は先生のかもしれません。",
          "あの人は先生なかもしれません。",
        ],
        explanation:
          "Antes de かもしれない, los sustantivos y adjetivos な ELIMINAN だ: 先生かもしれません.",
      },
      "l64-check-hazu-noun": {
        prompt: "¿Cómo se dice «Se supone que la estación está cerca (近く)» usando はずです?",
        choices: [
          "駅は近くはずだ。",
          "駅は近くのはずです。",
          "駅は近くだはずです。",
          "駅は近くなはずです。",
        ],
        explanation:
          "近く es un sustantivo, así que se conecta con el sustantivo はず mediante の: 近くのはずです.",
      },
      "l64-check-hazuganai": {
        prompt:
          "Tu amigo dice «Tal vez Mika olvidó tu cumpleaños». Tú sabes que Mika nunca olvida los cumpleaños. ¿Qué respuesta encaja?",
        choices: [
          "ミカが忘れるはずです！",
          "ミカが忘れるはずがありません！",
          "ミカが忘れるかもしれません！",
          "ミカが忘れないはずがありません！",
        ],
        explanation:
          "La imposibilidad lógica fuerte («¡Es imposible que Mika se olvide!») usa 〜はずがありません.",
      },
      "l64-check-hazudattanoni": {
        prompt: "¿Qué significa パッケージは昨日届くはずだったのに、まだ来ません?",
        choices: [
          "Puede que el paquete llegue ayer.",
          "Se suponía que el paquete iba a llegar ayer, ¡y todavía no viene!",
          "Es imposible que el paquete llegue.",
          "Por favor, envía el paquete ayer.",
        ],
        explanation:
          "はずだったのに expresa una expectativa lógica en el pasado que no se cumplió («se suponía que…, y sin embargo…»).",
      },
    },
    takeaway:
      "Ajusta tu nivel exacto de confianza con cuatro marcadores nítidos del N4: 〜かもしれない (informal 〜かも, eliminando だ) para 30–50 % de posibilidad, きっと para confianza cálida, 〜はずだ (なはず / のはず) para 90 % de expectativa lógica y 〜はずがない para 0 % de imposibilidad lógica, y combina はずだったのに cada vez que la realidad rompa un horario lógico, convirtiendo conjeturas cotidianas, avisos de oficina y palabras de ánimo en japonés N4 natural y seguro cada día en el trabajo, en cafeterías y con amigos por todo Tokio.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Inspeccionar かもしれない y はずだ en contexto",
        reason: "Observa cómo los marcadores de certeza se unen limpiamente a sustantivos, adjetivos y verbos.",
      },
      {
        name: "語彙 · Goi",
        action: "Practicar vocabulario N4 de oficina y emociones",
        reason: "Repasa 発表, 返事, 緊張, 失敗 y 本番.",
      },
    ],
  },
};

export const WRAP_UPS_62_64 = {
  "purpose-and-necessity":
    "Forma de diccionario + のに puede expresar el propósito para el cual algo se usa o se necesita. [Sustantivo] が必要 y forma de diccionario + 必要がある expresan necesidad; 必要はない expresa falta de necesidad. 〜なければいけない y 〜なければならない expresan obligación.",
  "commands-nasai-and-na":
    "Agrega なさい a la raíz ます de un verbo para dar una instrucción firme, y な a la forma de diccionario para una prohibición tajante. Ambos dependen mucho del contexto social; 〜てください y 〜ないでください son más adecuados para peticiones corteses comunes.",
  "possibility-certainty-hazu":
    "〜かもしれない expresa posibilidad, mientras que きっと transmite confianza. 〜はずだ expresa una expectativa basada en una razón; 〜はずがない expresa la convicción del hablante de que algo es imposible. Los sustantivos llevan の antes de はず y los adjetivos な llevan な.",
};

export const MEDIA_62_64 = {
  "purpose-and-necessity.hero": {
    alt: "Leo presenta su identificación a una bibliotecaria en el luminoso mostrador de la biblioteca de Musashino junto a libros y un cuaderno de presupuesto de viaje",
    caption:
      "Se necesita una tarjeta de biblioteca para sacar libros (のに), junto con necesidad práctica (必要) y obligaciones (なければ).",
  },
  "purpose-and-necessity.section.purpose-usefulness-noni": {
    alt: "Una tarjeta de biblioteca reposa junto a pilas de libros",
    caption: "La segunda cara de のに: propósito y utilidad (V辞書形 + のに)",
  },
  "purpose-and-necessity.section.necessity-hitsuyou": {
    alt: "Identificación y documentos sobre el mostrador de una biblioteca",
    caption: "Decir qué necesitas: [Sustantivo] が必要 y V(diccionario) + 必要がある",
  },
  "purpose-and-necessity.section.formal-obligation-nakereba": {
    alt: "Un joven estudia documentos en una mesa de biblioteca",
    caption: "Obligación formal y estándar: 〜なければいけない / 〜なければならない",
  },
  "purpose-and-necessity.section.library-card-application-scene": {
    alt: "Un visitante conversa con una bibliotecaria",
    caption: "Solicitando la primera tarjeta de biblioteca japonesa de Leo",
  },

  "commands-nasai-and-na.hero": {
    alt: "Leo resuelve un examen de práctica en una reunión de estudio con una advertencia amarilla de construcción visible afuera",
    caption: "Las instrucciones de examen usan el firme なさい; una advertencia de obra usa el tajante な.",
  },
  "commands-nasai-and-na.section.firm-guidance-nasai": {
    alt: "Un mentor guía a un estudiante en un escritorio",
    caption: "Instrucción firme y atenta: V(raíz ます) + なさい",
  },
  "commands-nasai-and-na.section.prohibitive-na": {
    alt: "Un trabajador de construcción advierte a peatones cerca de una barrera",
    caption: "«¡NO!» tajante y señales urgentes de peligro: V(diccionario) + な",
  },
  "commands-nasai-and-na.section.command-register-map": {
    alt: "Un estudiante conversa con dos personas en un aula",
    caption: "El mapa completo de registros de peticiones y mandatos en japonés",
  },
  "commands-nasai-and-na.section.practice-exam-and-walk-scene": {
    alt: "Leo camina junto a una obra en construcción cercada",
    caption: "Mañana de examen de práctica y letreros de zona en construcción",
  },

  "possibility-certainty-hazu.hero": {
    alt: "Leo revisa ansioso la bandeja de entrada de su laptop mientras un compañero lo tranquiliza y su jefe está en reunión al fondo",
    caption: "Desde «tal vez» (かもしれない) pasando por expectativa lógica (はず) hasta predicción segura (きっと).",
  },
  "possibility-certainty-hazu.section.maybe-kamoshirenai": {
    alt: "Un joven observa oscuras nubes de lluvia",
    caption: "«Tal vez / puede que» cauteloso: 〜かもしれない (hablado 〜かも)",
  },
  "possibility-certainty-hazu.section.logical-expectation-hazu-da": {
    alt: "Compañeros de oficina miran un informe terminado",
    caption: "Certeza lógica («debería ser / tiene que ser»): 〜はずだ",
  },
  "possibility-certainty-hazu.section.impossibility-hazu-ga-nai": {
    alt: "Un hombre sorprendido mira un escritorio de oficina vacío",
    caption: "Imposibilidad lógica («¡De ninguna manera!»): 〜はずがない",
  },
  "possibility-certainty-hazu.section.waiting-for-buchos-email": {
    alt: "Un empleado espera a que un jefe revise una presentación",
    caption: "Esperando los comentarios del jefe Takahashi sobre las diapositivas",
  },
};

export const META_62_64 = {
  "purpose-and-necessity": {
    levelBadge: "JLPT N4",
    title: "Propósito, necesidad y obligación formal (のに・必要がある・なければ)",
    subtitle: "Indicar utilidad/propósito con のに, necesidad con が必要 / 必要がある y el formal なければならない",
    summary:
      "Solicitar una tarjeta de biblioteca japonesa y presupuestar un viaje de fin de semana muestra cómo のに significa «para / con el fin de» cuando se combina con utilidad, junto con が必要, 必要がある y el formal なければならない.",
    focusPoints: [
      "Propósito / utilidad: V(diccionario) + のに (使う・便利だ・時間がかかる)",
      "Necesidad: 〜が必要 y 〜必要がある",
      "Obligación formal: 〜なければいけない / 〜なければならない",
    ],
  },
  "commands-nasai-and-na": {
    levelBadge: "JLPT N4",
    title: "Mandatos: cortesía firme y «no» tajantes (なさい・な)",
    subtitle: "Usar なさい para guía firme (maestros, padres, exámenes) y な prohibitivo para advertencias urgentes",
    summary:
      "Ver instrucciones de examen (答えなさい) y un letrero de obra (入るな!) le enseña a Leo cuándo el japonés omite てください para dar mandatos directos, y cómo evitar regañar por accidente a un desconocido.",
    focusPoints: [
      "Instrucción firme: V(raíz ます) + なさい",
      "Prohibición tajante / advertencia: V(diccionario) + な",
      "Control de registro: comparar なさい / な con てください / ないでください",
    ],
  },
  "possibility-certainty-hazu": {
    levelBadge: "JLPT N4",
    title: "Posibilidad, certeza y expectativas (かもしれない・きっと・はず)",
    subtitle: "Medir la confianza desde «tal vez» (かもしれない) hasta «seguro» (きっと) y el lógico «debería ser» (はずだ / はずがない)",
    summary:
      "Adivinar si al jefe Takahashi le gustaron las diapositivas de borrador de Leo recorre todo el medidor japonés de certeza, desde el cauteloso かもしれない hasta el lógico はずだ y el seguro はずがない.",
    focusPoints: [
      "Posibilidad y fuerte confianza: 〜かもしれない y きっと",
      "Expectativa lógica: 〜はずだ («debería ser…»)",
      "Imposibilidad lógica: 〜はずがない («de ninguna manera…»)",
    ],
  },
};
