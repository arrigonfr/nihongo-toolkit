// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 22: cat-on-the-counter-iru-aru
 * - Lesson 23: lists-choices-and-limits
 * - Lesson 24: counters-without-tears
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_22_24 = {
  "cat-on-the-counter-iru-aru": {
    status: "draft",
    hook: {
      setting:
        "4:08 p. m. · Kissaten Kohaku, donde las llaves del departamento de Leo desaparecieron en otra dimensión",
      text: "Leo revisa su mochila, revisa los bolsillos de su abrigo y luego cae de rodillas junto a su taburete de la cafetería buscando debajo de la mesa. «¿Están aquí mis llaves? No, espera… hay un gato sobre el mostrador, un periódico debajo de la silla y un paraguas misterioso detrás de la puerta, ¡pero *ni rastro de las llaves*!». En español, «hay» sirve sin parpadear para gatos, llaves, cafeterías y conciertos. El japonés traza una línea clara y afectuosa a través de todo el universo: **los seres vivos que se mueven por sí mismos** llevan **`います`**, mientras que **los objetos, plantas, lugares y eventos** llevan **`あります`**. Si los mezclas, terminarás convirtiendo por accidente a Mochi en una estatua decorativa de cerámica.",
    },
    sections: {
      "iru-vs-aru": {
        heading: "Seres vivos (います) vs. cosas no vivas y eventos (あります)",
        blocks: [
          {
            paragraphs: [
              "Dos de los verbos más frecuentes de todo el japonés son **`いる` (います)** y **`ある` (あります)**. Ambos significan «existir / estar ubicado / haber», pero dividen el mundo limpiamente en dos mitades:",
              "• **`います` (verbo Ichidan `いる`)** es para **seres animados**: personas, gatos, perros, pájaros, peces, insectos e incluso fantasmas o personajes de caricatura que se mueven por voluntad propia (`猫がいます` — Hay un gato; `健司さんがいます` — Kenji-san está aquí).\n• **`あります` (verbo Godan `ある`)** es para **cosas inanimadas**: llaves, libros, edificios, parques, árboles o flores (¡las plantas no caminan!) y **eventos** abstractos como fiestas, clases o reuniones (`鍵があります` — Hay llaves; `明日テストがあります` — Mañana hay un examen).",
              "Un caso curioso para comprobar: ¿qué pasa con un lindo robot repartidor autónomo o un pez dorado de mascota? ¡Los peces dorados definitivamente llevan `います`! Un auto estacionado o un robot de juguete roto lleva `あります`, aunque los niños usan felices `います` para su robot favorito si lo imaginan vivo. Y recuerda la pequeña nota irregular de `ある`: su forma negativa llana es **`ない`** (¡no *aranai*!), mientras que su forma negativa cortés es completamente regular: **`ありません`**.",
              "Fíjate también en que **tanto `います` como `あります` marcan lo que existe con `が`** (`猫がいます`, `鍵があります`) y marcan el **lugar donde existe con `に`** (`テーブルの上に鍵があります`). Nunca uses `で` para la existencia estática: `で` es para acciones activas como comer o estudiar, mientras que `に` fija exactamente dónde *está* algo.",
            ],
          },
          {
            title: "Existencia en acción: がいます vs. があります",
            items: [
              {
                en: "Hay un gato encima del mostrador.",
                literal: "Mostrador-de encima-en gato (sujeto) existe.",
                note: "Gato = ser vivo → がいます.",
              },
              {
                en: "Mis llaves no están dentro del bolso.",
                literal: "Bolso-de interior-en llave (sujeto) no-existe.",
                note: "Llaves = objeto inanimado → がありません.",
              },
              {
                en: "Hay una librería grande cerca de la estación.",
                literal: "Estación-de cercanía-en grande librería existe.",
              },
              {
                en: "Hay una fiesta de bienvenida este viernes.",
                literal: "Esta-semana-de viernes-en fiesta-de-bienvenida existe.",
                note: "¡Los eventos, clases y reuniones también usan があります!",
              },
            ],
          },
        ],
      },
      "two-word-orders": {
        heading: "Dos órdenes de palabras: «Aquí hay un gato» vs. «¿Dónde está Mochi?»",
        blocks: [
          {
            paragraphs: [
              "Según lo que ya sepas, el japonés te permite voltear la oración con limpieza en dos marcos naturales:",
              "1. **Presentar algo nuevo (`[Lugar] に [Cosa] がいます / あります`)**: Estás describiendo una escena o anunciando qué hay en un lugar. `公園に犬がいます` («Hay un perro en el parque»), `冷蔵庫に牛乳があります` («Hay leche en el refrigerador»).\n2. **Ubicar un tema conocido (`[Cosa] は [Lugar] にいます / あります`)**: Ya tienes en mente una persona o cosa específica y quieres decir *dónde* está. `もちは窓のそばにいます` («Mochi está junto a la ventana»), `私の鍵はテーブルの下にあります` («Mis llaves están debajo de la mesa»).",
              "Mira con qué precisión `は` y `が` cumplen exactamente su función de la Lección 13. Cuando preguntas «¿Dónde está el baño?», el baño es tu tema conocido, así que dices **`お手洗いはどこにありますか`** (o simplemente `お手洗いはどこですか`). Cuando preguntas «¿Qué hay dentro de esa caja?», el contenido es desconocido, así que dices **`その箱の中に何がありますか`** (con el foco de `が`).",
              "Presta atención también al tiempo verbal de `います` y `あります` al contar historias de tu día: la existencia en pasado es simplemente **`いました`** («estaba / había» para seres vivos) y **`ありました`** («estaba / había» para objetos y eventos), mientras que el pasado negativo es **`いませんでした`** y **`ありませんでした`**. Decir `昨日、公園に可愛い犬がいました` («Ayer había un perro lindo en el parque») o `冷蔵庫に卵がありませんでした` («No había huevos en el refrigerador») te permite narrar hallazgos cotidianos sin esfuerzo.",
            ],
          },
          {
            title: "No uses で para la existencia estática (¡y no llames あります a Mochi!)",
            wrong: {
              literal: "Partícula de lugar de acción で + verbo inanimado あります para un gato vivo.",
            },
            right: {
              en: "Hay un gato sobre el mostrador.",
            },
            explanation:
              "Los verbos de existencia います y あります siempre se combinan con la partícula de ubicación に (nunca で), y los seres vivos como gatos y personas siempre llevan います.",
          },
        ],
      },
      "spatial-position-nouns": {
        heading: "Ubicar puntos exactos: 上・下・前・後ろ・中・外・隣・近く・間",
        blocks: [
          {
            paragraphs: [
              "En español, «sobre», «debajo», «detrás» y «dentro» van *antes* del sustantivo («sobre la mesa»). En japonés, las posiciones espaciales son en realidad **sustantivos**, así que se conectan al punto de referencia con **`の`**: **`[Punto de referencia] の [Posición] に`** (literalmente «en la parte superior de la mesa»).",
              "Aquí tienes tu mapa espacial completo de N5; cada una sigue exactamente la misma fórmula `[Sustantivo] の [Posición]`:\n• **上 (`うえ`)** — encima de, arriba de (`テーブルの上`)\n• **下 (`した`)** — debajo de, abajo de (`いすの下`)\n• **前 (`まえ`)** — delante de, frente a (`駅の前`)\n• **後ろ (`うしろ`)** — detrás de (`ドアの後ろ`)\n• **中 (`なか`)** — dentro de (`かばんの中`)\n• **外 (`そと`)** — fuera de (`店の外`)\n• **右 (`みぎ`) / 左 (`ひだり`)** — a la derecha / izquierda de (`銀行の右`)\n• **隣 (`となり`)** — justo al lado de (`郵便局の隣`)\n• **近く (`ちかく`)** — cerca de (`公園の近く`)\n• **間 (`あいだ`)** — entre (`A と B の間` — ¡fíjate en el `と`!)",
              "Consejo extra para el día a día: **`があります / がいます` también expresa «tener»**. En japonés, en lugar de un verbo aparte de «tener» para familia, mascotas, tiempo o dinero, simplemente dices `[Persona] は [Cosa] があります / がいます`: `私は姉が一人います` («Tengo una hermana mayor»), `今日は時間があります` («Hoy tengo tiempo»).",
            ],
          },
          {
            title: "隣 (となり) vs. 横 (よこ) vs. そば",
            body: "**隣 (`となり`)** significa justo al lado dentro de la misma categoría (la casa de al lado, la persona en el asiento contiguo). **横 (`よこ`)** significa justo al costado de algo (una taza junto a una computadora portátil), y **そば** significa muy cerca (junto a la ventana). En N5, `隣` y `近く` te llevarán casi a todas partes.",
          },
          {
            title: "Operación: encontrar las llaves del departamento de Leo",
            location: "Kissaten Kohaku · Debajo de cada silla y cojín",
            lines: [
              {
                en: "¡Qué desastre! ¡No están las llaves de mi departamento! Y eso que hace un momento estaban sobre la mesa.",
              },
              {
                en: "Cálmate. ¿Ya revisaste debajo de la silla o dentro de tu bolso?",
              },
              {
                en: "Debajo de la silla solo había un periódico. Dentro de mi bolso tampoco están.",
              },
              {
                en: "¿Eh? Espera un segundo. A la izquierda del mostrador, detrás de Mochi, hay algo que brilla.",
              },
            ],
            punchline:
              "Mochi llevaba todo ese tiempo sentado tranquilamente justo encima del llavero de Leo, como un dragón custodiando un tesoro de plata.",
          },
        ],
      },
      "giving-directions-landmark": {
        heading: "Describir puntos de referencia del barrio sin esfuerzo",
        blocks: [
          {
            paragraphs: [
              "En cuanto combinas `があります / がいます` con `[Punto de referencia] の [Posición] に`, puedes dar indicaciones clarísimas del barrio en segundos, ya sea para quedar con un amigo frente a la estación Kichijōji o para explicar dónde se esconde tu panadería favorita entre el banco y la florería.",
              "Un consejo más antes de escuchar a Leo guiar a su compañero de trabajo: fíjate en cómo **`あります` e `います` también resuelven preguntas corteses sobre qué hay en una tienda o si un amigo está en casa**. Entrar a una farmacia y preguntar `傘はありますか` («¿Tienen paraguas?»), o llamar a una cafetería para preguntar `健司さんはいますか` («¿Está Kenji-san?»), usa exactamente los mismos dos verbos. Nota que en esas oraciones `は` marca aquello por lo que estás preguntando (`傘は`, `健司さんは`), mientras que `が` ilumina algo nuevo que acabas de notar (`猫がいます！`). Y siempre que respondas de forma negativa —«No, no hay» o «No está aquí»—, basta con contestar `いいえ、ありません` o `いいえ、いません`. Dos verbos pequeños, infinitas conversaciones diarias.",
            ],
          },
          {
            title: "Consultar disponibilidad y familia con あります / います",
            items: [
              {
                en: "Disculpe, ¿tienen talla grande?",
                literal: "Disculpe, grande talla en-cuanto-a existe-?",
                note: "En tiendas, [Artículo] はありますか es el «¿Tienen X?» universal.",
              },
              {
                en: "Tengo una hermana menor.",
                literal: "Yo en-cuanto-a, hermana-menor (sujeto) una-persona existe.",
              },
              {
                en: "El banco está justo al lado de la oficina de correos.",
                literal: "Banco en-cuanto-a, oficina-de-correos-de al-lado-en existe.",
              },
            ],
          },
          {
            title: "Explicando dónde se esconde Kissaten Kohaku",
            location: "Llamada telefónica · Guiando a un nuevo compañero de trabajo a la cafetería",
            lines: [
              {
                en: "¡Hola! Kissaten Kohaku está entre la librería y la florería.",
              },
              {
                en: "¡Ah, ya entendí! ¿Hay una bicicleta roja frente a la tienda?",
              },
              {
                en: "¡Exacto! Además, hay un gato blanco cerca de la ventana. Nosotros estamos en los asientos del fondo.",
              },
            ],
            punchline:
              "El compañero entró directo por la puerta treinta segundos después, guiado sobre todo por la inconfundible silueta de Mochi en la ventana.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "existir, estar, haber (seres vivos)",
        note: "Verbo Ichidan; se usa para personas y animales",
      },
      {
        meaning: "existir, estar, haber (objetos, plantas, eventos)",
        note: "Verbo Godan; su negativo llano es irregular: ない",
      },
      {
        meaning: "arriba, encima / abajo, debajo",
        note: "テーブルの上 = sobre la mesa",
      },
      {
        meaning: "delante, frente / detrás",
        note: "駅の前 = frente a la estación",
      },
      {
        meaning: "dentro / fuera",
        note: "かばんの中 = dentro del bolso",
      },
      {
        meaning: "derecha / izquierda",
        note: "カウンターの左 = a la izquierda del mostrador",
      },
      {
        meaning: "al lado, contiguo",
        note: "銀行の隣 = al lado del banco",
      },
      {
        meaning: "cerca, cercanía",
        note: "駅の近く = cerca de la estación",
      },
      {
        meaning: "entre",
        note: "A と B の間 = entre A y B",
      },
      {
        meaning: "llave",
        note: "アパートの鍵 = llaves del departamento",
      },
    ],
    miniChecks: {
      "l22-check-cat": {
        prompt: "¿Qué oración dice correctamente «Hay dos perros en el parque»?",
        choices: [
          "公園で犬が二匹あります。",
          "公園に犬が二匹あります。",
          "公園に犬が二匹います。",
          "公園で犬が二匹います。",
        ],
        explanation: "La ubicación estática lleva に (no で), y los seres vivos como los perros siempre llevan います.",
      },
      "l22-check-event": {
        prompt: "¿Cómo se dice «Mañana hay un examen de japonés»?",
        choices: [
          "明日、日本語のテストがいます。",
          "明日、日本語のテストがあります。",
          "明日に、日本語のテストがあります。",
          "明日、日本語のテストをあります。",
        ],
        explanation: "Los eventos como exámenes, fiestas y reuniones llevan があります, y 明日 no lleva に.",
      },
      "l22-check-between": {
        prompt: "¿Cómo se dice «entre la cafetería y la panadería»?",
        choices: ["喫茶店やパン屋の間", "喫茶店とパン屋の間", "喫茶店にパン屋の間", "喫茶店のパン屋の間"],
        explanation: "Une siempre los dos puntos de referencia con と antes de の間: A と B の間.",
      },
      "l22-check-have": {
        prompt: "¿Cómo se dice «Tengo un hermano mayor en Osaka»?",
        choices: ["大阪に兄があります。", "大阪で兄がいます。", "大阪に兄がいます。", "大阪に兄をいます。"],
        explanation:
          "Los familiares son personas vivas, así que expresar que «tienes» uno o ubicarlo usa がいます con la partícula de lugar に.",
      },
    },
    takeaway:
      "Usa がいます para personas y animales, y があります para objetos, lugares, plantas y eventos, combinando siempre la ubicación estática con に (nunca で). Construye posiciones espaciales con [Punto de referencia] の [Posición] に (テーブルの上, 駅の近く, A と B の間), y recuerda que がいます / があります también funciona como el «tener» natural del japonés.",
    practiceTools: [
      {
        action: "Repasa sustantivos espaciales y palabras del barrio",
        reason: "Practica las lecturas de 上, 下, 前, 後ろ, 隣, 近く y 間.",
      },
      {
        action: "Practica vocabulario N5 de lugares y objetos",
        reason: "Desarrolla reconocimiento rápido de sustantivos cotidianos de cuartos, calles y ciudad.",
      },
    ],
  },

  "lists-choices-and-limits": {
    status: "draft",
    hook: {
      setting: "11:05 a. m. · Pasillo de un supermercado en Kichijōji, preparando un pícnic de domingo en el parque",
      text: "Leo está parado frente a una canasta con bolas de arroz, té verde, pollo frito, uvas y toallitas húmedas. Cuando Mika le escribe «¿Qué compraste?», Leo teclea `おにぎりとお茶とからあげとぶどうと……` hasta que le duelen los pulgares. ¿Por qué esa lista se sintió como una auditoría de inventario? Porque en japonés, **`と`** promete una lista *completa y cerrada*: cada artículo, sin dejar nada afuera. Cuando solo quieres soltar dos ejemplos e implicar «y cosas así», el japonés te ofrece una herramienta mucho más ligera: **`や (〜など)`**. Combínala con **`か〜か`** para opciones claras de «o» y **`だけ`** para límites precisos de «solo», y tus oraciones con sustantivos sonarán naturales al instante.",
    },
    sections: {
      "exhaustive-to": {
        heading: "Listas completas y compañía: と («y» / «con»)",
        blocks: [
          {
            paragraphs: [
              "Ya conociste **`と`** de paso, y cumple silenciosamente una doble función como una de las partículas más limpias del japonés. Función n.º 1: la **«y» exhaustiva para sustantivos**: **`A と B`**. Cuando dices `パンとコーヒーを買いました` («Compré pan y café»), le estás diciendo al oyente que pan y café son la lista *entera*: no compraste también tres piñas en secreto.",
              "Función n.º 2: **«junto con» una persona**: **`[Persona] と [Verbo]`**. `ミカさんと公園へ行きます` («Voy al parque con Mika»), `友達と映画を見ました` («Vi una película con un amigo»). ¿Quieres enfatizar «juntos»? Agrega **`いっしょに`** (`ミカさんといっしょに食べます`). Y si vas *solo*, usa **`一人で (ひとりで)`**, ¡nunca `一人と`!",
              "Recuerda el límite de oro de la Lección 21: **`と` SOLO conecta sustantivos**. Nunca conecta verbos ni adjetivos (`食べる` + `飲む` usa la forma `て`, no `と`; `安い` + `おいしい` usa `くて`, no `と`). Mantén `と` estrictamente en el carril de los sustantivos y nunca te fallará.",
            ],
          },
          {
            title: "Las dos funciones de と (listas completas de sustantivos y «con alguien»)",
            items: [
              {
                en: "Comí pan y huevo en el desayuno.",
                literal: "Desayuno-para pan-y huevo (objeto) comí.",
                note: "Lista cerrada: solo pan y huevo, nada más.",
              },
              {
                en: "El domingo voy a un pícnic con Mika.",
                literal: "Domingo-en Mika-san-con pícnic-a voy.",
              },
              {
                en: "Tomé café junto con Kenji-san.",
                literal: "Kenji-san-con juntos café (objeto) tomé.",
              },
              {
                en: "Anoche comí ramen yo solo.",
                literal: "Ayer-de noche en-cuanto-a, una-persona-por ramen (objeto) comí.",
                note: "Hacer algo solo siempre usa 一人で (con で, nunca と).",
              },
            ],
          },
        ],
      },
      "open-ended-ya-nado": {
        heading: "Listas abiertas de muestra: や (〜など) («cosas como A y B»)",
        blocks: [
          {
            paragraphs: [
              "Ahora imagina que compraste diez cosas para el pícnic, o tienes doce pasatiempos, o tu cuarto tiene cama, escritorio, librero, guitarra, tres lámparas y una pila sospechosa de ropa. Enumerarlo todo con `と` dormiría a quien te escucha. ¡Para eso existe **`や`** en japonés!",
              "**`A や B`** (a menudo rematado con **`など`** — «etc.») significa *«A, B y otras cosas por el estilo»*. Señala de inmediato que solo estás dando un par de ejemplos representativos, no un inventario bajo juramento: `おにぎりやお茶などを買いました` («Compré onigiri, té y cosas así»).",
              "Fíjate en lo cortés y natural que suena `や` al responder preguntas como «¿Qué te gusta hacer?» o «¿Qué hay en tu bolso?». Decir `本やノートが入っています` («Adentro hay cosas como libros y cuadernos») suena totalmente natural, mientras que `本とノートが入っています` implica que tu bolso contiene *estrictamente* un libro, un cuaderno y ni siquiera una pluma suelta.",
              "En conversación informal con amigos como Mika, también escucharás **`とか`** haciendo exactamente el mismo trabajo que `や` (`映画とか音楽とかが好き` — «Me gustan las películas, la música y esas cosas»). Aunque `や (〜など)` es tu herramienta estándar y limpia de N5 tanto para conversación cortés como para escritura, reconocer `とか` en la calle te abre al instante la mitad de las charlas informales de Tokio y evita que lo confundas con una lista exhaustiva de `と`.",
              "Un detalle rápido de ritmo para **`A や B`** cuando tienes más de dos elementos: igual que `と`, puedes encadenar `や` entre dos o tres destacados y cerrar el grupo con `など` (`本やノートやペンなど`). Eso sí, quédate en dos o tres ejemplos: ¡toda la gracia de `や` es ahorrarle al oyente un catálogo gigante sin dejar de pintar una imagen clara!",
            ],
          },
          {
            title: "¡No mezcles と y など juntos!",
            wrong: {
              literal: "と de lista cerrada contradice a など de lista abierta («etc.»).",
            },
            right: {
              en: "Compré manzanas, plátanos y cosas así en el supermercado.",
            },
            explanation:
              "と significa «estrictamente estos y ningún otro», así que combinarlo con など («etc.») envía señales contradictorias. Usa や (con など opcional) siempre que la lista sea abierta.",
          },
        ],
      },
      "choices-ka-and-limits-dake": {
        heading: "Opciones de uno u otro (か〜か) y límites claros (だけ)",
        blocks: [
          {
            paragraphs: [
              "¿Y si no vas a comprar *tanto* café como té, sino elegir **uno u otro**? Conoce el conector de sustantivos **`か`** («o»): **`A か B`** (o **`A か B か`** cuando resaltas la elección). `コーヒーか紅茶を飲みます` («Tomaré café o té negro»), `土曜日か日曜日に会いましょう` («Veámonos el sábado o el domingo»).",
              "Y ahora conoce **`だけ`** («solo / nada más»), uno de los limitadores más limpios y fáciles del japonés. Coloca `だけ` directamente después de un sustantivo, número o verbo en forma llana para ponerle un límite preciso:\n• `水だけください` («Solo agua, por favor»)\n• `十分だけ待ちます` («Esperaré solo diez minutos»)\n• `見るだけです` («¡Solo estoy mirando!» — frase de oro cuando paseas por tiendas en Tokio)",
              "Observa cómo interactúa **`だけ`** con las partículas: `が` y `を` suelen omitirse después de `だけ` (`これだけ買いました` — «Compré solo esto»), mientras que `に`, `で`, `から` y `まで` permanecen justo al lado (`日曜日だけ休みです` / `一人だけで行きました`). A diferencia de `しか〜ない` (que veremos en N4 y exige un verbo negativo), **`だけ` se combina sin problema con verbos positivos normales**.",
            ],
          },
          {
            title: "Opciones (か) y límites exactos (だけ)",
            items: [
              {
                en: "Para el almuerzo elegiré udon o soba.",
                literal: "Almuerzo en-cuanto-a, udon-o-soba decido-por.",
              },
              {
                en: "Hoy solo tomé café.",
                literal: "Hoy en-cuanto-a, café-solo tomé.",
                note: "を suele omitirse después de だけ en el habla natural.",
              },
              {
                en: "Disculpe, solo estoy mirando un momento.",
                literal: "Disculpe, un-poco mirar-solo es.",
                note: "¡Salvavidas instantáneo cuando te saludan empleados amables en una tienda!",
              },
              {
                en: "Por favor espera solo cinco minutos más.",
                literal: "Restantes cinco-minutos-solo espera-por-favor.",
              },
            ],
          },
          {
            title: "Cuatro conectores de sustantivos de un vistazo",
            body: "• **`A と B`**: A y B (lista completa, nada queda afuera)\n• **`A や B (など)`**: cosas como A y B (muestra abierta)\n• **`A か B`**: A o B (elige uno)\n• **`A だけ`**: solo A / únicamente A (va con verbos positivos)",
          },
        ],
      },
      "picnic-basket-scene": {
        heading: "Desempacando la canasta de pícnic en Inokashira",
        blocks: [
          {
            paragraphs: [
              "Extendidos sobre una manta azul de pícnic bajo los árboles del parque, Leo, Mika y Kenji-san desempacan su almuerzo de domingo. Escucha cómo `と`, `や〜など`, `か` y `だけ` trabajan juntos con fluidez en una conversación cotidiana.",
              "Fíjate sobre todo en lo natural que se siente mezclar estos conectores en una charla corta: Leo usa `や〜など` al resumir el gran botín de botanas para no sonar como si leyera un recibo del súper, cambia a `か` al ofrecer elegir entre dos bebidas (`緑茶か麦茶`), y Kenji-san usa `と` + `だけ` (`サンドイッチとプリンだけ`) porque trajo *literalmente* esas dos cosas y nada más. Elegir el conector correcto no es gramática pedante: es la forma en que los hablantes de japonés comunican el matiz exacto en una sola sílaba.",
              "Un detalle extra con `だけ`: incluso puedes combinar `だけ` con palabras de cantidad para sonar muy cortés y modesto, como `少しだけ話せます` («Puedo hablar solo un poquito»), `ちょっとだけ手伝ってください` («Ayúdame solo un segundo, por favor») o `一つだけ質問があります` («Tengo solo una pregunta»). Agregar `だけ` suaviza casi cualquier petición porque le asegura al oyente que no estás pidiendo mucho.",
            ],
          },
          {
            title: "Pícnic de domingo bajo los árboles",
            location: "Parque Inokashira · Pradera cerca de los botes de cisne",
            lines: [
              {
                en: "¡Vaya, Leo, qué cantidad! ¿Qué compraste?",
              },
              {
                en: "¡Compré onigiri, pollo frito, uvas y cosas así! De bebidas tenemos té verde o té de cebada.",
              },
              {
                en: "¡Gracias! Creo que tomaré té de cebada. Ah, por mi parte solo traje sándwiches y flan.",
              },
              {
                en: "¡¿El flan casero de Kenji-san?! ¡Creo que hoy soy feliz solo con flan y sándwiches!",
              },
            ],
            punchline:
              "Hasta una paloma curiosa del parque se acercó a inspeccionar el flan, demostrando que la repostería de Kenji-san trasciende especies.",
          },
          {
            title: "Curioseando en una tienda vintage de regreso a casa",
            location: "Nakamichi-dōri · Pequeña tienda de cerámica",
            lines: [
              {
                en: "¡Bienvenidos! ¿Buscan algo en especial?",
              },
              {
                en: "Ah, disculpe. Por ahora solo estoy mirando.",
              },
              {
                en: "Leo, ¡este plato azul o esta taza blanca podrían ser un lindo regalo para Kenji-san!",
              },
            ],
            punchline:
              "Diez minutos después de decir «solo estoy mirando», Leo salió cargando una taza blanca de cerámica de todos modos.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "y (lista completa de sustantivos); con [persona]",
        note: "Nunca se usa entre verbos ni adjetivos",
      },
      {
        meaning: "cosas como ~ y ~ (etc.)",
        note: "Lista abierta de ejemplos de sustantivos",
      },
      {
        meaning: "~ o ~",
        note: "Conecta opciones de sustantivos: コーヒーか紅茶",
      },
      {
        meaning: "solo, únicamente",
        note: "Se combina limpiamente con verbos positivos",
      },
      {
        meaning: "juntos",
        note: "A menudo refuerza a [Persona] と",
      },
      {
        meaning: "solo, por cuenta propia",
        note: "Usa で, nunca と",
      },
      {
        meaning: "té verde / té de cebada",
        note: "Bebidas clásicas japonesas de pícnic y verano",
      },
      {
        meaning: "pollo frito al estilo japonés",
        note: "Estrella de los pícnics y los bentō",
      },
      {
        meaning: "hecho a mano, casero",
        note: "手作りプリン = flan casero",
      },
      {
        meaning: "plato",
        note: "Prefijo cortés お + 皿 (さら)",
      },
    ],
    miniChecks: {
      "l23-check-ya": {
        prompt:
          "Compraste siete botanas en la tienda y quieres dar solo dos ejemplos («onigiri, manzanas, etc.»). ¿Qué oración es mejor?",
        choices: [
          "おにぎりとりんごなどを買いました。",
          "おにぎりやりんごなどを買いました。",
          "おにぎりかりんごなどを買いました。",
          "おにぎりだけりんごを買いました。",
        ],
        explanation: "Las listas abiertas de muestra usan や (opcionalmente seguido de など), nunca と.",
      },
      "l23-check-ka": {
        prompt: "¿Cómo se dice «Iré el sábado o el domingo»?",
        choices: [
          "土曜日と日曜日に行きます。",
          "土曜日や日曜日に行きます。",
          "土曜日か日曜日に行きます。",
          "土曜日だけ日曜日に行きます。",
        ],
        explanation: "Usa か entre sustantivos para expresar una opción de «o»: 土曜日か日曜日.",
      },
      "l23-check-dake": {
        prompt: "Un empleado amable te saluda en una tienda y quieres decir «Solo estoy mirando». ¿Qué frase encaja?",
        choices: ["見るなどです。", "見るかです。", "見るだけです。", "見るとです。"],
        explanation:
          "Verbo en forma llana + だけです significa «solo [hacer algo]»: 見るだけです («Solo estoy mirando»).",
      },
      "l23-check-hitoride": {
        prompt: "¿Cómo se dice «Vi una película solo»?",
        choices: [
          "一人と映画を見ました。",
          "一人で映画を見ました。",
          "一人や映画を見ました。",
          "一人か映画を見ました。",
        ],
        explanation: "Hacer algo con alguien usa と, mientras que hacerlo solo usa 一人で.",
      },
    },
    takeaway:
      "Elige tu conector de sustantivos según tu significado exacto: と para listas completas (y compañía), や (〜など) para muestras abiertas, か para opciones de uno u otro y だけ para límites precisos de «solo». Y cuando vayas por tu cuenta, cambia と por 一人で.",
    practiceTools: [
      {
        action: "Compara と, や, か y だけ en texto real",
        reason: "Observa cómo se comportan los conectores de sustantivos dentro de oraciones japonesas más largas.",
      },
      {
        action: "Practica sustantivos N5 de comida y compras",
        reason: "Amplía tu banco de sustantivos para usar en tus listas y opciones.",
      },
    ],
  },

  "counters-without-tears": {
    status: "draft",
    hook: {
      setting: "1:15 p. m. · Una animada barra de almuerzo estilo izakaya en Kichijōji y una frutería calle abajo",
      text: "Leo intenta pedir dos cafés helados, tres boletos de tren y un melón en caja ridículamente caro, y descubre de golpe que en japonés los números se niegan a salir de casa desnudos. No dices simplemente «tres lápices» o «dos gatos»; vistes el número con un pequeño clasificador de forma llamado **contador** (**助数詞**). Los lápices, los paraguas y los trenes del metro comparten **`本 (ほん)`** porque son largos y cilíndricos; los boletos, las camisas y las rebanadas de pizza comparten **`枚 (まい)`** porque son planos; y Mochi reclama **`匹 (ひき)`** para animales pequeños. Suena loco al principio, hasta que notas que el español ya hace esto («dos *hojas* de papel», «tres *tazas* de café») y que un contador nativo universal te rescata siempre que te quedas en blanco.",
    },
    sections: {
      "universal-native-counters": {
        heading: "Tu paracaídas de emergencia: ひとつ〜とお (contadores nativos del 1 al 10)",
        blocks: [
          {
            paragraphs: [
              "Antes de memorizar un solo contador especializado, ponte el paracaídas de seguridad integrado del japonés: la **serie universal de contadores nativos (`〜つ`)**. Del 1 al 10, estas diez palabras pueden contar casi cualquier objeto físico —manzanas, sillas, donas, bolsas, ideas, incluso pedidos de panadería— siempre que no sepas (o no necesites) un contador específico.",
              "Escucha su ritmo (del 1 al 10):\n• **1**: `ひとつ` (一つ) · **2**: `ふたつ` (二つ) · **3**: `みっつ` (三つ) · **4**: `よっつ` (四つ) · **5**: `いつつ` (五つ)\n• **6**: `むっつ` (六つ) · **7**: `ななつ` (七つ) · **8**: `やっつ` (八つ) · **9**: `ここのつ` (九つ) · **10**: `とお` (十 — ¡fíjate que no lleva `つ`!)\n• **¿Cuántos?**: **`いくつ`**.",
              "Entra a cualquier panadería, tienda de ramen o cafetería en Japón, señala con naturalidad usando `これを` (¡Lección 15!) y di **`これを二つください`** («Dos de estos, por favor»). Nadie va a parpadear; de hecho, los hablantes nativos usan `ひとつ・ふたつ・みっつ` todo el día para bollos, empanadillas, cajas y bolas de helado. (Solo recuerda un límite: ¡nunca uses `〜つ` para *personas* ni *animales*!)",
            ],
          },
          {
            title: "El paracaídas universal 〜つ en la vida diaria",
            items: [
              {
                en: "Disculpe, tres manzanas, por favor.",
                literal: "Disculpe, manzana (objeto) tres-unidades por-favor.",
                note: "¡Fíjate en el orden natural: [Sustantivo] + を + [Contador] + [Verbo]!",
              },
              {
                en: "¿Cuántas maletas tienes? — Dos.",
                literal: "Equipaje en-cuanto-a, cuántas-unidades existen-? — Dos-unidades es.",
              },
              {
                en: "Tengo una pregunta.",
                literal: "Pregunta (sujeto) una-unidad existe.",
                note: "¡〜つ incluso cuenta cosas abstractas como preguntas y razones!",
              },
              {
                en: "Compré cuatro onigiri.",
                literal: "Onigiri (objeto) cuatro-unidades compré.",
              },
            ],
          },
        ],
      },
      "essential-ten-counters": {
        heading: "Los diez contadores esenciales de N5 (agrupados por forma y función)",
        blocks: [
          {
            paragraphs: [
              "Una vez que `ひとつ〜とお` te cubre la espalda, solo diez contadores cotidianos abarcan el 95 % de la vida real en Japón. Piénsalos visualmente por forma o categoría:",
              "• **Personas — `人 (にん)`**: ¡Atención a las dos lecturas nativas especiales! **1 persona = `ひとり` (一人)**, **2 personas = `ふたり` (二人)**, y luego las regulares `さんにん`, `よにん` (¡no *yonnin*!), `ごにん`… (`何人ですか` — ¿Cuántas personas son?).\n• **Cosas largas y cilíndricas — `本 (ほん)`**: lápices, botellas, paraguas, plátanos, árboles, ¡e incluso trenes y películas! (`いっぽん・にほん・さんぼん`)\n• **Cosas planas y delgadas — `枚 (まい)`**: papel, boletos, camisas, platos, rebanadas de pizza, fotos (`いちまい・にまい・さんまい` — ¡cero cambios de sonido!)\n• **Animales pequeños — `匹 (ひき)`**: gatos, perros, peces, insectos (`いっぴき・にひき・さんびき`)\n• **Tazas, vasos y tazones — `杯 (はい)`**: vasos de agua, tazas de café, tazones de ramen (`いっぱい・にはい・さんばい`)",
              "• **Objetos pequeños y compactos — `個 (こ)`**: manzanas, huevos, dulces, borradores, cajas (`いっこ・にこ・さんこ`)\n• **Libros encuadernados y cuadernos — `冊 (さつ)`**: libros, manga, revistas (`いっさつ・にさつ・さんさつ`)\n• **Máquinas y vehículos — `台 (だい)`**: autos, bicicletas, computadoras portátiles, teléfonos, televisores (`いちだい・にだい` — ¡cero cambios de sonido!)\n• **Pisos de un edificio — `階 (かい)`**: 1.er piso `いっかい`, 2.º `にかい`, 3.er `さんがい` (`何階ですか` — ¿En qué piso?)\n• **Edad — `歳 (さい)`**: `いっさい`, `はたち` (20 años — ¡famosa palabra especial!), `にじゅうごさい`.",
            ],
          },
          {
            title: "Por qué ocurren los cambios de sonido (y cómo predecirlos)",
            body: "Los contadores que empiezan con **H** (`ほん`, `ひき`, `はい`) son los famosos camaleones, no para torturarte, sino para hacer el habla más ágil:\n• **1, 6, 8, 10** pasan a una **`っ + p`** nítida: `いっぽん`, `ろっぽん`, `はっぽん`, `じゅっぽん` (¡igual con `いっぴき`, `いっぱい`!)\n• **3** (y la pregunta **なん**) se suaviza a **`b`**: `さんぼん`, `さんびき`, `さんばい`, `なんぼん`\n• **2, 4, 5, 7, 9** se quedan en **`h`** normal: `にほん`, `よんほん`, `ごほん`.",
          },
        ],
      },
      "counter-placement-rule": {
        heading: "¿Dónde va el contador en la oración?",
        blocks: [
          {
            paragraphs: [
              "Aquí tienes un hábito discreto que hace que quienes aprenden japonés suenen naturales al instante: en español, el número va pegado al sustantivo («tres cafés»). En japonés, el lugar más natural para un contador es **flotando de forma adverbial JUSTO ANTES DEL VERBO, DESPUÉS de la partícula `を` o `が`**.",
              "Compara:\n• Japonés cotidiano natural: **`コーヒーを二杯ください`** («Café [objeto], dos-tazas por favor») / **`猫が三匹います`** («Gatos [sujeto], tres-animales existen»).\n• Posible, pero más pesado o específico: `二杯のコーヒーをください` (suena como «las dos tazas específicas de café»).",
              "Fíjate en que cuando el contador flota justo antes del verbo, **no lleva ninguna partícula después** (`ペンを三本買いました`, ¡nunca `ペンを三本を買いました`!). Ese ritmo limpio de `[Sustantivo] を/が [Contador] [Verbo]` es el latido del conteo en japonés.",
              "¿Y cómo preguntar **«¿cuántos?»** con un contador específico? Simplemente pega **`何 (なん)`** justo delante del contador: **`何人 (なんにん)`** («¿cuántas personas?»), **`何本 (なんぼん)`** («¿cuántas botellas/lápices?»), **`何枚 (なんまい)`** («¿cuántas hojas/boletos?»), **`何匹 (なんびき)`** («¿cuántos animales?»), **`何杯 (なんばい)`** («¿cuántas tazas?»), **`何個 (なんこ)`** («¿cuántos objetos pequeños?»), **`何冊 (なんさつ)`** («¿cuántos libros?»), **`何台 (なんだい)`** («¿cuántas máquinas?»), **`何階 (なんがい)`** («¿qué piso?») y **`何歳 (なんさい)`** («¿cuántos años?»). Nota cómo `何` dispara exactamente el mismo cambio sonoro a `b/g` que `三` (`なんぼん`, `なんびき`, `なんばい`, `なんがい`).",
              "Una curiosidad encantadora sobre los contadores japoneses para impresionar a tus amigos en la cena: ¿por qué los animales pequeños como Mochi llevan `匹 (ひき)` mientras los elefantes y caballos llevan `頭 (とう)` («cabezas») y las aves llevan `羽 (わ)` («alas»)? Porque los contadores japoneses nacieron como atajos visuales de cómo sostienes o percibes un objeto, y hace siglos, unos monjes ingeniosos que tenían prohibido comer bestias de cuatro patas empezaron incluso a contar conejos con el contador de aves `羽 (わ)`, alegando que sus orejas largas parecían alas. Hoy `匹` cubre casi cualquier mascota que conozcas en Tokio, así que puedes guardar `頭` y `羽` para las visitas al zoológico.",
            ],
          },
          {
            title: "No digas いちにん / ににん para 1 o 2 personas (y no agregues を después del contador)",
            wrong: {
              literal: "Lectura incorrecta para 2 personas + un を extra atrapado después del contador.",
            },
            right: {
              en: "Vinieron dos amigos. Dos botellas de cerveza, por favor.",
            },
            explanation:
              "1 persona es ひとり y 2 personas es ふたり (nunca いちにん / ににん). Y cuando un contador flota después de が o を antes del verbo, nunca agregues un segundo を ni が detrás de él.",
          },
          {
            title: "Pidiendo almuerzo para tres sin sudar",
            location: "Barra de ramen y gyōza en Kichijōji",
            lines: [
              {
                en: "¡Bienvenidos! ¿Cuántas personas son?",
              },
              {
                en: "¡Somos tres! Eh, tres tazones de ramen y dos platos de gyōza, por favor.",
              },
              {
                en: "¡Guau, «sanbai» te salió impecable! Además, ¿nos podrías pedir tres vasos de agua?",
              },
              {
                en: "¡Sí! Ah, de regreso a casa quiero comprar dos manga y una pluma en la librería.",
              },
            ],
            punchline:
              "Leo clavó さんばい, にさつ e いっぽん en un solo almuerzo, y solo entró brevemente en pánico cuando la frutería vendía melones a 8,000 yenes.",
          },
        ],
      },
      "department-store-floors": {
        heading: "Recorrido rápido por una tienda departamental japonesa",
        blocks: [
          {
            paragraphs: [
              "Nada pone a prueba los contadores más rápido que una tienda departamental o papelería japonesa: pisos (`階`), libros (`冊`), camisas (`枚`) y aparatos (`台`) conviven bajo el mismo techo. Escucha a Leo y Mika buscando una tarjeta de cumpleaños y un paraguas nuevo.",
              "Y aquí va el consuelo más amable que escucharás sobre los contadores japoneses: incluso los hablantes nativos dudan de vez en cuando al contar un objeto de forma rara —digamos, una grulla de origami o un cactus en una taza— y recurren felices a `ひとつ・ふたつ` o `いっこ・にこ` (`個`). *No* necesitas memorizar 300 contadores de nicho para armaduras samurái o atados de leña. Domina `ひとつ〜とお` más estos diez contadores todoterreno (`人`, `本`, `枚`, `匹`, `杯`, `個`, `冊`, `台`, `階`, `歳`), ten a mano tu ritmo de sonidos con H (`いっぽん / さんぼん`) y navegarás por restaurantes, taquillas, librerías y preguntas de comprensión auditiva del JLPT N5 con total confianza.",
            ],
          },
          {
            title: "Oraciones cotidianas con contadores que de verdad dirás en Japón",
            items: [
              {
                en: "Reservé dos boletos de cine.",
                literal: "Película-de boleto (objeto) dos-láminas-planas reservé.",
                note: "Los boletos son planos → 枚 (まい).",
              },
              {
                en: "Quiero comprar una bicicleta nueva.",
                literal: "Nueva bicicleta (objeto) una-máquina comprar-quiero.",
                note: "Vehículos y electrónicos → 台 (だい).",
              },
              {
                en: "Mi hermana menor cumple veinte años este año.",
                literal: "Hermana-menor en-cuanto-a, este-año 20-años-de-edad se-vuelve.",
                note: "¡20 años tiene la famosa lectura especial はたち!",
              },
            ],
          },
          {
            title: "Cuatro pisos, cuatro contadores",
            location: "Tienda departamental de Kichijōji · Vestíbulo de ascensores",
            lines: [
              {
                en: "Disculpe, ¿en qué piso está la librería?",
              },
              {
                en: "La librería está en el quinto piso. En el primer piso hay una cafetería y en el tercero está la sección de papelería.",
              },
              {
                en: "¡Entonces compremos tres postales en el tercer piso y un paraguas en el primero!",
              },
            ],
            punchline: "Cada contador encajó con su forma, y el ascensor sonó alegremente en さんがい (3.er piso).",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "1–10 objetos en general (¿cuántos?)",
        note: "Contador universal de emergencia para objetos",
      },
      {
        meaning: "contador para personas",
        note: "Atención a ひとり (1), ふたり (2), よにん (4)",
      },
      {
        meaning: "objetos largos y cilíndricos",
        note: "いっぽん (1), さんぼん (3), ろっぽん (6)",
      },
      {
        meaning: "objetos planos y delgados",
        note: "Papel, boletos, camisas, platos; sin cambios de sonido",
      },
      {
        meaning: "animales pequeños",
        note: "いっぴき (1), さんびき (3), ろっぴき (6)",
      },
      {
        meaning: "tazas, vasos, tazones",
        note: "いっぱい (1), さんばい (3)",
      },
      {
        meaning: "objetos pequeños y compactos",
        note: "いっこ (1), ろっこ (6), じゅっこ (10)",
      },
      {
        meaning: "libros encuadernados, cuadernos, manga",
        note: "いっさつ (1), はっさつ (8)",
      },
      {
        meaning: "máquinas, vehículos, electrónicos",
        note: "Autos, bicicletas, portátiles; sin cambios de sonido",
      },
      {
        meaning: "pisos de un edificio / años de edad",
        note: "3.er piso = さんがい; 20 años = はたち",
      },
    ],
    miniChecks: {
      "l24-check-hon": {
        prompt: "¿Qué contador usas para 3 lápices, 1 paraguas o 2 botellas de té?",
        choices: ["〜枚 (まい)", "〜本 (ほん)", "〜匹 (ひき)", "〜冊 (さつ)"],
        explanation:
          "Los objetos largos y cilíndricos como lápices, paraguas y botellas llevan 〜本 (いっぽん, にほん, さんぼん).",
      },
      "l24-check-people": {
        prompt: "¿Cómo se pronuncian «dos personas» (二人) y «cuatro personas» (四人)?",
        choices: ["ににん / しにん", "ふたり / よにん", "ふたり / よんにん", "ににん / よにん"],
        explanation:
          "Dos personas es ふたり (lectura nativa irregular) y cuatro personas es よにん (pierde la ん de よん).",
      },
      "l24-check-order": {
        prompt: "¿Qué oración usa la colocación de contador más natural para «Compré dos camisas»?",
        choices: [
          "シャツを二枚を買いました。",
          "シャツを二枚買いました。",
          "シャツ二枚を買いました。",
          "シャツを二本買いました。",
        ],
        explanation:
          "Los objetos planos como las camisas llevan 枚, y el contador flota limpiamente después de を justo antes del verbo, sin un segundo を.",
      },
      "l24-check-sanbai": {
        prompt: "¿Cómo se pronuncia 三杯 («tres tazas / tazones»)?",
        choices: ["さんはい", "さんぱい", "さんばい", "みはい"],
        explanation:
          "Los contadores con H (ほん, ひき, はい) se sonorizan a b- después de 3 (さん): さんぼん, さんびき, さんばい.",
      },
    },
    takeaway:
      "Conserva el contador nativo universal ひとつ〜とお como tu red de seguridad diaria, aprende los diez contadores de forma de alta frecuencia (人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳), recuerda el ritmo sonoro de los contadores con H (1/6/8/10 → っp, 3 → b) y deja flotar los contadores limpiamente después de を o が justo antes del verbo.",
    practiceTools: [
      {
        action: "Verifica lecturas y audio de contadores",
        reason: "Comprueba pares con cambios de sonido como いっぽん/さんぼん y 一人/二人.",
      },
      {
        action: "Practica objetos cotidianos y contadores de N5",
        reason: "Entrena cómo emparejar sustantivos comunes con sus familias naturales de contadores.",
      },
    ],
  },
};

export const WRAP_UPS_22_24 = {
  "cat-on-the-counter-iru-aru":
    "Usa いる para la existencia de personas y animales, y ある para cosas como objetos y plantas. El lugar de existencia lleva に: [lugar] に [cosa] がある / いる. Las expresiones de posición combinan un punto de referencia con の, como en テーブルの上に («sobre la mesa»).",
  "lists-choices-and-limits":
    "Usa と para una lista exhaustiva de sustantivos o un acompañante, や para ejemplos de una lista no exhaustiva, か para una elección y だけ para un límite como «solo». La expresión 一人で significa «solo / por cuenta propia».",
  "counters-without-tears":
    "El japonés suele contar cosas con un número y un contador elegido según el objeto, como 人 para personas, 枚 para objetos planos y 本 para objetos largos. Algunas combinaciones cambian de pronunciación. La serie nativa ひとつ〜とお es útil para muchos objetos generales, pero no reemplaza todos los contadores específicos.",
};

export const MEDIA_22_24 = {
  "cat-on-the-counter-iru-aru.hero": {
    alt: "Leo palpando sus bolsillos en busca de sus llaves perdidas dentro de Kissaten Kohaku mientras Mochi se sienta con aire satisfecho en el mostrador justo encima de las llaves de latón",
    caption:
      "Las llaves llevan あります, los gatos llevan います, sobre todo cuando el gato está sentado encima de las llaves.",
  },
  "cat-on-the-counter-iru-aru.section.iru-vs-aru": {
    alt: "Mochi se sienta junto a las llaves de Leo mientras Mika contrasta al gato vivo con el objeto inanimado",
    caption: "います describe seres vivos; あります describe objetos y eventos.",
  },
  "cat-on-the-counter-iru-aru.section.two-word-orders": {
    alt: "Leo entra a una habitación donde está Mochi y luego le pregunta a Mika dónde está el gato",
    caption: "El japonés puede presentar lo que existe o preguntar dónde está algo conocido.",
  },
  "cat-on-the-counter-iru-aru.section.spatial-position-nouns": {
    alt: "Leo y Mika observan una casa a escala con gatos en miniatura en distintas posiciones",
    caption: "Las palabras de posición describen dónde está algo en relación con otro objeto.",
  },
  "cat-on-the-counter-iru-aru.section.giving-directions-landmark": {
    alt: "Mika señala un punto de referencia del barrio en un mapa para guiar a Leo",
    caption: "Los puntos de referencia y las palabras de ubicación hacen más claras las indicaciones del barrio.",
  },

  "lists-choices-and-limits.hero": {
    alt: "Leo y Mika sacando onigiri, fresas, tamagoyaki y té verde sobre una manta de pícnic a cuadros en el parque Inokashira",
    caption: "Preparando un pícnic en el parque: listas completas con と, listas de muestra con や y límites con だけ.",
  },
  "lists-choices-and-limits.section.exhaustive-to": {
    alt: "Leo y Mika acomodan cada comida y bebida que trajeron para el pícnic",
    caption: "と une una lista exhaustiva y también puede significar «con».",
  },
  "lists-choices-and-limits.section.open-ended-ya-nado": {
    alt: "Leo y Mika colocan algunas botanas de muestra para el pícnic mientras otros alimentos siguen en la canasta",
    caption: "や da ejemplos tomados de una lista más grande y abierta.",
  },
  "lists-choices-and-limits.section.choices-ka-and-limits-dake": {
    alt: "Dos bebidas y un solo pastelillo reposan sobre una mesa de pícnic",
    caption: "か presenta alternativas; だけ marca un límite claro.",
  },
  "lists-choices-and-limits.section.picnic-basket-scene": {
    alt: "Leo y Mika desempacan su canasta de pícnic en el parque Inokashira",
    caption: "Un pícnic ofrece un entorno natural para listas, opciones y límites.",
  },

  "counters-without-tears.hero": {
    alt: "Leo cargando un gran melón y dos cafés afuera de una frutería de Kichijōji mientras cuenta con los dedos",
    caption: "Dos cafés, un melón y por qué los contadores japoneses cambian de sonido para fluir mejor al hablar.",
  },
  "counters-without-tears.section.universal-native-counters": {
    alt: "Leo cuenta con los dedos varios objetos pequeños conocidos",
    caption: "La serie nativa ひとつ〜とお es un recurso flexible para contar objetos.",
  },
  "counters-without-tears.section.essential-ten-counters": {
    alt: "Comerciantes y Leo cuentan pastelillos, artículos planos, personas, frutas y objetos largos",
    caption: "Los contadores japoneses dependen del tipo y la forma de lo que cuentas.",
  },
  "counters-without-tears.section.counter-placement-rule": {
    alt: "Leo acomoda bloques de colores para mostrar en qué lugar de la oración va un contador",
    caption: "Por lo general, un contador sigue a su número y acompaña al verbo en la oración.",
  },
  "counters-without-tears.section.department-store-floors": {
    alt: "Leo y Mika recorren una tienda departamental y cuentan pisos y artículos",
    caption: "Una tienda departamental ofrece muchísimas cosas reales para contar.",
  },
};

export const META_22_24 = {
  "cat-on-the-counter-iru-aru": {
    levelBadge: "JLPT N5",
    title: "Hay un gato sobre el mostrador: があります y がいます",
    subtitle: "Existencia animada vs. inanimada y cómo ubicar lugares con sustantivos de posición espacial",
    summary:
      "Leo busca las llaves perdidas de su departamento por todo Kissaten Kohaku y aprende por qué los seres vivos llevan がいます, los objetos y eventos llevan があります, y cómo el japonés combina 上, 下, 前, 後ろ, 中 y 隣.",
    focusPoints: [
      "Existencia: がいます (seres vivos) vs. があります (objetos y eventos)",
      "Marco de ubicación: [Lugar] に [Cosa] があります / がいます",
      "Sustantivos de posición: 上・下・前・後ろ・中・外・隣・近く・間",
    ],
  },
  "lists-choices-and-limits": {
    levelBadge: "JLPT N5",
    title: "Listas, opciones y límites: と, や, か〜か y だけ",
    subtitle: "Conectar sustantivos con precisión usando と exhaustivo, や abierto, か〜か («o») y だけ («solo»)",
    summary:
      "Empacar botanas para un pícnic en el parque revela por qué el japonés usa distintos conectores para una lista completa (と), una lista de muestra (や〜など), una elección de uno u otro (か〜か) y un límite exacto (だけ).",
    focusPoints: ["Listas completas y «con»: と", "Listas abiertas: や (〜など)", "Opciones (か〜か) y límites (だけ)"],
  },
  "counters-without-tears": {
    levelBadge: "JLPT N5",
    title: "Por qué los lápices y los gatos se niegan a compartir número",
    subtitle: "Contadores nativos japoneses (ひとつ〜とお) y las familias esenciales de contadores cotidianos",
    summary:
      "Pedir dos cafés, tres boletos y un melón sospechosamente pesado le presenta a Leo los contadores japoneses, además de la っ pequeña y los cambios de sonorización que hacen fluir いっぽん y さんぼん.",
    focusPoints: [
      "Contadores nativos universales (ひとつ〜とお)",
      "Contadores clave: 人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳",
      "Cambios de sonido (eufonía) y colocación adverbial del contador",
    ],
  },
};
