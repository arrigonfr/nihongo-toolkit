/**
 * JLPT N1 Lessons — Batch 5 (Lessons 173–176).
 *
 * Covers:
 * - Lesson 173: Whoever, Whatever & Any Kind Of (であれ・いかなる・いかに・はどうであれ)
 * - Lesson 174: Whether You Do or Don't (ようが・ようと・ようと〜まいと・いずれにしても)
 * - Lesson 175: Be That As It May & Even Supposing (とはいえ・といえども・とて・たところで・にしたところで)
 * - Lesson 176: Conceding One Point Only (こそあれ・こそすれ・こそ〜が・ないまでも・ところを)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "universal-concession-deare": {
    slug: "universal-concession-deare",
    hook: {
      setting:
        "Kichijōji Modern Art Museum Charter Plaque & Tokyo Office Policy Review · Saturday morning · Reading a grand bronze plaque declaring 'no matter what the reason' (`いかなる理由であれ`) and 'however difficult' (`いかに困難であろうと`)",
      text: "Standing in the sunlit atrium of a Tokyo museum, Leo paused in front of a polished bronze charter plaque. Every single line rang like a solemn constitutional vow: 'No matter what the reason may be (`いかなる理由であれ`),' 'whether professional or amateur (`プロであれアマチュアであれ`),' 'however difficult the challenge may be (`いかに困難であろうと`),' and 'whatever the outcome may be (`結果はどうであれ`).' Welcome to JLPT N1's **universal concession grammar**—the sweeping, authoritative structures that declare a principle holds true under every conceivable condition!",
    },
    sections: [
      {
        id: "deare-dearouto",
        heading: "1. Sweeping 'Whoever / Whatever / Whether A or B': 〜であれ, 〜であろうと, and 〜であれ〜であれ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `〜でも` means 'even / no matter who.' In charters, legal principles, speeches, and JLPT N1 reading passages, Japanese upgrades `〜でも` to **`Noun + であれ`** (`であれ`) and **`Noun / Adj + であろうと`** (`であろうと`)! Both mean **'whoever / whatever / even if it is X, [the rule still holds without exception]!'**",
              "Look at how commanding they sound with question words (`誰`, `何`, `どんな`, `いかなる`): **`誰であれ、ルールは守らなければならない`** (whoever you are, you must obey the rules!); **`どんな小さなミスであれ、見逃してはいけない`** (no matter how small a mistake it may be, we must not overlook it!); **`どれほど高価であろうと、安全には代えられない`** (however expensive it may be, nothing can replace safety!). Notice that **`であろうと`** also attaches smoothly to **`い`-adjectives** (`困難であろうと` / `高かろうと`) and **`な`-adjective stems** (`有名であろうと`), whereas **`であれ`** attaches primarily to **Nouns** (`理由であれ`, `相手であれ`).",
              "Now double it up to cover **both sides of a spectrum** in one sweeping stroke: **`Noun A であれ Noun B であれ`** (or **`A であろうと B であろうと`**) — meaning **'whether A or B, it makes no difference!'** `プロであれアマチュアであれ、誰でも応募できる` (whether pro or amateur, anyone can apply!); `晴れであれ雨であれ、イベントは予定通り開催します` (rain or shine, the event will be held as scheduled!). This paired structure is the formal, majestic big sibling of N2 `〜にしろ〜にしろ`—and you will spot it everywhere in official guidelines, contests, and university essays.",
              "Notice why Japanese institutions, museums, and corporate charters rely so heavily on **`であれ`** and **`であろうと`**: ordinary `でも` can sound casual or overly narrow, whereas **`であれ`** sweeps across every possible category—age, nationality, rank, weather, or budget—and declares with calm authority that the principle stands firm without a single exception. Once you recognize that sweeping cadence, long N1 policy paragraphs become remarkably easy to scan and understand!",
            ],
          },
          {
            type: "examples",
            title: "Principles That Hold Without Exception",
            items: [
              {
                jp: "いかなる理由であれ、無断で欠席することは認められていない。",
                markup:
                  "いかなる{理由|りゆう}であれ、{無断|むだん}で{欠席|けっせき}することは{認|みと}められていない。",
                en: "No matter what the reason may be, being absent without notice is not permitted.",
                literal: "Whatever reason be-it, without-permission being-absent thing is-not-recognized.",
              },
              {
                jp: "相手が誰であろうと、自分の意見を誠実に伝える姿勢が大切だ。",
                markup:
                  "{相手|あいて}が{誰|だれ}であろうと、{自分|じぶん}の{意見|いけん}を{誠実|せいじつ}に{伝|つた}える{姿勢|しせい}が{大切|たいせつ}だ。",
                en: "Whoever the other person may be, the attitude of conveying your opinion sincerely matters.",
                literal: "Partner who be-it-even, own opinion sincerely conveying stance important is.",
              },
              {
                jp: "プロであれアマチュアであれ、この写真コンテストには誰でも参加できる。",
                markup:
                  "プロであれアマチュアであれ、この{写真|しゃしん}コンテストには{誰|だれ}でも{参加|さんか}できる。",
                en: "Whether professional or amateur, anyone can enter this photography contest.",
                literal: "Pro be-it amateur be-it, this photo contest in anyone can-participate.",
              },
              {
                jp: "国内であろうと海外であろうと、必要とされればどこへでも駆けつけるつもりだ。",
                markup:
                  "{国内|こくない}であろうと{海外|かいがい}であろうと、{必要|ひつよう}とされればどこへでも{駆|か}けつけるつもりだ。",
                en: "Whether domestically or overseas, if I'm needed I intend to rush wherever it may be.",
                literal: "Domestic be-it overseas be-it, needed-if anywhere-to intend-to-rush.",
              },
            ],
          },
        ],
      },
      {
        id: "ikanaru-ikani-wadoudeare",
        heading: "2. Formal 'Any', 'However' & 'Whatever X May Be': いかなる, いかに, and 〜はどうであれ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now pair `であれ / であろうと` with their two favorite classical N1 partners: **`いかなる + Noun`** (`如何なる` — formal **`どんな`**) and **`いかに + Adj/Verb`** (`如何に` — formal **`どんなに / どれほど`**)!",
              "**`いかなる`** always stands directly before a **Noun** (`いかなる理由`, `いかなる場合`, `いかなる困難`) and means **'any / whatsoever / no matter what kind of'**: **`いかなる場合でも`** (under any circumstances whatsoever), **`いかなる困難も乗り越える`** (overcome any hardship whatsoever). **`いかに`** modifies an **Adjective or Verb** and has two clean formal meanings: (1) **'however / no matter how [X]'** when paired with `〜ても / 〜であろうと` (`いかに難しくても` — however difficult it may be), and (2) **'how deeply / how truly [X]'** in exclamatory or reflective clauses (`この経験がいかに貴重であったかを痛感した` — I keenly realized how precious this experience was!).",
              "Finally, meet the crisp, practical phrase **`Noun + はどうであれ`** (`はどうであれ` / **`はどうあれ`**), meaning **'whatever X may be / regardless of X!'** `結果はどうであれ、全力を出し切ったことに意味がある` (whatever the result may be, giving it your all is what matters!); `理由はどうであれ、約束を破ったのは事実だ` (whatever the reason may be, the fact remains that you broke your promise). Notice how clean and conversational **`はどうであれ`** feels compared to super-formal `いかなる理由であれ`—you can use it comfortably in team wrap-ups, pep talks, and essays alike!",
              "Put all five pieces together and you can decode any Japanese charter, company value statement, or JLPT N1 essay in seconds: **`いかなる`** sets the sweeping noun scope, **`いかに`** dials up the degree, **`であれ / であろうと`** locks in the unconditional concession, and **`はどうであれ`** brushes aside side variables to focus on what truly counts.",
              "You will also notice a super practical exam tip on JLPT N1: whenever you see **`いかなる`** or **`いかに`** near the start of a formal sentence, immediately look toward the end of the clause for a matching concession (`であれ`, `であろうと`, `ても`, `ようとも`) or an embedded reflection (`〜かを痛感した`). Training your eyes to link the opening adverb to its closing partner cuts reading time in half and keeps you locked onto the author's exact argument—even when a single newspaper sentence stretches across four lines of dense kanji! Over time, these formal concessions will feel just as natural as everyday `でも`, letting you read museum charters, company missions, and legal notices without ever breaking stride.",
            ],
          },
          {
            type: "examples",
            title: "Sweeping Charters, Reflections & Keeping Focus",
            items: [
              {
                jp: "いかなる困難に直面しようとも、諦めずに前へ進み続けることが大事だ。",
                markup:
                  "いかなる{困難|こんなん}に{直面|ちょくめん}しようとも、{諦|あきら}めずに{前|まえ}へ{進|すす}み{続|つづ}けることが{大事|だいじ}だ。",
                en: "No matter what hardship you may face, continuing to move forward without giving up is what matters.",
                literal: "Whatever hardship face-even, without-giving-up forward keep-advancing thing important is.",
              },
              {
                jp: "いかに優秀な人材であろうと、一人ですべてを背負い込むことはできない。",
                markup:
                  "いかに{優秀|ゆうしゅう}な{人材|じんざい}であろうと、{一人|ひとり}ですべてを{背負|せお}い{込|こ}むことはできない。",
                en: "However talented a person may be, no one can shoulder everything all alone.",
                literal: "However talented human-resource be-it-even, alone everything shoulder-carry cannot.",
              },
              {
                jp: "異国で暮らしてみて、母国語で話せることがいかに安心感を与えるかを知った。",
                markup:
                  "{異国|いこく}で{暮|く}らしてみて、{母国語|ぼこくご}で{話|はな}せることがいかに{安心感|あんしんかん}を{与|あた}えるかを{知|し}った。",
                en: "Living abroad taught me just how much reassurance being able to speak one's native language gives.",
                literal:
                  "Foreign-land in living-trying, native-tongue in can-speak thing how-much reassurance gives learned.",
              },
              {
                jp: "試合の結果はどうであれ、最後まで諦めずに走り抜いた選手たちに拍手を送りたい。",
                markup:
                  "{試合|しあい}の{結果|けっか}はどうであれ、{最後|さいご}まで{諦|あきら}めずに{走|はし}り{抜|ぬ}いた{選手|せんしゅ}たちに{拍手|はくしゅ}を{送|おく}りたい。",
                en: "Whatever the result of the match may be, I want to applaud the players who ran to the finish without giving up.",
                literal:
                  "Match's result however-be-it, end-until without-giving-up ran-through players to applause want-to-send.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Swap いかなる (Before Nouns) and いかに (Before Adjectives/Verbs)!",
            wrong: {
              jp: "いかなる難しくても、最後まで挑戦します。",
              markup: "いかなる{難|むずか}しくても、{最後|さいご}まで{挑戦|ちょうせん}します。",
              literal: "What-kind-of-(noun-modifier) difficult even-if, I will challenge to the end.",
            },
            right: {
              jp: "いかに難しくても（／いかなる難問であれ）、最後まで挑戦します。",
              markup:
                "いかに{難|むずか}しくても（／いかなる{難問|なんもん}であれ）、{最後|さいご}まで{挑戦|ちょうせん}します。",
              en: "However difficult it may be (or: no matter what tough problem it is), I will see the challenge through!",
            },
            explanation:
              "**`いかなる`** is a pre-noun modifier (`いかなる理由`, `いかなる難問`); **`いかに`** is an adverb modifying adjectives or verbs (`いかに難しくても`, `いかに大切か`).",
          },
        ],
      },
      {
        id: "museum-charter-scene",
        heading: "3. Story Scene: Reading the Museum Charter",
        blocks: [
          {
            type: "scene",
            title: "Bronze Letters in the Atrium",
            location: "Kichijōji Modern Art Museum · Saturday, 10:40 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、この美術館の理念プレート、すごく格調高いですね！「年齢であれ国籍であれ、すべての人に開かれた芸術の場を目指す」って書いてありますよ。",
                markup:
                  "ミカさん、この{美術館|びじゅつかん}の{理念|りねん}プレート、すごく{格調高|かくちょうたか}いですね！「{年齢|ねんれい}であれ{国籍|こくせき}であれ、すべての{人|ひと}に{開|ひら}かれた{芸術|げいじゅつ}の{場|ば}を{目指|めざ}す」って{書|か}いてありますよ。",
                en: "Mika, this museum's mission plaque is so dignified! It says, 'Whether by age or nationality, we aim to be a space of art open to everyone.'",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！下には「いかなる時代であれ、自由な表現を守り続ける」ってあるね。こういう宣言を読むと、ちょっと背筋が伸びるなあ。",
                markup:
                  "ほんとだ！{下|した}には「いかなる{時代|じだい}であれ、{自由|じゆう}な{表現|ひょうげん}を{守|まも}り{続|つづ}ける」ってあるね。こういう{宣言|せんげん}を{読|よ}むと、ちょっと{背筋|せすじ}が{伸|の}びるなあ。",
                en: "You're right! Underneath it says, 'No matter what era it may be, we will continue to protect free expression.' Reading declarations like this makes you sit up straight.",
              },
              {
                speaker: "Leo",
                jp: "ですね！僕も今日の写真コンテスト、結果はどうであれ、まずは応募したことに誇りを持とうと思います！",
                markup:
                  "ですね！{僕|ぼく}も{今日|きょう}の{写真|しゃしん}コンテスト、{結果|けっか}はどうであれ、まずは{応募|おうぼ}したことに{誇|ほこ}りを{持|も}とうと{思|おも}います！",
                en: "Totally! For today's photo contest too, whatever the result may be, I'm going to be proud that I entered!",
              },
            ],
            punchline:
              "Two weeks later, Leo's rainy-day shot of Mochi sitting by Kissaten Kohaku's glowing window actually won an honorable mention (`入選`).",
          },
        ],
      },
      {
        id: "company-values-scene",
        heading: "4. Story Scene: The Team Motto",
        blocks: [
          {
            type: "scene",
            title: "Kickoff for the New Quarter",
            location: "Tokyo Office · Monday Morning All-Hands",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "諸君、いかに技術が進化しようとも、私たちが向き合っているのは画面の向こうにいる生身の人間だ。",
                markup:
                  "{諸君|しょくん}、いかに{技術|ぎじゅつ}が{進化|しんか}しようとも、{私|わたし}たちが{向|む}き{合|あ}っているのは{画面|がめん}の{向|む}こうにいる{生身|なまみ}の{人間|にんげん}だ。",
                en: "Everyone, however much technology may evolve, who we are facing on the other side of the screen are real human beings.",
              },
              {
                speaker: "Sato-san",
                jp: "その通りですね。小さな改善であれ大型機能であれ、使い手の安心感を最優先に設計していきましょう。",
                markup:
                  "その{通|とお}りですね。{小|ちい}さな{改善|かいぜん}であれ{大型機能|おおがたきのう}であれ、{使|つか}い{手|て}の{安心感|あんしんかん}を{最優先|さいゆうせん}に{設計|せっけい}していきましょう。",
                en: "Spot on. Whether it's a small tweak or a major feature, let's design with the user's peace of mind as our top priority.",
              },
              {
                speaker: "Leo",
                jp: "はい！いかなる状況であれ、ユーザーの声を聞く姿勢だけは忘れないようにします！",
                markup:
                  "はい！いかなる{状況|じょうきょう}であれ、ユーザーの{声|こえ}を{聞|き}く{姿勢|しせい}だけは{忘|わす}れないようにします！",
                en: "Yes! No matter what the situation may be, I'll make sure never to forget listening to our users!",
              },
            ],
            punchline:
              "Buchō beamed so proudly at Leo's N1 phrasing that he forgot to mention the coffee machine in the break room was out of beans.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Universal Concession Blueprint",
            body: "• **N + であれ / であろうと**: Formal 'whoever / whatever / even if' (`いかなる理由であれ`).\n• **A であれ B であれ**: Formal 'whether A or B' (`プロであれアマチュアであれ`).\n• **いかなる + N**: Formal 'any / whatever kind of' (before nouns only!).\n• **いかに + Adj/V**: Formal 'however [much]' OR 'how deeply [X]'.\n• **N + はどうであれ**: 'Whatever X may be / regardless of X.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "いかなる",
        reading: "いかなる",
        meaning: "any; whatever kind of (formal)",
        note: "Pre-noun modifier (formal どんな)",
      },
      {
        word: "いかに",
        reading: "いかに",
        meaning: "how; however; how much (formal)",
        note: "Adverb (formal どんなに)",
      },
      {
        word: "無断",
        reading: "むだん",
        meaning: "without permission / without notice",
        note: "無断欠席 = unexcused absence",
      },
      {
        word: "直面する",
        reading: "ちょくめんする",
        meaning: "to face; to confront (a hardship)",
        note: "困難に直面する",
      },
      {
        word: "背負い込む",
        reading: "せおいこむ",
        meaning: "to shoulder / take on all by oneself",
        note: "責任を背負い込む",
      },
      {
        word: "理念",
        reading: "りねん",
        meaning: "guiding philosophy; core principle",
        note: "企業理念 = corporate mission",
      },
      {
        word: "格調高い",
        reading: "かくちょうたかい",
        meaning: "dignified; lofty; refined (style)",
        note: "Writing & speech praise",
      },
      { word: "生身", reading: "なまみ", meaning: "flesh and blood; real living person", note: "生身の人間" },
    ],
    miniChecks: [
      {
        id: "n1-173-check-1",
        prompt: "Which phrase correctly means 'no matter what the reason may be'?",
        choices: ["いかに理由であれ", "いかなる理由であれ", "いかなる理由はどうであれ", "いかに理由であろうと"],
        answerIndex: 1,
        explanation:
          "**`いかなる`** modifies nouns (`いかなる理由であれ`), whereas `いかに` modifies adjectives and verbs.",
      },
      {
        id: "n1-173-check-2",
        prompt: "Fill in the blank: 賛成（　）反対（　）、まずは全員の意見をしっかり聞こう。",
        choices: ["であれ / であれ", "いかに / いかに", "いかなる / いかなる", "はどうであれ / はどうであれ"],
        answerIndex: 0,
        explanation: "**`賛成であれ反対であれ`** means 'whether in favor or opposed, let's hear everyone out first.'",
      },
      {
        id: "n1-173-check-3",
        prompt: "What does 「この経験がいかに大切だったかを後になって知った」 mean?",
        choices: [
          "No matter how important this experience was, I forgot it.",
          "Later on, I came to realize just how important this experience was.",
          "Whatever the experience may be, it was later.",
          "Whether important or not, I knew it.",
        ],
        answerIndex: 1,
        explanation: "Inside an embedded question (`いかに〜か`), **`いかに`** means 'just how [important/precious]!'",
      },
      {
        id: "n1-173-check-4",
        prompt: "Choose the natural completion: 結果（　）、最後まで全力を尽くしたなら後悔はない。",
        choices: ["いかなる", "はどうであれ", "いかに", "であれであれ"],
        answerIndex: 1,
        explanation: "**`結果はどうであれ`** cleanly means 'whatever the result may be.'",
      },
    ],
    takeaway:
      "State timeless principles with N1 authority: **`であれ / であろうと`** for 'whoever / whatever,' **`A であれ B であれ`** for 'whether A or B,' **`いかなる`** before nouns, **`いかに`** before adjectives/verbs, and **`はどうであれ`** for 'regardless of X.'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare いかなる vs. いかに",
        reason: "Inspect real formal Japanese sentences to lock in the noun-vs.-adverb split.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 formal & charter nouns",
        reason: "Practice 理念, 無断, 直面する, and 格調高い to read official Japanese effortlessly.",
      },
    ],
  },

  "no-matter-youga-youto": {
    slug: "no-matter-youga-youto",
    hook: {
      setting:
        "Inokashira Park Outdoor Stage · Cloudy Saturday afternoon · Preparing for a neighborhood acoustic concert that will happen 'no matter what anyone says' (`誰が何と言おうと`) and 'rain or shine' (`降ろうが降るまいが`)",
      text: "The Kichijōji indie acoustic concert was scheduled for 4:00 PM, and gray clouds were gathering overhead. Yet Mika—who had spent two months organizing the sound tent—was completely unfazed: 'No matter what anyone says (`誰が何と言おうと`), whether it rains or not (`降ろうが降るまいが`), whether ten people show up or a hundred (`十人来ようが百人来ようが`), either way (`いずれにしても`) the show goes on!' Welcome to JLPT N1's **volitional-based unconditional concessions**—fierce, rhythmic, and super fun to say aloud!",
    },
    sections: [
      {
        id: "youga-youto",
        heading: "1. Unconditional Determination: 〜ようが and 〜ようと",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In JLPT N3, you learned `どんなに〜ても` ('no matter how much...'). At JLPT N1, Japanese swaps `〜ても` for the **volitional form + `が` / `と`** (`Verb volitional + が / と`, or `〜ようとも`)—creating a **much stronger, more defiant 'even if / no matter how / no matter what!'**",
              "Look at the unmistakable punch of **`〜ようが / 〜ようと`**: **`誰が何と言おうと、私は自分の道を信じる`** (no matter what anyone says, I believe in my own path!); **`どれほど時間がかかろうが、必ず完成させてみせる`** (no matter how much time it takes, I will definitely finish it!); **`どんなに批判されようと、正しいと思ったことは曲げない`** (no matter how much I'm criticized, I won't bend on what I believe is right!). Notice how **`〜ようが`** and **`〜ようと`** mean virtually the same thing—`〜ようと (も)` feels slightly more formal/written, while `〜ようが` feels slightly more vivid and spoken.",
              "You can also attach **`かろうが / かろうと`** to **`い`-adjectives** (`高かろうが` — however expensive it is) and **`であろうが / であろうと`** to **Nouns / `な`-adjectives** (`雨であろうが`). Because the volitional form itself carries energy, **`〜ようが / 〜ようと`** is the go-to pattern for speeches, stubborn heroes, and unshakable convictions!",
              "Compare the emotional temperature of **`〜ようが / 〜ようと`** against everyday `〜ても`: saying `雨が降っても行きます` is a polite, calm statement of fact, whereas saying **`雨が降ろうが行きます`** or **`誰が何と言おうと諦めない`** plants your feet firmly in the ground and announces that nothing on earth is going to change your mind. That is why Japanese dramas, sports speeches, and inspiring biographies lean on volitional concessions whenever a character makes a defining stand!",
              "Keep one extra detail in mind for JLPT N1 reading comprehension as well: **`〜ようと`** often appears with an added **`も`** (`〜ようとも`, as in `どれほど時間がかかろうとも`) to sound even more elevated, literary, and resolute. Whether it ends in `ようが`, `ようと`, or `ようとも`, the core message is identical: the outcome in the second clause stands completely unshaken!",
            ],
          },
          {
            type: "examples",
            title: "Unshakable Resolve in the Face of Anything",
            items: [
              {
                jp: "周囲の人に何と言われようと、自分の選んだ道を進み続けるつもりだ。",
                markup:
                  "{周囲|しゅうい}の{人|ひと}に{何|なん}と{言|い}われようと、{自分|じぶん}の{選|えら}んだ{道|みち}を{進|すす}み{続|つづ}けるつもりだ。",
                en: "No matter what the people around me say, I intend to keep walking the path I chose.",
                literal: "Surrounding people by whatever be-said-even, own chosen path intend-to-keep-advancing.",
              },
              {
                jp: "どれほど遠くへ引っ越そうが、僕たちの友情は変わらないよ。",
                markup:
                  "どれほど{遠|とお}くへ{引|ひ}っ{越|こ}そうが、{僕|ぼく}たちの{友情|ゆうじょう}は{変|か}わらないよ。",
                en: "No matter how far away you move, our friendship won't change!",
                literal: "However far to move-even, our friendship does-not-change.",
              },
              {
                jp: "たとえ何度失敗しようとも、諦めない限りチャンスは残っている。",
                markup:
                  "たとえ{何度|なんど}{失敗|しっぱい}しようとも、{諦|あきら}めない{限|かぎ}りチャンスは{残|のこ}っている。",
                en: "Even if you fail any number of times, as long as you don't give up, a chance remains.",
                literal: "Even-if how-many-times fail-even, do-not-give-up as-long-as chance remains.",
              },
              {
                jp: "仕事がどれほど忙しかろうが、週末のコーヒータイムだけは欠かさない。",
                markup:
                  "{仕事|しごと}がどれほど{忙|いそが}しかろうが、{週末|しゅうまつ}のコーヒータイムだけは{欠|か}かさない。",
                en: "However busy work may be, I never skip my weekend coffee time.",
                literal: "Work however busy-be-even, weekend coffee-time only do-not-skip.",
              },
            ],
          },
        ],
      },
      {
        id: "paired-extremes-izureni",
        heading: "2. 'Whether You Do or Don't' & 'Either Way': 〜ようが〜まいが, 〜ようが〜ようが, and いずれにしても",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now watch how pairing two volitional forms creates two of the catchiest rhythms in JLPT N1: **`V-volitional + が / と + Same Verb (negative classical まい) + が / と`** (`行こうが行くまいが` / `降ろうと降るまいと` — **'whether X happens or NOT!'**) and **`V1-volitional + が + V2-volitional + が`** (`勝とうが負けようが` — **'whether X or Y!'**).",
              "Wait—how do you form classical negative **`まい`**? Easy! For **Ichidan (`る`) verbs**, attach `まい` to either the dictionary form or stem (`食べまい` / `食べるまい`); for **Godan (`う`) verbs**, attach `まい` to the **dictionary form** (`行くまい`, `降るまい`, `買うまい`); and for **`する` / `来る`**, use **`するまい / すまい`** and **`来まい`** (`こまい`). Now listen to the crisp symmetry: **`雨が降ろうが降るまいが、予定通り出発する`** (whether it rains or not, we leave on schedule!); **`彼が来ようと来まいと、三時には会議を始める`** (whether he comes or not, we start the meeting at 3:00!); **`勝とうが負けようが、全力を尽くそう`** (win or lose, let's give it our all!).",
              "Finally, wrap up any multi-option discussion cleanly with **`いずれにしても`**, **`いずれにしろ`**, or formal **`いずれにせよ`** — all meaning **'in any case / either way / whichever it turns out to be!'** `電車で行くか車で行くか迷っているが、いずれにしても朝七時には出よう` (I'm torn between train or car, but either way let's leave at 7:00 AM!); `賛成意見も反対意見もあるが、いずれにせよ慎重な検討が必要だ` (there are opinions both for and against, yet in any case careful review is needed). Notice the register ladder: **`いずれにしても`** (neutral/polite), **`いずれにしろ`** (slightly more spoken), **`いずれにせよ`** (crisp formal writing).",
              "Together, **`〜ようが / 〜ようと`**, **`〜ようが〜まいが`**, and **`いずれにしても`** give you complete command over expressing ironclad decisions that refuse to be derailed by weather, critics, or second-guessing!",
              "Even in ordinary office chats and weekend planning with friends, **`いずれにしても`** and **`いずれにしろ`** are absolute lifesavers: whenever a group gets stuck debating two hypothetical scenarios for twenty minutes, you can step in warmly with `いずれにしても、まず試してみようよ！` ('Either way, let's try it first!') and move the whole conversation forward with effortless N1 poise, steady focus, and practical everyday clarity for everyone involved.",
              "Once you start listening for **`〜ようが / 〜ようと`** and **`〜ようが〜まいが`** in Japanese movies, sports interviews, and podcasts, you will hear how effortlessly they turn ordinary sentences into memorable declarations of grit and independence. Even better, pairing the volitional form with classical negative **`まい`** gives you a rock-solid grasp of one of the most iconic rhythmic symmetries in all of JLPT N1 grammar—so whether the weather holds or pours (`降ろうが降るまいが`), your Japanese comprehension stays completely unshaken! Add **`いずれにしても`** or formal **`いずれにせよ`** to wrap up your conclusion, and you can guide any heated debate, concert setup, or tough career decision cleanly to the finish line with total confidence, calm leadership, and authentic native rhythm every single time you speak!",
            ],
          },
          {
            type: "examples",
            title: "Rain or Shine, Win or Lose & Either Way",
            items: [
              {
                jp: "明日、雨が降ろうが降るまいが、屋根付きステージでコンサートは開催するよ。",
                markup:
                  "{明日|あした}、{雨|あめ}が{降|ふ}ろうが{降|ふ}るまいが、{屋根付|やねつ}きステージでコンサートは{開催|かいさい}するよ。",
                en: "Tomorrow, whether it rains or not, we're holding the concert on the covered stage!",
                literal: "Tomorrow, rain fall-or fall-not-or, roofed stage on concert will-hold.",
              },
              {
                jp: "周りの人がどう思おうが思うまいが、自分が納得できる作品を作りたい。",
                markup:
                  "{周|まわ}りの{人|ひと}がどう{思|おも}おうが{思|おも}うまいが、{自分|じぶん}が{納得|なっとく}できる{作品|さくひん}を{作|つく}りたい。",
                en: "Whether people around me think well of it or not, I want to create work that I myself can be proud of.",
                literal: "Surrounding people how think-or think-not-or, self can-be-satisfied work want-to-make.",
              },
              {
                jp: "試合に勝とうが負けようが、終わったあとはみんなで打ち上げをしよう！",
                markup:
                  "{試合|しあい}に{勝|か}とうが{負|ま}けようが、{終|お}わったあとはみんなで{打|う}ち{上|あ}げをしよう！",
                en: "Whether we win or lose the match, let's all have a celebration party afterward!",
                literal: "Match in win-or lose-or, finished after everyone-with wrap-up-party let's-do!",
              },
              {
                jp: "オンライン開催になるか対面になるか未定ですが、いずれにしても来週の金曜日に実施します。",
                markup:
                  "オンライン{開催|かいさい}になるか{対面|たいめん}になるか{未定|みてい}ですが、いずれにしても{来週|らいしゅう}の{金曜日|きんようび}に{実施|じっし}します。",
                en: "It's still undecided whether it'll be online or in-person, but either way we'll hold it next Friday.",
                literal:
                  "Online holding becomes-or in-person becomes-or undecided is but, in-any-case next week's Friday on will-carry-out.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Mix が and と Inside the Same Pair!",
            wrong: {
              jp: "雨が降ろうが降るまいと、出かけます。",
              markup: "{雨|あめ}が{降|ふ}ろうが{降|ふ}るまいと、{出|で}かけます。",
              literal: "Mixing が on the first half and と on the second half!",
            },
            right: {
              jp: "雨が降ろうが降るまいが（／降ろうと降るまいと）、出かけます。",
              markup: "{雨|あめ}が{降|ふ}ろうが{降|ふ}るまいが（／{降|ふ}ろうと{降|ふ}るまいと）、{出|で}かけます。",
              en: "Whether it rains or not, I'm heading out.",
            },
            explanation:
              "Keep the pair symmetrical! Always use **`が〜が`** (`降ろうが降るまいが`) OR **`と〜と`** (`降ろうと降るまいと`)—never mix them.",
          },
        ],
      },
      {
        id: "park-concert-scene",
        heading: "3. Story Scene: Rain or Shine in Inokashira Park",
        blocks: [
          {
            type: "scene",
            title: "Setting Up the Acoustic Stage",
            location: "Inokashira Park Outdoor Stage · Saturday, 3:20 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、空がだいぶ暗くなってきましたよ！雨が降ったらどうしますか？",
                markup:
                  "ミカさん、{空|そら}がだいぶ{暗|くら}くなってきましたよ！{雨|あめ}が{降|ふ}ったらどうしますか？",
                en: "Mika, the sky has gotten pretty dark! What do we do if it rains?",
              },
              {
                speaker: "Mika",
                jp: "大丈夫！ちゃんと防水テントを張ったから、雨が降ろうが降るまいが四時から演奏スタートだよ！",
                markup:
                  "{大丈夫|だいじょうぶ}！ちゃんと{防水|ぼうすい}テントを{張|は}ったから、{雨|あめ}が{降|ふ}ろうが{降|ふ}るまいが{四時|よじ}から{演奏|えんそう}スタートだよ！",
                en: "We're fine! We set up a waterproof tent, so whether it rains or not, the music starts at 4:00!",
              },
              {
                speaker: "Daiki",
                jp: "おお、頼もしいな！お客さんが十人来ようが百人来ようが、いずれにしても最高のライブにしてみせるぜ！",
                markup:
                  "おお、{頼|たの}もしいな！お{客|きゃく}さんが{十人|じゅうにん}{来|こ}ようが{百人|ひゃくにん}{来|こ}ようが、いずれにしても{最高|さいこう}のライブにしてみせるぜ！",
                en: "Whoa, how dependable! Whether ten people show up or a hundred, either way we'll make it an unforgettable live show!",
              },
            ],
            punchline:
              "Right at 4:00 PM, the clouds parted into a golden sunset—and over eighty neighbors clapped along to Daiki's acoustic set.",
          },
        ],
      },
      {
        id: "career-chat-scene",
        heading: "4. Story Scene: Choosing Your Own Path",
        blocks: [
          {
            type: "scene",
            title: "Late-Night Coffee Advice",
            location: "Kissaten Kohaku · Friday, 8:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、実は今度、社内の新しいAIプロジェクトに手を挙げようか迷ってるんです。経験が浅いのに無謀かなって……。",
                markup:
                  "{健司|けんじ}さん、{実|じつ}は{今度|こんど}、{社内|しゃない}の{新|あたら}しいAIプロジェクトに{手|て}を{挙|あ}げようか{迷|まよ}ってるんです。{経験|けいけん}が{浅|あさ}いのに{無謀|むぼう}かなって……。",
                en: "Kenji-san, I'm actually debating whether to volunteer for a new AI project at work. I wonder if it's reckless since I'm still inexperienced...",
              },
              {
                speaker: "Kenji-san",
                jp: "誰が何と言おうと、やりたいと思ったなら挑戦してみろよ！選ばれようが選ばれまいが、手を挙げた経験は絶対に無駄にならないぞ。",
                markup:
                  "{誰|だれ}が{何|なん}と{言|い}おうと、やりたいと{思|おも}ったなら{挑戦|ちょうせん}してみろよ！{選|えら}ばれようが{選|えら}ばれまいが、{手|て}を{挙|あ}げた{経験|けいけん}は{絶対|ぜったい}に{無駄|むだ}にならないぞ。",
                en: "No matter what anyone says, if you want to do it, go for it! Whether you get picked or not, the experience of raising your hand will never go to waste.",
              },
              {
                speaker: "Leo",
                jp: "……そうですね！いずれにせよ、やってみないと始まりませんよね。月曜日の朝一で部長に相談してみます！",
                markup:
                  "……そうですね！いずれにせよ、やってみないと{始|はじ}まりませんよね。{月曜日|げつようび}の{朝一|あさいち}で{部長|ぶちょう}に{相談|そうだん}してみます！",
                en: "...You're right! In any case, nothing starts unless I try. First thing Monday morning, I'll talk to Buchō!",
              },
            ],
            punchline:
              "Monday morning, Buchō immediately welcomed Leo onto the team—proving Kenji-san's coffee-counter pep talks have a 100% success rate.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Volitional Concession Cheat Sheet",
            body: "• **V-volitional + が / と (も)**: 'Even if / no matter how' (`誰が何と言おうと`).\n• **V-volitional + が + V-まい + が**: 'Whether X happens or NOT' (`降ろうが降るまいが`).\n• **V1-volitional + が + V2-volitional + が**: 'Whether X or Y' (`勝とうが負けようが`).\n• **いずれにしても / いずれにしろ / いずれにせよ**: 'In any case / either way.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "いずれにしても",
        reading: "いずれにしても",
        meaning: "in any case; either way",
        note: "Also いずれにしろ / いずれにせよ",
      },
      {
        word: "防水",
        reading: "ぼうすい",
        meaning: "waterproof; water-resistant",
        note: "防水テント = waterproof tent",
      },
      { word: "対面", reading: "たいめん", meaning: "in-person; face-to-face", note: "対面会議 vs. オンライン会議" },
      { word: "未定", reading: "みてい", meaning: "undecided; not yet determined", note: "日程は未定です" },
      { word: "無謀", reading: "むぼう", meaning: "reckless; rash; foolhardy", note: "な-adjective; 無謀な挑戦" },
      {
        word: "朝一",
        reading: "あさいち",
        meaning: "first thing in the morning",
        note: "Super-common Japanese office phrase",
      },
      { word: "周囲", reading: "しゅうい", meaning: "surroundings; people around one", note: "周囲の意見" },
      { word: "実施", reading: "じっし", meaning: "implementation; carrying out (an event)", note: "予定通り実施する" },
    ],
    miniChecks: [
      {
        id: "n1-174-check-1",
        prompt: "Which sentence uses 〜ようが〜まいが symmetrically and accurately?",
        choices: [
          "彼が賛成しようが賛成するまいと、計画は進める。",
          "彼が賛成しようが賛成するまいが、計画は進める。",
          "彼が賛成するが賛成しないが、計画は進める。",
          "彼が賛成しようと賛成しないが、計画は進める。",
        ],
        answerIndex: 1,
        explanation:
          "Keep the particles matched (`が〜が` or `と〜と`): **`賛成しようが賛成するまいが`** ('whether he agrees or not').",
      },
      {
        id: "n1-174-check-2",
        prompt: "Fill in the blank: 誰が何と（　）、私はこの研究を最後まで続ける。",
        choices: ["言おうと", "言ったと", "言うまいが", "いずれにしても"],
        answerIndex: 0,
        explanation:
          "**`誰が何と言おうと`** ('no matter what anyone says') pairs the volitional form `言おう` with `と`.",
      },
      {
        id: "n1-174-check-3",
        prompt: "Which trio all mean 'in any case / either way' across different registers?",
        choices: [
          "いずれにしても / いずれにしろ / いずれにせよ",
          "いかなる / いかに / であれ",
          "極まる / 極まりない / の至り",
          "までもない / には及ばない / には当たらない",
        ],
        answerIndex: 0,
        explanation:
          "**`いずれにしても`** (neutral), **`いずれにしろ`** (spoken), and **`いずれにせよ`** (formal) all mean 'in any case / either way.'",
      },
      {
        id: "n1-174-check-4",
        prompt: "What does 「勝とうが負けようが、悔いのない試合をしよう」 mean?",
        choices: [
          "We must win or else we'll regret it.",
          "Win or lose, let's play a match with no regrets!",
          "Because we lost, we have no regrets.",
          "If we win, we won't lose.",
        ],
        answerIndex: 1,
        explanation: "**`勝とうが負けようが`** pairs two opposite volitional verbs to mean 'whether we win or lose.'",
      },
    ],
    takeaway:
      "Declare unshakable resolve with volitional concessions: **`〜ようが / 〜ようと`** ('no matter how'), **`〜ようが〜まいが`** ('whether you do or don't'), **`〜ようが〜ようが`** ('whether A or B'), and **`いずれにしても / いずれにせよ`** ('either way').",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Drill volitional verb forms",
        reason: "Fast recall of volitional forms (`降ろう`, `言おう`, `来よう`) makes N1 concessions effortless.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect 〜ようが〜まいが clauses",
        reason: "Practice spotting classical negative まい inside real N1 reading passages.",
      },
    ],
  },

  "formal-concession-towaie": {
    slug: "formal-concession-towaie",
    hook: {
      setting:
        "Kissaten Kohaku · Early April morning · Reading a business magazine essay on remote work while shivering in a spring breeze ('although it's spring, mornings are still chilly' — `春とはいえ`)",
      text: "Great persuasive writing never ignores the other side—it **grants a fair point first**, then pivots cleanly to the real argument! Over morning coffee, Leo read an essay on hybrid work that used all five of JLPT N1's sleekest written concessions: 'Although spring has arrived, mornings stay chilly (`春とはいえ`),' 'even a seasoned veteran makes mistakes (`プロといえども`),' 'even a tiny slip can cost trust (`小さなミスとて`),' 'even if you rush now, it won't make it (`今さら急いだところで`),' and 'even from a manager's standpoint (`管理職にしたところで`).' Five nuanced N1 pivots that unlock Japanese essays and editorials!",
    },
    sections: [
      {
        id: "towaie-toiedomo-tote",
        heading: "1. Granting a Point Before Pivoting: 〜とはいえ, 〜といえども, and 〜とて",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with three refined written cousins of `〜けれども / 〜でも`: **`Plain Form / Noun + とはいえ`**, **`Plain Form / Noun + といえども`**, and **`Noun / Verb-て + とて`**!",
              "**`〜とはいえ`** (`とは言え` — literally 'although one says X') means **'although / be that as it may / admittedly X, yet in reality Y!'** It is everywhere in Japanese newspapers, weather forecasts, and essays: **`春とはいえ、朝晩はまだ肌寒い`** (although it's spring, mornings and evenings are still chilly); **`在宅勤務が増えたとはいえ、対面での雑談も大切だ`** (although remote work has increased, face-to-face small talk still matters). It sounds calm, balanced, and deeply natural.",
              "**`〜といえども`** (`と言えども`) is the **stately, classical big sibling** of `とはいえ`—meaning **'even though [someone holds a lofty status] / even X is no exception!'** You see it in maxims, biographies, and formal speeches: **`いくらプロといえども、時にはミスをすることがある`** (even a seasoned pro makes mistakes sometimes); **`親といえども、子どものプライバシーは尊重すべきだ`** (even parents should respect their child's privacy). Notice its dignified, almost proverb-like ring!",
              "**`〜とて`** (`とて`) is a compact literary equivalent of **`〜でも / 〜としても`** ('even X / even if X'): **`私とて、最初からうまくできたわけではない`** (even I wasn't able to do it well from the very beginning!); **`小さな店とて、サービスの質には一切妥協しない`** (even though it's a small shop, they never compromise on service quality). Spotting **`とて`** in a JLPT N1 novel or essay is like finding a hidden shortcut straight to the author's true point.",
            ],
          },
          {
            type: "examples",
            title: "Balanced Essays, Dignified Maxims & Literary Concessions",
            items: [
              {
                jp: "四月に入って春とはいえ、風が冷たくてまだコートが手放せない。",
                markup:
                  "{四月|しがつ}に{入|はい}って{春|はる}とはいえ、{風|かぜ}が{冷|つめ}たくてまだコートが{手放|てばな}せない。",
                en: "Although we're in April and it's spring, the wind is cold and I still can't put my coat away.",
                literal: "April entering spring although-say, wind cold-being still coat cannot-let-go.",
              },
              {
                jp: "AIがどれほど発達したとはいえ、最終的な判断は人間が責任を持つべきだ。",
                markup:
                  "AIがどれほど{発達|はったつ}したとはいえ、{最終的|さいしゅうてき}な{判断|はんだん}は{人間|にんげん}が{責任|せきにん}を{持|も}つべきだ。",
                en: "Although AI has advanced tremendously, humans should still take responsibility for the final judgment.",
                literal: "AI however-much developed although-say, final judgment human responsibility should-hold.",
              },
              {
                jp: "どれほど経験を積んだベテランといえども、油断すれば思わぬ失敗をする。",
                markup:
                  "どれほど{経験|けいけん}を{積|つ}んだベテランといえども、{油断|ゆだん}すれば{思|おも}わぬ{失敗|しっぱい}をする。",
                en: "Even a veteran with years of experience will make an unexpected mistake if they let their guard down.",
                literal:
                  "However-much experience piled veteran even-though-called, careless-if unexpected mistake makes.",
              },
              {
                jp: "彼とて、好きで厳しいことを言っているわけではないだろう。",
                markup: "{彼|かれ}とて、{好|す}きで{厳|きび}しいことを{言|い}っているわけではないだろう。",
                en: "Even he probably isn't saying harsh things because he enjoys it.",
                literal: "He even, out-of-liking strict things is-saying reason-is-not probably.",
              },
            ],
          },
        ],
      },
      {
        id: "tatokorode-nishitatokorode",
        heading: "2. 'Even If You Try, It's Futile!' & 'Even From X's Standpoint': 〜たところで and 〜にしたところで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two indispensable JLPT N1 concession patterns that carry a **realistic, sobering edge**: **`Verb た-form + ところで`** (`たところで`) and **`Noun + にしたところで / Plain + としたところで`** (`にしたところで / としたところで`)!",
              "**`Verb た-form + ところで`** means **'even if you do X, [it will be pointless / won't amount to much]!'** Look at its strict N1 rule: the second half is ALWAYS **negative, futile, or underwhelming** (`無駄だ`, `間に合わない`, `仕方がない`, `変わらない`, `せいぜい〜くらいだ`)! `今さら急いだところで、終電には間に合わないよ` (even if you rush now, you won't make the last train!); `一人で悩んだところで、いい解決策は浮かばない` (even if you worry alone, no good solution will come to mind). Never use `たところで` for a happy success (`毎日勉強したところで合格した` ✕—use `おかげで` or `結果`!).",
              "**`Noun + にしたところで`** (`にしたところで`) means **'even for X / even from X's perspective (they're in the same boat!)'**—the formal N1 cousin of N2 `にしても`: `管理職にしたところで、毎日プレッシャーと戦っているのだ` (even for managers, they're fighting pressure every single day!); `親にしたところで、子どもの将来が心配だからこそ口を出すのだろう` (even from a parent's standpoint, they probably speak up precisely because they worry about their child's future). And **`Plain + としたところで`** means **'even supposing X is true, [still...]'** (`仮に計画が通ったとしたところで、予算が足りない` — even supposing the plan passes, we don't have enough budget!).",
              "Notice how cleanly these five N1 concessions work across every Japanese essay: **`とはいえ`** grants a fair fact, **`といえども`** and **`とて`** remind us no one is an exception, **`たところで`** points out futility, and **`にしたところで`** widens empathy to someone else's perspective!",
              "Here is why mastering these five concessions pays off immediately when reading real Japanese newspapers, business magazines, and JLPT N1 passages: Japanese authors love to acknowledge a common-sense truth in the first half of a sentence before revealing the deeper, more surprising reality in the second half. The moment you spot **`とはいえ`**, **`といえども`**, or **`たところで`**, you know the real thesis statement is waiting right after the comma—giving you an instant roadmap to the author's true conclusion! Practice spotting those pivots in morning articles, opinion columns, and essays, and you will read nuanced Japanese commentary at full native speed with ease.",
            ],
          },
          {
            type: "examples",
            title: "Sobering Futility & Widening Perspective",
            items: [
              {
                jp: "今から慌てて駅まで走ったところで、もう最終バスには間に合わないよ。",
                markup:
                  "{今|いま}から{慌|あわ}てて{駅|えき}まで{走|はし}ったところで、もう{最終|さいしゅう}バスには{間|ま}に{合|あ}わないよ。",
                en: "Even if you sprint to the station in a panic right now, you won't make the last bus anymore.",
                literal: "Now-from flusteredly station to ran-even-if, already final bus to won't-make-it.",
              },
              {
                jp: "テスト前日に一夜漬けしたところで、せいぜい数点しか上がらないだろう。",
                markup:
                  "テスト{前日|ぜんじつ}に{一夜漬|いちやづ}けしたところで、せいぜい{数点|すうてん}しか{上|あ}がらないだろう。",
                en: "Even if you cram all night the day before the test, your score will go up by a few points at most.",
                literal: "Test eve on crammed-even-if, at-most few-points only won't-rise probably.",
              },
              {
                jp: "いつも厳しく見える部長にしたところで、裏ではチームを守るために奔走している。",
                markup:
                  "いつも{厳|きび}しく{見|み}える{部長|ぶちょう}にしたところで、{裏|うら}ではチームを{守|まも}るために{奔走|ほんそう}している。",
                en: "Even Buchō, who always looks strict, is working tirelessly behind the scenes to protect the team.",
                literal:
                  "Always strict looks department-chief even-taking-as, behind-scenes team protect-for is-running-around.",
              },
              {
                jp: "仮に新しいツールを導入したとしたところで、使いこなせなければ意味がない。",
                markup:
                  "{仮|かり}に{新|あたら}しいツールを{導入|どうにゅう}したとしたところで、{使|つか}いこなせなければ{意味|いみ}がない。",
                en: "Even supposing we adopt a new tool, if we can't master using it, there's no point.",
                literal: "Supposing new tool adopted-even-if, cannot-master-if meaning not-exists.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Keep 〜たところで Paired with a Futile or Negative Result!",
            wrong: {
              jp: "毎日漢字を練習したところで、N1に無事合格できた！",
              markup:
                "{毎日|まいにち}{漢字|かんじ}を{練習|れんしゅう}したところで、N1に{無事|ぶじ}{合格|ごうかく}できた！",
              literal: "Even though practicing kanji every day was futile, I passed N1!",
            },
            right: {
              jp: "毎日漢字を練習したおかげで、N1に無事合格できた！（／一日だけ練習したところで、すぐには覚えられない。）",
              markup:
                "{毎日|まいにち}{漢字|かんじ}を{練習|れんしゅう}したおかげで、N1に{無事|ぶじ}{合格|ごうかく}できた！（／{一日|いちにち}だけ{練習|れんしゅう}したところで、すぐには{覚|おぼ}えられない。）",
              en: "Thanks to practicing kanji every day, I passed N1! (Or: Even if you practice for just one day, you can't memorize them right away.)",
            },
            explanation:
              "**`〜たところで`** ALWAYS introduces a **futile, negative, or underwhelming outcome** (`無駄だ`, `間に合わない`, `覚えられない`, `せいぜい〜だけ`).",
          },
        ],
      },
      {
        id: "hybrid-work-scene",
        heading: "3. Story Scene: Debating Remote Work Over Coffee",
        blocks: [
          {
            type: "scene",
            title: "April Morning at Kissaten Kohaku",
            location: "Kissaten Kohaku · Wednesday, 8:15 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ふう、四月で春とはいえ、今朝は風が冷たいですね！温かいブレンドがしみ渡ります。",
                markup:
                  "ふう、{四月|しがつ}で{春|はる}とはいえ、{今朝|けさ}は{風|かぜ}が{冷|つめ}たいですね！{温|あたた}かいブレンドがしみ{渡|わた}ります。",
                en: "Phew, even though it's April and spring, the wind is chilly this morning! This hot blend hits the spot.",
              },
              {
                speaker: "Mika",
                jp: "ほんとだね。あ、レオが読んでるその記事、在宅勤務の特集？「家で働けて便利とはいえ、孤独を感じる人も増えている」ってわかるなあ。",
                markup:
                  "ほんとだね。あ、レオが{読|よ}んでるその{記事|きじ}、{在宅勤務|ざいたくきんむ}の{特集|とくしゅう}？「{家|いえ}で{働|はたら}けて{便利|べんり}とはいえ、{孤独|こどく}を{感|かん}じる{人|ひと}も{増|ふ}えている」ってわかるなあ。",
                en: "Seriously. Oh, is that article you're reading a feature on remote work? 'Although working from home is convenient, more people feel isolated'—I totally get that.",
              },
              {
                speaker: "Leo",
                jp: "ですよね。会社にしたところで、チームの一体感をどう保つかは大きな課題みたいです。いくら優秀なチームといえども、雑談ゼロでは息が詰まりますもんね。",
                markup:
                  "ですよね。{会社|かいしゃ}にしたところで、チームの{一体感|いったいかん}をどう{保|たも}つかは{大|おお}きな{課題|かだい}みたいです。いくら{優秀|ゆうしゅう}なチームといえども、{雑談|ざつだん}ゼロでは{息|いき}が{詰|つ}まりますもんね。",
                en: "Right? Even from the company's standpoint, how to maintain team cohesion seems like a huge challenge. Even the most talented team feels suffocated with zero casual chat!",
              },
            ],
            punchline:
              "Kenji-san smiled and pointed out that Kissaten Kohaku's counter had quietly become the unofficial co-working lounge for half the remote workers in Kichijōji.",
          },
        ],
      },
      {
        id: "missed-bus-scene",
        heading: "4. Story Scene: No Use Sprinting Now",
        blocks: [
          {
            type: "scene",
            title: "Taking a Breath After a Long Day",
            location: "Kichijōji Bus Stop · Friday, 10:50 PM",
            lines: [
              {
                speaker: "Daiki",
                jp: "あーっ、今目の前で最終バスが行っちゃった！おいレオ、次の信号まで走れば追いつくかも！",
                markup:
                  "あーっ、{今|いま}{目|め}の{前|まえ}で{最終|さいしゅう}バスが{行|い}っちゃった！おいレオ、{次|つぎ}の{信号|しんごう}まで{走|はし}れば{追|お}いつくかも！",
                en: "Aaaah, the last bus just pulled away right in front of us! Hey Leo, if we sprint to the next traffic light we might catch it!",
              },
              {
                speaker: "Leo",
                jp: "待って待って、今から走ったところで、あんなスピードのバスには追いつけないよ！私とて走るのは嫌いじゃないけど、今は素直に歩いて帰ろうよ。",
                markup:
                  "{待|ま}って{待|ま}って、{今|いま}から{走|はし}ったところで、あんなスピードのバスには{追|お}いつけないよ！{私|わたし}とて{走|はし}るのは{嫌|きら}いじゃないけど、{今|いま}は{素直|すなお}に{歩|ある}いて{帰|かえ}ろうよ。",
                en: "Wait, wait—even if we sprint now, we'll never catch a bus moving that fast! Even I don't mind running, but right now let's just walk home calmly.",
              },
              {
                speaker: "Daiki",
                jp: "うう、確かにそうだな……。仮に追いついたとしたところで、バス停以外じゃ乗せてくれないもんな。よし、夜風にあたりながら歩いて帰るか！",
                markup:
                  "うう、{確|たし}かにそうだな……。{仮|かり}に{追|お}いついたとしたところで、バス{停|てい}{以外|いがい}じゃ{乗|の}せてくれないもんな。よし、{夜風|よかぜ}にあたりながら{歩|ある}いて{帰|かえ}るか！",
                en: "Ugh, fair point... Even supposing we caught up, they wouldn't let us board outside a bus stop anyway. All right, let's walk home in the night breeze!",
              },
            ],
            punchline:
              "Twenty minutes of crisp Tokyo night air—plus one steaming convenience-store nikuman—turned a missed bus into the best part of their Friday.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Written Concession Tools",
            body: "• **Plain / N + とはいえ**: Balanced 'although / be that as it may' (`春とはいえ`).\n• **Plain / N + といえども**: Stately, proverb-like 'even though / even X' (`プロといえども`).\n• **N / V-て + とて**: Compact literary 'even / even if' (`私とて`).\n• **V-た + ところで**: 'Even if you do X, it's futile/pointless' (+ negative/limited result).\n• **N + にしたところで / Plain + としたところで**: 'Even for X / even supposing X.'",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "手放す", reading: "てばなす", meaning: "to let go of; part with; put away", note: "コートが手放せない" },
      {
        word: "一夜漬け",
        reading: "いちやづけ",
        meaning: "cramming overnight (for a test)",
        note: "Also overnight pickles!",
      },
      {
        word: "奔走する",
        reading: "ほんそうする",
        meaning: "to run around busily / work tirelessly",
        note: "裏で奔走する = work hard behind the scenes",
      },
      { word: "一体感", reading: "いったいかん", meaning: "sense of unity / team cohesion", note: "チームの一体感" },
      {
        word: "息が詰まる",
        reading: "いきがつまる",
        meaning: "to feel suffocated / stifled",
        note: "Vivid workplace & social idiom",
      },
      {
        word: "在宅勤務",
        reading: "ざいたくきんむ",
        meaning: "working from home / remote work",
        note: "Modern Tokyo office staple",
      },
      {
        word: "肌寒い",
        reading: "はだざむい",
        meaning: "chilly; nippy (air/morning)",
        note: "Classic partner for 春とはいえ",
      },
      {
        word: "使いこなす",
        reading: "つかいこなす",
        meaning: "to master using (a tool/language)",
        note: "日本語を使いこなす",
      },
    ],
    miniChecks: [
      {
        id: "n1-175-check-1",
        prompt: "Which sentence uses 〜たところで accurately?",
        choices: [
          "今から急いだところで、会議の開始には間に合わないだろう。",
          "毎日コツコツ努力したところで、見事に優勝を果たした。",
          "春になったところで、桜がとてもきれいに咲いた。",
          "駅に着いたところで、友達にばったり会った。",
        ],
        answerIndex: 0,
        explanation: "**`〜たところで`** expresses futility ('even if you rush now, you still won't make it in time').",
      },
      {
        id: "n1-175-check-2",
        prompt: "Fill in the blank: 五月に入って初夏（　）、山の朝はまだ息が白くなるほど寒い。",
        choices: ["たところで", "とはいえ", "にしたところで", "にも増して"],
        answerIndex: 1,
        explanation:
          "**`初夏とはいえ`** ('although it's early summer') smoothly grants the calendar fact before pivoting to the chilly mountain morning.",
      },
      {
        id: "n1-175-check-3",
        prompt: "What nuance does 「いくら一流の選手といえども、毎回完璧な試合はできない」 carry?",
        choices: [
          "Top athletes never play well.",
          "Even a top-class athlete is no exception—they cannot play a flawless game every single time.",
          "Top athletes should retire immediately.",
          "Because they are top athletes, they always win.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜といえども`** is the stately formal 'even though / even [someone of high standing] is no exception.'",
      },
      {
        id: "n1-175-check-4",
        prompt: "Choose the natural completion: 厳しいことを言う先生（　）、生徒の成長を願っているからこそなのだ。",
        choices: ["にしたところで", "たところで", "極まりない", "ばかりに"],
        answerIndex: 0,
        explanation: "**`先生にしたところで`** means 'even from the teacher's standpoint / even for the teacher.'",
      },
    ],
    takeaway:
      "Grant a point with N1 elegance before pivoting: **`とはいえ`** for balanced essays, **`といえども`** and **`とて`** for stately 'even X,' **`たところで`** for sobering futility, and **`にしたところで / としたところで`** for widening perspective.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare とはいえ vs. といえども vs. たところで",
        reason: "See how each N1 concession steers the reader's expectations toward the second clause.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice N1 essay & workplace words",
        reason: "Review 奔走する, 一体感, 在宅勤務, and 使いこなす for real Japanese reading.",
      },
    ],
  },

  "partial-concession-kosoare": {
    slug: "partial-concession-kosoare",
    hook: {
      setting:
        "Tokyo Client Meeting & Hidden Neighborhood Bistro · Friday evening · Thanking a busy client (`お忙しいところを`) and praising a cozy little restaurant ('though not luxurious, it's unforgettable' — `豪華ではないまでも`)",
      text: "The sharpest Japanese speakers rarely deal in all-or-nothing absolutes. Instead, they **concede one small point** while spotlighting what truly matters! When Leo thanked a busy client for making time (`お忙しいところをお時間をいただき`), and later described a tiny neighborhood bistro to Mika—'it may lack flashy decor (`派手さこそないが`), and while it isn't quite Michelin-level luxury (`豪華ではないまでも`), the warmth is unforgettable!'—he was using JLPT N1's four most refined **partial-concession** tools: **`こそあれ / こそすれ / こそ〜が`**, **`ないまでも`**, and **`ところを`**. Let's master all of them!",
    },
    sections: [
      {
        id: "kosoare-kososure",
        heading: "1. Conceding One Point Only: 〜こそあれ, 〜こそすれ, and 〜こそ〜が",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese, the particle **`こそ`** puts a bright spotlight on one specific word. When you pair **`こそ`** with classical `あれ` (`ある`), `すれ` (`する`), or a contrasting `が / けれど`, you create a **surgical partial concession**: **'Admittedly X is true (to some extent), YET [the real point is Y]!'**",
              "Look at the three sleek forms side by side: (1) **`Noun + こそあれ`** (`こそあれ` — literally 'X may indeed exist, yet...'): **`多少の差こそあれ、基本的な考え方は同じだ`** (there may be slight differences, yet the core idea is the same); **`大きさの違いこそあれ、どれも心を込めて作られている`** (they may differ in size, yet every single one is made with heart). (2) **`V-stem / Action Noun + こそすれ + [Negative]`** (`こそすれ` — 'one might even do X, yet NEVER Y!'): **`感謝こそすれ、恨むことなどまったくない`** (I may feel gratitude, yet I would NEVER hold a grudge!); **`増えこそすれ、減ることはない`** (it may increase, yet it will NEVER decrease!).",
              "(3) **`Noun / Verb + こそ + [Predicate] + が / けれど`** (`〜こそ〜が`): **`派手さこそないが、落ち着いた居心地の良さがある`** (it may lack flashiness, yet it has a calm, cozy charm); **`口にこそ出さないが、心の中では深く感謝している`** (though he doesn't say it out loud, deep down he is profoundly grateful). Notice how gracefully **`こそ`** concedes one tiny limitation so the praise that follows feels twice as honest and persuasive!",
              "Think of **`こそ`** in these three structures as a fair-minded spotlight: instead of pretending something is 100% flawless, you openly admit one small quirk or difference first (`派手さこそないが`, `違いこそあれ`), which immediately makes your listener trust the genuine praise or deeper truth you deliver right afterward—making your Japanese sound mature, balanced, warm, and deeply persuasive every time!",
            ],
          },
          {
            type: "examples",
            title: "Surgical Concessions & Honest Praise",
            items: [
              {
                jp: "表現の違いこそあれ、二人が本当に伝えたいメッセージはまったく同じだ。",
                markup:
                  "{表現|ひょうげん}の{違|ちが}いこそあれ、{二人|ふたり}が{本当|ほんとう}に{伝|つた}えたいメッセージはまったく{同|おな}じだ。",
                en: "There may be differences in phrasing, yet the message the two truly want to convey is completely identical.",
                literal:
                  "Expression's difference indeed-exists-yet, two-people truly want-to-convey message completely same is.",
              },
              {
                jp: "厳しい指導をしてくれた先輩には、感謝こそすれ、不満を持つことなど一度もない。",
                markup:
                  "{厳|きび}しい{指導|しどう}をしてくれた{先輩|せんぱい}には、{感謝|かんしゃ}こそすれ、{不満|ふまん}を{持|も}つことなど{一度|いちど}もない。",
                en: "Toward the senior who mentored me strictly, I feel only gratitude—I have never once held any resentment.",
                literal:
                  "Strict guidance gave senior toward, gratitude indeed-do-yet, dissatisfaction holding once-even not-exists.",
              },
              {
                jp: "この定食屋は派手さこそないが、毎日通いたくなる優しい味がある。",
                markup:
                  "この{定食屋|ていしょくや}は{派手|はで}さこそないが、{毎日|まいにち}{通|かよ}いたくなる{優|やさ}しい{味|あじ}がある。",
                en: "This neighborhood diner may lack flashiness, yet it has a gentle home-cooked flavor that makes you want to come every day.",
                literal:
                  "This teishoku-shop flashiness indeed-not-exists but, every-day want-to-visit gentle taste exists.",
              },
              {
                jp: "彼女は口にこそ出さないが、今回のプロジェクトに誰よりも強い情熱を持っている。",
                markup:
                  "{彼女|かのじょ}は{口|くち}にこそ{出|だ}さないが、{今回|こんかい}のプロジェクトに{誰|だれ}よりも{強|つよ}い{情熱|じょうねつ}を{持|も}っている。",
                en: "Though she doesn't voice it out loud, she holds a stronger passion for this project than anyone else.",
                literal:
                  "She mouth-into indeed-does-not-put but, this project for anyone-more-than strong passion holds.",
              },
            ],
          },
        ],
      },
      {
        id: "naimademo-tokoroo",
        heading: "2. 'Even If Not Quite X' & Polite 'Even Though You Are Busy': 〜ないまでも and 〜ところを",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two ultra-useful JLPT N1 expressions that shine in both everyday Tokyo politeness and crisp reviews: **`Plain negative + までも`** (`ないまでも`) and **`Modifier / Verb + ところを`** (`ところを`)!",
              "**`〜ないまでも`** means **'even if not quite reaching the extreme of X, at least Y!'** It lowers the bar realistically without giving up on quality: **`プロ並みとは言わないまでも、人前で弾けるくらいには上達したい`** (even if not quite pro level, I want to improve enough to play in front of people!); **`毎日一時間は無理だとしても、毎日とまではいかないまでも、週に三回は運動したい`** / **`豪華ではないまでも、清潔で居心地のいいホテルだった`** (even if not luxurious, it was a clean, comfortable hotel). Notice how warm, fair, and grounded **`ないまでも`** sounds—it avoids exaggeration while still giving genuine credit!",
              "Finally, **`〜ところを`** (`ところを`) has **two classic N1 uses** you will hear constantly in Japan: (1) **Polite, apologetic 'even though you are in the middle of [being busy / resting]...'**—the absolute crown jewel of Japanese business greetings: **`お忙しいところをお越しいただき、ありがとうございます`** (thank you for coming despite being so busy!), **`お休みのところを申し訳ありません`** (I'm so sorry to bother you on your day off!). (2) **Concessive 'caught right in the act / rescued right when...'**: `もう少しで電車に乗り遅れるところを、駅員さんが助けてくれた` (right when I was about to miss the train, the station attendant helped me); `こっそりお菓子を食べているところを母に見つかった` (caught by my mom right in the middle of sneaking a snack!).",
              "Notice how mastering **`こそあれ / こそすれ`**, **`ないまでも`**, and **`ところを`** rounds out your entire JLPT N1 concession toolkit—from grand constitutional charters (`いかなる理由であれ`) all the way down to warm, human gratitude (`お忙しいところをありがとうございます`).",
              "Whether you are welcoming an important client into a Tokyo conference room, praising a hidden neighborhood bistro without exaggerating, or reading nuanced Japanese literary criticism, these partial-concession structures let you balance honesty, humility, and warmth in every single sentence! Practicing **`お忙しいところを`** and **`完璧とはいかないまでも`** aloud a few times will also make your real-world Japanese business greetings and polite feedback sound effortlessly natural from day one—helping you build genuine lasting trust in any Japanese conversation, meeting, or workplace while reading N1 essays with total ease and confidence.",
            ],
          },
          {
            type: "examples",
            title: "Realistic Praise & Polite Japanese Gratitude",
            items: [
              {
                jp: "高級レストランほど豪華ではないまでも、丁寧な手料理が楽しめる素敵な店だった。",
                markup:
                  "{高級|こうきゅう}レストランほど{豪華|ごうか}ではないまでも、{丁寧|ていねい}な{手料理|てりょうり}が{楽|たの}しめる{素敵|すてき}な{店|みせ}だった。",
                en: "Even if not as lavish as a fine-dining restaurant, it was a lovely spot where you can enjoy careful home-style cooking.",
                literal:
                  "High-class restaurant extent lavish not-even-reaching, careful home-cooking can-enjoy lovely shop was.",
              },
              {
                jp: "ネイティブのように完璧とはいかないまでも、仕事で困らないレベルの日本語を目指している。",
                markup:
                  "ネイティブのように{完璧|かんぺき}とはいかないまでも、{仕事|しごと}で{困|こま}らないレベルの{日本語|にほんご}を{目指|めざ}している。",
                en: "Even if not quite native-level perfection, I'm aiming for Japanese strong enough to handle work smoothly.",
                literal:
                  "Native like perfection-as does-not-go-even-if, work at not-troubled level's Japanese am-aiming-for.",
              },
              {
                jp: "本日は大変お忙しいところをお集まりいただき、誠にありがとうございます。",
                markup:
                  "{本日|ほんじつ}は{大変|たいへん}お{忙|いそが}しいところをお{集|あつ}まりいただき、{誠|まこと}にありがとうございます。",
                en: "Thank you very sincerely for gathering today despite your very busy schedules.",
                literal: "Today very busy moment-despite humbly-gathering-receiving, truly thank-you.",
              },
              {
                jp: "お休みのところを突然お電話してしまい、大変申し訳ございません。",
                markup:
                  "お{休|やす}みのところを{突然|とつぜん}お{電話|でんわ}してしまい、{大変|たいへん}{申|もう}し{訳|わけ}ございません。",
                en: "I am terribly sorry for calling you out of the blue on your day off.",
                literal: "Honored-rest moment-despite suddenly phone-calling-regrettably, very inexcusable.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Remember: 〜こそすれ Always Contrasts with a Negative!",
            wrong: {
              jp: "先輩には感謝こそすれ、たくさんお礼を言った。",
              markup: "{先輩|せんぱい}には{感謝|かんしゃ}こそすれ、たくさんお{礼|れい}を{言|い}った。",
              literal: "I may thank my senior, YET I also thanked them a lot (no contrast!).",
            },
            right: {
              jp: "先輩には感謝こそすれ、文句を言うことなど一度もない。",
              markup:
                "{先輩|せんぱい}には{感謝|かんしゃ}こそすれ、{文句|もんく}を{言|い}うことなど{一度|いちど}もない。",
              en: "I feel only gratitude toward my senior—I would never complain even once.",
            },
            explanation:
              "**`A こそすれ、B ない`** sets up a sharp contrast: 'I might even do A, yet I would NEVER do the opposite B!'",
          },
        ],
      },
      {
        id: "client-greeting-scene",
        heading: "3. Story Scene: Welcoming a Busy Client",
        blocks: [
          {
            type: "scene",
            title: "Poised Japanese Business Hospitality",
            location: "Tokyo Office Meeting Room · Friday, 2:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "林様、本日は大変お忙しいところをわざわざ弊社までお越しいただき、誠にありがとうございます。",
                markup:
                  "{林様|はやしさま}、{本日|ほんじつ}は{大変|たいへん}お{忙|いそが}しいところをわざわざ{弊社|へいしゃ}までお{越|こ}しいただき、{誠|まこと}にありがとうございます。",
                en: "Ms. Hayashi, thank you very sincerely for taking the time to visit our office today despite your very busy schedule.",
              },
              {
                speaker: "Ms. Hayashi",
                jp: "いえ、こちらこそお招きいただきありがとうございます。御社の新サービス、派手さこそないものの、現場の使いやすさが徹底されていて素晴らしいですね。",
                markup:
                  "いえ、こちらこそお{招|まね}きいただきありがとうございます。{御社|おんしゃ}の{新|しん}サービス、{派手|はで}さこそないものの、{現場|げんば}の{使|つか}いやすさが{徹底|てってい}されていて{素晴|すば}らしいですね。",
                en: "Not at all, thank you for inviting me. Your company's new service may lack flashiness, yet the practical usability on the ground is thorough and wonderful!",
              },
              {
                speaker: "Sato-san",
                jp: "ありがとうございます！完璧とはいかないまでも、お客様の毎日の負担を少しでも減らせるよう磨き続けます。",
                markup:
                  "ありがとうございます！{完璧|かんぺき}とはいかないまでも、お{客様|きゃくさま}の{毎日|まいにち}の{負担|ふたん}を{少|すこ}しでも{減|へ}らせるよう{磨|みが}き{続|つづ}けます。",
                en: "Thank you! Even if it's not quite perfection yet, we'll keep polishing it so we can lighten our customers' daily workload even a little.",
              },
            ],
            punchline:
              "Ms. Hayashi signed off on the pilot expansion right then and there—impressed as much by the team's humble N1 poise as by the product itself.",
          },
        ],
      },
      {
        id: "bistro-dinner-scene",
        heading: "4. Story Scene: The Hidden Kichijōji Bistro",
        blocks: [
          {
            type: "scene",
            title: "Modest Decor, Unforgettable Food",
            location: "Back-Alley Bistro in Kichijōji · Friday, 7:30 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、ここがレオおすすめのビストロ？豪華ではないまでも、木のぬくもりがあってすごく落ち着くね！",
                markup:
                  "わあ、ここがレオおすすめのビストロ？{豪華|ごうか}ではないまでも、{木|き}のぬくもりがあってすごく{落|お}ち{着|つ}くね！",
                en: "Whoa, this is the bistro Leo recommended? Even if it's not lavish, it has such warm wood tones and feels super relaxing!",
              },
              {
                speaker: "Leo",
                jp: "でしょ？メニューの種類こそ少ないけど、どの料理もシェフが毎朝市場で選んだ食材で作ってるんですよ。",
                markup:
                  "でしょ？メニューの{種類|しゅるい}こそ{少|すく}ないけど、どの{料理|りょうり}もシェフが{毎朝|まいあさ}{市場|いちば}で{選|えら}んだ{食材|しょくざい}で{作|つく}ってるんですよ。",
                en: "Right? The menu may have a small selection, yet every single dish is made with ingredients the chef picks at the market each morning.",
              },
              {
                speaker: "Mika",
                jp: "ん〜っ、このシチュー美味しすぎる！あ、さっきダイエット中なのにケーキをこっそり注文してるところをレオに見つかったけど、今夜だけは許してね！",
                markup:
                  "ん〜っ、このシチュー{美味|おい}しすぎる！あ、さっきダイエット{中|ちゅう}なのにケーキをこっそり{注文|ちゅうもん}してるところをレオに{見|み}つかったけど、{今夜|こんや}だけは{許|ゆる}してね！",
                en: "Mmm, this stew is way too good! Oh, you caught me right in the act of secretly ordering cake even though I'm on a diet, Leo—forgive me just for tonight!",
              },
            ],
            punchline:
              "Leo laughed and immediately ordered a second fork—because when a homemade chocolate tarte arrives, `ダイエット` is strictly a Monday problem.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Partial Concession & ところを Map",
            body: "• **N + こそあれ**: 'X may indeed exist, yet...' (`違いこそあれ、本質は同じ`).\n• **V-stem / N + こそすれ + [Neg]**: 'May even do X, yet NEVER Y!' (`感謝こそすれ、恨まない`).\n• **〜こそ〜が / ものの**: 'Admittedly X, yet Y' (`派手さこそないが`).\n• **Plain-neg + までも**: 'Even if not quite X, at least Y' (`豪華ではないまでも`).\n• **〜ところを**: Polite 'even though busy/resting' (`お忙しいところを`) OR 'caught right in the act of...'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "派手",
        reading: "はで",
        meaning: "flashy; showy; extravagant",
        note: "派手さこそないが = lacks flashiness, yet...",
      },
      { word: "豪華", reading: "ごうか", meaning: "luxurious; lavish; gorgeous", note: "豪華ではないまでも" },
      {
        word: "居心地",
        reading: "いごこち",
        meaning: "comfort / coziness of a place",
        note: "居心地がいい = cozy/comfortable",
      },
      { word: "情熱", reading: "じょうねつ", meaning: "passion; enthusiasm", note: "強い情熱を持つ" },
      {
        word: "弊社",
        reading: "へいしゃ",
        meaning: "our company (humble)",
        note: "Paired with 御社 (おんしゃ = your company)",
      },
      { word: "負担", reading: "ふたん", meaning: "burden; load; strain", note: "負担を減らす = lighten the burden" },
      { word: "恨む", reading: "うらむ", meaning: "to resent; hold a grudge against", note: "感謝こそすれ、恨まない" },
      {
        word: "ぬくもり",
        reading: "ぬくもり",
        meaning: "warmth (physical or emotional)",
        note: "木のぬくもり = warmth of wood",
      },
    ],
    miniChecks: [
      {
        id: "n1-176-check-1",
        prompt: "Which sentence uses 〜こそすれ accurately?",
        choices: [
          "物価は上がりこそすれ、下がる気配はまったくない。",
          "物価は上がりこそすれ、さらに高くなった。",
          "物価は上がるこそすれ、安くなった。",
          "物価は上がりこそあれ、下がらない。",
        ],
        answerIndex: 0,
        explanation:
          "**`上がりこそすれ、下がる気配はない`** contrasts an action (`上がる`) with a firm negative (`下がらない`).",
      },
      {
        id: "n1-176-check-2",
        prompt:
          "Fill in the blank in a polite business greeting: 本日は大変お忙しい（　）、お時間をいただき感謝申し上げます。",
        choices: ["こそあれ", "ところを", "ないまでも", "たところで"],
        answerIndex: 1,
        explanation:
          "**`お忙しいところを`** is the quintessential polite Japanese greeting acknowledging someone's busy schedule.",
      },
      {
        id: "n1-176-check-3",
        prompt: "What does 「完璧とは言わないまでも、かなり高い完成度だ」 mean?",
        choices: [
          "It is completely flawed and unfinished.",
          "Even if you wouldn't quite call it perfect, it has a remarkably high level of polish.",
          "It is more than perfect.",
          "Nobody can say whether it's finished.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ないまでも`** ('even if not quite reaching X') sets a fair, realistic benchmark before giving sincere praise.",
      },
      {
        id: "n1-176-check-4",
        prompt: "Choose the natural completion: 規模の大小（　）、どのチームも同じ目標に向かって頑張っている。",
        choices: ["こそあれ", "こそすれ", "ないまでも", "ところを"],
        answerIndex: 0,
        explanation:
          "**`規模の大小こそあれ`** means 'there may be differences in scale, yet every team is working toward the same goal.'",
      },
    ],
    takeaway:
      "Concede one point with N1 grace: **`こそあれ / こそすれ / こそ〜が`** for surgical contrast, **`〜ないまでも`** for fair, grounded praise, and **`〜ところを`** for both polite gratitude (`お忙しいところを`) and vivid 'caught in the act' moments.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare こそあれ vs. こそすれ",
        reason: "See how classical `あれ` (exist) and `すれ` (do) pair with `こそ` in real N1 prose.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review business & hospitality words",
        reason: "Practice 弊社, 御社, 負担, and 居心地 for polished Japanese meetings and reviews.",
      },
    ],
  },
};
