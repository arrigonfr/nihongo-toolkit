// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 44: called-named-to-iu
 * - Lesson 45: noun-modifiers-relative-clauses
 * - Lesson 46: potential-verbs-can-do
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_44_46 = {
  "called-named-to-iu": {
    status: "draft",
    hook: {
      setting:
        "3:30 p. m. · Un animado festival de otoño en un santuario de Kichijōji, donde Leo le explica la comida callejera a su amigo Sam, de visita desde Toronto",
      text: "Sam señala una plancha de hierro fundido chisporroteante y pregunta: «¿Qué rayos es esa bolita de masa rellena de pulpo?». Leo quiere presentarla con naturalidad: «Es un platillo **llamado** *takoyaki*». Dos puestos más allá, quiere decir: «Escuché que hay una cafetería **llamada** Kohaku por aquí cerca», «**Se dice que** este santuario trae buena suerte» y «**Hasta podrías decir** que Kichijōji es el mejor barrio de Tokio». Absolutamente todas esas frases funcionan con el motor estrella del japonés para nombrar y definir: **`という`** (y su veloz gemelo del habla cotidiana **`って`**).",
    },
    sections: {
      "naming-to-iu-and-tte": {
        heading: "Nombrar y presentar cosas: 〜という y el coloquial 〜って",
        blocks: [
          {
            paragraphs: [
              "Literalmente, **`という`** significa «llamado / que se dice» (`と` de cita + `言う` decir). Su función cotidiana n.º 1 es **presentar un nombre, título, lugar o palabra desconocida** directamente delante de un sustantivo de categoría: **`[Nombre] という [Sustantivo]`**.",
              "• **`「こはく」という喫茶店`** («una cafetería llamada Kohaku»)\n• **`たこ焼きという食べ物`** («una comida llamada takoyaki»)\n• **`田中さんという人`** («una persona llamada Tanaka-san»)\n• **`「きっさてん」というのは、古いカフェのことです`** («Lo que se llama *kissaten* significa una cafetería tradicional»).",
              "Fíjate en por qué **`という`** resulta tan útil cuando hablas con personas que todavía no conocen un nombre específico. Decir `こはくへ行きましょう` supone que Sam ya sabe qué es Kohaku; decir **`「こはく」という喫茶店へ行きましょう`** («¡Vamos a una cafetería llamada Kohaku!») presenta el nombre con suavidad y le dice qué es de un solo golpe.",
              "Y ahora conoce a **`って`**, la contracción hablada ultrarrápida de **`という`** (¡y también de **`と`** y del marcador de tema **`は`**!) que escucharás sin parar en las conversaciones de Tokio:\n• `「こはく」っていう喫茶店` (= `「こはく」という喫茶店` — «una cafetería llamada Kohaku»)\n• `たこ焼きっておいしいよね！` (= `たこ焼きはおいしいよね！` — «Hablando de takoyaki, es delicioso, ¿verdad?»)\n• `明日雨だって！` (= `明日雨だと言っていた！` — «¡Escuché que mañana va a llover!»)",
            ],
          },
          {
            title: "Presentar nombres y definiciones con 〜という y 〜って",
            items: [
              {
                en: "En Kichijōji hay una cafetería encantadora llamada «Kohaku».",
                literal: "En-Kichijōji «Kohaku»-llamada encantadora cafetería existe.",
              },
              {
                en: "Hace un momento hubo una llamada telefónica de una persona llamada Yamada-san.",
                literal: "Hace-un-momento, Yamada-san-llamada persona-de llamada-telefónica existió.",
                note: "¡Frase esencial para tomar recados telefónicos en la oficina!",
              },
              {
                en: "Lo que se llama «onigiri» es una bola de arroz japonesa.",
                literal: "«Onigiri»-llamado-eso en-cuanto-a, de-Japón bola-de-arroz asunto es.",
                note: "El coloquial っていうのは = というのは («lo que se llama ~»).",
              },
              {
                en: "Mika, ¡escuché que el examen de mañana es fácil!",
                literal: "Mika, de-mañana examen fácil-es-dicen!",
                note: "って al final de la oración es rumor coloquial («¡Escuché que ~!»).",
              },
            ],
          },
        ],
      },
      "to-iu-koto-fact-meaning": {
        heading: "Empaquetar una cláusula completa como hecho o significado: 〜ということ",
        blocks: [
          {
            paragraphs: [
              "Cuando quieres envolver toda una **oración o idea** en un solo concepto limpio —«el hecho de que…», «significa que…» o «lo que quiere decir es…»—, el japonés le añade **`こと`** a `という` para crear **`[Cláusula en forma llana] + ということ`**.",
              "Observa sus dos usos estrella en el JLPT N4:\n1. **Aclarar el significado (`つまり〜ということです` — «Eso significa que ~»)**: `看板に「定休日」と書いてあります。つまり、今日は休みということです` («En el letrero dice *teikyūbi*. En otras palabras, ¡significa que hoy está cerrado!»).\n2. **Empaquetar una noticia completa como sustantivo**: `健司さんが昔ジャズバンドにいたということを、昨日初めて知りました` («Ayer me enteré por primera vez *del hecho de que* Kenji-san estuvo en una banda de jazz hace tiempo»).",
              "Fíjate en la limpieza con que **`ということ`** convierte cualquier acontecimiento complejo en una sola caja ordenada que puedes entregar a verbos como `知る` (saber/enterarse), `聞く` (escuchar), `説明する` (explicar) o `意味する` (significar). En cuanto empiezas a detectar `ということ`, leer artículos en japonés y escuchar explicaciones se vuelve de repente el doble de fácil.",
            ],
          },
          {
            title: "¡No pongas という directamente después del cortés ます/です al empaquetar una cláusula!",
            wrong: {
              literal: "Usar el cortés です dentro de la cláusula con という suena torpe.",
            },
            right: {
              en: "Significa que mañana es día libre.",
            },
            explanation:
              "Igual que con と思う, las cláusulas antes de ということ usan formas llanas, conservando だ en sustantivos y adjetivos な (休みだということ).",
          },
        ],
      },
      "to-iwarete-iru-and-to-ittemo-ii": {
        heading: "Dichos generales (と言われている) y matices inteligentes (と言ってもいい)",
        blocks: [
          {
            paragraphs: [
              "Ahora desbloquea dos expresiones pulidas del N4 construidas sobre la familia `という` que al instante hacen que tu japonés suene perspicaz y culturalmente fluido:",
              "1. **`[Cláusula llana] + と言われている`** (cortés: **`と言われています`** — **«Se dice que ~ / La gente dice que ~»**): Construida sobre la forma pasiva de `言う` («se está diciendo»), así es como el japonés comparte leyendas, datos de viaje y creencias extendidas sin afirmar que las inventaste tú. `この神社は縁結びで有名だと言われています` («Se dice que este santuario es famoso para unir parejas»), `緑茶は体にいいと言われています` («Se dice que el té verde es bueno para el cuerpo»).\n2. **`[Cláusula llana] + と言ってもいい`** (cortés: **`と言ってもいいです`** — **«Hasta podrías decir que ~ / Es justo decir que ~»**): Literalmente «aunque digas ~, está bien»; una forma sumamente natural de compartir una opinión audaz con delicadeza. `吉祥寺は東京で一番住みやすい町だと言ってもいいです` («Hasta podrías decir que Kichijōji es el barrio más agradable para vivir en Tokio»).",
            ],
          },
          {
            title: "El kit de cinco piezas de la familia という",
            body: "• **`[Nombre] という [Sustantivo]`** (coloquial: `っていう`): un [sustantivo] llamado [Nombre]\n• **`[Palabra] というのは`**: en cuanto a lo que se llama [Palabra]… (definir palabras)\n• **`[Llano] + ということ`**: el hecho de que ~ / significa que ~\n• **`[Llano] + と言われている`**: se dice que ~ (leyendas, creencias generales)\n• **`[Llano] + と言ってもいい`**: hasta podrías decir que ~ (opinión ponderada)",
          },
        ],
      },
      "autumn-festival-tour": {
        heading: "Guiando a Sam por el Festival de Otoño de Kichijōji",
        blocks: [
          {
            paragraphs: [
              "Pasea bajo faroles rojos de papel con Leo, Mika y Sam, el amigo de visita de Leo, observando cómo cada miembro de la familia `という / って` le da vida a la cultura japonesa.",
              "Escucha con atención la sutil diferencia entre **`〜という`** al nombrar algo concreto (`「こはく」という喫茶店` — «una cafetería llamada Kohaku») frente a **`〜という`** al empaquetar una noticia completa (`友達が来るというメール` — «un correo que dice que viene un amigo» / `親友が来るって聞いていた` — «¡Escuché que viene tu mejor amigo!»). Ambos usan exactamente el mismo pegamento, por eso dominar **`という` y `って`** desbloquea al instante todo, desde recomendaciones de restaurantes hasta titulares de periódicos.",
              "Una joya cotidiana más que escucharás en todas partes: **`〜って何ですか`** (= `〜というのは何ですか` — «¿Qué es ~?»). Cada vez que veas una palabra desconocida en un menú o en un cartel de festival, simplemente señala y pregunta **`「たこ焼き」って何ですか`** («¿Qué es *takoyaki*?»): amable, natural y con garantía de iniciar una gran conversación con la gente local.",
            ],
          },
          {
            title: "Explicaciones culturales cotidianas con と言われている y と言ってもいい",
            items: [
              {
                en: "En Japón, se dice que desayunar bien es bueno para la salud.",
                literal: "En-Japón en-cuanto-a, desayuno bien comer para-el-cuerpo bueno-cita se-dice.",
              },
              {
                en: "Sinceramente podrías decir que esa película es la mayor obra maestra del año.",
                literal: "Esa película de-este-año n.º 1 obra-maestra-es-cita aunque-digas bueno es.",
              },
            ],
          },
          {
            title: "Takoyaki, santuarios de la suerte y leyendas locales",
            location: "Santuario Musashino Hachimangū · Puestos del Festival de Otoño",
            lines: [
              {
                speaker: "Leo",
                en: "Sam, ¡esto es una comida llamada «takoyaki»! Es crujiente por fuera y lleva pulpo por dentro.",
              },
              {
                speaker: "Mika",
                en: "¡Ah, Sam, está súper caliente así que ten cuidado! Además, se dice que este santuario ha sido la deidad guardiana del barrio desde hace mucho tiempo.",
              },
              {
                speaker: "Leo",
                en: "¡Vaya, en serio! Entonces, ¿eso significa que si pedimos un deseo aquí hoy, se hará realidad?",
              },
              {
                speaker: "Mika",
                en: "Mmm, ¡tal vez podrías decir que se hará realidad si te esfuerzas! Ah, después llevémoslo también a la cafetería llamada «Kohaku».",
              },
            ],
            punchline:
              "Sam se quemó la lengua con su primer takoyaki de todos modos, lo declaró de inmediato el mejor bocado del planeta y pidió una segunda bandeja.",
          },
          {
            title: "Definiendo «kissaten» con café filtrado",
            location: "Kissaten Kohaku · Final de la tarde",
            lines: [
              {
                speaker: "Leo",
                en: "¡Aquí es «Kissaten Kohaku»! Sam, lo que se llama «kissaten» es una cafetería de estilo antiguo donde pasas el rato tranquilo disfrutando café y comidas ligeras.",
              },
              {
                speaker: "Kenji-san",
                en: "¡Bienvenidos! Escuché por Leo que venía su mejor amigo de Canadá. ¡Bienvenido!",
              },
              {
                speaker: "Leo",
                en: "¡Sinceramente podría decir que el flan de Kenji-san es el más delicioso de Tokio!",
              },
            ],
            punchline:
              "Sam probó una cucharada de flan, le acarició la cabeza a Mochi y preguntó si podía mudarse a Kichijōji el mes que viene.",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "llamado ~, de nombre ~", note: "Contracción hablada: 〜っていう" },
      {
        meaning: "llamado ~; hablando de ~; escuché que ~",
        note: "Versátil contracción coloquial hablada de という / は / と",
      },
      {
        meaning: "el hecho de que ~; significa que ~",
        note: "Empaqueta una cláusula llana como hecho o explicación",
      },
      {
        meaning: "se dice que ~, la gente dice que ~",
        note: "Excelente para datos culturales, leyendas y consejos de salud",
      },
      {
        meaning: "hasta podrías decir que ~, es justo decir que ~",
        note: "Presenta una afirmación fuerte con mesura",
      },
      {
        meaning: "en otras palabras, es decir",
        note: "Se combina constantemente con 〜ということです",
      },
      {
        meaning: "santuario sintoísta",
        note: "Contrasta con お寺 (おてら, templo budista)",
      },
      {
        meaning: "un deseo / hacerse realidad",
        note: "夢が叶う = un sueño se hace realidad",
      },
      { meaning: "mejor amigo, amigo íntimo", note: "親 (cercano) + 友 (amigo)" },
      {
        meaning: "guiar, mostrar un lugar a alguien",
        note: "町を案内する = mostrar la ciudad a alguien",
      },
    ],
    miniChecks: {
      "l44-check-toiu": {
        prompt: "¿Cómo dices «En Kichijōji hay un parque llamado Inokashira»?",
        choices: [
          "吉祥寺に「井の頭」と言う公園があります。",
          "吉祥寺に「井の頭」という公園があります。",
          "吉祥寺に「井の頭」のいう公園があります。",
          "吉祥寺に「井の頭」だいう公園があります。",
        ],
        explanation:
          "Usa という en hiragana entre un nombre y su sustantivo de categoría: 「井の頭」という公園 (という en hiragana es el estándar para esta gramática).",
      },
      "l44-check-toiukoto": {
        prompt: "¿Qué significa つまり、明日はテストがないということです?",
        choices: [
          "En otras palabras, significa que mañana no hay examen.",
          "En otras palabras, el examen de mañana es muy fácil.",
          "Escuché que mañana hay examen.",
          "Por favor dime si mañana hay examen o no.",
        ],
        explanation:
          "つまり [Cláusula llana] + ということです aclara lo que significa algo («En otras palabras, significa que ~»).",
      },
      "l44-check-iwareteiru": {
        prompt: "¿Qué oración significa «Se dice que el té verde es bueno para la salud»?",
        choices: [
          "緑茶は体にいいと言ってもいいです。",
          "緑茶は体にいいと言われています。",
          "緑茶は体にいいということですか。",
          "緑茶は体にいいかどうかわかりません。",
        ],
        explanation:
          "〜と言われている / 〜と言われています expresa creencias o dichos generales («Se dice que ~»).",
      },
      "l44-check-tte": {
        prompt: "Mika dice 明日の会議、中止だって！ ¿Qué significa って al final de la oración aquí?",
        choices: [
          "Te está ordenando que canceles la reunión.",
          "Está compartiendo un rumor coloquial («¡Escuché que la reunión de mañana se canceló!»).",
          "Te está preguntando si quieres ir.",
          "Está diciendo que olvidó la reunión.",
        ],
        explanation:
          "Al final de una oración informal, って informa algo oído de terceros («Escuché que ~ / Dicen que ~»).",
      },
    },
    takeaway:
      "La familia という te permite presentar nombres ([Nombre] という [Sustantivo] / hablado っていう), definir palabras (〜というのは), empaquetar cláusulas enteras como hechos o explicaciones (〜ということ), compartir dichos extendidos (〜と言われている) y plantear afirmaciones audaces con mesura (〜と言ってもいい); además, el coloquial って mantiene el habla diaria ligera, natural y fluida en cada conversación de barrio.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Inspecciona cláusulas con という y ということ",
        reason: "Observa cómo という enlaza nombres y cláusulas completas con claridad en japonés real.",
      },
      {
        name: "言葉 · Kotoba",
        action: "Explora vocabulario de festivales y cultura",
        reason: "Revisa las lecturas de 神社, お願い事, 叶う, 親友 y 案内.",
      },
    ],
  },

  "noun-modifiers-relative-clauses": {
    status: "draft",
    hook: {
      setting:
        "5:10 p. m. · Mostrador de Objetos Perdidos de la estación de Kichijōji, donde Leo intenta describir un paraguas muy específico",
      text: "Leo quiere decirle al empleado de la estación: «Estoy buscando el paraguas azul **que olvidé en el tren ayer**». En español, dices «el paraguas» primero y luego enganchas cláusulas con «que / el cual / quien» atrás como vagones de tren. ¡El japonés da la vuelta a todo el tren! **No existe palabra para “que”, “el cual” ni “quien”** en las cláusulas relativas japonesas: simplemente tomas una minioración en forma llana (`昨日電車で忘れた`) y la colocas **directamente DELANTE del sustantivo** (`昨日電車で忘れた傘`). Combina ese superpoder con los materiales (**`から作る` vs. `で作る`**) y con convertir adjetivos en sustantivos abstractos mediante **`〜さ`** (`高さ`, `楽しさ`), ¡y tu japonés descriptivo dará un salto directo al nivel intermedio!",
    },
    sections: {
      "relative-clauses-before-noun": {
        heading: "Apilar oraciones completas antes de un sustantivo (cláusulas relativas)",
        blocks: [
          {
            paragraphs: [
              "Buenas noticias primero: ya sabes cómo los adjetivos van directamente delante de los sustantivos (`赤い傘` — paraguas rojo; `静かな店` — tienda tranquila). En japonés, **toda una frase verbal se comporta igual que un adjetivo**: pon el verbo en **forma llana** (diccionario, `ない`, `た` o `なかった`) y colócalo justo antes del sustantivo: cero «que», cero «cual», cero «quien».",
              "Mira qué limpio y rápido resulta:\n• `昨日買った本` = «el libro que compré ayer» (literalmente: *ayer-comprado libro*)\n• `母が作ったカレー` = «el curry que hizo mi mamá» (literalmente: *mamá-hecho curry*)\n• `明日会う友達` = «el amigo con quien me reuniré mañana» (literalmente: *mañana-reunir amigo*)\n• `メガネをかけている人` = «la persona que usa lentes» (literalmente: *lentes-usando persona*)\n• `私が住んでいる町` = «la ciudad donde vivo» (literalmente: *yo-vivo ciudad*)",
              "Atrapa la **ÚNICA regla de oro de partículas** dentro de una cláusula relativa: **NUNCA uses `は` dentro de una cláusula que modifica a un sustantivo; cambia siempre el sujeto a `が` (u ocasionalmente `の`)**. ¿Por qué? Porque `は` pertenece a la gran oración principal (`母が作ったカレーは本当においしいです` — «En cuanto a [el curry que hizo mi mamá], ¡es realmente delicioso!»). Poner `は` dentro de `母は作ったカレー` parte la oración por la mitad. Mantén **`が`** dentro del modificador (`母が作ったカレー`) y reserva **`は`** para el gran tema exterior.",
              "Una vez armado todo un bloque modificado como **`昨日駅で忘れた青い傘`**, funciona como **un único sustantivo gigante**, así que puedes colocarlo en cualquier lugar donde iría un sustantivo normal (`を`, `が`, `は`, `に`, `で`): **`昨日駅で忘れた青い傘を探しています`** («Estoy buscando el paraguas azul que olvidé ayer en la estación»).",
            ],
          },
          {
            title: "Cláusulas relativas en acción cotidiana",
            items: [
              {
                en: "Esta es la novela que compré ayer en una librería de Kichijōji.",
                literal: "Esto en-cuanto-a, ayer en-librería-de-Kichijōji comprada novela es.",
              },
              {
                en: "La persona que está tomando café allá es Kenji-san.",
                literal: "Allá café bebiendo persona (sujeto) Kenji-san es.",
              },
              {
                en: "La comida que mi mamá preparó para mí es la más deliciosa.",
                literal: "Mamá hizo-para-mí comida (sujeto) n.º 1 deliciosa es.",
                note: "¡El sujeto dentro de la cláusula relativa lleva が (母が), nunca は!",
              },
              {
                en: "Hoy no tuve tiempo, así que no tuve tiempo libre para desayunar.",
                literal: "Hoy tiempo no-habiendo, desayuno comer tiempo-libre no-existió.",
                note: "¡Las cláusulas relativas incluso traducen «tiempo para [hacer X]» (食べる暇) y «lugar para [hacer X]» (勉強する場所)!",
              },
            ],
          },
          {
            title: "¡Nunca pongas は ni el cortés ます dentro de un modificador nominal!",
            wrong: {
              literal: "Usar は y el cortés ました dentro de una cláusula relativa rompe la oración.",
            },
            right: {
              en: "El libro que compré ayer es interesante.",
            },
            explanation:
              "Dentro de un modificador nominal, usa siempre formas llanas (買った) y marca el sujeto interno con が (私が), dejando は para el tema exterior (本は).",
          },
        ],
      },
      "materials-kara-vs-de": {
        heading: "De qué están hechas las cosas: 〜で作る vs. 〜から作る",
        blocks: [
          {
            paragraphs: [
              "Al describir objetos en detalle, el japonés hace una distinción maravillosamente vívida cuando dices de qué está **hecho** algo (`作る` / `作られる` — hacer / estar hecho):",
              "• **`[Material] で作る`** = **¡material físico que TODAVÍA PUEDES VER!** (`木で作ったテーブル` — una mesa hecha de madera; `紙で作ったツル` — una grulla hecha de papel; `布で作ったバッグ` — una bolsa hecha de tela). Mira la mesa de madera: ¡literalmente todavía puedes ver la madera!\n• **`[Ingrediente] から作る`** = **¡materia prima que SE TRANSFORMÓ en algo irreconocible!** (`ぶどうからワインを作る` — hacer vino de uvas; `お米から日本酒を作る` — hacer sake de arroz; `大豆から豆腐を作る` — hacer tofu de soya; `牛乳からチーズを作る` — hacer queso de leche). Mira una copa de sake o un bloque de tofu: ya no puedes ver granos de arroz ni frijoles de soya individuales; la química los transformó.",
              "Piénsalo como la **prueba del ojo**: ¿todavía puedes reconocer visualmente el material en el objeto terminado? ¡Elige **`で`**! ¿La fermentación, el horneado o la química lo transformaron en una sustancia totalmente nueva? ¡Elige **`から`**! (Extra: ambos aparecen muy a menudo en forma pasiva **`作られている`** — «está hecho de», como en `ワインはぶどうから作られています`.)",
            ],
          },
          {
            title: "La prueba del ojo: 〜で作る vs. 〜から作る",
            items: [
              {
                en: "Esta barra está hecha de madera antigua.",
                literal: "Esta barra en-cuanto-a, vieja madera-con está-hecha.",
                note: "Todavía puedes ver la veta de la madera → ¡で!",
              },
              {
                en: "El tofu se hace a partir de soya.",
                literal: "Tofu en-cuanto-a, soya-desde se-hace.",
                note: "La soya se transformó por completo → ¡から!",
              },
              {
                en: "Recibí un separador de libros hecho de papel washi.",
                literal: "Papel-washi-con hecho separador recibí.",
              },
            ],
          },
        ],
      },
      "adjective-to-noun-sa": {
        heading: "Convertir adjetivos en sustantivos: 〜さ (高さ・楽しさ・難しさ)",
        blocks: [
          {
            paragraphs: [
              "En español necesitas una jungla de terminaciones impredecibles para convertir adjetivos en sustantivos abstractos: alto → *altura*, pesado → *peso*, divertido → *diversión*, difícil → *dificultad*, amable → *amabilidad*. El japonés te da **UN solo sufijo universal**: **`さ`**.",
              "• **Adjetivos い**: quita la **`い`** final y agrega **`さ`** → `高い` → **`高さ`** (altura / nivel de precio), `重い` → **`重さ`** (peso), `長い` → **`長さ`** (longitud), `楽しい` → **`楽しさ`** (diversión / alegría), `難しい` → **`難しさ`** (dificultad), `おいしい` → **`おいしさ`** (delicia / buen sabor), irregular `いい` → **`よさ`** (bondad / virtud).\n• **Adjetivos な**: pega **`さ`** directo a la raíz (¡sin `な`!) → `静か` → **`静かさ`** (tranquilidad), `便利` → **`便利さ`** (comodidad / practicidad), `親切` → **`親切さ`** (amabilidad), `大切` → **`大切さ`** (importancia).",
              "Como **`〜さ`** crea un sustantivo objetivo y medible, puedes preguntar de inmediato `富士山の高さは何メートルですか` («¿Cuál es la altura del monte Fuji en metros?»), `荷物の重さを量る` («pesar el equipaje») o elogiar `日本の喫茶店の静かさが好きです` («¡Me encanta la tranquilidad de las cafeterías kissaten japonesas!»).",
            ],
          },
          {
            title: "Tres herramientas nominales de alto rendimiento en una sola lección",
            body: "• **Cláusula relativa**: `[Cláusula llana (con が)] + [Sustantivo]` → `昨日買った本`, `母が作ったカレー`\n• **Materiales**: `木で作る` (aún visible) vs. `お米から作る` (transformado químicamente)\n• **Sustantivo abstracto**: `adj. い (sin い) / raíz de adj. な + さ` → `高さ`, `重さ`, `楽しさ`, `静かさ`, `よさ`",
          },
        ],
      },
      "lost-umbrella-rescue": {
        heading: "Rescatando el paraguas tan específico de Leo",
        blocks: [
          {
            paragraphs: [
              "Párate junto a Leo en la ventanilla de Objetos Perdidos de la estación de Kichijōji y observa cómo las cláusulas relativas, `で作る` y `〜さ` convierten un vago «perdí mi paraguas» en una descripción con precisión láser.",
              "Fíjate en un rasgo sutil y genial de las cláusulas relativas japonesas mientras lees: incluso puedes apilar una **palabra de lugar o tiempo** justo dentro del modificador (`三鷹駅で駅員が見つけた傘` — «el paraguas que un empleado encontró en la estación de Mitaka») o describir una **propiedad de un objeto** (`持ち手が木で作られている傘` — «un paraguas cuyo mango está hecho de madera»). Como el japonés nunca necesita «cuyo», «donde» ni «en el cual», simplemente colocas la oración llana completa justo delante de `傘` y dejas que el sustantivo reciba toda la descripción limpiamente.",
              "Y recuerda un detalle rápido para `〜さ`: **`〜さ`** convierte un adjetivo en un sustantivo objetivo y medible (`高さ` altura, `重さ` peso, `大きさ` tamaño, `長さ` longitud, `静かさ` tranquilidad, `よさ` virtud). Cada vez que llenes un formulario de envío en una oficina postal japonesa o compares dos departamentos, `重さ`, `大きさ` y `静かさ` te salvarán el día al instante.",
            ],
          },
          {
            title: "Describiendo el paraguas perdido",
            location: "Estación de Kichijōji · Mostrador de Objetos Perdidos",
            lines: [
              {
                speaker: "Leo",
                en: "Disculpe, estoy buscando un paraguas que olvidé ayer en la línea Chūō…",
              },
              {
                speaker: "Empleado",
                en: "Con mucho gusto. ¿Qué tipo de paraguas es? Por favor dígame su color, tamaño y demás.",
              },
              {
                speaker: "Leo",
                en: "Es un paraguas plegable azul marino cuyo mango está hecho de madera. Su longitud es de unos 25 centímetros y su peso también es muy ligero.",
              },
              {
                speaker: "Empleado",
                en: "¡Ah, este de aquí! Es el paraguas que un empleado encontró en la estación de Mitaka. ¡Qué bueno que apareció!",
              },
            ],
            punchline:
              "Una vez más, el legendario sistema de objetos perdidos de Japón —más la impecable cláusula relativa de Leo— reunió a hombre y paraguas en menos de noventa segundos.",
          },
          {
            title: "Admirando el café artesanal de Kenji-san",
            location: "Kissaten Kohaku · Café de la victoria",
            lines: [
              {
                speaker: "Mika",
                en: "¡Qué bueno que apareció tu paraguas! Ah, los granos que preparó Kenji-san para nosotros hoy tienen un aroma increíble.",
              },
              {
                speaker: "Leo",
                en: "¡Es verdad! La virtud de esta cafetería no es solo lo delicioso del café, sino también esta tranquilidad, ¿no?",
              },
              {
                speaker: "Kenji-san",
                en: "¡Oh, qué cosas tan bonitas dices! Entonces coman también el pastel de queso que hice desde la mañana.",
              },
            ],
            punchline:
              "Las cláusulas relativas + 〜さ les acaban de ganar a Leo y Mika dos rebanadas de cortesía de pastel de queso casero.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "altura / longitud / peso",
        note: "Adjetivo い (sin い) + さ convierte adjetivos en sustantivos",
      },
      {
        meaning: "tamaño / tranquilidad / bondad (virtud)",
        note: "Irregular いい → よさ (良さ)",
      },
      {
        meaning: "hacer de [material visible]",
        note: "木で作ったテーブル = mesa hecha de madera",
      },
      {
        meaning: "hacer a partir de [ingrediente transformado]",
        note: "ぶどうからワインを作る = hacer vino a partir de uvas",
      },
      { meaning: "mango, asa", note: "傘の持ち手 = mango de paraguas" },
      {
        meaning: "azul marino",
        note: "Color popular para uniformes y paraguas japoneses",
      },
      {
        meaning: "empleado / personal de estación",
        note: "駅 (estación) + 員 (miembro del personal)",
      },
      {
        meaning: "soya / tofu",
        note: "Ejemplo clásico de から作る: 豆腐は大豆から作られます",
      },
      { meaning: "pesar, medir", note: "重さを量る = medir el peso" },
      { meaning: "tiempo libre, ocio", note: "食べる暇がない = no tener tiempo para comer" },
    ],
    miniChecks: {
      "l45-check-relative": {
        prompt: "¿Qué oración dice correctamente «El curry que hizo Mika está delicioso»?",
        choices: [
          "ミカさんは作ったカレーはおいしいです。",
          "ミカさんが作りましたカレーはおいしいです。",
          "ミカさんが作ったカレーはおいしいです。",
          "ミカさんが作るのカレーはおいしいです。",
        ],
        explanation:
          "Las cláusulas relativas usan forma llana (作った) directamente antes del sustantivo y marcan el sujeto interno con が (ミカさんが).",
      },
      "l45-check-material-kara": {
        prompt: "Elige la partícula correcta: 日本酒はお米 ___ 作られます («El sake se hace a partir de arroz»).",
        choices: ["で", "から", "に", "を"],
        explanation:
          "Como el arroz fermenta y se transforma por completo en sake líquido (ya no es visible como arroz), usa から.",
      },
      "l45-check-sa-ii": {
        prompt: "¿Cómo conviertes el irregular いい («bueno») en el sustantivo «bondad / virtud» usando さ?",
        choices: ["いさ", "いいさ", "よさ", "よくさ"],
        explanation: "El irregular いい usa su raíz よ- antes de さ → よさ (良さ).",
      },
      "l45-check-material-de": {
        prompt: "Elige la partícula correcta: この箱は紙 ___ 作られています («Esta caja está hecha de papel»).",
        choices: ["で", "から", "へ", "と"],
        explanation: "Todavía puedes ver visualmente el papel en la caja terminada, así que usa で.",
      },
    },
    takeaway:
      "Apila minioraciones en forma llana directamente delante de cualquier sustantivo (usando が, nunca は, para el sujeto interno) para construir cláusulas relativas claras como 昨日買った本 y 母が作ったカレー. Usa で para materiales visibles (木で作る) frente a から para ingredientes transformados (お米から作る), y añade さ a la raíz de los adjetivos (高さ, 重さ, 静かさ, よさ) para convertir cualquier adjetivo en un sustantivo limpio y medible listo para conversaciones cotidianas en Tokio, mostradores de objetos perdidos y formularios de envío.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Observa cláusulas relativas analizadas dentro de oraciones",
        reason: "Visualiza cómo los modificadores de varias palabras se unen directamente al sustantivo que describen.",
      },
      {
        name: "言葉 · Kotoba",
        action: "Explora sustantivos abstractos con 〜さ",
        reason: "Revisa lecturas y ejemplos de 高さ, 重さ, 難しさ y 楽しさ.",
      },
    ],
  },

  "potential-verbs-can-do": {
    status: "draft",
    hook: {
      setting:
        "11:20 a. m. · Una soleada cocina comunitaria en Kichijōji, donde Leo acaba de inscribirse en una clase de cocina casera de los sábados",
      text: "En la Lección 34 aprendiste a decir «puedo cocinar» con **`料理を作ることができます`**. Eso funciona en todas partes; sin embargo, escucha a hablantes nativos en una cocina, cafetería o estación de tren y notarás que casi siempre usan una versión turbo más ágil y rápida de una sola palabra: **`作れる`**, **`読める`**, **`話せる`**, **`食べられる`**. ¡Bienvenido a los **verbos potenciales (`可能形`)**!, la mejora del N4 que reduce tus oraciones a la mitad, combina con elegancia con **`が`** y por fin explica por qué «puedo ver el monte Fuji desde aquí» usa **`見える`** en lugar de `見られる`.",
    },
    sections: {
      "potential-conjugation": {
        heading: "Construir verbos potenciales: Godan -える, Ichidan -られる e irregulares",
        blocks: [
          {
            paragraphs: [
              "Aquí tienes el mejor regalo de los verbos potenciales: **absolutamente todo verbo potencial en japonés se convierte en un verbo Ichidan regular**, lo que significa que una vez construido, su forma cortés simplemente cambia `る` por `ます` (`読める` → `読めます`, `読めない`, `読めました`).",
              "Ahora aprende las tres recetas claras de conjugación:\n1. **Verbos Godan**: cambia el sonido **`-u`** final a la columna **`-e`** y agrega **`る`**.\n   • `読む` (leer) → **`読める`** (poder leer)\n   • `話す` (hablar) → **`話せる`** (poder hablar)\n   • `書く` (escribir) → **`書ける`** (poder escribir)\n   • `行く` (ir) → **`行ける`** (poder ir)\n   • `泳ぐ` (nadar) → **`泳げる`** (poder nadar)\n   • `買う` (comprar) → **`買える`** (poder comprar)\n   • `作る` (hacer) → **`作れる`** (poder hacer)\n2. **Verbos Ichidan**: quita `る` y agrega **`られる`**.\n   • `食べる` (comer) → **`食べられる`** (poder comer)\n   • `見る` (ver/mirar) → **`見られる`** (poder ver/mirar)\n   • `寝る` (dormir) → **`寝られる`** (poder dormir)\n   *(¡Alerta de atajo hablado! En el habla informal de Tokio la gente quita con mucha frecuencia la `ら`, diciendo **`食べれる`** y **`見れる`**. Se llama `ら抜き言葉`, es súper común en conversación, ¡pero mantén el **`られる`** completo para el habla cortés y los exámenes JLPT!)*\n3. **Verbos irregulares**:\n   • `する` (hacer) → **`できる`** (poder hacer — ¡este ya lo conoces!)\n   • `来る (くる)` (venir) → **`来られる (こられる)`** (poder venir — ¡fíjate en `こ`, no `き`!).",
            ],
          },
          {
            title: "Verbos potenciales en los tres grupos",
            items: [
              {
                en: "Leo puede hablar un poco de japonés.",
                literal: "Leo-san en-cuanto-a, japonés (sujeto) un-poco puede-hablar.",
                note: "Godan 話す → 話せる → 話せます.",
              },
              {
                en: "¿Puedes comer comida picante también?",
                literal: "Picante comida-también puedes-comer-?",
                note: "Ichidan 食べる → 食べられる → 食べられます.",
              },
              {
                en: "¿Puedes venir a la fiesta de mañana?",
                literal: "A-la-fiesta-de-mañana puedes-venir-?",
                note: "¡Irregular 来る → 来られる (こられる)!",
              },
              {
                en: "Aquí solo se puede usar efectivo.",
                literal: "Aquí efectivo-solo puede-usar-no (= ¡solo efectivo!).",
                note: "Godan 使う → 使える → 使えません («no se puede usar»).",
              },
            ],
          },
        ],
      },
      "potential-particle-ga": {
        heading: "Cambio de partícula: por qué los verbos potenciales aman が (en lugar de を)",
        blocks: [
          {
            paragraphs: [
              "¿Recuerdas el escuadrón de `が` de la Lección 30 (`わかる`, `できる`, `好き`)? Como los verbos potenciales describen una **capacidad o estado** («es legible / es hablable»), la partícula de objeto directo **`を` normalmente cambia a `が`**.",
              "Compara:\n• Acción normal: `漢字**を**読みます` («Leo kanji»)\n• Capacidad potencial: **`漢字が読めます`** («Puedo leer kanji»)\n• Acción normal: `お寿司**を**食べます` («Como sushi»)\n• Capacidad potencial: **`お寿司が食べられます`** («Puedo comer sushi»)",
              "Nota: de vez en cuando escucharás a hablantes nativos conservar `を` en oraciones largas (`この店のラーメンを食べられる`) y no es un desastre; sin embargo, **`が`** es la partícula limpia, estándar y preferida en el JLPT para los verbos potenciales. (Otras partículas distintas de `を` —como `に`, `へ`, `で`, `と`— nunca cambian: `パーティーに行けます` «Puedo ir a la fiesta», `カードで払えます` «Se puede pagar con tarjeta».)",
            ],
          },
          {
            title: "¡No digas 来れる (きれる) ni するられる!",
            wrong: {
              literal: "Lectura incorrecta en 来る (こられる, no きられる) y potencial incorrecto para する (できる).",
            },
            right: {
              en: "¿Puedes venir a la fiesta mañana? Sé cocinar.",
            },
            explanation:
              "El irregular する siempre se convierte en できる, y 来る (くる) se convierte en 来られる (こられる — pronunciado ko-ra-re-ru).",
          },
        ],
      },
      "mieru-kikoeru-vs-potential": {
        heading: "Percepción espontánea: 見える y 聞こえる vs. 見られる y 聞ける",
        blocks: [
          {
            paragraphs: [
              "¡Ahora desbloquea una de las distinciones más ingeniosas y gratificantes de todo el JLPT N4! El japonés divide «poder ver» en **`見える (みえる)`** frente a **`見られる (みられる)`**, y «poder oír» en **`聞こえる (きこえる)`** frente a **`聞ける (きける)`**.",
              "Aquí tienes la regla cristalina:\n1. **`見える` (ser visible) y `聞こえる` (ser audible)** = **¡percepción espontánea y natural!** Tus ojos o tus oídos simplemente lo captan sin comprar boleto ni hacer un esfuerzo: **`窓から富士山が見えます`** («¡Se ve el monte Fuji desde la ventana!»), **`外から鳥の声が聞こえます`** («¡Se escuchan pájaros cantando afuera!»), **`後ろの席でも黒板が見えますか`** («¿Se ve el pizarrón también desde el asiento de atrás?»).\n2. **`見られる` (poder ver/mirar) y `聞ける` (poder escuchar)** = **¡acción intencional hecha posible por circunstancias, boletos o equipo!** **`この映画館で古い映画が見られます`** («¡En este cine se pueden ver películas antiguas!»), **`このアプリで日本のラジオが聞けます`** («¡En esta aplicación puedes escuchar radio japonesa!»).",
              "Ponte a prueba en dos segundos: si el monte Fuji entra de forma natural en tus ojos al abrir las cortinas, eso es **`見える`**. Si compraste un boleto de museo para poder contemplar una pintura rara, eso es **`見られる`**.",
              "Un detalle práctico más que salva a los principiantes de una trampa sutil: fíjate en que los **verbos no volitivos / involuntarios** (como `わかる` «entender», `ある` «existir» o `雨が降る` «llover») **NO** tienen forma potencial; nunca dices *wakareru* para «poder entender» (`わかります` ya incluye «entender / poder entender»). Mientras tanto, una vez que construyes cualquier verbo potencial regular (`話せる`, `読める`, `食べられる`, `来られる`), puedes enchufarlo libremente en todos los patrones del N4 que aprenderás a continuación: `日本語が話せるようになった` («¡Logré poder hablar japonés!»), `行けるかどうかわからない` («¡No sé si podré ir!») y `食べられるもの` («cosas que puedo comer»).",
            ],
          },
          {
            title: "見える / 聞こえる vs. 見られる / 聞ける",
            body: "• **Vista y sonido naturales / sin esfuerzo**: `富士山が見える` (El monte Fuji es visible), `音楽が聞こえる` (Se oye música desde al lado)\n• **Oportunidad intencional / acceso**: `この映画が見られる` (Se puede ver esta película), `ライブで生演奏が聞ける` (Se puede escuchar música en vivo en el concierto)",
          },
        ],
      },
      "saturday-cooking-class": {
        heading: "Clase de cocina y aclarando 見える vs. 見られる",
        blocks: [
          {
            paragraphs: [
              "Ponte un delantal con Leo y Mika en la cocina comunitaria de Kichijōji, donde las sartenes chisporrotean, el monte Fuji se asoma por la ventana del quinto piso y los verbos potenciales vuelan por todo el mostrador.",
              "Antes de empezar a voltear tamagoyaki, atrapa dos detalles reales adicionales sobre los verbos potenciales que harán tu comprensión auditiva el doble de aguda. Primero, recuerda cómo los **verbos Ichidan** como `食べる` y `見る` tienen formas potenciales oficiales **`食べられる`** y **`見られる`**, mientras que en el habla cotidiana de Tokio los amigos las acortan constantemente a **`食べれる`** y **`見れる`** (llamado `ら抜き言葉`, «habla sin ら»). Usa el `られる` completo en japonés laboral cortés, escritura y exámenes JLPT, y sonríe con complicidad cuando escuches a Mika o a un cliente habitual decir informalmente `辛いもの食べれる？`.",
              "Segundo, fíjate en cómo los verbos potenciales combinan de maravilla con **`〜しか〜ない`** («solo / nada más que») y **`もう`** («ya»). Decir **`まだひらがなしか読めません`** («Todavía solo puedo leer hiragana») o **`もう一人で電車に乗れます`** («¡Ya puedo subir al tren yo solo!») te permite hablar con honestidad y naturalidad sobre tus habilidades y avances exactos. Y no olvides **`見える`** frente a **`見られる`**: cuando el monte Fuji aparece entre las nubes justo afuera de la ventana de la cocina, todos gritan **`富士山が見える！`**, ¡nunca `見られる`!",
            ],
          },
          {
            title: "Percepción natural (見える・聞こえる) vs. acceso intencional (見られる・聞ける)",
            items: [
              {
                en: "En las mañanas despejadas, el monte Fuji se ve desde la ventana de mi departamento.",
                literal: "Despejada mañana en-cuanto-a, del-departamento ventana-desde monte-Fuji es-visible.",
                note: "Vista natural, sin esfuerzo → 見える.",
              },
              {
                en: "Se escucha el sonido de una guitarra desde el cuarto de al lado.",
                literal: "Del-cuarto-de-al-lado guitarra-de sonido es-audible.",
                note: "Sonido natural que llega a tus oídos sin esfuerzo → 聞こえる.",
              },
              {
                en: "En este museo de arte se pueden ver famosos grabados ukiyo-e.",
                literal: "En-este-museo, famosos ukiyo-e se-pueden-ver.",
                note: "Acceso / oportunidad intencional → 見られる.",
              },
            ],
          },
          {
            title: "Dominando el tamagoyaki en la cocina comunitaria",
            location: "Centro Comunitario de Kichijōji · Cocina del 5.º piso",
            lines: [
              {
                speaker: "Instructora",
                en: "¡Hola a todos! Hoy en treinta minutos lograrán preparar una deliciosa tortilla japonesa enrollada.",
              },
              {
                speaker: "Leo",
                en: "¡Disculpe, profesora! Desde aquí veo muy bien sus manos. Ah, me preocupa un poco si podré enrollar bien el huevo con palillos…",
              },
              {
                speaker: "Mika",
                en: "¡Tranquilo, Leo, tú ya sabes usar muy bien los palillos! ¡Guau, mira afuera de la ventana! ¡Hoy se ve el monte Fuji!",
              },
              {
                speaker: "Leo",
                en: "¡Guau, es verdad! ¡Poder ver el monte Fuji mientras cocinamos es lo máximo!",
              },
            ],
            punchline:
              "El primer tamagoyaki de Leo parecía un poco un acordeón dorado, pero sabía tan bien que Mika le pidió la receta de inmediato.",
          },
          {
            title: "Planeando una noche de jazz después",
            location: "Caminata por Nakamichi-dōri · 2:00 p. m.",
            lines: [
              {
                speaker: "Leo",
                en: "¡Escuché que esta noche se puede escuchar música en vivo en ese café de jazz! ¿Puedes ir, Mika?",
              },
              {
                speaker: "Mika",
                en: "¡Sí, puedo llegar para las siete! Ah, me pregunto si se puede usar tarjeta de crédito.",
              },
              {
                speaker: "Leo",
                en: "Si mal no recuerdo solo se puede usar efectivo, ¡así que saquemos dinero en la estación de camino!",
              },
            ],
            punchline:
              "Ambos llegaron a las 6:55, consiguieron asientos en primera fila donde cada nota de saxofón se oía (`聞こえる`) con total claridad y celebraron los nuevos superpoderes de Leo con los verbos potenciales.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "poder hablar / poder leer / poder escribir",
        note: "Potencial Godan: cambia el -u final a -e + る",
      },
      {
        meaning: "poder comer / poder ver o mirar",
        note: "Potencial Ichidan: quita る + られる",
      },
      {
        meaning: "poder venir / poder hacer",
        note: "Potenciales irregulares de 来る y する",
      },
      {
        meaning: "ser visible / ser audible (espontáneo)",
        note: "Percepción natural que llega a tus ojos u oídos sin esfuerzo",
      },
      {
        meaning: "tortilla japonesa enrollada",
        note: "Clásico favorito de bentō y cocina casera",
      },
      { meaning: "enrollar, envolver", note: "Godan く → potencial 巻ける" },
      {
        meaning: "actuación musical en vivo",
        note: "生 (en vivo/fresco) + 演奏 (interpretación)",
      },
      { meaning: "efectivo", note: "現金しか使えません = Solo efectivo" },
      {
        meaning: "a la mano, las manos (al trabajar)",
        note: "手元がよく見える = se ven bien las manos",
      },
      {
        meaning: "solo ~ (nada más que ~)",
        note: "Siempre va con negación: 現金しか使えない",
      },
    ],
    miniChecks: {
      "l46-check-godan-pot": {
        prompt: "¿Cuál es la forma potencial del verbo Godan 泳ぐ (およぐ — «nadar»)?",
        choices: ["泳ぐられる", "泳げる", "泳がる", "泳ぎる"],
        explanation:
          "Los verbos Godan cambian su sílaba -u final a la columna -e + る: 泳ぐ (gu) → 泳げる (geru).",
      },
      "l46-check-ga": {
        prompt: "Elige la partícula más natural: 私は日本語の新聞 ___ 読めます。",
        choices: ["が", "に", "で", "へ"],
        explanation: "Los verbos potenciales normalmente marcan el objeto de capacidad con が: 新聞が読めます.",
      },
      "l46-check-mieru": {
        prompt:
          "Abres las cortinas de tu hotel y el monte Fuji está justo frente a tus ojos. ¿Qué verbo queda mejor?",
        choices: [
          "窓から富士山が見えます！",
          "窓から富士山を見られます！",
          "窓から富士山が聞こえます！",
          "窓から富士山を聞けます！",
        ],
        explanation: "La percepción visual espontánea y sin esfuerzo usa 見える (富士山が見えます).",
      },
      "l46-check-kikoeru": {
        prompt:
          "La conexión telefónica se entrecorta y quieres decir «¡No te escucho bien!». ¿Qué oración es correcta?",
        choices: ["声がよく聞けません。", "声がよく聞こえません。", "声をよく見えます。", "声が見られません。"],
        explanation:
          "Si un sonido llega o no naturalmente a tus oídos usa 聞こえる / 聞こえません («¡No te oigo!»).",
      },
    },
    takeaway:
      "Construye verbos potenciales ágiles con precisión —Godan cambia -u a -e + る (読める, 話せる, 泳げる), Ichidan agrega られる (食べられる, 見られる), する → できる y 来る → 来られる (こられる)— y marca el objeto de capacidad con が. Reserva 見える y 聞こえる para la percepción natural sin esfuerzo (富士山が見える, 声が聞こえない), y usa 見られる / 聞ける para oportunidades intencionales, boletos de museo, espectáculos en vivo, aplicaciones de streaming y acceso cotidiano en todo Japón; además, recuerda que todo verbo potencial se conjuga con total regularidad como un verbo Ichidan en cualquier tiempo.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practica la forma potencial en todos los grupos verbales",
        reason: "Ejercita las conversiones Godan -える e Ichidan -られる hasta volverlas automáticas.",
      },
      {
        name: "活用 · Katsuyō",
        action: "Consulta tablas de verbos potenciales",
        reason: "Verifica la raíz potencial y las formas corteses de cualquier verbo complicado.",
      },
    ],
  },
};

export const WRAP_UPS_44_46 = {
  "called-named-to-iu":
    "〜という presenta un nombre o una definición, con 〜っていう como variante hablada coloquial. 〜ということ empaqueta una cláusula como un hecho o significado; 〜と言われている informa lo que se dice en general, y 〜と言ってもいい ofrece una caracterización con cautela.",
  "noun-modifiers-relative-clauses":
    "Una cláusula en forma llana puede modificar directamente a un sustantivo desde delante, como en 昨日買った本 («el libro comprado ayer»). で作る suele identificar un material reconocible y から作る un ingrediente transformado. Agrega さ a las raíces de adjetivos correspondientes para formar sustantivos como 高さ («altura»).",
  "potential-verbs-can-do":
    "Las formas potenciales Godan cambian el sonido final de la fila u a la fila e más る; los verbos Ichidan agregan られる tras quitar る. Las formas irregulares son できる y 来られる. Las expresiones potenciales suelen marcar el objeto con が; 見える y 聞こえる describen lo que se puede ver u oír sin enfatizar una oportunidad intencional.",
};

export const MEDIA_44_46 = {
  "called-named-to-iu.hero": {
    alt: "Leo explicando una barquita de papel con takoyaki chisporroteante a un amigo de visita bajo faroles brillantes de festival",
    caption: "Presentando nombres, definiciones y platillos locales con という y el coloquial って.",
  },
  "called-named-to-iu.section.naming-to-iu-and-tte": {
    alt: "Una mujer le muestra una máscara de festival a su amigo",
    caption: "Nombrar y presentar cosas: 〜という y el coloquial 〜って",
  },
  "called-named-to-iu.section.to-iu-koto-fact-meaning": {
    alt: "Una mujer sentada junto a un programa ilustrado del festival",
    caption: "Empaquetar una cláusula completa como hecho o significado: 〜ということ",
  },
  "called-named-to-iu.section.to-iwarete-iru-and-to-ittemo-ii": {
    alt: "Vecinos conversan bajo árboles de otoño en un festival",
    caption: "Dichos generales (と言われている) y matices inteligentes (と言ってもいい)",
  },
  "called-named-to-iu.section.autumn-festival-tour": {
    alt: "Tres amigos pasean bajo faroles en un festival de otoño",
    caption: "Guiando a Sam por el Festival de Otoño de Kichijōji",
  },

  "noun-modifiers-relative-clauses.hero": {
    alt: "Leo haciendo mímica para describir su paraguas perdido en el mostrador de objetos perdidos de una estación de Tokio mientras el empleado sostiene tres paraguas",
    caption: "Apilando minioraciones completas justo antes del sustantivo: 昨日駅に忘れた傘.",
  },
  "noun-modifiers-relative-clauses.section.relative-clauses-before-noun": {
    alt: "Un paraguas rojo con mango de madera se distingue entre otros en una estación",
    caption: "Apilar oraciones completas antes de un sustantivo (cláusulas relativas)",
  },
  "noun-modifiers-relative-clauses.section.materials-kara-vs-de": {
    alt: "Un vaso de vidrio descansa sobre una mesa de madera junto a arena",
    caption: "De qué están hechas las cosas: 〜で作る vs. 〜から作る",
  },
  "noun-modifiers-relative-clauses.section.adjective-to-noun-sa": {
    alt: "Dos personas miran a través de un jardín hacia una torre alta",
    caption: "Convertir adjetivos en sustantivos: 〜さ (高さ・楽しさ・難しさ)",
  },
  "noun-modifiers-relative-clauses.section.lost-umbrella-rescue": {
    alt: "Un hombre habla con un empleado de estación junto a un paraguas rojo",
    caption: "Rescatando el paraguas tan específico de Leo",
  },

  "potential-verbs-can-do.hero": {
    alt: "Leo volteando con orgullo una tortilla tamagoyaki dorada en la cocina de una clase de cocina con Mika animándolo y el monte Fuji afuera de la ventana",
    caption: "Lo que puedes cocinar (作れる) frente a lo que naturalmente se presenta ante tus ojos (富士山が見える).",
  },
  "potential-verbs-can-do.section.potential-conjugation": {
    alt: "Un joven anda cómodamente en bicicleta por un sendero junto al río",
    caption: "Construir verbos potenciales: Godan -える, Ichidan -られる e irregulares",
  },
  "potential-verbs-can-do.section.potential-particle-ga": {
    alt: "Un joven se prepara para cocinar en una cocina comunitaria",
    caption: "Cambio de partícula: por qué los verbos potenciales aman が (en lugar de を)",
  },
  "potential-verbs-can-do.section.mieru-kikoeru-vs-potential": {
    alt: "El monte Fuji y un campanario son visibles a través de una ventana abierta",
    caption: "Percepción espontánea: 見える y 聞こえる vs. 見られる y 聞ける",
  },
  "potential-verbs-can-do.section.saturday-cooking-class": {
    alt: "Dos amigos cocinan en una cocina con el monte Fuji afuera",
    caption: "Clase de cocina y aclarando 見える vs. 見られる",
  },
};

export const META_44_46 = {
  "called-named-to-iu": {
    levelBadge: "JLPT N4",
    title: "Llamado, de nombre y poner palabras entre comillas (という・って)",
    subtitle: "Presentar nombres y conceptos con という, ということ, と言われている, と言ってもいい y って",
    summary:
      "Explicar un platillo local desconocido de festival a un amigo de visita desbloquea toda la familia という: desde «una cafetería llamada Kohaku» hasta «se dice que…» y el coloquial hablado って.",
    focusPoints: [
      "Nombrar y definir: 〜という y el coloquial 〜って",
      "Convertir una cláusula en hecho o significado: 〜ということ",
      "Dichos generales y matices: 〜と言われている y 〜と言ってもいい",
    ],
  },
  "noun-modifiers-relative-clauses": {
    levelBadge: "JLPT N4",
    title: "Modificadores nominales: describir antes del sustantivo",
    subtitle: "Cláusulas relativas en forma llana (昨日買った本), materiales con から作る y adjetivo a sustantivo con さ",
    summary:
      "Leo intenta decir «el paraguas que olvidé ayer en la estación» y descubre que el japonés apila minioraciones enteras directamente delante del sustantivo, además de cómo さ convierte adjetivos como 高い en sustantivos como 高さ.",
    focusPoints: [
      "Cláusulas relativas en forma llana (昨日買った本・母が作ったカレー)",
      "Materiales y origen: 〜から作る / 〜で作る",
      "Convertir adjetivos en sustantivos: 〜さ (高さ・楽しさ・難しさ)",
    ],
  },
  "potential-verbs-can-do": {
    levelBadge: "JLPT N4",
    title: "Lo que puedes (y no puedes) hacer: verbos potenciales",
    subtitle: "Conjugación potencial (られる / -える), partícula が y 見える / 聞こえる vs. potencial",
    summary:
      "Inscribirse en una clase de cocina del barrio le enseña a Leo a decir qué puede leer, comer y cocinar, además de por qué «puedo ver el monte Fuji desde aquí» usa 見える en lugar de 見られる.",
    focusPoints: [
      "Conjugación potencial: Ichidan られる, Godan -える, できる・こられる",
      "Marcar el objeto con が en oraciones potenciales",
      "Percepción espontánea (見える・聞こえる) vs. potencial",
    ],
  },
};
