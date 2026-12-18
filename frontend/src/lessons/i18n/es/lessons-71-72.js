// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 71: passive-voice-n4
 * - Lesson 72: causative-and-causative-passive-n4
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_71_72 = {
  "passive-voice-n4": {
    status: "draft",
    hook: {
      setting:
        "6:20 p. m. · Bajando de un tren abarrotado de la línea Chūō en medio de un aguacero repentino sin paraguas",
      text: "Leo acaba de sobrevivir a la doble función definitiva de mala suerte en Tokio: en el tren abarrotado, alguien le pisó el tenis (`足を踏まれた`), ¡y apenas salió de la estación de Kichijōji, le cayó la lluvia encima (`雨に降られた`)! Espera: en español puedes decir «Me pisaron el pie», ¡pero NUNCA dirías «Fui llovido por la lluvia»! Bienvenido a la **voz pasiva japonesa (`受身形`)**: no solo resuelve pasivas directas limpias («fui elogiado por mi jefe» — `部長にほめられた`, «está hecho en Japón» — `日本で作られている`), sino que también impulsa la famosa **pasiva adversativa («de sufrimiento»)** de Japón para desahogarte cada vez que la vida te incomoda un poco.",
    },
    sections: {
      "passive-conjugation": {
        heading: "Construir la forma pasiva (受身形) en los tres grupos de verbos",
        blocks: [
          {
            paragraphs: [
              "Primero la buena noticia: igual que los verbos en forma potencial, **absolutamente todos los verbos en pasiva se convierten en verbos Ichidan regulares** (`ほめられる` → `ほめられます / ほめられた`). ¡Y YA conoces la raíz porque usa exactamente la misma **columna `-a`** que la forma `ない`!",
              "Aprende las tres recetas limpias:\n1. **Verbos Godan**: cambia la **`-u` final a la columna `-a`** + **`れる`**. (¡Y tal como en la forma `ない`, la **`う`** sola cambia a **`わ`**!)\n   • `ほめる` es Ichidan; ejemplos Godan: `叱る` (regañar) → **`叱られる`**, `踏む` (pisar) → **`踏まれる`**, `降る` (caer lluvia) → **`降られる`**, `書く` (escribir) → **`書かれる`**, `使う` (usar) → **`使われる`**.\n2. **Verbos Ichidan**: quita `る` y añade **`られる`**. (Es idéntica en forma al potencial Ichidan; ¡el contexto y la partícula `に` siempre lo dejan 100 % claro!)\n   • `ほめる` (elogiar) → **`ほめられる`**, `食べる` (comer) → **`食べられる`**, `見る` (ver) → **`見られる`**.\n3. **Verbos irregulares**:\n   • `する` → **`される`** (`招待される` — ¡ser invitado!)\n   • `来る (くる)` → **`来られる (こられる)`**.",
              "Recuerda la **partícula #1 de las oraciones pasivas**: la persona o cosa que te *hizo* la acción SIEMPRE se marca con **`に`** («por ~»): **`部長にほめられました`** («¡Fui elogiado *por* Buchō!»), **`知らない人に足を踏まれました`** («¡Un desconocido me pisó el pie!»).",
            ],
          },
          {
            title: "Pasivas directas («Fue elogiado / construido / invitado») con に",
            items: [
              {
                en: "¡Mi presentación salió bien y Buchō me elogió!",
                literal: "Presentación saliendo-bien, jefe-por fui-elogiado!",
              },
              {
                en: "Este templo fue construido hace trescientos años.",
                literal: "Este templo en-cuanto-a, hace-300-años-en fue-construido.",
                note: "Cuando no se nombra al constructor, ¡la pasiva brilla para historia y monumentos!",
              },
              {
                en: "La próxima semana me invitaron a la boda de un amigo.",
                literal: "Próxima-semana, amigo-de boda-a fui-invitado.",
                note: "Irregular する → される (招待される).",
              },
              {
                en: "Este libro es leído por personas de todo el mundo.",
                literal: "Este libro todo-el-mundo-de personas-por está-siendo-leído.",
              },
            ],
          },
        ],
      },
      "suffering-passive": {
        heading: "La famosa «pasiva de sufrimiento» de Japón: 雨に降られた y 足を踏まれた",
        blocks: [
          {
            paragraphs: [
              "¡Ahora conoce la peculiaridad que hace sonreír a todo estudiante de japonés en cuanto la entiende! En japonés puedes pasar **INCLUSO VERBOS INTRANSITIVOS** como `降る` (caer la lluvia), `泣く` (llorar) o `来る` (venir) a la **voz pasiva** para expresar **«¡Ay, me pasó esto y fue súper molesto!»**.",
              "Mira estas joyas clásicas del trayecto en Tokio y la vida diaria:\n• **`帰り道、急に雨に降られて濡れてしまいました`** («De camino a casa me agarró un aguacero repentino y terminé empapado» — literalmente: *¡fui llovido por la lluvia!*)\n• **`満員電車で足を踏まれました`** («Me pisaron el pie en el tren abarrotado.»)\n• **`もちにケーキを食べられてしまった！`** («¡¡Mochi se comió mi pastel!!» — fíjate en cómo **`ケーキを`** sigue marcado con `を`, mientras que la culpable `もち` lleva `に`.)\n• **`夜中に隣の人に騒がれて、眠れなかった`** («El vecino hizo ruido en plena madrugada y no pude dormir.»)",
              "¿Por qué le encanta tanto al japonés la pasiva de sufrimiento? ¡Porque el japonés prefiere mantenerte a **TI (el hablante)** como el tema constante de tu propia historia! En lugar de saltar de sujeto en sujeto («Cayó la lluvia. Luego me mojé. Luego un desconocido me pisó»), mantienes el **«yo»** en el centro de todo el relato: «Me agarró la lluvia, me pisaron y por fin llegué a casa».",
            ],
          },
          {
            title: "¡Usa に (no を!) para el culpable o agente en una oración pasiva!",
            wrong: {
              literal: "¡Marcar al agente con を en lugar de に invierte el sentido por completo!",
            },
            right: {
              en: "Me mordió un perro. Mi hermano menor usó mi computadora sin permiso.",
            },
            explanation:
              "En las oraciones pasivas, la víctima o receptor lleva は (o が), el agente o culpable SIEMPRE lleva に (犬に, 弟に) y cualquier objeto poseído conserva を (パソコンを使われた).",
          },
          {
            title: "Pasiva directa vs. pasiva de sufrimiento",
            body: "• **Pasiva directa**: `[Receptor] は [Agente] に [V-pasiva]` (`部長にほめられた`, `友達に招待された`)\n• **Pasiva de sufrimiento (posesión)**: `(私は) [Agente] に [Mi objeto] を [V-pasiva]` (`知らない人に足を踏まれた`, `もちにケーキを食べられた`)\n• **Pasiva de sufrimiento (intransitiva)**: `(私は) [Evento] に [V-pasiva]` (`雨に降られた` — ¡me agarró la lluvia!)",
          },
        ],
      },
      "passive-for-created-works": {
        heading: "Detalle extra N4: usar によって para creadores e inventores famosos",
        blocks: [
          {
            paragraphs: [
              "En museos, guías turísticas y reseñas históricas verás a menudo **`によって`** («por [creador/inventor]») reemplazando a **`に`** cuando se habla de **libros, pinturas, edificios o inventos**: **`この小説は夏目漱石によって書かれました`** («Esta novela fue escrita por Natsume Sōseki»), **`この橋は百年前に建てられました`** («Este puente fue construido hace cien años»). ¡Conocer tanto el **`に`** cotidiano como el **`によって`** histórico te permitirá leer las placas de los museos de Tokio sin esfuerzo!",
            ],
          },
        ],
      },
      "chuo-line-rain-story": {
        heading: "Sobrevivir a la hora pico de la línea Chūō y al aguacero",
        blocks: [
          {
            paragraphs: [
              "Sécate junto a Leo en Kissaten Kohaku tras un regreso a casa cómicamente desafortunado, escuchando cómo las pasivas directas (`ほめられた`, `招待された`) y las pasivas de sufrimiento (`踏まれた`, `降られた`, `食べられた`) van y vienen con total naturalidad.",
              "Antes de leer el tragicómico resumen del trayecto de Leo, aclaremos la **pregunta #1 de los principiantes sobre los verbos en pasiva**: *«Espera: en verbos Ichidan como `食べる` y `見る`, la pasiva (`食べられる`, `見られる`) se ve 100 % IDÉNTICA a la forma potencial (`食べられる` = poder comer, `見られる` = poder ver). ¿Cómo rayos las distingo?»* Fácil: ¡fíjate en las **partículas** y el **contexto**!\n• **Potencial (`poder hacer`)** marca el objeto con **`が`** y NO tiene agente marcado con `に`: **`私は納豆が食べられます`** («¡Puedo comer natto!»).\n• **Pasiva (`recibir la acción`)** marca al agente o culpable con **`に`**: **`もちにケーキを食べられました`** («¡Mochi se comió mi pastel!»).",
              "Fíjate también en lo natural que funciona la voz pasiva en noticias japonesas, guías y descripciones cotidianas cuando el agente es desconocido o poco importante —como **`このお寺は三百年前に建てられました`** («Este templo fue construido hace 300 años»), **`日本語は世界中で勉強されています`** («El japonés se estudia en todo el mundo») o **`この公園は多くの人に愛されています`** («Este parque es amado por muchas personas»). En cuanto te sientas cómodo tanto con las pasivas directas como con la expresiva pasiva de sufrimiento de Japón, se abre ante ti todo un mundo de narración japonesa auténtica. Recuerda nuestra verificación rápida en dos pasos cada vez que construyas una oración pasiva: primero, cambia la `-u` de los Godan a `-a` + `れる` (o en Ichidan `る` → `られる`, `する` → `される`, `来る` → `こられる`); segundo, marca a la persona o fuerza que realiza la acción con **`に`** (o **`によって`** para creadores y autores famosos), manteniendo **`を`** en cualquier posesión afectada como `足を踏まれた` o `ケーキを食べられた`. Con esos dos hábitos bien afianzados, manejarás los trayectos en hora pico, las placas de museos y los elogios en el trabajo con total naturalidad.",
            ],
          },
          {
            title: "El trayecto de veinte minutos con peor suerte",
            location: "Kissaten Kohaku · 6:30 p. m.",
            lines: [
              {
                speaker: "Mika",
                en: "¡Uau, Leo, estás empapado hasta los huesos! ¿Qué rayos pasó?",
              },
              {
                speaker: "Leo",
                en: "¡Escucha esto! En el tren abarrotado un desconocido me pisó el pie, Y al salir de la estación me agarró la lluvia de repente… ¡hoy fue terrible!",
              },
              {
                speaker: "Kenji-san",
                en: "¡Jaja, qué racha de mala suerte! Aunque hace un rato escuché de Sato-san que al parecer Buchō te elogió en la reunión, ¿no?",
              },
              {
                speaker: "Leo",
                en: "¡Ah, sí! Por eso compré pastel de camino a casa… espera, el pastel que puse en la mesa… ¡puede que Mochi le haya dado una lamidita!",
              },
            ],
            punchline:
              "Mochi estaba sentada junto a la caja del pastel con una diminuta gotita de crema batida en la nariz: 100 % atrapada con las patas en la masa.",
          },
          {
            title: "Leyendo una placa histórica en Inokashira",
            location: "Parque Inokashira · La siguiente mañana soleada",
            lines: [
              {
                speaker: "Leo",
                en: "Oye Mika, ¡puedo leer este cartel del parque! Dice: «Este parque fue inaugurado hace más de cien años y hoy en día sigue siendo amado por muchas personas».",
              },
              {
                speaker: "Mika",
                en: "¡Ooh, estás leyendo las formas pasivas con soltura! Por cierto, el mes que viene me invitaron a la boda de mi prima. ¿Quieres venir también a la fiesta posterior, Leo?",
              },
              {
                speaker: "Leo",
                en: "¿Eh, en serio? ¡Sin duda me encantaría ir! ¡Ojalá esta vez no nos agarre la lluvia!",
              },
            ],
            punchline:
              "Desde trenes abarrotados hasta placas históricas de parques, la voz pasiva japonesa acaba de desbloquear una capa entera de expresión.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "voz pasiva",
        note: "Godan -aれる; Ichidan -られる; する → される; 来る → こられる",
      },
      {
        meaning: "quedar atrapado bajo la lluvia (pasiva de sufrimiento)",
        note: "¡La pasiva adversativa clásica #1 de Japón!",
      },
      {
        meaning: "que te pisen el pie",
        note: "La parte del cuerpo poseída conserva を; el culpable lleva に",
      },
      {
        meaning: "elogiar / ser elogiado",
        note: "部長にほめられました",
      },
      {
        meaning: "regañar / ser regañado",
        note: "Godan る → 叱られる",
      },
      {
        meaning: "invitar / ser invitado (evento formal)",
        note: "結婚式に招待された",
      },
      {
        meaning: "tren abarrotado de hora pico",
        note: "満員 (capacidad completa) + 電車 (tren)",
      },
      {
        meaning: "terrible, desastroso, espantoso (día / experiencia)",
        note: "今日は散々だった = ¡Hoy fue un día fatal!",
      },
      {
        meaning: "desgracia, mala suerte, contratiempo",
        note: "それは災難だったね = ¡Qué mala suerte!",
      },
      {
        meaning: "por [creador / autor / inventor]",
        note: "Se usa en pasivas formales para obras creadas",
      },
    ],
    miniChecks: {
      "l71-check-godan-pass": {
        prompt: "¿Cuál es la forma pasiva del verbo Godan 踏む (ふむ — «pisar»)?",
        choices: ["踏めれる", "踏まれる", "踏られる", "踏みれる"],
        explanation:
          "Los verbos Godan cambian la -u final a la columna -a + れる: 踏む (mu) → 踏まれる (mareru).",
      },
      "l71-check-rain": {
        prompt:
          "¿Cómo dices con naturalidad «De camino a casa me agarró la lluvia» usando la pasiva de sufrimiento?",
        choices: [
          "帰り道、雨を降られました。",
          "帰り道、雨に降られました。",
          "帰り道、雨で降られました。",
          "帰り道、雨が降りましたられました。",
        ],
        explanation:
          "En las oraciones pasivas, el agente o causa (雨) siempre se marca con に: 雨に降られました.",
      },
      "l71-check-suru-pass": {
        prompt: "¿Cómo dices «Me invitaron (招待する) a la fiesta»?",
        choices: [
          "パーティーに招待しられました。",
          "パーティーに招待されました。",
          "パーティーに招待すられました。",
          "パーティーに招待せられました。",
        ],
        explanation:
          "El verbo irregular する se convierte en される en voz pasiva: 招待されました.",
      },
      "l71-check-possessed": {
        prompt: "¿Qué oración dice correctamente «Mi hermana menor se comió mi pastel»?",
        choices: [
          "妹をケーキに食べられました。",
          "妹にケーキを食べられました。",
          "妹がケーキに食べられました。",
          "妹にケーキが食べられました。",
        ],
        explanation:
          "La culpable lleva に (妹に) y el objeto afectado conserva を (ケーキを): 妹にケーキを食べられました.",
      },
    },
    takeaway:
      "Construye verbos pasivos en japonés con limpieza (Godan -aれる, Ichidan -られる, する→される, 来る→こられる, marcando al agente con に) para manejar tanto pasivas directas (部長にほめられた, 招待された) como la expresiva pasiva de sufrimiento de Japón (雨に降られた, 足を踏まれた) cada vez que la vida te lance una sorpresa, usando によって para creadores y autores históricos, y distinguiendo al instante la pasiva Ichidan de la potencial al detectar la partícula に del culpable cada vez que leas o escuches japonés.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practicar la forma pasiva en todos los grupos verbales",
        reason: "Practica Godan -aれる e Ichidan -られる hasta que fluyan en automático.",
      },
      {
        name: "文解き · Fumitoki",
        action: "Inspeccionar las partículas pasivas に y を en contexto",
        reason: "Observa cómo las pasivas directas y de sufrimiento organizan oraciones japonesas reales.",
      },
    ],
  },

  "causative-and-causative-passive-n4": {
    status: "draft",
    hook: {
      setting:
        "11:15 a. m. · Un parque de barbacoas junto al río al oeste de Tokio, donde Leo se ofreció como voluntario para ayudar a organizar la salida de la oficina",
      text: "¡Ofrecerse de voluntario para la barbacoa de verano de la oficina pone a Leo en AMBOS extremos de la **forma causativa (`使役形`)** japonesa en una sola tarde! Primero le pide cortésmente a Buchō Takahashi: **`私に準備をさせてください`** («Por favor, **déjeme** encargarme de los preparativos»). Diez minutos después, Sato-san lo pone alegremente a cargar una bolsa de diez kilos de carbón cuesta arriba, dejando a Leo quejándose con Mika: **`重い炭を運ばせられたよ！`** («¡**Me hicieron** cargar carbón pesado!»). Hoy dominamos los tres pasos con claridad: **causativa (`させる` — hacer que / dejar que)**, permiso cortés **`〜させてください`** y **causativa-pasiva (`させられる` — ser obligado a hacer)**.",
    },
    sections: {
      "causative-conjugation": {
        heading: "Hacer que vs. dejar que: construir la forma causativa (させる / せる)",
        blocks: [
          {
            paragraphs: [
              "Igual que los verbos en pasiva, **todo verbo causativo se convierte en un verbo Ichidan regular** (`食べさせる` → `食べさせます / 食べさせた`) y usa exactamente la misma **columna `-a`** en los verbos Godan.",
              "Aprende las tres recetas limpias:\n1. **Verbos Godan**: cambia la **`-u` final a `-a`** (la **`う`** sola → **`わ`**) + **`せる`**.\n   • `行く` → **`行かせる`**, `飲む` → **`飲ませる`**, `運ぶ` → **`運ばせる`**, `買う` → **`買わせる`**, `待つ` → **`待たせる`** (`お待たせしました！` — «¡Disculpe por haberlo hecho esperar!». ¡Lo has escuchado en todas partes!).\n2. **Verbos Ichidan**: quita `る` y añade **`させる`**.\n   • `食べる` → **`食べさせる`**, `見る` → **`見させる`**, `休む` es Godan (`休ませる`); `寝る` → **`寝させる`**.\n3. **Verbos irregulares**:\n   • `する` → **`させる`** (`勉強させる`)\n   • `来る (くる)` → **`来させる (こさせる)`**.",
              "Ahora viene el detalle más genial: ¡el **MISMO verbo causativo significa TANTO «HACER que alguien haga» COMO «DEJAR que alguien haga»**! El contexto te dice cuál es —y presta atención a las partículas:\n• Con un **verbo transitivo** (ya tiene `を`), la persona a la que haces o dejas actuar lleva **`に`**: **`母は弟に野菜を食べさせた`** («Mamá *hizo* que mi hermano menor comiera verduras»), **`部長は私に休みを取らせてくれた`** («¡Buchō amablemente me *dejó* tomar un día libre!»).\n• Con un **verbo intransitivo** (sin `を`), **`を`** tiende a significar *hacer* (`子供を泣かせた` — hizo llorar al niño), mientras que **`に`** tiende a significar *dejar* (`子供に自由に遊ばせた` — dejó jugar libremente al niño).",
            ],
          },
          {
            title: "Hacer que y dejar que con la forma causativa",
            items: [
              {
                en: "¡Disculpe por haberlo hecho esperar! Empecemos de inmediato.",
                literal: "Honoríficamente hice-esperar! De-inmediato empecemos.",
                note: "¡Saludo cotidiano de Tokio construido directamente desde 待つ → 待たせる!",
              },
              {
                en: "Mi mamá hace que mi hermano menor limpie su cuarto todos los días.",
                literal: "Mamá todos-los-días, hermano-menor-a cuarto limpiar-hace.",
              },
              {
                en: "¡Buchō amablemente me dejó elegir mi proyecto favorito!",
                literal: "Jefe a-mí favorito proyecto elegir-dejó-para-mí.",
                note: "¡Añadir てくれる deja clarísimo el sentido de «amablemente me DEJÓ hacer ~»!",
              },
            ],
          },
        ],
      },
      "polite-permission-sasete-kudasai": {
        heading: "Permiso cortés y proactivo: 〜させてください / 〜させていただけませんか",
        blocks: [
          {
            paragraphs: [
              "Aquí tienes la frase más útil del mundo real para la oficina y la vida diaria de todo el capítulo causativo: pon el causativo en **forma `て` + `ください`** (o el extra cortés **`ていただけませんか`**) para decir **«¡Por favor, déjeme hacer V!»**.",
              "• **`私にやらせてください！`** («¡Por favor, déjeme hacerlo a mí!»)\n• **`少し考えさせてください`** («Por favor, déjeme pensarlo un poco.»)\n• **`今日は少し早めに帰らせていただけませんか`** («¿Podría amablemente dejarme ir a casa un poco más temprano hoy?»)\n• **`自己紹介をさせてください`** («Por favor, permítame presentarme.»)",
              "Fíjate por qué **`〜させてください`** suena diez veces más atento y profesional en Japón que un simple `帰ってもいいですか`: te colocas con humildad pidiendo el generoso permiso del oyente, ¡lo que lo convierte en un arma secreta en oficinas, entrevistas y conversaciones corteses!",
            ],
          },
          {
            title: "No uses el causativo directamente con jefes como «hacer que usted haga» — ¡usa 〜させてください para «déjeme a MÍ hacer»!",
            wrong: {
              literal: "¡Suena como «OBLIGARÉ al jefe de departamento a leer este folleto»!",
            },
            right: {
              en: "Le pediré amablemente a Buchō que lea este folleto. (O: Por favor, déjeme explicarlo.)",
            },
            explanation:
              "El causativo «hacer que alguien haga» es estrictamente de arriba hacia abajo (padre→hijo, jefe→empleado). Hacia superiores, usa el causativo SOLO para pedir permiso para TI mismo: 〜させてください («Por favor, déjeme…»).",
          },
        ],
      },
      "causative-passive-saserareru": {
        heading: "Que te hagan hacer algo: causativa-pasiva (させられる / される)",
        blocks: [
          {
            paragraphs: [
              "Ahora combina la Lección 71 (**Pasiva**) + la Lección 72 (**Causativa**) en una herramienta expresiva y divertidísima: la **causativa-pasiva (`使役受身形`)** = **«ser OBLIGADO / HECHO hacer V (¡contra tu voluntad!)»**.",
              "Su formación es súper lógica: literalmente tomas el causativo (`食べさせる`, `運ばせる`) y lo pasas a pasiva (`食べさせられる`, `運ばせられる`). Y aún mejor: para **la mayoría de los verbos Godan** (¡excepto los terminados en `-す`!), los hablantes nativos casi siempre usan una **forma corta y ágil: columna `-a` + `される`**.\n• **Ichidan**: quita `る` + **`させられる`** (`食べる` → **`食べさせられる`** — ser obligado a comer)\n• **Irregulares**: `する` → **`させられる`** (`残業させられた` — ¡me hicieron trabajar horas extra!), `来る` → **`来させられる (こさせられる)`**\n• **Godan (¡forma corta!)**: columna `-a` + **`される`** (`待つ` → **`待たされる`** — ¡hacerte esperar!, `運ぶ` → **`運ばされる`** — ¡hacerte cargar!, `飲む` → **`飲まされる`** — ¡hacerte beber!, `買う` → **`買わされる`** — ¡hacerte comprar!). *(¡Los verbos Godan terminados en `-す` como `話す` conservan la forma completa **`話させられる`** para no repetir `ささ`!)*",
              "Escucha con qué viveza captura cualquier queja a regañadientes de la vida: **`一時間も待たされたよ！`** («¡Me hicieron esperar toda una hora!»), **`子供のころ、毎日ピアノを練習させられた`** («¡De niño me hacían practicar piano todos los días!»).",
            ],
          },
          {
            title: "El cortés 〜させてください y la causativa-pasiva a regañadientes (〜させられる)",
            items: [
              {
                en: "Disculpe, ¿podría por favor dejarme pensarlo un momento?",
                literal: "Disculpe, un-poco pensar-dejar-podría-recibir?",
              },
              {
                en: "Cuando era niño, mi mamá me hacía comer pimientos verdes que odiaba.",
                literal: "Niño-de época, mamá-por odiados pimientos-verdes fui-hecho-comer.",
              },
              {
                en: "Como era un local popular, ¡nos hicieron esperar afuera toda una hora!",
                literal: "Popular local-era-porque, afuera-en 1-hora-incluso fuimos-hechos-esperar!",
                note: "Causativa-pasiva corta Godan: 待たせられる → 待たされる.",
              },
            ],
          },
          {
            title: "Hoja de referencia de la familia causativa",
            body: "• **Hacer / dejar**: Godan `-aせる`, Ichidan `-させる`, `する→させる`, `来る→こさせる`\n• **Cortés «Por favor, déjeme»**: `〜させてください` / `〜させていただけませんか`\n• **Ser obligado a (a regañadientes)**: Ichidan `-させられる`, `する→させられる`, Godan corta **`-aされる`** (`待たされる`, `運ばされる`)",
          },
        ],
      },
      "office-summer-bbq-scene": {
        heading: "Sobrevivir a la barbacoa de verano de la oficina",
        blocks: [
          {
            paragraphs: [
              "Acompaña a Leo, Buchō Takahashi, Sato-san y Mika al césped de barbacoas del río Tama, viendo cómo `させてください`, `させてくれる` y `運ばされた` convierten una salida soleada de equipo en una clase magistral inolvidable de N4.",
              "Antes de que se encienda el carbón, ¡fija un pequeño detalle que hace que la conjugación **causativa-pasiva** sea 100 % libre de estrés! Recuerda por qué a los verbos Godan (excepto los terminados en `-す`) les encanta la forma corta y ágil **`-aされる`** (`待たされる`, `運ばされる`, `買わされる`, `飲まされる`, `書かされる`, `行かされる`): decir la forma completa `待たせられる` o `運ばせられる` es completamente gramatical, pero es un trabalenguas de sílabas `せら`, así que en el habla cotidiana el 95 % de los hablantes japoneses lo acorta directamente a **`待たされる`** y **`運ばされる`**. Solo los verbos Godan terminados en **`-す`** (`話す` → `話させられる`, `出す` → `出させられる`) conservan la forma completa para no tropezar con *hanasasareru*.",
              "Y tómate un segundo para apreciar cómo el cortés **`〜させてください`** (y el extra cortés **`〜させていただけませんか`**) eleva tu japonés laboral de la noche a la mañana. Ya sea ofreciéndote para una tarea (`ぜひ私にやらせてください！`), pidiendo un momento para pensar (`少し考えさせてください`) o solicitando salir temprano (`早めに帰らせていただけませんか`), pedirle a alguien que te *deje* hacer algo es uno de los hábitos más respetuosos y proactivos de la cultura laboral japonesa. Mantén bien separadas en tu mente las tres marchas del causativo —**`〜させる`** para «hacer / dejar» (¡añadiendo **`〜てくれる`** cuando alguien amablemente te deja hacer algo!), **`〜させてください / 〜させていただけませんか`** para el permiso cortés y proactivo, y **`〜させられる`** (Godan corta **`-aされる`**) para historias a regañadientes de «me hicieron hacer»— y te desenvolverás con total soltura desde barbacoas de verano y recuerdos familiares hasta salas de juntas en Tokio.",
            ],
          },
          {
            title: "Ofreciéndose de voluntario para la parrilla",
            location: "Parque de barbacoas del río Tama · Sábado soleado por la mañana",
            lines: [
              {
                speaker: "Leo",
                en: "¡Buenos días, Buchō! ¡Hoy por favor déjeme a mí encargarme de la parrilla del yakisoba!",
              },
              {
                speaker: "Buchō Takahashi",
                en: "¡Ooh, qué confiable! Entonces te lo encargo, Leo. Ah, ¿le digo a Sato que te ayude a encender el fuego?",
              },
              {
                speaker: "Sato-san",
                en: "¡Déjemelo a mí! Leo, primero llevemos este carbón hasta aquella mesa.",
              },
              {
                speaker: "Leo (sonriendo nervioso)",
                en: "¡S-sí! ¡Pesa más de lo que pensaba…!",
              },
            ],
            punchline:
              "Leo se ofreció para el yakisoba… y de inmediato se ganó una rutina sorpresa de brazos cargando carbón.",
          },
          {
            title: "Resumiendo la barbacoa con café helado",
            location: "Kissaten Kohaku · Domingo por la tarde",
            lines: [
              {
                speaker: "Mika",
                en: "¿Cómo estuvo ayer la barbacoa de la empresa? ¿Estuvo divertida?",
              },
              {
                speaker: "Leo",
                en: "¡Estuvo súper divertida! ¡Aunque al principio Sato-san me hizo cargar dos bolsas enteras de carbón pesado y tengo agujetas!",
              },
              {
                speaker: "Mika",
                en: "¡Ajaja! Aun así, Buchō te dejó cocinar el yakisoba, ¿verdad? ¿Todos dijeron que estaba delicioso?",
              },
              {
                speaker: "Leo",
                en: "¡Sí! Dijeron «El año que viene volvamos a encargárselo a Leo». ¡Ojalá el año que viene nos dejen organizarla en una temporada un poco más fresca!",
              },
            ],
            punchline:
              "Causativo, el cortés させてください y el causativo-pasivo 運ばされた: todos conquistados en una tarde de verano entre humo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "forma causativa («hacer / dejar que alguien haga ~»)",
        note: "Godan -aせる; Ichidan -させる; する → させる; 来る → こさせる",
      },
      {
        meaning: "Por favor, déjeme hacer ~",
        note: "Extra cortés: 〜させていただけませんか",
      },
      {
        meaning: "causativa-pasiva («ser obligado / hecho hacer ~»)",
        note: "Forma corta Godan: -aされる (待たされる, 運ばされる)",
      },
      {
        meaning: "¡Disculpe por haberlo hecho esperar!",
        note: "Causativo cortés de 待つ",
      },
      {
        meaning: "carbón",
        note: "Básico de barbacoa",
      },
      {
        meaning: "encender el fuego (parrilla / fogata)",
        note: "火 (fuego) + 起こし (encendido)",
      },
      {
        meaning: "dolor muscular, agujetas",
        note: "筋肉 (músculo) + 痛 (dolor)",
      },
      {
        meaning: "confiable, seguro, tranquilizador",
        note: "¡Gran cumplido laboral!",
      },
      {
        meaning: "autopresentación",
        note: "自己紹介をさせてください",
      },
      {
        meaning: "celebrar, organizar (un evento)",
        note: "イベントを開催する",
      },
    ],
    miniChecks: {
      "l72-check-causative-godan": {
        prompt:
          "¿Cuál es la forma causativa («hacer/dejar beber») del verbo Godan 飲む (のむ)?",
        choices: ["飲ませる", "飲みさせる", "飲める", "飲まれる"],
        explanation:
          "Los verbos Godan cambian la -u final a la columna -a + せる: 飲む (mu) → 飲ませる (maseru).",
      },
      "l72-check-sasetekudasai": {
        prompt:
          "¿Cómo dices cortésmente «Por favor, déjeme pensarlo (考える — Ichidan) un momento»?",
        choices: [
          "少し考えらせてください。",
          "少し考えさせてください。",
          "少し考えせてください。",
          "少し考えられてください。",
        ],
        explanation:
          "Los verbos Ichidan quitan る y añaden させる → forma て: 考えさせてください.",
      },
      "l72-check-caus-pass": {
        prompt:
          "¿Qué oración significa «Me hicieron esperar (待つ) dos horas» usando la forma corta natural de la causativa-pasiva Godan?",
        choices: [
          "二時間も待たせました！",
          "二時間も待たされました！",
          "二時間も待たれました！",
          "二時間も待てられました！",
        ],
        explanation:
          "La causativa-pasiva corta Godan cambia a la columna -a + される: 待つ → 待たされる → 待たされました!",
      },
      "l72-check-make-vs-let": {
        prompt:
          "¿Qué hace que 部長は私に休ませてくれました signifique claramente «amablemente me DEJÓ descansar» (y no «me obligó»)?",
        choices: [
          "Porque 休む es un verbo irregular.",
          "Porque 〜てくれました expresa gratitud por un favor amable («amablemente me dejó»).",
          "Porque 部長 está marcado con に.",
          "Porque los verbos causativos nunca significan «obligar / hacer que».",
        ],
        explanation:
          "Combinar el causativo con 〜てくれる indica un permiso agradecido («amablemente me dejó hacer ~»).",
      },
    },
    takeaway:
      "Domina con claridad las tres marchas del causativo: construye 〜させる / 〜せる (Godan -aせる, Ichidan -させる) tanto para «hacer» como para «dejar» (usando 〜てくれる para el agradecido «amablemente me dejó»), pide permiso con elegancia mediante 〜させてください / 〜させていただけませんか y desahógate sobre tareas a regañadientes con la causativa-pasiva 〜させられる (Godan corta 〜aされる, conservando 〜させられる completo solo en verbos terminados en -す como 話させられる), recordando nunca dirigir causativos de arriba hacia abajo («hacer que usted haga») a jefes o desconocidos, y usando 〜させてください cada vez que pidas cortésmente tomar la iniciativa en el trabajo o con amigos por todo Tokio, ya sea asando yakisoba o presentando ideas nuevas en la oficina.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practicar las formas causativa y causativa-pasiva",
        reason: "Practica Godan -aせる / -aされる e Ichidan -させる / -させられる lado a lado.",
      },
      {
        name: "活用 · Katsuyō",
        action: "Comparar tablas de verbos en pasiva vs. causativa",
        reason: "Revisa filas completas de conjugación para verbos delicados como 待つ, 運ぶ, する y 来る.",
      },
    ],
  },
};

export const WRAP_UPS_71_72 = {
  "passive-voice-n4":
    "Forma la pasiva con 〜れる para verbos Godan y 〜られる para verbos Ichidan; する pasa a される y 来る pasa a 来られる. El agente suele marcarse con に. El japonés también usa pasivas indirectas para expresar que uno se vio afectado negativamente, como en 雨に降られた.",
  "causative-and-causative-passive-n4":
    "El causativo puede expresar hacer que o dejar que alguien haga algo: los verbos Godan usan la fila -a más せる y los Ichidan usan させる. 〜させてください pide permiso para actuar. La causativa-pasiva, como 食べさせられる, expresa que te hicieron hacer algo.",
};

export const MEDIA_71_72 = {
  "passive-voice-n4.hero": {
    alt: "Leo baja de un tren abarrotado en medio de un aguacero repentino y revisa su tenis empapado en el andén de la estación",
    caption: "Alguien le pisó el zapato (踏まれた) y luego le cayó la lluvia encima (降られた): la voz pasiva desde la desafortunada perspectiva de Leo.",
  },
  "passive-voice-n4.section.passive-conjugation": {
    alt: "Una bicicleta junto a una cerca reparada y un taller",
    caption: "Construir la forma pasiva (受身形) en los tres grupos de verbos",
  },
  "passive-voice-n4.section.suffering-passive": {
    alt: "Un joven queda atrapado en una tormenta de lluvia en una calle concurrida",
    caption: "La famosa «pasiva de sufrimiento» de Japón: 雨に降られた y 足を踏まれた",
  },
  "passive-voice-n4.section.passive-for-created-works": {
    alt: "Un edificio señorial junto al retrato de un arquitecto",
    caption: "Detalle extra N4: usar によって para creadores e inventores famosos",
  },
  "passive-voice-n4.section.chuo-line-rain-story": {
    alt: "Un joven viaja en un tren de cercanías abarrotado",
    caption: "Sobrevivir a la hora pico de la línea Chūō y al aguacero",
  },

  "causative-and-causative-passive-n4.hero": {
    alt: "Leo carga una pesada bolsa de carbón por una pendiente cubierta de césped mientras sus compañeros preparan una barbacoa de verano junto al río",
    caption: "Leo se ofrece a ayudar (させてください) y luego lo hacen cargar el carbón (させられる).",
  },
  "causative-and-causative-passive-n4.section.causative-conjugation": {
    alt: "Un supervisor habla con un colega que prepara verduras",
    caption: "Hacer que vs. dejar que: construir la forma causativa (させる / せる)",
  },
  "causative-and-causative-passive-n4.section.polite-permission-sasete-kudasai": {
    alt: "Un joven se ofrece a ayudar a sus colegas al aire libre",
    caption: "Permiso cortés y proactivo: 〜させてください / 〜させていただけませんか",
  },
  "causative-and-causative-passive-n4.section.causative-passive-saserareru": {
    alt: "Un joven atiende una barbacoa bajo la mirada de un supervisor",
    caption: "Que te hagan hacer algo: causativa-pasiva (させられる / される)",
  },
  "causative-and-causative-passive-n4.section.office-summer-bbq-scene": {
    alt: "Colegas comparten una barbacoa al aire libre",
    caption: "Sobrevivir a la barbacoa de verano de la oficina",
  },
};

export const META_71_72 = {
  "passive-voice-n4": {
    levelBadge: "JLPT N4",
    title: "Atrapado bajo la lluvia: introducción a la voz pasiva (受身形)",
    subtitle: "Construir la forma pasiva (-られる / -される), la pasiva directa y la «pasiva de sufrimiento» cotidiana del japonés",
    summary:
      "Quedar bajo la lluvia sin paraguas (雨に降られた) y que le quiten el asiento en la línea Chūō le presentan a Leo los verbos pasivos en japonés y por qué el japonés los usa para contratiempos personales.",
    focusPoints: [
      "Conjugación pasiva en verbos Ichidan, Godan e irregulares",
      "Pasiva directa (ほめられる・作られる)",
      "Bases de la pasiva adversativa / «de sufrimiento» (雨に降られた・踏まれた)",
    ],
  },
  "causative-and-causative-passive-n4": {
    levelBadge: "JLPT N4",
    title: "Hacer que, dejar que y que te hagan hacerlo (させる・させてください・させられる)",
    subtitle: "Conjugación causativa (hacer vs. dejar), permiso cortés (させてください) y causativa-pasiva (させられる)",
    summary:
      "Ofrecerse de voluntario para organizar la barbacoa de verano de la oficina pone a Leo en ambos extremos del causativo: pedir cortésmente «déjeme encargarme» (させてください) y quejarse de que lo hicieran cargar carbón (運ばせられた).",
    focusPoints: [
      "Forma causativa (させる): «hacer que alguien haga» vs. «dejar que alguien haga»",
      "Petición cortés de permiso: 〜させてください",
      "Causativa-pasiva (させられる): «que te hagan hacer»",
    ],
  },
};
