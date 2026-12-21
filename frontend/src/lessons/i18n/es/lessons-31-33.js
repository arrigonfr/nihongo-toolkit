// @ts-check

/**
 * Neutral Latin American Spanish (tú / ustedes) translations for:
 * - Lesson 31: wants-and-intentions
 * - Lesson 32: going-out-purpose-nagara
 * - Lesson 33: comparing-everything-kichijoji
 *
 * Status: "draft" (AI-assisted, pending human review).
 */

export const LESSONS_31_33 = {
  "wants-and-intentions": {
    status: "draft",
    hook: {
      setting: "2:45 p. m. · Mirando vitrinas por la calle comercial Sunroad en Kichijōji un sábado soleado",
      text: "Leo pega la nariz al escaparate de una tienda de cámaras antiguas, hipnotizado por una elegante cámara plateada de rollo. «¡Quiero esa cámara!», declara —y dos segundos después—: «¡Y quiero ir a Kioto este otoño! De hecho, ¡planeo comprar un boleto de Shinkansen la próxima semana!». En español, el mismo verbo «querer» sirve tanto para *tener una cámara* como para *hacer un viaje*. El japonés divide ambas ideas con claridad en dos patrones muy fáciles de recordar: **`[Sustantivo] がほしい`** (querer *tener* una cosa) frente a **`V(raíz ます) + たい`** (querer *hacer* una acción), ¡y agrega **`つもりです`** cuando un deseo se convierte en un plan real!",
    },
    sections: {
      "want-to-do-tai": {
        heading: "Querer hacer algo: V(raíz ます) + たい",
        blocks: [
          {
            paragraphs: [
              "¿Quieres comer ramen, visitar Kioto o dormir hasta el mediodía? Toma la forma cortés `ます` de cualquier verbo, quítale **`ます`** y pégale **`たいです`**:\n• `食べます` → **`食べたいです`** («Quiero comer»)\n• `行きます` → **`行きたいです`** («Quiero ir»)\n• `買います` → **`買いたいです`** («Quiero comprar»)\n• `会います` → **`会いたいです`** («Quiero ver / ¡Te extraño!»)",
              "Aquí está la mejor noticia sobre **`〜たい`**: en el instante en que agregas `たい`, ¡toda la palabra **se transforma en un adjetivo い regular**! Eso significa que ya conoces sus cuatro formas desde la Lección 20:\n• **Presente afirmativo**: `行きたいです` (Quiero ir)\n• **Presente negativo**: **`行きたくないです`** (No quiero ir)\n• **Pasado afirmativo**: **`行きたかったです`** (Quería ir)\n• **Pasado negativo**: **`行きたくなかったです`** (No quería ir)",
              "Consejo extra de partículas: con `〜たい`, ¡puedes marcar el objeto con **`を` o con `が`**! Tanto `ラーメンを食べたいです` como `ラーメンが食べたいです` son 100 % gramaticales: usar `が` pone un pequeño reflector extra sobre el antojo («¡Lo que se me antoja es *ramen*!»), mientras que `を` mantiene el foco en la acción. (Para verbos que llevan `に` o `へ`, como `京都へ行きたいです` o `友達に会いたいです`, conserva `に` / `へ` como siempre).",
            ],
          },
          {
            title: "Expresar deseos con V(raíz ます) + たい",
            items: [
              {
                en: "Quiero ir a Kioto este otoño.",
                literal: "Este-año-de otoño, Kioto-a ir-quiero.",
              },
              {
                en: "Como hoy hace frío, quiero comer ramen caliente.",
                literal: "Hoy en-cuanto-a frío-porque, caliente ramen (foco) comer-quiero.",
                note: "¡が resalta el antojo; を es igual de correcto!",
              },
              {
                en: "Como estoy cansado, hoy no quiero ir a ningún lado.",
                literal: "Me-cansé-porque, hoy ningún-lado-a ir-quiero-no.",
                note: "¡たい se conjuga igual que un adjetivo い → たくないです!",
              },
              {
                en: "Cuando era niño, quería ser piloto.",
                literal: "Niño-de época, piloto-en convertirme-quería.",
              },
            ],
          },
        ],
      },
      "want-a-thing-ga-hoshii": {
        heading: "Querer tener algo: [Sustantivo] がほしい (y 〜たがる en tercera persona)",
        blocks: [
          {
            paragraphs: [
              "Cuando quieres una **cosa física, una mascota o un sustantivo abstracto** (no una acción) —una cámara, unas vacaciones, más tiempo, un perro—, ¡*no* uses `たい`! En su lugar, usa el **adjetivo い `ほしい` (欲しい)** con **`が`**: **`[Sustantivo] がほしいです`**.",
              "• `新しいカメラがほしいです` («Quiero una cámara nueva»)\n• `もっと時間がほしいです` («Quiero más tiempo»)\n• `何もほしくないです` («No quiero nada» — ¡negativo regular de adjetivo い!)\n• `ずっとこの本がほしかったんです` («¡Llevaba muchísimo tiempo queriendo este libro!»)",
              "Ahora presta atención a un matiz cultural famoso del japonés: **`たい` y `ほしい` expresan *sentimientos internos* que solo TÚ puedes sentir directamente**. Por eso los usas con libertad para **ti mismo** (`私は〜たいです`) y en **preguntas directas a un amigo** (`何を食べたいですか` — «¿Qué quieres comer?»). Sin embargo, al hablar de una **tercera persona** (como Mika o Kenji-san), el japonés evita afirmar sus pensamientos privados como hechos planos. En cambio, cita lo que dijeron (`ミカさんは行きたいと言っています` — «Mika dice que quiere ir»), agrega **`〜たがっています`** («muestra señales de querer ~», de `〜たがる`), o suavízalo con `ようです / みたいです`. Por ejemplo: `もちは外に出たがっています` («¡Mochi está actuando como si quisiera salir!»).",
            ],
          },
          {
            title: "¡Nunca uses ほしい directamente con un verbo (ni たい directamente con un sustantivo)!",
            wrong: {
              literal: "Intercambiar ほしい (deseo de sustantivo) y el sufijo たい (deseo de verbo).",
            },
            right: {
              en: "Quiero ir a Kioto. Quiero una cámara nueva.",
            },
            explanation:
              "Querer HACER una acción = V(raíz ます) + たいです (行きたいです). Querer TENER un sustantivo = [Sustantivo] がほしいです (カメラがほしいです).",
          },
        ],
      },
      "plans-and-intentions-tsumori": {
        heading: "Convertir deseos en planes: V(diccionario / ない) + つもりです",
        blocks: [
          {
            paragraphs: [
              "Soñar despierto con `たい` es divertido, pero tarde o temprano un deseo se gradúa a un **plan real o intención firme**: «Pienso estudiar en el extranjero el próximo año», «Planeo presentar el JLPT en diciembre», «No pienso comprar un auto». ¡Conoce **`つもりです`**!",
              "Unir `つもりです` es refrescantemente limpio: solo usa la **forma llana de diccionario** (para planes afirmativos) o la **forma negativa llana `ない`** (para planes de *no* hacer algo):\n• **Planear hacer**: **`V(diccionario) + つもりです`** → `週末に京都へ行くつもりです` («Planeo ir a Kioto este fin de semana»)\n• **Planear NO hacer**: **`V(forma ない) + つもりです`** → `今日はお酒を飲まないつもりです` («Pienso no tomar alcohol hoy»)\n• **NO tener intención (más suave)**: `行くつもりはありません` («No tengo intención de ir»).",
              "¡Escucha la diferencia entre `行きたいです` y `行くつもりです`! `京都へ行きたいです` significa «Me encantaría ir a Kioto algún día» (un deseo; tal vez ni siquiera has revisado precios de trenes). `京都へ行くつもりです` significa «De hecho pienso ir a Kioto» (un plan concreto que ya se está formando en tu mente). Fíjate también en que, igual que `たい`, conviene evitar preguntarle a tu jefe `部長は何をするつもりですか`: puede sonar un poco a interrogatorio («¿Qué pretende hacer exactamente?!»). Con superiores, `ご予定はいかがですか` («¿Cuáles son sus planes?») es mucho más suave.",
            ],
          },
          {
            title: "Desear vs. tener vs. planear: tres fórmulas limpias",
            body: "• **Querer HACER**: `V(raíz ます) + たいです` (`買いたいです` — Quiero comprarlo)\n• **Querer TENER**: `[Sustantivo] がほしいです` (`カメラがほしいです` — Quiero una cámara)\n• **Planear / Tener intención de**: `V(diccionario / ない) + つもりです` (`買うつもりです` — Planeo comprarlo; `買わないつもりです` — Planeo no comprarlo)",
          },
          {
            title: "Poniendo en marcha がほしい, 〜たがっている y 〜つもりです",
            items: [
              {
                en: "Quiero zapatos nuevos en mi próximo día libre.",
                literal: "Próximo día-libre-en nuevos zapatos (sujeto) queridos son.",
              },
              {
                en: "El próximo año planeo presentar el JLPT N5.",
                literal: "Próximo-año, JLPT-de N5 presentar-intención es.",
              },
              {
                en: "Mochi muestra señales de querer jugar afuera.",
                literal: "Mochi en-cuanto-a, afuera-en jugar-queriendo-parece.",
              },
            ],
          },
        ],
      },
      "sunroad-window-shopping": {
        heading: "Mirando vitrinas y planeando el fin de semana en Sunroad",
        blocks: [
          {
            paragraphs: [
              "Camina por la calle comercial Sunroad con Leo y Mika mientras un vistazo rápido al escaparate de una tienda de cámaras se convierte en todo un plan de viaje otoñal, con `がほしい`, `たい`, `たがっている` y `つもりです`.",
              "Presta especial atención a un matiz sutil del diálogo: Leo dice `今月は買わないつもりです` («Planeo no comprarla este mes»), lo cual expresa una decisión firme de *no* hacer algo. Compáralo con `買うつもりはありません` («No tengo ninguna intención de comprarla»), que es aún más fuerte y cierra la puerta por completo. Mientras tanto, cuando Mika bromea con Leo diciendo `本当に欲しそうな顔してるよ` («¡De verdad tienes cara de quererla!»), está usando `欲しそう` —el adjetivo «parece que quiere»—, otra forma muy natural en japonés de hablar de los deseos de otra persona sin fingir que le lees la mente.",
              "Y recuerda: como tanto `〜たい` como `ほしい` son adjetivos い completos, ¡incluso puedes ponerlos directamente delante de sustantivos! `食べたいもの` significa «algo que quiero comer», `行きたい場所` significa «un lugar al que quiero ir», y `ほしいもの` significa «cosas que quiero». Escucharás `何か食べたいものある？` («¿Hay algo que quieras comer?») en casi cualquier salida de fin de semana en Japón.",
            ],
          },
          {
            title: "La cámara plateada de rollo",
            location: "Calle comercial Sunroad · Escaparate de tienda de cámaras antiguas",
            lines: [
              {
                speaker: "Leo",
                en: "¡Guau, Mika, mira! ¡Esa cámara antigua de rollo está increíble! Ay, quiero una cámara nueva.",
              },
              {
                speaker: "Mika",
                en: "¡Ajaja, de verdad tienes «la quiero» escrito en toda la cara! ¿Planeas comprarla?",
              },
              {
                speaker: "Leo",
                en: "Mmm, ahora está un poco cara, así que planeo no comprarla este mes. ¡Pero quiero comprarla con el bono del próximo mes!",
              },
              {
                speaker: "Mika",
                en: "¡Buen plan! Ah, ahora que lo pienso, Kenji-san también parecía querer ir a Kioto en otoño.",
              },
            ],
            punchline:
              "Leo empezó de inmediato a encuadrar mentalmente cincuenta fotos de templos otoñales, antes siquiera de tener la cámara.",
          },
          {
            title: "Concretando el plan del fin de semana",
            location: "Kissaten Kohaku · Con matcha helado",
            lines: [
              {
                speaker: "Kenji-san",
                en: "Para el próximo fin de semana largo, ¿planeas ir a algún lado, Leo?",
              },
              {
                speaker: "Leo",
                en: "¡Sí! Planeo ir a Kamakura y ver el mar y el Gran Buda.",
              },
              {
                speaker: "Kenji-san",
                en: "Qué bien. Si tienes tiempo, deberías pasar también por algún kissaten antiguo de por allá.",
              },
            ],
            punchline: "Por supuesto, la recomendación n.º 1 de viaje de Kenji-san en Kamakura era otro kissaten.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "querer hacer ~",
        note: "V(raíz ます) + たい; se conjuga como un adjetivo い",
      },
      {
        meaning: "querer [una cosa]",
        note: "Adjetivo い; marca el sustantivo deseado con が",
      },
      {
        meaning: "mostrar señales de querer ~ (3.ª persona)",
        note: "Se usa a menudo como 〜たがっている para otras personas",
      },
      {
        meaning: "planear ~, tener intención de ~",
        note: "Se une a la forma llana de diccionario o a la forma ない",
      },
      {
        meaning: "días festivos consecutivos, fin de semana largo",
        note: "Temporada ideal para viajar en Japón",
      },
      {
        meaning: "plan, programa",
        note: "いい計画ですね = Es un gran plan",
      },
      {
        meaning: "estatua del Gran Buda",
        note: "Monumento famoso en Kamakura y Nara",
      },
      {
        meaning: "mar, océano, playa",
        note: "海を見に行く = ir a ver el mar",
      },
      {
        meaning: "bono (salarial)",
        note: "En Japón suele pagarse dos veces al año (verano e invierno)",
      },
      {
        meaning: "pasar por, hacer una parada en",
        note: "Verbo godan en る → 寄って",
      },
    ],
    miniChecks: {
      "l31-check-tai-neg": {
        prompt: "¿Cómo dices «Mañana no quiero trabajar» usando 働く (はたらく)?",
        choices: [
          "明日は働くたくないです。",
          "明日は働きたくないです。",
          "明日は働かないたいです。",
          "明日は働きたいじゃないです。",
        ],
        explanation: "Une たい a la raíz ます (働き + たい) y conjúgalo como un adjetivo い: 働きたくないです.",
      },
      "l31-check-hoshii": {
        prompt: "¿Qué oración dice correctamente «Quiero una bicicleta nueva»?",
        choices: [
          "新しい自転車をたいです。",
          "新しい自転車がほしいです。",
          "新しい自転車にほしいです。",
          "新しい自転車がほしたいです。",
        ],
        explanation: "Querer un sustantivo/objeto usa [Sustantivo] がほしいです: 新しい自転車がほしいです.",
      },
      "l31-check-tsumori-neg": {
        prompt: "¿Cómo dices «Planeo NO comer dulces esta semana» (甘いものを食べる)?",
        choices: [
          "今週は甘いものを食べないつもりです。",
          "今週は甘いものを食べませんつもりです。",
          "今週は甘いものを食べてないつもりです。",
          "今週は甘いものを食べたくないつもりです。",
        ],
        explanation: "Usa la forma negativa llana ない directamente antes de つもりです: 食べないつもりです.",
      },
      "l31-check-third-person": {
        prompt:
          "Notas que Mochi rasca la puerta porque quiere salir. ¿Qué forma describe mejor el deseo visible de un tercero?",
        choices: [
          "もちは外に出たいです。",
          "もちは外に出たがっています。",
          "もちは外に出るほしいです。",
          "もちは外に出つもりです。",
        ],
        explanation:
          "Para el deseo visible de una tercera persona, el japonés usa 〜たがっています (de 〜たがる) en lugar de 〜たいです a secas.",
      },
    },
    takeaway:
      "Usa V(raíz ます) + たいです (conjugado como un adjetivo い) para acciones que quieres hacer, [Sustantivo] がほしいです para cosas que quieres tener, 〜たがっています para el deseo visible de otra persona, y V(diccionario / ない) + つもりです cuando un deseo se convierte en un plan concreto.",
    practiceTools: [
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Practica raíces ます y negativos de adjetivos い",
        reason: "Recordar rápido la raíz hace que たい / たくない / たかった salgan solos.",
      },
      {
        name: "語彙 · Goi",
        action: "Entrena vocabulario N5 de viajes y compras",
        reason: "Reúne lugares y objetos para hablar de tus metas y planes.",
      },
    ],
  },

  "going-out-purpose-nagara": {
    status: "draft",
    hook: {
      setting:
        "4:10 p. m. · Caminando por el parque Inokashira hacia un cine independiente del barrio, té helado en mano",
      text: "Leo cruza la ciudad *para ver una película*, tomando té helado *mientras camina*, y atajando *por el parque* antes de bajarse del autobús. ¡Fíjate en esos tres patrones de movimiento supercompactos metidos en un solo paseo de tarde! Hoy dominamos los tres: indicar el **propósito de ir/venir** con **`V(raíz ます) + に行く`**, hacer dos acciones a la vez con **`V(raíz ます) + ながら`**, y desbloquear la astuta **partícula de movimiento `を`** que te permite caminar *por* un parque, cruzar *un puente* y bajar *de* un tren.",
    },
    sections: {
      "purpose-ni-iku": {
        heading: "Ir a algún lugar para hacer algo: V(raíz ます) + に行く / 来る / 帰る",
        blocks: [
          {
            paragraphs: [
              "En español dices «Voy a Shibuya *a comprar zapatos*» o «Vine a Japón *a estudiar japonés*». El japonés condensa todo ese propósito de «a [hacer X]» en una fórmula afiladísima: toma la **raíz `ます`** del verbo de propósito, agrega **`に`**, y termina con un verbo de movimiento (**`行く`** ir, **`来る`** venir, o **`帰る`** volver a casa).",
              "Mira qué limpio queda:\n• `映画を見ます` → **`映画を見に行きます`** («Voy [a salir] a ver una película»)\n• `靴を買います` → **`渋谷へ靴を買いに行きます`** («Voy a Shibuya a comprar zapatos»)\n• `日本語を勉強します` → **`日本へ日本語を勉強しに来ました`** («Vine a Japón a estudiar japonés»)\n• `財布を取りに帰ります` → («Vuelvo a casa a recoger mi billetera»)",
              "Atajo extra para los **verbos `する`** (como `買い物する` ir de compras, `散歩する` pasear, `勉強する` estudiar): ¡incluso puedes quitar `し` y poner `に` directamente después del sustantivo! Tanto **`買い物しに行きます`** como **`買い物に行きます`** («Voy de compras») son 100 % naturales; de hecho, `買い物に行きます` y `食事に行きます` («salir a comer») son las que más escucharás en la calle.",
            ],
          },
          {
            title: "Movimiento con propósito (〜に行く / 来る / 帰る)",
            items: [
              {
                en: "Este fin de semana voy a Shinjuku a ver una película.",
                literal: "Fin-de-semana, Shinjuku-a película ver-para voy.",
                note: "¡El destino puede llevar へ o に; el propósito siempre lleva に!",
              },
              {
                en: "¿No quieres ir a almorzar conmigo?",
                literal: "Almuerzo comer-para ir-no-quieres?",
                note: "¡Combina 〜に行く con la invitación cortés 〜ませんか de la Lección 14!",
              },
              {
                en: "Un amigo vino a mi casa a pasar el rato.",
                literal: "Amigo (sujeto) casa-a pasar-el-rato-para vino.",
                note: "¡遊びに来る («venir de visita / a pasar el rato») es un clásico cotidiano del japonés!",
              },
              {
                en: "Volví a casa a buscar el paraguas que olvidé.",
                literal: "Olvidado paraguas tomar-para volví-a-casa.",
              },
            ],
          },
        ],
      },
      "simultaneous-nagara": {
        heading: "Hacer dos acciones a la vez: V(raíz ます) + ながら",
        blocks: [
          {
            paragraphs: [
              "Tomar café mientras lees, escuchar pódcasts mientras caminas, charlar mientras comes ramen: el japonés expresa que **una misma persona realiza dos acciones al mismo tiempo** con **`[V1 raíz ます] + ながら、[V2]`**.",
              "Solo hay **una regla de oro** que recordar con **`ながら`**, y es muy lógica:\n1. **Ambas acciones deben ser realizadas por la MISMA persona** (nunca uses `ながら` para «mientras *tú* cocinas, *yo* limpio»: eso usa `間に` más adelante en N4).\n2. **La acción PRINCIPAL siempre va en SEGUNDO lugar (`V2`)**, mientras que la acción de fondo o secundaria lleva **`ながら` (`V1`)**.",
              "Pon a prueba ese orden con una sonrisa: **`音楽を聞きながら勉強します`** significa «Estudio mientras escucho música» (estudiar es la tarea principal; la música es la banda sonora de fondo). Si las inviertes a `勉強しながら音楽を聞きます`, ¡de repente suena como si tu misión principal fuera escuchar música mientras haces álgebra casualmente de fondo! Mantén la acción de fondo en `ながら` y la acción principal al final, y tu oración dará en el blanco siempre.",
            ],
          },
          {
            title: "¡Deja la acción principal al final y usa la raíz ます antes de ながら!",
            wrong: {
              literal: "La forma de diccionario 歩く no puede ir antes de ながら.",
            },
            right: {
              en: "No debes mirar tu teléfono mientras caminas.",
            },
            explanation:
              "ながら siempre se une a la raíz ます del verbo (歩き + ながら → 歩きながら, 食べ + ながら → 食べながら, 聞き + ながら → 聞きながら).",
          },
          {
            title: "Acciones simultáneas naturales con 〜ながら",
            items: [
              {
                en: "Todas las mañanas leo las noticias mientras tomo café.",
                literal: "Cada-mañana, café bebiendo-mientras noticias leo.",
              },
              {
                en: "Troto por el parque mientras escucho música.",
                literal: "Música escuchando-mientras parque-por corro.",
              },
              {
                en: "Cené mientras veía televisión.",
                literal: "Televisión viendo-mientras cena comí.",
              },
              {
                en: "Estudio japonés mientras trabajo.",
                literal: "Trabajando-mientras japonés estoy-estudiando.",
                note: "¡ながら incluso funciona para rutinas paralelas a largo plazo!",
              },
            ],
          },
        ],
      },
      "movement-wo": {
        heading: "La segunda función secreta de を: atravesar y salir de lugares",
        blocks: [
          {
            paragraphs: [
              "Espera un segundo: ¿notaste `公園を走ります` («correr *por* el parque») en el ejemplo anterior? ¿Por qué diablos **`公園` (parque)** llevó **`を`** en lugar de `で`?",
              "¡Bienvenido a la discreta y importantísima segunda función de **`を`**! Además de marcar objetos directos (`パンを食べる`), **`を`** también marca **la ruta que atraviesas/recorres** O **el lugar o vehículo del que sales** con verbos de movimiento:\n• **Moverse por / a lo largo de / cruzar**: `公園を歩く` (caminar por el parque), `道をまっすぐ行く` (seguir derecho por la calle), `橋を渡る` (cruzar un puente), `角を右に曲がる` (doblar a la derecha en la esquina), `空を飛ぶ` (volar por el cielo).\n• **Salir / partir**: `家を出る` (salir de casa), `電車を降りる` (bajarse del tren), `大学を卒業する` (graduarse de la universidad).",
              "Piensa en `を` aquí como si pintara un rastro luminoso a través del espacio que recorres (`公園を歩く` = trazar un camino *por* el parque, mientras que `公園で遊ぶ` = jugar *en* el parque). Y fíjate en el par clásico del transporte: **subirse a un tren lleva `に`** (`電車に乗る`), ¡mientras que **bajarse de un tren lleva `を`** (`電車を降りる`)! Recordar ese único par (`乗る` = `に`, `降りる` = `を`) te da puntos al instante tanto en los traslados por Tokio como en el JLPT N5.",
            ],
          },
          {
            title: "El par del viajero: 電車に乗る (に) vs. 電車を降りる (を)",
            body: "• **Entrar / Subir (hacia un destino)** → **`に`**: `電車に乗る` (subirse al tren), `部屋に入る` (entrar a la habitación)\n• **Salir / Bajar (fuera de un espacio)** → **`を`**: `電車を降りる` (bajarse del tren), `部屋を出る` (salir de la habitación)\n• **Recorrer / Cruzar un camino** → **`を`**: `公園を散歩する` (pasear por el parque), `橋を渡る` (cruzar el puente)",
          },
          {
            title: "La partícula de movimiento を en calles y trenes de Tokio",
            items: [
              {
                en: "Salgo de casa a las 8:00 todas las mañanas.",
                literal: "Cada-mañana 8-en-punto-a casa (salida) salgo.",
              },
              {
                en: "Me bajo del tren en la próxima estación.",
                literal: "Próxima estación-en tren (salida) bajo.",
              },
              {
                en: "Por favor, dobla a la derecha en esa esquina.",
                literal: "Esa esquina (ruta) derecha-a dobla-por-favor.",
              },
            ],
          },
        ],
      },
      "movie-afternoon-scene": {
        heading: "Cruzando el parque Inokashira hacia el cine independiente",
        blocks: [
          {
            paragraphs: [
              "Acompaña a Leo y a Mika en su caminata soleada de sábado hacia el querido cine independiente de Kichijōji, combinando `〜に行く`, `〜ながら` y el `を` de movimiento sin perder el ritmo.",
              "Observa un detalle genial adicional en **`V(raíz ます) + に行く`**: cuando mencionas *tanto* el destino como el propósito en una misma oración, a los hablantes de japonés les encanta usar **`へ`** para el destino y así no repetir **`に`** dos veces muy cerca (`新宿へ映画を見に行きます` suena mucho más fluido que `新宿に映画を見に行きます`, aunque ambas son gramaticales). Y si ya sabes adónde vas, puedes omitir el destino por completo y decir simplemente **`お昼を食べに行こう！`** («¡Vamos a almorzar!»).",
              "De igual modo, con **`ながら`**, recuerda que también puedes usarlo con peticiones corteses y advertencias, como el famoso cartel de las estaciones de tren **`歩きながらスマホを見ないでください`** («Por favor, no mire su teléfono mientras camina»). Y recuerda que **`ながら`** incluso abarca etapas más largas de la vida, como `大学で勉強しながら、喫茶店でアルバイトをしています` («¡Mientras estudio en la universidad, trabajo medio tiempo en una cafetería!»). Juntos, `〜に行く`, `〜ながら` y el `を` de movimiento cubren prácticamente cualquier recado, trayecto o paseo de fin de semana que vayas a narrar en japonés.",
            ],
          },
          {
            title: "Paseando por el parque hacia el cine",
            location: "Parque Inokashira · Sendero junto al lago",
            lines: [
              {
                speaker: "Mika",
                en: "Hoy hace buen tiempo, ¡así que vayamos al cine caminando por el parque!",
              },
              {
                speaker: "Leo",
                en: "¡Qué bien! Ah, cruzamos ese puente y doblamos a la izquierda en la próxima esquina, ¿verdad?",
              },
              {
                speaker: "Mika",
                en: "¡Sí, sí! Cuando termine la película, ¿no quieres ir a Sunroad a comer algo dulce?",
              },
              {
                speaker: "Leo",
                en: "¡Por supuesto! ¡Veamos la película comiendo palomitas y después vayamos a comer un parfait!",
              },
            ],
            punchline:
              "Leo se terminó las palomitas durante los avances iniciales —ritmo clásico de cine— y aun así le quedó espacio de sobra para un parfait de matcha después.",
          },
          {
            title: "Tomando el último tren local de regreso",
            location: "Línea Chūō · Acercándose a la estación Kichijōji",
            lines: [
              {
                speaker: "Leo",
                en: "¡Ah, la próxima es Kichijōji! Bajémonos del tren aquí.",
              },
              {
                speaker: "Mika",
                en: "¡Sí! Como mañana es domingo, vayamos otra vez a Kohaku por la tarde a tomar café, ¿va?",
              },
              {
                speaker: "Leo",
                en: "¡Prometido! Esta noche repasaré mis apuntes de japonés de hoy mientras escucho música.",
              },
            ],
            punchline:
              "Ambos se bajaron limpiamente en Kichijōji, sin pasarse ninguna parada y con tres patrones de movimiento nuevos bien asegurados.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "ir / venir / volver a hacer ~",
        note: "V(raíz ます) + に行く; los verbos する pueden usar [Sustantivo] に行く",
      },
      {
        meaning: "mientras se hace ~ (mismo sujeto)",
        note: "V(raíz ます) + ながら; la acción principal va en segundo lugar",
      },
      {
        meaning: "ir / venir de visita o a pasar el rato",
        note: "Expresión japonesa cotidiana muy cálida",
      },
      {
        meaning: "cruzar un puente",
        note: "Atravesar un espacio usa を",
      },
      {
        meaning: "doblar una esquina",
        note: "次の角を右に曲がる = doblar a la derecha en la próxima esquina",
      },
      {
        meaning: "salir de casa",
        note: "El punto de partida lleva を",
      },
      {
        meaning: "bajarse del tren",
        note: "Contrasta con 電車に乗る (¡lleva に!)",
      },
      {
        meaning: "cine",
        note: "映画を見に行く = ir a ver una película",
      },
      {
        meaning: "repasar (estudios)",
        note: "Opuesto: 予習する (よしゅうする, preparar/estudiar por adelantado)",
      },
      {
        meaning: "promesa, cita",
        note: "約束する = prometer",
      },
    ],
    miniChecks: {
      "l32-check-ni-iku": {
        prompt: "¿Cómo dices «Voy a la biblioteca a pedir prestado un libro» (本を借りる — ichidan)?",
        choices: [
          "図書館へ本を借りるに行きます。",
          "図書館へ本を借りに来ます。",
          "図書館へ本を借りに行きます。",
          "図書館へ本を借りてに行きます。",
        ],
        explanation: "Usa la raíz ます del verbo de propósito + に行く: 借ります → 借りに行きます.",
      },
      "l32-check-nagara-main": {
        prompt: "¿Qué oración significa «Estudio japonés mientras escucho música» (estudiar es la acción principal)?",
        choices: [
          "音楽を聞きながら日本語を勉強します。",
          "日本語を勉強しながら音楽を聞きます。",
          "音楽を聞くながら日本語を勉強します。",
          "音楽を聞いてながら日本語を勉強します。",
        ],
        explanation:
          "Pon la acción de fondo en raíz ます + ながら (聞きながら) y coloca la acción principal al final (勉強します).",
      },
      "l32-check-oriru": {
        prompt: "Elige las partículas correctas: 新宿で電車 ___ 乗って、吉祥寺で電車 ___ 降りました。",
        choices: ["を / に", "に / を", "で / を", "に / に"],
        explanation:
          "Subirse a un tren lleva に (電車に乗る), mientras que bajarse de un tren lleva を (電車を降りる).",
      },
      "l32-check-park-wo": {
        prompt: "¿Qué oración dice correctamente «Camino por el parque todas las mañanas»?",
        choices: [
          "毎朝、公園を歩きます。",
          "毎朝、公園に歩きます。",
          "毎朝、公園へ歩きます。",
          "毎朝、公園と歩きます。",
        ],
        explanation:
          "Caminar por o a lo largo de un espacio (parque, calle, puente) usa la partícula de movimiento を: 公園を歩きます.",
      },
    },
    takeaway:
      "Agrega に + 行く/来る/帰る a la raíz ます de un verbo para expresar el propósito de un desplazamiento (映画を見に行く, 買い物に行く), agrega ながら a la raíz ます para acciones simultáneas con la acción principal siempre en segundo lugar (音楽を聞きながら勉強する), y usa el を de movimiento para rutas que recorres (公園を歩く, 橋を渡る, 角を曲がる) y lugares o vehículos de los que sales (家を出る, 電車を降りる): tres patrones cotidianos compactos que hacen que tus relatos en japonés fluyan al instante.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Inspecciona に行く, ながら y el を de movimiento",
        reason: "Observa cómo el を de movimiento se diferencia del を de objeto directo en oraciones reales.",
      },
      {
        name: "活用練習 · Práctica de conjugación",
        action: "Entrena raíces ます de verbos",
        reason: "Tanto 〜に行く como 〜ながら dependen de recordar al instante la raíz ます.",
      },
    ],
  },

  "comparing-everything-kichijoji": {
    status: "draft",
    hook: {
      setting:
        "12:40 p. m. · Mesa de la esquina en Kissaten Kohaku, donde un debate amistoso sobre el almuerzo ha escalado a una audiencia de la Corte Suprema de Kichijōji",
      text: "Todo empezó con una pregunta inocente de Leo: «¿Pedimos soba o udon para almorzar?». Diez minutos después, Mika y Kenji-san debaten apasionadamente si el soba es más rico que el udon, si el parque Inokashira es más bonito en primavera o en otoño, y qué restaurante de ramen en todo el oeste de Tokio merece la corona de n.º 1. Fíjate en la mejor noticia sobre las comparaciones en japonés: **nunca** tienes que cambiar la terminación de los adjetivos, ¡y no existen irregularidades como «bueno / mejor»! En su lugar, el japonés deja cada adjetivo intacto y deja que cuatro palabritas limpias —**`より`**, **`ほうが`**, **`どちら`** y **`一番`**— hagan toda la clasificación por ti.",
    },
    sections: {
      "comparing-two-yori-houga": {
        heading: "Comparar dos cosas: A は B より y B より A のほうが",
        blocks: [
          {
            paragraphs: [
              "Para decir «A es más [adjetivo] que B» en japonés, tienes dos estructuras muy limpias e intercambiables. Primero, conoce la partícula **`より`** («que», literalmente «desde el punto de partida de B»):\n• **Estructura 1 (`[Ganador] は [Segundo] より [Adjetivo] です`)**: **`新幹線はバスより速いです`** («El Shinkansen es más rápido que el autobús»); **`今日は昨日より暖かいです`** («Hoy está más cálido que ayer»). Fíjate en cómo `速い` («rápido») se queda totalmente simple: ¡`より` hace el 100 % del trabajo de «más que»!",
              "• **Estructura 2 (`[Segundo] より [Ganador] のほうが [Adjetivo] です`)**: Literalmente «Comparado con B, el lado de A es [adjetivo]». **`バスより新幹線のほうが速いです`** («Comparado con el autobús, el Shinkansen es más rápido»). Escucharás **`〜のほうが`** constantemente en conversaciones reales porque **`ほう` (方 — «lado / dirección»)** señala de forma natural el lado ganador de una comparación entre dos.",
              "Espera: ¿y si el segundo elemento ya es obvio por la conversación? Entonces puedes omitir `B より` por completo y decir simplemente **`こっちのほうが安いよ！`** («¡Este de aquí es más barato!») o **`秋のほうが好きです`** («¡Me gusta más el otoño!»). Siempre que compares dos opciones en japonés, `〜のほうが` es tu recurso instantáneo y natural.",
              "¿Y si quieres decir que A **NO es tan [adjetivo] como** B? Cambia `より` por **`ほど`** («hasta el grado de») junto con un adjetivo **negativo**: **`バスは新幹線ほど速くないです`** («El autobús no es tan rápido como el Shinkansen»). ¡Incluso solo reconocer `〜ほど〜ない` en N5 le da un gran impulso a tu comprensión auditiva!",
            ],
          },
          {
            title: "Comparaciones cara a cara con より y のほうが",
            items: [
              {
                en: "Tokio es más grande que mi ciudad natal.",
                literal: "Tokio en-cuanto-a, mi ciudad-que grande es.",
                note: "El adjetivo 大きい nunca cambia: より crea el sentido de «más ... que».",
              },
              {
                en: "Me gusta más el invierno que el verano.",
                literal: "Verano-que invierno-de-lado (sujeto) agradable es.",
              },
              {
                en: "Las bicicletas son más prácticas que los trenes (por aquí).",
                literal: "Tren-que bicicleta-de-lado (sujeto) práctica es.",
              },
              {
                en: "Este invierno no es tan frío como el año pasado.",
                literal: "Este-año-de invierno en-cuanto-a, año-pasado-grado frío-no es.",
                note: "ほど + negativo = «no tan [adj] como ~».",
              },
            ],
          },
        ],
      },
      "asking-two-way-dochira": {
        heading: "Preguntar entre dos opciones: A と B と どちらが〜ですか",
        blocks: [
          {
            paragraphs: [
              "¿Recuerdas `どちら` («¿cuál de dos?») de la Lección 15? ¡Ahora ponlo al volante para preguntas de comparación! La fórmula cortés clásica es **`A と B と どちらが [Adjetivo] ですか`** (fíjate en que el segundo `と` suele omitirse al hablar con fluidez: **`A と B、どちらが〜ですか`**; ¡el habla informal usa **`どっち`**!).",
              "Mira el par rítmico de pregunta y respuesta:\n• **Pregunta**: **`そばとうどん、どちらが好きですか`** («Entre soba y udon, ¿cuál te gusta más?»)\n• **Elegir uno**: **`そばのほうが好きです`** («Me gusta más el soba.»)\n• **¡Me encantan ambos por igual!**: **`どちらも好きです`** («¡Me gustan ambos!») — ¡recuerda `どちらも` de la Lección 17!",
              "Espera: ¿y si comparas **dos acciones (verbos)** en lugar de dos sustantivos, como «¿Es más rápido caminar o tomar el autobús?»? ¿Recuerdas el nominalizador **`の`** de la Lección 30? ¡Solo coloca **`ほう`** directamente después del verbo en forma llana de diccionario, sin necesidad de agregar `の`! **`歩くほうが速いです`** («Caminar es más rápido»), **`家で食べるほうが安いです`** («Comer en casa es más barato»). Fíjate qué limpio es: los sustantivos llevan **`のほう`** (`そばのほう`), mientras que los verbos llanos llevan **`ほう`** a secas (`歩くほう`).",
            ],
          },
          {
            title: "¡No digas どれ al comparar solo DOS cosas!",
            wrong: {
              literal: "どれ se reserva para 3 o más opciones, no para una comparación entre 2.",
            },
            right: {
              en: "Entre café y té negro, ¿cuál te gusta más?",
            },
            explanation:
              "Usa どちら (informal: どっち) para 2 opciones, y reserva どれ / どこ / いつ / だれ + 一番 para grupos de 3 o más.",
          },
        ],
      },
      "crowning-champions-ichiban": {
        heading: "Coronar al campeón n.º 1: 一番 y [Grupo] の中で一番",
        blocks: [
          {
            paragraphs: [
              "Cuando tienes **tres o más** candidatos —cuatro estaciones, diez platillos, cincuenta barrios de Tokio—, ¡es hora de entregar la medalla de oro con **`一番 (いちばん)`** (literalmente «Número Uno» = «el más / el mejor»)!",
              "La estructura superlativa completa es **`[Categoría] の中で [Ganador] が一番 [Adjetivo] です`** («Entre [Categoría], [Ganador] es el más [Adjetivo]»):\n• `日本の食べ物の中で、ラーメンが一番好きです` («Entre las comidas japonesas, el ramen es la que más me gusta.»)\n• `一年の中で、秋が一番涼しくて過ごしやすいです` («De todo el año, el otoño es el más fresco y agradable.»)\n• `クラスの中で、レオさんが一番背が高いです` («En la clase, Leo es el más alto.»)",
              "¿Y cómo haces una pregunta superlativa («¿Qué/Dónde/Cuándo/Quién es el n.º 1 de ___ en [Categoría]?»)? Solo coloca la palabra interrogativa correspondiente (**`何`**, **`どこ`**, **`いつ`**, **`だれ`** o **`どれ`**) justo en el espacio de `[Ganador]` con **`が`**: **`日本の中で、どこが一番好きですか`** («De todo Japón, ¿qué lugar te gusta más?»), **`季節の中で、いつが一番好きですか`** («Entre las estaciones, ¿cuándo te gusta más?»).",
            ],
          },
          {
            title: "Superlativos con 一番 y [Grupo] の中で",
            items: [
              {
                en: "Entre las comidas japonesas, ¿qué es lo que más te gusta?",
                literal: "Japón-de comidas-de dentro-en, qué (sujeto) n.º-1 agradable es-?",
              },
              {
                en: "De todo Kichijōji, esta cafetería es la más relajante.",
                literal: "Kichijōji-de dentro-en, esta cafetería (sujeto) n.º-1 tranquiliza.",
              },
              {
                en: "Entre los deportes, el fútbol es el más emocionante.",
                literal: "Deportes-de dentro-en, fútbol (sujeto) n.º-1 interesante es.",
              },
              {
                en: "En mi familia, mi mamá es la mejor cocinera.",
                literal: "Familia-de dentro-en, madre (sujeto) n.º-1 cocina hábil es.",
              },
            ],
          },
          {
            title: "Guía rápida de comparaciones (2 cosas vs. 3 o más cosas)",
            body: "• **2 cosas (afirmación)**: `A は B より〜` / `B より A のほうが〜`\n• **2 cosas (pregunta)**: `A と B、どちらが〜ですか`\n• **3 o más cosas (afirmación)**: `[Grupo] の中で [A] が一番〜です`\n• **3 o más cosas (pregunta)**: `[Grupo] の中で [何/どこ/だれ/いつ/どれ] が一番〜ですか`",
          },
        ],
      },
      "kichijoji-lunch-debate": {
        heading: "El gran debate de Kichijōji: soba vs. udon",
        blocks: [
          {
            paragraphs: [
              "De vuelta en la mesa de la esquina en Kissaten Kohaku, Leo, Mika y Kenji-san ponen a trabajar cada herramienta de comparación para resolver fideos, estaciones y la mejor banca del parque Inokashira.",
              "Fíjate en una joya cotidiana adicional que aparece en las comparaciones naturales en japonés: cuando quieres decir que dos cosas son **más o menos iguales** («igual de ricas / igual de buenas»), puedes decir simplemente **`同じぐらいおいしいです`** («¡Son casi igual de deliciosas!») o **`どちらも同じぐらい好きです`** («¡Ambas me gustan más o menos igual!»). Y siempre que quieras suavizar una afirmación tajante de n.º 1 para que no suene como un fallo judicial estricto, a los hablantes de japonés les encanta agregar **`かな`** («creo / probablemente») al final, tal como Kenji-san dice `やっぱりラーメンかな` («¡Probablemente el ramen después de todo!»). Combinar `より`, `のほうが`, `どちら` y `一番` con ese tono cálido de conversación convierte las clasificaciones secas de libro en charlas naturales de cafetería en Tokio.",
            ],
          },
          {
            title: "Se abre la sesión: soba vs. udon",
            location: "Kissaten Kohaku · Debate a la hora del almuerzo",
            lines: [
              {
                speaker: "Leo",
                en: "Mika, entre soba y udon, ¿cuál te gusta más?",
              },
              {
                speaker: "Mika",
                en: "Mmm, en verano me gusta más el soba frío, ¡pero en días fríos el udon caliente sabe mejor, verdad!",
              },
              {
                speaker: "Kenji-san",
                en: "A mí me gustan ambos. Aunque entre los fideos japoneses, el que más me gusta probablemente sea el ramen después de todo.",
              },
              {
                speaker: "Leo",
                en: "¡De acuerdo! Entonces, entre los restaurantes de ramen de Kichijōji, ¿cuál recomiendas más?",
              },
            ],
            punchline:
              "Kenji-san susurró el nombre de una barra de seis asientos escondida en Harmonica Yokocho y les hizo jurar que no se lo dirían a los turistas.",
          },
          {
            title: "Clasificando las cuatro estaciones del parque Inokashira",
            location: "Caminata hacia Harmonica Yokocho · Brisa fresca",
            lines: [
              {
                speaker: "Mika",
                en: "Leo, entre las estaciones de Japón, ¿cuándo te gusta más?",
              },
              {
                speaker: "Leo",
                en: "La primavera también es bonita, pero creo que me gusta más el otoño que la primavera. ¡No hace tanto calor como en verano y las hojas de otoño son preciosas!",
              },
              {
                speaker: "Mika",
                en: "¡Totalmente! Además, el otoño es la estación con más comida deliciosa.",
              },
            ],
            punchline:
              "Cinco minutos después estaban sorbiendo tazones humeantes de ramen shoyu, coronado por unanimidad como el n.º 1 de Kichijōji.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "que ~ (comparación)",
        note: "A は B より〜 = A es más ~ que B",
      },
      {
        meaning: "el lado de ~ (es más...)",
        note: "Los sustantivos llevan のほうが; los verbos llanos llevan ほうが a secas (歩くほうが)",
      },
      {
        meaning: "no tan ~ como ...",
        note: "夏ほど暑くない = no tan caluroso como el verano",
      },
      {
        meaning: "cuál de dos (cortés / informal)",
        note: "Se usa específicamente para comparaciones entre 2",
      },
      {
        meaning: "ambos (con afirmativo); ninguno de los dos (con negativo)",
        note: "¡Excelente respuesta cuando te encantan ambas opciones!",
      },
      {
        meaning: "número uno, el más, el mejor",
        note: "Crea superlativos sin cambiar el adjetivo",
      },
      {
        meaning: "entre ~, dentro de [grupo]",
        note: "季節の中で = entre las estaciones",
      },
      {
        meaning: "estación (del año)",
        note: "春 (primavera), 夏 (verano), 秋 (otoño), 冬 (invierno)",
      },
      {
        meaning: "follaje otoñal, hojas de otoño",
        note: "Famosa tradición de paseos otoñales en Japón",
      },
      {
        meaning: "sentirse tranquilo, relajante, calmarse",
        note: "この店は落ち着きます = Esta tienda resulta relajante",
      },
    ],
    miniChecks: {
      "l33-check-yori": {
        prompt: "¿Qué oración dice correctamente «El tren es más rápido que el autobús»?",
        choices: [
          "バスより電車のほうが速いです。",
          "電車よりバスのほうが速いです。",
          "電車はバスほど速いです。",
          "バスは電車より速いです。",
        ],
        explanation: "El ganador lleva のほうが (電車のほうが), y aquello a lo que supera lleva より (バスより).",
      },
      "l33-check-superlative": {
        prompt: "Completa los espacios: 日本の食べ物 ___、すし ___ 一番好きです。",
        choices: ["の中に / を", "の中で / が", "より / のほうが", "の間で / は"],
        explanation: "Los superlativos usan [Categoría] の中で + [Ganador] が + 一番〜です.",
      },
      "l33-check-verb-hou": {
        prompt: "¿Cómo dices «Caminar es más saludable que ir en autobús» usando 歩く (verbo llano)?",
        choices: [
          "バスに乗るより、歩くのほうが健康にいいです。",
          "バスに乗るより、歩くほうが健康にいいです。",
          "バスに乗るより、歩きほうが健康にいいです。",
          "バスに乗るより、歩いてほうが健康にいいです。",
        ],
        explanation:
          "Los sustantivos llevan のほうが (そばのほうが), mientras que los verbos llanos se unen directamente a ほうが (歩くほうが).",
      },
      "l33-check-hodo": {
        prompt: "¿Qué significa 今日は昨日ほど寒くないです?",
        choices: [
          "Hoy hace más frío que ayer.",
          "Hoy hace exactamente el mismo frío que ayer.",
          "Hoy no hace tanto frío como ayer.",
          "Hoy es el día más frío del año.",
        ],
        explanation: "A は B ほど [adjetivo negativo] significa «A no es tan [adj] como B».",
      },
    },
    takeaway:
      "¡Los adjetivos japoneses nunca cambian de terminación para comparar! Compara dos elementos con claridad usando A は B より〜 / B より A のほうが〜 (preguntando entre dos opciones con どちらが y diciendo «ambos» con どちらも), suaviza comparaciones desiguales con 〜ほど〜ない («no tan ~ como»), y corona al ganador n.º 1 entre tres o más con [Grupo] の中で [Ganador] が一番〜です: listo para cualquier debate gastronómico o de viajes en Tokio.",
    practiceTools: [
      {
        name: "文解き · Fumitoki",
        action: "Desglosa oraciones comparativas",
        reason: "Observa cómo より, のほうが y の中で一番 organizan con claridad oraciones más largas.",
      },
      {
        name: "語彙 · Goi",
        action: "Repasa adjetivos y estaciones de N5",
        reason: "Practica más adjetivos para comparar comida, lugares y clima con libertad.",
      },
    ],
  },
};

export const WRAP_UPS_31_33 = {
  "wants-and-intentions":
    "Agrega たい a la raíz ます de un verbo para expresar que quieres hacer algo; たい se flexiona como un adjetivo い. Usa ほしい para un objeto deseado, 〜たがっている para el deseo observable de otra persona, y la forma de diccionario o ない más つもりです para una intención.",
  "going-out-purpose-nagara":
    "La raíz ます de un verbo más に行く, に来る o に帰る expresa el propósito de un movimiento. Agrega ながら a la raíz ます para acciones simultáneas, con la acción principal en la cláusula siguiente. を también puede marcar una ruta recorrida o un lugar del que se parte, como en 公園を歩く y 電車を降りる.",
  "comparing-everything-kichijoji":
    "Usa A は B より〜 o B より A のほうが〜 para comparar dos cosas. A と B とどちらが〜ですか pregunta cuál de dos tiene una cualidad; どちらも significa «ambos». Dentro de un grupo, 一番 marca el más o el mejor.",
};

export const MEDIA_31_33 = {
  "wants-and-intentions.hero": {
    alt: "Leo inclinándose hacia el escaparate de una tienda de cámaras en Sunroad de Kichijōji mientras Mika sostiene una guía de viajes",
    caption: "Querer tener (がほしい), querer hacer (たい) y planear con anticipación (つもり).",
  },
  "wants-and-intentions.section.want-to-do-tai": {
    alt: "Leo se imagina saliendo a comer ramen mientras mira un tazón humeante",
    caption: "たい se une a la raíz de un verbo para expresar lo que quieres hacer.",
  },
  "wants-and-intentions.section.want-a-thing-ga-hoshii": {
    alt: "Leo admira una cámara en un escaparate mientras una amiga mira un pastelillo",
    caption: "がほしい expresa querer un objeto; たがる puede describir el deseo de otra persona.",
  },
  "wants-and-intentions.section.plans-and-intentions-tsumori": {
    alt: "Leo convierte una fantasía de fin de semana en un plan concreto con un mapa y una mochila lista",
    caption: "つもり describe una intención o plan de hacer o no hacer algo.",
  },
  "wants-and-intentions.section.sunroad-window-shopping": {
    alt: "Leo y Mika comparan escaparates y planean su fin de semana en Sunroad",
    caption: "Mirar vitrinas lleva los deseos y los planes a una conversación cotidiana.",
  },

  "going-out-purpose-nagara.hero": {
    alt: "Leo tomando té helado mientras camina y conversa con Mika hacia la marquesina de un cine retro en Kichijōji",
    caption: "Salir a ver una película (見に行く) y tomar algo mientras conversas (飲みながら話す).",
  },
  "going-out-purpose-nagara.section.purpose-ni-iku": {
    alt: "Leo se dirige hacia un cine con un boleto para ver una película",
    caption: "La raíz de un verbo + に行く, 来る o 帰る indica el propósito del movimiento.",
  },
  "going-out-purpose-nagara.section.simultaneous-nagara": {
    alt: "Leo y Mika caminan juntos mientras conversan y toman sus bebidas",
    caption: "ながら conecta dos acciones simultáneas; el verbo principal va al final.",
  },
  "going-out-purpose-nagara.section.movement-wo": {
    alt: "Leo camina por un parque y se baja de un tren a lo largo de su ruta",
    caption: "を puede marcar un camino recorrido o un lugar o vehículo del que se sale.",
  },
  "going-out-purpose-nagara.section.movie-afternoon-scene": {
    alt: "Leo y Mika pasean por el parque Inokashira hacia un cine independiente",
    caption: "Una tarde de cine combina propósito, movimiento y acciones hechas a la vez.",
  },

  "comparing-everything-kichijoji.hero": {
    alt: "Leo señalando dibujos de soba y udon en un cuaderno en Kissaten Kohaku mientras debate con Mika frente al café",
    caption: "Comparar todo con より, どちら y coronar campeones con 一番.",
  },
  "comparing-everything-kichijoji.section.comparing-two-yori-houga": {
    alt: "Leo y Mika comparan dos tazones de soba evaluando sus diferencias",
    caption: "より y のほうが comparan dos cosas desde perspectivas opuestas.",
  },
  "comparing-everything-kichijoji.section.asking-two-way-dochira": {
    alt: "Leo le pide a Mika que elija entre dos platillos de almuerzo en la barra",
    caption: "どちら pregunta cuál de dos opciones prefiere o considera mejor alguien.",
  },
  "comparing-everything-kichijoji.section.crowning-champions-ichiban": {
    alt: "Un grupo de postres rodea a un claro campeón sobre un pequeño pedestal",
    caption: "一番 identifica la opción principal dentro de un grupo o categoría.",
  },
  "comparing-everything-kichijoji.section.kichijoji-lunch-debate": {
    alt: "Leo y Mika debaten entre soba y udon mientras Kenji sirve el almuerzo",
    caption: "Compara favoritos locales y pregunta cuál le gusta más a alguien.",
  },
};

export const META_31_33 = {
  "wants-and-intentions": {
    levelBadge: "JLPT N5",
    title: "Deseos y planes de fin de semana (たい・がほしい・つもり)",
    subtitle: "Expresar lo que quieres hacer (たい), lo que quieres tener (がほしい) y lo que planeas hacer (つもり)",
    summary:
      "Mirar vitrinas por la calle comercial Sunroad aclara por qué querer una cámara nueva usa がほしい, querer viajar usa たい y comprometerse con un plan de fin de semana usa つもり.",
    focusPoints: [
      "Querer hacer: V(raíz ます) + たい (se conjuga como un adjetivo い)",
      "Querer algo: [Sustantivo] がほしい y 〜たがる en tercera persona",
      "Planes e intenciones: V(diccionario / ない) + つもりです",
    ],
  },
  "going-out-purpose-nagara": {
    levelBadge: "JLPT N5",
    title: "Salir a comer, caminar mientras conversas (に行く・ながら)",
    subtitle: "Propósito del movimiento (Vます + に行く), acciones simultáneas (ながら) y を de movimiento",
    summary:
      "Cruzar la ciudad para ver una película mientras toma té helado le enseña a Leo tres patrones compactos de movimiento de N5: ir a un lugar con un propósito, hacer dos cosas a la vez con ながら y caminar por un parque con を.",
    focusPoints: [
      "Propósito del movimiento: V(raíz ます) + に行く / 来る / 帰る",
      "Acciones simultáneas: V(raíz ます) + ながら",
      "Recorrido y salida con を (公園を歩く・電車を降りる)",
    ],
  },
  "comparing-everything-kichijoji": {
    levelBadge: "JLPT N5",
    title: "Más rápido, mejor, el mejor: comparar todo en Kichijōji",
    subtitle: "は〜より, より〜ほうが, どちら, coronar campeones con 一番 y の中で一番",
    summary:
      "Un encendido debate de cafetería sobre soba vs. udon y el parque Inokashira en primavera vs. otoño le da a Leo el kit completo de comparación en japonés, sin cambiar nunca la terminación de los adjetivos.",
    focusPoints: [
      "A は B より〜です y B より A のほうが〜です",
      "Preguntar entre dos opciones: A と B と どちらが〜ですか",
      "Superlativos: 一番 y [Grupo] の中で [A] が一番〜です",
    ],
  },
};
