/**
 * JLPT N1 — Batch 12 (Lessons 201–204)
 *
 * 201. complaining-lists-danodano   — だの〜だの・わ〜わで・やれ〜やれ・のやら / ものやら / ことやら・とも〜とも
 * 202. hedging-kainaka-oyoso        — か否か・もしくは・というか〜というか・というところだ・およそ
 * 203. measure-narini-nami-karaaru  — なりに・並み・ぶり / っぷり・からある / からする / からの・なりとも・くらいのものだ
 * 204. stance-adverbs-aete-annojou  — 敢えて・あくまでも・案の定・さぞ・とりわけ
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "complaining-lists-danodano": {
    slug: "complaining-lists-danodano",
    hook: {
      setting:
        "Friday 6:45 PM at an izakaya; Leo and Mika are finally decompressing after the most chaotic week of the summer",
      text: "When a week goes completely off the rails, polite textbook lists (`〜や〜`) simply cannot capture the drama. You need N1's expressive venting patterns: 'it's too hot, it's too crowded!' (**`暑いわ混むわで`**), 'meetings this, deadlines that!' (**`やれ会議だやれ締切だ`**), 'complaining about this and that' (**`だの〜だの`**)—leaving you genuinely unsure whether to laugh or cry (**`笑うとも泣くとも`**) and wondering what on earth comes next (**`のやら`**).",
    },
    sections: [
      {
        id: "n1-201-venting-lists",
        heading: "1. 〜だの〜だの・〜わ〜わで・やれ〜やれ — Expressive Venting Lists",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you are overwhelmed, annoyed, or recounting a chaotic day to a friend, N1 gives you three lively listing patterns that pack pure spoken rhythm:",
              "**`A だの B だの`** (`だの〜だの`) lists **examples of complaints, excuses, or miscellaneous chatter** with a slightly exasperated or dismissive edge: `寒いだの眠いだの、文句ばかり言っている` ('He keeps complaining about being cold, being sleepy, and whatnot!'). Notice that it attaches to **plain form** (nouns/な-adjectives drop `だ` before `だの`: `高いだの狭いだの`, `時間がないだの`).",
              "**`A わ B わ(で)`** (`わ〜わで`) stacks **two overwhelming or intense actions/states** that pile on top of each other: `今日は暑いわ電車は混むわで、本当に疲れた` ('Today it was scorching hot and the trains were packed, so I'm completely exhausted!'). It attaches to **Verb/Adjective plain form** and vividly conveys 'one thing after another—it was too much!'",
              "**`やれ A だ、やれ B だ`** (`やれ〜やれ`) captures **being pulled in every direction by endless demands or chores**: `やれ会議だ、やれ締切だと、一日中走り回っていた` ('First a meeting, then a deadline—I was running around all day!'). Together, these three patterns let you vent like a true Tokyoite.",
            ],
          },
          {
            type: "examples",
            title: "Three ways to vent about a chaotic week",
            items: [
              {
                jp: "彼は忙しいだの体調が悪いだのと言って、いつも飲み会を断る。",
                markup:
                  "{彼|かれ}は{忙|いそが}しいだの{体調|たいちょう}が{悪|わる}いだのと{言|い}って、いつも{飲|の}み{会|かい}を{断|ことわ}る。",
                en: "Saying he's busy, not feeling well, and whatnot, he always turns down drinking parties.",
                literal: "Saying busy-and-such, bad-health-and-such, he always declines drinking parties.",
              },
              {
                jp: "雨は降るわ傘は壊れるわで、散々な帰り道だった。",
                markup:
                  "{雨|あめ}は{降|ふ}るわ{傘|かさ}は{壊|こわ}れるわで、{散々|さんざん}な{帰|かえ}り{道|みち}だった。",
                en: "It was pouring rain and my umbrella broke on top of it—what a miserable commute home.",
                literal: "Rain falls and umbrella breaks and so, it was a terrible way home.",
              },
              {
                jp: "年末はやれ大掃除だ、やれ年賀状だと、やることが山積みだ。",
                markup:
                  "{年末|ねんまつ}はやれ{大掃除|おおそうじ}だ、やれ{年賀状|ねんがじょう}だと、やることが{山積|やまづ}みだ。",
                en: "At year-end—first deep cleaning, then New Year's cards—there's a mountain of things to do.",
                literal:
                  "At year-end, oh-dear big cleaning, oh-dear New Year's cards, things to do are piled like a mountain.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-201-noyara",
        heading: "2. 〜のやら / ものやら / ことやら — Wondering & Total Uncertainty",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you have **no idea what is going on** and can only sigh and wonder, N1 upgrades everyday `〜のか` into the expressive, slightly literary **`〜のやら`** (`のやら`, also **`〜ものやら`** / **`〜ことやら`**). Pair it with question words like `いつ`, `どこ`, `何`, or `どれほど`: `このプロジェクトはいつ終わることやら` ('Who knows when on earth this project will ever finish!') or `何をどうすればいいものやら、さっぱり分からない` ('I have no clue what to do or how to do it!').",
              "You can also double it up as **`A のやら B のやら`** to express **being totally unable to tell A from B**: `嬉しいのやら悲しいのやら、複雑な気持ちだ` ('I don't know whether I'm happy or sad—it's a complicated feeling!'). Notice the warm, reflective sigh baked into `やら`: it sounds far more human and emotionally textured than a dry `分かりません`.",
            ],
          },
          {
            type: "examples",
            title: "Sighing into the unknown: 〜のやら",
            items: [
              {
                jp: "こんなに雨が降り続いて、明日の運動会は無事に開けるものやら。",
                markup:
                  "こんなに{雨|あめ}が{降|ふ}り{続|つづ}いて、{明日|あした}の{運動会|うんどうかい}は{無事|ぶじ}に{開|ひら}けるものやら。",
                en: "With the rain pouring nonstop like this, who knows if tomorrow's sports day can even be held.",
                literal: "Rain continuing to fall like this, whether tomorrow's sports day can safely open, who knows.",
              },
              {
                jp: "彼の発言は本気なのやら冗談なのやら、さっぱり見当がつかない。",
                markup:
                  "{彼|かれ}の{発言|はつげん}は{本気|ほんき}なのやら{冗談|じょうだん}なのやら、さっぱり{見当|けんとう}がつかない。",
                en: "I haven't the slightest clue whether his remark is serious or a joke.",
                literal: "Whether his remark is serious or a joke, I cannot guess at all.",
              },
            ],
          },
          {
            type: "scene",
            title: "Friday Night Decompression",
            location: "Neighborhood izakaya, Friday 7:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ふぅー、今週は本当に地獄だった！やれ会議だ、やれ資料修正だと、息つく暇もなかったよ。",
                markup:
                  "ふぅー、{今週|こんしゅう}は{本当|ほんとう}に{地獄|じごく}だった！やれ{会議|かいぎ}だ、やれ{資料修正|しりょうしゅうせい}だと、{息|いき}つく{暇|ひま}もなかったよ。",
                en: "Phew, this week was absolute madness! First meetings, then slide revisions—I didn't even have a second to breathe.",
              },
              {
                speaker: "Mika",
                jp: "お疲れさま！しかも外は暑いわ電車は遅れるわで、通勤だけでも体力削られるよね。",
                markup:
                  "お{疲|つか}れさま！しかも{外|そと}は{暑|あつ}いわ{電車|でんしゃ}は{遅|おく}れるわで、{通勤|つうきん}だけでも{体力|たいりょく}{削|けず}られるよね。",
                en: "You worked hard! Plus it's boiling outside and the trains are delayed, so just commuting drains your energy.",
              },
              {
                speaker: "Leo",
                jp: "本当に。部長も「急ぎだの重要だの」って次々案件を持ってくるから、いつ終わることやら……",
                markup:
                  "{本当|ほんとう}に。{部長|ぶちょう}も「{急|いそ}ぎだの{重要|じゅうよう}だの」って{次々|つぎつぎ}{案件|あんけん}を{持|も}ってくるから、いつ{終|お}わることやら……",
                en: "Seriously. Buchō keeps bringing projects saying 'it's urgent, it's crucial'—who knows when it'll ever end...",
              },
              {
                speaker: "Mika",
                jp: "まあまあ、今日は仕事の話は忘れて乾杯しよう！",
                markup: "まあまあ、{今日|きょう}は{仕事|しごと}の{話|はなし}は{忘|わす}れて{乾杯|かんぱい}しよう！",
                en: "Come on, forget about work today and let's toast!",
              },
            ],
            punchline: "Nothing cures a やれ会議だ、やれ締切だ week faster than Friday night yakitori.",
          },
        ],
      },
      {
        id: "n1-201-tomotomo",
        heading: "3. 〜とも〜とも — Unable to Judge Either Way",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When something sits so squarely in the gray zone that you **cannot tell whether it is A or B**, N1 uses **`A とも B とも + つかない / 言えない / 分からない`**: **'unable to say whether it is A or B'**. You will see it constantly in novels and expressive commentary: `笑うとも泣くともつかない表情` ('an expression that looked neither quite like laughing nor quite like crying'), `賛成とも反対ともつかない返事` ('a reply that sounded neither like agreement nor opposition'), and `美味しいともまずいとも言えない不思議な味` ('a strange flavor you can't call either delicious or bad').",
              "Notice how **`〜とも〜ともつかない`** pairs **opposite or contrasting poles** (`賛成` vs. `反対`, `笑う` vs. `泣く`, `肯定` vs. `否定`) to capture genuine ambiguity or awkward hesitation.",
            ],
          },
          {
            type: "examples",
            title: "Caught in the gray zone: 〜とも〜とも",
            items: [
              {
                jp: "彼は賛成とも反対ともつかない曖昧な返事をして、部屋を出て行った。",
                markup:
                  "{彼|かれ}は{賛成|さんせい}とも{反対|はんたい}ともつかない{曖昧|あいまい}な{返事|へんじ}をして、{部屋|へや}を{出|で}て{行|い}った。",
                en: "Giving a vague reply that sounded like neither agreement nor opposition, he walked out of the room.",
                literal: "Making a vague reply not-attaching-as agreement nor opposition, he left the room.",
              },
              {
                jp: "その絵は、抽象画とも風景画とも言えない独特の雰囲気を持っていた。",
                markup:
                  "その{絵|え}は、{抽象画|ちゅうしょうが}とも{風景画|ふうけいが}とも{言|い}えない{独特|どくとく}の{雰囲気|ふんいき}を{持|も}っていた。",
                en: "That painting had a unique atmosphere that you couldn't quite call either abstract art or a landscape.",
                literal: "That painting held a unique atmosphere unspeakable as abstract nor landscape.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜わ〜わで for Calm, Neutral Shopping Lists!",
            wrong: {
              jp: "スーパーでりんごを買うわ牛乳を買うわで、家に帰った。",
              markup: "スーパーでりんごを{買|か}うわ{牛乳|ぎゅうにゅう}を{買|か}うわで、{家|いえ}に{帰|かえ}った。",
              literal: "Buying apples like crazy and buying milk like crazy at the store, I went home.",
            },
            right: {
              jp: "スーパーは混んでいるわレジは並ぶわで、買い物だけで一時間もかかった。",
              markup:
                "スーパーは{混|こ}んでいるわレジは{並|なら}ぶわで、{買|か}い{物|もの}だけで{一時間|いちじかん}もかかった。",
              en: "The supermarket was packed and the checkout line was huge, so shopping alone took a whole hour!",
            },
            explanation:
              "**`〜わ〜わで`** always expresses **overwhelming intensity, chaos, or strong emotion**—never a mundane, calm list of ordinary errands!",
          },
          {
            type: "scene",
            title: "The Mystery Experimental Dish",
            location: "Izakaya table, twenty minutes later",
            lines: [
              {
                speaker: "Leo",
                jp: "あれ、この「店主の気まぐれ創作サラダ」、甘いとも辛いとも言えない不思議な味だね……",
                markup:
                  "あれ、この「{店主|てんしゅ}の{気|き}まぐれ{創作|そうさく}サラダ」、{甘|あま}いとも{辛|から}いとも{言|い}えない{不思議|ふしぎ}な{味|あじ}だね……",
                en: "Huh, this 'Chef's Whim Creative Salad' has a mysterious flavor you can't call either sweet or spicy...",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！美味しいのやら奇妙なのやら、でもなんだかクセになるね！",
                markup: "ほんとだ！{美味|おい}しいのやら{奇妙|きみょう}なのやら、でもなんだかクセになるね！",
                en: "You're right! I don't know whether it's delicious or bizarre, yet it's somehow addictive!",
              },
              {
                speaker: "Leo",
                jp: "あはは、辛いとも甘いともつかないのに、気づいたらもう半分食べちゃったよ。",
                markup:
                  "あはは、{辛|から}いとも{甘|あま}いともつかないのに、{気|き}づいたらもう{半分|はんぶん}{食|た}べちゃったよ。",
                en: "Haha, even though you can't tell if it's spicy or sweet, before I knew it I already ate half of it!",
              },
            ],
            punchline:
              "The highest praise for an experimental izakaya dish: 美味しいのやら奇妙なのやら, yet the plate is empty.",
          },
        ],
      },
      {
        id: "n1-201-comparison",
        heading: "4. Expressive Venting & Uncertainty at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Split this lesson into **two lively halves**: **venting lists** and **uncertainty**. For venting, use **`A だの B だの`** to list annoying complaints or excuses, **`A わ B わで`** to pile up overwhelming events, and **`やれ A だ、やれ B だ`** to dramatize being pulled in every direction by endless tasks.",
              "For uncertainty, use **`〜のやら / ものやら / ことやら`** to sigh and wonder ('who knows...?'), and **`A とも B ともつかない / 言えない`** when something sits right between two poles and cannot be judged either way. Together, these five patterns bring genuine spoken warmth, humor, and emotional texture to your JLPT N1 Japanese—whether you are decompressing at an izakaya or reading lively dialogue in a modern Japanese novel. On the JLPT N1 listening and reading sections, pay special attention to the subtle speaker attitude behind each pattern: `だの〜だの` almost always signals mild annoyance at someone else's excuses or picky complaints, `わ〜わで` dramatizes two overwhelming forces piling up at once (whether bad luck like rain and broken umbrellas or intense excitement), and `やれ〜やれ` captures the frazzled feeling of being pulled between endless obligations. Meanwhile, `〜のやら / ことやら` adds a wistful, human sigh of uncertainty that sounds far more expressive than plain `〜のか分からない`, and `〜とも〜ともつかない` is your go-to phrase whenever an expression, flavor, or answer hovers right in the gray zone between two opposites. Practice spotting these five patterns in Japanese dramas and manga, and you will immediately hear how native speakers turn ordinary frustration and ambiguity into vivid, relatable storytelling. Even better, try listening for `〜わ〜わで` and `〜だの〜だの` in comedy skits or casual workplace chats—their bouncy, rhythmic cadence is one of the fastest ways to make your own spoken Japanese sound genuinely expressive and alive.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Form Check: Venting & Wondering",
            body: "• **Complaints / excuses list** → `A だの B だの`\n• **Overwhelming pile-up** → `A わ B わで`\n• **Pulled in every direction** → `やれ A だ、やれ B だ`\n• **Sighing 'who knows?'** → `〜のやら / ものやら / ことやら`\n• **Neither quite A nor B** → `A とも B ともつかない / 言えない`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "だの〜だの",
        reading: "だの〜だの",
        meaning: "this and that / and whatnot (complaining/dismissive)",
        note: "Lists examples of complaints, excuses, or miscellaneous remarks.",
      },
      {
        word: "わ〜わで",
        reading: "わ〜わで",
        meaning: "both A and B piling up (overwhelming)",
        note: "Verb/Adj plain + わ〜わで; lively spoken exaggeration.",
      },
      {
        word: "やれ〜やれ",
        reading: "やれ〜やれ",
        meaning: "first A, then B (pulled in every direction)",
        note: "やれ会議だ、やれ締切だ; expresses being overwhelmed by demands.",
      },
      {
        word: "のやら",
        reading: "のやら",
        meaning: "who knows / I wonder (uncertainty)",
        note: "Also ものやら, ことやら, and doubled A のやら B のやら.",
      },
      {
        word: "とも〜ともつかない",
        reading: "とも〜ともつかない",
        meaning: "unable to tell whether it is A or B",
        note: "Also とも〜とも言えない; captures genuine ambiguity.",
      },
      {
        word: "散々",
        reading: "さんざん",
        meaning: "terrible / miserable / thoroughly awful",
        note: "Classic partner of 〜わ〜わで.",
      },
      {
        word: "見当がつかない",
        reading: "けんとうがつかない",
        meaning: "to have no idea / cannot guess at all",
        note: "Frequent partner of 〜のやら〜のやら.",
      },
      {
        word: "山積み",
        reading: "やまづみ",
        meaning: "piled up like a mountain",
        note: "Natural partner of やれ〜やれ.",
      },
    ],
    miniChecks: [
      {
        id: "n1-201-check-1",
        prompt: "Fill in the blank: 今日は道が混む（　）車がパンクする（　）で、本当に大変だった。",
        choices: ["わ / わ", "だの / だの", "とも / とも", "やら / やら"],
        answerIndex: 0,
        explanation: "**`〜わ〜わで`** stacks two **overwhelming misfortunes** (`道が混むわ車がパンクするわで`).",
      },
      {
        id: "n1-201-check-2",
        prompt: "Fill in the blank: 彼は頭が痛い（　）眠い（　）と文句ばかり言っている。",
        choices: ["わ / わ", "だの / だの", "とも / とも", "やれ / やれ"],
        answerIndex: 1,
        explanation: "**`〜だの〜だの`** lists **annoying complaints or excuses** (`頭が痛いだの眠いだの`).",
      },
      {
        id: "n1-201-check-3",
        prompt: "Fill in the blank: 彼女は喜んでいる（　）驚いている（　）、不思議な表情をしていた。",
        choices: ["とも / ともつかない", "わ / わで", "だの / だの", "やれ / やれ"],
        answerIndex: 0,
        explanation: "**`A とも B ともつかない`** expresses **not being able to tell whether it is A or B**.",
      },
      {
        id: "n1-201-check-4",
        prompt: "What nuance does 「この仕事はいつ終わることやら」 carry?",
        choices: [
          "Confident certainty about the finish time",
          "A weary sigh of uncertainty ('who knows when this work will ever end!')",
          "An official contract deadline",
          "A polite request to finish early",
        ],
        answerIndex: 1,
        explanation: "**`〜ことやら`** expresses **weary wondering and uncertainty** ('who knows when...').",
      },
    ],
    takeaway:
      "Sound vividly human in N1 Japanese: **`だの〜だの`**, **`わ〜わで`**, and **`やれ〜やれ`** power expressive venting lists, while **`のやら / ことやら`** and **`とも〜ともつかない`** capture wondering and gray-zone ambiguity.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare だの〜だの, わ〜わで, and やれ〜やれ",
        reason: "Spot how spoken Japanese layers frustration and humor in real dialogue.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review expressive N1 phrases (散々・山積み・見当がつかない)",
        reason: "Pair these vivid expressions with venting and uncertainty grammar.",
      },
    ],
  },

  "hedging-kainaka-oyoso": {
    slug: "hedging-kainaka-oyoso",
    hook: {
      setting:
        "Saturday afternoon at a modern art museum in Roppongi; Leo and Mika are staring at a giant neon sculpture",
      text: "Not every question has a simple yes or no—and not every sculpture has a simple label. In boardrooms and legal briefs, you debate **whether or not** a project will succeed (**`成功するか否か`**) and offer formal **'or'** alternatives (**`もしくは`**). At an art gallery, you search for the right word (**`斬新というか、奇妙というか`**), estimate **'roughly an hour at most'** (**`というところだ`**), and marvel at something **utterly** beyond imagination (**`およそ`**).",
    },
    sections: [
      {
        id: "n1-202-kainaka-moshikuwa",
        heading: "1. 〜か否か & もしくは — Formal 'Whether or Not' & Legal 'Or'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `〜かどうか` handles 'whether or not'. In newspapers, academic papers, and formal debates, `〜かどうか` puts on a sharp suit and becomes **`Verb/Adj plain form + か否か`** (`かいなか`, literally 'whether X or not'). For example: `この計画が成功するか否かは、チームの連携にかかっている` ('Whether or not this plan succeeds hinges on team coordination'). Notice that `否` (`いな`) is the classical word for 'no', giving `か否か` crisp, binary, high-register authority.",
              "Its natural formal partner is **`もしくは`** (`若しくは`), the official, written cousin of `または / それとも`: **'or / otherwise'**. You see it on every Japanese application form, legal clause, and exam instruction: `運転免許証、もしくはパスポートをご提示ください` ('Please present your driver's license or passport'). On the JLPT N1, `もしくは` is strictly formal/written—you wouldn't ask a friend `コーヒーもしくは紅茶？` over breakfast, yet you will read it constantly in official notices.",
            ],
          },
          {
            type: "examples",
            title: "Boardroom & legal precision: 〜か否か & もしくは",
            items: [
              {
                jp: "新しい制度を導入するか否かについて、委員会で慎重な議論が続いている。",
                markup:
                  "{新|あたら}しい{制度|せいど}を{導入|どうにゅう}するか{否|いな}かについて、{委員会|いいんかい}で{慎重|しんちょう}な{議論|ぎろん}が{続|つづ}いている。",
                en: "Careful debate continues in the committee regarding whether or not to introduce the new system.",
                literal: "About whether-or-not to introduce the new system, careful debate continues in the committee.",
              },
              {
                jp: "申し込みは、専用フォーム、もしくは郵送にて受け付けております。",
                markup:
                  "{申|もう}し{込|こ}みは、{専用|せんよう}フォーム、もしくは{郵送|ゆうそう}にて{受|う}け{付|つ}けております。",
                en: "Applications are accepted via the dedicated form or by postal mail.",
                literal: "Applications are humbly accepted by dedicated form or postal mail.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-202-toiuka-toiutokoroda",
        heading: "2. 〜というか〜というか & 〜というところだ — Searching for Words & Rough Estimates",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now step out of the boardroom and into real, spontaneous conversation. When you are trying to describe something quirky and **searching for the exact right word**, Japanese uses **`A というか B というか`**: **'A, or rather B / I don't know whether to call it A or B'**. For example: `あの絵は、モダンというか、カオスというか、とにかく印象的だった` ('That painting was modern, or rather chaotic—either way, it was unforgettable!'). It is warm, thoughtful, and wonderfully natural.",
              "And when someone asks 'how long?', 'how much?', or 'how many?', and you want to give a **modest rough estimate or upper limit**, close your sentence with **`〜というところだ`** (or **`〜といったところだ`**): **'roughly X / about X at most'**. For example: `ここから駅までは、歩いて十分といったところだ` ('From here to the station, it's roughly ten minutes on foot') or `今月の貯金は、せいぜい一万円というところだ` ('This month's savings are ten thousand yen at best'). Notice how it often carries a modest, realistic 'about that much, give or take' tone.",
            ],
          },
          {
            type: "examples",
            title: "Reframing & realistic estimates",
            items: [
              {
                jp: "彼の話し方は、独特というかマイペースというか、聞いていると不思議と落ち着く。",
                markup:
                  "{彼|かれ}の{話|はな}し{方|かた}は、{独特|どくとく}というかマイペースというか、{聞|き}いていると{不思議|ふしぎ}と{落|お}ち{着|つ}く。",
                en: "His way of speaking is unique—or rather at his own pace—and listening to him is strangely calming.",
                literal: "His way of speaking, say unique or say my-pace, listening makes one strangely calm.",
              },
              {
                jp: "この作業を終わらせるには、どんなに急いでも二時間といったところだろう。",
                markup:
                  "この{作業|さぎょう}を{終|お}わらせるには、どんなに{急|いそ}いでも{二時間|にじかん}といったところだろう。",
                en: "To finish this task, no matter how fast we hurry, it'll take roughly two hours.",
                literal: "To finish this work, however much we hurry, it is probably a place called two hours.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Roppongi Neon Sculpture",
            location: "Modern Art Museum, Saturday 2:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわ、この巨大なネオンの作品……斬新というか、カオスというか、すごい迫力だね！",
                markup:
                  "うわ、この{巨大|きょだい}なネオンの{作品|さくひん}……{斬新|ざんしん}というか、カオスというか、すごい{迫力|はくりょく}だね！",
                en: "Whoa, this giant neon piece... it's avant-garde, or rather chaotic—what intense presence!",
              },
              {
                speaker: "Mika",
                jp: "ほんと！およそ人間の想像を超えたデザインだよね。どうやって作ったんだろう。",
                markup:
                  "ほんと！およそ{人間|にんげん}の{想像|そうぞう}を{超|こ}えたデザインだよね。どうやって{作|つく}ったんだろう。",
                en: "Seriously! It's a design utterly beyond human imagination. I wonder how they even built it.",
              },
              {
                speaker: "Leo",
                jp: "全部の展示を回るのに、あとどれくらいかかるかな？",
                markup: "{全部|ぜんぶ}の{展示|てんじ}を{回|まわ}るのに、あとどれくらいかかるかな？",
                en: "How much longer do you think it'll take to see the rest of the exhibits?",
              },
              {
                speaker: "Mika",
                jp: "うーん、ゆっくり見てもあと一時間といったところかな。終わったらカフェ行こう！",
                markup:
                  "うーん、ゆっくり{見|み}てもあと{一時間|いちじかん}といったところかな。{終|お}わったらカフェ{行|い}こう！",
                en: "Hmm, even looking leisurely, roughly an hour at most. Let's hit a café when we're done!",
              },
            ],
            punchline: "Modern art appreciation: 50% 斬新というかカオスというか, 50% planning the café stop afterward.",
          },
        ],
      },
      {
        id: "n1-202-oyoso",
        heading: "3. およそ — 'Roughly / Approximately' vs. 'Utterly / Completely'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Don't get caught off guard by the two totally different faces of **`およそ`** (`凡そ`) on the JLPT N1!",
              "Face 1 (with numbers): **`およそ + Number`** means **'roughly / approximately'**—the sleek, formal cousin of `だいたい` or `約`: `会場にはおよそ五百人が集まった` ('Roughly 500 people gathered at the venue').",
              "Face 2 (with negative or extreme predicates): **`およそ〜ない / およそ〜とは無縁だ`** means **'utterly / completely / not in the slightest'**: `彼の説明はおよそ常識とはかけ離れている` ('His explanation is utterly far removed from common sense!') or `およそ考えられないミス` ('an utterly unthinkable mistake'). Remembering both faces of `およそ`—'approximately' with numbers, 'utterly' with extremes/negatives—is a classic JLPT N1 score-booster.",
            ],
          },
          {
            type: "examples",
            title: "Two faces of およそ",
            items: [
              {
                jp: "この古い橋は、今からおよそ百年前に建てられたものだ。",
                markup:
                  "この{古|ふる}い{橋|はし}は、{今|いま}からおよそ{百年前|ひゃくねんまえ}に{建|た}てられたものだ。",
                en: "This old bridge was built roughly a hundred years ago.",
                literal: "This old bridge is one built approximately 100 years before now.",
              },
              {
                jp: "そんな無謀な計画は、およそ現実的とは言えない。",
                markup: "そんな{無謀|むぼう}な{計画|けいかく}は、およそ{現実的|げんじつてき}とは{言|い}えない。",
                en: "Such a reckless plan cannot be called realistic in the slightest.",
                literal: "Such a reckless plan utterly cannot be called realistic.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use もしくは in Casual Everyday Conversation!",
            wrong: {
              jp: "ねえ、お昼はラーメンもしくはパスタにしない？",
              markup: "ねえ、お{昼|ひる}はラーメンもしくはパスタにしない？",
              literal: "Hey, for lunch shall we not do ramen OR-legally-speaking pasta?",
            },
            right: {
              jp: "ねえ、お昼はラーメンかパスタにしない？",
              markup: "ねえ、お{昼|ひる}はラーメンかパスタにしない？",
              en: "Hey, how about ramen or pasta for lunch?",
            },
            explanation:
              "**`もしくは`** is strictly **formal/official** (contracts, forms, manuals). In casual speech, use **`か`** or **`それとも`**!",
          },
          {
            type: "scene",
            title: "Estimating the Study Sprint",
            location: "Museum café, Saturday 4:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "本番で合格できるか否かは、残りの復習にかかってるよね。",
                markup:
                  "{本番|ほんばん}で{合格|ごうかく}できるか{否|いな}かは、{残|のこ}りの{復習|ふくしゅう}にかかってるよね。",
                en: "Whether or not I pass the real exam hinges on the rest of my review, huh?",
              },
              {
                speaker: "Mika",
                jp: "大丈夫だよ！ここまで毎日続けてきたんだから、およそ落ちるなんて考えられないよ。",
                markup:
                  "{大丈夫|だいじょうぶ}だよ！ここまで{毎日続|まいにちつづ}けてきたんだから、およそ{落|お}ちるなんて{考|かんが}えられないよ。",
                en: "You'll be fine! Having kept it up every single day this far, it's utterly unthinkable that you'd fail.",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！よし、今日も帰っておよそ二時間といったところで復習しよう。",
                markup:
                  "ありがとう！よし、{今日|きょう}も{帰|かえ}っておよそ{二時間|にじかん}といったところで{復習|ふくしゅう}しよう。",
                en: "Thanks! Alright, I'll head home and review for roughly two hours today too.",
              },
            ],
            punchline: "Using both faces of およそ in one coffee break—that's peak N1 fluency.",
          },
        ],
      },
      {
        id: "n1-202-comparison",
        heading: "4. Precision, Reframing & Estimates at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how these five expressions let you **calibrate certainty and register** with total control. In formal documents, use **`〜か否か`** for crisp binary 'whether or not' and **`もしくは`** for official 'or'. In natural speech, use **`A というか B というか`** when searching for the exact nuance to describe something.",
              "For realistic estimates, close with **`〜というところだ / といったところだ`** ('roughly X at most'). And remember both faces of **`およそ`**: 'approximately' before numbers (`およそ五百人`), and 'utterly / not in the slightest' before negatives or extremes (`およそ考えられない`). Together, they keep your Japanese both razor-sharp and effortlessly natural. On the JLPT N1, register matching is your fastest shortcut for this group: `か否か` and `もしくは` live strictly in formal written Japanese—contracts, government notices, news reports, and academic papers—so they will never be the right choice in a casual café chat. Conversely, `というか〜というか` belongs to natural, spontaneous conversation when you are thinking aloud and refining your wording in real time. `というところだ / といったところだ` bridges both worlds neatly, giving modest, realistic upper-bound estimates in everything from business briefings to casual travel plans. Finally, always check the end of the sentence whenever you see `およそ`: if it pairs with a number or time span (`およそ百年`), it means 'approximately'; if it pairs with a negative or extreme (`およそ考えられない`), it means 'utterly / not in the slightest.' Mastering that two-second check guarantees easy points on exam day. Whether you are signing an apartment lease in Tokyo, reading a parliamentary news report, or chatting with a friend about a quirky gallery exhibit, these five patterns let you shift smoothly between legal precision and natural conversational nuance. Notice too how `〜というか〜というか` often softens a blunt judgment in polite conversation—instead of saying someone is stubborn, you can say `意志が強いというか、頑固というか` ('strong-willed, or rather stubborn'), which sounds thoughtful and diplomatic rather than harsh. Meanwhile, `〜というところだ / といったところだ` is one of the most useful spoken closing phrases for answering 'how long?' or 'how much?' without overpromising. Keep all five in rotation, and your hedging, estimating, and formal reading will feel completely effortless—whether you are parsing dense JLPT N1 editorials or chatting with friends at a museum café in downtown Tokyo.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: Hedging & Estimates",
            body: "• **Formal 'whether or not'** → `Plain form + か否か`\n• **Formal / legal 'or'** → `A もしくは B`\n• **Searching for the right word** → `A というか B というか`\n• **Rough estimate / at most** → `〜というところだ / といったところだ`\n• **Approximately (numbers) / Utterly (negatives)** → `およそ`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "か否か",
        reading: "かいなか",
        meaning: "whether or not (formal)",
        note: "High-register counterpart of かどうか.",
      },
      {
        word: "もしくは",
        reading: "もしくは",
        meaning: "or / otherwise (formal, legal)",
        note: "Used in official forms, rules, and instructions.",
      },
      {
        word: "というか〜というか",
        reading: "というか〜というか",
        meaning: "A, or rather B / how should I put it",
        note: "Conversational way to search for the exact nuance.",
      },
      {
        word: "というところだ",
        reading: "というところだ",
        meaning: "roughly / about X at most",
        note: "Also といったところだ; modest, realistic estimate.",
      },
      {
        word: "およそ",
        reading: "およそ",
        meaning: "roughly (with numbers) / utterly (with negatives/extremes)",
        note: "Two classic N1 uses: およそ百年 vs. およそ考えられない.",
      },
      {
        word: "斬新",
        reading: "ざんしん",
        meaning: "novel / avant-garde / strikingly original",
        note: "Great N1 adjective for art, design, and ideas.",
      },
      {
        word: "無謀",
        reading: "むぼう",
        meaning: "reckless / rash / ill-advised",
        note: "Frequent partner of およそ現実的とは言えない.",
      },
      {
        word: "郵送",
        reading: "ゆうそう",
        meaning: "sending by postal mail",
        note: "Common on Japanese application forms with もしくは.",
      },
    ],
    miniChecks: [
      {
        id: "n1-202-check-1",
        prompt: "Fill in the blank: この法案が可決される（　）が、今後の焦点となる。",
        choices: ["か否か", "というか", "というところだ", "もしくは"],
        answerIndex: 0,
        explanation:
          "**`可決されるか否か`** means **'whether or not this bill will be passed'**—formal binary framing.",
      },
      {
        id: "n1-202-check-2",
        prompt: "Fill in the blank: 本人確認書類として、マイナンバーカード（　）パスポートをご持参ください。",
        choices: ["か否か", "もしくは", "およそ", "というところだ"],
        answerIndex: 1,
        explanation: "**`もしくは`** is the formal/official **'or'** used in forms and notices.",
      },
      {
        id: "n1-202-check-3",
        prompt: "Fill in the blank: 今回のイベントの参加者は、多くても百人（　）。",
        choices: ["か否かだ", "といったところだ", "もしくはだ", "というかだ"],
        answerIndex: 1,
        explanation:
          "**`といったところだ`** (or `というところだ`) expresses a **rough upper-bound estimate** ('about 100 people at most').",
      },
      {
        id: "n1-202-check-4",
        prompt: "What does 「およそ常識では考えられない」 mean?",
        choices: [
          "It is approximately common sense.",
          "It is utterly unthinkable by common sense.",
          "It is common sense or something else.",
          "It takes roughly an hour of common sense.",
        ],
        answerIndex: 1,
        explanation:
          "Before a negative or extreme predicate, **`およそ`** means **'utterly / completely / not in the slightest'**.",
      },
    ],
    takeaway:
      "Calibrate precision and estimates like a native: **`か否か`** and **`もしくは`** for formal clarity, **`というか〜というか`** for conversational reframing, **`というところだ`** for realistic estimates, and **`およそ`** for both 'roughly' and 'utterly'.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare both uses of およそ in real sentences",
        reason: "Practice switching instantly between 'approximately' and 'utterly' based on the predicate.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review formal notice vocabulary (可決・郵送・斬新)",
        reason: "Master the nouns that pair naturally with か否か and もしくは.",
      },
    ],
  },

  "measure-narini-nami-karaaru": {
    slug: "measure-narini-nami-karaaru",
    hook: {
      setting:
        "A weekend hike to a mountain shrine; an ancient cedar tree towers over thirty meters above Leo and Mika",
      text: "How do you measure quality, style, and sheer scale in Japanese? Leo does his best **in his own way** (`私なりに`), admires Kenji-san's **pouring style** (`淹れっぷり`), and marvels at a cedar tree **over thirty meters tall** (`三十メートルからある`)—all while wishing for **even a tiny bit** (`少しでも / 一口なりとも`) of cool breeze, because **the only** shade (`木陰くらいのものだ`) is right under the giant tree!",
    },
    sections: [
      {
        id: "n1-203-narini-nami-buri",
        heading: "1. 〜なりに・〜並み・〜ぶり / っぷり — 'In One's Own Way', 'On Par' & 'Style'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with three everyday-meets-N1 measuring suffixes that evaluate **quality and manner**:",
              "**`Noun / Plain form + なりに`** (or **`なりの + Noun`**) means **'in one's own way / proportionate to X's level'**. It is warm, humble, and realistic: `私なりに精一杯頑張りました` ('I did my very best in my own way') or `子どもなりの考えがある` ('Kids have their own way of thinking, fitting their age').",
              "**`Noun + 並み(の / に)`** (`なみ`) means **'on par with / equal to the level of X'**: `プロ並みの腕前` ('skill on par with a pro'), `真夏並みの暑さ` ('heat on par with midsummer'). It benchmarks something cleanly against a well-known standard.",
              "**`Verb ます-stem + ぶり / っぷり`** (`ぶり / っぷり`) turns a verb into a noun describing **someone's distinctive manner, style, or performance**: `見事な働きぶり` ('an admirable way of working'), `豪快な食べっぷり` ('a hearty, impressive way of eating'), and `健司さんのコーヒーの淹れっぷり` ('Kenji-san's stylish way of brewing coffee'). Notice that **`っぷり`** sounds especially lively and admiring!",
            ],
          },
          {
            type: "examples",
            title: "Measuring quality & style",
            items: [
              {
                jp: "完璧ではないけれど、自分なりに工夫して資料をまとめてみました。",
                markup:
                  "{完璧|かんぺき}ではないけれど、{自分|じぶん}なりに{工夫|くふう}して{資料|しりょう}をまとめてみました。",
                en: "It's not perfect, yet I tried putting the slides together creatively in my own way.",
                literal: "Not perfect, but devising in my own way, I tried compiling the materials.",
              },
              {
                jp: "今年の五月は、真夏並みの厳しい暑さが続いている。",
                markup:
                  "{今年|ことし}の{五月|ごがつ}は、{真夏並|まなつな}みの{厳|きび}しい{暑|あつ}さが{続|つづ}いている。",
                en: "This May, intense heat on par with midsummer has been continuing.",
                literal: "This year's May, severe heat on-par-with midsummer continues.",
              },
              {
                jp: "あの新人の堂々とした話しっぷりには、部長も感心していた。",
                markup:
                  "あの{新人|しんじん}の{堂々|どうどう}とした{話|はな}しっぷりには、{部長|ぶちょう}も{感心|かんしん}していた。",
                en: "Even Buchō was impressed by that new hire's poised way of speaking.",
                literal: "At that newcomer's dignified speaking-style, even Buchō was impressed.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-203-karaaru",
        heading: "2. 〜からある / からする / からの — Impressive Minimum Scale ('Over X!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When a number is so **impressively large**—a towering tree, a massive price tag, a huge crowd—that you want to say **'at least X / over X!'**, N1 attaches three sleek suffixes directly after the **Number + Counter**:",
              "• **`Number + からある`** for **size, weight, length, or height**: `三十メートルからある大木` ('a giant tree over 30 meters tall!'), `百キロからある荷物` ('luggage weighing over 100 kilos!').\n• **`Number + からする`** for **price / cost**: `百万円からする高級時計` ('a luxury watch costing over a million yen!').\n• **`Number + からの + Noun`** for **people / crowds**: `一万人からの観客` ('a crowd of over ten thousand spectators!').",
              "Notice the essential N1 rule: **`からある / からする / からの` is ONLY for impressively large, eye-popping numbers**—never for tiny amounts like 'over 2 minutes' or 'over 100 yen'!",
            ],
          },
          {
            type: "examples",
            title: "Eye-popping scale: 〜からある / からする / からの",
            items: [
              {
                jp: "神社の境内には、樹齢千年、高さ三十メートルからある杉の木がそびえ立っている。",
                markup:
                  "{神社|じんじゃ}の{境内|けいだい}には、{樹齢千年|じゅれいせんねん}、{高|たか}さ{三十|さんじゅう}メートルからある{杉|すぎ}の{木|き}がそびえ{立|た}っている。",
                en: "On the shrine grounds towers a thousand-year-old cedar tree over thirty meters tall.",
                literal: "In the shrine grounds, a 1000-year-old cedar tree having from 30 meters in height towers.",
              },
              {
                jp: "あの中華料理店には、一皿一万円からする高級メニューもあるらしい。",
                markup:
                  "あの{中華料理店|ちゅうかりょうりてん}には、{一皿一万円|ひとさらいちまんえん}からする{高級|こうきゅう}メニューもあるらしい。",
                en: "Apparently that Chinese restaurant even has luxury dishes costing over ten thousand yen a plate.",
                literal:
                  "At that Chinese restaurant, there is apparently a luxury menu costing from 10,000 yen a dish.",
              },
            ],
          },
          {
            type: "scene",
            title: "Under the Giant Cedar Tree",
            location: "Mountain shrine grounds, Sunday 11:30 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、見上げてごらんよ！高さ三十メートルからある杉の木だって！圧巻だね！",
                markup:
                  "うわあ、{見上|みあ}げてごらんよ！{高|たか}さ{三十|さんじゅう}メートルからある{杉|すぎ}の{木|き}だって！{圧巻|あっかん}だね！",
                en: "Whoa, look up! It says this cedar tree is over thirty meters tall! Absolutely breathtaking!",
              },
              {
                speaker: "Mika",
                jp: "本当だ、涼しいね！今日は真夏並みの暑さだから、涼めるのはこの木陰くらいのものだよ。",
                markup:
                  "{本当|ほんとう}だ、{涼|すず}しいね！{今日|きょう}は{真夏並|まなつな}みの{暑|あつ}さだから、{涼|すず}めるのはこの{木陰|こかげ}くらいのものだよ。",
                en: "Really, it's so cool! Today's heat is on par with midsummer, so this shade is about the only place to cool off.",
              },
              {
                speaker: "Leo",
                jp: "あー、冷たいお茶を一杯なりとも飲みたい……あ、あそこに茶屋があるよ！",
                markup:
                  "あー、{冷|つめ}たいお{茶|ちゃ}を{一杯|いっぱい}なりとも{飲|の}みたい……あ、あそこに{茶屋|ちゃや}があるよ！",
                en: "Ahh, I want to drink even just one cup of cold tea... Oh, there's a teahouse right over there!",
              },
            ],
            punchline:
              "A thousand-year-old cedar tree (`三十メートルからある`) and a cold cup of tea (`一杯なりとも`)—peak mountain bliss.",
          },
        ],
      },
      {
        id: "n1-203-naritomo-kurainomonoda",
        heading: "3. 〜なりとも & 〜くらいのものだ — Modest Minimums & Emphatic 'Only'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, shrink the scale all the way down to **humble minimums**:",
              "**`Noun / Quantity + なりとも`** (`なりとも`) is the refined, formal equivalent of `〜だけでも`: **'even just a little / at least X'**. It often appears in polite requests, heartfelt wishes, or modest hopes: `少しでもお力になれれば` → **`わずかばかりなりともお役に立てれば幸いです`** ('I would be honored if I could be of even the slightest help') or `一日なりとも早く回復してほしい` ('I hope they recover even a single day sooner').",
              "**`Noun / Plain form + くらいのものだ`** (`くらいのものだ`, also **`ぐらいのものだ`**) means **'is about the only thing / nothing more than X'**. It minimizes a list down to one modest exception: `この町で有名なのは、古いお城くらいのものだ` ('About the only famous thing in this town is the old castle') or `休日にすることといえば、散歩するくらいのものだ` ('All I really do on my days off is go for a walk').",
            ],
          },
          {
            type: "examples",
            title: "Modest minimums & single exceptions",
            items: [
              {
                jp: "忙しいとは思いますが、一言なりとも連絡をもらえると安心します。",
                markup:
                  "{忙|いそが}しいとは{思|おも}いますが、{一言|ひとこと}なりとも{連絡|れんらく}をもらえると{安心|あんしん}します。",
                en: "I know you're busy, yet I'd feel relieved if you could send even just a single word.",
                literal: "Though I think you're busy, if I receive even one word of contact I am relieved.",
              },
              {
                jp: "最近ゆっくり話せたのは、週末に健司さんの店で会ったときくらいのものだ。",
                markup:
                  "{最近|さいきん}ゆっくり{話|はな}せたのは、{週末|しゅうまつ}に{健司|けんじ}さんの{店|みせ}で{会|あ}ったときくらいのものだ。",
                en: "About the only time we've been able to chat leisurely lately was when we met at Kenji-san's café on the weekend.",
                literal:
                  "Recently being able to talk leisurely is about-the-only-thing of when we met at Kenji-san's shop.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜からある for Small, Unimpressive Numbers!",
            wrong: {
              jp: "駅の近くにある、高さ二メートルからある自動販売機。",
              markup: "{駅|えき}の{近|ちか}くにある、{高|たか}さ{二|に}メートルからある{自動販売機|じどうはんばいき}。",
              literal: "An impressively towering vending machine over 2 meters tall (too ordinary!).",
            },
            right: {
              jp: "山のふもとにある、高さ三十メートルからある大木。",
              markup: "{山|やま}のふもとにある、{高|たか}さ{三十|さんじゅう}メートルからある{大木|たいぼく}。",
              en: "A giant tree over thirty meters tall at the foot of the mountain.",
            },
            explanation:
              "**`〜からある / からする / からの`** always expresses **awe at an impressively large scale**—never ordinary small measurements!",
          },
          {
            type: "scene",
            title: "Kenji-san's Brewing Style",
            location: "Kenji-san's café, Sunday evening",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さんのコーヒーの淹れっぷり、何度見てもプロ並み……いや、本物のプロですよね！",
                markup:
                  "{健司|けんじ}さんのコーヒーの{淹|い}れっぷり、{何度|なんど}{見|み}てもプロ{並|な}み……いや、{本物|ほんもの}のプロですよね！",
                en: "Kenji-san's coffee-pouring style looks on par with a pro every time—wait, you *are* a real pro!",
              },
              {
                speaker: "Kenji-san",
                jp: "ははは、ありがとう。僕なりに毎日豆と向き合ってるだけだよ。",
                markup: "ははは、ありがとう。{僕|ぼく}なりに{毎日|まいにち}{豆|まめ}と{向|む}き{合|あ}ってるだけだよ。",
                en: "Hahaha, thanks. I'm just facing the beans in my own way every day.",
              },
              {
                speaker: "Mika",
                jp: "レオも最近、日本語の使いっぷりがすっかり自然になったよね。",
                markup:
                  "レオも{最近|さいきん}、{日本語|にほんご}の{使|つか}いっぷりがすっかり{自然|しぜん}になったよね。",
                en: "Leo, your way of using Japanese has become completely natural lately too!",
              },
            ],
            punchline: "Even Leo's compliment (`プロ並み` → `本物のプロ`) got a laugh from Kenji-san.",
          },
        ],
      },
      {
        id: "n1-203-comparison",
        heading: "4. Measuring Quality, Style & Scale at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "From humble minimums to towering giants, this lesson gives you N1's complete measuring tape. Use **`〜なりに`** for 'in one's own way', **`〜並み`** for 'on par with a benchmark', and **`〜ぶり / っぷり`** for someone's distinctive style or performance.",
              "For **eye-popping large numbers**, match the noun category: **`からある`** (size/weight), **`からする`** (price), and **`からの`** (crowds). And for **modest minimums**, use **`〜なりとも`** ('even just a little') and **`〜くらいのものだ`** ('about the only thing'). Keep that scale from tiny to huge in mind, and every N1 measurement question becomes effortless. Notice also how `なりに` and `並み` reveal the speaker's attitude toward standards: `私なりに` is humble and personal ('doing my best at my own level without claiming perfection'), whereas `プロ並み` or `真夏並み` benchmarks something directly against a high external standard. Similarly, `ぶり / っぷり` lets you admire someone's distinctive flair—how they brew coffee, deliver a presentation, or enjoy a meal—turning an ordinary verb into a vivid snapshot of personality. And when you encounter `からある`, `からする`, or `からの` in news articles or travel writing, remember that the speaker is always emphasizing sheer, eye-popping scale, while `なりとも` and `くらいのものだ` zoom all the way down to modest minimums and single exceptions. Keep listening for `〜っぷり` in food shows and `〜からある` in travel documentaries—they are two of the most colorful, expressive N1 patterns in everyday Japanese media. On the exam, remember the quick three-way split for impressive scale: `からある` for physical dimensions and weight, `からする` for eye-popping prices, and `からの` right before a crowd noun (`一万人からの観客`). Combine that with modest `なりとも` and `くらいのものだ`, and you have complete mastery of Japanese measurement from tiny to colossal. Remember too that `なりに` is one of the warmest, most natural ways to speak humbly about your own effort in Japanese interviews or team check-ins (`自分なりに全力を尽くしました`, 'I gave it my all in my own way'), while `並み` gives you instant journalistic clarity whenever you want to compare weather, skill, or prices against a familiar benchmark in essays, news reports, or everyday conversation across Japan.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "N1 Measuring Tape Cheat Sheet",
            body: "• **In one's own way** → `〜なりに / なりの`\n• **On par with X** → `Noun + 並み(の / に)`\n• **Distinctive manner / style** → `Verb ます-stem + ぶり / っぷり`\n• **Impressive large scale** → `からある` (size) / `からする` (price) / `からの` (crowd)\n• **Even just a little (formal)** → `〜なりとも`\n• **About the only thing** → `〜くらいのものだ`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "なりに",
        reading: "なりに",
        meaning: "in one's own way / proportionate to",
        note: "Also なりの + Noun (私なりに, 子どもなりの).",
      },
      {
        word: "並み",
        reading: "なみ",
        meaning: "on par with / equal to the level of",
        note: "プロ並み, 真夏並み, 人並み.",
      },
      {
        word: "っぷり",
        reading: "っぷり",
        meaning: "manner / style / impressive way of doing",
        note: "Lively variant of ぶり (食べっぷり, 話しっぷり, 淹れっぷり).",
      },
      {
        word: "からある",
        reading: "からある",
        meaning: "over / at least (impressive size/weight)",
        note: "Price uses からする; crowds use からの.",
      },
      {
        word: "なりとも",
        reading: "なりとも",
        meaning: "even just a little / at least (formal)",
        note: "一言なりとも, 少しでも → わずかばかりなりとも.",
      },
      {
        word: "くらいのものだ",
        reading: "くらいのものだ",
        meaning: "is about the only thing / nothing more than",
        note: "Minimizes a set down to one modest exception.",
      },
      {
        word: "圧巻",
        reading: "あっかん",
        meaning: "breathtaking highlight / masterpiece",
        note: "Great N1 noun for awe-inspiring sights.",
      },
      {
        word: "樹齢",
        reading: "じゅれい",
        meaning: "age of a tree",
        note: "Classic partner of 三十メートルからある杉の木.",
      },
    ],
    miniChecks: [
      {
        id: "n1-203-check-1",
        prompt: "Fill in the blank: 会場には五万人（　）観客が詰めかけた。",
        choices: ["からある", "からする", "からの", "なりとも"],
        answerIndex: 2,
        explanation:
          "**`Number + からの + Noun`** is used for **impressively large crowds of people** (`五万人からの観客`).",
      },
      {
        id: "n1-203-check-2",
        prompt: "Fill in the blank: 彼はアマチュアだが、（　）の技術を持っている。",
        choices: ["プロ並み", "プロなりとも", "プロからある", "プロくらいのもの"],
        answerIndex: 0,
        explanation: "**`プロ並み`** means **'on par with a professional'**.",
      },
      {
        id: "n1-203-check-3",
        prompt: "Fill in the blank: 少しでもいいので、一日（　）早く結果を知りたい。",
        choices: ["からある", "なりとも", "並みに", "っぷり"],
        answerIndex: 1,
        explanation: "**`一日なりとも`** means **'even just a single day'**—formal modest minimum.",
      },
      {
        id: "n1-203-check-4",
        prompt: "What does 「この辺りで夜遅くまで開いているのは、コンビニくらいのものだ」 mean?",
        choices: [
          "Every shop around here stays open late.",
          "About the only thing open late around here is the convenience store.",
          "The convenience store is on par with a department store.",
          "There are over ten convenience stores around here.",
        ],
        answerIndex: 1,
        explanation: "**`〜くらいのものだ`** means **'is about the only thing'**.",
      },
    ],
    takeaway:
      "Measure quality, style, and scale with N1 flair: **`なりに`** (in one's own way), **`並み`** (on par with), **`ぶり / っぷり`** (distinctive style), **`からある / からする / からの`** (impressive large scale), **`なりとも`** (even a little), and **`くらいのものだ`** (about the only thing).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast からある, からする, and からの",
        reason: "Lock in which impressive-scale suffix matches size, price, and crowds.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 style & scale nouns (圧巻・樹齢・腕前)",
        reason: "Pair vivid nouns with 並み and っぷり.",
      },
    ],
  },

  "stance-adverbs-aete-annojou": {
    slug: "stance-adverbs-aete-annojou",
    hook: {
      setting:
        "Monday evening; Leo dares to order the mystery chef's special, insists on paying his share, and watches it rain just as feared",
      text: "Five powerhouse N1 adverbs can transform the entire emotional angle of a sentence before the verb even arrives: **daring to** take the bold path (**`敢えて`**), sticking strictly to a principle **to the very end** (**`あくまでも`**), watching a predicted twist happen **just as expected** (**`案の定`**), empathizing warmly with **'how X you must feel!'** (**`さぞ`**), and spotlighting what matters **above all** (**`とりわけ`**).",
    },
    sections: [
      {
        id: "n1-204-aete-akumademo",
        heading: "1. 敢えて & あくまでも — 'Daring To / Deliberately' vs. 'Strictly / To the End'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two adverbs of **strong, deliberate willpower**:",
              "**`敢えて`** (`あえて`) means **'daring to / deliberately choosing to (even though it is risky, unconventional, or unnecessary)'**. Picture someone choosing the hard road on purpose: `簡単な方法もあったが、敢えて難しい課題に挑戦した` ('There was an easy way, yet I deliberately took on the tough challenge') or `敢えて言わせてもらえば` ('If I may dare to say so...'). Notice the quiet courage or intentionality—you never use `敢えて` for an accident!",
              "**`あくまでも`** (`飽くまでも`, also `あくまで`) has two high-frequency N1 uses. First, **'persistently / to the very end'**: `彼はあくまでも自分の主張を曲げなかった` ('He refused to bend his stance to the very end'). Second, **'strictly / purely (limiting scope)'**: `これはあくまでも私個人の意見です` ('This is strictly my personal opinion'). That second use is pure gold in Japanese business meetings and essays!",
            ],
          },
          {
            type: "examples",
            title: "Deliberate choices (敢えて) & firm boundaries (あくまでも)",
            items: [
              {
                jp: "無難なメニューもあったが、レオは敢えて「店主の謎スペシャル」を注文した。",
                markup:
                  "{無難|ぶなん}なメニューもあったが、レオは{敢|あ}えて「{店主|てんしゅ}の{謎|なぞ}スペシャル」を{注文|ちゅうもん}した。",
                en: "There were safe menu items too, yet Leo deliberately dared to order the 'Chef's Mystery Special.'",
                literal: "Though safe menus existed, Leo daringly ordered the 'Chef's Mystery Special'.",
              },
              {
                jp: "今回の提案はあくまでも試案ですので、皆さんの率直なご意見を伺いたいです。",
                markup:
                  "{今回|こんかい}の{提案|ていあん}はあくまでも{試案|しあん}ですので、{皆|みな}さんの{率直|そっちょく}なご{意見|いけん}を{伺|うかが}いたいです。",
                en: "This proposal is strictly a tentative draft, so I'd love to hear everyone's candid feedback.",
                literal: "Because this proposal is strictly a tentative plan, I want to humbly hear frank opinions.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-204-annojou-sazo-toriwake",
        heading: "2. 案の定・さぞ・とりわけ — 'Just As Expected', Warm Empathy & 'Above All'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet three adverbs that bring **prediction, empathy, and sharp focus** to your Japanese:",
              "**`案の定`** (`あんのじょう`) means **'just as I feared / just as expected'**—and it almost always introduces a **slightly unwelcome or wryly predictable outcome** that actually happened: `傘を持たずに出かけたら、案の定雨が降ってきた` ('I went out without an umbrella, and sure enough, it started raining!').",
              "**`さぞ`** (`さぞ`, often **`さぞ〜だろう / でしょう`**) expresses **warm, imaginative empathy** for someone else's intense feeling: **'how X you must be! / I can only imagine how X...'**: `長時間のフライトで、さぞお疲れでしょう` ('After such a long flight, you must be exhausted!') or `合格を知ったら、ご両親もさぞ喜ばれるでしょう` ('When they hear you passed, your parents will surely be thrilled!').",
              "**`とりわけ`** (`取り分け`) is the sleek, formal cousin of `特に`: **'especially / above all / in particular'**. It shines in essays, reviews, and speeches: `日本の四季は美しいが、とりわけ秋の紅葉が素晴らしい` ('Japan's four seasons are beautiful, and above all the autumn foliage is magnificent').",
            ],
          },
          {
            type: "examples",
            title: "Prediction, empathy & spotlight",
            items: [
              {
                jp: "前の晩に夜更かししたので、案の定翌朝は寝坊してしまった。",
                markup:
                  "{前|まえ}の{晩|ばん}に{夜更|よふ}かししたので、{案|あん}の{定|じょう}{翌朝|よくあさ}は{寝坊|ねぼう}してしまった。",
                en: "Because I stayed up late the night before, sure enough I overslept the next morning.",
                literal: "Because I stayed up late the previous night, just-as-expected next morning I overslept.",
              },
              {
                jp: "初めての海外赴任ですから、さぞ心細いことと思います。",
                markup:
                  "{初|はじ}めての{海外赴任|かいがいふにん}ですから、さぞ{心細|こころぼそ}いことと{思|おも}います。",
                en: "Since it's your first overseas posting, I can imagine how anxious you must feel.",
                literal: "Because it's a first overseas assignment, I think it must surely be lonely/anxious.",
              },
              {
                jp: "どの講演も興味深かったが、とりわけ環境問題に関する発表が印象に残った。",
                markup:
                  "どの{講演|こうえん}も{興味深|きょうみぶか}かったが、とりわけ{環境問題|かんきょうもんだい}に{関|かん}する{発表|はっぴょう}が{印象|いんしょう}に{残|のこ}った。",
                en: "Every lecture was fascinating, and above all the presentation on environmental issues left an impression.",
                literal:
                  "Every lecture was interesting, and especially the presentation on environmental issues stayed in memory.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Mystery Special & the Sudden Shower",
            location: "Neighborhood bistro, Monday 7:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "今日は敢えて「店主の謎スペシャル」にしてみたよ！……おおっ、激辛麻婆豆腐だ！",
                markup:
                  "{今日|きょう}は{敢|あ}えて「{店主|てんしゅ}の{謎|なぞ}スペシャル」にしてみたよ！……おおっ、{激辛麻婆豆腐|げきからまーぼーどうふ}だ！",
                en: "Today I dared to go with the 'Chef's Mystery Special'! ...Whoa, it's super-spicy mapo tofu!",
              },
              {
                speaker: "Mika",
                jp: "あはは、辛いもの好きのレオには大当たりだね！あ、お会計は割り勘にしようよ。",
                markup:
                  "あはは、{辛|から}いもの{好|ず}きのレオには{大当|おおあ}たりだね！あ、お{会計|かいけい}は{割|わ}り{勘|かん}にしようよ。",
                en: "Haha, huge jackpot for a spice-lover like you! Oh, let's split the bill.",
              },
              {
                speaker: "Leo",
                jp: "いや、先週ミカにおごってもらったから、今日はあくまでも僕が出すよ！",
                markup:
                  "いや、{先週|せんしゅう}ミカにおごってもらったから、{今日|きょう}はあくまでも{僕|ぼく}が{出|だ}すよ！",
                en: "No, you treated me last week, so today I'm strictly insisting on paying!",
              },
              {
                speaker: "Mika",
                jp: "ありがとう！……あっ、外見て！傘置いてきたら案の定土砂降りだよ！",
                markup:
                  "ありがとう！……あっ、{外見|そとみ}て！{傘|かさ}{置|お}いてきたら{案|あん}の{定|じょう}{土砂降|どしゃぶ}りだよ！",
                en: "Thanks! ...Oh, look outside! We left our umbrellas behind and, sure enough, it's pouring!",
              },
            ],
            punchline:
              "Leo won the bill battle (`あくまでも`), and the Tokyo weather won the umbrella battle (`案の定`).",
          },
        ],
      },
      {
        id: "n1-204-pitfall-scene",
        heading: "3. Register Pitfalls & Combining Stance Adverbs",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch two classic JLPT N1 traps with these adverbs. First, **`さぞ`** is strictly for **imagining *someone else's* feelings** (`さぞお疲れでしょう`, 'you must be tired')—never use `さぞ` for your own feelings (`私はさぞ嬉しい` is ungrammatical because you don't need to *guess* how you yourself feel!). Second, **`案の定`** only describes **an actual past event that matched a prior prediction**—never use it for a future guess or a hopeful wish.",
              "When you combine these five adverbs naturally, your Japanese gains instant emotional depth and analytical clarity. Notice how `とりわけ` elevates a recommendation, `敢えて` highlights bold originality, and `あくまでも` sets polite, professional boundaries in any meeting.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use さぞ for Your Own Feelings!",
            wrong: {
              jp: "試験に合格して、私はさぞ嬉しい。",
              markup: "{試験|しけん}に{合格|ごうかく}して、{私|わたし}はさぞ{嬉|うれ}しい。",
              literal: "Having passed the exam, I must surely be happy (guessing your own feelings!).",
            },
            right: {
              jp: "試験に合格して、ご両親もさぞお喜びでしょう。",
              markup: "{試験|しけん}に{合格|ごうかく}して、ご{両親|りょうしん}もさぞお{喜|よろこ}びでしょう。",
              en: "Having passed the exam, your parents must surely be thrilled!",
            },
            explanation:
              "**`さぞ`** expresses **empathy toward *another person's* feelings** (`さぞ〜だろう / でしょう`)—never your own!",
          },
          {
            type: "scene",
            title: "Checking In on Sato-san",
            location: "Office pantry, Tuesday morning",
            lines: [
              {
                speaker: "Leo",
                jp: "佐藤さん、大型プロジェクトの納品お疲れさまでした！連日の残業で、さぞお疲れでしょう。",
                markup:
                  "{佐藤|さとう}さん、{大型|おおがた}プロジェクトの{納品|のうひん}お{疲|つか}れさまでした！{連日|れんじつ}の{残業|ざんぎょう}で、さぞお{疲|つか}れでしょう。",
                en: "Sato-san, great work delivering the big project! With overtime every day, you must be exhausted.",
              },
              {
                speaker: "Sato-san",
                jp: "ありがとうレオ君！どの工程も大変だったけど、とりわけ最後のテストが一番緊張したよ。",
                markup:
                  "ありがとうレオ{君|くん}！どの{工程|こうてい}も{大変|たいへん}だったけど、とりわけ{最後|さいご}のテストが{一番緊張|いちばんきんちょう}したよ。",
                en: "Thanks, Leo! Every phase was tough, and above all the final test was the most nerve-wracking.",
              },
              {
                speaker: "Leo",
                jp: "本当にすごいです。今日はぜひゆっくり休んでくださいね！",
                markup: "{本当|ほんとう}にすごいです。{今日|きょう}はぜひゆっくり{休|やす}んでくださいね！",
                en: "That's truly amazing. Please get plenty of rest today!",
              },
            ],
            punchline: "One warm さぞお疲れでしょう goes further than ten generic emails.",
          },
        ],
      },
      {
        id: "n1-204-comparison",
        heading: "4. Five High-Impact N1 Stance Adverbs at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Adverbs are the secret steering wheel of JLPT N1 sentences: read the adverb at the start of a sentence, and you already know where the verb is going! **`敢えて`** signals a bold, deliberate choice against the grain. **`あくまでも`** signals unwavering persistence or a strict scope boundary (`あくまでも試案`).",
              "**`案の定`** signals a wry 'just as I feared/expected' outcome that actually happened. **`さぞ`** signals warm empathy for someone else's feelings (`さぞ〜でしょう`). And **`とりわけ`** spotlights the #1 standout item in a formal, polished way. Master these five steering-wheel adverbs, and you will read N1 essays and dialogues with effortless anticipation. A great exam strategy is to train your eye to link each adverb directly to its natural sentence ending: `敢えて` predicts a bold, intentional verb choice (`敢えて挑戦する`, `敢えて言わない`); `あくまでも` predicts either unwavering persistence (`主張を曲げない`) or a strict scope disclaimer (`試案にすぎない`); `案の定` predicts a past-tense mishap or confirmation (`寝坊してしまった`); `さぞ` predicts an empathetic conjecture about someone else (`お疲れでしょう`, `お喜びでしょう`); and `とりわけ` predicts a standout highlight (`印象に残った`). Once those adverb-to-ending pairs become automatic, you can predict the core meaning of complex JLPT N1 sentences halfway through reading them. And in real workplace life, slipping a warm `さぞお疲れでしょう` or a diplomatic `あくまでも試案ですが` into your Japanese immediately signals mature, empathetic N1 fluency. Notice too how `敢えて` and `とりわけ` elevate written essays: `敢えて` shows that an author is making a deliberate, thoughtful counterpoint, while `とりわけ` guides the reader's eye straight to the most compelling piece of evidence in a paragraph. Keep all five adverbs at the front of your toolkit, and both your reading speed and your spoken polish will jump noticeably. Remember the two exam-day guardrails as well: `さぞ` is strictly for empathizing with *someone else's* feelings (`さぞお疲れでしょう`), never your own, and `案の定` always looks backward at a real past outcome that matched your prior fear or expectation—keep those two rules sharp and these five adverbs are guaranteed points. Even beyond the exam, pay attention to how native speakers weave `敢えて`, `あくまでも`, and `とりわけ` into presentations, book reviews, and everyday conversations: `敢えて` adds quiet confidence when you defend an unconventional choice, `あくまでも` prevents misunderstandings by clarifying that a number or proposal is strictly a draft or personal view, and `とりわけ` gives your recommendations effortless polish without sounding repetitive. Combine them with `案の定` for wry storytelling and `さぞ` for heartfelt empathy, and your Japanese will carry unmistakable N1 poise and warmth in every single room. Try using at least one of these five adverbs in your next journal entry or conversation to lock in their natural rhythm and register for good.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Stance Adverb Cheat Sheet",
            body: "• **Deliberately / daring to** → `敢えて`\n• **Persistently / strictly** → `あくまでも`\n• **Just as feared / expected (past)** → `案の定`\n• **Surely / how X you must feel (others only)** → `さぞ〜だろう / でしょう`\n• **Especially / above all (formal)** → `とりわけ`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "敢えて",
        reading: "あえて",
        meaning: "daring to / deliberately (against the grain)",
        note: "Highlights intentional, bold, or unconventional choice.",
      },
      {
        word: "あくまでも",
        reading: "あくまでも",
        meaning: "persistently to the end / strictly (limiting scope)",
        note: "あくまでも個人の意見 ('strictly a personal opinion').",
      },
      {
        word: "案の定",
        reading: "あんのじょう",
        meaning: "just as expected / sure enough (often negative)",
        note: "Used for an actual past result matching a prior fear/prediction.",
      },
      {
        word: "さぞ",
        reading: "さぞ",
        meaning: "surely / how X you must feel (warm empathy)",
        note: "Pairs with だろう / でしょう for someone else's feelings only.",
      },
      {
        word: "とりわけ",
        reading: "とりわけ",
        meaning: "especially / above all / in particular",
        note: "Formal, polished counterpart of 特に.",
      },
      {
        word: "試案",
        reading: "しあん",
        meaning: "tentative plan / draft proposal",
        note: "Classic business partner of あくまでも.",
      },
      {
        word: "無難",
        reading: "ぶなん",
        meaning: "safe / playing it safe / uncontroversial",
        note: "Often contrasted with 敢えて.",
      },
      {
        word: "率直",
        reading: "そっちょく",
        meaning: "frank / candid / straightforward",
        note: "Useful N1 な-adjective for workplace feedback.",
      },
    ],
    miniChecks: [
      {
        id: "n1-204-check-1",
        prompt: "Fill in the blank: 反対意見も多いが、ここは（　）新しい挑戦を選びたい。",
        choices: ["案の定", "敢えて", "さぞ", "とりわけ"],
        answerIndex: 1,
        explanation:
          "**`敢えて`** means **'daring to / deliberately choosing'** even in the face of opposition or difficulty.",
      },
      {
        id: "n1-204-check-2",
        prompt: "Fill in the blank: この数値は（　）参考値ですので、最終結果とは異なる場合があります。",
        choices: ["あくまでも", "案の定", "さぞ", "敢えて"],
        answerIndex: 0,
        explanation: "**`あくまでも`** strictly limits scope (`あくまでも参考値`, 'strictly a reference figure').",
      },
      {
        id: "n1-204-check-3",
        prompt: "Fill in the blank: 天気予報を見ずに洗濯物を干したら、（　）夕立に降られた。",
        choices: ["さぞ", "案の定", "とりわけ", "敢えて"],
        answerIndex: 1,
        explanation: "**`案の定`** means **'just as expected / sure enough'** when a predictable mishap occurs.",
      },
      {
        id: "n1-204-check-4",
        prompt: "Fill in the blank: 長い入院生活で、（　）ご心配のことと存じます。",
        choices: ["案の定", "敢えて", "さぞ", "あくまでも"],
        answerIndex: 2,
        explanation:
          "**`さぞ`** expresses **warm empathy** for another person's feelings (`さぞご心配のことと存じます`).",
      },
    ],
    takeaway:
      "Steer every N1 sentence with five high-impact adverbs: **`敢えて`** (daring to), **`あくまでも`** (persistently / strictly), **`案の定`** (just as feared), **`さぞ`** (warm empathy for others), and **`とりわけ`** (above all).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Practice N1 stance adverbs in essays & dialogues",
        reason: "Learn to predict the ending of a Japanese sentence the instant you spot the opening adverb.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill N1 formal adjectives (無難・率直・心細い)",
        reason: "Pair these expressive words with 敢えて, あくまでも, and さぞ.",
      },
    ],
  },
};
