// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 50: conditionals-to-and-ba
 * - Lesson 51: conditionals-tara-and-nara
 * - Lesson 52: even-if-temo-noni
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_50_52 = {
  "conditionals-to-and-ba": {
    status: "draft",
    hook: {
      setting:
        "1:10 p. m. · De pie frente a una máquina expendedora iluminada en la estación de Kichijōji y un mapa de evacuación de emergencia",
      text: "En español, una sola palabrita —«si»— se encarga de casi todo. ¡El japonés se niega a ser vago! En su lugar, te ofrece **cuatro lentes especializados de «si / cuando»**, y vamos a dividirlos de forma ordenada en dos lecciones para que nunca te sientas saturado. Hoy, en la Parte 1, Leo presiona un botón iluminado en una máquina expendedora de sopa caliente de maíz y lee un letrero de la estación: **`このボタンを押すと、お釣りが出ます`** (consecuencia automática **`と`**), **`もっと練習すれば、上手になります`** (hipotético general **`ば`**) y **`地震が起きた場合は、外へ出てください`** (el oficial «en caso de que» **`場合は`**). En cuanto ves la personalidad exacta de cada lente, ¡los condicionales en japonés se vuelven sorprendentemente intuitivos!",
    },
    sections: {
      "automatic-to": {
        heading: "Lente 1: Causa y efecto automáticos, naturaleza y direcciones — 〜と",
        blocks: [
          {
            paragraphs: [
              "Piensa en **`[Forma llana no pasada] + と`** como una **máquina expendedora o una cadena de fichas de dominó**: *siempre que ocurre A, ¡B ocurre automáticamente SIEMPRE!* Sin decisión humana, sin «tal vez»: ¡solo pura causa y efecto, máquinas, estaciones del año, hábitos y direcciones en la calle!",
              "• **Máquinas y botones**: `このボタンを押すと、切符が出ます` («Cuando presionas este botón, sale un boleto».)\n• **Naturaleza y leyes de la física**: `春になると、桜が咲きます` («Cuando llega la primavera, florecen los cerezos».); `水を冷やすと、氷になります` («Cuando enfrías agua, se convierte en hielo».)\n• **Direcciones en la calle**: `まっすぐ行くと、右に駅があります` («Si sigues derecho, la estación está a tu derecha».)\n• **Descubrimiento sorprendente en pasado**: `ドアを開けると、もちが座っていた` («¡Cuando abrí la puerta, Mochi estaba sentado ahí!»)",
              "Fíjate en las **DOS reglas estrictas de `と`**:\n1. **Antes de `と`**: usa SIEMPRE la **forma llana no pasada** (`押すと`, `行くと`, `寒いと`, `雨だと` — ¡nunca `押したと`!).\n2. **Después de `と`**: **¡NUNCA pongas una orden, petición, invitación o voluntad personal (`てください`, `ましょう`, `たい`, `つもり`) después de `と`!** ¿Por qué? Porque `と` solo describe resultados *automáticos*: ¡una persona decidiendo «¡vamos!» o «¡por favor llámame!» no es una ley de la física! (¡Para peticiones e invitaciones, usa `たら` en la Lección 51!)",
            ],
          },
          {
            title: "Resultados automáticos y direcciones con 〜と",
            items: [
              {
                en: "Cuando presionas este botón, sale sopa caliente.",
                literal: "Este botón presionar-to, tibia sopa sale.",
                note: "¡Causa y efecto puro de máquina → と!",
              },
              {
                en: "Si sigues derecho por esta calle, verás la oficina de correos a la izquierda.",
                literal: "Esta calle derecho ir-to, izquierda-en oficina-de-correos es-visible.",
                note: "¡Dar direcciones es una de las funciones cotidianas n.º 1 de と!",
              },
              {
                en: "Cuando llega el invierno, los días se acortan.",
                literal: "Invierno volverse-to, días cortos-se-vuelven.",
              },
              {
                en: "Siempre que tomo café tarde en la noche, no puedo dormir.",
                literal: "Noche-tarde café beber-to, no-puedo-dormir.",
                note: "¡Los hábitos personales predecibles también adoran と!",
              },
            ],
          },
          {
            title: "¡Nunca pongas una petición (〜てください) ni una invitación (〜ましょう) después de と!",
            wrong: {
              literal: "La orden/petición てください no puede seguir al condicional automático と.",
            },
            right: {
              en: "Cuando llegues a la estación, por favor llámame.",
            },
            explanation:
              "と es estrictamente para resultados automáticos o naturales. Siempre que la segunda mitad sea una petición, orden, invitación o intención personal, cambia a 〜たら (Lección 51) o 〜場合は.",
          },
        ],
      },
      "hypothetical-ba": {
        heading: "Lente 2: Hipotéticos generales y «si tan solo» — 〜ば",
        blocks: [
          {
            paragraphs: [
              "Ahora conoce **`〜ば`**: el lente lógico y preciso de **«si se cumple [condición], entonces sigue [resultado]»** (`Si practicas todos los días, mejorarás`; `Si es barato, lo compro`; `Si salimos ahora, llegaremos a tiempo`).",
              "Construir la **forma `ば`** es extraordinariamente regular en todos los tipos de palabras:\n• **Verbos Godan**: cambia la `-u` final a **`-e`** + **`ば`** (¡exactamente la misma columna `-e` que los verbos potenciales!) → `行く` → **`行けば`**, `飲む` → **`飲めば`**, `話す` → **`話せば`**, `買う` → **`買えば`**.\n• **Verbos Ichidan**: quita `る` y añade **`れば`** → `食べる` → **`食べれば`**, `見る` → **`見れば`**.\n• **Verbos irregulares**: `する` → **`すれば`**, `来る (くる)` → **`来れば (くれば)`**.\n• **Verbos negativos (`〜ない`) y adjetivos い**: ¡quita la `い` final y añade **`ければ`**! → `行かない` → **`行かなければ`**, `安い` → **`安ければ`**, `寒い` → **`寒ければ`**, irregular `いい` → **`よければ`** («¡si no te importa / si te parece bien!»).\n• **Adjetivos な y sustantivos**: añade **`なら(ば)`** (`暇なら`, `雨なら` — ¡exploraremos `なら` aún más a fondo en la Lección 51!).",
              "Fíjate en dos características geniales de **`ば`**: primero, brilla en verdades generales, consejos y proverbios (`練習すれば、きっと上手になります` — «Si practicas, seguro mejorarás»; **`安ければ買います`** — «Si es barato, lo compro»). Segundo, **`〜ばいいですか`** es una manera cotidiana fantástica de pedir instrucciones (`どうやって行けばいいですか` — «¿Cómo debería ir?»; `何時に来ればいいですか` — «¿A qué hora debería venir?»). *(Regla rápida: cuando el primer verbo es una acción activa como `行けば` y ambas mitades comparten el MISMO sujeto, evita terminar con una petición o voluntad como `行けば買いたい`; ¡usa `たら` en su lugar!)*",
            ],
          },
          {
            title: "Condiciones hipotéticas precisas con 〜ば",
            items: [
              {
                en: "¡Si practicas poco a poco todos los días, tu japonés mejorará!",
                literal: "Cada-día poco-a-poco practicar-si, japonés hábil se-vuelve.",
              },
              {
                en: "Si es barata, compraré esa chaqueta.",
                literal: "Barata-si, esa chaqueta compro.",
                note: "Adjetivo い 安い → 安ければ.",
              },
              {
                en: "Si te parece bien, ¿no tomamos un café juntos?",
                literal: "Bueno-si, juntos café beber-no-quieres?",
                note: "Irregular いい → よければ («si te parece bien»): ¡una forma cotidiana supercortés de empezar una invitación!",
              },
              {
                en: "Disculpe, ¿dónde debería hacer transbordo de tren?",
                literal: "Disculpe, dónde-en transbordar-si bueno es-?",
                note: "Vば + いいですか = «¿Qué/dónde/cómo debería hacer?»",
              },
            ],
          },
        ],
      },
      "formal-baai-wa": {
        heading: "Lente 3: Escenarios oficiales y específicos — 〜場合は («en caso de que»)",
        blocks: [
          {
            paragraphs: [
              "Por último, mira cualquier letrero de emergencia en una estación de tren, manual de usuario o correo de oficina en Japón y detectarás al instante **`〜場合は (ばあいは)`**: literalmente **«en el caso / evento de que ~»**.",
              "Como **`場合 (ばあい)`** es un sustantivo («caso / ocasión»), conectar palabras delante de él usa **exactamente las mismas reglas de modificadores nominales** de la Lección 45:\n• **Verbo**: forma llana de diccionario, `た` o `ない` + **`場合は`** (`雨が降った場合は` — en caso de que llueva; `わからない場合は` — en caso de que no entiendas)\n• **Adjetivo い**: conserva `い` (`気分が悪い場合は` — en caso de que te sientas mal)\n• **Adjetivo な**: lleva **`な`** (`必要な場合は` — en caso de que sea necesario)\n• **Sustantivo**: lleva **`の`** (`雨の場合は` — en caso de lluvia; `火事の場合は` — ¡en caso de incendio!).",
              "A diferencia de `と`, **`〜場合は` se combina con total naturalidad con órdenes e instrucciones corteses (`〜てください`)** —por eso los manuales, escuelas y oficinas lo adoran (`遅れる場合は、必ず連絡してください` — «En caso de que vayas a llegar tarde, por favor asegúrate de avisarnos»).",
            ],
          },
          {
            title: "Condicionales Parte 1 — Tres lentes claros",
            body: "• **`〜と`**: Causa y efecto automáticos, máquinas, naturaleza, direcciones (¡SIN peticiones ni voluntad después de `と`!)\n• **`〜ば`**: Hipotéticos lógicos (`安ければ`, `よければ`, `練習すれば`), además de `〜ばいいですか` («¿cómo debería…?»)\n• **`〜場合は`**: Formal / oficial «en caso de que ~» (`雨の場合は`, `遅れる場合は〜てください`)",
          },
        ],
      },
      "vending-machine-and-office-manual": {
        heading: "Sopa caliente de maíz y leer letreros de estación como un experto",
        blocks: [
          {
            paragraphs: [
              "Acompaña a Leo desde una máquina expendedora en un andén frío de la estación de Kichijōji hasta un rápido simulacro de emergencia en la oficina, escuchando cómo `と`, `ば` y `場合は` cumplen funciones completamente distintas.",
              "Presta especial atención a la limpieza con que **`と`**, **`ば`** y **`場合は`** se mantienen en sus propios carriles en ambas escenas: el botón de la máquina expendedora dispara un resultado automático (`ボタンを押すとスープが出る`), Leo comprueba una condición lógica (`スイカを使えば買えるかな` — «Si uso Suica, ¿podré comprarlo?»), Mika ofrece la mitad de su sopa con un cortés **`よければ`**, y el tablón de anuncios de la oficina establece instrucciones claras de seguridad con **`地震が起きた場合は`** y **`雨の場合は`**. Mejor aún, observa que **`もし`** («si») puede colocarse al principio de `ば` o `場合は` (`もし雨の場合は`) para señalar de inmediato que viene un escenario hipotético —y en la Lección 51 completaremos tu kit de cuatro condicionales con `たら` y `なら`.",
              "Recuerda también que **`〜と`** incluso maneja sorpresas vívidas en tiempo pasado al narrar una historia (`ドアを開けると、もちが座っていた` — «¡Cuando abrí la puerta, Mochi estaba sentado ahí!»). Reservar `と` para resultados automáticos, `ば` para condiciones lógicas y `場合は` para escenarios oficiales te da una precisión cristalina en todo momento.",
            ],
          },
          {
            title: "El misterio de la máquina expendedora de sopa de maíz",
            location: "Estación de Kichijōji · Máquina expendedora del andén 3",
            lines: [
              {
                en: "¡Guau, qué frío! Ah, en esta máquina expendedora, cuando presionas un botón rojo sale sopa caliente de maíz.",
              },
              {
                en: "¡Es verdad! Ah, pero me faltan monedas. ¿Será que puedo comprarla si uso mi tarjeta Suica?",
              },
              {
                en: "¡Sí! Si tocas justo aquí la puedes comprar al instante. Ah, la lata está caliente, así que ten cuidado.",
              },
              {
                en: "¡Caliente! ¡Pero está riquísima~! Si quieres, ¿tomas la mitad?",
              },
            ],
            punchline:
              "Nada calienta un trayecto de enero más rápido que una sopa caliente de maíz de máquina expendedora y una gramática impecable de と / ば.",
          },
          {
            title: "Leyendo el aviso de emergencia de la oficina",
            location: "Oficina de Leo · Tablón de anuncios del pasillo",
            lines: [
              {
                en: "Leo, ¿ya leíste el aviso del simulacro de desastres de la próxima semana?",
              },
              {
                en: "¡Sí! Decía: «En caso de que ocurra un terremoto, sin usar el ascensor, por favor salgan al exterior por las escaleras».",
              },
              {
                en: "¡Perfecto! Ah, escuché que en caso de lluvia solo tenemos que reunirnos en el vestíbulo del primer piso.",
              },
            ],
            punchline:
              "Ahora cada máquina expendedora, mapa de direcciones y letrero de emergencia en Tokio le resulta tan claro como el agua a Leo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "cuando / siempre que / si (resultado automático)",
        note: "Forma llana no pasada + と; sin órdenes ni peticiones después de と",
      },
      {
        meaning: "si ~ (condición hipotética)",
        note: "Godan -えば; Ichidan -れば; adj. い -ければ; いい → よければ",
      },
      {
        meaning: "en caso de que ~ / en el evento de que ~",
        note: "Sust. の / adj. な + な / V-llano + 場合は",
      },
      {
        meaning: "si quieres, si te parece bien",
        note: "Forma ば cortés del irregular いい",
      },
      {
        meaning: "¿qué/cómo/dónde debería ~?",
        note: "どこで降りればいいですか = ¿Dónde debería bajarme?",
      },
      {
        meaning: "máquina expendedora",
        note: "Abreviatura de 自動販売機 (じどうはんばいき)",
      },
      {
        meaning: "cambio, monedas",
        note: "小銭が足りない = faltan monedas",
      },
      {
        meaning: "hacer transbordo (trenes/autobuses)",
        note: "Verbo Ichidan → 乗り換えれば",
      },
      {
        meaning: "terremoto",
        note: "地震が起きる = ocurre un terremoto",
      },
      {
        meaning: "simulacro de prevención de desastres",
        note: "Común en escuelas y lugares de trabajo japoneses",
      },
    ],
    miniChecks: {
      "l50-check-to-ban": {
        prompt: "¿Qué oración usa CORRECTAMENTE el condicional automático と?",
        choices: [
          "家に帰ると、すぐ電話してください。",
          "この角を右に曲がると、駅が見えます。",
          "雨が降ると、映画を見ましょう。",
          "安かったと、買いました。",
        ],
        explanation:
          "Las direcciones y la visibilidad automática (駅が見えます) son territorio clásico de と; las órdenes, invitaciones y el tiempo pasado no pueden combinarse con と.",
      },
      "l50-check-ba-form": {
        prompt: "¿Cuál es la forma ば del adjetivo い 高い («caro») y del irregular いい («bueno»)?",
        choices: ["高えば / いけば", "高ければ / よければ", "高いれば / いいば", "高くれば / よくば"],
        explanation:
          "Los adjetivos い quitan い y añaden ければ (高ければ); el irregular いい usa la raíz よ- (よければ).",
      },
      "l50-check-baai": {
        prompt: "¿Cómo se dice «En caso de lluvia (雨), el partido se cancela» usando 場合は?",
        choices: [
          "雨だ場合は、試合は中止です。",
          "雨の場合は、試合は中止です。",
          "雨な場合は、試合は中止です。",
          "雨と場合は、試合は中止です。",
        ],
        explanation: "場合 es un sustantivo, así que otro sustantivo se conecta a él con の: 雨の場合は.",
      },
      "l50-check-baiidesuka": {
        prompt:
          "Quieres preguntarle a un empleado «¿A qué hora debería venir?». ¿Qué frase usa 〜ばいいですか con precisión?",
        choices: [
          "何時に来ればいいですか。",
          "何時に来るばいいですか。",
          "何時に来てばいいですか。",
          "何時に来ますばいいですか。",
        ],
        explanation: "El irregular 来る (くる) se convierte en 来れば (くれば) en forma ば → 何時に来ればいいですか.",
      },
    },
    takeaway:
      "Asigna cada condicional de la Parte 1 a su función exacta: usa 〜と para causa y efecto automáticos, máquinas, naturaleza y direcciones en la calle (nunca seguido de peticiones, órdenes o invitaciones); usa 〜ば para condiciones hipotéticas precisas (安ければ, 練習すれば, よければ) y para preguntar «¿cómo debería?» (〜ばいいですか); y usa 〜場合は para reglas formales de «en caso de que», avisos de emergencia e instrucciones corteses de oficina siempre que un escenario específico requiera pasos de acción claros.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practica la forma ば en verbos y adjetivos",
        reason: "Fija Godan -えば, Ichidan -れば y adjetivos い -ければ.",
      },
      {
        name: "文解き · Fumitoki",
        action: "Compara と, ば y 場合は en textos reales",
        reason: "Observa cómo cada condicional conecta cláusulas dentro de instrucciones y letreros.",
      },
    ],
  },

  "conditionals-tara-and-nara": {
    status: "draft",
    hook: {
      setting:
        "6:05 p. m. · Esperando en la estación de Kichijōji con Mika, decidiendo la cena y planes de viaje del fin de semana",
      text: "Si `と` y `ば` de la Lección 50 son llaves de precisión especializadas, el **`〜たら`** de hoy es la **navaja suiza multiusos de los condicionales en japonés**. ¿Quieres decir «Si llueve, quedémonos en casa»? ¡`たら`! ¿«Cuando llegues a la estación, llámame»? ¡`たら`! ¿«Cuando abrí el refrigerador, el pudín había desaparecido»? ¡`たら`! Y justo a su lado está **`〜なら`**, el ágil giro conversacional que reacciona directamente a lo que tu amigo *acaba* de decir («¡Ah, si vas a Kioto, deberías visitar esta cafetería!»). Además, desbloquearás dos herramientas instantáneas para consejos: **`〜たらどう`** («¿Por qué no…?» ) y **`〜たらいいですか`** («¿Qué debería hacer?»).",
    },
    sections: {
      "all-purpose-tara": {
        heading: "El campeón multiusos: 〜たら («si / cuando / una vez que»)",
        blocks: [
          {
            paragraphs: [
              "Construir **`〜たら`** toma literalmente un segundo, ¡porque YA conoces la **forma pasada llana `た`**! Simplemente pega **`ら`** al final de CUALQUIER forma pasada llana (verbos, adjetivos い, adjetivos な ¡Y sustantivos!):\n• **Verbos**: `行った` → **`行ったら`**, `食べた` → **`食べたら`**, `飲んだ` → **`飲んだら`**, `行かなかった` → **`行かなかったら`**\n• **Adjetivos い**: `安かった` → **`安かったら`**, `寒かった` → **`寒かったら`**, `よかった` → **`よかったら`** («¡si quieres!»)\n• **Adjetivos な y sustantivos**: `暇だった` → **`暇だったら`**, `雨だった` → **`雨だったら`**.",
              "¿Por qué los estudiantes adoran **`〜たら`**? ¡Porque **tiene CERO restricciones sobre lo que viene en la segunda mitad**! Órdenes (`駅に着いたら電話してください`), invitaciones (`仕事が終わったら飲みに行きましょう`), deseos (`お金があったら旅行したいです`) y sorpresas en pasado (`ドアを開けたら雪が降っていた`): ¡TODO funciona limpiamente con `たら`!",
              "Fíjate en que **`〜たら`** cubre TANTO **«si»** (futuro incierto: `明日雨だったら、家にいます` — «Si llueve mañana, me quedo en casa») COMO **«cuando / una vez que»** (secuencia futura segura: `春になったら、京都へ行きたいです` — «Cuando llegue la primavera, quiero ir a Kioto»; `家に着いたら連絡してね` — «¡Avísame cuando llegues a casa!»). Siempre que te quedes atascado a mitad de una oración preguntándote qué «si/cuando» elegir, **`〜たら`** casi nunca te fallará.",
            ],
          },
          {
            title: "〜たら multiusos en el habla cotidiana real",
            items: [
              {
                en: "Cuando termine el trabajo, ¿no vamos a cenar juntos?",
                literal: "Trabajo termina-una-vez-que, juntos cena comer-a ir-no-quieres?",
                note: "¡Las invitaciones (ませんか / ましょう) se combinan sin esfuerzo con たら!",
              },
              {
                en: "Si mañana llueve, cancelemos el picnic.",
                literal: "Si mañana lluvia-es-tara, picnic cancelemos.",
                note: "Añadir もし («si») al inicio destaca una condición hipotética.",
              },
              {
                en: "Cuando llegues a la estación, por favor mándame un mensaje.",
                literal: "Estación-en llegar-una-vez-que, mensaje enviar-por-favor.",
              },
              {
                en: "Si gustas, por favor sírvete estos dulces también.",
                literal: "Bueno-fue-si, estos dulces-también por-favor comer-por-favor.",
                note: "よかったら (gemelo cercano de よければ) es el «¡si gustas!» más amigable de Japón.",
              },
            ],
          },
        ],
      },
      "contextual-nara": {
        heading: "Reaccionar al contexto: 〜なら («si es así / hablando de…»)",
        blocks: [
          {
            paragraphs: [
              "Ahora conoce **`〜なら`**: ¡el condicional definitivo de quien escucha en una conversación! Mientras `たら` espera a que la Acción A ocurra *primero* antes de la Acción B (`京都に着いたら、お寺を見ます` — «Una vez que lleguemos a Kioto, veremos templos»), **`なら`** retoma un tema o plan que **alguien acaba de mencionar** y dice: *«¡Ah, si ESO es verdad / si vas a hacer X, entonces aquí tienes mi recomendación (incluso ANTES de que vayas)!»*",
              "Compara estas dos oraciones —este es el contraste más claro de todo el JLPT N4:\n• **`京都へ行くなら、新幹線が便利ですよ`** (`なら` = «Si vas a Kioto [como acabas de mencionar], el Shinkansen es práctico» — ¡consejo ANTES del viaje!).\n• **`京都へ行ったら、清水寺を見てください`** (`たら` = «Cuando llegues a Kioto, por favor visita Kiyomizu-dera» — ¡acción DESPUÉS de llegar!).\nFíjate en que NUNCA dirías `京都へ行ったら、新幹線が便利です`, ¡porque una vez que ya llegaste a Kioto ya no necesitas un tren para llegar ahí!",
              "Unir **`なら`** es superlimpio: conéctalo directamente a **sustantivos** (`ラーメンなら` — «Si es ramen…»), **adjetivos な** (`暇なら` — «Si estás libre…»), **adjetivos い** (`寒いなら` — «Si hace frío…») y **verbos en forma llana** (`行くなら` / `行ったなら` — ¡nunca pongas `だ` antes de `なら`!). Escucharás **`[Sustantivo] なら`** constantemente para recomendaciones: **`おいしいコーヒーなら、喫茶店こはくが一番ですよ！`** («¡Si lo que buscas es un café delicioso, Kissaten Kohaku es el n.º 1!»).",
            ],
          },
          {
            title: "¡Usa なら (y no たら!) para consejos sobre algo ANTES de que ocurra!",
            wrong: {
              literal: "Cuando llegues a Kioto, mejor reserva un hotel temprano (¡demasiado tarde!).",
            },
            right: {
              en: "¡Si vas a ir a Kioto, mejor reserva un hotel con anticipación!",
            },
            explanation:
              "たら exige que el primer evento ocurra ANTES que el segundo. Al dar un consejo o reaccionar a un plan ANTES de que ocurra, usa siempre なら (行くなら).",
          },
        ],
      },
      "advice-tara-dou-and-tara-ii": {
        heading: "Dar sugerencias (〜たらどう) y pedir consejo (〜たらいいですか)",
        blocks: [
          {
            paragraphs: [
              "Acopla dos pequeñas terminaciones interrogativas a **`〜たら`** y desbloquearás de inmediato dos de las frases cotidianas más útiles de Tokio:",
              "1. **`〜たらどうですか`** (coloquial: **`〜たらどう？`** — **«¿Por qué no ~? / ¿Qué tal si pruebas ~?»**): Literalmente «Si hicieras V, ¿qué tal sería?»: ¡una sugerencia relajada y amigable! `疲れているなら、少し休んだらどうですか` («Si estás cansado, ¿por qué no descansas un poco?»), `わからないなら、先生に聞いたらどう？` («Si no sabes, ¿por qué no le preguntas al profesor?»). *(Nota: resérvalo para amigos y pares; igual que `〜たほうがいい`, ¡evita dar sugerencias no pedidas a tu jefe!)*\n2. **`〜たらいいですか`** (**«¿Qué / dónde / cómo debería ~?»**): ¡El gemelo amigable exacto de `〜ばいいですか` de la Lección 50! `どの電車に乗ったらいいですか` («¿Qué tren debería tomar?»), `部長へのお土産、何を買ったらいいですか` («¿Qué debería comprar de recuerdo para el jefe de departamento?»), `どうしたらいいかわかりません` («¡No sé qué debería hacer!»).",
            ],
          },
          {
            title: "Sugerencias cotidianas y pedir consejo con 〜たら",
            items: [
              {
                en: "Si te duele la cabeza, ¿por qué no tomas medicina y te acuestas temprano?",
                literal: "Cabeza duele-si-es-así, medicina tomando temprano dormir-si-qué-tal?",
                note: "¡Fíjate cómo なら (reaccionar a su síntoma) combina con naturalidad con たらどう!",
              },
              {
                en: "Disculpe, para ir a Kichijōji, ¿en qué andén debería abordar?",
                literal: "Disculpe, Kichijōji ir-para, qué-andén-desde abordar-si-bueno-?",
              },
              {
                en: "¡Si quieres una panadería deliciosa, te recomiendo la tienda de la esquina de Sunroad!",
                literal: "Deliciosa panadería-hablando-de, Sunroad esquina-de tienda recomendación es.",
              },
            ],
          },
          {
            title: "Los cuatro condicionales del japonés — Resumen maestro",
            body: "• **`〜と`**: Resultados automáticos, naturaleza, máquinas, direcciones\n• **`〜ば`**: Hipotéticos lógicos (`安ければ`, `よければ`)\n• **`〜たら`**: Multiusos «si / una vez que» (funciona con peticiones, invitaciones, sorpresas en pasado, `たらどう`, `たらいいですか`)\n• **`〜なら`**: Reaccionar al contexto / tema («Si es así / Si lo que buscas es X…»)",
          },
        ],
      },
      "weekend-trip-planning-scene": {
        heading: "Planeando la cena y una excursión de un día a Hakone con Mika",
        blocks: [
          {
            paragraphs: [
              "Acompaña a Leo y a Mika en la estación de Kichijōji mientras planean la cena de esta noche y una escapada de fin de semana a las aguas termales de Hakone, escuchando cómo `たら`, `なら`, `たらどう` y `たらいいですか` rebotan de ida y vuelta sin esfuerzo.",
              "Fíjate en una joya cotidiana adicional escondida dentro de **`〜たら`**: cuando combinas **`たら`** con una **sorpresa en tiempo pasado**, narra un momento vívido de descubrimiento, como **`ドアを開けたら、雪が降っていた！`** («¡Cuando abrí la puerta, estaba nevando!») o **`お店に行ったら、もう閉まっていた！`** («¡Cuando llegué a la tienda, ya había cerrado!»). Eso funciona igual que `と` para descubrimientos repentinos, pero `たら` se siente aún más cálido y conversacional en historias personales. Entre `と`, `ば`, `場合は`, `たら` y `なら`, ahora dominas todo el mapa de condicionales del japonés: ¡cero adivinanzas, máxima claridad!",
              "De hecho, **`〜たら`** y **`〜なら`** forman un equipo soñado dentro de la misma conversación: puedes reaccionar al tema de un amigo con **`なら`** («¡Si vas a Hakone, toma el Romancecar!») y secuenciar de inmediato lo que ocurre una vez que llega con **`たら`** («¡Cuando llegues allá, prueba los huevos negros!»). Domina ese ritmo limpio de antes vs. después y todas tus charlas de viajes, cenas y consejos cotidianos en Japón fluirán sin esfuerzo.",
            ],
          },
          {
            title: "Eligiendo la cena de hoy y los trenes del fin de semana",
            location: "Estación de Kichijōji · Torniquetes",
            lines: [
              {
                en: "Mika, este próximo domingo quiero hacer una excursión de un día a Hakone. ¿En qué debería ir, crees?",
              },
              {
                en: "¡Si vas a Hakone, tomar el Romancecar desde Shinjuku es lo más cómodo! Además el paisaje es súper bonito.",
              },
              {
                en: "¡Entiendo! Entonces, cuando llegue a Hakone, ¿a dónde debería ir primero?",
              },
              {
                en: "Si hace buen tiempo, ¿por qué no tomas el teleférico y pruebas ir a Owakudani? ¡Los huevos negros son deliciosos!",
              },
            ],
            punchline:
              "Fíjate en la división de libro de texto de Mika: 箱根へ行くなら (¡antes de ir!) vs. 箱根に着いたら (¡después de llegar!).",
          },
          {
            title: "Decisión rápida para la cena",
            location: "Entrada de Sunroad · 6:20 p. m.",
            lines: [
              {
                en: "Ah, ya me está dando hambre. Si quieres, ¿vamos a cenar ahora mismo?",
              },
              {
                en: "¡Sí, sí! Si es algo calentito, ¡cualquier cosa está bien!",
              },
              {
                en: "¡Entonces probemos ese local de oden que encontré el otro día! Si está lleno, vamos al local de udon de al lado.",
              },
            ],
            punchline:
              "El local de oden tenía dos asientos libres en la barra, y los cuatro condicionales del japonés por fin se sintieron como viejos amigos.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "si ~ / cuando ~ / una vez que ~",
        note: "Forma pasada llana た + ら; funciona con todo tipo de segunda cláusula",
      },
      {
        meaning: "si es así / hablando de ~",
        note: "Reacciona al contexto; se une directo a sustantivos/adjetivos/verbos (sin だ)",
      },
      {
        meaning: "¿Por qué no ~? / ¿Qué tal si ~?",
        note: "Sugerencia amigable para pares y amigos",
      },
      {
        meaning: "¿Qué/dónde/cómo debería ~?",
        note: "Pregunta cotidiana para pedir consejo",
      },
      {
        meaning: "si gustas, si te parece bien",
        note: "Inicio amigable cotidiano para invitaciones",
      },
      {
        meaning: "si (enfatiza lo hipotético)",
        note: "Se combina con たら / ば: もし雨だったら",
      },
      {
        meaning: "excursión de un día",
        note: "日帰り (regresar el mismo día) + 旅行 (viaje)",
      },
      {
        meaning: "paisaje, vista",
        note: "景色がきれい = el paisaje es precioso",
      },
      {
        meaning: "fácil, cómodo, sin esfuerzo",
        note: "一番楽だよ = Es lo más cómodo/fácil",
      },
      {
        meaning: "oden (estofado japonés de invierno)",
        note: "Daikon, huevos y pasteles de pescado cocidos a fuego lento en caldo dashi ligero",
      },
    ],
    miniChecks: {
      "l51-check-nara-vs-tara": {
        prompt:
          "Tu amigo dice «Estoy pensando en ir a Hokkaidō el próximo mes». Quieres recomendarle reservar vuelos temprano (ANTES de que vaya). ¿Cuál encaja?",
        choices: [
          "北海道へ行ったら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くなら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くと、飛行機を早く予約したほうがいいよ。",
          "北海道へ行かなかったら、飛行機を早く予約したほうがいいよ。",
        ],
        explanation:
          "Reaccionar al plan de alguien con un consejo para ANTES del viaje lleva なら (行くなら), nunca たら.",
      },
      "l51-check-tara-sequence": {
        prompt: "¿Cómo se dice «Cuando termines de leer este libro, por favor préstamelo» (読み終わる)?",
        choices: [
          "この本を読み終わったら、貸してください。",
          "この本を読み終わるなら、貸してください。",
          "この本を読み終わると、貸してください。",
          "この本を読み終わらたら、貸してください。",
        ],
        explanation:
          "El secuencial «una vez que ocurra A, por favor haz B» siempre usa 〜たら: 読み終わったら、貸してください.",
      },
      "l51-check-taradou": {
        prompt:
          "Tu amigo dice que tiene sueño mientras estudia. ¿Cómo le sugieres de forma casual «¿Por qué no tomas café?»?",
        choices: [
          "コーヒーを飲んだらどう？",
          "コーヒーを飲むたらどう？",
          "コーヒーを飲んでらどう？",
          "コーヒーを飲まないたらどう？",
        ],
        explanation: "Forma pasada llana た (飲んだ) + らどう = 飲んだらどう？ («¿Por qué no tomas café?»).",
      },
      "l51-check-taraiidesuka": {
        prompt: "Quieres preguntarle a un amigo «¿Qué debería llevar (持っていく) a la fiesta?»",
        choices: [
          "パーティーに何を持っていくたらいいですか。",
          "パーティーに何を持っていったらいいですか。",
          "パーティーに何を持っていくならいいですか。",
          "パーティーに何を持っていくといいですか。",
        ],
        explanation: "Usa V(forma た) + らいいですか: 持っていった + らいいですか → 持っていったらいいですか.",
      },
    },
    takeaway:
      "Convierte 〜たら (pasado llano + ら) en tu caballo de batalla multiusos de «si / una vez que» para peticiones, invitaciones y consejos (〜たらどう / 〜たらいいですか), y recurre a 〜なら siempre que reacciones a lo que alguien acaba de decir o recomiendes algo antes de que ocurra un viaje o evento (京都へ行くなら / おいしいコーヒーなら).",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practica la forma pasada llana た para 〜たら al instante",
        reason: "Recordar rápido la forma た hace que construir 〜たら sea sin esfuerzo en cada verbo y adjetivo.",
      },
      {
        name: "文解き · Fumitoki",
        action: "Compara たら y なら en conversaciones reales",
        reason: "Observa cómo ambos condicionales enmarcan consejos y planes cotidianos.",
      },
    ],
  },

  "even-if-temo-noni": {
    status: "draft",
    hook: {
      setting:
        "2:05 p. m. · De pie bajo una lluvia ligera afuera de una famosa pastelería de Kichijōji, mirando fijamente un pequeño letrero de «AGOTADO»",
      text: "Leo esperó cuarenta minutos bajo la llovizna por una tarta de castañas de edición limitada, ¡solo para que la última tarta desapareciera justo frente a sus narices! Siente las tres marchas emocionales distintas que ese momento despierta en japonés: **«Aunque** espere una hora, ¡quiero probarla!» (**`〜ても`**), **«¡A pesar de que** esperé cuarenta minutos bajo la lluvia, se agotó!!» (**`〜のに`** — ¡pura incredulidad frustrada!) y **«Aun así**, ¡volveré el próximo sábado!» (**`それでも`** — ¡determinación resiliente!). Domina hoy **`ても`**, **`のに`**, **`それでも`** y el contraste paralelo **`は〜が、…は〜`**, y tu japonés tendrá verdadera fuerza emocional.",
    },
    sections: {
      "concession-temo": {
        heading: "Aunque / incluso si (concesión serena): 〜ても (〜でも)",
        blocks: [
          {
            paragraphs: [
              "Ya conociste `〜ても` dentro del permiso (`入ってもいいですか` — «aunque entre, ¿está bien?»). Saca **`〜ても`** por sí solo y se convierte en el limpio y versátil **«aunque ~ / incluso si ~»** del japonés.",
              "Constrúyelo sin esfuerzo en todos los tipos de palabras:\n• **Verbos**: forma `て` + **`も`** (los verbos con `で` llevan **`でも`**) → `雨が降っても行きます` («Aunque llueva, iré»), `いくら食べても太りません` («¡Por más que coma, no subo de peso!»), negativo `寝なくても大丈夫` («Aunque no duerma, estoy bien»).\n• **Adjetivos い**: quita `い` + **`くても`** → `高くても買います` («Aunque sea caro, lo compraré»), `寒くても公園を走ります` («Aunque haga frío, corro en el parque»).\n• **Adjetivos な y sustantivos**: añade **`でも`** → `雨でも試合はあります` («Aunque llueva, hay partido»), `日曜日でも働きます` («Incluso los domingos trabajo»), `不便でもこの町が好きです` («Aunque sea poco práctico, me encanta este barrio»).",
              "Fíjate en un extra superútil: combina **`いくら`** («por más que / no importa cuánto») o **`どんなに`** («por muy… que») al principio con **`〜ても`** al final para decir **«por más que ~»**: **`いくら練習しても、まだ難しいです`** («¡Por más que practique, todavía es difícil!»).",
            ],
          },
          {
            title: "«Aunque / por más que» resiliente con 〜ても",
            items: [
              {
                en: "Aunque mañana llueva, el partido de fútbol se jugará igual.",
                literal: "Mañana, lluvia cae-aunque fútbol partido existe.",
              },
              {
                en: "Aunque sea un poco caro, quiero tomar un café delicioso.",
                literal: "Un-poco caro-aunque, delicioso café beber-quiero.",
                note: "Adjetivo い 高い → 高くても.",
              },
              {
                en: "Por más que lo busqué, no pude averiguar cómo se leía ese kanji.",
                literal: "Por-más-que buscar-aunque, ese kanji-de lectura no-entendí.",
              },
              {
                en: "Incluso los fines de semana, esta cafetería es tranquila y relajante.",
                literal: "Fin-de-semana-incluso, esta cafetería tranquila-y calma.",
              },
            ],
          },
        ],
      },
      "frustrated-contrast-noni": {
        heading: "¡A pesar de que! (sorpresa, lamento y frustración): 〜のに",
        blocks: [
          {
            paragraphs: [
              "¡Ahora sube el volumen emocional! Mientras **`〜ても`** puede ser hipotético («aunque *llueva* mañana») y sereno, **`〜のに`** SIEMPRE trata de un **HECHO REAL que chocó con tus expectativas**, ¡cargado de **frustración, decepción o incredulidad sorprendida** inconfundibles!",
              "Siente la diferencia:\n• `薬を飲んでも治らない` («Aunque tome medicina, no se cura» — observación tranquila).\n• **`薬を飲んだのに、まだ熱が下がらない！`** («¡**A pesar de que** tomé medicina, todavía no me baja la fiebre!!» — ¡incredulidad frustrada!).\n• **`四十分も並んだのに、売り切れてしまった！`** («¡**A pesar de que** hice fila cuarenta minutos enteros, se agotó!!»)",
              "Comprueba la regla de unión —exactamente la misma regla de **`な`** que `ので` y `んです`:\n• **Verbo / adjetivo い**: forma llana + **`のに`** (`並んだのに`, `高いのに`, `勉強したのに`)\n• **Adjetivo な / sustantivo**: **`な` + `のに`** (`日曜日なのに` — «¡A pesar de que es domingo!», `静かなのに` — «¡A pesar de que es tranquilo!»).",
              "Y presta atención a UNA gran regla de **`〜のに`**: como `のに` reacciona emocionalmente ante una *realidad inesperada*, **nunca pongas una petición, orden o invitación (`てください`, `ましょう`) después de `のに`** —y en el habla casual, los amigos incluso terminan la oración justo en **`のに！`** con un suspiro (`せっかく作ったのに！` — «¡¡Y eso que me tomé la molestia de hacerlo!!»).",
            ],
          },
          {
            title: "¡Usa なのに (nunca だのに!) después de sustantivos y adjetivos な — y sin órdenes después de のに!",
            wrong: {
              literal: "だ incorrecto antes de のに, y てください no puede seguir a のに.",
            },
            right: {
              en: "A pesar de que hoy es día libre, tengo trabajo. Como está lloviendo, por favor lleva un paraguas.",
            },
            explanation:
              "Los sustantivos y adjetivos な llevan なのに (休みなのに, 便利なのに), y のに expresa contraste inesperado, nunca una causa para órdenes.",
          },
        ],
      },
      "soredemo-and-parallel-wa-ga": {
        heading: "«Aun así» resiliente (それでも) y contraste paralelo (〜は〜が、〜は〜)",
        blocks: [
          {
            paragraphs: [
              "Cuando terminas una oración describiendo un contratiempo o una realidad dura (`。`), ¿cómo empiezas la siguiente oración con resiliencia firme: **«Aun así / Sin embargo / De todos modos…»**? ¡Conoce **`それでも`**! `日本語の漢字は本当に難しいです。それでも、毎日少しずつ勉強しています` («Los kanji del japonés son realmente difíciles. ¡Aun así, estudio un poco todos los días!»). Fíjate en cuánto más fuerte y resiliente se siente **`それでも`** que el suave `でも` («pero»): ¡reconoce el obstáculo de frente y sigue adelante!",
              "Por último, conoce una estructura de contraste superlimpia del N4 que usarás cada vez que compares dos lados de una situación: **`A は〜が、B は〜`** (¡usando dos partículas **`は`** contrastivas separadas por `が / けど`!).\n• `コーヒーは飲みますが、紅茶はあまり飲みません` («Tomo café, *mientras que* casi no tomo té negro».)\n• `平日は忙しいですが、週末は暇です` («Entre semana estoy ocupado, *mientras que* los fines de semana estoy libre».)\n• `夏は暑いですが、冬は寒いです` («El verano es caluroso, *mientras que* el invierno es frío».)",
            ],
          },
          {
            title: "Kit de concesión y contraste",
            body: "• **`〜ても / 〜でも`**: «Aunque / por más que» (hipotético o concesión serena)\n• **`〜のに`** (`なのに` para sustantivos/adj. な): «¡A pesar de que!» (hecho real + frustración/sorpresa)\n• **`それでも`**: «Aun así / sin embargo» (inicia una nueva oración resiliente)\n• **`A は〜が、B は〜`**: Contraste equilibrado lado a lado",
          },
        ],
      },
      "sold-out-chestnut-tart": {
        heading: "La gran desilusión de la tarta de castañas (y la revancha)",
        blocks: [
          {
            paragraphs: [
              "Párate bajo el paraguas de Leo afuera de la pastelería más famosa de Kichijōji, donde un letrero de «AGOTADO» desata el máximo drama con `のに`, seguido rápidamente por la resiliencia de `ても` y `それでも`.",
              "Antes de salir bajo la lluvia con Leo y Mika, capta un contraste superútil entre **`〜のに`** y **`〜が / 〜けど`** de la Lección 36. Ambos pueden traducirse al español como «aunque / a pesar de que», pero su temperatura emocional es completamente distinta. **`高いですが、おいしいです`** (`が`) es tranquilo, equilibrado y cortés («Es caro, *pero* es delicioso»). **`高いのに、あまりおいしくなかった！`** (`のに`) prácticamente agita las manos con incredulidad frustrada («¡*A pesar de que* era caro, ni siquiera estaba muy rico!!»). Reserva **`のに`** para sorpresa, lamento o frustración genuinos, y guarda **`が / けど`** para contrastes cotidianos tranquilos y corteses.",
              "Fíjate también en cómo **`せっかく`** («con gran esfuerzo / tomándose la molestia») adora hacer equipo con **`〜のに`**: **`せっかく早く来たのに！`** («¡¡Y eso que nos tomamos la molestia de venir temprano!!»). ¡Esa sola pareja es una de las reacciones más expresivas y auténticas que escucharás en Japón!",
              "Guarda las cuatro herramientas de concesión y contraste en tu bolsillo —el sereno **`〜ても`**, el frustrado **`〜のに`**, el resiliente **`それでも`** y el equilibrado **`A は〜が、B は〜`**— y nota con qué naturalidad puedes expresar ahora decepción, determinación y comparaciones matizadas sin aplanar nunca tus sentimientos en un solo «pero» genérico, ya sea esperando pasteles bajo la lluvia o manteniendo viva tu racha de estudio de japonés semana tras semana.",
            ],
          },
          {
            title: "Cuarenta minutos bajo la lluvia por una tarta agotada",
            location: "Pastelería de Kichijōji · Afuera de la puerta de vidrio",
            lines: [
              {
                en: "¡¡No puede ser!! ¡¡A pesar de que hicimos fila cuarenta minutos enteros bajo la lluvia, se agotó la tarta de castañas!!",
              },
              {
                en: "¡Ufa, y eso que nos tomamos la molestia de venir temprano! Además, aunque es una tarde entre semana, qué sorpresa que esté tan lleno.",
              },
              {
                en: "Pero los pasteles de aquí de verdad son populares. Son caros, pero aun así seguro hay gente que viene a comprarlos todas las semanas.",
              },
              {
                en: "¡Listo! ¡La próxima semana, aunque llueva, vengamos a las 10 de la mañana y consigamos nuestra revancha sí o sí! ¡Aunque esperemos una hora, vale la pena probarla!",
              },
            ],
            punchline:
              "De regreso, Mika vio un acogedor puesto de crepas sin nada de fila, y ambos coincidieron en que las crepas de chocolate con plátano suavizaron bastante la tragedia de la tarta.",
          },
          {
            title: "Equilibrando estudio y trabajo en Kissaten Kohaku",
            location: "Kissaten Kohaku · Mesa tranquila al anochecer",
            lines: [
              {
                en: "Ah, qué lástima. Pero últimamente también te estás esforzando muchísimo con tus estudios de japonés, Leo.",
              },
              {
                en: "¡Muchas gracias! Entre semana estoy ocupado con el trabajo, mientras que los fines de semana tengo tiempo, así que repaso en la cafetería.",
              },
              {
                en: "Qué bien. La gramática a veces se siente difícil, pero aun así, ¡si continúas todos los días seguro se te queda grabada!",
              },
            ],
            punchline:
              "El mismísimo sábado siguiente a las 9:58 a. m., Leo por fin consiguió dos tartas calientitas de castañas, demostrando que la resiliencia de それでも siempre gana.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "aunque ~, incluso si ~",
        note: "Vて + も; adj. い くても; adj. な / sust. でも",
      },
      {
        meaning: "a pesar de que ~, aunque ~ (frustración / sorpresa)",
        note: "Sustantivos y adj. な llevan なのに; nunca seguido de órdenes",
      },
      {
        meaning: "aun así, sin embargo, de todos modos",
        note: "Inicia una nueva oración con determinación resiliente",
      },
      {
        meaning: "por más que ~ / no importa cuánto ~",
        note: "いくら食べても = por más que coma",
      },
      {
        meaning: "con gran esfuerzo / tomándose la molestia (¡a menudo con のに!)",
        note: "せっかく来たのに！ = ¡Y eso que vine hasta aquí!",
      },
      {
        meaning: "día de semana (entre semana)",
        note: "Contrasta con 週末 (fin de semana)",
      },
      {
        meaning: "valor, mérito",
        note: "待つ価値がある = vale la pena esperar",
      },
      {
        meaning: "dominar, quedarse grabado (una habilidad/conocimiento)",
        note: "毎日続ければ必ず身につく",
      },
      {
        meaning: "castaña",
        note: "Sabor icónico de la pastelería japonesa de otoño (モンブラン / 栗のタルト)",
      },
      {
        meaning: "lamentable, qué pena, una lástima",
        note: "それは残念でしたね = ¡Qué lástima!",
      },
    ],
    miniChecks: {
      "l52-check-noni-noun": {
        prompt: "¿Cómo se dice «¡A pesar de que hoy es domingo (日曜日), tengo que trabajar!» con sorpresa frustrada?",
        choices: [
          "今日は日曜日だのに、働かないといけません！",
          "今日は日曜日なのに、働かないといけません！",
          "今日は日曜日ので、働かないといけません！",
          "今日は日曜日ても、働かないといけません！",
        ],
        explanation:
          "Los sustantivos y adjetivos な llevan なのに para un «¡a pesar de que!» frustrado/sorprendido: 日曜日なのに.",
      },
      "l52-check-temo-adj": {
        prompt: "¿Cómo se dice «Aunque haga frío (寒い), iré al parque»?",
        choices: [
          "寒いでも、公園へ行きます。",
          "寒くても、公園へ行きます。",
          "寒いのに、公園へ行きます。",
          "寒かったも、公園へ行きます。",
        ],
        explanation: "Los adjetivos い quitan い y añaden くても: 寒い → 寒くても.",
      },
      "l52-check-ikura": {
        prompt:
          "Completa el espacio: ___ 説明しても、彼はわかってくれませんでした («Por más que le expliqué, no quiso entender»).",
        choices: ["もし", "いくら", "せっかく", "それでも"],
        explanation: "いくら〜ても es la estructura fija para «por más que ~».",
      },
      "l52-check-soredemo": {
        prompt:
          "Elige el mejor conector inicial: 何度も失敗しました。___、諦めませんでした («Fallé muchas veces. Aun así, no me rendí»).",
        choices: ["のに", "ても", "それでも", "ながら"],
        explanation:
          "それでも («Aun así / Sin embargo») inicia una nueva oración que expresa resiliencia pese al obstáculo.",
      },
    },
    takeaway:
      "Distingue tus concesiones con claridad: usa 〜ても / 〜でも para «aunque / por más que» hipotético o sereno (いくら〜ても), usa 〜のに (なのに para sustantivos y adjetivos な) cuando la realidad choca con frustración contra las expectativas (せっかく並んだのに！), usa それでも para iniciar una oración resiliente de «Aun así…», y combina el contraste は〜が、…は〜 para comparaciones equilibradas lado a lado.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Compara cláusulas con ても, のに y それでも",
        reason: "Observa cómo cada marcador de concesión cambia el tono emocional de una oración.",
      },
      {
        name: "語彙 · Goi",
        action: "Practica adverbios y palabras de contraste N4",
        reason: "Repasa palabras clave del N4 como せっかく, それでも, 平日 y 価値.",
      },
    ],
  },
};

export const WRAP_UPS_50_52 = {
  "conditionals-to-and-ba":
    "〜と suele expresar una consecuencia automática o una secuencia confiable, como una dirección. 〜ば expresa una condición hipotética o general; su forma depende de la palabra anterior. 〜場合は significa «en caso de que» y es común en instrucciones formales.",
  "conditionals-tara-and-nara":
    "Añade ら a la forma pasada llana para formar 〜たら, que puede significar «si», «cuando» o «una vez que» según el contexto. 〜なら responde a una situación o información como premisa. 〜たらどう ofrece una sugerencia, mientras que 〜たらいいですか pide consejo.",
  "even-if-temo-noni":
    "〜ても / 〜でも expresa «aunque» o «incluso si». 〜のに suele resaltar un contraste con una expectativa; los sustantivos y adjetivos な usan なのに. それでも inicia una afirmación con el significado de «aun así», y el は contrastivo puede distinguir dos temas.",
};

export const MEDIA_50_52 = {
  "conditionals-to-and-ba.hero": {
    alt: "Leo presiona un botón de una máquina expendedora mientras sale sopa caliente de maíz y Mika señala el lector de tarjetas de la estación",
    caption:
      "Presiona el botón y sale sopa (と), imagina más práctica (ば) o sigue el procedimiento de emergencia (場合は).",
  },
  "conditionals-to-and-ba.section.automatic-to": {
    alt: "Una máquina expendedora sirve un vaso de sopa",
    caption: "Lente 1: Causa y efecto automáticos, naturaleza y direcciones — 〜と",
  },
  "conditionals-to-and-ba.section.hypothetical-ba": {
    alt: "Un estudiante estudia en una cafetería mientras piensa en el futuro",
    caption: "Lente 2: Hipotéticos generales y «si tan solo» — 〜ば",
  },
  "conditionals-to-and-ba.section.formal-baai-wa": {
    alt: "Trabajadores realizan un simulacro de seguridad en el andén de una estación",
    caption: "Lente 3: Escenarios oficiales y específicos — 〜場合は («en caso de que»)",
  },
  "conditionals-to-and-ba.section.vending-machine-and-office-manual": {
    alt: "Un hombre disfruta de sopa caliente junto al equipo de seguridad en una estación",
    caption: "Sopa caliente de maíz y leer letreros de estación como un experto",
  },

  "conditionals-tara-and-nara.hero": {
    alt: "Leo y Mika miran un mapa de rutas en un teléfono en el andén de una estación de Tokio mientras llega un tren",
    caption: "El flexible 〜たら para «cuando lleguemos allá» y el contextual 〜なら para «si ese es el plan».",
  },
  "conditionals-tara-and-nara.section.all-purpose-tara": {
    alt: "Un joven camina afuera después de la lluvia",
    caption: "El campeón multiusos: 〜たら («si / cuando / una vez que»)",
  },
  "conditionals-tara-and-nara.section.contextual-nara": {
    alt: "Dos amigos conversan sobre unas aguas termales en la montaña",
    caption: "Reaccionar al contexto: 〜なら («si es así / hablando de…»)",
  },
  "conditionals-tara-and-nara.section.advice-tara-dou-and-tara-ii": {
    alt: "Dos amigos conversan tomando café en una cafetería",
    caption: "Dar sugerencias (〜たらどう) y pedir consejo (〜たらいいですか)",
  },
  "conditionals-tara-and-nara.section.weekend-trip-planning-scene": {
    alt: "Amigos estudian un mapa mientras planean un viaje",
    caption: "Planeando la cena y una excursión de un día a Hakone con Mika",
  },

  "even-if-temo-noni.hero": {
    alt: "Leo sostiene un paraguas transparente bajo la lluvia mirando desconsolado un exhibidor de tartas vacío en el escaparate de una pastelería mientras Mika sonríe con empatía",
    caption: "Aunque espere (待っても), ¡a pesar de que esperé! (待ったのに) y el resiliente それでも.",
  },
  "even-if-temo-noni.section.concession-temo": {
    alt: "Un joven camina bajo la lluvia con un paraguas",
    caption: "Aunque / incluso si (concesión serena): 〜ても (〜でも)",
  },
  "even-if-temo-noni.section.frustrated-contrast-noni": {
    alt: "Un cliente decepcionado mira un exhibidor de pasteles vacío",
    caption: "¡A pesar de que! (sorpresa, lamento y frustración): 〜のに",
  },
  "even-if-temo-noni.section.soredemo-and-parallel-wa-ga": {
    alt: "Dos amigos caminan alegremente bajo un paraguas",
    caption: "«Aun así» resiliente (それでも) y contraste paralelo (〜は〜が、〜は〜)",
  },
  "even-if-temo-noni.section.sold-out-chestnut-tart": {
    alt: "Dos amigos admiran una tarta de castañas en una pastelería",
    caption: "La gran desilusión de la tarta de castañas (y la revancha)",
  },
};

export const META_50_52 = {
  "conditionals-to-and-ba": {
    levelBadge: "JLPT N4",
    title: "Condicionales Parte 1: と automático, ば hipotético y 場合は",
    subtitle: "Causa y efecto naturales con と, hipotéticos generales con ば y el formal «en caso de» 場合は",
    summary:
      "Navegar una peculiar máquina expendedora de Tokio y letreros de evacuación de emergencia muestra por qué los resultados automáticos llevan と, las reglas generales de «si» llevan ば y las instrucciones oficiales usan 場合は.",
    focusPoints: [
      "Consecuencia automática y direcciones: 〜と",
      "Conjugación y uso de condición hipotética: 〜ば",
      "En caso de que / en el evento de que: 〜場合は",
    ],
  },
  "conditionals-tara-and-nara": {
    levelBadge: "JLPT N4",
    title: "Condicionales Parte 2: たら flexible y なら contextual",
    subtitle: "たら multiusos, なら para retomar temas, dar sugerencias (たらどう) y pedir consejo (たらいいですか)",
    summary:
      "Planear la cena y los transbordos de tren con Mika revela por qué たら es la navaja suiza cotidiana de «si/cuando», cómo なら responde a lo que alguien acaba de decir y cómo たらどう / たらいいですか manejan los consejos.",
    focusPoints: [
      "«Si / cuando» situacional y temporal: 〜たら",
      "Respuesta contextual «si es así»: 〜なら",
      "Consejos y pedir orientación: 〜たらどう y 〜たらいいですか",
    ],
  },
  "even-if-temo-noni": {
    levelBadge: "JLPT N4",
    title: "Aunque y a pesar de todo (ても・のに・それでも)",
    subtitle: "Concesión con ても, sorpresa frustrada con のに, それでも resiliente y contraste は〜が…は",
    summary:
      "Hacer fila bajo la lluvia por una tarta de temporada agotada le enseña a Leo la diferencia emocional entre «aunque espere» (ても), «¡a pesar de que esperé!» (のに) y «aun así, volveré» (それでも).",
    focusPoints: [
      "Aunque / incluso si: 〜ても",
      "Contraste inesperado o frustrado: 〜のに",
      "«Aun así» resiliente (それでも) y contraste paralelo (は〜が…は)",
    ],
  },
};
