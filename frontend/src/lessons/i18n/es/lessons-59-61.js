// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 59: starting-continuing-finishing
 * - Lesson 60: timing-tokoro-bakari-madeni
 * - Lesson 61: while-during-aida-okini
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_59_61 = {
  "starting-continuing-finishing": {
    status: "draft",
    hook: {
      setting:
        "4:50 p. m. · Caminando por Nakamichi-dōri en Kichijōji cuando el cielo se abre de golpe sin previo aviso",
      text: "Un segundo Leo está admirando una taza de café de cerámica en el escaparate de una tienda; al segundo siguiente, gotas enormes de lluvia *estallan de repente de la nada* (**`雨が降り出した！`**). De vuelta dentro de Kissaten Kohaku, abre su cuaderno de ejercicios de N4 (**`勉強し始める`**), sigue leyendo con constancia durante una hora (**`読み続ける`**) y por fin termina el capítulo completo (**`読み終わる`**). El japonés sigue con precisión el **ciclo de vida exacto de cualquier acción** —inicio gradual, estallido repentino, persistencia continua y finalización completa— simplemente acoplando **cuatro pequeños verbos auxiliares** directamente a la **raíz `ます`** de cualquier verbo: **`始める`**, **`出す`**, **`続ける`** y **`終わる`**.",
    },
    sections: {
      "hajimeru-vs-dasu": {
        heading: "Empezar gradualmente (〜始める) vs. estallar de repente (〜出す)",
        blocks: [
          {
            paragraphs: [
              "Tanto **`V(raíz ます) + 始める (はじめる)`** como **`V(raíz ます) + 出す (だす)`** significan **«empezar / comenzar a hacer V»**, ¡pero pintan películas completamente distintas en tu cabeza!",
              "1. **`〜始める`** (verbo Ichidan) = **inicio normal, intencional o gradual**.\n   • `去年の春から日本語を勉強し始めました` («Empecé a estudiar japonés la primavera pasada»).\n   • `公園の桜が咲き始めました` («Los cerezos del parque han empezado a florecer»).\n   • `そろそろ晩ご飯を作り始めよう` («Empecemos pronto a preparar la cena»).\n2. **`〜出す`** (verbo Godan en `す`) = **¡estallido REPENTINO, inesperado o impulsivo!**\n   • **`急に雨が降り出しました！`** («¡De repente empezó a llover a cántaros!»)\n   • **`赤ちゃんが急に泣き出した`** («¡El bebé rompió a llorar de repente!»)\n   • **`その冗談を聞いて、みんな笑い出した！`** («Al escuchar ese chiste, ¡todos estallaron en risas!»)\n   • **`もちが急に走り出した！`** («¡Mochi salió corriendo de repente!»)",
              "¿Notas el contraste? *Nunca* dirías `日本語を勉強し出した` para una meta de estudio planeada (¡usa `勉強し始めた`!), mientras que `急に笑い出した` («¡estalló en risas!») y `雨が降り出した` («¡se soltó la lluvia de repente!») capturan una sorpresa y energía que `始める` simplemente no puede igualar. *(Extra: `〜出す` también conserva su sentido literal de «hacia afuera» en compuestos como `取り出す` «sacar» y `思い出す` «recordar / sacar un recuerdo».)*",
            ],
          },
          {
            title: "Inicios graduales (〜始める) vs. estallidos repentinos (〜出す)",
            items: [
              {
                en: "Empecé a tomar clases de piano el mes pasado.",
                literal: "Mes-pasado-desde piano aprender-empecé.",
                note: "Inicio planeado e intencional → 始める.",
              },
              {
                en: "¡En el instante en que salí de casa, empezó a llover de repente!",
                literal: "Casa salí-instante-en, lluvia caer-estalló.",
                note: "¡Inicio repentino e inesperado → 出す!",
              },
              {
                en: "Al escuchar la historia graciosa de Leo, todos estallaron en risas.",
                literal: "De-Leo graciosa historia escuchando, todos reír-estallaron.",
              },
              {
                en: "¡Por fin las hojas de otoño han empezado a ponerse rojas, verdad!",
                literal: "Por-fin hojas-de-otoño rojas-volverse-empezaron-verdad.",
              },
            ],
          },
        ],
      },
      "tsuzukeru-continuing": {
        heading: "Seguir adelante: V(raíz ます) + 続ける (つづける)",
        blocks: [
          {
            paragraphs: [
              "Una vez que una acción está en marcha, ¿cómo dices **«seguir haciendo V / continuar haciendo V»** sin parar? Acopla **`続ける`** (verbo Ichidan) directamente a la **raíz `ます`**:",
              "• **`雨が三日間降り続けています`** («¡Ha seguido lloviendo durante tres días seguidos!»)\n• **`これからも日本語を勉強し続けたいです`** («¡Quiero seguir estudiando japonés de aquí en adelante también!»)\n• **`一時間ずっと歩き続けました`** («¡Seguí caminando sin parar durante una hora!»)\n• **`どんなに難しくても、諦めずに挑戦し続けます`** («¡Por muy difícil que sea, seguiré desafiándome sin rendirme!»)",
              "Fíjate en que **`〜続ける`** funciona con total naturalidad tanto para **acciones continuas sin parar** (`三時間走り続けた` — corrí durante 3 horas seguidas) como para **hábitos persistentes a largo plazo** (`五年間日記を書き続けている` — llevo cinco años escribiendo un diario).",
            ],
          },
          {
            title: "¡No pongas la forma て ni la forma de diccionario antes de 始める・続ける・終わる・出す!",
            wrong: {
              literal:
                "Los auxiliares de fase se acoplan SOLO a la raíz ます (nunca a la forma て ni a la forma de diccionario).",
            },
            right: {
              en: "Terminé de leer el libro. De repente empezó a llover.",
            },
            explanation:
              "Los cuatro auxiliares de fase (始める, 出す, 続ける, 終わる) se acoplan directamente a la raíz ます del verbo: 読み終わる, 降り出す, 勉強し始める, 歩き続ける.",
          },
        ],
      },
      "owaru-finishing-completely": {
        heading: "Cruzar la línea de meta: V(raíz ます) + 終わる (おわる)",
        blocks: [
          {
            paragraphs: [
              "Por último, cuando una acción cruza la línea de meta por completo —el libro está leído, la cena está comida, el informe está escrito—, acopla **`終わる`** (verbo Godan en `る`) a la **raíz `ます`**:",
              "• **`やっとレポートを書き終わりました！`** («¡Por fin terminé de escribir el informe!»)\n• **`その本を読み終わったら、貸してくれませんか`** («Cuando termines de leer ese libro, ¿me lo podrías prestar?»)\n• **`ご飯を食べ終わってから、お皿を片づけましょう`** («¡Después de terminar de comer, recojamos los platos!»)",
              "Comparación rápida con el **`〜てしまう`** de la Lección 54: **`全部食べ終わりました`** informa de forma neutral y satisfecha que se completó la tarea («Terminé de comer»), mientras que **`全部食べてしまいました`** añade un toque emocional («¡Terminé comiéndomelo todo!»). ¡Ambos son utilísimos, y **`〜終わる`** combina de maravilla con `〜たら` (`書き終わったら`) y `〜てから` (`食べ終わってから`)!",
            ],
          },
          {
            title: "Persistir (〜続ける) y terminar (〜終わる) en la vida diaria",
            items: [
              {
                en: "Ha seguido lloviendo sin parar desde la mañana.",
                literal: "Mañana-desde continuamente lluvia caer-continuando-está.",
              },
              {
                en: "¡Cuando termines de leer esta novela, cuéntame tus impresiones!",
                literal: "Esta novela leer-terminar-cuando, impresiones cuéntame-verdad!",
              },
              {
                en: "Juguemos videojuegos después de terminar la tarea.",
                literal: "Tarea hacer-terminando-después, juego hagamos.",
              },
            ],
          },
          {
            title: "El ciclo de vida de la acción en cuatro etapas (¡todo sobre la raíz ます!)",
            body: "• **Inicio gradual / planeado**: `Vます + 始める` (`勉強し始める`)\n• **Estallido repentino**: `Vます + 出す` (`雨が降り出す`, `笑い出す`)\n• **Seguir adelante**: `Vます + 続ける` (`降り続ける`, `歩き続ける`)\n• **Terminar por completo**: `Vます + 終わる` (`読み終わる`, `書き終わる`)",
          },
        ],
      },
      "sudden-storm-on-nakamichi": {
        heading: "Tormenta repentina y terminar el capítulo en Kohaku",
        blocks: [
          {
            paragraphs: [
              "Corre junto a Leo y Mika para escapar de una tormenta repentina en Kichijōji y entrar al calor de Kissaten Kohaku, observando cómo los cuatro auxiliares de fase (`降り出す`, `降り続ける`, `読み始める`, `読み終わる`) narran una acogedora tarde lluviosa.",
              "Antes de entrar corriendo, toma nota de dos consejos extra del día a día que hacen que los verbos compuestos de fase se sientan completamente naturales. Primero, observa cómo **cada auxiliar aporta su propio grupo verbal** al compuesto final: **`始める`** y **`続ける`** son verbos Ichidan (`始めます / 始めた`, `続けます / 続けた`), mientras que **`出す`** y **`終わる`** son verbos Godan (`出します / 出した`, `終わります / 終わった`). ¡Eso significa que el grupo del verbo original ya no importa una vez que acoplas el auxiliar a su raíz `ます`: solo se conjuga el auxiliar final!",
              "Segundo, fíjate en lo que ocurre con los **verbos con `する`** como `勉強する` («estudiar») o `掃除する` («limpiar»): simplemente toma la raíz `ます`, que es `し`, y acopla el auxiliar directo ahí (`勉強し始める`, `勉強し続ける`, `掃除し終わる`). Incluso escucharás a hablantes nativos usar `〜始める`, `〜続ける` y `〜終わる` directamente con sustantivos (`勉強を始める`, `食事を続ける`), ¡pero acoplarlos a la raíz `ます` del verbo te permite describir *cualquier* acción —desde `泣き出す` («romper a llorar») hasta `食べ終わる` («terminar de comer»)— en una sola palabra limpia e inolvidable!",
              "Un matiz divertido más para **`〜出す`**: además del clima repentino (`降り出す`, `吹き出す` «empezar a soplar el viento») y las emociones repentinas (`笑い出す`, `泣き出す`), los hablantes de japonés también lo usan cuando alguien se lanza de golpe en movimiento, como `犬が急に走り出した！` («¡El perro salió corriendo de repente!»). Siempre que una escena pasa de la calma al movimiento súbito en un instante, `Vます + 出す` es tu lente de acercamiento cinematográfico.",
              "¡Incluso puedes apilar estos auxiliares de fase limpiamente con otros patrones de N4 que ya dominas! Di **`読み始めたばかりです`** («¡Acabo de empezar a leerlo!»), **`降り続けそうです`** («¡Parece que seguirá lloviendo!») o **`書き終わらないといけません`** («¡Tengo que terminar de escribirlo!»). Como cada verbo compuesto de fase se comporta como un verbo regular de su auxiliar final (`始める/続ける` = Ichidan; `出す/終わる` = Godan), encajan de inmediato en formas potenciales, `〜たら`, `〜てしまう` y `〜ている` sin sorpresas irregulares, dándole a tus relatos un ritmo real desde la chispa inicial hasta el punto final.",
            ],
          },
          {
            title: "Apilar verbos de fase con otros patrones de N4",
            items: [
              {
                en: "Acabo de empezar a leer esta novela ayer.",
                literal: "Esta novela en-cuanto-a, ayer leer-empecé-recién es.",
              },
              {
                en: "De repente me empezó a doler el estómago y a mitad de camino ya no pude seguir caminando.",
                literal: "De-repente estómago doliendo, a-mitad caminar-continuar-no-poder-me-volví.",
              },
            ],
          },
          {
            title: "Escapando de un aguacero repentino",
            location: "Nakamichi-dōri · Corriendo hacia Kissaten Kohaku",
            lines: [
              {
                speaker: "Leo",
                en: "¡Uah! ¡De repente empezó a llover! ¡Y eso que hace un segundo estaba tan soleado!",
              },
              {
                speaker: "Mika",
                en: "¡Aah, corramos! Parece que va a seguir lloviendo así hasta el atardecer. ¡Resguardémonos de la lluvia en Kohaku!",
              },
              {
                speaker: "Kenji-san (mientras entran de golpe)",
                en: "¡Jajaja, ustedes dos entraron de golpe con tremendo impulso! Tomen, beban té caliente y recobren el aliento.",
              },
            ],
            punchline:
              "Mochi miró fijamente sus tenis empapados e inmediatamente estalló en risas —bueno, lo más cerca de reírse que puede estar una digna gata calicó.",
          },
          {
            title: "Terminando un capítulo entero con té caliente",
            location: "Kissaten Kohaku · Acogedora mesa junto a la ventana bajo la lluvia",
            lines: [
              {
                speaker: "Mika",
                en: "Ah, Leo, ¿ya empezaste a leer esa novela japonesa que compraste el otro día?",
              },
              {
                speaker: "Leo",
                en: "¡Sí! Empecé a leerla hace una semana y ¡justo ahora acabo de terminar el Capítulo 1!",
              },
              {
                speaker: "Mika",
                en: "¡Genial! Aunque haya palabras desconocidas, lo importante es seguir leyendo sin rendirse a mitad de camino, ¿verdad?",
              },
            ],
            punchline:
              "Para cuando la lluvia por fin paró, Leo ya iba a la mitad del Capítulo 2 —y tenía dominado cada verbo de fase.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "empezar, comenzar a hacer ~ (gradual / planeado)",
        note: "V(raíz ます) + 始める (Ichidan)",
      },
      {
        meaning: "estallar / empezar de repente a hacer ~",
        note: "V(raíz ます) + 出す (Godan す): 降り出す, 笑い出す, 泣き出す",
      },
      {
        meaning: "seguir haciendo ~, continuar haciendo ~",
        note: "V(raíz ます) + 続ける (Ichidan)",
      },
      {
        meaning: "terminar de hacer ~ por completo",
        note: "V(raíz ます) + 終わる (Godan る)",
      },
      {
        meaning: "resguardarse de la lluvia",
        note: "喫茶店で雨宿りする",
      },
      {
        meaning: "impresiones, opiniones (tras leer/ver algo)",
        note: "感想を教えて = ¡Cuéntame qué te pareció!",
      },
      {
        meaning: "Capítulo 1",
        note: "章 (しょう) = capítulo",
      },
      {
        meaning: "a mitad de camino, en el camino, en medio de",
        note: "途中で諦めないで = No te rindas a mitad de camino",
      },
      {
        meaning: "florecer",
        note: "桜が咲き始めました = Los cerezos empezaron a florecer",
      },
      {
        meaning: "impulso, fuerza, ímpetu",
        note: "すごい勢いで = con gran impulso",
      },
    ],
    miniChecks: {
      "l59-check-dasu": {
        prompt:
          "Mientras caminas afuera, de repente empiezan a caer gotas grandes de lluvia de la nada. ¿Qué verbo captura mejor ese estallido repentino?",
        choices: [
          "雨が降り終わりました。",
          "雨が降り出しました！",
          "雨が降る出しました！",
          "雨が降って出しました！",
        ],
        explanation:
          "Los inicios repentinos e inesperados usan V(raíz ます) + 出す → 降り出しました!",
      },
      "l59-check-hajimeru": {
        prompt:
          "Empezaste a estudiar japonés intencionalmente hace seis meses. ¿Qué oración es la más natural?",
        choices: [
          "半年前に日本語を勉強し出しました。",
          "半年前に日本語を勉強し始めました。",
          "半年前に日本語を勉強して始めました。",
          "半年前に日本語を勉強する始めました。",
        ],
        explanation:
          "Los inicios intencionales y planeados usan V(raíz ます) + 始める → 勉強し始めました.",
      },
      "l59-check-tsuzukeru": {
        prompt: "¿Cómo dices «Seguí caminando (歩く) durante dos horas»?",
        choices: [
          "二時間歩くて続けました。",
          "二時間歩く続けました。",
          "二時間歩き続けました。",
          "二時間歩いた続けました。",
        ],
        explanation:
          "Acopla 続ける directamente a la raíz ます (歩き + 続ける → 歩き続けました).",
      },
      "l59-check-owaru": {
        prompt: "¿Cómo dices «Cuando termine de escribir (書く) este correo, me voy a casa»?",
        choices: [
          "このメールを書き終わったら、帰ります。",
          "このメールを書いて終わったら、帰ります。",
          "このメールを書く終わったら、帰ります。",
          "このメールを書いた終わったら、帰ります。",
        ],
        explanation:
          "Acopla 終わる directamente a la raíz ます (書き + 終わる → 書き終わったら).",
      },
    },
    takeaway:
      "Acopla cuatro auxiliares de fase compactos directamente a la raíz ます de cualquier verbo para seguir una acción con claridad desde la chispa inicial hasta la línea de meta: 〜始める para inicios planeados o graduales (勉強し始める, 咲き始める), 〜出す para estallidos repentinos e inesperados de clima, emoción o movimiento (降り出す, 笑い出す, 走り出す), 〜続ける para persistencia sin parar o a largo plazo (降り続ける, 読み続ける), y 〜終わる para cruzar la línea de meta por completo (読み終わる, 書き終わる); recuerda que solo se conjuga el verbo auxiliar final en formas corteses, llanas, potenciales y condicionales siempre que narres historias, clima, estallidos repentinos o metas diarias de estudio en Japón —haciendo que cada relato fluya con naturalidad desde la primera chispa hasta el punto final, ya sea que cuentes un aguacero repentino en Tokio, una larga racha de estudio o el momento de terminar tu primera novela en japonés.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practicar raíces ます para verbos compuestos",
        reason:
          "Recordar al instante la raíz ます te permite acoplar 始める, 出す, 続ける y 終わる sin tropiezos.",
      },
      {
        name: "文解き · Fumitoki",
        action: "Analizar verbos compuestos de fase en contexto",
        reason:
          "Observa cómo aparecen los auxiliares de fase en relatos japoneses y reportes del clima.",
      },
    ],
  },

  "timing-tokoro-bakari-madeni": {
    status: "draft",
    hook: {
      setting:
        "4:42 p. m. · La entrada del apartamento de Leo, con las agujetas a medio atar, corriendo para llegar antes del cierre de las 5:00 p. m. de la oficina de correos cuando vibra su teléfono",
      text: "Mika llama justo cuando la mano de Leo toca la perilla de la puerta: «Oye, ¿estás libre?». Leo se ríe sin aliento: «¡Estoy literalmente **a punto de salir por la puerta** (`出るところ`)! Tengo que enviar un paquete **para las 5:00 p. m.** (`五時までに`) —¡y **acabo de terminar** de envolverlo hace treinta segundos (`包んだばかり`)!». Nota lo precisos que se vuelven los marcadores de tiempo del japonés en JLPT N4: **`ところ`** hace zoom al instante exacto de una acción (a punto de / justo en medio / literalmente recién terminado), **`〜たばかり`** captura esa sensación cercana de *«todavía se siente recién hecho / reciente»*, y **`までに`** marca una fecha límite estricta («para las 5:00») que NUNCA debes confundir con el **`まで`** de N5 («hasta las 5:00»).",
    },
    sections: {
      "precision-tokoro": {
        heading: "Precisión al segundo: 〜ところだ, 〜ているところだ y 〜たところだ",
        blocks: [
          {
            paragraphs: [
              "Literalmente, **`ところ (所)`** significa «lugar / punto». Pon un verbo justo delante de **`ところです`** y señalará el **punto exacto en el tiempo** en el que se encuentra la acción en este preciso segundo. Observa cómo cambiar SOLO la forma verbal desplaza la cámara por tres fotogramas al segundo:",
              "1. **`V(diccionario) + ところです`** = **¡Justo a punto de hacer V!**\n   • **`今、家を出るところです`** («¡Estoy literalmente a punto de salir de casa!»)\n   • **`これから晩ご飯を食べるところです`** («¡Estamos justo a punto de cenar!»)\n2. **`Vている + ところです`** = **¡Justo en medio de hacer V!**\n   • **`今、レポートを書いているところです`** («¡Estoy justo en medio de escribir el informe!»)\n   • **`ちょうどコーヒーを淹れているところだよ`** («¡Estoy justo preparando el café!»)\n3. **`Vた + ところです`** = **¡Literalmente ACABO de terminar V (hace segundos/minutos)!**\n   • **`今、駅に着いたところです`** («¡Literalmente acabo de llegar a la estación!»)\n   • **`さっき仕事が終わったところです`** («¡El trabajo literalmente acaba de terminar hace un momento!»)",
              "Fíjate en la naturalidad con la que **`今`** («ahora mismo»), **`ちょうど`** («justo / exactamente»), **`これから`** («a partir de ahora») y **`さっき`** («hace un momento») hacen equipo con **`〜ところです`** para dejar tu sincronización clarísima.",
            ],
          },
          {
            title: "Hacer zoom al momento exacto con 〜ところです",
            items: [
              {
                en: "Disculpa, justo ahora estoy literalmente a punto de almorzar.",
                literal: "Disculpa, ahora justo almuerzo comer-punto es.",
              },
              {
                en: "Ahora mismo estoy justo en medio de enviarle un correo al gerente.",
                literal: "Ahora, gerente-a correo enviando-punto es.",
              },
              {
                en: "¡Ay, el tren literalmente acaba de salir! Esperemos el siguiente.",
                literal: "¡Ay, tren ahora salió-punto es-sabes!",
              },
              {
                en: "Literalmente acabo de volver a casa hace un momento, así que todavía llevo puesto el abrigo.",
                literal: "Hace-un-momento volví-punto-porque, todavía abrigo llevo-puesto.",
              },
            ],
          },
        ],
      },
      "feels-recent-ta-bakari": {
        heading: "Se siente flamante y reciente: 〜たばかり (vs. 〜たところ)",
        blocks: [
          {
            paragraphs: [
              "Espera —si **`〜たところ`** significa «acabar de terminar», ¿qué es **`V(forma た) + ばかり`** («acabar de hacer ~»)? Aquí tienes una de las distinciones favoritas y más limpias del JLPT N4:",
              "• **`〜たところ`** es **tiempo OBJETIVO de cronómetro**: literalmente hace segundos o un par de minutos (`今着いたところ` — ¡llegué hace 10 segundos!). ¡NO puedes decir `先月日本へ来たところ` para algo de hace un mes!\n• **`〜たばかり`** es **tiempo SUBJETIVO y emocional**: se siente reciente *en tu corazón*, ¡ya sea que haya pasado hace 2 minutos O hace 3 meses! **`先月日本へ来たばかりです`** («¡*Acabo* de llegar a Japón el mes pasado!»), **`去年結婚したばかりです`** («¡Se *acaban* de casar el año pasado!»), **`買ったばかりのスマホを落とした！`** («¡Se me cayó el celular que *acabo* de comprar!»).",
              "Nota gramatical extra: como `ばかり` se comporta como un sustantivo/adjetivo な, al colocar **`〜たばかり`** antes de un sustantivo, conéctalo con **`の`**: **`届いたばかりの荷物`** («un paquete que acaba de llegar»), **`焼きたてのパン` / `買ったばかりの靴`** («zapatos que acabo de comprar»).",
            ],
          },
          {
            title: "¡No uses 〜たところ para sucesos de hace semanas o meses!",
            wrong: {
              literal:
                "たところ es estrictamente para momentos de hace segundos/minutos, no del mes pasado.",
            },
            right: {
              en: "Acabo de entrar a esta empresa el mes pasado.",
            },
            explanation:
              "Usa 〜たところ para hace literalmente segundos/minutos (今着いたところ); usa 〜たばかり para cualquier cosa que todavía se sienta reciente (minutos, semanas o incluso meses atrás).",
          },
        ],
      },
      "deadlines-madeni-vs-made": {
        heading: "Plazos estrictos (までに «para / antes de») vs. duración continua (まで «hasta»)",
        blocks: [
          {
            paragraphs: [
              "Por último, domina uno de los contrastes más evaluados —y más vitales en la práctica— del japonés: **`まで`** (Lección 18: **«hasta»**, ¡acción continua!) frente a **`までに`** (**«para / a más tardar»**, ¡una fecha límite puntual!).",
              "Siente la enorme diferencia en la vida real:\n• **`五時まで働きます`** (`まで` = ¡continuo!) → «Trabajaré *de forma continua hasta* las 5:00».\n• **`五時までにレポートを出します`** (`までに` = ¡plazo límite!) → «Entregaré el informe *para* las 5:00 (en cualquier momento antes de las 5:00: ¡4:15, 4:40, 4:59!)».",
              "Imagina decirle a tu jefe `五時までレポートを出します` sin `に`: ¡suena como si fueras a quedarte ahí parado entregando informes sin parar desde las 9:00 a. m. hasta las 5:00 p. m.! Recuerda la prueba de un segundo: **¿Estado/acción continua? → `まで`** (`五時まで待つ` — esperar hasta las 5:00). **¿Acción puntual completada antes de un límite? → `までに`** (`五時までに帰る` — volver a casa para las 5:00; `金曜日までに払う` — pagar para el viernes).",
            ],
          },
          {
            title: "Plazo límite までに («para») vs. continuo まで («hasta»)",
            items: [
              {
                en: "Tengo que enviar este paquete en la oficina de correos para las 5:00.",
                literal: "Este paquete 5-en-punto-para oficina-de-correos-a enviar-debo.",
                note: "¡Acción puntual antes de un cierre → までに!",
              },
              {
                en: "Estaré esperando en el café hasta las 5:00, ¿sí?",
                literal: "5-en-punto-hasta café-en estoy-esperando-verdad.",
                note: "Espera continua hasta las 5:00 → まで (¡sin に!).",
              },
              {
                en: "Por favor, inscríbete a más tardar el miércoles de la próxima semana.",
                literal: "Próxima-semana-de miércoles-para inscríbete-por-favor.",
              },
            ],
          },
          {
            title: "Guía rápida de precisión temporal",
            body: "• **Cámara al segundo (`ところ`)**: `V(dic.) + ところ` (a punto de) / `Vている + ところ` (en medio) / `Vた + ところ` (hace segundos)\n• **Se siente reciente (`たばかり`)**: `Vた + ばかり` (hace minutos, semanas o meses; `VたばかりのN`)\n• **Hasta vs. Para**: `まで` (continuo hasta) vs. `までに` (plazo límite puntual para)",
          },
        ],
      },
      "post-office-sprint-scene": {
        heading: "Ganarle al cierre de las 5:00 p. m. de la oficina de correos",
        blocks: [
          {
            paragraphs: [
              "Corre a toda velocidad por la calle principal de Kichijōji con Leo mientras compite contra el reloj de las 5:00 p. m. de la oficina de correos, poniendo a prueba `出るところ`, `包んだばかり`, `着いたところ` y `五時までに` bajo presión real de Tokio.",
              "Observa una frase extra supernatural escondida en el uso cotidiano de `ところ`: **`ちょうどいいところに来たね！`** («¡Llegaste justo en el mejor momento!»). Nota también con qué claridad **`〜たばかり`** te permite describir hitos de vida flamantes (`日本に来たばかり` — «recién llegado a Japón», `引っ越したばかり` — «recién mudado», `結婚したばかり` — «recién casados») incluso semanas o meses después, mientras que **`〜たところ`** mantiene su cronómetro estrictamente en los últimos segundos o minutos (`今豆を挽き終わったところ` — «¡literalmente acabo de terminar de moler los granos en este preciso segundo!»). ¡Y con **`まで`** («hasta») vs. **`までに`** («para») bien fijos, nunca volverás a perder un horario límite de tren, una devolución de biblioteca ni una entrega de oficina en Japón!",
              "Un truco práctico extra para **`ところ`**: incluso puedes omitir **`だ / です`** y añadir **`に`** (`ちょうど家を出るところに、電話がかかってきた` — «¡Justo cuando estaba a punto de salir de casa, entró una llamada!»). Ese pequeño sustantivo `ところ` convierte tu japonés en una cámara de alta velocidad que captura la vida al segundo, mientras `〜たばかり` y `〜までに` manejan recuerdos recientes y plazos estrictos sin esfuerzo.",
            ],
          },
          {
            title: "La llamada de las 4:42 p. m.",
            location: "Entrada del apartamento de Leo · Corriendo contra el reloj",
            lines: [
              {
                speaker: "Mika (al teléfono)",
                en: "¿Bueno, Leo? ¿Qué estás haciendo ahora mismo?",
              },
              {
                speaker: "Leo",
                en: "¡Ah, justo ahora estoy literalmente a punto de salir de casa! Le voy a mandar un paquete a mi hermana en Canadá, ¡y tengo que llegar a la oficina de correos para las 5:00!",
              },
              {
                speaker: "Mika",
                en: "¡Uy, apúrate! Entonces te espero en Kohaku hasta las 5:30, así que ven en cuanto termines de enviarlo.",
              },
              {
                speaker: "Leo",
                en: "¡Gracias! Literalmente acabo de cerrar la caja con cinta hace un segundo, ¡así que voy corriendo a toda velocidad!",
              },
            ],
            punchline:
              "Leo entró deslizando los pies por las puertas de la oficina de correos a las 4:56 p. m., envió la caja llena de matcha con cuatro minutos de sobra y entró tranquilo a Kohaku a las 5:12.",
          },
          {
            title: "Recobrando el aliento en Kissaten Kohaku",
            location: "Kissaten Kohaku · 5:12 p. m.",
            lines: [
              {
                speaker: "Mika",
                en: "¡Buen trabajo! ¿Llegaste a tiempo?",
              },
              {
                speaker: "Leo",
                en: "¡Sí, llegué apenas a tiempo cuatro minutos antes! Ah, Kenji-san, ¿está justo preparando café?",
              },
              {
                speaker: "Kenji-san",
                en: "¡Sí, sí, justo ahora acabo de terminar de moler los granos! ¿Quieres probar los nuevos granos de Etiopía que acaban de llegar el mes pasado?",
              },
            ],
            punchline:
              "El objetivo 今挽き終わったところ frente al subjetivo 先月届いたばかり —¡servidos bien calientes en un café filtrado perfecto!",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "a punto de ~ / en medio de ~ / literalmente recién ~",
        note: "V(dic.) = a punto de; Vている = en medio; Vた = hace segundos",
      },
      {
        meaning: "acabar de hacer ~ (se siente reciente, aunque hayan pasado semanas/meses)",
        note: "Antes de un sustantivo: 買ったばかりの靴",
      },
      {
        meaning: "hace un momento, hace rato",
        note: "Combina de forma natural con 〜たところ y 〜たばかり",
      },
      {
        meaning: "para [fecha/hora límite]",
        note: "Acción puntual antes de un límite (contrasta con まで = hasta)",
      },
      {
        meaning: "justo, exactamente",
        note: "ちょうど今 = en este preciso segundo",
      },
      {
        meaning: "solicitar, inscribirse en",
        note: "金曜日までに申し込む = inscribirse para el viernes",
      },
      {
        meaning: "llegar, ser entregado (correo/paquetes)",
        note: "Intransitivo Godan く → 届いたばかり",
      },
      {
        meaning: "envolver (un regalo/paquete)",
        note: "Godan む → 包んだばかり",
      },
      {
        meaning: "moler (granos de café)",
        note: "豆を挽き終わったところ",
      },
      {
        meaning: "a toda velocidad / con todas las fuerzas",
        note: "全力で走る = correr a toda velocidad",
      },
    ],
    miniChecks: {
      "l60-check-tokoro-about": {
        prompt:
          "Suena tu teléfono justo cuando estás a punto de subir al tren (電車に乗る). ¿Cómo dices «Estoy justo a punto de subir al tren»?",
        choices: [
          "今、電車に乗るところです。",
          "今、電車に乗っているところです。",
          "今、電車に乗ったところです。",
          "今、電車に乗ったばかりです。",
        ],
        explanation:
          "«Justo a punto de hacer V» usa V(forma de diccionario) + ところです: 乗るところです.",
      },
      "l60-check-bakari-vs-tokoro": {
        prompt:
          "Quieres decir «Me acabo de mudar a Tokio hace tres meses» (引っ越す). ¿Qué terminación es correcta?",
        choices: [
          "三か月前に東京へ引っ越したところです。",
          "三か月前に東京へ引っ越したばかりです。",
          "三か月前に東京へ引っ越すところです。",
          "三か月前に東京へ引っ越しているところです。",
        ],
        explanation:
          "Como hace tres meses se siente subjetivamente reciente (no literalmente hace segundos), usa 〜たばかりです.",
      },
      "l60-check-madeni": {
        prompt:
          "Elige la partícula correcta: このレポートは金曜日の五時 ___ 出してください («Por favor, entrega este informe para las 5:00 del viernes»).",
        choices: ["まで", "までに", "ごろ", "ながら"],
        explanation:
          "Una entrega puntual antes de una hora límite requiere までに («para»), no まで («hasta»).",
      },
      "l60-check-made-continuous": {
        prompt:
          "Elige la partícula correcta: 図書館で六時 ___ 勉強します («Estudiaré en la biblioteca hasta las 6:00»).",
        choices: ["までに", "まで", "ばかり", "ところ"],
        explanation:
          "Estudiar de forma continua hasta las 6:00 usa まで (sin に).",
      },
    },
    takeaway:
      "Ubica cada momento en japonés con precisión de cronómetro: usa V(dic.) / Vている / Vた + ところです para el instante literal al segundo (justo a punto de / justo en medio / hace segundos), usa Vた + ばかり para cualquier cosa que todavía se sienta subjetivamente flamante o reciente (ya sea hace dos minutos o hace tres meses), y mantén el まで continuo («hasta») estrictamente separado de los plazos límite con までに («para / a más tardar»), para no volver a perder jamás un tren, un horario de correos, una fecha de biblioteca, una entrega importante de oficina ni una reunión de fin de semana.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Comparar ところ, たばかり y までに",
        reason:
          "Observa cómo aparecen los marcadores de tiempo exacto en conversaciones reales y correos de oficina.",
      },
      {
        name: "語彙 · Goi",
        action: "Practicar vocabulario N4 de tiempo y mandados",
        reason: "Repasa palabras como さっき, ちょうど, 届く y 申し込む.",
      },
    ],
  },

  "while-during-aida-okini": {
    status: "draft",
    hook: {
      setting:
        "2:15 p. m. · Un soleado tren local de fin de semana deslizándose hacia Kamakura, donde los trenes expresos pasan cada diez minutos y Leo acaba de quedarse dormido",
      text: "En un tranquilo viaje de domingo hacia Kamakura, Mika lee su novela en silencio *todo el tiempo* que Leo duerme (**`レオが寝ている間`**) —y en algún punto pasando Yokohama, el teléfono de Leo vibra con un mensaje *mientras* él dormita (**`寝ている間に`**). ¡Fíjate en esa diminuta partícula **`に`**! Igual que `まで` («hasta») frente a `までに` («para») en la Lección 60, agregar o quitar **`に`** después de **`間 (あいだ)`** cambia por completo la línea de tiempo: de *superposición continua* a *un evento puntual repentino dentro de un lapso*. Combínalo con **`〜おきに`** («cada X minutos / días») para los famosos trenes y autobuses puntuales de Tokio, y tu precisión temporal sube directo a nivel nativo.",
    },
    sections: {
      "continuous-aida": {
        heading: "Durante todo el lapso completo: 〜間 (あいだ)",
        blocks: [
          {
            paragraphs: [
              "Piensa en **`間 (あいだ)`** sin `に` como **dos pistas paralelas de película reproduciéndose lado a lado de principio a fin**. La Acción B continúa *durante toda la duración* del Estado A:",
              "• **`レオが寝ている間、私はずっと本を読んでいました`** («Todo el tiempo que Leo estuvo durmiendo, yo estuve leyendo un libro»).\n• **`夏休みの間、毎日日本語を勉強しました`** («Durante todas las vacaciones de verano, estudié japonés todos los días»).\n• **`日本にいる間、いろいろな地方を旅行したいです`** («Durante todo el tiempo que esté en Japón, quiero viajar a varias regiones»).",
              "Observa cómo cada tipo de palabra se conecta limpiamente antes de **`間`** (¡exactamente las mismas reglas de modificador de sustantivo que `とき` y `場合`!):\n• **Verbo**: **`Vている` + `間`** (o verbos de estado como `いる` / `ある` en forma de diccionario: `日本にいる間`, `時間がある間`).\n• **Adjetivo い**: conserva `い` (`若い間` — mientras uno es joven; `暖かい間` — mientras esté tibio).\n• **Adjetivo な**: lleva **`な`** (`元気な間` — mientras se tenga salud; `暇な間` — mientras haya tiempo libre).\n• **Sustantivo**: lleva **`の`** (`夏休みの間` — durante las vacaciones de verano; `会議の間` — durante la reunión).",
              "Espera —¿en qué se diferencia **`〜間`** del **`〜ながら`** («mientras») de la Lección 32? Recuerda nuestra regla de oro: **`ながら`** exige que la **MISMA persona** haga dos acciones a la vez (`音楽を聞きながら勉強する`). **`間`**, en cambio, maneja felizmente **DOS PERSONAS DIFERENTES** (`赤ちゃんが寝ている間、母は掃除をしていた` — «Mientras el bebé dormía, mamá estaba limpiando») Y lapsos de tiempo como vacaciones y reuniones.",
            ],
          },
          {
            title: "Dos pistas continuas paralelas con 〜間 (¡sin に!)",
            items: [
              {
                en: "Todo el tiempo que el niño estuvo durmiendo, me mantuve en silencio.",
                literal: "Niño durmiendo-lapso, continuamente silencio-hice.",
                note: "Ambas acciones corren continuamente de principio a fin → 間 (sin に).",
              },
              {
                en: "Durante la clase (todo el tiempo), no debes mirar tu celular.",
                literal: "Clase-de lapso, celular mirar-no-se-debe.",
              },
              {
                en: "Durante todas las vacaciones de verano, trabajé medio tiempo en una cafetería todo el tiempo.",
                literal: "Vacaciones-de-verano-de lapso, continuamente cafetería-en medio-tiempo-trabajé.",
              },
            ],
          },
        ],
      },
      "punctuated-aida-ni": {
        heading: "Un evento puntual dentro de un lapso: 〜間に (あいだに)",
        blocks: [
          {
            paragraphs: [
              "Ahora acopla la partícula de punto exacto **`に`** al final: **`〜間に (あいだに)`**. En lugar de dos pistas paralelas que corren todo el tiempo, **`間に`** marca un **evento rápido y puntual que ocurre en ALGÚN MOMENTO DENTRO del lapso** (¡antes de que se cierre la ventana!):",
              "• **`私が寝ている間に、雪が降りました`** («¡Mientras yo dormía, nevó!») —no necesariamente lo viste nevar ocho horas seguidas; en algún punto mientras dormías, ocurrió.\n• **`ちょっとトイレに行っている間に、電車が出ちゃった！`** («¡Mientras fui un momento al baño, se fue el tren!»)\n• **`忘れない間に、メモしておきましょう`** («¡Mientras todavía no lo olvidas [antes de que se olvide], anotémoslo!»)\n• **`日本にいる間に、一度は北海道へ行きたいです`** («¡Mientras esté en Japón, quiero ir a Hokkaidō al menos una vez!»)",
              "Mira esa última oración y siente la diferencia exacta entre **`日本にいる間`** y **`日本にいる間に`**: **`日本にいる間、毎日日記を書きます`** = de forma continua todos y cada uno de los días de tu estancia (`間`); **`日本にいる間に、富士山に登りたい`** = lograr esa subida puntual en algún momento *antes* de irte de Japón (`間に`).",
            ],
          },
          {
            title: "¡Usa 間に (no 間 solo) para un evento rápido y puntual dentro de un lapso!",
            wrong: {
              literal:
                "¡Suena como si el teléfono hubiera sonado sin parar durante los 20 minutos enteros que tomaste café!",
            },
            right: {
              en: "Mientras estaba tomando café, sonó el teléfono.",
            },
            explanation:
              "Los eventos puntuales que ocurren dentro de una ventana de tiempo (que suene el teléfono, que llegue un paquete, que salga el tren) requieren el に preciso: 〜間に.",
          },
          {
            title: "Eventos puntuales dentro de un lapso con 〜間に",
            items: [
              {
                en: "Parece que llegó un paquete a domicilio mientras me estaba bañando.",
                literal: "Baño-en estando-durante-en, entrega vino-parece.",
              },
              {
                en: "¡Comamos la sopa mientras todavía está caliente!",
                literal: "Sopa caliente-lapso-en comamos!",
              },
              {
                en: "Mientras no estabas en casa, hubo una llamada de Mika.",
                literal: "Ausencia-de lapso-en, Mika-san-de llamada existió.",
              },
            ],
          },
        ],
      },
      "intervals-oki-ni": {
        heading: "Repetirse a intervalos regulares: [Número + contador] + おきに",
        blocks: [
          {
            paragraphs: [
              "Esperando en el andén de un tren en Tokio o tomando medicina para el resfriado, necesitas decir constantemente **«cada 10 minutos», «cada 2 horas», «cada dos días / un día sí y un día no» o «cada 3 metros»**. ¡Conoce **`おきに`** (del verbo `置く`, «colocar un espacio/intervalo»)!",
              "Acopla **`おきに`** directamente después de cualquier lapso de tiempo o distancia:\n• **`この電車は十分おきに来ます`** («Este tren pasa cada diez minutos»).\n• **`薬は六時間おきに飲んでください`** («Por favor, toma la medicina cada seis horas»).\n• **`オリンピックは四年おきに開かれます`** («Los Juegos Olímpicos se celebran cada cuatro años»).",
              "Ahora atrapa UNA peculiaridad famosa del N4 para **`一日おきに`** («¡un día sí y un día no / cada *dos* días!») frente a **`毎日`** («todos los días»): literalmente, `おき` cuenta el **hueco colocado entre** los eventos. Con minutos, horas y años (`十分おきに`, `二時間おきに`, `四年おきに`), el japonés moderno simplemente significa «cada 10 minutos / cada 2 horas / cada 4 años». Con **`一日おきに`** («dejando un día de por medio»), significa **un día sí y un día no** (lunes → saltas martes → miércoles). Conocer ese solo detalle te hace lucir como un experto en japonés tanto en exámenes como en horarios diarios.",
            ],
          },
          {
            title: "間 vs. 間に vs. おきに — Guía visual rápida",
            body: "• **`〜間` (sin `に`)**: Dos estados continuos corriendo lado a lado (`寝ている間、ずっと本を読んでいた`)\n• **`〜間に` (con `に`)**: Evento puntual que ocurre dentro de un lapso (`寝ている間に、電話が鳴った`)\n• **`〜おきに`**: Intervalo regular que se repite (`十分おきに電車が来る`; `一日おきに` = ¡un día sí y un día no!)",
          },
        ],
      },
      "kamakura-train-ride-scene": {
        heading: "Viaje dominical en tren a Kamakura",
        blocks: [
          {
            paragraphs: [
              "Sube al soleado tren de fin de semana hacia Kamakura con Leo y Mika, viendo cómo `間`, `間に` y `おきに` convierten una relajante excursión costera en japonés de N4 sin esfuerzo. Nota cómo Mika usa con naturalidad `間` para su lectura continua, `間に` para el mensaje repentino que apareció en el teléfono de Leo, y `おきに` para el pintoresco tranvía costero Enoden.",
              "Antes de pisar el andén, fija un pequeño extra muy útil para **`おきに`**: además del tiempo (`十分おきに`, `二時間おきに`, `一日おきに`), **`おきに`** también sirve para **espaciado físico y distancia**. En un mapa de senderismo o un camino de parque, **`百メートルおきにベンチがあります`** significa «Hay una banca cada 100 metros», y **`一行おきに書いてください`** en una hoja de escritura significa «¡Por favor, escribe renglón de por medio!». Ya sea midiendo horarios de tren, dosis de medicina o bancas junto al mar, `〜おきに` mantiene todo espaciado con uniformidad y total claridad.",
            ],
          },
          {
            title: "Dormitando al pasar Yokohama",
            location: "Línea JR Yokosuka · Rumbo a Kamakura",
            lines: [
              {
                speaker: "Leo (despertando)",
                en: "Mmm… espera, ¿ya pasamos Yokohama?! Perdón, Mika, ¿cuánto tiempo estuve dormido?",
              },
              {
                speaker: "Mika",
                en: "¡Unos treinta minutos! Todo el tiempo que estuviste durmiendo yo estuve leyendo mi novela, así que no hay problema. ¡Ah, mientras dormías llegó un mensaje de Kenji-san!",
              },
              {
                speaker: "Leo",
                en: "¡Es verdad! Dice: «Mientras estén en Kamakura, pasen también por la vieja cafetería frente al mar». ¡Qué amable!",
              },
              {
                speaker: "Mika",
                en: "¡Me encanta! Cuando lleguemos a Kamakura tomemos el tranvía Enoden. ¡Si no me equivoco, sale cada doce minutos!",
              },
            ],
            punchline:
              "Doce minutos después, el retro tranvía verde Enoden avanzaba traqueteando justo junto a la brillante costa del Pacífico —exactamente a tiempo.",
          },
          {
            title: "Café frente al mar antes del atardecer",
            location: "Vieja cafetería frente al mar · Mirando la bahía de Sagami",
            lines: [
              {
                speaker: "Leo",
                en: "¡Uau, el mar está brillando! ¡Tomemos fotos mientras todavía hay luz!",
              },
              {
                speaker: "Mika",
                en: "¡Sí! Ah, escuché que el dueño de aquí sale a pasear por la playa un día sí y un día no. ¡Qué envidia!",
              },
              {
                speaker: "Leo",
                en: "¡Lo máximo! Mientras esté en Japón, quiero encontrar muchísimos más lugares maravillosos como este.",
              },
            ],
            punchline:
              "Entre olas brillantes, trenes retro cada doce minutos y un contraste impecable de 間 frente a 間に, Kamakura entró al instante en el top tres de Leo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "durante todo el tiempo que ~, mientras ~",
        note: "Ambas cláusulas continúan en paralelo de principio a fin",
      },
      {
        meaning: "en algún momento mientras / durante ~",
        note: "Señala un evento puntual que ocurre dentro de una ventana de tiempo",
      },
      {
        meaning: "a intervalos de ~, cada ~",
        note: "十分おきに = cada 10 min; 一日おきに = un día sí y un día no",
      },
      {
        meaning: "servicio de paquetería a domicilio",
        note: "La famosa entrega puntual de paquetes de Japón",
      },
      {
        meaning: "estar fuera de casa, ausencia",
        note: "留守の間に = mientras no estabas en casa",
      },
      {
        meaning: "pasar (una estación/hora)",
        note: "横浜を過ぎた = pasamos Yokohama",
      },
      {
        meaning: "a lo largo de la costa / frente al mar",
        note: "海沿いの道 = camino costero",
      },
      {
        meaning: "brillando, centelleando",
        note: "海がキラキラしている = el mar está brillando",
      },
      {
        meaning: "envidioso, que da envidia (cálido/amistoso)",
        note: "うらやましいなあ！ = ¡Qué envidia!",
      },
      {
        meaning: "tomar nota, apuntar",
        note: "忘れない間にメモしよう = Apuntémoslo antes de olvidarlo",
      },
    ],
    miniChecks: {
      "l61-check-aida-continuous": {
        prompt:
          "¿Qué oración dice correctamente «Todo el tiempo que el bebé estuvo durmiendo, vi televisión de forma continua»?",
        choices: [
          "赤ちゃんが寝ている間、ずっとテレビを見ていました。",
          "赤ちゃんが寝ている間に、ずっとテレビを見ていました。",
          "赤ちゃんが寝ているおきに、ずっとテレビを見ていました。",
          "赤ちゃんが寝た間、ずっとテレビを見ていました。",
        ],
        explanation:
          "Cuando la Acción B continúa durante TODA la duración del Estado A (ずっと), usa 間 solo (sin に).",
      },
      "l61-check-aidani-punctuated": {
        prompt: "¿Cómo dices «Mientras no estaba en casa (留守), vino un amigo»?",
        choices: [
          "留守の間、友達が来ました。",
          "留守の間に、友達が来ました。",
          "留守のおきに、友達が来ました。",
          "留守だ間に、友達が来ました。",
        ],
        explanation:
          "Un evento puntual (la visita de un amigo) dentro de un lapso requiere 間に, unido al sustantivo 留守 con の: 留守の間に.",
      },
      "l61-check-okini": {
        prompt: "¿Cómo dices «Este autobús pasa cada quince minutos»?",
        choices: [
          "このバスは十五分間来ます。",
          "このバスは十五分間に来ます。",
          "このバスは十五分おきに来ます。",
          "このバスは十五分までに来ます。",
        ],
        explanation:
          "Los intervalos regulares que se repiten usan [Duración] + おきに: 十五分おきに来ます.",
      },
      "l61-check-ichinichi-okini": {
        prompt: "¿Qué significa 一日おきにジムへ行きます?",
        choices: [
          "Voy al gimnasio todos los días.",
          "Voy al gimnasio un día sí y un día no (dejando un día de por medio).",
          "Voy al gimnasio una vez al mes.",
          "Me quedo en el gimnasio todo el día.",
        ],
        explanation:
          "一日おきに coloca literalmente un día entre cada visita, es decir, «un día sí y un día no / cada dos días».",
      },
    },
    takeaway:
      "Distingue la superposición continua de los momentos puntuales con una sola partícula diminuta: usa 〜間 (sin に) cuando dos estados o acciones corren lado a lado de principio a fin (寝ている間、ずっと本を読んでいた), usa 〜間に (con に) cuando ocurre un evento rápido y puntual dentro de una ventana de tiempo (寝ている間に電話が鳴った), y usa [Lapso] + おきに para intervalos regulares que se repiten en el tiempo o el espacio —recordando que 一日おきに significa «un día sí y un día no»—, manteniendo clarísimos cada horario de tren japonés, cada pauta de medicina y cada relato de viaje de principio a fin siempre que viajes o te traslades por Japón.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Comparar 間, 間に y おきに en oraciones reales",
        reason:
          "Observa cómo las cláusulas temporales enmarcan eventos continuos frente a puntuales.",
      },
      {
        name: "語彙 · Goi",
        action: "Repasar vocabulario N4 de viajes y horarios",
        reason: "Practica palabras como 宅配便, 留守, 過ぎる y 間に合う.",
      },
    ],
  },
};

export const WRAP_UPS_59_61 = {
  "starting-continuing-finishing":
    "Acopla 始める, 出す, 続ける u 終わる a la raíz ます de un verbo para expresar empezar, un inicio repentino, continuar o terminar. Por ejemplo, 読み続ける significa «seguir leyendo» y 読み終わる significa «terminar de leer».",
  "timing-tokoro-bakari-madeni":
    "Forma de diccionario + ところ significa «a punto de», 〜ているところ significa «en medio de» y 〜たところ significa «acabar de terminar». 〜たばかり también expresa cercanía temporal, juzgada desde la perspectiva del hablante. までに fija un plazo límite, mientras que まで marca un punto final o una continuación hasta esa hora.",
  "while-during-aida-okini":
    "〜間 puede describir algo que continúa durante todo un periodo, mientras que 〜間に puede situar un evento dentro de ese periodo. [Número + contador] + おきに describe un intervalo recurrente; 一日おきに significa «un día sí y un día no».",
};

export const MEDIA_59_61 = {
  "starting-continuing-finishing.hero": {
    alt: "Leo apresurándose bajo el toldo de Kissaten Kohaku mientras empieza una lluvia repentina, con su cuaderno de ejercicios bajo el brazo",
    caption:
      "Un aguacero repentino interrumpe la caminata de Leo; en cuanto llega a Kohaku, empieza a estudiar y sigue hasta terminar el capítulo.",
  },
  "starting-continuing-finishing.section.hajimeru-vs-dasu": {
    alt: "Dos amigos caminan bajo cerezos en flor mientras empieza a llover a lo lejos",
    caption: "Las flores empiezan a abrirse gradualmente, mientras que la lluvia puede empezar de repente.",
  },
  "starting-continuing-finishing.section.tsuzukeru-continuing": {
    alt: "Dos amigos caminan bajo paraguas a través de una lluvia constante",
    caption: "La lluvia sigue cayendo mientras los amigos continúan caminando.",
  },
  "starting-continuing-finishing.section.owaru-finishing-completely": {
    alt: "Un joven se relaja junto a un libro cerrado y una taza de café en una cafetería lluviosa",
    caption: "Un libro cerrado marca el final de una sesión de lectura.",
  },
  "starting-continuing-finishing.section.sudden-storm-on-nakamichi": {
    alt: "Dos amigos leen juntos en una cafetería mientras llueve afuera",
    caption: "Dentro de Kohaku, Leo y Mika leen mientras la lluvia continúa.",
  },

  "timing-tokoro-bakari-madeni.hero": {
    alt: "Leo alcanzando su teléfono que vibra en la entrada, con una agujeta a medio atar y un paquete envuelto listo junto a la puerta",
    caption:
      "A las 4:42, Leo está a punto de salir y acaba de terminar de envolver un paquete, a menos de veinte minutos del cierre de la oficina de correos.",
  },
  "timing-tokoro-bakari-madeni.section.precision-tokoro": {
    alt: "Un joven se prepara para abrir un paquete",
    caption: "Precisión al segundo: 〜ところだ, 〜ているところだ y 〜たところだ",
  },
  "timing-tokoro-bakari-madeni.section.feels-recent-ta-bakari": {
    alt: "Zapatos nuevos junto a una caja de envío abierta",
    caption: "Se siente flamante y reciente: 〜たばかり (vs. 〜たところ)",
  },
  "timing-tokoro-bakari-madeni.section.deadlines-madeni-vs-made": {
    alt: "Un reloj y un paquete junto a una oficina de correos",
    caption: "Plazos estrictos (までに «para») vs. duración continua (まで «hasta»)",
  },
  "timing-tokoro-bakari-madeni.section.post-office-sprint-scene": {
    alt: "Un hombre llega a una oficina de correos con un paquete",
    caption: "Ganarle al cierre de las 5:00 p. m. de la oficina de correos",
  },

  "while-during-aida-okini.hero": {
    alt: "Leo dormita junto a la ventana de un tren mientras Mika lee, y su teléfono vibra cuando el tren rumbo a Kamakura pasa por la costa",
    caption:
      "Mika lee todo el tiempo que Leo duerme (間), llega un mensaje durante ese lapso (間に) y el tren circula a intervalos regulares (おきに).",
  },
  "while-during-aida-okini.section.continuous-aida": {
    alt: "El paisaje rural pasa fuera de la ventana de un tren",
    caption: "Durante todo el lapso completo: 〜間 (あいだ)",
  },
  "while-during-aida-okini.section.punctuated-aida-ni": {
    alt: "Los pasajeros notan el mar a través de la ventana de un tren",
    caption: "Un evento puntual dentro de un lapso: 〜間に (あいだに)",
  },
  "while-during-aida-okini.section.intervals-oki-ni": {
    alt: "Lámparas espaciadas uniformemente bordean el andén de un tren",
    caption: "Repetirse a intervalos regulares: [Número + contador] + おきに",
  },
  "while-during-aida-okini.section.kamakura-train-ride-scene": {
    alt: "Dos amigos admiran el mar durante un viaje en tren",
    caption: "Viaje dominical en tren a Kamakura",
  },
};

export const META_59_61 = {
  "starting-continuing-finishing": {
    title: "Empezar, continuar y terminar acciones (始める・続ける・終わる・出す)",
    subtitle:
      "Acoplar verbos de fase a las raíces verbales para mostrar cuándo las acciones empiezan, estallan, persisten o terminan",
    summary:
      "Atrapado en una tormenta repentina en Kichijōji (雨が降り出す), Leo descubre cómo cuatro verbos auxiliares se acoplan a cualquier raíz ます para seguir el ciclo de vida exacto de una acción.",
    focusPoints: [
      "Empezar: 〜始める (inicio gradual) vs. 〜出す (estallido repentino)",
      "Continuar: 〜続ける",
      "Terminar por completo: 〜終わる",
    ],
  },
  "timing-tokoro-bakari-madeni": {
    title: "Ahora mismo, recién terminado y plazos límite (ところ・たばかり・までに)",
    subtitle:
      "Precisar momentos exactos con ところ, acciones recientes con たばかり / さっき y plazos límite con までに",
    summary:
      "Intentar ganarle al cierre de las 5:00 p. m. de la oficina de correos (五時までに) mientras Mika llama justo cuando va saliendo por la puerta (出るところ) hace inolvidables los marcadores de tiempo precisos del N4.",
    focusPoints: [
      "Momento exacto: 〜ところ (a punto de), 〜ているところ (en medio de), 〜たところ (recién terminado)",
      "Se siente reciente: 〜たばかり y «hace un momento» さっき",
      "Plazos límite: 〜までに («para» una hora, vs. まで «hasta»)",
    ],
  },
  "while-during-aida-okini": {
    title: "Mientras, durante y repetir a intervalos (間・間に・おきに)",
    subtitle:
      "Distinguir el 間 continuo del 間に puntual, además de intervalos recurrentes con おきに",
    summary:
      "Viajar en un tren que llega cada diez minutos (十分おきに) y quedarse dormido mientras Mika lee (寝ている間に) aclara por qué una sola partícula に transforma a 間.",
    focusPoints: [
      "Durante todo el lapso: 〜間 (あいだ)",
      "Ocurrir en un punto durante un lapso: 〜間に (あいだに)",
      "Intervalos regulares: 〜おきに (cada X minutos / días)",
    ],
  },
};
