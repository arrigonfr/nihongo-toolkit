// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "apparently-and-fear-osore": {
    slug: "apparently-and-fear-osore",
    hook: {
      setting: "Friday evening · Watching dark typhoon clouds gather outside Kissaten Kohaku's tall window",
      text: "The TV above the counter flashes a weather bulletin: 'Tonight, there is a **risk of** heavy rain across Tokyo (**`大雨の恐れがある`**)!' Kenji-san glances outside and murmurs, '**It looks like** the typhoon is arriving earlier than expected (**`どうやら早まりそうだ`**)—**probably** the evening trains will slow down (**`恐らく遅れるだろう`**).' Meanwhile, Mochi sits on the windowsill staring at the raindrops looking **oddly wistful** (**`寂しげに`**), **as if** he can predict the exact minute the storm hits (**`嵐を予知しているかのように`**)! Five vivid JLPT N2 speculation, warning, and literary-imagery tools in one stormy evening!",
    },
    sections: [
      {
        id: "douyara-osoraku-tokade",
        heading: "1. Nuanced Speculation & Hearsay: どうやら・恐らく & 〜とか（で）",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N4 you guessed with plain `たぶん`. At JLPT N2, three crisp adverbs and hearsay markers let you show **how** you arrived at your guess:",
              "• **`どうやら〜ようだ / らしい`** ('it seems / apparently — judging from various hints!'): expresses a **tentative conclusion pieced together from subtle clues**! **`どうやら風邪をひいたようだ`** ('It looks like I've caught a cold…'), **`どうやら彼はもう帰ってしまったらしい`** ('Apparently he has already gone home'). Always pair **`どうやら`** with a soft inference ending (`ようだ / らしい / みたいだ`)!\n• **`恐らく〜だろう / と思う`** (`おそらく` — 'probably / most likely' — **formal twin of `たぶん`**): sounds **measured, analytical, and professional** in reports, news, and presentations (`恐らく明日の午前中には回復するでしょう` — 'It will probably recover by tomorrow morning').\n• **`〜とか（で）`** ('I hear that… / something about… [casual, slightly fuzzy hearsay]'): **`田中さんは来月大阪へ転勤だとか`** ('I heard something about Tanaka-san transferring to Osaka next month'), **`体調が悪いとかで、今日はお休みだそうです`** ('Something about not feeling well—apparently they're off today'). Super natural in everyday office and café chatter!",
            ],
          },
          {
            type: "examples",
            title: "Educated Guesses & Soft Hearsay",
            items: [
              {
                jp: "空が急に暗くなってきた。どうやら一雨きそうだね。",
                markup: "{空|そら}が{急|きゅう}に{暗|くら}くなってきた。どうやら{一雨|ひとあめ}きそうだね。",
                en: "The sky suddenly turned dark. It looks like a shower is on its way.",
                literal: "Sky suddenly dark-became. Apparently one-rain come-seems.",
              },
              {
                jp: "この渋滞の感じだと、恐らく到着は三十分ほど遅れるだろう。",
                markup:
                  "この{渋滞|じゅうたい}の{感|かん}じだと、{恐|おそ}らく{到着|とうちゃく}は{三十分|さんじゅっぷん}ほど{遅|おく}れるだろう。",
                en: "Judging by the feel of this traffic jam, our arrival will probably be delayed by about thirty minutes.",
                literal: "This traffic-jam feel-with, probably arrival 30-minutes-about will-delay.",
              },
            ],
          },
        ],
      },
      {
        id: "osore-ga-aru-formal-warning",
        heading: "2. Formal Risk Warnings: 〜恐れがある ('There Is a Danger / Risk Of…')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Turn on any Japanese news broadcast, read any product label, or open any JLPT N2 reading passage, and you will see **`V(dictionary) / N+の + 恐れがある`** (`おそれがある` — 'there is a risk / danger that [something BAD] may happen')!",
              "**`今夜から明朝にかけて、大雨による土砂災害の恐れがあります`** ('From tonight through tomorrow morning, there is a risk of landslides due to heavy rain'), **`このまま放置すると、データが破損する恐れがある`** ('If left like this, there is a risk the data could be corrupted'), **`誤解を与える恐れがあるため、表現を修正した`** ('Because there was a risk of causing misunderstanding, we revised the wording').",
              "Just like `〜かねない` (Lesson 115), **`〜恐れがある`** is **STRICTLY for negative, unwanted, or hazardous possibilities**—never for good news! Compare the two: `〜かねない` sounds slightly more conversational/urgent ('might very well cause…'), while **`〜恐れがある`** is the **objective, official news-and-warning standard**!",
            ],
          },
          {
            type: "examples",
            title: "Official Risk Notices With 〜恐れがある",
            items: [
              {
                jp: "強い台風が接近しているため、一部の電車が運休になる恐れがある。",
                markup:
                  "{強|つよ}い{台風|たいふう}が{接近|せっきん}しているため、{一部|いちぶ}の{電車|でんしゃ}が{運休|うんきゅう}になる{恐|おそ}れがある。",
                en: "Because a strong typhoon is approaching, there is a risk that some trains will be suspended.",
                literal: "Strong typhoon approaching-because, part-of trains service-suspended become fear-exists.",
              },
              {
                jp: "個人情報が流出する恐れがあるので、公衆Wi-Fiでの入力は控えましょう。",
                markup:
                  "{個人情報|こじんじょうほう}が{流出|りゅうしゅつ}する{恐|おそ}れがあるので、{公衆|こうしゅう}Wi-Fiでの{入力|にゅうりょく}は{控|ひか}えましょう。",
                en: "Because there is a risk of personal information leaking, let's refrain from entering it on public Wi-Fi.",
                literal: "Personal-info leak fear-exists-so, public-Wi-Fi-on entry let's-refrain.",
              },
            ],
          },
        ],
      },
      {
        id: "ge-and-kanoyouni",
        heading: "3. Literary Emotion (〜げ) & Vivid 'As If' (〜かのように)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, add two wonderfully expressive literary-yet-vivid N2 gems that bring Japanese novels, films, and storytelling to life:",
              "• **`[Emotion Adj stem / Vたい stem] + げ（な・に）`** (`気` — 'looking as if feeling [inner emotion]'): the **elegant, literary twin of `〜そう`**—used strictly for **inner feelings visible in someone's face or posture**! **`寂しげな表情`** ('a wistful/lonely-looking expression'), **`嬉しげに微笑む`** ('smile looking delighted'), **`自信ありげにうなずく`** ('nod looking confident'), **`言いたげな目`** ('eyes looking as if wanting to say something'). Notice it behaves like a **な-adjective** (`寂しげな顔`, `寂しげに歩く`)!\n• **`[Plain clause] + かのように / かのような + N`** ('just as if… [even though it isn't literally true!]'): stronger and more vivid than plain `ように`! **`何事もなかったかのように平然としている`** ('acting calm just as if nothing had happened'), **`まるで夏に戻ったかのような暑さだ`** ('heat just as if we had returned to summer!'), **`すべてを見通しているかのような目`** ('eyes as if seeing right through everything'). Nouns and な-adjectives attach directly (`プロであるかのように` / `プロかのように`)!",
            ],
          },
          {
            type: "examples",
            title: "Subtle Emotion (〜げ) & Vivid Similes (〜かのように)",
            items: [
              {
                jp: "彼女は何か言いたげな顔でこちらを見たが、結局何も言わずに去っていった。",
                markup:
                  "{彼女|かのじょ}は{何|なに}か{言|い}いたげな{顔|かお}でこちらを{見|み}たが、{結局|けっきょく}{何|なに}も{言|い}わずに{去|さ}っていった。",
                en: "She looked over at me with a face looking as if she wanted to say something, yet in the end left without saying a word.",
                literal:
                  "She something want-to-say-ge-na face-with here looked-but, after-all nothing without-saying left.",
              },
              {
                jp: "彼はさっきまで大慌てだったのに、何事もなかったかのように涼しい顔をしている。",
                markup:
                  "{彼|かれ}はさっきまで{大慌|おおあわ}てだったのに、{何事|なにごと}もなかったかのように{涼|すず}しい{顔|かお}をしている。",
                en: "Even though he was in a huge panic a moment ago, he's keeping a cool face just as if nothing had happened.",
                literal: "He moment-ago-until big-panic was-though, nothing-happened as-if cool face doing-is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick N2 Register Guide for Today's Five Tools",
            body: "どうやら〜ようだ = piecing clues together. 恐らく〜だろう = formal 'probably'. 〜とか（で） = casual fuzzy hearsay. 〜恐れがある = official risk warning (BAD outcomes only!). 〜げ = literary visible emotion. 〜かのように = vivid counterfactual 'as if!'",
          },
        ],
      },
      {
        id: "typhoon-window-scene",
        heading: "4. Story Time: The Storm Watch at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a stool beside the glowing siphon as typhoon clouds roll over Kichijōji—watching **`恐れがある`**, **`どうやら`**, **`恐らく`**, **`とかで`**, **`寂しげに`**, and **`かのように`** turn a rainy Friday evening into rich N2 storytelling!",
              "Listen closely to how naturally each tool hits its exact register across both scenes: the TV weather news delivers official **`大雨の恐れがあります`** and **`運休する恐れがあります`**; Kenji-san adds calm, measured **`どうやら`** and **`恐らく`**; Mika shares casual neighbor news with **`早じまいするんだとか`**; and Leo narrates Mochi's theatrical windowsill pose with literary **`寂しげに`** and vivid **`嵐を予知しているかのように`**!",
              "Keep two quick JLPT N2 exam checks handy as you read: first, **`〜げ`** attaches ONLY to **subjective emotion/feeling adjectives** (`悲しげ`, `楽しげ`, `不安げ`, `言いたげ`, `意味ありげ`)—NEVER to physical appearance adjectives like `高げなビル` or `赤げなりんご` (those stay `高そう` / `赤そう`)! Second, **`〜恐れがある`** NEVER pairs with positive events—the moment you spot a happy outcome, cross `恐れがある` off your multiple-choice list immediately. Now settle in by the window and watch the storm roll in with Leo, Mika, Kenji-san, and Mochi!",
              "Also notice how **`〜かのように`** often teams up with **`まるで`** (`まるで嵐を予知しているかのように`) to amplify the vividness of a scene, making it one of the most expressive storytelling frames in Japanese novels, news commentary, and essays! Meanwhile, casual **`〜とか（で）`** is your natural everyday bridge whenever you're passing along light neighborhood or office news without claiming 100% certainty (`今日は早じまいするとかで…`). Put all six N2 speculation and imagery tools together and you can follow everything from urgent TV typhoon bulletins to delicate literary character portraits without missing a single beat—whether you're reading a newspaper forecast, watching a drama, or catching up at Kissaten Kohaku on a stormy Friday night while Mochi watches the rain with his most dramatic windowsill stare!",
              "Listen closely to both scenes below to hear how smoothly formal weather warnings, gentle deductions, casual neighborhood hearsay, and playful literary metaphors all share the exact same cozy café counter!",
            ],
          },
          {
            type: "scene",
            title: "Typhoon Bulletin Over Siphon Coffee",
            location: "Kissaten Kohaku · Friday 6:05 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわ、テレビの速報！『今夜から明朝にかけて、東京でも大雨による浸水の恐れがあります』だって。どうやら予定より早く近づいてるみたいですね。",
                markup:
                  "うわ、テレビの{速報|そくほう}！『{今夜|こんや}から{明朝|みょうちょう}にかけて、{東京|とうきょう}でも{大雨|おおあめ}による{浸水|しんすい}の{恐|おそ}れがあります』だって。どうやら{予定|よてい}より{早|はや}く{近|ちか}づいてるみたいですね。",
                en: "Whoa, a TV bulletin! It says 'From tonight through tomorrow morning, there is a risk of flooding from heavy rain in Tokyo too.' Apparently it's approaching earlier than expected.",
              },
              {
                speaker: "Kenji-san",
                jp: "うん、この風の強さだと、恐らく夜の電車も遅れる恐れがあるね。商店街のパン屋さんも、今日は早めに閉めるとかでさっき片付けていたよ。",
                markup:
                  "うん、この{風|かぜ}の{強|つよ}さだと、{恐|おそ}らく{夜|よる}の{電車|でんしゃ}も{遅|おく}れる{恐|おそ}れがあるね。{商店街|しょうてんがい}のパン{屋|や}さんも、{今日|きょう}は{早|はや}めに{閉|し}めるとかでさっき{片付|かたづ}けていたよ。",
                en: "Yeah, with the wind this strong, there's a risk the evening trains will probably be delayed too. Something about closing early today—the bakery in the shopping arcade was packing up earlier.",
              },
              {
                speaker: "Mika",
                jp: "じゃあ私たちも、本降りになる前に帰ったほうがよさそうだね！",
                markup: "じゃあ{私|わたし}たちも、{本降|ほんぶ}りになる{前|まえ}に{帰|かえ}ったほうがよさそうだね！",
                en: "Then it looks like we'd better head home before it starts pouring too!",
              },
            ],
            punchline: "Kenji-san handed both of them sturdy spare vinyl umbrellas just in case.",
          },
          {
            type: "scene",
            title: "Mochi the Weather Forecaster",
            location: "Kohaku Windowsill · 6:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ、見てよミカさん！もちが窓辺で外を見つめて、なんだかすごく寂しげな顔をしてるよ。",
                markup:
                  "あっ、{見|み}てよミカさん！もちが{窓辺|まどべ}で{外|そと}を{見|み}つめて、なんだかすごく{寂|さび}しげな{顔|かお}をしてるよ。",
                en: "Oh, look Mika! Mochi is gazing outside from the windowsill with an oddly wistful-looking face.",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！まるで『もうすぐ大嵐が来るぞ』って天気を予知しているかのように真剣だね！",
                markup:
                  "ほんとだ！まるで『もうすぐ{大嵐|おおあらし}が{来|く}るぞ』って{天気|てんき}を{予知|よち}しているかのように{真剣|しんけん}だね！",
                en: "Seriously! He looks as intense as if he's predicting the weather saying 'A huge storm is coming soon!'",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、実はさっきおやつのお代わりをもらい損ねて、ちょっと不満げなだけなんだけどね。ほらもち、一粒だけあげるよ。",
                markup:
                  "はは、{実|じつ}はさっきおやつのお{代|か}わりをもらい{損|そこ}ねて、ちょっと{不満|ふまん}げなだけなんだけどね。ほらもち、{一粒|ひとつぶ}だけあげるよ。",
                en: "Haha, honestly he just missed out on a second helping of treats earlier and is looking a bit dissatisfied. Here Mochi, just one piece.",
              },
            ],
            punchline: "The instant the treat hit the counter, Mochi trotted over as if the typhoon had never existed.",
          },
          {
            type: "pitfall",
            title: "Never Use 〜恐れがある for Desirable or Happy Outcomes!",
            wrong: {
              jp: "努力を続ければ、来年は合格する恐れがある。",
              markup: "{努力|どりょく}を{続|つづ}ければ、{来年|らいねん}は{合格|ごうかく}する{恐|おそ}れがある。",
              literal: "恐れ literally means 'fear/danger'—don't treat passing an exam like a natural disaster!",
            },
            right: {
              jp: "努力を続ければ、来年は合格する可能性がある。",
              markup:
                "{努力|どりょく}を{続|つづ}ければ、{来年|らいねん}は{合格|ごうかく}する{可能性|かのうせい}がある。",
              en: "If you keep up your efforts, there is a good possibility you'll pass next year.",
            },
            explanation:
              "Use 〜可能性がある for neutral or positive possibilities. Reserve 〜恐れがある strictly for negative risks and formal warnings!",
          },
          {
            type: "pitfall",
            title: "Don't Attach 〜げ to Physical/Objective Adjectives!",
            wrong: {
              jp: "このレストランの料理はとても美味しげだ。",
              markup: "このレストランの{料理|りょうり}はとても{美味|おい}しげだ。",
              literal: "げ only expresses visible inner emotions/feelings (嬉しげ, 悲しげ, 不安げ), not taste!",
            },
            right: {
              jp: "このレストランの料理はとても美味しそうだ。",
              markup: "このレストランの{料理|りょうり}はとても{美味|おい}しそうだ。",
              en: "The food at this restaurant looks super delicious.",
            },
            explanation:
              "Use 〜げ for visible inner emotions or attitudes (寂しげ, 嬉しげ, 言いたげ, 自信ありげ). For food, size, or weather, stick with 〜そうだ!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "どうやら〜ようだ",
        reading: "どうやら〜ようだ",
        meaning: "apparently ~ / it seems ~ (from subtle clues)",
        note: "Pairs with ようだ / らしい / みたいだ",
      },
      {
        word: "恐らく",
        reading: "おそらく",
        meaning: "probably / most likely (formal twin of たぶん)",
        note: "Pairs with だろう / でしょう / と思う",
      },
      {
        word: "〜とか（で）",
        reading: "〜とか（で）",
        meaning: "I heard ~ / something about ~ (casual hearsay)",
        note: "体調が悪いとかで休んだ",
      },
      {
        word: "〜恐れがある",
        reading: "〜おそれがある",
        meaning: "there is a risk/danger of ~ (formal warning)",
        note: "Negative/hazardous outcomes ONLY!",
      },
      {
        word: "〜げ（な・に）",
        reading: "〜げ（な・に）",
        meaning: "looking as if feeling [emotion] (literary な-adj)",
        note: "寂しげ, 嬉しげ, 言いたげ, 不満げ",
      },
      {
        word: "〜かのように",
        reading: "〜かのように",
        meaning: "just as if ~ (vivid counterfactual simile)",
        note: "何事もなかったかのように",
      },
      { word: "浸水", reading: "しんすい", meaning: "flooding / water inundation", note: "大雨による浸水" },
      { word: "運休", reading: "うんきゅう", meaning: "suspension of train/bus service", note: "電車が運休になる" },
      {
        word: "本降り",
        reading: "ほんぶり",
        meaning: "steady, full-blown downpour (rain)",
        note: "本降りになる前に帰ろう",
      },
    ],
    miniChecks: [
      {
        id: "n2-l129-q1",
        prompt: "Choose the formal risk warning: 「このまま乾燥が続くと、山火事が発生する（　　）。」",
        choices: ["恐れがある", "かのように", "とかで", "げだ"],
        answerIndex: 0,
        explanation: "Warning formally about a hazardous outcome (wildfires) takes V(dict) + 恐れがある.",
      },
      {
        id: "n2-l129-q2",
        prompt: "Fill the blank: 「彼女は初めて来た場所なのに、昔から住んでいた（　　）詳しい。」",
        choices: ["かのように", "恐れがあり", "とかで", "げに"],
        answerIndex: 0,
        explanation: "A vivid counterfactual simile ('as if she had lived there for ages') uses 〜かのように.",
      },
      {
        id: "n2-l129-q3",
        prompt: "Which phrase uses 〜げ correctly?",
        choices: [
          "不安げな表情で結果発表を待っている。",
          "このケーキは甘げだ。",
          "外は暑げな天気だ。",
          "駅まで遠げに歩いた。",
        ],
        answerIndex: 0,
        explanation: "〜げ attaches to inner emotion/attitude words (不安げな表情 = 'an anxious-looking expression').",
      },
      {
        id: "n2-l129-q4",
        prompt: "Complete the clue-based deduction: 「鍵も靴もない。（　　）もう出かけたらしい。」",
        choices: ["どうやら", "恐れが", "げに", "かのように"],
        answerIndex: 0,
        explanation: "どうやら〜らしい expresses piecing together a tentative deduction from visible clues.",
      },
    ],
    takeaway:
      "Refine N2 speculation and imagery: piece clues together with どうやら〜ようだ, state formal likelihood with 恐らく, share light hearsay with 〜とか（で）, issue official warnings with 〜恐れがある, depict visible emotion with 〜げ, and paint vivid similes with 〜かのように.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 weather & news warning vocabulary",
        reason: "Reinforce 恐れ, 浸水, 運休, and 本降り for real Japanese broadcasts.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 恐れがある vs. かのように in context",
        reason: "Inspect how formal warnings and vivid literary similes attach cleanly.",
      },
    ],
  },

  "precisely-because-dakeni": {
    slug: "precisely-because-dakeni",
    hook: {
      setting: "Sunday afternoon · Tasting Kenji-san's 30th-anniversary specialty roast at Kissaten Kohaku",
      text: "Kenji-san sets down a special anniversary cup roasted from rare highland beans. Leo takes one sip and beams: '**As expected of** thirty years of roasting experience (**`三十年焙煎してきただけあって`**), this aroma is on another level—it really **lives up to** its reputation (**`評判だけのことはある`**)!' Kenji-san smiles warmly: 'Because you've studied so hard yourself (**`努力してきただけに`**), you notice the fine details—after all, it's **only after putting in the work yourself** (**`自分で経験してこそ`**) that the flavor truly sinks in!' Five powerhouse JLPT N2 emphasis frames built on **`だけ`** and **`こそ`**!",
    },
    sections: [
      {
        id: "dakeatte-and-dakenokotowaaru",
        heading: "1. Living Up to a Reputation: 〜だけあって and 〜だけのことはある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When something is **every bit as impressive as you'd expect** given its background, price, effort, or reputation, JLPT N2 gives you a gleaming pair of praise frames:",
              "• **`[Reason/Credential] + だけあって、〜`** ('as expected of ~ / precisely because it's ~, [admirable result]!'): **`さすがプロのピアニストだけあって、音の響きが全然違う`** ('As expected of a pro pianist, the resonance of the notes is on another level!'), **`老舗の旅館だけあって、おもてなしが完璧だ`** ('As expected of a long-established inn, the hospitality is flawless!'). Often paired with **`さすが`** ('as expected!').\n• **`〜だけのことはある`** ('it really lives up to ~ / no wonder it's ~!'): sits right at the **end of the sentence** to deliver the concluding compliment! **`三時間並んだだけのことはあって、人生で一番美味しいラーメンだった`** ('It really lived up to waiting three hours—the best ramen of my life!'), **`高いだけのことはあるね`** ('It really lives up to the price tag!').",
              "Remember the golden rule for BOTH: **`だけあって`** and **`だけのことはある`** are **pure admiration and earned praise**—never use them to complain about a disappointment!",
            ],
          },
          {
            type: "examples",
            title: "Earned Praise With 〜だけあって & 〜だけのことはある",
            items: [
              {
                jp: "さすが北海道の海辺の町だけあって、海の幸の新鮮さが格別だ。",
                markup:
                  "さすが{北海道|ほっかいどう}の{海辺|うみべ}の{町|まち}だけあって、{海|うみ}の{幸|さち}の{新鮮|しんせん}さが{格別|かくべつ}だ。",
                en: "As expected of a seaside town in Hokkaido, the freshness of the seafood is extraordinary.",
                literal: "As-expected Hokkaido seaside town worth-having, sea's bounty freshness exceptional-is.",
              },
              {
                jp: "毎日欠かさず練習してきただけのことはあって、本番の発表は見事だった。",
                markup:
                  "{毎日|まいにち}{欠|か}かさず{練習|れんしゅう}してきただけのことはあって、{本番|ほんばん}の{発表|はっぴょう}は{見事|みごと}だった。",
                en: "Truly living up to having practiced without fail every day, the real presentation was splendid.",
                literal: "Every-day without-fail practiced worth-exists-and, real-stage presentation splendid-was.",
              },
            ],
          },
        ],
      },
      {
        id: "dakeni-all-the-more",
        heading: "2. 'All the More Because…': 〜だけに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Unlike `だけあって` (which is strictly positive praise), **`〜だけに`** ('all the more because ~ / precisely because ~') works for **BOTH positive AND negative/regrettable intensity**! It says: *'Because Fact A is true, Result B feels EVEN stronger!'*",
              "• **Heightened disappointment or difficulty**: **`楽しみにしていた旅行だけに、中止になって本当に残念だ`** ('Precisely because it was a trip I had looked forward to so much, it's all the more regrettable that it was canceled'), **`人気の店だけに、週末は二時間待ちも珍しくない`** ('Precisely because it's a popular shop, a two-hour wait on weekends isn't unusual').\n• **Heightened reward or value**: **`苦労して作り上げた作品だけに、愛着もひとしおだ`** ('Precisely because it's a piece I struggled to create, my attachment to it is all the deeper').",
              "Attachment for all three `だけ` patterns is clean: **plain verbs, い-adjectives, な-adjectives (`+ な`), and nouns (no `の`!)** + `だけあって / だけに`!",
            ],
          },
          {
            type: "examples",
            title: "Heightened Stakes With 〜だけに",
            items: [
              {
                jp: "期待が大きかっただけに、試合に負けた悔しさも大きかった。",
                markup:
                  "{期待|きたい}が{大|おお}きかっただけに、{試合|しあい}に{負|ま}けた{悔|くや}しさも{大|おお}きかった。",
                en: "All the more because expectations were so high, the frustration of losing the match was huge too.",
                literal: "Expectations big-were precisely-because, match-in lost frustration-also big-was.",
              },
              {
                jp: "駅前の便利な立地だけに、家賃も周囲より少し高めに設定されている。",
                markup:
                  "{駅前|えきまえ}の{便利|べんり}な{立地|りっち}だけに、{家賃|やちん}も{周囲|しゅうい}より{少|すこ}し{高|たか}めに{設定|せってい}されている。",
                en: "Precisely because it's a convenient station-front location, the rent is set a bit higher than the surrounding area too.",
                literal:
                  "Station-front convenient location precisely-because, rent-also surroundings-than a-bit high-ish set-is.",
              },
            ],
          },
        ],
      },
      {
        id: "karakoso-and-tekoso",
        heading: "3. 'Precisely Because' (〜からこそ) & 'Only After Doing' (〜てこそ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now pair the `だけ` trio with the laser-focused **`こそ`** duo:",
              "• **`〜からこそ`** ('precisely because… [and for NO other reason!]'): spotlights the **deepest, most meaningful reason** behind something! **`失敗を経験したからこそ、今の強さがある`** ('It is precisely because I experienced failure that I have today's strength'), **`相手を信頼しているからこそ、厳しいことも言える`** ('It is precisely because I trust them that I can say tough things too').\n• **`Vて + こそ`** ('ONLY after doing X / ONLY when you do X does Y become truly real!'): **`実際に自分でやってみてこそ、その仕事の面白さが分かる`** ('Only after actually trying it yourself do you truly understand how interesting that job is!'), **`健康であってこそ、毎日を楽しめる`** ('Only when you are healthy can you truly enjoy each day'). Compare N3's **`〜てはじめて`** (reporting a past personal realization) with N2's **`〜てこそ`** (declaring a **timeless, universal truth** about what truly matters!)",
            ],
          },
          {
            type: "examples",
            title: "Deep Reasons (〜からこそ) & True Value (〜てこそ)",
            items: [
              {
                jp: "自分の足で歩いてみてこそ、その土地の本当の魅力が見えてくる。",
                markup:
                  "{自分|じぶん}の{足|あし}で{歩|ある}いてみてこそ、その{土地|とち}の{本当|ほんとう}の{魅力|みりょく}が{見|み}えてくる。",
                en: "Only after walking around on your own two feet does the true charm of a place come into view.",
                literal: "Own feet-on try-walking-precisely, that land's true charm visible-comes.",
              },
              {
                jp: "難しい課題だからこそ、チーム全員で知恵を出し合う価値がある。",
                markup:
                  "{難|むずか}しい{課題|かだい}だからこそ、チーム{全員|ぜんいん}で{知恵|ちえ}を{出|だ}し{合|あ}う{価値|かち}がある。",
                en: "It is precisely because it's a difficult challenge that pooling the whole team's wisdom is worthwhile.",
                literal: "Difficult challenge precisely-because, team all-members-with wisdom pool value exists.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "だけあって vs. だけに in One Second",
            body: "だけあって & だけのことはある = strictly POSITIVE admiration ('lives up to its great reputation!'). だけに = heightens BOTH positive AND negative outcomes ('all the more disappointing / all the more rewarding because...')!",
          },
        ],
      },
      {
        id: "anniversary-roast-scene",
        heading: "4. Story Time: Kenji-san's 30th-Anniversary Blend",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Celebrate Kissaten Kohaku's 30th anniversary over a rare highland roast with Leo, Mika, and Kenji-san—hearing **`だけあって`**, **`だけのことはある`**, **`だけに`**, **`からこそ`**, and **`てこそ`** shine with genuine warmth and precision!",
              "Listen closely to how cleanly each emphasis pattern handles its own nuance across both scenes: Leo praises Kenji-san's master craft with **`三十年焙煎し続けてきただけあって`** and **`評判だけのことはある`**; Mika notes the heightened pressure of a big milestone with **`三十周年という特別な日だけに`**; and Kenji-san shares timeless artisan philosophy using **`苦労したからこそ`** and **`自分の手で続けてみてこそ`**!",
              "Keep one awesome JLPT N2 reading tip in mind before you take your first sip: whenever you see **`〜てこそ`** in an essay or speech, look right after the comma for words of **true value or deep understanding** (`本当の〜が分かる`, `意味がある`, `価値がある`, `初めて〜と言える`). Unlike neutral conditional `〜たら`, **`〜てこそ`** always spotlights the **one indispensable ingredient** that makes something truly meaningful!",
              "And notice how smoothly the three **`だけ`** expressions divide up everyday praise and heightened stakes: when you want to applaud an artisan, athlete, or restaurant for living up to its pedigree, reach for **`〜だけあって`** (mid-sentence) or **`〜だけのことはある`** (sentence-final compliment!). When you want to stress that high expectations made a setback hurt even more—or made a milestone feel even more nerve-wracking—reach for **`〜だけに`**. Pair those with heartfelt **`〜からこそ`** and timeless **`〜てこそ`**, and your N2 appreciation and commentary will ring with genuine warmth, precision, and natural Japanese polish across every café chat, book review, and formal speech! Step up to the counter and celebrate Kissaten Kohaku's special 30th anniversary highland coffee blend right below.",
            ],
          },
          {
            type: "scene",
            title: "First Sip of the 30th-Anniversary Roast",
            location: "Kissaten Kohaku · Sunday 2:00 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ……！さすが健司さんが三十年焙煎し続けてきただけあって、香りが今までのどのコーヒーとも違いますね！",
                markup:
                  "うわあ……！さすが{健司|けんじ}さんが{三十年|さんじゅうねん}{焙煎|ばいせん}し{続|つづ}けてきただけあって、{香|かお}りが{今|いま}までのどのコーヒーとも{違|ちが}いますね！",
                en: "Whoa…! As expected of Kenji-san having roasted for thirty straight years, the aroma is unlike any coffee I've ever tasted!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ、すごくまろやか！予約開始十分で完売した評判だけのことはあるね！",
                markup:
                  "ほんとだ、すごくまろやか！{予約開始十分|よやくかいしじゅっぷん}で{完売|かんばい}した{評判|ひょうばん}だけのことはあるね！",
                en: "Seriously, so smooth and mellow! It truly lives up to its reputation of selling out ten minutes after reservations opened!",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう、二人とも。三十周年という特別な節目だけに、今朝はいつも以上に緊張しながら淹れたんだよ。",
                markup:
                  "ありがとう、{二人|ふたり}とも。{三十周年|さんじゅうしゅうねん}という{特別|とくべつ}な{節目|ふしめ}だけに、{今朝|けさ}はいつも{以上|いじょう}に{緊張|きんちょう}しながら{淹|い}れたんだよ。",
                en: "Thank you, you two. Precisely because it's a special milestone like our 30th anniversary, this morning I brewed it feeling even more nervous than usual.",
              },
            ],
            punchline: "Even after thirty years, Kenji-san still treated every single pour like opening day.",
          },
          {
            type: "scene",
            title: "What Thirty Years Teach You",
            location: "Kohaku Counter · 2:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "三十年も続けるなんてすごすぎます。大変な時期もあったんじゃないですか？",
                markup:
                  "{三十年|さんじゅうねん}も{続|つづ}けるなんてすごすぎます。{大変|たいへん}な{時期|じき}もあったんじゃないですか？",
                en: "Keeping going for thirty years is incredible. Weren't there tough periods too?",
              },
              {
                speaker: "Kenji-san",
                jp: "もちろんさ。でもね、うまくいかない日があったからこそ、お客さんの『美味しい』の一言が宝物になるんだよ。",
                markup:
                  "もちろんさ。でもね、うまくいかない{日|ひ}があったからこそ、お{客|きゃく}さんの『{美味|おい}しい』の{一言|ひとこと}が{宝物|たからもの}になるんだよ。",
                en: "Of course. Yet precisely because there were days when things didn't go smoothly, a customer's single word 'delicious' becomes a treasure.",
              },
              {
                speaker: "Mika",
                jp: "素敵ですね！やっぱり、自分の手で長く続けてみてこそ分かる喜びってあるんですね。",
                markup:
                  "{素敵|すてき}ですね！やっぱり、{自分|じぶん}の{手|て}で{長|なが}く{続|つづ}けてみてこそ{分|わ}かる{喜|よろこ}びってあるんですね。",
                en: "That's wonderful! Truly, there are joys you can only understand after keeping at something with your own hands for a long time.",
              },
            ],
            punchline:
              "Leo raised his anniversary cup—quietly promising to keep his own Japanese journey going just as faithfully.",
          },
          {
            type: "pitfall",
            title: "Never Use 〜だけあって for Negative Disappointments or Bad Luck!",
            wrong: {
              jp: "楽しみにしていた遠足だけあって、雨で中止になって悲しい。",
              markup:
                "{楽|たの}しみにしていた{遠足|えんそく}だけあって、{雨|あめ}で{中止|ちゅうし}になって{悲|かな}しい。",
              literal: "だけあって ONLY praises earned positive results—for heightened disappointment, use だけに!",
            },
            right: {
              jp: "楽しみにしていた遠足だけに、雨で中止になって悲しい。",
              markup: "{楽|たの}しみにしていた{遠足|えんそく}だけに、{雨|あめ}で{中止|ちゅうし}になって{悲|かな}しい。",
              en: "All the more because it was an excursion I had looked forward to, I'm sad it was canceled due to rain.",
            },
            explanation:
              "Use 〜だけに when the heightened result is negative or bittersweet. Save 〜だけあって and 〜だけのことはある strictly for admiration and praise!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜てこそ With a Past Personal Event (Use 〜てはじめて Instead!)",
            wrong: {
              jp: "昨日日本に着いてこそ、東京の広さに驚いた。",
              markup: "{昨日|きのう}{日本|にほん}に{着|つ}いてこそ、{東京|とうきょう}の{広|ひろ}さに{驚|おど}いた。",
              literal: "A one-time past personal realization uses 〜てはじめて, not timeless truth 〜てこそ!",
            },
            right: {
              jp: "日本に住んでみてこそ、四季の移り変わりの美しさが分かる。",
              markup:
                "{日本|にほん}に{住|す}んでみてこそ、{四季|しき}の{移|うつ}り{変|か}わりの{美|うつく}しさが{分|わ}かる。",
              en: "Only after living in Japan do you truly understand the beauty of the changing four seasons.",
            },
            explanation:
              "〜てこそ declares a general, timeless truth (usually non-past 分かる / 言える / 意味がある), while 〜てはじめて reports a specific past realization (分かった / 気付いた).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜だけあって",
        reading: "〜だけあって",
        meaning: "as expected of ~ / living up to ~ (praise!)",
        note: "さすがプロだけあって",
      },
      {
        word: "〜だけのことはある",
        reading: "〜だけのことはある",
        meaning: "it really lives up to ~ / no wonder! (praise!)",
        note: "並んだだけのことはある",
      },
      {
        word: "〜だけに",
        reading: "〜だけに",
        meaning: "all the more because ~ (works for pos. & neg.!)",
        note: "期待が大きかっただけに",
      },
      {
        word: "〜からこそ",
        reading: "〜からこそ",
        meaning: "precisely because ~ (deepest reason)",
        note: "苦労したからこそ",
      },
      {
        word: "〜てこそ",
        reading: "〜てこそ",
        meaning: "only after doing ~ / only when ~ (timeless truth)",
        note: "自分でやってみてこそ分かる",
      },
      { word: "老舗", reading: "しにせ", meaning: "long-established traditional shop or inn", note: "老舗の旅館" },
      { word: "格別（な）", reading: "かくべつ", meaning: "exceptional / extraordinary / special", note: "格別の味" },
      {
        word: "節目",
        reading: "ふしめ",
        meaning: "turning point / milestone (anniversary, graduation)",
        note: "三十周年の節目",
      },
      {
        word: "まろやか",
        reading: "まろやか",
        meaning: "mellow / smooth / rich (taste, voice)",
        note: "な-adjective; coffee & cuisine staple",
      },
    ],
    miniChecks: [
      {
        id: "n2-l130-q1",
        prompt:
          "Choose the positive earned-praise marker: 「さすが五つ星ホテル（　　）、部屋からの眺めもサービスも完璧だ。」",
        choices: ["だけあって", "恐れがあって", "かのように", "どころか"],
        answerIndex: 0,
        explanation:
          "さすが + [credential] + だけあって ('as expected of a five-star hotel!') is the classic admiration frame!",
      },
      {
        id: "n2-l130-q2",
        prompt:
          "Fill the blank for heightened disappointment: 「ずっと欲しかった限定バッグ（　　）、目の前で売り切れてショックだった。」",
        choices: ["だけに", "だけあって", "てこそ", "だけのことはある"],
        answerIndex: 0,
        explanation:
          "Heightened negative/bittersweet feeling ('all the more shocking because I wanted it so long') requires 〜だけに (never だけあって!).",
      },
      {
        id: "n2-l130-q3",
        prompt: "Complete the timeless truth: 「お互いの違いを認め合って（　　）、本当のチームワークが生まれる。」",
        choices: ["こそ", "だけに", "だけあって", "からして"],
        answerIndex: 0,
        explanation:
          "Vて + こそ highlights the one indispensable condition ('only when we recognize each other's differences!').",
      },
      {
        id: "n2-l130-q4",
        prompt: "What does 「一時間並んだだけのことはあるね！」 mean?",
        choices: [
          "Waiting one hour was a total waste.",
          "It really lived up to waiting a whole hour!",
          "There's a risk of waiting one hour.",
          "We shouldn't wait one hour.",
        ],
        answerIndex: 1,
        explanation: "〜だけのことはある praises something as genuinely worthy of the effort, time, or price!",
      },
    ],
    takeaway:
      "Highlight earned value and deep reasons at JLPT N2: praise worthy results with 〜だけあって and 〜だけのことはある, heighten positive or negative stakes with 〜だけに, spotlight true causes with 〜からこそ, and declare indispensable truths with 〜てこそ.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare だけあって, だけに & てこそ",
        reason: "Spot how positive-only praise differs from heightened stakes and timeless truths.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 artisan & milestone vocabulary",
        reason: "Reinforce 老舗, 格別, 節目, and まろやか.",
      },
    ],
  },

  "worth-it-kai-sekkaku-semete": {
    slug: "worth-it-kai-sekkaku-semete",
    hook: {
      setting: "Saturday, 5:45 a.m. · Reaching the summit of Mt. Takao through thick morning mist to catch the sunrise",
      text: "Leo and Mika wake up at 4:00 a.m. and hike two hours through damp morning mist—only for clouds to hide the horizon! Just as they sigh, the mist parts for five golden minutes, bathing Mt. Fuji in pink light. Leo cheers: 'That view alone made it **worth climbing** (**`登った甲斐があった`**)!' Mika grins: 'Even if it was brief, **at least** it didn't rain—that's **already better than nothing** (**`雨が降らなかっただけましだ`**)! And **since we came all this way** (**`せっかくここまで来たんだから`**), let's **at least** grab hot soba at the summit (**`せめて温かいそばを食べよう`**)!' Six warm, deeply human JLPT N2 effort-and-silver-lining tools!",
    },
    sections: [
      {
        id: "kai-ga-aru-and-dakewa",
        heading: "1. Worth the Effort (〜甲斐がある) & Doing All You Can (〜だけは)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When hard work pays off—or sadly doesn't!—Japanese reaches for **`甲斐がある`** (`かいがある`, voiced to **`がい`** after `ます`-stems!) and **`甲斐がない`** (`かいがない` — 'not worth the effort'):",
              "• **`Vた / N+の + 甲斐がある`** ('it was worth doing ~ / the effort paid off!'): **`毎日遅くまで練習した甲斐があって、コンクールで入賞できた`** ('My effort of practicing late every day paid off, and I won a prize in the contest!'), **`早起きした甲斐があったね！`** ('It was worth waking up early!').\n• **`V(ます-stem) + がいがある`** ('rewarding to do / worth doing'): **`やりがいがある仕事`** ('a rewarding job'), **`生きがい`** ('reason for living / life's purpose'), **`育てがいがある`** ('rewarding to raise').\n• **`V(plain) + だけは〜`** ('at least do everything within one's power / as much as one can'): **`できるだけのことはやった`** / **`言うだけは言ってみよう`** ('Let's at least say our piece!'), **`参加するだけは参加しよう`** ('Let's at least attend!').",
            ],
          },
          {
            type: "examples",
            title: "Effort Paid Off (〜甲斐がある) & At Least Trying (〜だけは)",
            items: [
              {
                jp: "半年間コツコツ勉強した甲斐があって、目標のスコアに届いた！",
                markup:
                  "{半年間|はんとしかん}コツコツ{勉強|べんきょう}した{甲斐|かい}があって、{目標|もくひょう}のスコアに{届|とど}いた！",
                en: "My effort of studying steadily for half a year paid off, and I reached my target score!",
                literal: "Half-year steadily studied worth-existing-and, goal-of score-to reached!",
              },
              {
                jp: "結果はどうなるか分からないけれど、やるだけはやってみよう。",
                markup: "{結果|けっか}はどうなるか{分|わ}からないけれど、やるだけはやってみよう。",
                en: "I don't know how the result will turn out, yet let's at least give it everything we've got.",
                literal: "Result how-becomes know-not-but, do-only-as-for let's-try-doing.",
              },
            ],
          },
        ],
      },
      {
        id: "dakemashida-and-madashimo",
        heading: "2. Silver Linings: 〜だけましだ & 〜ならまだしも",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When things aren't perfect—yet could have been way worse!—Japanese finds the silver lining with two super-relatable N2 patterns:",
              "• **`[Plain clause] + だけましだ`** ('it's better than nothing / at least [silver lining] makes it more bearable!'): **`電車は遅れたけど、座れただけましだよ`** ('The train was delayed, though at least getting a seat makes it better!'), **`風邪をひいたけど、熱が高くないだけましだ`** ('I caught a cold, yet at least my fever isn't high, so it could be worse!').\n• **`Aならまだしも、Bなんて…`** ('if it were just A, that might be forgivable/tolerable, YET B is way too much!'): **`五分の遅刻ならまだしも、連絡なしで一時間遅れるなんてひどい！`** ('Being five minutes late might be excusable, yet being an hour late with no message is awful!'), **`子どもならまだしも、大人がそんな言い訳をするなんて`** ('If it were a child I could understand, yet an adult making an excuse like that…').",
            ],
          },
          {
            type: "examples",
            title: "Finding Silver Linings (〜だけましだ) & Drawing the Line (〜ならまだしも)",
            items: [
              {
                jp: "傘を忘れて濡れてしまったが、家まで近かっただけましだ。",
                markup: "{傘|かさ}を{忘|わす}れて{濡|ぬ}れてしまったが、{家|いえ}まで{近|ちか}かっただけましだ。",
                en: "I forgot my umbrella and got soaked, yet at least it was close to home, so it could've been worse.",
                literal: "Umbrella forgetting got-wet-but, home-to close-was extent-better-is.",
              },
              {
                jp: "一度の間違いならまだしも、同じミスを三回も繰り返すのは困る。",
                markup:
                  "{一度|いちど}の{間違|まちが}いならまだしも、{同|おな}じミスを{三回|さんかい}も{繰|く}り{返|かえ}すのは{困|こま}る。",
                en: "One mistake might be forgivable, yet repeating the exact same error three times is a real problem.",
                literal: "One-time mistake-if still-tolerable, same mistake three-times-even repeating troubling-is.",
              },
            ],
          },
        ],
      },
      {
        id: "sekkaku-and-semete",
        heading: "3. Precious Effort (せっかく) & Modest Minimum Wish (せめて)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, lock in two of the warmest, most culturally Japanese adverbs in the entire language:",
              "• **`せっかく〜のだから / 〜のに`** ('with much trouble / since we went to all this special effort…'): wears **two classic hats**! (1) **Don't waste this special chance (`せっかく〜のだから`)**: **`せっかく京都まで来たんだから、お寺をもう一つ見よう`** ('Since we came all this way to Kyoto, let's see one more temple!'); (2) **Regret when special effort goes to waste (`せっかく〜のに`)**: **`せっかく早起きしたのに、雨で試合が中止になった`** ('Even though I went to all the trouble of waking up early, the match was canceled due to rain!').\n• **`せめて〜たい / 〜てほしい`** ('at the very least [modest fallback wish]!'): when the ideal isn't possible, **`せめて`** asks humbly for the **minimum that would still make you happy**! **`連休は無理でも、せめて日曜日だけはゆっくり休みたい`** ('Even if a long holiday is impossible, I want to at least rest properly on Sunday'), **`遠くへ行けなくても、せめて美味しいケーキを食べよう`** ('Even if we can't travel far, let's at least eat delicious cake!').",
            ],
          },
          {
            type: "examples",
            title: "Honoring Effort (せっかく) & Modest Wishes (せめて)",
            items: [
              {
                jp: "せっかく時間をかけて作った料理だから、冷めないうちに食べてね。",
                markup:
                  "{せっかく}{時間|じかん}をかけて{作|つく}った{料理|りょうり}だから、{冷|さ}めないうちに{食|た}べてね。".replace(
                    "{せっかく}",
                    "せっかく",
                  ),
                en: "Since I went to the trouble of taking time to make this dish, eat it before it cools down!",
                literal: "With-special-effort time spending made dish-because, before-cooling eat-please.",
              },
              {
                jp: "毎日一時間は無理でも、せめて寝る前の十分だけは本を読むようにしている。",
                markup:
                  "{毎日一時間|まいにちいちじかん}は{無理|むり}でも、せめて{寝|ね}る{前|まえ}の{十分|じゅっぷん}だけは{本|ほん}を{読|よ}むようにしている。",
                en: "Even if an hour a day is impossible, I try to at least read for ten minutes before bed.",
                literal: "Every-day one-hour impossible-even, at-least sleep-before 10-minutes-only book read try-to.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "せめて vs. 少なくとも",
            body: "少なくとも = objective numerical minimum ('at least 30 people attended'). せめて = emotional/modest WISH ('if not everything, at least give me THIS minimum!'). Never use せめて for cold factual counts!",
          },
        ],
      },
      {
        id: "sunrise-hike-scene",
        heading: "4. Story Time: Five Minutes of Golden Sunrise on Mt. Takao",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Hike up Mt. Takao before dawn with Leo and Mika—watching **`せっかく`**, **`せめて`**, **`だけましだ`**, **`ならまだしも`**, **`甲斐がある`**, and **`だけは`** turn a misty sunrise chase into an unforgettable morning!",
              "Listen closely to how naturally all six patterns capture the emotional ups and downs of an early-morning adventure: first, Leo groans with **`せっかく四時に起きたのに`** when mist blankets the view and negotiates modestly with **`せめて五分だけでも晴れてほしい`**; Mika finds the silver lining with **`雨が降らなかっただけまし`** and **`曇りならまだしも`**; then the clouds part right on cue and Leo cheers **`登った甲斐があった！`** before celebrating with summit soba!",
              "Keep one key JLPT N2 distinction in your pocket before you lace up your hiking boots: **`せめて`** ALWAYS expresses a **speaker's modest wish, hope, or suggestion** (usually paired with `〜たい`, `〜てほしい`, `〜よう`, `〜だけでも`), whereas **`少なくとも`** states a **cold, objective minimum fact** (`会場には少なくとも百人はいた` — 'There were at least 100 people at the venue'). Never mix those two up on N2 vocabulary or grammar questions—and enjoy the sunrise!",
              "Also keep an eye on **`〜ならまだしも`** whenever you read essays or workplace complaints: it sets up a **reasonable baseline A** ('if it were just A, I could forgive or accept it') right before slamming down an **unacceptable extreme B**! Together with **`甲斐がある`** (effort paid off), **`だけましだ`** (silver lining), **`せっかく`** (don't waste special effort), and **`だけは`** (at least do what you can), these six N2 tools capture the full human heart of effort, gratitude, and resilience!",
            ],
          },
          {
            type: "scene",
            title: "Misty Summit Silver Linings",
            location: "Mt. Takao Summit · Saturday 5:50 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、せっかく四時に起きて二時間も登ったのに、一面まっ白な霧だよ……！せめて五分だけでも晴れてくれないかなあ。",
                markup:
                  "うわあ、せっかく{四時|よじ}に{起|お}きて{二時間|にじかん}も{登|のぼ}ったのに、{一面|いちめん}まっ{白|しろ}な{霧|きり}だよ……！せめて{五分|ごふん}だけでも{晴|は}れてくれないかなあ。",
                en: "Ugh, even though we went to all the trouble of waking up at four and hiking for two hours, it's solid white mist everywhere…! I wish it would clear up for at least five minutes!",
              },
              {
                speaker: "Mika",
                jp: "まあまあ、土砂降りならまだしも、雨が降らなかっただけましだよ！それに、山頂の空気はすごく気持ちいいじゃん。",
                markup:
                  "まあまあ、{土砂降|どしゃぶ}りならまだしも、{雨|あめ}が{降|ふ}らなかっただけましだよ！それに、{山頂|さんちょう}の{空気|くうき}はすごく{気持|きも}ちいいじゃん。",
                en: "Now, now—if it were pouring rain that'd be one thing, yet at least it didn't rain, so it could be worse! Plus the summit air feels amazing!",
              },
              {
                speaker: "Leo",
                jp: "あっ、待って！東の空の霧がすーっと晴れてきた！富士山がピンク色に光ってるよ！！",
                markup:
                  "あっ、{待|ま}って！{東|ひがし}の{空|そら}の{霧|きり}がすーっと{晴|は}れてきた！{富士山|ふじさん}がピンク{色|いろ}に{光|ひか}ってるよ！！",
                en: "Oh, wait! The mist in the eastern sky is lifting right away! Mt. Fuji is glowing pink!!",
              },
            ],
            punchline: "For five breathtaking minutes, the sunrise turned the entire Kantō plain into spun gold.",
          },
          {
            type: "scene",
            title: "Well-Earned Summit Soba",
            location: "Summit Tea House · 6:25 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "はあー、すごい景色だったね！早起きして自分の足で登った甲斐があったよ！",
                markup:
                  "はあー、すごい{景色|けしき}だったね！{早起|はやお}きして{自分|じぶん}の{足|あし}で{登|のぼ}った{甲斐|かい}があったよ！",
                en: "Phew, what an incredible view! Waking up early and climbing on our own two feet was totally worth it!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだね！よし、せっかく山頂まで来たんだから、名物のとろろそばを食べて帰ろうよ。",
                markup:
                  "ほんとだね！よし、せっかく{山頂|さんちょう}まで{来|き}たんだから、{名物|めいぶつ}のとろろそばを{食|た}べて{帰|かえ}ろうよ。",
                en: "Seriously! Alright, since we came all this way to the summit, let's eat the famous grated-yam soba before heading down!",
              },
              {
                speaker: "Leo",
                jp: "大賛成！下山はケーブルカーに乗るとしても、登るだけは自力で頑張ったから今日は大勝利だ！",
                markup:
                  "{大賛成|だいさんせい}！{下山|げざん}はケーブルカーに{乗|の}るとしても、{登|のぼ}るだけは{自力|じりき}で{頑張|がんば}ったから{今日|きょう}は{大勝利|だいしょうり}だ！",
                en: "Totally agreed! Even if we take the cable car down, we at least pushed through the climb on our own power, so today is a huge victory!",
              },
            ],
            punchline:
              "Warm summit soba tasted twice as good after two hours of mist—and the cable car ride down felt 100% earned.",
          },
          {
            type: "pitfall",
            title: "Don't Use せめて for Objective Factual Numbers (Use 少なくとも Instead!)",
            wrong: {
              jp: "この会場にはせめて三百人は集まっている。",
              markup: "この{会場|かいじょう}にはせめて{三百人|さんびゃくにん}は{集|あつ}まっている。",
              literal: "せめて expresses a speaker's modest WISH, never an objective headcount!",
            },
            right: {
              jp: "この会場には少なくとも三百人は集まっている。",
              markup: "この{会場|かいじょう}には{少|すく}なくとも{三百人|さんびゃくにん}は{集|あつ}まっている。",
              en: "At least 300 people have gathered at this venue.",
            },
            explanation:
              "Objective minimum facts → 少なくとも. Emotional/modest minimum wishes ('at least let me rest on Sunday!') → せめて!",
          },
          {
            type: "pitfall",
            title: "Use Past Tense Vた (Not Dictionary Form!) Before 甲斐がある for Completed Effort!",
            wrong: {
              jp: "毎日練習する甲斐があって、上手に弾けた。",
              markup: "{毎日|まいにち}{練習|れんしゅう}する{甲斐|かい}があって、{上手|じょうず}に{弾|ひ}けた。",
              literal: "When effort has already paid off, use Vた + 甲斐があった / 甲斐があって!",
            },
            right: {
              jp: "毎日練習した甲斐があって、上手に弾けた。",
              markup: "{毎日|まいにち}{練習|れんしゅう}した{甲斐|かい}があって、{上手|じょうず}に{弾|ひ}けた。",
              en: "My effort of practicing every day paid off, and I was able to play well.",
            },
            explanation:
              "For effort that paid off: Vた + 甲斐がある / 甲斐があった. For rewarding ongoing activities: V(ます-stem) + がいがある (やりがいがある)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜甲斐がある",
        reading: "〜かいがある",
        meaning: "worth the effort / paid off!",
        note: "Vた / Nの + 甲斐がある; Vます-stem + がいがある",
      },
      {
        word: "〜だけは",
        reading: "〜だけは",
        meaning: "at least do all one can / as much as possible",
        note: "やるだけはやってみよう",
      },
      {
        word: "〜だけましだ",
        reading: "〜だけましだ",
        meaning: "better than nothing / at least [silver lining]!",
        note: "雨が降らなかっただけましだ",
      },
      {
        word: "〜ならまだしも",
        reading: "〜ならまだしも",
        meaning: "if it were just A that'd be tolerable, yet B...!",
        note: "一度ならまだしも",
      },
      {
        word: "せっかく",
        reading: "せっかく",
        meaning: "with special effort / since we went to all this trouble",
        note: "せっかく〜のだから / せっかく〜のに",
      },
      {
        word: "せめて",
        reading: "せめて",
        meaning: "at the very least (modest wish/fallback)",
        note: "Pairs with 〜たい / 〜てほしい / 〜だけでも",
      },
      {
        word: "下山",
        reading: "げざん",
        meaning: "descending a mountain",
        note: "Contrast with 登山 (climbing a mountain)",
      },
      { word: "自力で", reading: "じりきで", meaning: "by one's own power / on one's own", note: "自力で登る" },
      {
        word: "入賞する",
        reading: "にゅうしょうする",
        meaning: "to win a prize / place in a contest",
        note: "コンクールで入賞する",
      },
    ],
    miniChecks: [
      {
        id: "n2-l131-q1",
        prompt: "Choose the effort-paid-off pattern: 「一か月もかけて準備した（　　）、イベントは大成功だった。」",
        choices: ["甲斐があって", "だけましだ", "ならまだしも", "恐れがあって"],
        answerIndex: 0,
        explanation: "Vた + 甲斐があって celebrates hard work paying off in a great result!",
      },
      {
        id: "n2-l131-q2",
        prompt:
          "Fill the blank for a silver lining: 「スマホを落として画面にひびが入ったけど、ちゃんと動く（　　）。」",
        choices: ["だけましだ", "甲斐がある", "ならまだしも", "てこそ"],
        answerIndex: 0,
        explanation: "Finding a silver lining ('at least it still works, so it could be worse!') uses 〜だけましだ.",
      },
      {
        id: "n2-l131-q3",
        prompt: "Complete the modest wish: 「海外旅行は無理でも、（　　）近くの温泉くらいには行きたいなあ。」",
        choices: ["せめて", "少なくとも", "恐らく", "どうやら"],
        answerIndex: 0,
        explanation: "Expressing a modest fallback wish ('at least a nearby hot spring!') requires せめて.",
      },
      {
        id: "n2-l131-q4",
        prompt: "Which sentence uses せっかく naturally?",
        choices: [
          "せっかく手作りのケーキをもらったのだから、みんなで美味しくいただこう。",
          "せっかくテストに落ちてしまったので嬉しい。",
          "せっかく道に迷って遅刻した甲斐があった。",
          "せっかく電車が運休になっただけましだ。",
        ],
        answerIndex: 0,
        explanation:
          "せっかく honors a special effort or precious opportunity ('since we were kindly given a handmade cake…').",
      },
    ],
    takeaway:
      "Weigh effort and silver linings like a native: celebrate hard work with 〜甲斐がある and 〜だけは, stay upbeat with 〜だけましだ, draw the line with 〜ならまだしも, honor special effort with せっかく, and voice modest wishes with せめて.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 effort & travel adverbs",
        reason: "Reinforce せっかく, せめて, 下山, 自力, and 入賞.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 甲斐がある, だけましだ & ならまだしも",
        reason: "See how each clause connects smoothly to weigh effort and outcomes.",
      },
    ],
  },

  "now-that-ijouwa-karaniwa": {
    slug: "now-that-ijouwa-karaniwa",
    hook: {
      setting: "Monday lunch · Signing up for the Kichijōji neighborhood half-marathon alongside Sato-san",
      text: "Clicking the big red 'Confirm Registration' button for the Kichijōji half-marathon, Leo realizes there is officially **no turning back**! He straightens his shoulders and declares: '**Now that** I've signed up (**`申し込んだからには`**), I'm finishing every single kilometer!' Sato-san grins back: '**Since** we've promised Buchō Takahashi (**`約束した以上は`**), we can't give up halfway—and **now that** it's come to this (**`こうなった上は`**), let's train together! **If that's the case** (**`それなら`**), let's jog around Inokashira Park tonight!' Four crisp JLPT N2 commitment-and-follow-through frames!",
    },
    sections: [
      {
        id: "ijouwa-and-karaniwa",
        heading: "1. Firm Commitment From an Established Premise: 〜以上は and 〜からには",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When Fact A is already locked in—you signed the contract, entered the race, accepted the role, or made a promise—and therefore **you feel a strong resolve, duty, or logical expectation to follow through**, JLPT N2 hands you two powerhouse twins: **`〜以上（は）`** (`いじょうは`) and **`〜からには`**!",
              "• **`[Plain clause] + 以上（は）`** ('now that ~ / as long as ~ / since ~'): attaches to **plain verbs, い-adjectives, な-adjectives (`+ な / である`), and nouns (`+ である`)**! **`引き受けた以上は、最後まで責任を持ってやり抜く`** ('Now that I've accepted it, I will see it through responsibly to the end'), **`プロである以上、結果を出さなければならない`** ('As long as you are a pro, you must deliver results').\n• **`[Plain verb / である] + からには`** ('now that ~ / since ~ [passionate resolve!]'): carries an **even stronger personal determination or rallying-cry punch** than `以上は`! **`日本へ留学に来たからには、N2に合格して帰りたい！`** ('Now that I came all the way to Japan to study abroad, I want to pass N2 before going home!'), **`試合に出るからには、絶対に勝ちたい`** ('Now that I'm entering the match, I definitely want to win!').",
              "Remember the **#1 ironclad JLPT N2 rule** for BOTH **`以上は`** and **`からには`**: the second half MUST express **willpower, obligation, advice, or strong expectation** (`〜たい`, `〜つもりだ`, `〜なければならない`, `〜べきだ`, `〜はずだ`)—NEVER a neutral, passive past fact like `雨が降った以上は、傘をさした`!",
            ],
          },
          {
            type: "examples",
            title: "No-Turning-Back Resolve With 〜以上は & 〜からには",
            items: [
              {
                jp: "自分でやると約束した以上は、どんなに大変でも途中で投げ出せない。",
                markup:
                  "{自分|じぶん}でやると{約束|やくそく}した{以上|いじょう}は、どんなに{大変|たいへん}でも{途中|とちゅう}で{投|な}げ{出|だ}せない。",
                en: "Now that I promised to do it myself, no matter how tough it gets, I cannot quit midway.",
                literal: "Myself-by do promised premise-above, no-matter-how tough-even midway cannot-quit.",
              },
              {
                jp: "せっかく専門のスクールに通うからには、確実にスキルを身につけたい。",
                markup:
                  "せっかく{専門|せんもん}のスクールに{通|かよ}うからには、{確実|かくじつ}にスキルを{身|み}につけたい。",
                en: "Now that I'm going to the trouble of attending a specialized school, I want to reliably master the skills.",
                literal: "With-effort specialized school-to attend since-from, reliably skills want-to-acquire.",
              },
            ],
          },
        ],
      },
      {
        id: "uewa-formal-now-that",
        heading: "2. Formal 'Now That It's Come to This': 〜上は",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet the **even more formal, dramatic, and resolute cousin** of `以上は` and `からには`: **`V(dictionary / た) + 上は`** (`うえは` — 'now that ~ / since things have come to this…')!",
              "You'll spot **`〜上は`** in serious speeches, climactic drama moments, and N2 reading passages when a speaker accepts an irreversible reality and commits boldly: **`こうなった上は、全員で力を合わせて乗り切るしかない`** ('Now that it's come to this, we have no choice but to join forces and push through together!'), **`契約を結んだ上は、条件を誠実に守るべきだ`** ('Now that we've signed the contract, we ought to honor the terms sincerely'). Compare Lesson 88's **`Vた + 上で`** ('after doing A first as preparation, do B') with today's **`Vた + 上は`** ('now that A is settled, I am determined to do B')—one particle (`で` vs. `は`) flips preparation into ironclad resolve!",
            ],
          },
          {
            type: "examples",
            title: "Dramatic Commitment With 〜上は",
            items: [
              {
                jp: "真実を知ってしまった上は、もう知らないふりはできない。",
                markup: "{真実|しんじつ}を{知|し}ってしまった{上|うえ}は、もう{知|し}らないふりはできない。",
                en: "Now that I've learned the truth, I can no longer pretend not to know.",
                literal: "Truth learned-regrettably upon-as-for, anymore not-know pretense cannot-do.",
              },
              {
                jp: "チームリーダーに任命された上は、全力で期待に応えたいと思います。",
                markup:
                  "チームリーダーに{任命|にんめい}された{上|うえ}は、{全力|ぜんりょく}で{期待|きたい}に{応|こた}えたいと{思|おも}います。",
                en: "Now that I have been appointed team leader, I intend to answer expectations with all my might.",
                literal: "Team-leader-as appointed-was upon-as-for, full-power-with expectations answer-want think.",
              },
            ],
          },
        ],
      },
      {
        id: "sorenara-logical-pivot",
        heading: "3. Crisp Conversational Pivot: それなら ('If That's the Case…')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out Lesson 132 with a super-smooth spoken connector that pivots cleanly off what your partner just said: **`それなら`** (casual twin: **`それじゃあ / なら`** — 'if that's the case / in that case / well then…')!",
              "**`『来週の水曜日は空いてますよ』『それなら、水曜日の午後に打ち合わせを入れましょう！』`** ('I'm free next Wednesday.' 'In that case, let's schedule the meeting for Wednesday afternoon!'), **`『辛いのはちょっと苦手で…』『それなら、マイルドなバターチキンがおすすめだよ』`** ('I'm not great with spicy food…' 'In that case, I recommend the mild butter chicken!'). Notice how **`それなら`** immediately turns a new piece of information into a helpful next action!",
            ],
          },
          {
            type: "examples",
            title: "Pivoting Smoothly With それなら",
            items: [
              {
                jp: "駅前の駐車場が満車なんだって？それなら電車で行ったほうが早そうだね。",
                markup:
                  "{駅前|えきまえ}の{駐車場|ちゅうしゃじょう}が{満車|まんしゃ}なんだって？それなら{電車|でんしゃ}で{行|い}ったほうが{早|はや}そうだね。",
                en: "I hear the parking lot by the station is full? In that case, going by train looks faster.",
                literal: "Station-front parking-lot full-is-heard? That-if train-by went-side faster-seems.",
              },
              {
                jp: "もうすぐ雨が止む予報だよ。それなら、もう少しカフェでのんびりしてから出ようか。",
                markup:
                  "もうすぐ{雨|あめ}が{止|や}む{予報|よほう}だよ。それなら、もう{少|すこ}しカフェでのんびりしてから{出|で}ようか。",
                en: "The forecast says the rain will stop soon. If that's the case, shall we relax at the café a little longer before heading out?",
                literal: "Soon rain stops forecast-is. That-if, a-bit-more café-at leisurely-after shall-we-leave?",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three Commitment Frames Side by Side",
            body: "〜以上は = logical/responsible premise ('now that / as long as'). 〜からには = passionate personal resolve ('now that I've signed up, I'm winning!'). 〜上は = formal/climactic 'now that things have come to this'. All three MUST end in resolve, duty, or advice!",
          },
        ],
      },
      {
        id: "half-marathon-scene",
        heading: "4. Story Time: Signing Up for the Kichijōji Half-Marathon",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch Leo click 'Confirm Registration' for the Kichijōji neighborhood half-marathon alongside Sato-san and Mika—putting **`からには`**, **`以上は`**, **`上は`**, and **`それなら`** straight into high-energy training mode!",
              "Listen closely to how naturally each commitment frame lifts the energy across both scenes: Leo kicks off his pledge with passionate **`申し込んだからには`** ('now that I've registered, I'm finishing every kilometer!'); Sato-san backs him up with responsible **`約束した以上は`** ('now that we promised!'); Leo accepts the reality with dramatic **`こうなった上は`** ('now that it's come to this!'); and Mika pivots straight into action with practical **`それなら、今日から井の頭公園を走ろう！`**.",
              "Before you lace up your running shoes with Leo, double-check that golden JLPT N2 contrast between **`〜上で`** (N3: 'after doing A first as preparation') and **`〜上は`** (N2: 'now that A is locked in, I'm committed to B!'). On multiple-choice grammar tests, spotting whether the ending is a neutral next step (`確認した上でサインする`) vs. a fierce resolve or necessity (`引き受けた上はやり抜くしかない`) tells you in one second whether **`上で`** or **`上は`** wins!",
              "Notice also how **`〜以上は`** and **`〜からには`** handle nouns cleanly when you want to anchor commitment to a role or identity: snap **`である`** right after the noun (`プロである以上は`, `リーダーであるからには` — 'as long as I am a pro / now that I am the leader!'). Combined with climactic **`〜上は`** and breezy conversational **`それなら`**, you now own every single N2 tool for turning a firm premise into bold, decisive follow-through. Join Leo, Sato-san, and Mika at lunch and around Inokashira Park as their Kichijōji half-marathon training officially begins with zero turning back, high spirits, steady teamwork, and cold iced coffee waiting at the finish line!",
            ],
          },
          {
            type: "scene",
            title: "No Turning Back Now!",
            location: "Office Lunch Table · Monday 12:30 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ポチッ！……よし、吉祥寺ハーフマラソンのエントリー完了！申し込んだからには、絶対に完走してみせるぞ！",
                markup:
                  "ポチッ！……よし、{吉祥寺|きちじょうじ}ハーフマラソンのエントリー{完了|かんりょう}！{申|もう}し{込|こ}んだからには、{絶対|ぜったい}に{完走|かんそう}してみせるぞ！",
                en: "Click! …Alright, Kichijōji Half-Marathon registration complete! Now that I've signed up, I'm definitely going to finish the whole race!",
              },
              {
                speaker: "Sato-san",
                jp: "おお、本当に申し込んだんだね！高橋部長の前で『二人で出ます』と宣言した以上は、もう途中でリタイアはできないね！",
                markup:
                  "おお、{本当|ほんとう}に{申|もう}し{込|こ}んだんだね！{高橋部長|たかはしぶちょう}の{前|まえ}で『{二人|ふたり}で{出|で}ます』と{宣言|せんげん}した{以上|いじょう}は、もう{途中|とちゅう}でリタイアはできないね！",
                en: "Whoa, you really signed up! Now that we declared 'we're both running!' in front of Manager Takahashi, we can't drop out midway anymore!",
              },
              {
                speaker: "Leo",
                jp: "はい！こうなった上は、本番までの二か月間、本気でトレーニングするしかないですね！",
                markup:
                  "はい！こうなった{上|うえ}は、{本番|ほんばん}までの{二か月間|にかげつかん}、{本気|ほんき}でトレーニングするしかないですね！",
                en: "Yes! Now that it's come to this, for the two months until race day, we have no choice but to train seriously!",
              },
            ],
            punchline: "Even Buchō Takahashi walked past and gave them an approving thumbs-up.",
          },
          {
            type: "scene",
            title: "First Lap Around Inokashira Park",
            location: "Inokashira Park Entrance · 6:30 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "えっ、本当にハーフマラソンに出るの？それなら、私も応援団兼ペースメーカーとして最初の五キロだけ一緒に走ってあげようか？",
                markup:
                  "えっ、{本当|ほんとう}にハーフマラソンに{出|で}るの？それなら、{私|わたし}も{応援団|おうえんだん}{兼|けん}ペースメーカーとして{最初|さいしょ}の{五|ご}キロだけ{一緒|いっしょ}に{走|はし}ってあげようか？",
                en: "Wait, you're really running a half-marathon?! In that case, shall I run the first five kilometers with you as your cheerleader and pacer?",
              },
              {
                speaker: "Leo",
                jp: "おお、心強い！ミカさんまで付き合ってくれるからには、サボるわけにはいかないね！",
                markup:
                  "おお、{心強|こころづよ}い！ミカさんまで{付|つ}き{合|あ}ってくれるからには、サボるわけにはいかないね！",
                en: "Ooh, how reassuring! Now that even you're joining us, Mika, I can't possibly slack off!",
              },
              {
                speaker: "Sato-san",
                jp: "よし、まずは無理せずゆっくり一周から始めよう！走り終わったら『琥珀』でアイスコーヒーだ！",
                markup:
                  "よし、まずは{無理|むり}せずゆっくり{一周|いっしゅう}から{始|はじ}めよう！{走|はし}り{終|お}わったら『{琥珀|こはく}』でアイスコーヒーだ！",
                en: "Alright, let's start slow with one easy lap without overdoing it! Once we finish running, iced coffee at Kohaku!",
              },
            ],
            punchline:
              "Knowing iced coffee waited at the finish line instantly shaved thirty seconds off Leo's first kilometer.",
          },
          {
            type: "pitfall",
            title: "Never End 〜以上は / 〜からには / 〜上は With a Plain Neutral Past Fact!",
            wrong: {
              jp: "昨日雨が降った以上は、家でテレビを見た。",
              markup: "{昨日|きのう}{雨|あめ}が{降|ふ}った{以上|いじょう}は、{家|いえ}でテレビを{見|み}た。",
              literal:
                "以上は / からには / 上は MUST conclude with resolve, obligation, advice, or necessity—never a plain past report!",
            },
            right: {
              jp: "試合に出る以上は、最後まで全力を尽くすべきだ。",
              markup:
                "{試合|しあい}に{出|で}る{以上|いじょう}は、{最後|さいご}まで{全力|ぜんりょく}を{尽|つ}くすべきだ。",
              en: "As long as you enter the match, you ought to give it your all until the very end.",
            },
            explanation:
              "For ordinary past cause-and-effect, use ので or から. Reserve 〜以上は, 〜からには, and 〜上は for firm commitment, duty, or advice!",
          },
          {
            type: "pitfall",
            title: "Don't Confuse 〜上で ('After Doing First') With 〜上は ('Now That It's Decided')!",
            wrong: {
              jp: "よく考えた上は、こちらにサインしてください。",
              markup: "よく{考|かんが}えた{上|うえ}は、こちらにサインしてください。",
              literal: "Carefully thinking first as a prerequisite step before signing uses 〜上で, not 〜上は!",
            },
            right: {
              jp: "よく考えた上で、こちらにサインしてください。",
              markup: "よく{考|かんが}えた{上|うえ}で、こちらにサインしてください。",
              en: "Please sign here after thinking it over carefully.",
            },
            explanation:
              "Prerequisite step before an action → Vた + 上で. Firm commitment from an irreversible premise → Vた + 上は!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜以上（は）",
        reading: "〜いじょう（は）",
        meaning: "now that ~ / as long as ~ (responsible premise)",
        note: "約束した以上は, プロである以上",
      },
      {
        word: "〜からには",
        reading: "〜からには",
        meaning: "now that ~ / since ~ (strong personal resolve!)",
        note: "申し込んだからには完走したい",
      },
      {
        word: "〜上は",
        reading: "〜うえは",
        meaning: "now that it's come to this ~ (formal/dramatic)",
        note: "こうなった上は, 任命された上は",
      },
      {
        word: "それなら",
        reading: "それなら",
        meaning: "if that's the case / in that case",
        note: "Smooth conversational pivot",
      },
      {
        word: "完走する",
        reading: "かんそうする",
        meaning: "to run a race all the way to the finish",
        note: "ハーフマラソンを完走する",
      },
      {
        word: "宣言する",
        reading: "せんげんする",
        meaning: "to declare / announce boldly",
        note: "みんなの前で宣言する",
      },
      {
        word: "任命する",
        reading: "にんめいする",
        meaning: "to appoint (to a role/position)",
        note: "リーダーに任命される",
      },
      {
        word: "心強い",
        reading: "こころづよい",
        meaning: "reassuring / heartening / encouraging",
        note: "い-adjective; warm praise for allies",
      },
      { word: "満車", reading: "まんしゃ", meaning: "parking lot completely full", note: "駐車場が満車だ" },
    ],
    miniChecks: [
      {
        id: "n2-l132-q1",
        prompt: "Choose the passionate commitment frame: 「日本に来た（　　）、本場の文化をたくさん体験したい！」",
        choices: ["からには", "上で", "どころか", "恐れがあり"],
        answerIndex: 0,
        explanation: "Vた + からには expresses strong personal determination built on an established fact!",
      },
      {
        id: "n2-l132-q2",
        prompt: "Which ending naturally completes 「部長に引き受けると約束した以上は、〜」?",
        choices: [
          "最後まで責任を持ってやり抜かなければならない。",
          "昨日おいしいランチを食べた。",
          "明日は晴れるかもしれない。",
          "駅まで十分かかった。",
        ],
        answerIndex: 0,
        explanation: "〜以上は always concludes with obligation, resolve, advice, or strong expectation!",
      },
      {
        id: "n2-l132-q3",
        prompt: "Distinguish 上で vs. 上は: 「こうなった（　　）、全員で協力して乗り越えるしかない。」",
        choices: ["上は", "上で", "上を", "上に"],
        answerIndex: 0,
        explanation:
          "Accepting an irreversible situation with firm resolve ('now that it's come to this') uses 〜上は!",
      },
      {
        id: "n2-l132-q4",
        prompt:
          "Complete the conversational pivot: 「『今週は水曜だけ空いてます』『（　　）、水曜日に会いましょう！』」",
        choices: ["それなら", "からには", "上は", "恐らく"],
        answerIndex: 0,
        explanation: "それなら ('In that case / If that's so') pivots naturally into a follow-up plan.",
      },
    ],
    takeaway:
      "Turn established facts into decisive follow-through at JLPT N2: commit responsibly with 〜以上は, declare passionate resolve with 〜からには, face irreversible moments boldly with 〜上は, and pivot smoothly in conversation with それなら.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 以上は, からには & 上は side by side",
        reason: "Notice how all three require resolve, obligation, or advice in the second clause.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 commitment & running vocabulary",
        reason: "Reinforce 完走, 宣言, 任命, and 心強い.",
      },
    ],
  },
};
