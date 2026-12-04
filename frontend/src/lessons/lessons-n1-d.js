/**
 * JLPT N1 Lessons — Batch 4 (Lessons 169–172).
 *
 * Covers:
 * - Lesson 169: What Else Could It Be? Rhetorical Force (でなくてなんだろう・ではあるまいか・ではあるまいし・にもほどがある)
 * - Lesson 170: Utmost Extremes (極まる・極まりない・の至り・の極み・限りだ)
 * - Lesson 171: Beyond Words & Endless (ことこの上ない・といったらない・のなんのって・なんという・切りがない)
 * - Lesson 172: One of a Kind & Unmatched (ならでは・きっての・をおいて〜ない・にも増して・とは比べものにならない)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "rhetorical-certainty-n1": {
    slug: "rhetorical-certainty-n1",
    hook: {
      setting:
        "Tokyo Office Conference Room & Kichijōji Izakaya · Thursday afternoon · Daiki showing up 45 minutes late claiming 'his alarm felt tired'—and Mika unleashing N1's sharpest rhetorical punch",
      text: "Sometimes a plain statement just doesn't have enough voltage. When Daiki strolled into a Saturday meetup forty-five minutes late claiming his alarm clock had 'lost motivation,' Mika didn't just say 'you're late!' She reached straight for JLPT N1's rhetorical heavy artillery: 'You're not a little kid (`子供ではあるまいし`)!' 'There is a limit to being late (`遅刻するにもほどがある`)!' And when Leo tried to defend him, Mika raised an eyebrow: 'If that isn't a classic excuse, what else could it be (`言い訳でなくてなんだろう`)?' 'Isn't it about time you bought a louder alarm (`買い替える時期ではあるまいか`)?' Four razor-sharp rhetorical patterns that give Japanese essays, speeches, and debates unforgettable punch!",
    },
    sections: [
      {
        id: "denakute-nandarou-dewa-arumaika",
        heading: "1. Rhetorical Certainty & Literary Persuasion: 〜でなくてなんだろう and 〜ではあるまいか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, we use rhetorical questions to make a point ten times stronger than a flat assertion: 'If that isn't love, what is?' Japanese does the exact same thing with **`Noun + でなくてなんだろう`** (`でなくてなんだろう` / polite **`でなくてなんでしょう`**) — literally 'if it is not X, what on earth could it be?!' It declares with **100% passionate certainty** that something is undeniably X: `これだけ苦労して掴んだ勝利を、努力の結晶でなくてなんだろう` (if a victory won through this much hardship isn't the fruit of hard work, what else could it be?); `困っている仲間を助けることこそ、友情でなくてなんだろう` (helping a friend in trouble—what else could that be but true friendship?).",
              "Notice how **`でなくてなんだろう`** almost always appears at the **climax of a speech, essay, or impassioned argument**. Because it is a rhetorical question, nobody answers 'Hmm, maybe it's Tuesday?'—it invites the audience to nod in total agreement!",
              "Right beside it sits a softer, more intellectual rhetorical question beloved by Japanese newspaper columnists and university lecturers: **`Plain Form / Noun + ではあるまいか`** (`ではあるまいか` / **`〜のではあるまいか`**, spoken equivalent of `〜ではないだろうか`)! Literally 'might it not be that...?', it translates smoothly as **'isn't it likely that...? / could it not be that...?'** Instead of barking an opinion bluntly, an essayist writes: `この現象の裏には、現代社会特有の孤独があるのではあるまいか` (behind this phenomenon, might there not lie a loneliness unique to modern society?). It sounds thoughtful, persuasive, and unmistakably N1!",
              "Keep the tone contrast crystal clear: **`でなくてなんだろう`** is a **bold, emotional exclamation** ('What else could it possibly be?!'), whereas **`ではあるまいか`** is a **composed, scholarly hypothesis** ('Might it not be the case that...?'). Learning to spot both instantly tells you whether a Japanese author is pounding the podium or gently leading you to a conclusion.",
            ],
          },
          {
            type: "examples",
            title: "Passionate Exclamations & Thoughtful Hypotheses",
            items: [
              {
                jp: "十年もの間、毎日欠かさず練習を続けた結果だ。これを実力でなくてなんだろう。",
                markup:
                  "{十年|じゅうねん}もの{間|あいだ}、{毎日|まいにち}{欠|か}かさず{練習|れんしゅう}を{続|つづ}けた{結果|けっか}だ。これを{実力|じつりょく}でなくてなんだろう。",
                en: "It's the result of practicing every single day without fail for ten years. If this isn't true skill, what else could it be?",
                literal:
                  "Ten-years-long period, every-day without-fail practice continued result is. This true-ability not-being what-would-it-be?",
              },
              {
                jp: "見知らぬ旅人に傘を差し出す優しさこそ、この街の魅力でなくてなんでしょう。",
                markup:
                  "{見知|みし}らぬ{旅人|たびびと}に{傘|かさ}を{差|さ}し{出|だ}す{優|やさ}しさこそ、この{街|まち}の{魅力|みりょく}でなくてなんでしょう。",
                en: "The kindness of offering an umbrella to a stranger—what else could that be but the true charm of this town?",
                literal:
                  "Unknown traveler to umbrella offering kindness indeed, this town's charm not-being what-could-it-be?",
              },
              {
                jp: "若者の読書離れが進む背景には、スマートフォンの普及があるのではあるまいか。",
                markup:
                  "{若者|わかもの}の{読書離|どくしょばな}れが{進|すす}む{背景|はいけい}には、スマートフォンの{普及|ふきゅう}があるのではあるまいか。",
                en: "Behind the decline in reading among young people, might there not be the widespread adoption of smartphones?",
                literal: "Youth's reading-decline advances background in, smartphone spread exists might-it-not-be?",
              },
              {
                jp: "今こそ働き方そのものを根本から見直す時期ではあるまいか。",
                markup:
                  "{今|いま}こそ{働|はたら}き{方|かた}そのものを{根本|こんぽん}から{見直|みなお}す{時期|じき}ではあるまいか。",
                en: "Isn't right now the very time to rethink our way of working from the ground up?",
                literal: "Now indeed work-style itself root-from rethink timing might-it-not-be?",
              },
            ],
          },
        ],
      },
      {
        id: "dewa-arumaishi-nimo-hodogaaru",
        heading: "2. Sharp Rebukes & 'There's a Limit!': 〜ではあるまいし and 〜にもほどがある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now shift from the editorial desk straight into lively, unfiltered Japanese rebukes! Meet two of the punchiest N1 expressions you will ever hear in dramas, anime, and candid office talks: **`Noun + ではあるまいし`** (`ではあるまいし` / spoken **`じゃあるまいし`**) and **`Verb-dict / Noun + にもほどがある`** (`にもほどがある`)!",
              "**`Noun + ではあるまいし`** means **'you're NOT X (so why on earth are you acting like it?!)'** Notice the tiny particle **`し`** at the end—that single syllable transforms scholarly `ではあるまいか` ('isn't it...?') into a sharp, exasperated contrast! Look at the classics: **`子供じゃあるまいし`** ('You're not a child, so stop sulking!'), **`初心者ではあるまいし`** ('You're not a rookie anymore, so how did you make that mistake?!'), **`幽霊じゃあるまいし`** ('It's not a ghost—what are you so scared of?!'). It ALWAYS highlights a mismatch between who someone actually is and how absurdly they are behaving.",
              "**`Verb-dict / Noun + にもほどがある`** literally means 'even for X, there is a proper limit (`程`)'—so it translates vividly as **'there's a limit to X! / that's going way too far!'** You use it when someone's rudeness, laziness, joking, or lateness crosses every reasonable boundary: **`冗談にもほどがある`** ('There's a limit to joking—that's not funny anymore!'), **`遅刻するにもほどがある`** ('There's a limit to being late!'), **`無責任にもほどがある`** ('That's irresponsibly crossing the line!').",
              "Watch how naturally these two pair together in real Japanese speech: you open with **`子供じゃあるまいし`** to remind someone of their actual standing, and land the punchline with **`遅刻するにもほどがある`** to declare they've crossed the line. Just remember: because both carry real heat, save them for close friends, dramatic fiction, or serious moments—never drop `部長じゃあるまいし` in a polite client meeting!",
            ],
          },
          {
            type: "examples",
            title: "Calling Out Absurd Excuses & Crossing the Line",
            items: [
              {
                jp: "もう小学生じゃあるまいし、嫌いな野菜を皿の端によけるのはやめなよ。",
                markup:
                  "もう{小学生|しょうがくせい}じゃあるまいし、{嫌|きら}いな{野菜|やさい}を{皿|さら}の{端|はし}によけるのはやめなよ。",
                en: "You're not an elementary schooler anymore—stop pushing the veggies you dislike to the edge of your plate!",
                literal: "Already elementary-schooler not-being-since, disliked vegetables plate edge to-pushing stop!",
              },
              {
                jp: "入社一年目の新人ではあるまいし、基本の報連相くらい徹底してほしい。",
                markup:
                  "{入社一年目|にゅうしゃいちねんめ}の{新人|しんじん}ではあるまいし、{基本|きほん}の{報連相|ほうれんそう}くらい{徹底|てってい}してほしい。",
                en: "You're not a first-year rookie anymore—I want you to at least stick to basic reporting and communication.",
                literal: "First-year rookie not-being-since, basic report-contact-consult at-least enforce want.",
              },
              {
                jp: "待ち合わせに一時間も遅れて連絡もしないなんて、非常識にもほどがある！",
                markup:
                  "{待|ま}ち{合|あ}わせに{一時間|いちじかん}も{遅|おく}れて{連絡|れんらく}もしないなんて、{非常識|ひじょうしき}にもほどがある！",
                en: "Being a full hour late to a meetup without even texting—there's a limit to being inconsiderate!",
                literal:
                  "Meetup to one-hour-even late-being contact even-not-doing, lack-of-common-sense to-also limit-exists!",
              },
              {
                jp: "人の大事な発表資料を勝手に書き換えるなんて、冗談にもほどがあるよ。",
                markup:
                  "{人|ひと}の{大事|だいじ}な{発表資料|はっぴょうしりょう}を{勝手|かって}に{書|か}き{換|か}えるなんて、{冗談|じょうだん}にもほどがあるよ。",
                en: "Rewriting someone's important presentation slides without asking—that's taking a joke way too far!",
                literal:
                  "Person's important presentation-slides arbitrarily rewriting such-as, joke to-also limit-exists.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Confuse ではあるまいか (Isn't It?) with ではあるまいし (You're Not X, So...)!",
            wrong: {
              jp: "子供ではあるまいか、そんなことで泣くのはやめなさい。",
              markup: "{子供|こども}ではあるまいか、そんなことで{泣|な}くのはやめなさい。",
              literal: "Might you not be a child? Stop crying over something like that.",
            },
            right: {
              jp: "子供ではあるまいし、そんなことで泣くのはやめなさい。",
              markup: "{子供|こども}ではあるまいし、そんなことで{泣|な}くのはやめなさい。",
              en: "You're not a child, so stop crying over something like that!",
            },
            explanation:
              "One final kana flips the entire meaning: **`ではあるまいか`** (`か` = question) means 'might it not be...?', whereas **`ではあるまいし`** (`し` = reason) means 'you're NOT X, so...!'",
          },
        ],
      },
      {
        id: "late-alarm-scene",
        heading: "3. Story Scene: The Tired Alarm Clock",
        blocks: [
          {
            type: "scene",
            title: "Forty-Five Minutes Late in Kichijōji",
            location: "Kichijōji Station South Exit · Saturday, 11:45 AM",
            lines: [
              {
                speaker: "Daiki",
                jp: "ごめんごめん！いや、今朝うちの目覚まし時計がなんかやる気をなくしててさ……。",
                markup:
                  "ごめんごめん！いや、{今朝|けさ}うちの{目覚|めざ}まし{時計|どけい}がなんかやる{気|き}をなくしててさ……。",
                en: "Sorry, sorry! Well, my alarm clock somehow lost its motivation this morning...",
              },
              {
                speaker: "Mika",
                jp: "ちょっとダイキ！子供じゃあるまいし、目覚まし時計のせいにしないでよ！四十五分も遅刻するにもほどがあるでしょ！",
                markup:
                  "ちょっとダイキ！{子供|こども}じゃあるまいし、{目覚|めざ}まし{時計|どけい}のせいにしないでよ！{四十五分|よんじゅうごふん}も{遅刻|ちこく}するにもほどがあるでしょ！",
                en: "Hold on, Daiki! You're not a little kid—don't blame your alarm clock! Being forty-five minutes late is going way too far!",
              },
              {
                speaker: "Leo",
                jp: "あはは、まあまあ。でもダイキ、そろそろスマホだけじゃなく大音量の目覚まし時計を買う時期ではあるまいか？",
                markup:
                  "あはは、まあまあ。でもダイキ、そろそろスマホだけじゃなく{大音量|だいおんりょう}の{目覚|めざ}まし{時計|どけい}を{買|か}う{時期|じき}ではあるまいか？",
                en: "Ahaha, easy now. Still, Daiki, might it not be time to buy a loud alarm clock instead of relying only on your phone?",
              },
            ],
            punchline:
              "Daiki surrendered immediately and bought everyone's iced coffee—knowing that against Mika's N1 rhetorical combo, resistance was futile.",
          },
        ],
      },
      {
        id: "editorial-club-scene",
        heading: "4. Story Scene: Reading the Sunday Column",
        blocks: [
          {
            type: "scene",
            title: "Coffee & Newspaper Essays",
            location: "Kissaten Kohaku · Sunday, 10:30 AM",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっ、レオ、今日の新聞のコラム読んだか？商店街の職人さんたちの特集だぞ。",
                markup:
                  "おっ、レオ、{今日|きょう}の{新聞|しんぶん}のコラム{読|よ}んだか？{商店街|しょうてんがい}の{職人|しょくにん}さんたちの{特集|とくしゅう}だぞ。",
                en: "Hey Leo, did you read today's newspaper column? It's a feature on the craftspeople in the shopping street!",
              },
              {
                speaker: "Leo",
                jp: "今読んでます！最後の一文、「地域の記憶を次の世代へ手渡すこの営みこそ、街の宝でなくてなんだろう」って、めちゃくちゃカッコいいですね！",
                markup:
                  "{今|いま}{読|よ}んでます！{最後|さいご}の{一文|いちぶん}、「{地域|ちいき}の{記憶|きおく}を{次|つぎ}の{世代|せだい}へ{手渡|てわた}すこの{営|いとな}みこそ、{街|まち}の{宝|たから}でなくてなんだろう」って、めちゃくちゃカッコいいですね！",
                en: "I'm reading it right now! That final line—'This work of handing the community's memories to the next generation—what else could it be but the town's treasure?'—is seriously cool!",
              },
              {
                speaker: "Kenji-san",
                jp: "いい文章だな。効率ばかりを追いかける時代だからこそ、こういう小さな店の価値が見直されているのではあるまいか。",
                markup:
                  "いい{文章|ぶんしょう}だな。{効率|こうりつ}ばかりを{追|お}いかける{時代|じだい}だからこそ、こういう{小|ちい}さな{店|みせ}の{価値|かち}が{見直|みなお}されているのではあるまいか。",
                en: "That's great writing. Precisely because we live in an era chasing pure efficiency, might the value of small shops like ours not be getting rediscovered?",
              },
            ],
            punchline:
              "Kenji-san paused, grinned, and added that `ではあるまいか` always sounds 40% wiser when spoken while polishing a siphon glass.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Rhetorical N1 Power Tools",
            body: "• **N + でなくてなんだろう**: Passionate certainty ('if this isn't X, what else could it be?!').\n• **Plain / N + ではあるまいか**: Thoughtful, literary hypothesis ('might it not be that...?').\n• **N + ではあるまいし / じゃあるまいし**: Sharp rebuke ('you're NOT X, so why act like it?!').\n• **V-dict / N + にもほどがある**: 'There's a limit to X! / going way too far!'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "実力",
        reading: "じつりょく",
        meaning: "true ability; real skill",
        note: "努力の結晶 = fruit of hard work",
      },
      {
        word: "読書離れ",
        reading: "どくしょばなれ",
        meaning: "decline in reading (books)",
        note: "〜離れ = moving away from X",
      },
      {
        word: "報連相",
        reading: "ほうれんそう",
        meaning: "reporting, contacting & consulting",
        note: "Core Japanese workplace acronym",
      },
      {
        word: "非常識",
        reading: "ひじょうしき",
        meaning: "lacking common sense; inconsiderate",
        note: "Top partner for にもほどがある",
      },
      {
        word: "営み",
        reading: "いとなみ",
        meaning: "endeavor; daily work; livelihood (literary)",
        note: "Poetic newspaper/essay noun",
      },
      {
        word: "根本",
        reading: "こんぽん",
        meaning: "root; foundation; very basis",
        note: "根本から見直す = rethink from the ground up",
      },
      { word: "大音量", reading: "だいおんりょう", meaning: "high volume; loud sound", note: "大音量の目覚まし時計" },
      {
        word: "見知らぬ",
        reading: "みしらぬ",
        meaning: "unfamiliar; unknown (stranger)",
        note: "Literary negative modifier of 見知る",
      },
    ],
    miniChecks: [
      {
        id: "n1-169-check-1",
        prompt: "Which sentence uses 〜ではあるまいし accurately?",
        choices: [
          "プロではあるまいし、基礎から丁寧に練習しよう。",
          "もう大人ではあるまいし、少しは自分で責任を取りなさい。",
          "子供ではあるまいし、そんな些細なことで拗ねるのはやめなよ。",
          "明日は雨ではあるまいし、傘を持っていこう。",
        ],
        answerIndex: 2,
        explanation:
          "**`子供ではあるまいし`** ('you're NOT a child, so...') contrasts someone's real status with childish behavior.",
      },
      {
        id: "n1-169-check-2",
        prompt: "Fill in the blank: 真夜中に大音量で音楽を流すなんて、迷惑（　）！",
        choices: ["ではあるまいか", "にもほどがある", "でなくてなんだろう", "ではあるまいし"],
        answerIndex: 1,
        explanation: "**`迷惑にもほどがある`** means 'there's a limit to being a nuisance—that's going way too far!'",
      },
      {
        id: "n1-169-check-3",
        prompt: "What does 「現代人に必要なのは、立ち止まって考える時間ではあるまいか」 express?",
        choices: [
          "Modern people definitely do not need time to think.",
          "A thoughtful literary assertion: 'Isn't what modern people need time to pause and think?'",
          "An angry rebuke against modern people.",
          "A casual invitation to go to a café.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ではあるまいか`** is a poised, literary rhetorical question ('might it not be...?') used to persuade readers thoughtfully.",
      },
      {
        id: "n1-169-check-4",
        prompt: "Choose the best fit for an impassioned climax: ここまで仲間を思いやる気持ちこそ、本当の愛（　）。",
        choices: ["でなくてなんだろう", "にもほどがある", "ではあるまいし", "には当たらない"],
        answerIndex: 0,
        explanation:
          "**`本当の愛でなくてなんだろう`** declares with rhetorical certainty: 'If this isn't true love, what else could it be?!'",
      },
    ],
    takeaway:
      "Master N1's rhetorical punch: assert passionately with **`でなくてなんだろう`**, persuade intellectually with **`ではあるまいか`**, call out mismatched behavior with **`ではあるまいし`**, and draw a firm line with **`にもほどがある`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ではあるまいか vs. ではあるまいし",
        reason: "See how a single ending particle (`か` vs. `し`) completely transforms a classical N1 structure.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice N1 editorial vocabulary",
        reason: "Review 報連相, 非常識, 営み, and 根本 to read Japanese opinion columns effortlessly.",
      },
    ],
  },

  "utmost-extremes-kiwamaru": {
    slug: "utmost-extremes-kiwamaru",
    hook: {
      setting:
        "Tokyo Community Design Awards & Morning Editorial · Friday evening · Contrasting Leo's beaming award-acceptance speech ('utmost honor!' — `光栄の至り`) with an angry safety column ('utterly reckless!' — `危険極まりない`)",
      text: "When Kissaten Kohaku's neighborhood photo project won a local community design prize, Leo watched Kenji-san step up to the microphone and deliver pure ceremonial gold: 'This is the **utmost honor** (`光栄の至り`), and I am **happy beyond measure** (`嬉しい限りです`).' The very next morning, Leo opened the paper to an angry editorial blasting an illegal drone stunt as **'utterly dangerous'** (`危険極まりない`) and **'the height of folly'** (`愚の極み`). Same grammatical superlative peak—opposite ends of the emotional universe! Today we master JLPT N1's five formal superlatives: **`極まる`**, **`極まりない`**, **`の至り`**, **`の極み`**, and **`限りだ`**.",
    },
    sections: [
      {
        id: "kiwamaru-kiwamarinai",
        heading: "1. 'Utterly / Extremely': 〜極まる and 〜極まりない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To dial an evaluation all the way to 11 in formal Japanese, attach **`極まる`** (`きわまる`) or **`極まりない`** (`きわまりない`) directly to the **stem of a `な`-adjective** (`危険`, `失礼`, `不愉快`, `退屈`, `親切`, `遺憾`)! Literally meaning 'reaching the very extreme / having no further bound,' both translate as **'utterly X / exceedingly X / X to the extreme!'**",
              "Notice two super-important JLPT N1 usage habits for **`極まる`** and **`極まりない`**: (1) Although they can occasionally praise (`親切極まりない` — exceedingly kind), in modern Japanese they lean **heavily toward sharp negative criticism or strong indignation**: **`危険極まりない行為`** (an utterly reckless/dangerous act), **`失礼極まりない態度`** (an utterly rude attitude), **`不愉快極まりない`** (exceedingly unpleasant), **`迷惑極まる`** (utterly infuriatingly troublesome!). (2) **`極まりない`** behaves like an **`い`-adjective** (`危険極まりない行為` before a noun; `危険極まりなく` as an adverb), while **`極まる`** is a **verb** (`危険極まる行為`).",
              "Because both pack tremendous formal punch, you will see them all over Japanese newspaper editorials, legal statements, and literary prose—never for mild everyday complaints like `今日のご飯は熱い極まりない` ('Today's rice is hot to the utmost bound!').",
              "Here is a practical tip that makes **`極まる`** and **`極まりない`** effortless to recognize on JLPT N1: look for a formal two-kanji **`な`-adjective** stem right in front of them—words like `危険` (dangerous), `失礼` (rude), `不愉快` (unpleasant), `遺憾` (regrettable), `退屈` (boring), or `親切` (kind). Unlike `い`-adjectives, which never attach to `極まる`, those crisp Sino-Japanese stems fuse directly with `極まる / 極まりない` to deliver the unmistakable ring of a serious editorial, formal protest, or heartfelt official statement.",
              "You will also notice a subtle stylistic preference in modern Japanese writing: **`極まりない`** is slightly more common at the end of a sentence (`失礼極まりない`) and as a noun modifier (`危険極まりない行為`), while **`極まる`** feels especially punchy and literary right before a noun (`退屈極まる会議`, `迷惑極まる話`). Recognizing both instantly tells you the author is not mildly annoyed—they are calling something out at maximum volume with unmistakable editorial authority, dramatic gravity, and serious weight across every single line of prose!",
            ],
          },
          {
            type: "examples",
            title: "Editorial Firepower with 極まる & 極まりない",
            items: [
              {
                jp: "住宅街の上空で無許可のドローンを飛ばすなど、危険極まりない行為だ。",
                markup:
                  "{住宅街|じゅうたくがい}の{上空|じょうくう}で{無許可|むきょか}のドローンを{飛|と}ばすなど、{危険|きけん}{極|きわ}まりない{行為|こうい}だ。",
                en: "Flying an unlicensed drone over a residential neighborhood is an utterly reckless act.",
                literal: "Residential-area sky-above unlicensed drone flying such-as, danger-boundless act is.",
              },
              {
                jp: "約束をすっぽかしておいて謝罪の一言もないとは、失礼極まりない。",
                markup:
                  "{約束|やくそく}をすっぽかしておいて{謝罪|しゃざい}の{一言|ひとこと}もないとは、{失礼|しつれい}{極|きわ}まりない。",
                en: "Standing someone up without even a single word of apology is utterly rude.",
                literal: "Appointment standing-up-leaving apology one-word-even not-having, rudeness-boundless.",
              },
              {
                jp: "説明が二時間も同じ話の繰り返しで、正直なところ退屈極まる会議だった。",
                markup:
                  "{説明|せつめい}が{二時間|にじかん}も{同|おな}じ{話|はなし}の{繰|く}り{返|かえ}しで、{正直|しょうじき}なところ{退屈|たいくつ}{極|きわ}まる{会議|かいぎ}だった。",
                en: "With the explanation repeating the exact same point for two hours, it was honestly an exceedingly dull meeting.",
                literal:
                  "Explanation two-hours-even same talk's repetition-being, honestly boredom-reaching-peak meeting was.",
              },
              {
                jp: "せっかくの記念イベントが直前で中止となり、誠に遺憾極まりない。",
                markup:
                  "せっかくの{記念|きねん}イベントが{直前|ちょくぜん}で{中止|ちゅうし}となり、{誠|まこと}に{遺憾|いかん}{極|きわ}まりない。",
                en: "It is utterly regrettable that the special commemorative event was canceled right at the last minute.",
                literal: "Special commemorative event right-before cancellation becoming, truly regret-boundless.",
              },
            ],
          },
        ],
      },
      {
        id: "no-itari-no-kiwami-kagirida",
        heading: "2. The Peak of Honor, Emotion & Folly: 〜の至り, 〜の極み, and 〜限りだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet the three crowning N1 noun/feeling superlatives: **`Noun + の至り`** (`のいたり`), **`Noun + の極み`** (`のきわみ`), and **`Emotion Adj + 限りだ`** (`かぎりだ`)!",
              "**`Noun + の至り`** ('the utmost height of...') is a **ceremonial, classical set-phrase specialist**! You don't invent random combinations—you memorize its famous, high-register classics: **`光栄の至り`** (`こうえいのいたり` — the utmost honor, heard in every Japanese award speech!), **`恐縮の至り`** (`きょうしゅくのいたり` — deeply humbled/obliged), **`感激の至り`** (deeply moved), **`若気の至り`** (`わかげのいたり` — the folly of youth, a beloved idiom for laughing off wild mistakes from your twenties!), and **`赤面の至り`** (`せきめんのいたり` — utterly blushing with embarrassment).",
              "**`Noun + の極み`** ('the pinnacle / very peak of...') works across BOTH soaring glory and scorching criticism: **`贅沢の極み`** (the height of luxury—like soaking in a private hot spring watching snow fall!), **`感激の極み`** (the pinnacle of emotion), **`痛恨の極み`** (the height of bitter regret), and **`愚の極み`** (`ぐのきわみ` — the height of folly!).",
              "Finally, **`Emotion い-adj / な-adj な + 限りだ`** (`かぎりだ`) expresses **your own deep, personal feeling to the utmost**: **`嬉しい限りだ`** (happy beyond measure), **`羨ましい限りだ`** (envious to no end), **`残念な限りだ`** (deeply regrettable), **`心強い限りだ`** (immensely reassuring!). Notice the golden JLPT N1 rule for **`限りだ`**: it ONLY attaches to **subjective emotional adjectives** (`嬉しい`, `寂しい`, `心強い`, `残念な`)—never objective physical traits (`このビルは高い限りだ` ✕!). Together, these five superlatives let you navigate both formal award banquets and blistering newspaper columns with effortless command.",
              "Keep one easy memory hook for the whole set: **`の至り`** is your tuxedo-wearing ceremonial classic (`光栄の至り`, `若気の至り`), **`の極み`** crowns the absolute peak of luxury or folly (`贅沢の極み`, `愚の極み`), **`極まる / 極まりない`** brings editorial thunder (`危険極まりない`), and **`限りだ`** lets you speak from the heart with dignified warmth (`嬉しい限りです`, `心強い限りです`). Once you group them by mood and register, all five click into place permanently!",
              "You will also notice how these five superlatives give Japanese writing its unmistakable emotional precision. Instead of repeating plain `とても` or `非常に` across an entire speech or opinion piece, a skilled writer chooses `光栄の至り` when accepting an award, `嬉しい限りです` when thanking supporters from the heart, `贅沢の極み` when savoring a winter hot spring, and `危険極まりない` when calling out reckless behavior in a morning editorial. Learning to hear that register music turns JLPT N1 reading from a vocabulary chore into a genuine pleasure—and gives your own formal Japanese speeches, essays, business greetings, and heartfelt congratulations the unmistakable ring of polished, effortless native fluency!",
            ],
          },
          {
            type: "examples",
            title: "Award Speeches, Pure Luxury & Deep Personal Feelings",
            items: [
              {
                jp: "このような素晴らしい賞をいただき、大変光栄の至りに存じます。",
                markup:
                  "このような{素晴|すば}らしい{賞|しょう}をいただき、{大変|たいへん}{光栄|こうえい}の{至|いた}りに{存|ぞん}じます。",
                en: "Receiving such a wonderful award is truly the utmost honor.",
                literal: "Such wonderful prize receiving, greatly honor's height-at humbly-feel.",
              },
              {
                jp: "二十代のころに無計画で世界一周に出たのは、今思えば若気の至りだった。",
                markup:
                  "{二十代|にじゅうだい}のころに{無計画|むけいかく}で{世界一周|せかいいっしゅう}に{出|で}たのは、{今|いま}{思|おも}えば{若気|わかげ}の{至|いた}りだった。",
                en: "Setting off around the world with no plan in my twenties was, looking back now, the folly of youth.",
                literal: "Twenties around without-plan world-tour to went thing, now think-if youth-spirit's peak was.",
              },
              {
                jp: "雪景色を眺めながら露天風呂で熱いお茶を飲むなんて、まさに贅沢の極みだ。",
                markup:
                  "{雪景色|ゆきげしき}を{眺|なが}めながら{露天風呂|ろてんぶろ}で{熱|あつ}いお{茶|ちゃ}を{飲|の}むなんて、まさに{贅沢|ぜいたく}の{極|きわ}みだ。",
                en: "Sipping hot tea in an open-air hot spring while watching snowy scenery is truly the height of luxury!",
                literal: "Snow-scenery gazing-while open-air-bath in hot tea drinking, truly luxury's pinnacle is.",
              },
              {
                jp: "ずっと応援してくれた皆さんに直接報告できて、本当に嬉しい限りです。",
                markup:
                  "ずっと{応援|おうえん}してくれた{皆|みな}さんに{直接|ちょくせつ}{報告|ほうこく}できて、{本当|ほんとう}に{嬉|うれ}しい{限|かぎ}りです。",
                en: "Being able to report directly to everyone who cheered for us all along makes me happy beyond measure.",
                literal:
                  "Continuously cheered-for-us everyone to directly can-report-and, truly happy utmost-limit is.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Use 〜限りだ with Objective Physical Adjectives!",
            wrong: {
              jp: "この新しいタワーは高い限りだ。",
              markup: "この{新|あたら}しいタワーは{高|たか}い{限|かぎ}りだ。",
              literal: "This new tower is emotionally tall to the utmost limit.",
            },
            right: {
              jp: "若いチームメイトがどんどん成長してくれて、本当に心強い限りだ。",
              markup:
                "{若|わか}いチームメイトがどんどん{成長|せいちょう}してくれて、{本当|ほんとう}に{心強|こころづよ}い{限|かぎ}りだ。",
              en: "Watching our young teammates grow so rapidly is truly reassuring beyond measure!",
            },
            explanation:
              "**`〜限りだ`** expresses the speaker's **subjective emotion** (`嬉しい`, `寂しい`, `羨ましい`, `心強い`, `残念な`)—never physical measurements like `高い`, `広い`, or `重い`!",
          },
        ],
      },
      {
        id: "award-ceremony-scene",
        heading: "3. Story Scene: The Kichijōji Community Design Award",
        blocks: [
          {
            type: "scene",
            title: "Kenji-san at the Microphone",
            location: "Kichijōji Civic Hall · Friday, 7:00 PM",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "本日はこのような栄誉ある賞をいただき、誠に光栄の至りに存じます。地域の皆さまと一緒に作り上げた写真展が評価され、嬉しい限りです。",
                markup:
                  "{本日|ほんじつ}はこのような{栄誉|えいよ}ある{賞|しょう}をいただき、{誠|まこと}に{光栄|こうえい}の{至|いた}りに{存|ぞん}じます。{地域|ちいき}の{皆|みな}さまと{一緒|いっしょ}に{作|つく}り{上|あ}げた{写真展|しゃしんてん}が{評価|ひょうか}され、{嬉|うれ}しい{限|かぎ}りです。",
                en: "Receiving such an honorable award today is truly the utmost honor. Seeing the photo exhibition we built together with the community recognized makes me happy beyond measure.",
              },
              {
                speaker: "Leo",
                jp: "（拍手しながら小声で）ミカさん、健司さんのスピーチ、完璧すぎて鳥肌が立ちましたよ！",
                markup:
                  "（{拍手|はくしゅ}しながら{小声|こごえ}で）ミカさん、{健司|けんじ}さんのスピーチ、{完璧|かんぺき}すぎて{鳥肌|とりはだ}が{立|た}ちましたよ！",
                en: "(Whispering while clapping) Mika, Kenji-san's speech was so flawless it gave me goosebumps!",
              },
              {
                speaker: "Mika",
                jp: "ね！しかも打ち上げで高級ケーキまで用意してくれてるんだって。まさに贅沢の極みだね！",
                markup:
                  "ね！しかも{打|う}ち{上|あ}げで{高級|こうきゅう}ケーキまで{用意|ようい}してくれてるんだって。まさに{贅沢|ぜいたく}の{極|きわ}みだね！",
                en: "Right?! And I heard they even prepared luxury cake for the after-party. Truly the height of luxury!",
              },
            ],
            punchline:
              "When the MC asked Leo for a quick comment on stage, he bowed smoothly and nailed `感激の極みです`—earning the biggest cheer of the night.",
          },
        ],
      },
      {
        id: "youth-folly-scene",
        heading: "4. Story Scene: Confessing 'The Folly of Youth'",
        blocks: [
          {
            type: "scene",
            title: "Laughing Over Old Photos",
            location: "Kissaten Kohaku · Saturday afternoon",
            lines: [
              {
                speaker: "Mika",
                jp: "あはは、待って！この写真、二十歳のときのダイキ！？金髪でサングラスかけて真冬に半袖じゃん！",
                markup:
                  "あはは、{待|ま}って！この{写真|しゃしん}、{二十歳|はたち}のときのダイキ！？{金髪|きんぱつ}でサングラスかけて{真冬|まふゆ}に{半袖|はんそで}じゃん！",
                en: "Ahaha, wait! Is this photo Daiki at age twenty?! Bleached hair, sunglasses, and short sleeves in the middle of winter?!",
              },
              {
                speaker: "Daiki",
                jp: "うわっ、それは見せるなって！今見返すと赤面の至りだよ……まさに若気の至りってやつだな。",
                markup:
                  "うわっ、それは{見|み}せるなって！{今|いま}{見返|みかえ}すと{赤面|せきめん}の{至|いた}りだよ……まさに{若気|わかげ}の{至|いた}りってやつだな。",
                en: "Whoa, don't show that! Looking back at it now, I'm utterly blushing... truly what you call the folly of youth.",
              },
              {
                speaker: "Leo",
                jp: "いや、真冬に半袖は風邪をひきそうで危険極まりないですけど、めちゃくちゃ楽しそうじゃないですか！",
                markup:
                  "いや、{真冬|まふゆ}に{半袖|はんそで}は{風邪|かぜ}をひきそうで{危険|きけん}{極|きわ}まりないですけど、めちゃくちゃ{楽|たの}しそうじゃないですか！",
                en: "Well, short sleeves in midwinter looks utterly dangerous for catching a cold, but you look like you were having a blast!",
              },
            ],
            punchline:
              "Daiki snatched the photo back, muttering that keeping old albums around was `不愉快極まりない`—while secretly grinning from ear to ear.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Formal N1 Superlatives",
            body: "• **な-adj stem + 極まる / 極まりない**: 'Utterly / exceedingly' (usually negative: `危険極まりない`, `失礼極まりない`).\n• **N + の至り**: Ceremonial set phrases (`光栄の至り`, `若気の至り`, `赤面の至り`).\n• **N + の極み**: 'The height/pinnacle of' (`贅沢の極み`, `痛恨の極み`, `愚の極み`).\n• **Emotion Adj + 限りだ**: Deep personal feeling (`嬉しい限りだ`, `心強い限りだ` — subjective emotions only!).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "光栄の至り",
        reading: "こうえいのいたり",
        meaning: "the utmost honor",
        note: "Gold-standard award-speech phrase",
      },
      {
        word: "若気の至り",
        reading: "わかげのいたり",
        meaning: "folly of youth; youthful indiscretion",
        note: "Iconic Japanese idiom",
      },
      {
        word: "贅沢の極み",
        reading: "ぜいたくのきわみ",
        meaning: "the height of luxury",
        note: "Classic positive の極み phrase",
      },
      {
        word: "痛恨",
        reading: "つうこん",
        meaning: "bitter regret; deep remorse",
        note: "痛恨の極み = height of bitter regret",
      },
      {
        word: "赤面",
        reading: "せきめん",
        meaning: "blushing with embarrassment",
        note: "赤面の至り = utterly embarrassed",
      },
      { word: "心強い", reading: "こころづよい", meaning: "reassuring; encouraging", note: "Pairs warmly with 限りだ" },
      { word: "栄誉", reading: "えいよ", meaning: "honor; distinction; glory", note: "栄誉ある賞 = honorable award" },
      { word: "無許可", reading: "むきょか", meaning: "without permission; unlicensed", note: "News & legal compound" },
    ],
    miniChecks: [
      {
        id: "n1-170-check-1",
        prompt: "Which phrase correctly means 'an utterly reckless/dangerous act'?",
        choices: ["危険の至りの行為", "危険極まりない行為", "危険限りだ行為", "危険の極みない行為"],
        answerIndex: 1,
        explanation:
          "**`な-adj stem + 極まりない`** (`危険極まりない行為`) modifies a noun cleanly to mean 'utterly dangerous.'",
      },
      {
        id: "n1-170-check-2",
        prompt:
          "Fill in the blank in a formal award acceptance speech: このような賞をいただき、誠に光栄（　）に存じます。",
        choices: ["極まる", "の至り", "限り", "にもほどがある"],
        answerIndex: 1,
        explanation: "**`光栄の至り`** ('the utmost honor') is the quintessential ceremonial set phrase.",
      },
      {
        id: "n1-170-check-3",
        prompt: "Which sentence uses 〜限りだ grammatically?",
        choices: [
          "この部屋は広い限りだ。",
          "昔の親友と十年ぶりに再会できて、本当に嬉しい限りだ。",
          "この荷物は重い限りだ。",
          "あの山の頂上は高い限りだ。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜限りだ`** attaches strictly to **subjective emotional adjectives** (`嬉しい`, `寂しい`, `心強い`, `残念な`).",
      },
      {
        id: "n1-170-check-4",
        prompt: "What does 若気の至り (わかげのいたり) mean?",
        choices: [
          "The height of luxury",
          "The folly of youth / a reckless mistake made when young",
          "Utterly rude behavior",
          "Deep gratitude to a mentor",
        ],
        answerIndex: 1,
        explanation:
          "**`若気の至り`** is a beloved Japanese idiom for looking back with a wry smile at a wild mistake from one's youth.",
      },
    ],
    takeaway:
      "Express peak intensity in formal Japanese: **`極まる / 極まりない`** for scorching criticism, **`の至り`** for ceremonial classics (`光栄の至り`, `若気の至り`), **`の極み`** for pinnacles of luxury or regret, and **`限りだ`** for deep personal emotions.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect N1 superlatives in speeches",
        reason: "See how 極まりない, の至り, and 限りだ elevate formal Japanese writing and speeches.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill ceremonial N1 idioms",
        reason: "Lock in 光栄の至り, 若気の至り, 贅沢の極み, and 痛恨の極み for instant N1 recall.",
      },
    ],
  },

  "intensifiers-konouenai": {
    slug: "intensifiers-konouenai",
    hook: {
      setting:
        "Mount Fuji 5th Station Overlook · Crisp dawn · Watching the golden sunrise spill over a sea of clouds—so breathtaking words fail (`美しいのなんのって` / `美しいといったらない`)",
      text: "Standing above a glowing sea of clouds on Mount Fuji at 5:00 AM, plain `とてもきれい` ('very pretty') feels laughably small. That's why JLPT N1 hands you five unforgettable intensifiers ranging from stately prose to exuberant spoken awe: formal **`美しいことこの上ない`** ('nothing surpasses its beauty'), emphatic **`美しいといったらない`** ('beautiful beyond words!'), lively spoken **`美しいのなんのって`** ('so gorgeous you wouldn't believe it!'), exclamatory **`なんという景色`** ('what a view!'), and **`切りがない`** ('if I start listing reasons I love Japan, there's no end to it!'). Let's unlock all five!",
    },
    sections: [
      {
        id: "konouenai-toittaranai-nonannotte",
        heading: "1. Nothing Surpasses It & Beyond Words: 〜ことこの上ない, 〜といったらない, and 〜のなんのって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start at the formal summit with **`Adj + ことこの上ない`** (`ことこのうえない` — literally 'there is nothing above this!') and its compact siblings **`この上ない + Noun`** (`この上ない喜び` — unsurpassed joy) and **`この上なく + Adj`** (`この上なく美しい` — surpassingly beautiful)! It declares that something sits at the **absolute top of the scale**—whether joyful (`嬉しいことこの上ない` — nothing could be happier) or dreadful (`迷惑なことこの上ない` — nothing could be more annoying!).",
              "Now step down into vivid, expressive narrative and speech with **`Adj / Noun + といったらない`** (`といったらない` — literally 'there is no way to even say how X it is!'). It means **'X beyond words / indescribably X!'** Look at how naturally it captures both delight and agony: `山頂から見た朝日の美しさといったらなかった` (the beauty of the sunrise from the summit was beyond words!); `満員電車で足を踏まれたときの痛さといったらない` (the pain of getting your foot stepped on in a packed train is indescribable!). Notice that **`といったらない`** often pairs with **`〜さ`** nouns (`美しさ`, `痛さ`, `嬉しさ`) as well as plain adjectives (`美しいといったらない`).",
              "Finally, turn up the warm, animated spoken energy with **`Adj / Verb + のなんのって`** (`のなんのって` — literally 'whether it's X or what!!')! You hear it constantly when friends are excitedly retelling a wild story: `昨日のラーメン、辛いのなんのって、水を三杯も飲んだよ！` (yesterday's ramen was SO spicy you wouldn't believe it—I drank three glasses of water!); `富士山から見た雲海、きれいのなんのって！` (the sea of clouds from Mt. Fuji was unbelievably gorgeous!). Notice how **`のなんのって`** connects to **`い`-adjectives** (`辛いのなんのって`), **`な`-adjective stems** (`きれいのなんのって`), and **plain verbs** (`驚いたのなんのって` — I was SO shocked you wouldn't believe it!).",
              "Notice how cleanly these three intensifiers form a register ladder from formal to casual: **`ことこの上ない`** belongs in speeches, essays, and formal gratitude; **`といったらない`** shines in vivid travel writing, novels, and expressive storytelling; and **`のなんのって`** bursts straight out of animated conversation with close friends when plain `すごく` just cannot capture how freezing, spicy, or breathtaking the moment really was!",
            ],
          },
          {
            type: "examples",
            title: "From Stately Prose to Animated Storytelling",
            items: [
              {
                jp: "長年夢見てきた富士山の御来光を自分の目で見られて、幸せなことこの上ない。",
                markup:
                  "{長年|ながねん}{夢見|ゆめみ}てきた{富士山|ふじさん}の{御来光|ごらいこう}を{自分|じぶん}の{目|め}で{見|み}られて、{幸|しあわ}せなことこの{上|うえ}ない。",
                en: "Being able to see Mt. Fuji's sunrise with my own eyes after dreaming of it for years is unsurpassed happiness.",
                literal:
                  "Many-years dreamed Mt. Fuji's sacred-sunrise own eyes-with can-see, happy thing this-above-not-exists.",
              },
              {
                jp: "新しいチームに優秀な仲間が加わってくれて、この上なく心強い。",
                markup:
                  "{新|あたら}しいチームに{優秀|ゆうしゅう}な{仲間|なかま}が{加|くわ}わってくれて、この{上|うえ}なく{心強|こころづよ}い。",
                en: "Having talented teammates join our new team is reassuring beyond compare.",
                literal: "New team to talented colleagues joined-for-us, this-above-not reassuring.",
              },
              {
                jp: "真冬の早朝に展望台で飲んだ熱いココアの美味しさといったらなかった。",
                markup:
                  "{真冬|まふゆ}の{早朝|そうちょう}に{展望台|てんぼうだい}で{飲|の}んだ{熱|あつ}いココアの{美味|おい}しさといったらなかった。",
                en: "The deliciousness of the hot cocoa we drank at the observatory on a freezing winter dawn was beyond words!",
                literal: "Midwinter early-morning observatory at drank hot cocoa's deliciousness to-say-was-not.",
              },
              {
                jp: "夜明け前の五合目、寒いのなんのって、ダウンジャケットを二枚重ね着したよ！",
                markup:
                  "{夜明|よあ}け{前|まえ}の{五合目|ごごうめ}、{寒|さむ}いのなんのって、ダウンジャケットを{二枚|にまい}{重|かさ}ね{着|ぎ}したよ！",
                en: "At the 5th Station before dawn, it was SO freezing you wouldn't believe it—I layered two down jackets!",
                literal: "Before-dawn 5th-station, cold-or-what, down-jacket two-layers wore!",
              },
            ],
          },
        ],
      },
      {
        id: "nantoiu-kiriganai",
        heading: "2. Pure Exclamation & 'No End To It': なんという / なんと and 切りがない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When awe or disbelief hits you right between the eyes, Japanese opens the sentence with **`なんという + Noun`** (`何という` — 'what a [N]!') or **`なんと / なんて + Adj/Verb + だろう / ことだ`** ('how [Adj]...!'): **`なんという絶景だろう！`** ('What a breathtaking view!'), **`なんと美しい朝焼けだろう！`** ('How gorgeous this morning glow is!'), **`なんて親切な人なんだろう！`** ('What a kind person!'). Notice the register gradient: **`なんという`** and **`なんと`** feel literary, poetic, and dramatic, while **`なんて`** slides smoothly into warm everyday speech.",
              "Finally, meet a wonderfully practical expression you will use every single week: **`Verb-dict / Verb-ていては + 切りがない`** (`きりがない` — literally 'there is no cutoff point!'). It means **'there's no end to it / you could go on forever!'** Picture listing all the cafés you want to visit in Tokyo (`東京の美味しい店を挙げ始めたら切りがない` — if you start listing great restaurants in Tokyo, there's no end to it!), or worrying about every tiny detail (`細かいことを気にしていては切りがない` — if you keep stressing over tiny details, it'll never end!).",
              "Notice how naturally **`切りがない`** balances out all our intensifiers: after gushing over how unbelievably amazing (`のなんのって`) or indescribably gorgeous (`といったらない`) something is, you smile and wrap up with `話し始めたら切りがないよ` ('if I start talking about it, I'll never stop!'). Mastering both the soaring peaks and the humorous 'where do I even stop?' cutoff makes your Japanese storytelling feel genuinely alive and human!",
              "Whether you are standing above the clouds at sunrise on Mount Fuji, laughing with friends over an outrageously spicy bowl of ramen, or writing a heartfelt thank-you message at work, having all five intensifiers ready lets you match the exact emotional temperature of the room every single time without ever falling back on repetitive, flat, or overly simple textbook phrasing in real life!",
            ],
          },
          {
            type: "examples",
            title: "Breathless Exclamations & Endless Lists",
            items: [
              {
                jp: "雲海の上から太陽が顔を出した瞬間、「なんという景色だ！」と全員が息をのんだ。",
                markup:
                  "{雲海|うんかい}の{上|うえ}から{太陽|たいよう}が{顔|かお}を{出|だ}した{瞬間|しゅんかん}、「なんという{景色|けしき}だ！」と{全員|ぜんいん}が{息|いき}をのんだ。",
                en: "The instant the sun peeked above the sea of clouds, everyone gasped, 'What a view!'",
                literal:
                  "Cloud-sea above-from sun face showed instant, 'what-a scenery is!' saying everyone caught-breath.",
              },
              {
                jp: "なんと静かで透き通った空気だろう。都会の騒音が遠い夢のようだ。",
                markup:
                  "なんと{静|しず}かで{透|す}き{通|とお}った{空気|くうき}だろう。{都会|とかい}の{騒音|そうおん}が{遠|とお}い{夢|ゆめ}のようだ。",
                en: "How quiet and crystal-clear the air is! The noise of the city feels like a distant dream.",
                literal: "How quiet-and crystal-clear air wonder! City's noise distant dream-like is.",
              },
              {
                jp: "吉祥寺のおすすめカフェを挙げ始めたら、本当に切りがないよ。",
                markup:
                  "{吉祥寺|きちじょうじ}のおすすめカフェを{挙|あ}げ{始|はじ}めたら、{本当|ほんとう}に{切|き}りがないよ。",
                en: "If I start listing recommended cafés in Kichijōji, there's truly no end to it!",
                literal: "Kichijōji recommended cafés start-listing-if, truly cutoff-not-exists.",
              },
              {
                jp: "他人の成功と自分を比べていては切りがない。昨日の自分と比べよう。",
                markup:
                  "{他人|たにん}の{成功|せいこう}と{自分|じぶん}を{比|くら}べていては{切|き}りがない。{昨日|きのう}の{自分|じぶん}と{比|くら}べよう。",
                en: "If you keep comparing yourself to others' success, there's no end to it. Let's compare with yesterday's self!",
                literal:
                  "Others' success with self comparing-if cutoff-not-exists. Yesterday's self with let's-compare.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜のなんのって in Formal Business Reports!",
            wrong: {
              jp: "本年度の売上は好調のなんのって、過去最高を記録いたしました。",
              markup:
                "{本年度|ほんねんど}の{売上|うりあげ}は{好調|こうちょう}のなんのって、{過去最高|かこさいこう}を{記録|きろく}いたしました。",
              literal: "This fiscal year's sales were SO booming you wouldn't believe it, recording an all-time high.",
            },
            right: {
              jp: "本年度の売上はこの上なく好調で、過去最高を記録いたしました。",
              markup:
                "{本年度|ほんねんど}の{売上|うりあげ}はこの{上|うえ}なく{好調|こうちょう}で、{過去最高|かこさいこう}を{記録|きろく}いたしました。",
              en: "This fiscal year's sales were surpassingly strong, recording an all-time high.",
            },
            explanation:
              "Match the intensifier to the room! Use **`この上なく / ことこの上ない`** in formal reports and speeches; save animated **`のなんのって`** for lively conversation with friends.",
          },
        ],
      },
      {
        id: "fuji-dawn-scene",
        heading: "3. Story Scene: Sunrise Above the Clouds",
        blocks: [
          {
            type: "scene",
            title: "5:05 AM at Mt. Fuji 5th Station",
            location: "Mount Fuji 5th Station Overlook · Dawn",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ……見てください、ミカさん！雲海が金色に染まって……なんという絶景だろう！",
                markup:
                  "うわあ……{見|み}てください、ミカさん！{雲海|うんかい}が{金色|きんいろ}に{染|そ}まって……なんという{絶景|ぜっけい}だろう！",
                en: "Whoa... look, Mika! The sea of clouds is turning gold... what a breathtaking view!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ、美しいといったらないね！さっきまで寒いのなんのって凍えそうだったのに、一瞬で吹き飛んじゃったよ！",
                markup:
                  "ほんとだ、{美|うつく}しいといったらないね！さっきまで{寒|さむ}いのなんのって{凍|こご}えそうだったのに、{一瞬|いっしゅん}で{吹|ふ}き{飛|と}んじゃったよ！",
                en: "Seriously, it's beautiful beyond words! A minute ago it was SO freezing I felt like turning into an icicle, and it blew away in an instant!",
              },
              {
                speaker: "Daiki",
                jp: "早起きした甲斐があったな！この景色を見ながら飲む熱い缶コーヒー、幸せなことこの上ないぜ！",
                markup:
                  "{早起|はやお}きした{甲斐|かい}があったな！この{景色|けしき}を{見|み}ながら{飲|の}む{熱|あつ}い{缶|かん}コーヒー、{幸|しあわ}せなことこの{上|うえ}ないぜ！",
                en: "Waking up early was totally worth it! Drinking hot canned coffee while watching this view—nothing surpasses this happiness!",
              },
            ],
            punchline:
              "Leo snapped forty-seven photos in two minutes—then realized if he kept taking 'just one more shot,' there would truly be no end to it (`切りがない`).",
          },
        ],
      },
      {
        id: "souvenir-shop-scene",
        heading: "4. Story Scene: The Endless Souvenir List",
        blocks: [
          {
            type: "scene",
            title: "Shopping on the Way Back to Tokyo",
            location: "Kawaguchiko Souvenir Shop · 9:30 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "あ、富士山クッキーに、抹茶サブレに、限定キーホルダー！お土産を選び始めたら切りがないね〜。",
                markup:
                  "あ、{富士山|ふじさん}クッキーに、{抹茶|まっちゃ}サブレに、{限定|げんてい}キーホルダー！お{土産|みやげ}を{選|えら}び{始|はじ}めたら{切|き}りがないね〜。",
                en: "Oh, Mt. Fuji cookies, matcha sablés, limited keychains! Once you start picking souvenirs, there's no end to it!",
              },
              {
                speaker: "Leo",
                jp: "わかります！でも健司さんへの焙煎豆だけは絶対買いたいんです。喜ぶ顔を見るのが楽しみなことこの上ないですから！",
                markup:
                  "わかります！でも{健司|けんじ}さんへの{焙煎豆|ばいせんまめ}だけは{絶対|ぜったい}{買|か}いたいんです。{喜|よろこ}ぶ{顔|かお}を{見|み}るのが{楽|たの}しみなことこの{上|うえ}ないですから！",
                en: "I get it! Still, I definitely want to buy these locally roasted beans for Kenji-san. Nothing beats how excited I am to see his happy face!",
              },
              {
                speaker: "Daiki",
                jp: "おっ、いいセンスだな！じゃあ俺はもち用に富士山の形の首輪を買おう……って、つけたら嫌がるのなんのって逃げ回るだろうな。",
                markup:
                  "おっ、いいセンスだな！じゃあ{俺|おれ}はもち{用|よう}に{富士山|ふじさん}の{形|かたち}の{首輪|くびわ}を{買|か}おう……って、つけたら{嫌|いや}がるのなんのって{逃|に}げ{回|まわ}るだろうな。",
                en: "Hey, great taste! Then I'll buy a Mt. Fuji-shaped collar for Mochi... though if we put it on him, he'll hate it SO much he'll bolt around the shop!",
              },
            ],
            punchline:
              "Daiki wisely swapped the collar for a pack of dried bonito flakes—which Mochi later devoured with `この上ない喜び`.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Expressive N1 Intensifiers",
            body: "• **Adj + ことこの上ない / この上なく + Adj**: Formal 'unsurpassed / nothing above this.'\n• **Adj / N + といったらない**: Emphatic 'beyond words / indescribably X!'\n• **Adj / V + のなんのって**: Animated spoken 'SO X you wouldn't believe it!'\n• **なんという + N / なんと + Adj**: Dramatic exclamation ('what a...! / how...!').\n• **V-dict / V-ていては + 切りがない**: 'There's no end to it / could go on forever.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "御来光",
        reading: "ごらいこう",
        meaning: "sunrise viewed from a mountain summit",
        note: "Iconic Mt. Fuji experience",
      },
      { word: "雲海", reading: "うんかい", meaning: "sea of clouds", note: "Breathtaking mountain scenery" },
      {
        word: "絶景",
        reading: "ぜっけい",
        meaning: "breathtaking / superb view",
        note: "Pairs naturally with なんという",
      },
      {
        word: "息をのむ",
        reading: "いきをのむ",
        meaning: "to catch one's breath; gasp in awe",
        note: "Vivid narrative idiom",
      },
      { word: "重ね着", reading: "かさねぎ", meaning: "wearing clothes in layers", note: "Winter travel essential" },
      {
        word: "透き通る",
        reading: "すきとおる",
        meaning: "to be crystal clear / transparent",
        note: "透き通った空気 = crisp clear air",
      },
      {
        word: "朝焼け",
        reading: "あさやけ",
        meaning: "morning glow; sunrise colors",
        note: "Compare 夕焼け (sunset glow)",
      },
      { word: "切りがない", reading: "きりがない", meaning: "endless; no end to it", note: "挙げ始めたら切りがない" },
    ],
    miniChecks: [
      {
        id: "n1-171-check-1",
        prompt: "Which intensifier best fits a formal speech: 「皆様にお集まりいただき、嬉しい（　）。」",
        choices: ["のなんのって", "ことこの上ありません", "切りがありません", "なんという"],
        answerIndex: 1,
        explanation: "**`嬉しいことこの上ありません`** is the polished, formal way to express unsurpassed joy.",
      },
      {
        id: "n1-171-check-2",
        prompt:
          "Fill in the blank in lively conversation: 昨日のジェットコースター、怖いの（　）、ずっと目を閉じてたよ！",
        choices: ["ことこの上ない", "なんのって", "切りがない", "極まりない"],
        answerIndex: 1,
        explanation:
          "**`怖いのなんのって`** is the animated spoken intensifier meaning 'SO scary you wouldn't believe it!'",
      },
      {
        id: "n1-171-check-3",
        prompt: "What does 「細かいミスを気にし始めたら切りがない」 mean?",
        choices: [
          "You should never make tiny mistakes.",
          "If you start worrying about every tiny mistake, there's no end to it.",
          "Tiny mistakes are beyond words.",
          "What an astonishing tiny mistake!",
        ],
        answerIndex: 1,
        explanation: "**`〜切りがない`** means 'there's no cutoff point / it would go on endlessly.'",
      },
      {
        id: "n1-171-check-4",
        prompt: "Which phrase correctly completes 「試合に逆転勝ちした瞬間の嬉しさ（　）。」?",
        choices: ["といったらなかった", "切りがなかった", "なんというだった", "ではあるまいし"],
        answerIndex: 0,
        explanation: "**`嬉しさといったらなかった`** means 'the joy at that moment was beyond words!'",
      },
    ],
    takeaway:
      "Express awe and intensity at every register: **`ことこの上ない / この上なく`** for formal excellence, **`といったらない`** for 'beyond words,' **`のなんのって`** for animated spoken stories, **`なんという / なんと`** for pure exclamation, and **`切りがない`** for endless lists.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare formal vs. spoken intensifiers",
        reason:
          "Inspect ことこの上ない, といったらない, and のなんのって side by side to master their register shifts.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review scenic & travel vocabulary",
        reason: "Practice 御来光, 雲海, 絶景, and 朝焼け so Japanese travel essays read vividly.",
      },
    ],
  },

  "unique-and-unmatched-naradewa": {
    slug: "unique-and-unmatched-naradewa",
    hook: {
      setting:
        "Kichijōji Autumn Street Fair · Crisp Saturday afternoon · Leo writing a glowing neighborhood profile praising Kichijōji's unique charm (`吉祥寺ならでは`) and calling Kenji-san 'the finest roaster in town' (`町きっての名人`)",
      text: "When a Tokyo lifestyle magazine invited Leo to write a short guest column on Kichijōji, he wanted his praise to sound genuinely elevated—not just 'very good' repeated five times. JLPT N1 handed him five radiant expressions for **singular, unmatched excellence**: charm **unique to Kichijōji** (`吉祥寺ならではの魅力`), Kenji-san as **the very finest roaster in town** (`町きっての焙煎士`), **no one else besides him** for a perfect siphon pour (`健司さんをおいてほかにいない`), autumn foliage **even more vivid than usual** (`例年にも増して`), and a cozy warmth **incomparable to any chain café** (`チェーン店とは比べものにならない`). Let's master all five!",
    },
    sections: [
      {
        id: "naradewa-kitteno",
        heading: "1. Unique to X & The Finest in a Group: 〜ならでは and 〜きっての",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every Japanese travel brochure, gourmet review, and cultural essay adores **`Noun + ならでは`** (`ならでは` / modifier **`Noun + ならではの + Noun`**)! Literally meaning 'if not X, impossible,' it translates warmly as **'unique to X / something only X can offer!'** Think: **`秋ならではの味覚`** (flavors unique to autumn), **`老舗ならではの丁寧な接客`** (attentive hospitality that only a long-established shop can provide), **`吉祥寺ならではの落ち着いた雰囲気`** (a relaxed atmosphere unique to Kichijōji). Notice its glowing, appreciative tone—you almost always use **`ならでは`** to praise a special, irreplaceable quality!",
              "Right beside it sits **`Group / Place / Era Noun + きっての + [Respected Person/Thing]`** (`きっての`), meaning **'the very greatest / most renowned in all of [that group, town, or era]!'** Look at how effortlessly it crowns a champion: **`日本きっての観光地`** (one of the foremost tourist destinations in all of Japan), **`町きってのコーヒー名人`** (the finest coffee master in the entire town), **`業界きってのアイデアマン`** (the sharpest idea person in the whole industry), **`大学きっての秀才`** (the top scholar in the entire university). Always place a **collective scope** (country, city, company, school, era) before `きっての`, and a **standout star** right after it!",
              "Combining **`ならでは`** and **`きっての`** in a single paragraph immediately gives your Japanese writing the unmistakable polish of a professional magazine feature or cultural guidebook. Whether you are introducing a beloved local roaster, describing seasonal autumn sweets, or praising a teammate's irreplaceable talent, these two expressions let you spotlight what makes something genuinely one of a kind rather than merely 'pretty good,' common, or ordinary.",
            ],
          },
          {
            type: "examples",
            title: "Celebrating Irreplaceable Charm & Standout Champions",
            items: [
              {
                jp: "公園の緑と個性的な個人店が調和する風景は、吉祥寺ならではの魅力だ。",
                markup:
                  "{公園|こうえん}の{緑|みどり}と{個性的|こせいてき}な{個人店|こじんてん}が{調和|ちょうわ}する{風景|ふうけい}は、{吉祥寺|きちじょうじ}ならではの{魅力|みりょく}だ。",
                en: "The scenery where park greenery harmonizes with unique independent shops is a charm unique to Kichijōji.",
                literal: "Park's greenery and unique indie-shops harmonize scenery, Kichijōji-only charm is.",
              },
              {
                jp: "手作りならではの温かみがある陶器に、温かいほうじ茶がよく似合う。",
                markup:
                  "{手作|てづく}りならではの{温|あたた}かみがある{陶器|とうき}に、{温|あたた}かいほうじ{茶|ちゃ}がよく{似合|にあ}う。",
                en: "Warm roasted green tea pairs wonderfully with pottery that carries the warmth unique to handmade craft.",
                literal: "Handmade-only warmth having pottery to, warm hojicha well suits.",
              },
              {
                jp: "健司さんは、この街きっての焙煎名人として地元で広く知られている。",
                markup:
                  "{健司|けんじ}さんは、この{街|まち}きっての{焙煎名人|ばいせんめいじん}として{地元|じもと}で{広|ひろ}く{知|し}られている。",
                en: "Kenji-san is widely known locally as the finest roasting master in the entire town.",
                literal: "Kenji-san, this town's very-foremost roasting-master as locally widely is-known.",
              },
              {
                jp: "京都は日本きっての歴史都市であり、世界中から多くの旅行者が訪れる。",
                markup:
                  "{京都|きょうと}は{日本|にほん}きっての{歴史都市|れきしとし}であり、{世界中|せかいじゅう}から{多|おお}くの{旅行者|りょこうしゃ}が{訪|おとず}れる。",
                en: "Kyoto is Japan's foremost historic city, visited by countless travelers from all over the world.",
                literal: "Kyoto Japan's foremost historic-city is-and, world-all-over from many travelers visit.",
              },
            ],
          },
        ],
      },
      {
        id: "ooite-nimomashite-kurabemono",
        heading:
          "2. Second to None, Even More Than Before & Incomparable: 〜をおいて〜ない, 〜にも増して, and 〜とは比べものにならない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add three more N1 superlative comparators that crown something as truly unmatched: **`Noun + をおいて (ほかに) 〜ない`**, **`Noun + にも増して`**, and **`Noun + とは比べものにならない`**!",
              "**`Noun + をおいて (ほかに) 〜ない`** literally means 'setting X aside, there is no other!'—translating powerfully as **'there is no one/nothing else besides X (who can do this)!'** It is the highest vote of confidence you can give someone in Japanese: **`この大役を任せられるのは、佐藤さんをおいてほかにいない`** (there is no one else besides Sato-san to whom we can entrust this major role!); **`日本の春を象徴する花は、桜をおいてほかにない`** (there is no flower besides cherry blossoms that symbolizes Japanese spring!). Remember: it ALWAYS ends in a **negative** (`ほかにいない / ほかにない`)!",
              "**`Noun + にも増して`** (`にもまして`) means **'even more than [usual / before / anyone else]!'** You hear it constantly with time benchmarks like **`例年にも増して`** (even more than in ordinary years), **`以前にも増して`** (even more than before), and **`何にも増して`** (more than anything else in the world!): `今年の紅葉は例年にも増して鮮やかだ` (this year's autumn leaves are even more vivid than usual!).",
              "Finally, **`Noun + とは比べものにならない`** (`とはくらべものにならない` — literally 'does not even become an object of comparison with X') means **'incomparable to X / leagues ahead of (or behind) X!'** `プロの演奏は、録音とは比べものにならない迫力がある` (a live pro performance has a power incomparable to a recording!); `十年前とは比べものにならないほど便利になった` (it has become incomparably more convenient than ten years ago!). Together, these five N1 patterns give your praise, travel writing, and presentations effortless elegance.",
              "Keep an eye on one practical JLPT N1 nuance: **`とは比べものにならない`** works for BOTH glowing upgrades (`以前とは比べものにならないほど上達した`) and dramatic hardships (`去年の暑さとは比べものにならない`), whereas **`ならでは`**, **`きっての`**, and **`をおいてほかにいない`** almost always shine a warm, admiring spotlight on true excellence and irreplaceable worth!",
              "Once you start reading Japanese lifestyle magazines, restaurant guides, and biographical profiles, you will spot these five expressions on almost every single page—because they capture admiration, local pride, and unmatched quality with far more grace, warmth, elegance, and precision than ordinary superlatives ever could in everyday Japanese writing, journalism, travel essays, cultural reviews, speeches, and natural daily conversation!",
            ],
          },
          {
            type: "examples",
            title: "Unmatched Talent, Vivid Comparisons & Leagues Ahead",
            items: [
              {
                jp: "新しいプロジェクトのリーダーを任せられるのは、彼女をおいてほかにいない。",
                markup:
                  "{新|あたら}しいプロジェクトのリーダーを{任|まか}せられるのは、{彼女|かのじょ}をおいてほかにいない。",
                en: "There is no one else besides her to whom we can entrust leading the new project.",
                literal: "New project's leader can-entrust person, her setting-aside other-not-exists.",
              },
              {
                jp: "今年の吉祥寺秋祭りは、例年にも増して多くの家族連れでにぎわっていた。",
                markup:
                  "{今年|ことし}の{吉祥寺|きちじょうじ}{秋祭|あきまつ}りは、{例年|れいねん}にも{増|ま}して{多|おお}くの{家族連|かぞくづ}れでにぎわっていた。",
                en: "This year's Kichijōji Autumn Festival was bustling with even more families than in usual years.",
                literal:
                  "This year's Kichijōji Autumn Festival, usual-years even-more-than many families with was-bustling.",
              },
              {
                jp: "何にも増して大切なのは、毎日健康で笑顔で過ごせることだ。",
                markup:
                  "{何|なに}にも{増|ま}して{大切|たいせつ}なのは、{毎日|まいにち}{健康|けんこう}で{笑顔|えがお}で{過|す}ごせることだ。",
                en: "What matters more than anything else is being able to spend every day healthy and smiling.",
                literal:
                  "Anything even-more-than important thing, every-day healthy-being smile-with can-spend thing is.",
              },
              {
                jp: "挽きたての豆で淹れた一杯は、インスタントとは比べものにならないほど香りが豊かだ。",
                markup:
                  "{挽|ひ}きたての{豆|まめ}で{淹|い}れた{一杯|いっぱい}は、インスタントとは{比|くら}べものにならないほど{香|かお}りが{豊|ゆた}かだ。",
                en: "A cup brewed with freshly ground beans has an aroma incomparably richer than instant coffee.",
                literal:
                  "Freshly-ground beans with brewed one-cup, instant with comparison-object-becomes-not extent aroma rich is.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put an Ordinary Individual Before きっての!",
            wrong: {
              jp: "健司さんきっての美味しいコーヒーを飲んだ。",
              markup: "{健司|けんじ}さんきっての{美味|おい}しいコーヒーを{飲|の}んだ。",
              literal: "I drank the foremost delicious coffee in all of Kenji-san.",
            },
            right: {
              jp: "健司さんならではの美味しいコーヒーを飲んだ。（／町きっての名人が淹れたコーヒーを飲んだ。）",
              markup:
                "{健司|けんじ}さんならではの{美味|おい}しいコーヒーを{飲|の}んだ。（／{町|まち}きっての{名人|めいじん}が{淹|い}れたコーヒーを{飲|の}んだ。）",
              en: "I drank delicious coffee that only Kenji-san can make. (Or: coffee brewed by the finest master in town.)",
            },
            explanation:
              "**`きっての`** requires a **group, place, or era** (`日本`, `町`, `業界`, `学校`) before it! For a quality unique to one person, use **`ならでは`** (`健司さんならではの味`).",
          },
        ],
      },
      {
        id: "magazine-column-scene",
        heading: "3. Story Scene: Drafting the Kichijōji Feature",
        blocks: [
          {
            type: "scene",
            title: "Polishing the Guest Column",
            location: "Kissaten Kohaku · Saturday, 2:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、雑誌の吉祥寺特集の原稿、ちょっと読んでくれますか？「井の頭公園の紅葉は例年にも増して鮮やかで、この街ならではの穏やかな時間が流れている」って書いてみました！",
                markup:
                  "ミカさん、{雑誌|ざっし}の{吉祥寺|きちじょうじ}{特集|とくしゅう}の{原稿|げんこう}、ちょっと{読|よ}んでくれますか？「{井|い}の{頭公園|かしらこうえん}の{紅葉|こうよう}は{例年|れいねん}にも{増|ま}して{鮮|あざ}やかで、この{街|まち}ならではの{穏|おだ}やかな{時間|じかん}が{流|なが}れている」って{書|か}いてみました！",
                en: "Mika, could you take a quick look at my draft for the Kichijōji magazine feature? I wrote: 'The autumn leaves in Inokashira Park are even more vivid than usual, and a gentle pace unique to this town flows by!'",
              },
              {
                speaker: "Mika",
                jp: "わあ、プロのエッセイみたい！しかも健司さんのことを「吉祥寺きっての焙煎士」って紹介してるじゃん！",
                markup:
                  "わあ、プロのエッセイみたい！しかも{健司|けんじ}さんのことを「{吉祥寺|きちじょうじ}きっての{焙煎士|ばいせんし}」って{紹介|しょうかい}してるじゃん！",
                en: "Whoa, it reads like a pro essay! And you even introduced Kenji-san as 'Kichijōji's foremost coffee roaster!'",
              },
              {
                speaker: "Leo",
                jp: "はい！だってサイフォン珈琲の達人といえば、健司さんをおいてほかにいませんからね！",
                markup:
                  "はい！だってサイフォン{珈琲|コーヒー}の{達人|たつじん}といえば、{健司|けんじ}さんをおいてほかにいませんからね！",
                en: "Of course! Because when it comes to a master of siphon coffee, there's truly no one else besides Kenji-san!",
              },
            ],
            punchline:
              "Kenji-san overheard from behind the counter, pretended to cough casually, and quietly wiped a tiny proud tear with his apron.",
          },
        ],
      },
      {
        id: "live-jazz-scene",
        heading: "4. Story Scene: Live Jazz in Kichijōji",
        blocks: [
          {
            type: "scene",
            title: "Incomparable Live Music",
            location: "Kichijōji Basement Jazz Club · Saturday, 8:30 PM",
            lines: [
              {
                speaker: "Daiki",
                jp: "うおお、生のサックスってイヤホンで聴くのとは比べものにならないくらい迫力があるな！",
                markup:
                  "うおお、{生|なま}のサックスってイヤホンで{聴|き}くのとは{比|くら}べものにならないくらい{迫力|はくりょく}があるな！",
                en: "Whoa, live saxophone has a power that's totally incomparable to listening on earbuds!",
              },
              {
                speaker: "Mika",
                jp: "でしょ？この小さな地下空間ならではの響きが最高なんだよね。今夜は以前にも増して演奏が熱い気がする！",
                markup:
                  "でしょ？この{小|ちい}さな{地下空間|ちかくうかん}ならではの{響|ひび}きが{最高|さいこう}なんだよね。{今夜|こんや}は{以前|いぜん}にも{増|ま}して{演奏|えんそう}が{熱|あつ}い{気|き}がする！",
                en: "Right? The acoustics unique to this tiny basement space are unbeatable. Tonight's performance feels even more passionate than before!",
              },
              {
                speaker: "Leo",
                jp: "うん、何にも増してこうして友達と音楽を楽しめる週末が最高だよ！",
                markup:
                  "うん、{何|なに}にも{増|ま}してこうして{友達|ともだち}と{音楽|おんがく}を{楽|たの}しめる{週末|しゅうまつ}が{最高|さいこう}だよ！",
                en: "Yeah—more than anything else, a weekend where we can enjoy music together with friends like this is the best!",
              },
            ],
            punchline:
              "Walking back out into the cool Kichijōji night, Leo felt that his Japanese—just like his life in Tokyo—had grown incomparably richer than a year ago (`一年前とは比べものにならないほど`).",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Unmatched N1 Praise Patterns",
            body: "• **N + ならでは / ならではの N**: 'Unique to X / only X can offer.'\n• **Group/Place + きっての + N**: 'The very finest/foremost in all of [group/place].'\n• **N + をおいて (ほかに) 〜ない**: 'No one/nothing else besides X!'\n• **N + にも増して**: 'Even more than [usual/before/anything]' (`例年にも増して`, `何にも増して`).\n• **N + とは比べものにならない**: 'Incomparable to X / leagues beyond X.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "調和",
        reading: "ちょうわ",
        meaning: "harmony; balance",
        note: "自然と調和する = harmonize with nature",
      },
      {
        word: "例年",
        reading: "れいねん",
        meaning: "an average/ordinary year",
        note: "例年にも増して = even more than usual",
      },
      {
        word: "迫力",
        reading: "はくりょく",
        meaning: "impact; power; intensity (performance)",
        note: "迫力がある = powerful/impressive",
      },
      {
        word: "挽きたて",
        reading: "ひきたて",
        meaning: "freshly ground (coffee beans)",
        note: "V-stem + たて = freshly done",
      },
      {
        word: "大役",
        reading: "たいやく",
        meaning: "important role; major duty",
        note: "大役を任せる = entrust a major role",
      },
      { word: "秀才", reading: "しゅうさい", meaning: "brilliant student; prodigy", note: "学校きっての秀才" },
      { word: "象徴", reading: "しょうちょう", meaning: "symbol; emblem", note: "春を象徴する花" },
      { word: "達人", reading: "たつじん", meaning: "master; virtuoso; expert", note: "珈琲の達人" },
    ],
    miniChecks: [
      {
        id: "n1-172-check-1",
        prompt: "Which sentence uses 〜きっての accurately?",
        choices: [
          "彼女は、我が社きっての優秀なデザイナーだ。",
          "彼女きっての素晴らしいデザインだ。",
          "このケーキは美味しいきってのデザートだ。",
          "昨日きっての雨が降った。",
        ],
        answerIndex: 0,
        explanation:
          "**`きっての`** follows a **group, place, or era** (`我が社きっての` — 'the foremost in our entire company').",
      },
      {
        id: "n1-172-check-2",
        prompt: "Fill in the blank: この難題を解決できる人物は、彼（　）ほかにいない。",
        choices: ["ならでは", "きっての", "をおいて", "にも増して"],
        answerIndex: 2,
        explanation:
          "**`彼をおいてほかにいない`** means 'there is no one else besides him who can solve this tough problem!'",
      },
      {
        id: "n1-172-check-3",
        prompt: "What does 「旬の食材ならではの豊かな風味」 mean?",
        choices: [
          "A rich flavor incomparable to seasonal ingredients",
          "A rich flavor unique to seasonal ingredients (that only they can offer)",
          "A rich flavor even more than seasonal ingredients",
          "No one else besides seasonal ingredients",
        ],
        answerIndex: 1,
        explanation:
          "**`N + ならではの + N`** highlights a special quality unique to that noun (`旬の食材ならではの` — unique to seasonal ingredients).",
      },
      {
        id: "n1-172-check-4",
        prompt: "Choose the natural completion: 今年の夏は、例年（　）猛暑の日が続いている。",
        choices: ["をおいて", "きっての", "にも増して", "ならではの"],
        answerIndex: 2,
        explanation: "**`例年にも増して`** means 'even more than in ordinary years.'",
      },
    ],
    takeaway:
      "Praise singular excellence with N1 radiance: **`ならでは`** for unique charm, **`きっての`** for the foremost in a group or place, **`をおいて〜ない`** for 'second to none,' **`にも増して`** for 'even more than usual/anything,' and **`とは比べものにならない`** for 'incomparable.'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ならでは vs. きっての",
        reason: "See how travel guides and essays combine both patterns to paint vivid cultural profiles.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 praise & culture vocabulary",
        reason: "Practice 調和, 迫力, 大役, and 達人 to elevate your Japanese reviews and presentations.",
      },
    ],
  },
};
