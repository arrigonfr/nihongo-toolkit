// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 19: always-sometimes-frequency
 * - Lesson 20: two-adjectives-judgmental-cat
 * - Lesson 21: adjectives-adverbs-becoming
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_19_21 = {
  "always-sometimes-frequency": {
    status: "draft",
    hook: {
      setting:
        "7:30 p. m. · Mesa del rincón en Kissaten Kohaku, donde el cuaderno nuevo «Plan de ejercicio 2026» de Leo está abierto",
      text: "En enero, Leo le dijo a Mika que iba a salir a trotar por el parque Inokashira *todas las mañanas* durante cuarenta y cinco minutos. A mediados de febrero, Mika revisa con amabilidad su progreso mientras toman hojicha helado. ¿Corre *siempre*? Bueno, no. ¿*A menudo*? Depende de qué tan generoso seas al definir «a menudo». ¿*Casi nunca*? No usemos palabras duras —aunque sus tenis para correr actualmente sirven como almohada de lujo para Mochi. Comparar los propósitos heroicos de Leo con sus hábitos semanales reales es la forma más fácil de dominar los adverbios de frecuencia en japonés —en especial el par tramposo (**あまり** y **ぜんぜん**) que *exige* un verbo negativo—, además de cómo estimar horas con **ごろ**, duraciones con **ぐらい** y rutinas como **週に二回**.",
    },
    sections: {
      "positive-frequency-ladder": {
        heading: "La escala de frecuencia: いつも, たいてい, よく y ときどき",
        blocks: [
          {
            paragraphs: [
              "Piensa en los adverbios de frecuencia japoneses como una perilla de volumen que baja del 100 % al 0 %. La mitad superior de la perilla se combina sin problemas con **verbos afirmativos** (`〜ます` / `〜ました`) y suele colocarse cerca del inicio de la oración o justo antes del verbo:",
              "• **いつも (100 % — siempre)**: `朝はいつもコーヒーを飲みます` («Por la mañana siempre tomo café».)\n• **たいてい (80 % — por lo general / casi siempre)**: `日曜日はたいてい家にいます` («Los domingos por lo general estoy en casa».)\n• **よく (65 % — a menudo / con frecuencia)**: `この喫茶店によく来ます` («Vengo a menudo a esta cafetería».)\n• **ときどき (35 % — a veces)**: `ときどき自炊します` («A veces cocino en casa».)\n• **たまに (15 % — de vez en cuando / ocasionalmente)**: `たまに映画を見ます` («De vez en cuando veo una película».)",
              "Un detalle rápido sobre **よく**: también puedes escuchar `よくわかります` («Entiendo *bien*») o `よく寝ました` («Dormí *bien*»). ¡Es exactamente la misma palabra! Antes de un hábito o acción repetida, `よく` significa «a menudo»; antes de verbos de habilidad, sueño o comprensión, significa «bien». El contexto siempre deja claro el significado.",
            ],
          },
          {
            title: "La mitad afirmativa de la escala de frecuencia",
            items: [
              {
                en: "Leo siempre se sienta en el mismo asiento.",
                literal: "Leo-san en-cuanto-a, siempre mismo asiento-en se-sienta.",
              },
              {
                en: "Los fines de semana por lo general paseo por el parque.",
                literal: "Fin-de-semana en-cuanto-a, por-lo-general parque-por paseo.",
              },
              {
                en: "Después del trabajo, a menudo platico con Mika.",
                literal: "Trabajo-de después-en, a-menudo Mika-san-con hablo.",
              },
              {
                en: "A veces como pan para el desayuno.",
                literal: "A-veces desayuno-para pan (objeto) como.",
              },
            ],
          },
        ],
      },
      "amari-zenzen-negative": {
        heading: "Los gemelos solo negativos: あまり〜ない y ぜんぜん〜ない",
        blocks: [
          {
            paragraphs: [
              "Ahora baja la perilla por debajo del 15 % y conoce a los dos favoritos del examen N5 que hacen tropezar a casi todos los estudiantes al menos una vez: **`あまり`** («no muy / no mucho / casi nunca») y **`ぜんぜん`** («para nada / en absoluto / nunca»).",
              "En otros idiomas, palabras como «raramente» o «rara vez» llevan el sentido negativo dentro del adverbio y dejan el verbo en afirmativo («*Rara vez* corro»). El japonés funciona al revés: **`あまり` y `ぜんぜん` son imanes que EXIGEN un verbo negativo o un adjetivo negativo al final de la oración**.",
              "• **`あまり + negativo`** = «no muy / no mucho / casi nunca»: `あまり運動しません` («No hago mucho ejercicio»), `あまり高くないです` («No es muy caro»).\n• **`ぜんぜん + negativo`** = «para nada / en absoluto / nunca»: `ぜんぜん走りません` («No corro en absoluto»), `ぜんぜん難しくないです` («No es nada difícil»).",
              "¡Fíjate también en lo cortés y suave que suena `あまり〜ない`! Si alguien te pregunta si te gusta el natto (soya fermentada) y no quieres sonar brusco, decir `あまり好きじゃないです` («No me gusta mucho») es diez veces más suave y natural en japonés que decir directamente `嫌いです` («Lo odio»).",
            ],
          },
          {
            title: "¡Nunca combines あまり ni ぜんぜん con un verbo afirmativo!",
            wrong: {
              literal: "Un verbo afirmativo choca con los adverbios de polaridad negativa あまり / ぜんぜん.",
            },
            right: {
              en: "Últimamente casi no hago ejercicio. No veo la televisión en absoluto.",
            },
            explanation:
              "En el japonés estándar (¡y en todos los exámenes JLPT!), あまり y ぜんぜん exigen una terminación negativa (〜ません / 〜ない / 〜くない / 〜じゃない). Aunque a veces escuches a hablantes nativos jóvenes decir de manera coloquial ぜんぜんおいしい («¡totalmente delicioso!»), eso es jerga moderna; para la gramática de N5 y el habla cortés, vincula siempre あまり y ぜんぜん con negativos.",
          },
          {
            title: "La gran auditoría de los propósitos de ejercicio",
            location: "Kissaten Kohaku · Mesa del rincón",
            lines: [
              {
                en: "Oye, Leo, ¿últimamente has estado trotando por la mañana?",
              },
              {
                en: "Mmm… ¡en enero corrí a menudo! Pero febrero es frío, así que no corro mucho.",
              },
              {
                en: "Sé sincero. ¿Cuántas veces corriste esta semana?",
              },
              {
                en: "…No he corrido nada. ¡Pero camino unos treinta minutos todos los días!",
              },
            ],
            punchline:
              "Mika miró las migajas de cruasán en el suéter de Leo y generosamente contó caminar a la panadería como ejercicio cardiovascular.",
          },
        ],
      },
      "goro-vs-gurai-and-per-period": {
        heading: "Hora aproximada (ごろ) frente a duración (ぐらい) y rutinas (週に二回)",
        blocks: [
          {
            paragraphs: [
              "Los seres humanos casi nunca vivimos con relojes atómicos: nos vemos «alrededor de las siete», estudiamos «unas dos horas» y vamos al gimnasio «dos veces por semana». El japonés divide «alrededor de / aproximadamente» en dos especialistas clarísimos para que nunca confundas un punto en el tiempo con una duración:",
              "1. **`ごろ` = alrededor de [un punto específico en el tiempo]**: Une `ごろ` directamente después de horas del reloj, fechas, meses o estaciones (`七時ごろ` — alrededor de las 7:00; `四月ごろ` — alrededor de abril). Nota que **`に` es opcional** después de `ごろ` (`七時ごろ帰ります` y `七時ごろに帰ります` son ambas naturales).",
              "2. **`ぐらい` (o `くらい`) = aproximadamente [una cantidad o duración]**: Une `ぐらい` después de duraciones, distancias, precios o cantidades (`三十分ぐらい` — unos 30 minutos; `二時間ぐらい` — unas 2 horas; `千円ぐらい` — unos 1,000 yenes). Para preguntar «¿cuánto tiempo / cuánto?», usa **`どのくらい`** (o `どのぐらい`): `駅までどのくらいかかりますか` («¿Aproximadamente cuánto tiempo toma llegar a la estación?»).",
              "Por último, ¿quieres describir una rutina semanal o mensual como «dos veces por semana» o «tres veces al mes»? Usa la fórmula ordenada **`[Periodo] に [Cantidad]`**: **`一週間に二回`** (o simplemente **`週に二回`** — dos veces por semana), **`一日に三回`** (tres veces al día), **`一か月に一回`** (una vez al mes). ¡Esa pequeña **`に`** significa «por»!",
              "Una pequeña regla de partículas que te ahorrará muchos tropiezos: **las duraciones (lapsos de tiempo) NO llevan `に` ni `を`**. En español decimos «Estudié *durante* dos horas», así que quienes aprenden japonés suelen intentar poner `に` después de `二時間`. En japonés, las duraciones flotan limpiamente justo antes del verbo sin ninguna partícula: `二時間勉強しました` («Estudié durante dos horas»), `三十分ぐらい歩きました` («Caminé unos treinta minutos»). Reserva el `に` puntual para las horas del reloj (`七時に`) y las frecuencias por periodo (`週に二回`), y deja las duraciones simples completamente libres de partículas.",
              "Observa también qué natural suena combinar `毎日` (todos los días), `毎週` (todas las semanas), `毎月` (todos los meses) y `毎年` (todos los años) con tu escala de frecuencia. Decir `毎週日曜日にたいてい公園へ行きます` («Todos los domingos por lo general voy al parque») le da a quien escucha tanto el día de referencia como el hábito real en una sola oración fluida.",
            ],
          },
          {
            title: "ごろ (punto en el tiempo), ぐらい (duración) y [Periodo] に [Cantidad]",
            items: [
              {
                en: "Todas las noches me acuesto alrededor de las 11:00.",
                literal: "Cada-noche once-en-punto-alrededor duermo.",
                note: "ごろ marca un *punto* aproximado en el reloj.",
              },
              {
                en: "Todos los días estudio japonés alrededor de una hora.",
                literal: "Cada-día una-hora-aproximadamente japonés (objeto) estudio.",
                note: "ぐらい marca una *duración* aproximada (¡nunca 一時間ごろ!).",
              },
              {
                en: "¿Aproximadamente cuánto tiempo toma desde tu casa hasta tu oficina?",
                literal: "Casa-desde empresa-hasta cuánto toma-?",
                note: "かかる significa «tomar / tardar (tiempo o dinero)».",
              },
              {
                en: "Voy a Kissaten Kohaku tres veces por semana.",
                literal: "Semana-por tres-veces, Kissaten Kohaku-a voy.",
              },
            ],
          },
          {
            title: "Regla sin confusión: ごろ = punto en el reloj, ぐらい = tramo en la regla",
            body: "Pregúntate: ¿puedo señalar esto en un reloj o en un calendario? Usa **ごろ** (`八時ごろ`, `火曜日ごろ`). ¿Estoy midiendo un *tramo* con un cronómetro, una regla o una billetera? Usa **ぐらい** (`二時間ぐらい`, `十分ぐらい`, `五百円ぐらい`).",
          },
        ],
      },
      "realistic-routine-scene": {
        heading: "Negociando un horario semanal realista",
        blocks: [
          {
            paragraphs: [
              "Observa cómo los adverbios de frecuencia, `ごろ`, `ぐらい` y `週に〜回` se combinan para pintar un retrato honesto y humano de la vida diaria. Mira cómo Leo y Mika arman una rutina de primavera mucho más realista —una que Mochi de verdad aprueba y que puedes usar palabra por palabra la próxima vez que alguien te pregunte en japonés por tus pasatiempos semanales, tu ritmo de estudio o tu racha de ejercicio.",
            ],
          },
          {
            title: "El horario realista de primavera",
            location: "Kissaten Kohaku · Hora de cierre",
            lines: [
              {
                en: "¡Muy bien, arreglemos el plan! En lugar de todos los días, voy a correr en el parque dos veces por semana.",
              },
              {
                en: "¡Eso sí suena sostenible! ¿Alrededor de qué hora vas a correr?",
              },
              {
                en: "Salgo alrededor de las 7:30 a. m. y corro unos veinte minutos. ¡Después de eso, a veces tomo café aquí!",
              },
              {
                en: "Jaja, creo que no será «a veces», Leo; por lo general vas a venir aquí todas las mañanas.",
              },
            ],
            punchline:
              "Dos semanas después, la racha de trote de Leo iba 2 de 4, pero su asistencia a Kissaten Kohaku seguía en un orgulloso 100 %.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "siempre",
        note: "Se combina con verbos afirmativos (¡no negativos!)",
      },
      {
        meaning: "por lo general, casi siempre",
        note: "Frecuencia aproximada del 80 %",
      },
      {
        meaning: "a menudo; bien",
        note: "Significa «a menudo» con hábitos y «bien» con habilidades/comprensión",
      },
      {
        meaning: "a veces",
        note: "También se escribe 時々",
      },
      {
        meaning: "ocasionalmente, de vez en cuando",
        note: "Menor frecuencia que ときどき",
      },
      {
        meaning: "no muy, no mucho, casi nunca",
        note: "Exige una terminación negativa",
      },
      {
        meaning: "para nada, en absoluto, nunca",
        note: "También se escribe 全然; exige una terminación negativa en japonés estándar",
      },
      {
        meaning: "alrededor de [punto en el tiempo]",
        note: "Se usa para horas del reloj, fechas y meses (七時ごろ)",
      },
      {
        meaning: "aproximadamente [duración/cantidad] / cuánto tiempo",
        note: "Se usa para lapsos y cantidades (一時間ぐらい)",
      },
      {
        meaning: "dos veces por semana",
        note: "[Periodo] に [Cantidad] expresa frecuencia por periodo",
      },
    ],
    miniChecks: {
      "l19-check-amari": {
        prompt: "¿Qué oración dice correctamente «No tomo mucho café»?",
        choices: [
          "あまりコーヒーを飲みます。",
          "あまりコーヒーを飲みません。",
          "いつもコーヒーを飲みません。",
          "よくコーヒーを飲みません。",
        ],
        explanation: "あまり («no mucho / casi nunca») exige una terminación verbal negativa: あまり飲みません.",
      },
      "l19-check-goro-gurai": {
        prompt: "Elige el par correcto para «Dormí unas 7 horas y me desperté alrededor de las 8:00».",
        choices: [
          "七時間ごろ寝て、八時ぐらい起きました。",
          "七時間ぐらい寝て、八時ごろ起きました。",
          "七時間ごろ寝て、八時ごろ起きました。",
          "七時間ぐらい寝て、八時ぐらい起きました。",
        ],
        explanation:
          "Una duración («7 horas») lleva ぐらい (七時間ぐらい), mientras que un punto en el reloj («8:00») lleva ごろ (八時ごろ).",
      },
      "l19-check-per-week": {
        prompt: "¿Cómo se dice «Voy al gimnasio tres veces por semana»?",
        choices: [
          "週で三回ジムに行きます。",
          "週を三回ジムに行きます。",
          "週に三回ジムに行きます。",
          "週から三回ジムに行きます。",
        ],
        explanation: "Usa [Periodo] に [Cantidad] para expresar «por periodo»: 週に三回 («tres veces por semana»).",
      },
      "l19-check-zenzen": {
        prompt: "¿Qué oración significa «El examen de hoy no fue nada difícil»?",
        choices: [
          "今日のテストはぜんぜん難しかったです。",
          "今日のテストはぜんぜん難しくなかったです。",
          "今日のテストはいつも難しくないです。",
          "今日のテストはときどき難しくなかったです。",
        ],
        explanation:
          "ぜんぜん se combina con un predicado negativo; en tiempo pasado, 難しくなかったです («no fue nada difícil»).",
      },
    },
    takeaway:
      "Usa いつも, たいてい, よく y ときどき con verbos afirmativos, y vincula siempre あまり y ぜんぜん con terminaciones negativas. Mantén ごろ (puntos en el reloj o calendario) separado de ぐらい (duraciones o cantidades), y describe cualquier hábito semanal o mensual con claridad mediante [Periodo] に [Cantidad] (週に二回).",
    practiceTools: [
      {
        action: "Practica adverbios y expresiones de tiempo N5",
        reason: "Fija los adverbios de frecuencia y las palabras de rutina diaria con repaso rápido.",
      },
      {
        action: "Analiza oraciones de hábitos en contexto",
        reason: "Observa cómo funcionan juntos los adverbios, ごろ/ぐらい y las terminaciones verbales negativas.",
      },
    ],
  },

  "two-adjectives-judgmental-cat": {
    status: "draft",
    hook: {
      setting:
        "2:15 p. m. · Alféizar soleado de Kissaten Kohaku, donde Mochi la gata calicó califica en silencio el japonés de Leo",
      text: "Leo quiere hacerle un cumplido a Mochi. Mira su brillante pelaje tricolor, su postura serena y el hecho de que la mitad de Kichijōji visita la cafetería solo para fotografiarla, y declara con orgullo: «もちはきれいです！きれい猫です！». Mochi parpadea despacio, gira 180 grados dándole la espalda y se baja del alféizar. ¿A qué se debe ese desaire felino? A que **きれい** termina en `-い` —¡pero en secreto es un **adjetivo-な** con bigote falso! Los adjetivos japoneses se dividen con claridad en dos familias distintas (**adjetivos-い** y **adjetivos-な**), y en cuanto aprendes cómo se conjuga cada familia y reconoces a los tres impostores famosos, describir cualquier cosa —desde un curry picante hasta una gata calicó criticona— se vuelve algo natural.",
    },
    sections: {
      "i-adjectives": {
        heading: "Familia 1: Adjetivos-い (los transformadores integrados)",
        blocks: [
          {
            paragraphs: [
              "Primero la buena noticia: los **adjetivos-い** son pequeños motores autónomos que se conjugan por sí solos —¡igual que los verbos! Todo adjetivo-い verdadero termina en el hiragana **`い`** (`おいしい` delicioso, `高い` caro/alto, `新しい` nuevo, `寒い` frío, `大きい` grande).",
              "Para colocar un adjetivo-い directamente **antes de un sustantivo**, no hagas nada en absoluto —solo ponlo delante: `おいしいコーヒー` («café delicioso»), `高い店` («una tienda cara»). Para terminar una oración cortés, solo agrega `です` (`このコーヒーはおいしいです`).",
              "Ahora observa qué limpiamente cambia todo adjetivo-い en los cuatro tiempos básicos —simplemente sustituyes la **`い`** final:\n• **Presente afirmativo**: conserva `い` + `です` → `高いです` (Es caro)\n• **Presente negativo**: quita `い`, agrega **`くないです`** → `高くないです` (No es caro)\n• **Pasado afirmativo**: quita `い`, agrega **`かったです`** → `高かったです` (Era / fue caro)\n• **Pasado negativo**: quita `い`, agrega **`くなかったです`** → `高くなかったです` (No era / no fue caro)",
              "¡Fíjate por qué **`です` en sí nunca cambia** con un adjetivo-い! Nunca digas `高いでした` ni `高いじゃないです`: el adjetivo-い ya lleva su propio pasado (`かった`) y su propio negativo (`くない`) por dentro, y `です` simplemente se sienta al final usando una corbata cortés.",
            ],
          },
          {
            title: "Un adjetivo-い en los cuatro tiempos (高い · Caro)",
            items: [
              {
                en: "Este pastel es caro.",
                literal: "Este pastel en-cuanto-a, caro es.",
              },
              {
                en: "Este pastel no es caro.",
                literal: "Este pastel en-cuanto-a, no-caro es.",
                note: "Equivalente aún más cortés: 高くありません (¡verás ambos!).",
              },
              {
                en: "El clima de ayer estuvo muy frío.",
                literal: "Ayer-de clima en-cuanto-a, muy fue-frío.",
              },
              {
                en: "El examen no fue muy difícil.",
                literal: "Examen en-cuanto-a, no-muy no-fue-difícil.",
                note: "¡Fíjate cómo あまり encaja limpiamente con el pasado negativo くなかったです!",
              },
            ],
          },
        ],
      },
      "na-adjectives": {
        heading: "Familia 2: Adjetivos-な (el escuadrón parecido a los sustantivos)",
        blocks: [
          {
            paragraphs: [
              "Los **adjetivos-な** (`静か` tranquilo, `元気` enérgico/sano, `便利` práctico/conveniente, `親切` amable, `暇` libre/desocupado, `好き` que gusta) son maravillosamente fáciles de conjugar —¡porque se comportan **100 % igual que los sustantivos**!",
              "Eso significa que ya conoces todos los tiempos de un adjetivo-な desde la Lección 11 (`です / じゃないです / でした / じゃなかったです`):\n• **Presente afirmativo**: `静かです` (Es tranquilo)\n• **Presente negativo**: `静かじゃないです` (o `静かではありません` — No es tranquilo)\n• **Pasado afirmativo**: `静かでした` (Era / estuvo tranquilo)\n• **Pasado negativo**: `静かじゃなかったです` (No era / no estuvo tranquilo)",
              "Entonces, ¿por qué se llaman **adjetivos-な**? Porque en el instante en que colocas uno directamente **antes de un sustantivo**, necesita la pequeña partícula pegamento **`な`** para sujetarse a ese sustantivo: **`静かな喫茶店`** («una cafetería tranquila»), **`親切な人`** («una persona amable»), **`便利な駅`** («una estación práctica»). Cuando va al final de una oración antes de `です`, el `な` se queda guardado en el bolsillo (`この喫茶店は静かです`, ¡nunca `静かなです`!).",
              "Piensa en qué limpiamente se conecta esto con la Lección 16: siempre que alguien te pregunte `どんな〜ですか` («¿Qué tipo de ~ es?»), simplemente respondes con un adjetivo-い directamente antes del sustantivo (`おいしい店です`) o con un adjetivo-な unido con `な` (`静かな店です`). Observa cómo ambas familias trabajan juntas sin esfuerzo una vez que tienes presente ese único interruptor de `な`.",
            ],
          },
          {
            title: "Adjetivos-な antes de un sustantivo (con な) frente al final (con です)",
            items: [
              {
                en: "Esta es una cafetería tranquila.",
                literal: "Aquí en-cuanto-a, tranquila-na cafetería es.",
                note: "な une 静か con el sustantivo 喫茶店.",
              },
              {
                en: "Ayer no estuvo muy tranquilo.",
                literal: "Ayer en-cuanto-a, no-muy tranquilo no-estuvo.",
              },
              {
                en: "Kichijōji es un barrio muy práctico.",
                literal: "Kichijōji en-cuanto-a, muy práctico-na barrio es.",
              },
              {
                en: "Kenji-san fue amable.",
                literal: "Kenji-san en-cuanto-a, amable fue.",
              },
            ],
          },
        ],
      },
      "impostors-and-ii": {
        heading: "Los tres impostores famosos y el irregular いい",
        blocks: [
          {
            paragraphs: [
              "¡Ahora resolvemos el rencor de Mochi! La mayoría de los adjetivos-な no terminan en `-い`, así que puedes reconocerlos desde la otra acera (`静か`, `元気`, `便利`, `親切`). Sin embargo, un pequeño escuadrón de **adjetivos-な impostores famosos** casualmente termina con el sonido `-い` —y engaña a todo principiante al menos una vez:",
              "• **`きれい` (bonito / limpio)** → `きれいな猫` (una gata bonita), `きれいじゃないです` (no está limpio)\n• **`有名 (ゆうめい)` (famoso)** → `有名な店` (una tienda famosa), `有名でした` (era famosa)\n• **`嫌い (きらい)` (que desagrada)** → `嫌いな食べ物` (comida que no gusta), `嫌いじゃないです` (no me desagrada)",
              "¿Por qué `きれい` y `有名` son en secreto adjetivos-な? Mira sus kanji: `綺麗` y `有名` son palabras compuestas de dos kanji cuya `い` final es solo parte de la pronunciación del kanji (`れい`, `めい`), *no* una cola suelta en hiragana. Siempre que una palabra sea un compuesto de dos kanji terminado en `-い`, apuesta por adjetivo-な.",
              "Y conoce al **único adjetivo-い irregular** de todo el idioma japonés: **`いい` (bueno)**. En presente afirmativo es `いいです` (`いい天気ですね` — «¡Qué buen clima!»). Sin embargo, en cuanto se conjuga en negativo o pasado, revela su raíz clásica original **`よい`**: **no es bueno = `よくないです`**, **fue bueno = `よかったです`**, **no fue bueno = `よくなかったです`**. ¡Nunca digas `いくないです` ni `いかったです`!",
              "También notarás en los diálogos de Mika y Kenji-san que entre amigos a menudo omiten `です` en el habla informal —y aquí va una regla de oro que distingue el japonés natural de los errores de manual: **¡nunca pegues `だ` a un adjetivo-い!** En habla informal, un adjetivo-な lleva `だ` (`静かだ！` — «¡Qué tranquilo!»; `きれいな猫だ！` — «¡Qué gata tan bonita!»), mientras que un adjetivo-い ya cierra la oración por sí solo (`おいしい！`, `寒かった！`, ¡nunca `おいしいだ！`). Mantener limpia esa distinción desde N5 hace que tanto tu japonés cortés como el informal suenen mucho más pulidos.",
            ],
          },
          {
            title: "El irregular いい (bueno) y el impostor きれい (bonito/limpio) lado a lado",
            items: [
              {
                en: "Hace buen clima hoy, ¿verdad?",
                literal: "Hoy en-cuanto-a, buen clima es-verdad.",
                note: "El presente afirmativo se mantiene en いい (antes de un sustantivo o de です).",
              },
              {
                en: "El clima no estuvo muy bueno ayer.",
                literal: "Ayer en-cuanto-a, no-muy clima no-fue-bueno.",
                note: "Todas las formas negativas y pasadas cambian a la raíz よ-: よくなかったです.",
              },
              {
                en: "La habitación nueva está muy limpia.",
                literal: "Nueva habitación en-cuanto-a, muy limpia es.",
                note: "きれい significa tanto «bonito/hermoso» como «limpio/ordenado» según el contexto.",
              },
              {
                en: "Esa cafetería es un poco estrecha, pero es muy tranquila.",
                literal: "Esa cafetería en-cuanto-a, un-poco estrecha es-pero, muy tranquila es.",
                note: "ちょっと suaviza con elegancia un adjetivo negativo antes de ですが («pero»).",
              },
            ],
          },
          {
            title: "¡No conjugues きれい ni いい de la forma equivocada!",
            wrong: {
              literal: "Falta な en el impostor きれい y la raíz es incorrecta en el irregular いい.",
            },
            right: {
              en: "¡Qué gata tan bonita! La película de ayer estuvo genial.",
            },
            explanation:
              "きれい es un adjetivo-な (きれいな猫 / きれいじゃないです), e いい cambia a よ- en todas sus formas conjugadas (よくないです, よかったです, よくなかったです).",
          },
          {
            title: "Subir o bajar la intensidad: とても・すごく・ちょっと・すこし",
            body: "Refuerza cualquier adjetivo con **とても** («muy» — cortés y versátil) o **すごく** («súper / realmente» — cálido y cotidiano). Suaviza una queja con cortesía usando **ちょっと** («un poco») o **すこし** («un poquito»): `この部屋はちょっと狭いです` («Esta habitación es un poco estrecha») suena mucho más amable que una queja directa.",
          },
        ],
      },
      "mochi-review-scene": {
        heading: "Recuperando la aprobación de Mochi",
        blocks: [
          {
            paragraphs: [
              "Armado con ambas familias de adjetivos, los tres impostores, el irregular `いい` y los intensificadores corteses, Leo tiene una segunda oportunidad para describir a la verdadera jefa de Kissaten Kohaku —y Mochi por fin le concede un ronroneo lento y digno.",
              "Antes de leer la revancha, guarda un secreto extra de N5 en el bolsillo: **`好き (すき)`** («que gusta») y **`嫌い (きらい)`** («que desagrada») *no* son verbos en japonés —¡son **adjetivos-な**! Por eso el japonés dice **`猫が好きです`** (literalmente «Los gatos son agradables» —¡usando **`が`** en vez de `を`!) y **`納豆はあまり好きじゃないです`** («El natto no me gusta mucho»). Tratar `好き` y `嫌い` como adjetivos-な explica tanto su partícula `が` como por qué se dice `好きな音楽` («música favorita») con `な` antes de un sustantivo. Cuando eso encaja, todo un rincón de la gramática japonesa cobra sentido.",
            ],
          },
          {
            title: "La segunda evaluación de desempeño felina",
            location: "Kissaten Kohaku · Alféizar soleado",
            lines: [
              {
                en: "¡Perdón, Mochi! De verdad eres una gata hermosa. Además, ¡eres una gata muy famosa en este barrio!",
              },
              {
                en: "¡Ajaja, esta vez tu な estuvo impecable! Me pregunto si a Mochi le gustó el juguete que compramos ayer.",
              },
              {
                en: "Al principio no tenía mucha energía, pero esta mañana se veía súper feliz. Fue un juguete realmente genial.",
              },
              {
                en: "¡Qué alivio! No era un juguete caro, así que me alegra que le guste.",
              },
            ],
            punchline:
              "Mochi le permitió a Leo exactamente tres caricias en la barbilla antes de volver a su siesta real —un 10 perfecto en gramática gatuna.",
          },
          {
            title: "Prueba rápida de sabor en la cafetería",
            location: "Kissaten Kohaku · Asientos de la barra",
            lines: [
              {
                en: "Aquí tienes mi nueva mezcla. ¿Qué tal está el sabor?",
              },
              {
                en: "¡Guau, está muy delicioso! No es muy amargo en absoluto.",
              },
              {
                en: "Sí, el aroma también está buenísimo, ¡y se siente un poco más dulce que el de ayer!",
              },
            ],
            punchline:
              "Ambas tazas quedaron vacías en cuatro minutos —el mayor cumplido que puede recibir cualquier maestro de kissaten.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "caro (o alto) / barato",
        note: "Adjetivos-い verdaderos",
      },
      {
        meaning: "nuevo / viejo (para cosas)",
        note: "No uses 古い para la edad de las personas",
      },
      {
        meaning: "tranquilo, silencioso",
        note: "Adjetivo-な: 静かな店 / 静かでした",
      },
      {
        meaning: "práctico, conveniente",
        note: "Opuesto: 不便 (ふべん, inconveniente)",
      },
      {
        meaning: "amable, servicial",
        note: "Adjetivo-な: 親切な人",
      },
      {
        meaning: "bonito, limpio",
        note: "Famoso adjetivo-な impostor (lleva な, ¡no きれくない!)",
      },
      {
        meaning: "famoso",
        note: "Famoso adjetivo-な impostor: 有名な店",
      },
      {
        meaning: "que desagrada, odiado",
        note: "Adjetivo-な impostor; opuesto de 好き (な)",
      },
      {
        meaning: "bueno",
        note: "Irregular: よくない, よかった, よくなかった",
      },
      {
        meaning: "muy / un poco, un poquito",
        note: "Adverbios de grado muy útiles antes de adjetivos",
      },
    ],
    miniChecks: {
      "l20-check-kirei": {
        prompt: "¿Cómo se dice «Este parque no está limpio» usando きれい?",
        choices: [
          "この公園はきれくないです。",
          "この公園はきれいじゃないです。",
          "この公園はきれなかったです。",
          "この公園はきれいなじゃないです。",
        ],
        explanation:
          "きれい es un adjetivo-な (no un adjetivo-い), así que se conjuga como un sustantivo: きれいじゃないです.",
      },
      "l20-check-ii-past": {
        prompt: "¿Cómo se dice «El clima de ayer estuvo bueno»?",
        choices: [
          "昨日の天気はいかったです。",
          "昨日の天気はいいでした。",
          "昨日の天気はよかったです。",
          "昨日の天気はよくなかったです。",
        ],
        explanation:
          "いい es irregular y siempre usa la raíz よ- en sus formas conjugadas: el pasado afirmativo es よかったです.",
      },
      "l20-check-i-past-neg": {
        prompt: "¿Qué oración significa «Esa película no fue interesante»?",
        choices: [
          "あの映画はおもしろいじゃなかったです。",
          "あの映画はおもしろくなかったです。",
          "あの映画はおもしろかったじゃないです。",
          "あの映画はおもしろくないでした。",
        ],
        explanation:
          "En los adjetivos-い, quita い y agrega くなかったです para el pasado negativo: おもしろくなかったです.",
      },
      "l20-check-yuumei-noun": {
        prompt: "Completa el espacio para «un restaurante famoso»: ___ レストラン",
        choices: ["有名", "有名の", "有名な", "有名い"],
        explanation:
          "有名 (ゆうめい) es un adjetivo-な impostor, así que necesita な directamente antes de un sustantivo: 有名なレストラン.",
      },
    },
    takeaway:
      "Los adjetivos-い transforman su propia terminación (〜い / 〜くない / 〜かった / 〜くなかった) y se colocan directamente antes de los sustantivos. Los adjetivos-な se conjugan igual que los sustantivos (です / じゃない / でした / じゃなかった) y agregan な antes de un sustantivo. Recuerda los tres impostores famosos (きれい, 有名, 嫌い) y el irregular いい → よ- (よくない・よかった), y podrás describir cualquier cosa en Japón con soltura.",
    practiceTools: [
      {
        action: "Consulta tablas de conjugación de adjetivos",
        reason: "Busca cualquier adjetivo-い o adjetivo-な para ver sus formas corteses e informales lado a lado.",
      },
      {
        action: "Practica los tiempos de adjetivos-い y adjetivos-な",
        reason: "Desarrolla memoria muscular automática para las formas 〜くない, 〜かった y 〜じゃなかった.",
      },
    ],
  },

  "adjectives-adverbs-becoming": {
    status: "draft",
    hook: {
      setting: "5:20 p. m. · Caminando junto al estanque del parque Inokashira mientras cae el atardecer de octubre",
      text: "Hace diez minutos era una tarde dorada de otoño; ahora el viento cambió de golpe y las orejas de Leo se están poniendo del color del toldo de un local de curry en Kichijōji. Hablando de curry, Mika acaba de llevarlos a una pequeña barra de especias donde Leo pidió con valentía «Nivel 5» —solo para descubrir que «un poco picante» y «demasiado picante para sentir mis cejas» son dos patrones gramaticales muy distintos. En esta lección, los adjetivos dejan de quedarse quietos en el estante y empiezan a *moverse*: se convierten en adverbios (`早く` rápido/temprano, `静かに` en silencio), se encadenan (`安くておいしい` barato y delicioso), expresan cambio con **`なる`** («volverse / ponerse») y señalan el exceso con **`すぎる`** («¡demasiado!»).",
    },
    sections: {
      "adjectives-to-adverbs": {
        heading: "Convertir adjetivos en adverbios: い → く y な → に",
        blocks: [
          {
            paragraphs: [
              "En muchos idiomas, convertir adjetivos en adverbios para describir *cómo* ocurre una acción tiene excepciones por todas partes («rápido» → «rápidamente», pero «bueno» → «bien»). El japonés rechaza ese caos. Todos los adjetivos del idioma se convierten en adverbios mediante uno de solo dos cambios limpios:",
              "• **Adjetivos-い**: cambia la **`い`** final por **`く`** → `早い` (temprano/rápido) → **`早く`** (temprano / rápido); `大きい` (grande) → **`大きく`** (en voz alta / a lo grande); el irregular `いい` → **`よく`** (¡bien!).\n• **Adjetivos-な**: cambia **`な`** por **`に`** → `静か` (tranquilo) → **`静かに`** (en silencio / tranquilamente); `きれい` (limpio/bonito) → **`きれいに`** (con pulcritud / limpiamente); `上手` (hábil) → **`上手に`** (con habilidad).",
              "Coloca ese adverbio justo antes de cualquier verbo y tus oraciones ganarán movimiento de inmediato: `早く帰ります` («Volveré temprano a casa»), `静かに話してください` («Por favor, habla en voz baja»), `部屋をきれいに掃除しました` («Limpié la habitación dejándola impecable»). ¡Fíjate también en que **`よく`** («bien») es literalmente el irregular `いい (よい)` con su chaqueta de adverbio `-く`!",
              "Hay un regalo cotidiano extra escondido en esta regla: cuando combinas `く` o `に` con **`する`** («hacer»), significa *hacer que algo se vuelva [adjetivo]* a propósito —como `テレビの音を小さくします` («Bajaré el volumen de la tele / lo haré más bajo») o `部屋をきれいにします` («Ordenaré / dejaré limpia la habitación»). Escucharás `〜くする` y `〜にする` constantemente en la vida real.",
            ],
          },
          {
            title: "Adverbios en movimiento (い → く / な → に)",
            items: [
              {
                en: "Mañana me despertaré temprano.",
                literal: "Mañana en-cuanto-a, temprano me-despierto.",
                note: "早い → 早く (adverbio de adjetivo-い).",
              },
              {
                en: "Por favor, habla en voz baja en la biblioteca.",
                literal: "Biblioteca-en-en-cuanto-a, tranquilamente habla-por-favor.",
                note: "静か → 静かに (adverbio de adjetivo-な).",
              },
              {
                en: "Leo, ¡escribes el hiragana con mucha pulcritud!",
                literal: "Leo-san en-cuanto-a, hiragana (objeto) limpiamente escribe-verdad.",
                note: "Recuerda: きれい es un adjetivo-な, así que su adverbio es きれいに (¡nunca きれく!).",
              },
              {
                en: "Por favor, habla un poco más despacio.",
                literal: "Más un-poco despacio habla-por-favor.",
                note: "ゆっくり ya es un adverbio por sí mismo: no necesita く ni に.",
              },
            ],
          },
        ],
      },
      "chaining-adjectives": {
        heading: "Encadenar adjetivos: 〜くて y 〜で",
        blocks: [
          {
            paragraphs: [
              "¿Y si una cafetería es *tanto* tranquila *como* práctica, o un tazón de ramen es *tanto* barato *como* delicioso? El instinto de principiante es meter `と` entre dos adjetivos (`安いとおいしい`). ¡Alto ahí! **`と` solo conecta sustantivos** (`パンとコーヒー`) —¡nunca adjetivos ni verbos!",
              "Para encadenar adjetivos con fluidez de un solo tirón, el japonés pone cada adjetivo no final en su **forma conectora** y deja solo el *último* adjetivo para llevar el tiempo (`です / でした`):\n• **Adjetivos-い**: quita **`い`** y agrega **`くて`** → `安くておいしいです` («Es barato y delicioso»); `大きくてきれいです` («Es grande y limpio»).\n• **Adjetivos-な (¡y sustantivos!)**: agrega **`で`** → `静かで便利です` («Es tranquilo y práctico»); `親切で元気な人です` («Es una persona amable y enérgica»).",
              "Observa dos reglas extra muy útiles: primero, el irregular `いい` se convierte en **`よくて`** (`広くて、場所もよくて、最高です` — «Es amplio, la ubicación también es buena, ¡es lo máximo!»). Segundo, puedes mezclar libremente un adjetivo-い y un adjetivo-な en la misma cadena: `この店は安くて静かです` («Esta tienda es barata y tranquila») o `この店は静かで安いです` («Esta tienda es tranquila y barata»). Solo mantén alineado el *tono*: une dos cualidades positivas (`安くておいしい`) o dos negativas (`高くてまずい`); si una es positiva y la otra negativa («caro *pero* delicioso»), usa **`が` / `けど`** en su lugar (`高いですが、おいしいです`).",
            ],
          },
          {
            title: "¡Nunca conectes dos adjetivos con と!",
            wrong: {
              literal: "Uso del conector de sustantivos と entre dos adjetivos (agramatical).",
            },
            right: {
              en: "Este curry es barato y delicioso.",
            },
            explanation:
              "と solo enlaza sustantivos (カレーとサラダ). Para enlazar adjetivos, usa 〜くて para adjetivos-い (安くて) y 〜で para adjetivos-な (静かで).",
          },
          {
            title: "Brisa de otoño en el parque Inokashira",
            location: "Parque Inokashira · Puente de madera sobre el estanque",
            lines: [
              {
                en: "¡Uau, de repente se puso frío! Y eso que hace una hora estaba templado.",
              },
              {
                en: "Bueno, es octubre. Además pronto va a oscurecer, ¿qué tal si comemos algo calientito?",
              },
              {
                en: "¡Buena idea! ¿Hay algún lugar barato y delicioso cerca?",
              },
              {
                en: "¡Sí hay! Un local de curry tranquilo y limpio. ¡Pero ten cuidado con el nivel de picante!",
              },
            ],
            punchline:
              "Leo prometió con total confianza que aguantaba «un poco picante», ignorando por completo la ceja levantada de advertencia de Mika.",
          },
        ],
      },
      "becoming-naru": {
        heading: "Describir cambios con なる: 〜くなる y 〜になる",
        blocks: [
          {
            paragraphs: [
              "La vida nunca se queda quieta: las estaciones se vuelven frías, el japonés se vuelve más fácil, los amigos se vuelven médicos y las cafeterías tranquilas de repente se llenan. Siempre que algo **se vuelve / llega a ser** un nuevo estado, el japonés combina las mismas formas adverbiales que acabas de aprender con el verbo godan **`なる` (なります — volverse / llegar a ser)**:",
              "• **Adjetivo-い**: quita `い` + **`くなる`** → `寒くなりました` («Se puso frío»); `日本語が上手になりました` (espera —`上手` es un adjetivo-な, ¡así que lleva `に`!); `大きくなりました` («Creció / se hizo más grande»); `よくなりました` («Mejoró»).\n• **Adjetivo-な**: agrega **`になる`** → `静かになりました` («Se volvió tranquilo»); `元気になりました` («Recuperé la energía / me mejoré»); `きれいになりました` («Quedó limpio»).\n• **Sustantivo**: agrega **`になる`** → `春になりました` («Llegó la primavera»); `医者になりたいです` («Quiero ser médico»); `二十五歳になりました` («Cumplí 25 años»).",
              "Mira la simetría: `く` + `なる` para adjetivos-い, y `に` + `なる` tanto para adjetivos-な como para sustantivos. Es exactamente la misma regla de los adverbios, solo conectada a `なる`.",
              "Un detalle sutil que hace que suenes natural de inmediato: `なる` siempre describe un **cambio natural, automático o gradual** («oscureció», «mi japonés mejoró», «llegó la primavera») —nunca una acción deliberada que alguien realizó sobre un objeto. Cuando *haces* intencionalmente que una habitación quede más limpia o bajas tú mismo el volumen, cambia `なる` por **`する`**: `部屋をきれいにする` («dejar limpia la habitación») frente a `部屋がきれいになる` («la habitación queda limpia»). ¡Fíjate en que `する` lleva `を` mientras que `なる` lleva `が`!",
            ],
          },
          {
            title: "Cambio natural con 〜くなる y 〜になる",
            items: [
              {
                en: "Llegó el atardecer y de repente se puso frío.",
                literal: "Atardecer-volviéndose, de-repente frío-se-volvió.",
              },
              {
                en: "Practicando todos los días, mi japonés mejoró.",
                literal: "Cada-día practicando, japonés (sujeto) hábil-se-volvió.",
                note: "上手 es un adjetivo-な, así que lleva になる.",
              },
              {
                en: "El mes que viene cumplo veintiséis años.",
                literal: "Próximo-mes, 26-años me-vuelvo.",
              },
              {
                en: "Mi resfriado mejoró.",
                literal: "Resfriado (sujeto) bueno-se-volvió.",
                note: "¡Irregular いい → よくなる!",
              },
            ],
          },
        ],
      },
      "too-much-sugiru": {
        heading: "Señalar el exceso con 〜すぎる («¡Demasiado!»)",
        blocks: [
          {
            paragraphs: [
              "Por último, conoce el sufijo de supervivencia más expresivo del japonés cotidiano: **`すぎる`** (cortés: **`すぎます`** — «demasiado / en exceso»). Cuando la comida está demasiado picante, una chaqueta es demasiado grande, un tren va demasiado lleno o simplemente comiste demasiado pastel, pega `すぎる` a la raíz:",
              "• **Adjetivo-い**: quita la **`い`** final + **`すぎる`** → `辛い` → **`辛すぎる`** («¡demasiado picante!»); `高い` → **`高すぎる`** («¡demasiado caro!»); irregular `いい` → **`よすぎる`** («¡demasiado bueno!»).\n• **Adjetivo-な**: raíz sola (sin `な`) + **`すぎる`** → `静か` → **`静かすぎる`** («¡demasiado silencioso!»); `簡単` → **`簡単すぎる`** («¡demasiado fácil!»).\n• **Verbo**: **raíz de `ます`** + **`すぎる`** → `食べます` → **`食べすぎました`** («¡Comí demasiado!»); `飲みます` → **`飲みすぎた`** («¡Bebí demasiado!»).",
              "Como **`すぎる` en sí es un verbo ichidan** (termina en `-いる`), una vez que lo unes, toda la palabra se conjuga limpiamente como `食べる`: `辛すぎます`, `辛すぎました`, `食べすぎないでください` («Por favor, no comas demasiado»). Nota también que `すぎる` casi siempre transmite un matiz de queja o exceso abrumador («¡demasiado picante para mi gusto!», «¡carísimo!»). Si algo está *maravillosamente* delicioso, usa `とてもおいしい` o `すごくおいしい` en vez de `おいしすぎる` (aunque los jóvenes sí dicen `おいしすぎる！` en broma para expresar «¡delicioso a un nivel ilegal!»).",
              "Junta las cuatro herramientas de esta lección y mira cuánto provecho acabas de sacar de los adjetivos que ya conocías. Con `早く` y `静かに`, puedes describir *cómo* se desarrollan las acciones. Con `安くておいしい` y `静かで便利`, puedes unir impresiones en una sola frase natural. Con `寒くなる` y `上手になる`, puedes narrar estaciones, avances y crecimiento personal. Y con `辛すぎる` y `食べすぎた`, puedes reaccionar como una persona real en el instante en que Tokio te sirva una montaña de curry o un reto de picante Nivel 5.",
            ],
          },
          {
            title: "Revisión rápida de raíces antes de すぎる",
            body: "• **Adj-い**: quita い → `暑すぎる` (demasiado caluroso), `重すぎる` (demasiado pesado), `よすぎる` (demasiado bueno)\n• **Adj-な**: raíz sola → `暇すぎる` (demasiado tiempo libre), `きれいすぎる` (demasiado limpio/bonito)\n• **Verbo**: raíz de ます → `働きすぎる` (trabajar demasiado), `寝すぎる` (dormir de más)",
          },
          {
            title: "El incidente del curry Nivel 5",
            location: "Pequeña barra de curry de especias · Cerca del parque Inokashira",
            lines: [
              {
                en: "¡Aaaah! ¡A-agua! ¡¡Este curry está DEMASIADO picante!!",
              },
              {
                en: "¡Ajaja, y eso que te lo advertí! Se te puso la cara roja. Mejor toma un poco de lassi.",
              },
              {
                en: "Uf… después de tomar el lassi me siento un poco mejor. ¡Pero el sabor de verdad estaba delicioso, así que me lo comí todo!",
              },
              {
                en: "¡Impresionante! Pero ten cuidado de no comer demasiado y que te duela el estómago.",
              },
            ],
            punchline:
              "Leo salió del local sudando feliz, jurando quedarse en el Nivel 2 la próxima vez —e inmediatamente pidió Nivel 3 una semana después.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "temprano; rápido",
        note: "Forma adverbial de 早い (はやい)",
      },
      {
        meaning: "en silencio, tranquilamente",
        note: "Forma adverbial de 静か (な)",
      },
      {
        meaning: "con pulcritud, limpiamente",
        note: "Forma adverbial del adjetivo-な impostor きれい",
      },
      {
        meaning: "de repente, repentinamente",
        note: "Forma adverbial de 急 (な)",
      },
      {
        meaning: "volverse, llegar a ser",
        note: "Se combina con adj-い + く (寒くなる) y adj-な/sustantivo + に (静かになる)",
      },
      {
        meaning: "demasiado, en exceso",
        note: "Se une a la raíz de adj-い, raíz de adj-な o raíz de ます de un verbo",
      },
      {
        meaning: "picante",
        note: "Mismo kanji que つらい (doloroso/duro), leído からい para el sabor",
      },
      {
        meaning: "cálido, templado (clima / comida y bebidas)",
        note: "暖 para el aire/clima, 温 para el tacto/comida",
      },
      {
        meaning: "oscuro / luminoso",
        note: "Par útil con なる: 暗くなる (oscurecer)",
      },
      {
        meaning: "comer demasiado",
        note: "Raíz de ます del verbo + すぎる (verbo ichidan)",
      },
    ],
    miniChecks: {
      "l21-check-adverb": {
        prompt: "¿Cómo se dice «Por favor, limpia tu habitación con pulcritud» usando きれい?",
        choices: [
          "部屋をきれく掃除してください。",
          "部屋をきれいに掃除してください。",
          "部屋をきれいな掃除してください。",
          "部屋をきれいで掃除してください。",
        ],
        explanation: "きれい es un adjetivo-な, así que su forma adverbial es きれいに (nunca きれく).",
      },
      "l21-check-chain": {
        prompt:
          "¿Qué oración encadena correctamente dos adjetivos para decir «Esta cafetería es tranquila y acogedora»?",
        choices: [
          "この喫茶店は静かと居心地がいいです。",
          "この喫茶店は静かくて居心地がいいです。",
          "この喫茶店は静かで居心地がいいです。",
          "この喫茶店は静かに居心地がいいです。",
        ],
        explanation:
          "Los adjetivos-な se encadenan con 〜で (静かで), mientras que los adjetivos-い se encadenan con 〜くて (安くて).",
      },
      "l21-check-naru": {
        prompt: "¿Cómo se dice «Hoy se puso cálido» usando 暖かい?",
        choices: [
          "今日は暖かになりました。",
          "今日は暖かくなりました。",
          "今日は暖かいになりました。",
          "今日は暖かくてなりました。",
        ],
        explanation: "Los adjetivos-い quitan い y agregan くなる antes de なる: 暖かくなりました.",
      },
      "l21-check-sugiru": {
        prompt: "¿Cómo se dice «Tomé demasiado café»?",
        choices: [
          "コーヒーを飲みすぎました。",
          "コーヒーを飲むすぎました。",
          "コーヒーを飲んですぎました。",
          "コーヒーを飲みくすぎました。",
        ],
        explanation: "すぎる se une a la raíz de ます de los verbos (飲み + すぎる → 飲みすぎました).",
      },
    },
    takeaway:
      "Convierte adjetivos en adverbios con い → く y な → に; encadénalos con 〜くて y 〜で (nunca と); expresa cambios con 〜くなる / 〜になる; y señala el exceso con 〜すぎる en raíces de adjetivos-い, raíces de adjetivos-な o raíces de ます de verbos. Con esos cuatro movimientos, tus descripciones cobran vida por completo.",
    practiceTools: [
      {
        action: "Practica raíces de adjetivos y formas adverbiales",
        reason: "Entrena el cambio rápido entre las formas く/くて de adjetivos-い y に/で de adjetivos-な.",
      },
      {
        action: "Analiza adjetivos encadenados y すぎる",
        reason: "Inspecciona oraciones reales que combinan 〜くて, 〜くなる y 〜すぎる.",
      },
    ],
  },
};

export const WRAP_UPS_19_21 = {
  "always-sometimes-frequency":
    "Entre los adverbios de frecuencia están いつも («siempre»), よく («a menudo») y ときどき («a veces»). En los patrones estándar enseñados aquí, あまり y ぜんぜん se combinan con un predicado negativo. ごろ indica una hora aproximada, mientras que ぐらい indica una duración o cantidad aproximada; 週に二回 significa «dos veces por semana».",
  "two-adjectives-judgmental-cat":
    "Los adjetivos-い cambian su terminación para las formas negativas y pasadas, como 〜くない y 〜かった. Los adjetivos-な usan な antes de un sustantivo y se conjugan con las formas de la cópula. El adjetivo いい es irregular: sus formas negativas y pasadas usan よ, como en よくない y よかった.",
  "adjectives-adverbs-becoming":
    "Convierte un adjetivo-い en adverbio con 〜く y un adjetivo-な con 〜に. Usa 〜くて o 〜で para conectar descripciones, 〜くなる o 〜になる para expresar cambio, y 〜すぎる después de la raíz correspondiente para decir que algo es excesivo.",
};

export const MEDIA_19_21 = {
  "always-sometimes-frequency.hero": {
    alt: "Leo recostado en su sofá con ropa deportiva comiendo papas fritas junto a una mancuerna empolvada y un calendario tachado mientras Mochi lo juzga desde el alféizar",
    caption: "Propósitos de gimnasio frente a la realidad: いつも, ときどき y los negativos あまり・ぜんぜん.",
  },
  "always-sometimes-frequency.section.positive-frequency-ladder": {
    alt: "Leo y Mika ordenan fichas de rutina desde hábitos diarios hasta actividades ocasionales",
    caption: "Las palabras de frecuencia ubican los hábitos en una escala de siempre a a veces.",
  },
  "always-sometimes-frequency.section.amari-zenzen-negative": {
    alt: "Leo rechaza su maleta de gimnasio la mayoría de los días, con un raro entrenamiento visible a lo lejos",
    caption: "あまり y ぜんぜん se combinan con un verbo negativo para describir baja frecuencia.",
  },
  "always-sometimes-frequency.section.goro-vs-gurai-and-per-period": {
    alt: "Leo compara una hora aproximada con una actividad larga y una rutina semanal que se repite",
    caption: "ごろ da una hora aproximada; ぐらい mide duración, y に puede contar una frecuencia por periodo.",
  },
  "always-sometimes-frequency.section.realistic-routine-scene": {
    alt: "Leo y Mika planean juntos una rutina semanal realista en una cafetería",
    caption: "Habla de frecuencia y duración mientras armas una rutina que sí puedas mantener.",
  },

  "two-adjectives-judgmental-cat.hero": {
    alt: "Mochi la gata calicó sentada con aire regio y mirada crítica sobre un muro soleado del jardín afuera de Kissaten Kohaku mientras Leo la dibuja y Mika se ríe",
    caption: "Una gata calicó criticona expone todas las trampas de adjetivos-い y adjetivos-な a la vez.",
  },
  "two-adjectives-judgmental-cat.section.i-adjectives": {
    alt: "Tres vistas de Leo sosteniendo una bebida mientras cambia de fría a tibia",
    caption: "Los adjetivos-い cambian sus terminaciones para formar descripciones negativas y pasadas.",
  },
  "two-adjectives-judgmental-cat.section.na-adjectives": {
    alt: "Leo y Mika describen un jardín hermoso y una cafetería usando una tarjeta ilustrada",
    caption: "Los adjetivos-な se conectan con sustantivos mediante な y usan です para enunciados corteses.",
  },
  "two-adjectives-judgmental-cat.section.impostors-and-ii": {
    alt: "Leo y Mika comparan tarjetas ilustradas de adjetivos y detectan formas engañosas",
    caption: "Presta atención a los adjetivos impostores comunes y a las formas irregulares de いい.",
  },
  "two-adjectives-judgmental-cat.section.mochi-review-scene": {
    alt: "Mochi se sienta orgullosa sobre un muro del jardín mientras Leo intenta ganarse su aprobación",
    caption: "Usa ambas familias de adjetivos para describir a Mochi y el mundo que la rodea.",
  },

  "adjectives-adverbs-becoming.hero": {
    alt: "Leo abanicándose la boca frente a un plato humeante de curry extra picante mientras Mika se ríe y le acerca un vaso de agua helada con hojas de otoño brillando afuera",
    caption: "De tardes frescas de otoño (寒くなる) a un curry demasiado picante (辛すぎる).",
  },
  "adjectives-adverbs-becoming.section.adjectives-to-adverbs": {
    alt: "Una secuencia de Leo caminando con cuidado por una cafetería",
    caption: "Los adjetivos-い cambian a く y los adjetivos-な a に para modificar verbos.",
  },
  "adjectives-adverbs-becoming.section.chaining-adjectives": {
    alt: "Leo observa un tazón de curry con ilustraciones coloridas de sus cualidades",
    caption: "Une varias descripciones con adjetivos mediante 〜くて o 〜で.",
  },
  "adjectives-adverbs-becoming.section.becoming-naru": {
    alt: "Leo y Mika caminan por el parque mientras una tarde fresca se vuelve más cálida y luminosa",
    caption: "Usa なる para describir el cambio hacia un nuevo estado o cualidad.",
  },
  "adjectives-adverbs-becoming.section.too-much-sugiru": {
    alt: "Leo reacciona a un curry muy picante mientras Mika se ríe y le ofrece agua",
    caption: "すぎる señala que una acción o cualidad es excesiva.",
  },
};

export const META_19_21 = {
  "always-sometimes-frequency": {
    levelBadge: "JLPT N5",
    title: "Siempre, a veces, casi nunca: frecuencia y duración",
    subtitle: "Adverbios de frecuencia (いつも・あまり・ぜんぜん), ごろ frente a ぐらい y cómo expresar rutinas",
    summary:
      "Comparar los ambiciosos propósitos de gimnasio de Leo con sus hábitos semanales reales aclara いつも, よく, ときどき, los negativos あまり/ぜんぜん, los aproximados ごろ frente a ぐらい y 週に二回.",
    focusPoints: [
      "Adverbios de frecuencia: いつも・たいてい・よく・ときどき",
      "Adverbios de polaridad negativa: あまり〜ない y ぜんぜん〜ない",
      "Hora aproximada ごろ frente a duración ぐらい (どのくらい) y 週に二回",
    ],
  },
  "two-adjectives-judgmental-cat": {
    levelBadge: "JLPT N5",
    title: "Dos tipos de adjetivos y una gata criticona",
    subtitle: "Adjetivos-い, adjetivos-な, el impostor きれい, el irregular いい y とても",
    summary:
      "Describir a Mochi la gata calicó expone todas las trampas de adjetivos para principiantes a la vez: por qué きれい y 有名 son en secreto adjetivos-な, por qué いい cambia a よくない y cómo とても refuerza las descripciones.",
    focusPoints: [
      "Adjetivos-い y adjetivos-な (presente, negativo, pasado, pasado negativo)",
      "Adjetivos-な impostores (きれい・有名・嫌い) e irregular いい",
      "Intensificar descripciones: とても・すごく・ちょっと・すこし",
    ],
  },
  "adjectives-adverbs-becoming": {
    levelBadge: "JLPT N5",
    title: "Adjetivos en movimiento: adverbios, encadenamiento, なる y すぎる",
    subtitle: "Adverbios (早く・静かに), encadenar adjetivos (〜くて・〜で), volverse (なる) y demasiado (すぎる)",
    summary:
      "Caminar por el parque Inokashira mientras el otoño se vuelve frío —y pedir un curry demasiado picante— muestra cómo el japonés convierte adjetivos en adverbios, los encadena y expresa cambio y exceso.",
    focusPoints: [
      "Adjetivos como adverbios: い → く (早く) y な → に (静かに)",
      "Encadenar adjetivos: 〜くて (安くておいしい) y 〜で (静かで便利)",
      "Cambio con なる (〜くなる / 〜になる) y exceso con すぎる",
    ],
  },
};
