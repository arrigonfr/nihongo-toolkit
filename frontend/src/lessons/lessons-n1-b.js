/**
 * JLPT N1 Lessons — Batch 2 (Lessons 161–164).
 *
 * Covers:
 * - Lesson 161: Forced By Circumstances & Stuck With It (を余儀なくされる・羽目になる・始末だ・ずじまい)
 * - Lesson 162: Not Even a Single Second (だに・すら・たりとも・ずとも・もしないで)
 * - Lesson 163: Indispensable & Without Doing (なくしては・ことなしに・なしに・あっての)
 * - Lesson 164: No Means Left & Impossible Even If I Tried (術がない・ようにも〜ない・どうにも〜ない)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "forced-by-fate-yoginaku": {
    slug: "forced-by-fate-yoginaku",
    hook: {
      setting:
        "Kichijōji Civic Hall & Leo's Apartment · Typhoon Sunday · One canceled autumn festival, ten giant boxes of unsold bentō, and a Kyoto trip that never quite happened",
      text: "Life in Tokyo doesn't always ask for your permission. When an autumn typhoon swept straight across Kanto, the festival committee was formally **forced to cancel** (`中止を余儀なくされた`). Worse still, because Leo had volunteered to help with catering logistics, he ended up **stuck guarding ten giant boxes of bentō** in the lobby (`番をする羽目になった`), some neighbors got drenched and caught colds (`風邪をひく始末だ`), and his long-planned autumn trip to Kyoto **ended up never happening at all** (`行かずじまいだった`). Four classic JLPT N1 expressions for when circumstances seize the steering wheel!",
    },
    sections: [
      {
        id: "yoginaku-sareru",
        heading: "1. Forced By Outside Circumstances: 〜を余儀なくされる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese news reports, corporate press releases, and JLPT N1 reading passages, whenever an **unavoidable external force**—a typhoon, a recession, an injury, or a sudden regulation—compels someone to take an unwanted step, you will see **`Action Noun + を余儀なくされる`** (`をよぎなくされる`). Literally meaning 'to be left with no other option,' it translates cleanly as **'to be forced to / to have no choice but to...'**",
              "Notice what pairs naturally before **`を余儀なくされる`**: formal Sino-Japanese action nouns representing major shifts or setbacks—**`中止を余儀なくされる`** (forced to cancel), **`延期を余儀なくされる`** (forced to postpone), **`撤退を余儀なくされる`** (forced to withdraw), **`変更を余儀なくされる`** (forced to alter plans), and **`閉鎖を余儀なくされる`** (forced to shut down). When an external force actively causes someone else to make that painful choice, you can also use the active form **`〜を余儀なくさせる`** (`台風が大会の中止を余儀なくさせた`).",
              "Keep the register crystal clear: **`を余儀なくされる`** belongs to **formal writing, journalism, and serious announcements**—never casual everyday whining (`寝坊したせいで、朝ご飯の抜きを余儀なくされた` sounds hilariously like a press conference about missing toast!). For everyday personal predicaments, Japanese switches straight to our next two favorites: **`羽目になる`** and **`始末だ`**.",
              "Notice also how **`を余儀なくされる`** gives Japanese news its calm, objective tone even during major crises. Rather than sounding angry or dramatic, a headline like `中止を余儀なくされた` or `値上げを余儀なくされている` communicates that the decision-makers truly wanted another path, yet outside reality left them zero room to maneuver. Recognizing that subtle empathy will help you read Japanese economic and social reporting with genuine nuance!",
            ],
          },
          {
            type: "examples",
            title: "Unavoidable Compulsion in News & Formal Reports",
            items: [
              {
                jp: "大型台風の接近により、今年の秋祭りはやむなく中止を余儀なくされた。",
                markup:
                  "{大型台風|おおがたたいふう}の{接近|せっきん}により、{今年|ことし}の{秋祭|あきまつ}りはやむなく{中止|ちゅうし}を{余儀|よぎ}なくされた。",
                en: "Due to the approaching large typhoon, this year's autumn festival was unavoidably forced to cancel.",
                literal:
                  "Large typhoon's approach due-to, this year's autumn festival unavoidably cancellation was-forced-into.",
              },
              {
                jp: "エース投手の突然のけがで、チームは大幅な戦略の変更を余儀なくされた。",
                markup:
                  "エース{投手|とうしゅ}の{突然|とつぜん}のけがで、チームは{大幅|おおはば}な{戦略|せんりゃく}の{変更|へんこう}を{余儀|よぎ}なくされた。",
                en: "Because of the ace pitcher's sudden injury, the team was forced to make major changes to its strategy.",
                literal: "Ace pitcher's sudden injury by, team drastic strategy change was-forced-into.",
              },
              {
                jp: "原材料費の高騰を受け、多くの老舗飲食店が値上げを余儀なくされている。",
                markup:
                  "{原材料費|げんざいりょうひ}の{高騰|こうとう}を{受|う}け、{多|おお}くの{老舗|しにせ}{飲食店|いんしょくてん}が{値上|ねあ}げを{余儀|よぎ}なくされている。",
                en: "Following surging ingredient costs, many long-established restaurants have been forced to raise prices.",
                literal:
                  "Raw-material-cost surge receiving, many veteran restaurants price-hike are-being-forced-into.",
              },
            ],
          },
        ],
      },
      {
        id: "hame-shimatsu-zujimai",
        heading:
          "2. Stuck in a Bind, Sorry Endings & Never Getting Around To It: 〜羽目になる, 〜始末だ, and 〜ずじまい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`Verb dictionary form + 羽目になる`** (`はめになる`) means **'to end up stuck doing [something annoying or troublesome] / to land in a bind!'** Unlike solemn `を余儀なくされる`, **`羽目になる`** is vivid, conversational, and relatable: `安請け合いしたせいで、休日に一人で資料を作る羽目になった` (because I casually said yes too fast, I ended up stuck making slides alone on my day off!). It ALWAYS describes an **undesirable predicament**—never say `宝くじに当たる羽目になった` ('I ended up stuck winning the lottery')!",
              "**`Verb dictionary form + 始末だ`** (`しまつだ` — literally 'that's the sorry final state of affairs!') expresses **exasperated criticism or dismay** at a regrettable, embarrassing final outcome after a chain of poor choices: `遅刻した上に資料まで忘れて、最後は部長に頭を下げる始末だった` (on top of being late, he even forgot the handouts, and in the end was reduced to bowing his head to Buchō!). Notice how **`始末だ`** often pairs with **`挙句の果てに`** or **`しまいには`** ('and to top it all off...'), highlighting how badly things spiraled downhill.",
              "Finally, meet the wonderfully wistful **`Verb ない-stem + ずじまい`** (`ずじまいだ / ずじまいだった`, with `する` → **`せずじまい`**), meaning **'ended up never doing X after all (even though I had meant to)!'** Think of all the things you sincerely planned to do before a trip or year ended, yet somehow never got around to: `京都の紅葉を見に行こうと思っていたのに、忙しくて結局行かずじまいだった` (I had planned to go see Kyoto's autumn leaves, yet I was so busy I ended up never going at all!); `お礼を言おうと思いながら、そのまま連絡せずじまいになってしまった` (meaning to thank them, I ended up never reaching out). It carries a gentle sigh of missed opportunity—super natural in both spoken Japanese and JLPT N1 reading!",
              "Put all four patterns on a single mental spectrum and you will never confuse them on JLPT N1: **`を余儀なくされる`** is formal external compulsion, **`羽目になる`** is getting stuck in an annoying personal bind, **`始末だ`** is exasperated dismay at a messy final outcome, and **`ずじまい`** is a gentle sigh over an intention that quietly slipped away undone! Whenever you read Japanese newspapers, memoirs, or business post-mortems, spotting which of these four an author chooses tells you instantly whether they are reporting neutral outside pressure, laughing off an awkward personal bind, criticizing a preventable mess, or lamenting a missed chance that never came to pass—making every narrative nuance leap right off the page.",
            ],
          },
          {
            type: "examples",
            title: "Predicaments, Downhill Spirals & Missed Opportunities",
            items: [
              {
                jp: "終電を逃したせいで、高いタクシー代を払って帰る羽目になってしまった。",
                markup:
                  "{終電|しゅうでん}を{逃|のが}したせいで、{高|たか}いタクシー{代|だい}を{払|はら}って{帰|かえ}る{羽目|はめ}になってしまった。",
                en: "Because I missed the last train, I ended up stuck paying an expensive taxi fare to get home.",
                literal: "Last-train missed because-of, expensive taxi-fare paying return predicament-into fell.",
              },
              {
                jp: "彼は締め切りを何度も先延ばしにした挙句、徹夜して体調を崩す始末だった。",
                markup:
                  "{彼|かれ}は{締|し}め{切|き}りを{何度|なんど}も{先延|さきの}ばしにした{挙句|あげく}、{徹夜|てつや}して{体調|たいちょう}を{崩|くず}す{始末|しまつ}だった。",
                en: "After putting off the deadline over and over, he ended up pulling an all-nighter and ruining his health—what a mess.",
                literal:
                  "He deadline many-times postponed after-all-that, staying-up-all-night health wrecking sorry-result was.",
              },
              {
                jp: "せっかく買った高価なランニングシューズも、一度も履かずじまいで玄関に眠っている。",
                markup:
                  "せっかく{買|か}った{高価|こうか}なランニングシューズも、{一度|いちど}も{履|は}かずじまいで{玄関|げんかん}に{眠|ねむ}っている。",
                en: "Even the expensive running shoes I went out of my way to buy are sitting in the entryway, never having been worn even once.",
                literal:
                  "Painstakingly bought pricey running-shoes too, once-even without-wearing-ending entryway in are-sleeping.",
              },
              {
                jp: "今年の秋こそ京都へ行こうと約束していたのに、結局行かずじまいになってしまった。",
                markup:
                  "{今年|ことし}の{秋|あき}こそ{京都|きょうと}へ{行|い}こうと{約束|やくそく}していたのに、{結局|けっきょく}{行|い}かずじまいになってしまった。",
                en: "Even though we promised we'd definitely go to Kyoto this autumn, we ended up never going after all.",
                literal:
                  "This year's autumn indeed Kyoto to let's-go promised despite, in-the-end without-going-ended.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Use 羽目になる or 始末だ for Happy Surprises!",
            wrong: {
              jp: "抽選に当たって、ハワイ旅行に行ける羽目になった！",
              markup: "{抽選|ちゅうせん}に{当|あ}たって、ハワイ{旅行|りょこう}に{行|い}ける{羽目|はめ}になった！",
              literal: "Winning the raffle, I fell into the unfortunate predicament of getting to travel to Hawaii!",
            },
            right: {
              jp: "抽選に当たって、ハワイ旅行に行けることになった！",
              markup: "{抽選|ちゅうせん}に{当|あ}たって、ハワイ{旅行|りょこう}に{行|い}けることになった！",
              en: "I won the raffle and it turns out I get to go on a trip to Hawaii!",
            },
            explanation:
              "Both **`羽目になる`** and **`始末だ`** are strictly for **unfortunate, troublesome, or regrettable outcomes**. For neutral or happy turns of events, use `〜ことになった`.",
          },
        ],
      },
      {
        id: "typhoon-bento-scene",
        heading: "3. Story Scene: Ten Boxes of Emergency Bentō",
        blocks: [
          {
            type: "scene",
            title: "Typhoon Logistics at the Civic Hall",
            location: "Kichijōji Civic Hall Lobby · Sunday, 11:30 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、台風直撃で今日の屋外ステージ、ついに中止を余儀なくされたんだって！",
                markup:
                  "レオ、{台風|たいふう}{直撃|ちょくげき}で{今日|きょう}の{屋外|おくがい}ステージ、ついに{中止|ちゅうし}を{余儀|よぎ}なくされたんだって！",
                en: "Leo, with the direct typhoon hit, I heard today's outdoor stage was finally forced to cancel!",
              },
              {
                speaker: "Leo",
                jp: "そうなんですよ……しかもスタッフ用のお弁当が十箱も届いちゃって、僕、ロビーで一人でお弁当の番をする羽目になっちゃいました。",
                markup:
                  "そうなんですよ……しかもスタッフ{用|よう}のお{弁当|べんとう}が{十箱|じゅっぱこ}も{届|とど}いちゃって、{僕|ぼく}、ロビーで{一人|ひとり}でお{弁当|べんとう}の{番|ばん}をする{羽目|はめ}になっちゃいました。",
                en: "Yeah... and ten boxes of staff bentō already arrived, so I ended up stuck guarding all the bentō alone in the lobby!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、それは大変だな！よし、うちの常連さんたちにも声をかけてみんなで買い取るから、廃棄する始末にはさせないぞ！",
                markup:
                  "はは、それは{大変|たいへん}だな！よし、うちの{常連|じょうれん}さんたちにも{声|こえ}をかけてみんなで{買|か}い{取|と}るから、{廃棄|はいき}する{始末|しまつ}にはさせないぞ！",
                en: "Haha, that's quite a bind! All right, I'll call our regulars and we'll all buy them up—we won't let it end in the sorry state of throwing them away!",
              },
            ],
            punchline:
              "Within twenty minutes, twelve regulars showed up in raincoats—turning a typhoon bentō crisis into the coziest impromptu indoor picnic in Kichijōji history.",
          },
        ],
      },
      {
        id: "kyoto-missed-scene",
        heading: "4. Story Scene: The Kyoto Trip That Never Happened",
        blocks: [
          {
            type: "scene",
            title: "December Reflections at Kissaten Kohaku",
            location: "Kissaten Kohaku · Early December",
            lines: [
              {
                speaker: "Daiki",
                jp: "そう言えばレオ、秋に計画してた京都旅行、結局行けたのか？",
                markup:
                  "そう{言|い}えばレオ、{秋|あき}に{計画|けいかく}してた{京都旅行|きょうとりょこう}、{結局|けっきょく}{行|い}けたのか？",
                en: "Come to think of it, Leo, did you ever make it on that Kyoto trip you planned for autumn?",
              },
              {
                speaker: "Leo",
                jp: "それがさ、台風と締め切りが重なって、新幹線も予約せずじまいで終わっちゃったんだよ……。",
                markup:
                  "それがさ、{台風|たいふう}と{締|し}め{切|き}りが{重|かさ}なって、{新幹線|しんかんせん}も{予約|よやく}せずじまいで{終|お}わっちゃったんだよ……。",
                en: "Well, the typhoon and a work deadline overlapped, and it ended without me even booking the Shinkansen...",
              },
              {
                speaker: "Daiki",
                jp: "ドンマイ！じゃあ来年の桜の季節こそ、計画倒れで終わる始末にならないように今夜ホテル押さえようぜ！",
                markup:
                  "ドンマイ！じゃあ{来年|らいねん}の{桜|さくら}の{季節|きせつ}こそ、{計画倒|けいかくだお}れで{終|お}わる{始末|しまつ}にならないように{今夜|こんや}ホテル{押|お}さえようぜ！",
                en: "Don't sweat it! Then for cherry-blossom season next year, let's book the hotel tonight so it doesn't end up as another failed plan!",
              },
            ],
            punchline:
              "They booked the hotel on the spot—determined that next spring's Kyoto trip would NOT join the graveyard of `行かずじまい` dreams.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four 'Out of My Control' N1 Patterns",
            body: "• **Action Noun + を余儀なくされる**: Formally forced by external circumstances (`中止を余儀なくされた`).\n• **V-dict + 羽目になる**: Ended up stuck in an annoying predicament (`番をする羽目になった`).\n• **V-dict + 始末だ**: Regrettable, exasperating final outcome (`体調を崩す始末だった`).\n• **V-ない-stem + ずじまい**: Ended up never getting around to doing X (`行かずじまいだった`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "余儀なくされる",
        reading: "よぎなくされる",
        meaning: "to be forced to; have no choice but to",
        note: "Formal passive compulsion",
      },
      { word: "高騰", reading: "こうとう", meaning: "steep rise; surge (in prices/costs)", note: "原材料費の高騰" },
      {
        word: "先延ばし",
        reading: "さきのばし",
        meaning: "procrastination; putting off",
        note: "先延ばしにする = keep postponing",
      },
      { word: "廃棄", reading: "はいき", meaning: "disposal; throwing away", note: "食品廃棄 = food waste" },
      {
        word: "計画倒れ",
        reading: "けいかくだおれ",
        meaning: "a plan that never gets executed",
        note: "計画倒れに終わる",
      },
      {
        word: "直撃",
        reading: "ちょくげき",
        meaning: "direct hit (typhoon, impact)",
        note: "台風直撃 = direct typhoon hit",
      },
      {
        word: "安請け合い",
        reading: "やすうけあい",
        meaning: "lightly promising without thinking",
        note: "Classic trigger for 羽目になる",
      },
      {
        word: "やむなく",
        reading: "やむなく",
        meaning: "unavoidably; reluctantly",
        note: "Often pairs with を余儀なくされる",
      },
    ],
    miniChecks: [
      {
        id: "n1-161-check-1",
        prompt: "Which sentence uses 〜を余儀なくされる accurately?",
        choices: [
          "大雪のため、高速道路は全面通行止めを余儀なくされた。",
          "友達に誘われて、楽しくカラオケを余儀なくされた。",
          "寝坊して、コーヒーを飲まず余儀なくされた。",
          "ボーナスが出て、旅行を余儀なくされた。",
        ],
        answerIndex: 0,
        explanation:
          "**`を余儀なくされる`** describes being formally forced into an unwanted measure by external circumstances (`全面通行止めを余儀なくされた`).",
      },
      {
        id: "n1-161-check-2",
        prompt: "Fill in the blank: せっかく買ったギターも、仕事が忙しくて一度も弾か（　）だ。",
        choices: ["羽目になる", "ずじまい", "始末", "余儀なくされる"],
        answerIndex: 1,
        explanation: "**`弾かずじまい`** (`V-ない-stem + ずじまい`) means 'ended up never playing it even once.'",
      },
      {
        id: "n1-161-check-3",
        prompt: "What nuance does 「遅刻した上に資料も忘れ、最後は取引先に謝り続ける始末だった」 carry?",
        choices: [
          "Warm praise for a smooth presentation",
          "Exasperation/dismay at a regrettable, messy end result",
          "A formal legal prohibition",
          "A wistful memory of never doing something",
        ],
        answerIndex: 1,
        explanation: "**`〜始末だ`** spotlights a regrettable or embarrassing final state after a chain of blunders.",
      },
      {
        id: "n1-161-check-4",
        prompt: "Choose the natural completion: 軽い気持ちで引き受けたせいで、週末ずっと一人で作業する（　）。",
        choices: ["ずじまいになった", "羽目になった", "を余儀なくさせた", "に忍びなかった"],
        answerIndex: 1,
        explanation:
          "**`作業する羽目になった`** means 'ended up stuck working alone all weekend'—classic personal predicament!",
      },
    ],
    takeaway:
      "Describe unwanted turns of fate with N1 precision: **`を余儀なくされる`** for formal external compulsion, **`羽目になる`** for getting stuck in a bind, **`始末だ`** for exasperatingly bad end results, and **`ずじまい`** for plans that ended up never happening.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare 羽目になる vs. 始末だ",
        reason:
          "Inspect real N1 sentences to feel the register difference between personal binds and critical summaries.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review news & crisis nouns",
        reason: "Practice 高騰, 廃棄, 直撃, and 計画倒れ—high-frequency N1 vocabulary.",
      },
    ],
  },

  "not-even-dani-sura-taritomo": {
    slug: "not-even-dani-sura-taritomo",
    hook: {
      setting:
        "Tokyo Office War Room & Kichijōji Café · Deadline Crunch · 'Never even dreamed of it' (`想像だにしなかった`), 'not even a single minute to waste' (`一分たりとも`), and 'even without asking' (`聞かずとも`)",
      text: "When you want to emphasize an extreme in everyday Japanese, `〜さえ` ('even') gets the job done. At JLPT N1, five razor-sharp literary particles slice much deeper: **`〜だに`** ('not even imagine/think'), **`〜すら`** ('even [the most basic thing]'), **`[Minimal Unit] たりとも〜ない`** ('not even a single second/yen!'), **`〜ずとも`** ('even without doing'), and **`〜もしないで`** ('without even doing the bare minimum!'). Once you master these five compact blades, your N1 reading speed jumps dramatically—and your dramatic storytelling gets a serious upgrade.",
    },
    sections: [
      {
        id: "dani-sura-taritomo",
        heading: "1. Extreme Minimums: 〜だに, 〜すら, and 〜たりとも〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "First up is **`〜だに`** (`だに`), a sleek classical particle meaning **'even [just thinking/imagining/hearing]!'** It lives almost exclusively inside a famous handful of mental-verb set phrases: **`想像だにしない`** (never even imagine/dream of!), **`夢にだに思わない`** (never even dream of!), **`考えるだに恐ろしい`** (terrifying even just to think about!), and **`微動だにしない`** (`びどうだにしない` — doesn't budge even a millimeter!). Notice that **`だに`** is compact, literary, and deeply dramatic—spot `想像だにしなかった` in a novel or N1 passage and you instantly feel the speaker's shock.",
              "Next is **`Noun + すら / ですら`**—the formal, punchy big sibling of `さえ` ('even [an extreme baseline example]')! `忙しすぎて、昼ご飯を食べる時間すらなかった` (so busy I didn't even have time to eat lunch); `ベテランの職人ですら難しい作業だ` (a task difficult even for a veteran craftsman). Just remember: unlike `さえ`, **`すら`** NEVER forms a conditional `〜さえすれば`—it ONLY emphasizes an extreme example!",
              "Finally, when you want to declare **ZERO tolerance down to the tiniest unit of time, money, or people**, deploy **`[Minimal Unit (1 + counter)] + たりとも〜ない`**! It ALWAYS takes the number **one** (`一秒`, `一分`, `一円`, `一人`, `一歩`) followed by a **negative** predicate: **`一分たりとも無駄にできない`** (cannot waste even a single minute!), **`一円たりとも無駄遣いしない`** (won't waste even a single yen!), **`一人たりとも欠けてはいけない`** (not even a single person may be missing!). Never put a large number like `百円たりとも` or `三時間たりとも`—the entire magic of `たりとも` is that it zooms in on the **smallest possible unit of 1**!",
              "Here is a fast JLPT N1 exam trick: the moment you spot **`だに`**, **`すら`**, or **`たりとも`** in a reading passage, your brain should immediately scan ahead for a **negative or extreme conclusion**! **`だに`** locks onto mental verbs (`想像だにしない`, `微動だにしない`), **`すら`** highlights an unexpected baseline (`専門家ですら`), and **`たりとも`** demands the minimal unit of one (`一秒たりとも`).",
            ],
          },
          {
            type: "examples",
            title: "Not Even a Thought, Not Even a Veteran, Not Even One Second",
            items: [
              {
                jp: "三年前の私には、東京で日本語を使って働くことなど想像だにしなかった。",
                markup:
                  "{三年前|さんねんまえ}の{私|わたし}には、{東京|とうきょう}で{日本語|にほんご}を{使|つか}って{働|はたら}くことなど{想像|そうぞう}だにしなかった。",
                en: "Three years ago, I never even dreamed of working in Tokyo using Japanese.",
                literal: "Three-years-ago me to, Tokyo in Japanese using working thing such-as imagine-even-did-not.",
              },
              {
                jp: "もちは掃除機の音が鳴っても、ソファの上で微動だにせず眠り続けている。",
                markup:
                  "もちは{掃除機|そうじき}の{音|おと}が{鳴|な}っても、ソファの{上|うえ}で{微動|びどう}だにせず{眠|ねむ}り{続|つづ}けている。",
                en: "Even when the vacuum cleaner roars, Mochi keeps sleeping on the sofa without budging a millimeter.",
                literal:
                  "Mochi vacuum-cleaner sound rings even-though, sofa top on slight-movement-even-without keeps-sleeping.",
              },
              {
                jp: "この難問は、十年の経験を持つ専門家ですら即答できないほど複雑だ。",
                markup:
                  "この{難問|なんもん}は、{十年|じゅうねん}の{経験|けいけん}を{持|も}つ{専門家|せんもんか}ですら{即答|そくとう}できないほど{複雑|ふくざつ}だ。",
                en: "This tough problem is so complex that even a specialist with ten years of experience cannot answer on the spot.",
                literal:
                  "This hard-problem, ten-years experience having specialist even instant-answer cannot extent complex is.",
              },
              {
                jp: "本番まであと三日しかない。ここからは一分たりとも無駄にはできない。",
                markup:
                  "{本番|ほんばん}まであと{三日|みっか}しかない。ここからは{一分|いっぷん}たりとも{無駄|むだ}にはできない。",
                en: "There are only three days left until the big day. From here on, we cannot waste even a single minute!",
                literal:
                  "Big-day until remaining three-days only. Here-from one-minute even-as-little-as waste cannot.",
              },
            ],
          },
        ],
      },
      {
        id: "zutomo-moshinaide",
        heading: "2. 'Even Without Doing' vs. 'Without Even Doing!': 〜ずとも and 〜もしないで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare two sleek negative connectors that look similar in English yet carry totally different attitudes: **`Verb ない-stem + ずとも`** (with `する` → **`せずとも`**) and **`Verb ます-stem + もしないで / もせず`**!",
              "**`〜ずとも`** is the crisp literary equivalent of **`〜なくても`** ('even without doing X, it's fine / you still know Y'). It sounds composed, wise, and economical: `わざわざ言わずとも、彼の気持ちはよく分かる` (even without saying it out loud, I understand his feelings well); `遠くまで行かずとも、近所に美味しい店がある` (even without going far, there's a delicious shop right in the neighborhood). Notice its calm, reassuring tone—there's no anger or blame.",
              "**`V-stem + もしないで / もせずに`** swings into **sharp criticism or disbelief**—meaning **'without EVEN doing X (the obvious bare minimum!)'**! `中を確認もしないで、すぐに返品してしまった` (returned it right away without even checking inside!); `ノックもしないで部屋に入ってきた` (walked into the room without even knocking!); `試してみもしないで「無理だ」と決めつけるな` (don't declare it's impossible without even trying!). That tiny **`も`** adds the exact sting of 'you didn't even bother to do the simplest first step!'",
              "Notice how vividly that contrast plays out in real conversation: saying `見ずとも分かる` ('I can tell even without looking') sounds poised, confident, and slightly poetic, whereas saying `見もしないで文句を言うな` ('Don't complain without even looking!') delivers an instant, unmistakable scolding punch. Mastering both halves gives you total command over tone! Even better, pairing **`だに`**, **`すら`**, and **`たりとも`** with **`ずとも`** and **`もしないで`** gives you a complete JLPT N1 toolkit for expressing extremes, zero tolerance, effortless confidence, and pointed disbelief across both formal reading passages and lively everyday dialogue.",
              "Once you start reading Japanese novels, mystery fiction, and high-level opinion essays, you will spot these five compact particles everywhere—because they pack a full sentence of emotional emphasis into two or three crisp syllables without ever slowing the prose down, turning ordinary statements into unforgettable literary punchlines that stay with the reader long after they close the book, set down their warm cup of coffee, and reflect quietly on the story!",
            ],
          },
          {
            type: "examples",
            title: "Calm 'Even Without' vs. Exasperated 'Without Even!'",
            items: [
              {
                jp: "詳しい説明を聞かずとも、彼の表情を見れば結果がうまくいったことは一目瞭然だった。",
                markup:
                  "{詳|くわ}しい{説明|せつめい}を{聞|き}かずとも、{彼|かれ}の{表情|ひょうじょう}を{見|み}れば{結果|けっか}がうまくいったことは{一目瞭然|いちもくりょうぜん}だった。",
                en: "Even without hearing a detailed explanation, one look at his expression made it obvious that things went well.",
                literal:
                  "Detailed explanation without-hearing-even, his expression look-if result went-well thing was-clear-at-a-glance.",
              },
              {
                jp: "高い教材を買わずとも、毎日少しずつ音読を続ければ発音は確実に良くなる。",
                markup:
                  "{高|たか}い{教材|きょうざい}を{買|か}わずとも、{毎日|まいにち}{少|すこ}しずつ{音読|おんどく}を{続|つづ}ければ{発音|はつおん}は{確実|かくじつ}に{良|よ}くなる。",
                en: "Even without buying expensive textbooks, if you keep reading aloud a little every day, your pronunciation will surely improve.",
                literal:
                  "Expensive materials without-buying-even, every-day little-by-little reading-aloud continue-if pronunciation surely improves.",
              },
              {
                jp: "説明書を読みもしないで組み立てたせいで、部品が三つも余ってしまった。",
                markup:
                  "{説明書|せつめいしょ}を{読|よ}みもしないで{組|く}み{立|た}てたせいで、{部品|ぶひん}が{三|みっ}つも{余|あま}ってしまった。",
                en: "Because I assembled it without even reading the manual, I ended up with three leftover parts!",
                literal: "Manual without-even-reading assembled because-of, parts three-even remained-over.",
              },
              {
                jp: "中身を確かめもせず、いきなりゴミ箱に捨てるなんて軽率すぎる。",
                markup:
                  "{中身|なかみ}を{確|たし}かめもせず、いきなりゴミ{箱|ばこ}に{捨|す}てるなんて{軽率|けいそつ}すぎる。",
                en: "Tossing it straight into the trash without even checking what's inside is way too careless!",
                literal: "Contents without-even-confirming, abruptly trash-bin into throwing is too-careless.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Always Use the Minimal Unit '1' with たりとも!",
            wrong: {
              jp: "この仕事は大事だから、十分たりとも遅れてはいけない。",
              markup: "この{仕事|しごと}は{大事|だいじ}だから、{十分|じゅっぷん}たりとも{遅|おく}れてはいけない。",
              literal: "Because this job is important, you must not be late by even-the-minimal-unit-of ten minutes.",
            },
            right: {
              jp: "この仕事は大事だから、一分たりとも遅れてはいけない。",
              markup: "この仕事は{大事|だいじ}だから、{一分|いっぷん}たりとも{遅|おく}れてはいけない。",
              en: "Because this job is important, you must not be late by even a single minute!",
            },
            explanation:
              "**`〜たりとも〜ない`** strictly requires the **smallest unit of 1** (`一秒`, `一分`, `一円`, `一人`, `一歩`) paired with a negative ending.",
          },
        ],
      },
      {
        id: "bookshelf-manual-scene",
        heading: "3. Story Scene: The Three Leftover Screws",
        blocks: [
          {
            type: "scene",
            title: "DIY Furniture Adventure",
            location: "Leo's Apartment · Sunday afternoon",
            lines: [
              {
                speaker: "Daiki",
                jp: "おいレオ、この本棚なんかちょっと傾いてないか？……って、お前、説明書を読みもしないで組み立てたのかよ！",
                markup:
                  "おいレオ、この{本棚|ほんだな}なんかちょっと{傾|かたむ}いてないか？……って、お{前|まえ}、{説明書|せつめいしょ}を{読|よ}みもしないで{組|く}み{立|た}てたのかよ！",
                en: "Hey Leo, isn't this bookshelf leaning a little? ...Wait, did you assemble it without even reading the manual?!",
              },
              {
                speaker: "Leo",
                jp: "いや、見ずとも分かるくらい簡単そうだったんだよ！まさか最後にネジが四本も余るなんて、想像だにしなかったよ……。",
                markup:
                  "いや、{見|み}ずとも{分|わ}かるくらい{簡単|かんたん}そうだったんだよ！まさか{最後|さいご}にネジが{四本|よんほん}も{余|あま}るなんて、{想像|そうぞう}だにしなかったよ……。",
                en: "Well, it looked simple enough to figure out even without looking! I never even dreamed I'd have four screws left over at the end...",
              },
              {
                speaker: "Mika",
                jp: "あはは、プロの大工さんならまだしも、素人が図面すら見ずに作るからだよ！ほら、一ミリたりともズレないようにやり直そう！",
                markup:
                  "あはは、プロの{大工|だいく}さんならまだしも、{素人|しろうと}が{図面|ずめん}すら{見|み}ずに{作|つく}るからだよ！ほら、{一|いち}ミリたりともズレないようにやり{直|なお}そう！",
                en: "Ahaha, a pro carpenter is one thing, that's what happens when an amateur builds without even glancing at the diagram! Come on, let's redo it so it's not off by even a single millimeter!",
              },
            ],
            punchline:
              "Twenty minutes later, the bookshelf stood rock-solid—and Mochi tested its stability by napping on the top shelf without budging a millimeter (`微動だにせず`).",
          },
        ],
      },
      {
        id: "exam-countdown-scene",
        heading: "4. Story Scene: Three Days Before JLPT N1",
        blocks: [
          {
            type: "scene",
            title: "Final Sprint at Kissaten Kohaku",
            location: "Kissaten Kohaku · Thursday evening",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、いよいよJLPT N1の本番まであと三日です！ここからは一分たりとも無駄にできません！",
                markup:
                  "{健司|けんじ}さん、いよいよJLPT N1の{本番|ほんばん}まであと{三日|みっか}です！ここからは{一分|いっぷん}たりとも{無駄|むだ}にできません！",
                en: "Kenji-san, only three days left until the JLPT N1 exam! From here on out I can't waste even a single minute!",
              },
              {
                speaker: "Kenji-san",
                jp: "おっ、いい気迫だな。去年の今頃は、お前がN1を受けるなんて俺も想像だにしなかったよ。",
                markup:
                  "おっ、いい{気迫|きはく}だな。{去年|きょねん}の{今頃|いまごろ}は、お{前|まえ}がN1を{受|う}けるなんて{俺|おれ}も{想像|そうぞう}だにしなかったよ。",
                en: "Whoa, great spirit! This time last year, even I never dreamed you'd be taking N1!",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！でも徹夜して本番で頭が働かなくなったら元も子もないので、睡眠時間だけはしっかり確保します！",
                markup:
                  "ありがとうございます！でも{徹夜|てつや}して{本番|ほんばん}で{頭|あたま}が{働|はたら}かなくなったら{元|もと}も{子|こ}もないので、{睡眠時間|すいみんじかん}だけはしっかり{確保|かくほ}します！",
                en: "Thank you! Still, pulling an all-nighter and having my brain freeze on test day would ruin everything, so I'm definitely protecting my sleep!",
              },
            ],
            punchline:
              "Kenji-san nodded approvingly—even without saying a word (`言わずとも`), he slid a soothing cup of decaf chamomile onto Leo's coaster.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Razor-Sharp N1 Extreme Particles",
            body: "• **〜だに**: 'Not even [imagine/think/budge]' (`想像だにしない`, `微動だにしない`).\n• **Noun + すら / ですら**: Formal emphatic 'even' (`専門家ですら分からない`).\n• **[1 + unit] + たりとも〜ない**: 'Not even a single [minute/yen/person]' (`一分たりとも無駄にしない`).\n• **V-ない-stem + ずとも**: Calm literary 'even without doing' (`聞かずとも分かる`).\n• **V-stem + もしないで / もせず**: Critical 'without EVEN doing the bare minimum' (`読みもしないで`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "微動だにしない",
        reading: "びどうだにしない",
        meaning: "not to budge a millimeter",
        note: "Iconic JLPT N1 set phrase",
      },
      {
        word: "一目瞭然",
        reading: "いちもくりょうぜん",
        meaning: "obvious at a single glance",
        note: "Four-kanji idiom (四字熟語)",
      },
      {
        word: "即答",
        reading: "そくとう",
        meaning: "answering on the spot / immediately",
        note: "専門家ですら即答できない",
      },
      {
        word: "気迫",
        reading: "きはく",
        meaning: "fighting spirit; intensity; drive",
        note: "いい気迫だ = great spirit",
      },
      { word: "音読", reading: "おんどく", meaning: "reading aloud", note: "Top language-learning habit" },
      {
        word: "図面",
        reading: "ずめん",
        meaning: "blueprint; diagram; schematic",
        note: "Furniture & architecture word",
      },
      {
        word: "元も子もない",
        reading: "もともこもない",
        meaning: "to lose everything; defeat the whole purpose",
        note: "Classic Japanese idiom",
      },
      {
        word: "難問",
        reading: "なんもん",
        meaning: "difficult problem / tough question",
        note: "Exam & workplace staple",
      },
    ],
    miniChecks: [
      {
        id: "n1-162-check-1",
        prompt: "Which phrase correctly uses 〜たりとも〜ない?",
        choices: [
          "三時間たりとも無駄にできない。",
          "一秒たりとも油断は許されない。",
          "一円たりとも買いたい。",
          "十人たりとも来なかった。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜たりとも〜ない`** pairs the **minimal unit of 1** (`一秒`, `一分`, `一円`) with a **negative** predicate (`油断は許されない`).",
      },
      {
        id: "n1-162-check-2",
        prompt: "Fill in the blank: まさか彼が優勝するとは、誰も想像（　）しなかった。",
        choices: ["すら", "たりとも", "だに", "ずとも"],
        answerIndex: 2,
        explanation:
          "**`想像だにしなかった`** ('never even imagined') is one of the most iconic JLPT N1 set phrases with `だに`.",
      },
      {
        id: "n1-162-check-3",
        prompt: "What is the nuance difference between 「読まずとも分かる」 and 「読みもしないで文句を言う」?",
        choices: [
          "読まずとも = calm 'even without reading'; 読みもしないで = critical 'without EVEN bothering to read!'",
          "They mean the exact same thing.",
          "読まずとも is angry; 読みもしないで is polite.",
          "読みもしないで is classical poetry only.",
        ],
        answerIndex: 0,
        explanation:
          "**`ずとも`** calmly says X isn't even necessary; **`V-stem + もしないで`** criticizes skipping the obvious bare minimum.",
      },
      {
        id: "n1-162-check-4",
        prompt: "Choose the natural completion: この暗号は、プロの専門家（　）解読できなかった。",
        choices: ["ですら", "だに", "たりとも", "ずとも"],
        answerIndex: 0,
        explanation: "**`専門家ですら`** means 'even a professional specialist'—formal, emphatic `さえ`.",
      },
    ],
    takeaway:
      "Sharpen every extreme in JLPT N1 Japanese: **`だに`** for 'not even imagine/budge,' **`すら`** for formal 'even,' **`[1-unit] たりとも〜ない`** for zero tolerance, **`ずとも`** for calm 'even without,' and **`V-stem + もしないで`** for exasperated 'without even!'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Spot extreme particles in N1 prose",
        reason: "Analyze sentences containing だに, すら, and たりとも to see how they anchor negative predicates.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 idioms & four-kanji phrases",
        reason: "Practice 一目瞭然, 微動だにしない, and 元も子もない alongside this lesson's grammar.",
      },
    ],
  },

  "indispensable-nakushitewa": {
    slug: "indispensable-nakushitewa",
    hook: {
      setting:
        "Kissaten Kohaku · 20th Anniversary Evening · Kenji-san raising his cup to thank his regulars—and explaining what makes a neighborhood coffee shop truly exist",
      text: "On Kissaten Kohaku's 20th anniversary, a local reporter asked Kenji-san the secret to staying open for two decades. Kenji-san didn't talk about marketing—he poured a velvety dark roast and delivered four warm, crystalline JLPT N1 expressions in a single breath: 'This shop exists only because of its regulars (`常連客あっての店`),' 'without fresh beans, it simply cannot stand (`新鮮な豆なくしては成り立たない`),' 'without ever cutting corners (`手を抜くことなしに`),' and 'taking care so as never to disappoint anyone (`がっかりさせることのないように`).' Let's master all four!",
    },
    sections: [
      {
        id: "nakushitewa-atteno",
        heading: "1. 'Cannot Exist Without' & 'Owes Everything To': 〜なくしては and 〜あっての",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To express that something is **absolutely indispensable**—remove X and Y collapses—JLPT N1 gives you two gorgeous, deeply respectful partners: **`Noun + なくしては + [Negative]`** (`なくしては`) and **`Noun A + あっての + Noun B`**!",
              "**`Noun + なくしては`** literally means 'without having X' and ALWAYS ends in a **negative** predicate—most famously **`成り立たない`** (cannot stand/function), **`語れない`** (cannot be spoken of), **`実現できない`** (cannot be realized), or **`考えられない`** (is unthinkable): `チーム全員の協力なくしては、この成功はあり得なかった` (without the cooperation of the entire team, this success would have been impossible); `新鮮な豆なくしては、美味しい珈琲は語れない` (you cannot speak of great coffee without fresh beans!).",
              "**`Noun A + あっての + Noun B`** flips that exact same gratitude into a **warm, positive tribute**: **'B exists only because of A / B owes its very existence to A!'** Listen to how heartfelt and natural it sounds in Japanese speeches and essays: **`お客様あっての商売`** (a business exists only because of its customers), **`家族あっての自分`** (I am who I am only because of my family), **`健康あっての人生`** (life is only possible with good health). Notice the clean structural difference: `なくしては` connects to a **negative verb**, while `あっての` connects **two nouns** directly (`A あっての B`)!",
              "You will hear **`あっての`** and **`なくしては`** constantly in Japanese award acceptances, company anniversary speeches, and heartfelt thank-you notes. They are two sides of the exact same coin of Japanese humility and gratitude: acknowledging that no person, shop, or project ever succeeds in isolation, and naming the exact foundation that makes everything possible.",
              "Keep one extra JLPT N1 grammar detail in your pocket: **`なくしては`** can also appear in slightly softer spoken form as **`なくして`** or **`なしには`** (`協力なしには成り立たない`), while **`あっての`** always stays crisp and compact between two nouns (`A あっての B`), making it one of the most elegant ways in the entire Japanese language to honor someone's support.",
            ],
          },
          {
            type: "examples",
            title: "Indispensable Foundations & Heartfelt Gratitude",
            items: [
              {
                jp: "地域の常連客の支えなくしては、この喫茶店は二十年も続かなかっただろう。",
                markup:
                  "{地域|ちいき}の{常連客|じょうれんきゃく}の{支|ささ}えなくしては、この{喫茶店|きっさてん}は{二十年|にじゅうねん}も{続|つづ}かなかっただろう。",
                en: "Without the support of local regulars, this coffee shop probably would not have lasted twenty years.",
                literal:
                  "Local regulars' support without-having, this coffee-shop 20-years-even would-not-have-continued.",
              },
              {
                jp: "地道な基礎研究なくしては、革新的な技術の誕生は望めない。",
                markup:
                  "{地道|じみち}な{基礎研究|きそけんきゅう}なくしては、{革新的|かくしんてき}な{技術|ぎじゅつ}の{誕生|たんじょう}は{望|のぞ}めない。",
                en: "Without steady foundational research, we cannot hope for the birth of innovative technology.",
                literal: "Steady basic-research without-having, innovative technology's birth cannot-hope-for.",
              },
              {
                jp: "どんなに仕事が楽しくても、やはり健康あっての毎日だと最近痛感している。",
                markup:
                  "どんなに{仕事|しごと}が{楽|たの}しくても、やはり{健康|けんこう}あっての{毎日|まいにち}だと{最近|さいきん}{痛感|つうかん}している。",
                en: "No matter how fun work is, I've really felt lately that every day is only possible thanks to good health.",
                literal:
                  "However work fun even-if, after-all health existing-only-because-of every-day is recently keenly-feel.",
              },
              {
                jp: "「お客様あっての店ですから」と、健司さんはいつも笑顔でカウンターに立つ。",
                markup:
                  "「お{客様|きゃくさま}あっての{店|みせ}ですから」と、{健司|けんじ}さんはいつも{笑顔|えがお}でカウンターに{立|た}つ。",
                en: "'Because a shop exists only thanks to its customers,' Kenji-san says, always standing behind the counter with a smile.",
                literal:
                  "'Customers existing-thanks-to shop is because' saying, Kenji-san always smile-with counter at stands.",
              },
            ],
          },
        ],
      },
      {
        id: "kotonashini-kotononaiyouni",
        heading: "2. Formal 'Without' & Careful Precaution: 〜ことなしに, 〜なしに, and 〜ことのないように",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next, meet two polished written ways to say 'without doing X / without X': **`Verb dictionary form + ことなしに`** and **`Noun + なしに / なしで`**!",
              "**`V-dict + ことなしに`** is the formal, dignified sibling of everyday `〜ないで / 〜ずに`: `彼は一度も休むことなしに、三年間毎日日記を書き続けた` (without taking a single day off, he kept writing in his diary every day for three years); `誰にも相談することなしに重要な契約を結んでしまった` (signed an important contract without consulting anyone!). Similarly, **`Noun + なしに`** means 'without [a crucial element]' (`事前の連絡なしに欠席する` — be absent without prior notice; `努力なしに成功は手に入らない` — success cannot be won without effort). Notice that **`ことなしに`** feels crisp, objective, and authoritative—perfect for essays, biographies, and company policies.",
              "Finally, when you want to express **extra-careful, polite precaution**—'so as never to / making sure that X never happens'—upgrade N4 `〜ないように` to **`Verb dictionary form + ことのないように`**! You hear it in polite warnings, workplace reminders, and heartfelt advice: `お忘れ物のないよう（／忘れることのないように）ご注意ください` (please be careful not to leave anything behind); `二度と同じミスを繰り返すことのないように、チェックリストを作った` (we made a checklist so as never to repeat the same mistake again). Adding **`ことの`** gives your precaution a calm, thorough, grown-up weight.",
              "Take a moment to appreciate how cleanly these four expressions work together in real Japanese workplaces: **`あっての`** thanks the team warmly, **`なくしては`** emphasizes what is truly indispensable, **`ことなしに / なしに`** defines strict process discipline, and **`ことのないように`** locks in thoughtful prevention so future projects run even more smoothly! Mastering all four lets you write polished Japanese anniversary messages, project retrospectives, and polite safety reminders with total confidence.",
              "Even in everyday conversations with friends, mentors, and neighborhood shopkeepers like Kenji-san, slipping in a warm phrase like `健康あっての毎日` or `みんなの支えあっての成功` immediately conveys genuine maturity, heartfelt gratitude, quiet humility, and natural Japanese fluency that standard grammar textbooks rarely ever capture in full—making every thank-you feel deeply personal, memorable, sincere, and truly authentic in any setting or occasion, whether you are giving a warm anniversary toast at a local neighborhood coffee shop or thanking your colleagues and close friends after a big product launch.",
            ],
          },
          {
            type: "examples",
            title: "Unbroken Discipline & Thorough Precaution",
            items: [
              {
                jp: "健司さんは二十年間、一度も手を抜くことなしに一杯ずつ丁寧に淹れ続けてきた。",
                markup:
                  "{健司|けんじ}さんは{二十年間|にじゅうねんかん}、{一度|いちど}も{手|て}を{抜|ぬ}くことなしに{一杯|いっぱい}ずつ{丁寧|ていねい}に{淹|い}れ{続|つづ}けてきた。",
                en: "For twenty years, without cutting corners even once, Kenji-san has kept carefully brewing every single cup one by one.",
                literal:
                  "Kenji-san 20-years, once-even cutting-corners without-doing one-cup-each carefully kept-brewing.",
              },
              {
                jp: "事前の許可なしに、社内の機密データを外部へ持ち出すことは固く禁じられている。",
                markup:
                  "{事前|じぜん}の{許可|きょか}なしに、{社内|しゃない}の{機密|きみつ}データを{外部|がいぶ}へ{持|も}ち{出|だ}すことは{固|かた}く{禁|きん}じられている。",
                en: "Taking confidential company data outside without prior permission is strictly prohibited.",
                literal:
                  "Prior permission without, in-house confidential data outside to carrying-out firmly is-prohibited.",
              },
              {
                jp: "二度と同じ不具合を起こすことのないように、テスト工程を全面的に見直した。",
                markup:
                  "{二度|にど}と{同|おな}じ{不具合|ふぐあい}を{起|お}こすことのないように、テスト{工程|こうてい}を{全面的|ぜんめんてき}に{見直|みなお}した。",
                en: "So as never to cause the same bug a second time, we thoroughly overhauled our testing process.",
                literal: "Twice-again same bug causing thing-not-to-exist-so-that, test process completely reviewed.",
              },
              {
                jp: "せっかくの旅行で体調を崩すことのないよう、前日は早めに休んでくださいね。",
                markup:
                  "せっかくの{旅行|りょこう}で{体調|たいちょう}を{崩|くず}すことのないよう、{前日|ぜんじつ}は{早|はや}めに{休|やす}んでくださいね。",
                en: "So that you don't fall ill on your long-awaited trip, please get some early rest the night before!",
                literal: "Special trip on health wrecking thing-not-to-exist-so-that, day-before early please-rest.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Keep なくしては Paired with a Negative Ending!",
            wrong: {
              jp: "みんなの協力なくしては、この企画は大成功した。",
              markup: "みんなの{協力|きょうりょく}なくしては、この{企画|きかく}は{大成功|だいせいこう}した。",
              literal: "Without everyone's cooperation, this project was a huge success.",
            },
            right: {
              jp: "みんなの協力なくしては、この企画の成功はあり得なかった。",
              markup:
                "みんなの{協力|きょうりょく}なくしては、この{企画|きかく}の{成功|せいこう}はあり{得|え}なかった。",
              en: "Without everyone's cooperation, the success of this project would have been impossible.",
            },
            explanation:
              "**`〜なくしては`** ALWAYS requires a **negative** predicate (`成り立たない`, `あり得ない`, `できない`, `語れない`). For a positive tribute, use **`〜あっての`** (`みんなの協力あっての成功だ`).",
          },
        ],
      },
      {
        id: "anniversary-interview-scene",
        heading: "3. Story Scene: Kissaten Kohaku's 20th Anniversary",
        blocks: [
          {
            type: "scene",
            title: "The Local Magazine Interview",
            location: "Kissaten Kohaku · Saturday evening",
            lines: [
              {
                speaker: "Reporter",
                jp: "健司さん、開店二十周年おめでとうございます！これほど長く愛される秘訣は何でしょうか？",
                markup:
                  "{健司|けんじ}さん、{開店|かいてん}{二十周年|にじゅっしゅうねん}おめでとうございます！これほど{長|なが}く{愛|あい}される{秘訣|ひけつ}は{何|なん}でしょうか？",
                en: "Kenji-san, congratulations on your 20th anniversary! What's the secret to being loved for so long?",
              },
              {
                speaker: "Kenji-san",
                jp: "いやあ、特別な秘訣なんてないよ。ただ、常連さんたちの温かい支えあっての店だからね。皆さんの笑顔なくしては、ここまで続けられなかったよ。",
                markup:
                  "いやあ、{特別|とくべつ}な{秘訣|ひけつ}なんてないよ。ただ、{常連|じょうれん}さんたちの{温|あたた}かい{支|ささ}えあっての{店|みせ}だからね。{皆|みな}さんの{笑顔|えがお}なくしては、ここまで{続|つづ}けられなかったよ。",
                en: "Well, there's no special secret. It's simply a shop that exists thanks to our regulars' warm support. Without everyone's smiles, I couldn't have kept going this far.",
              },
              {
                speaker: "Leo",
                jp: "しかも健司さん、二十年間一度も妥協することなしに毎朝五時から豆を焙煎してるんですよね！本当に尊敬します！",
                markup:
                  "しかも{健司|けんじ}さん、{二十年間|にじゅうねんかん}{一度|いちど}も{妥協|だきょう}することなしに{毎朝|まいあさ}{五時|ごじ}から{豆|まめ}を{焙煎|ばいせん}してるんですよね！{本当|ほんとう}に{尊敬|そんけい}します！",
                en: "Plus Kenji-san has roasted the beans every morning from 5:00 AM for twenty years without compromising even once! I truly respect that!",
              },
            ],
            punchline:
              "When the reporter asked for a photo, Mochi strolled across the counter right into the center of the frame—proving Kissaten Kohaku is also `もちあっての店`.",
          },
        ],
      },
      {
        id: "postmortem-scene",
        heading: "4. Story Scene: Locking In Better Habits",
        blocks: [
          {
            type: "scene",
            title: "Monday Morning Team Review",
            location: "Tokyo Office · Conference Room A",
            lines: [
              {
                speaker: "Sato-san",
                jp: "先週のリリース、お疲れさまでした！レオ君の素早い対応なくしては、連休前に復旧できなかったよ。",
                markup:
                  "{先週|せんしゅう}のリリース、お{疲|つか}れさまでした！レオ{君|くん}の{素早|すばや}い{対応|たいおう}なくしては、{連休前|れんきゅうまえ}に{復旧|ふっきゅう}できなかったよ。",
                en: "Great work on last week's release! Without Leo's quick response, we couldn't have recovered before the long weekend.",
              },
              {
                speaker: "Leo",
                jp: "いえ、佐藤さんと部長のサポートあっての解決でした！二度と同じエラーを起こすことのないように、自動テストも追加しておきました。",
                markup:
                  "いえ、{佐藤|さとう}さんと{部長|ぶちょう}のサポートあっての{解決|かいけつ}でした！{二度|にど}と{同|おな}じエラーを{起|お}こすことのないように、{自動|じどう}テストも{追加|ついか}しておきました。",
                en: "Not at all—that fix was only possible thanks to you and Buchō! So as never to trigger the same error again, I also added automated tests.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "うむ、素晴らしい心構えだ。今後は事前のレビューなしに本番へ反映することのないよう、チーム全体で徹底していこう！",
                markup:
                  "うむ、{素晴|すば}らしい{心構|こころがま}えだ。{今後|こんご}は{事前|じぜん}のレビューなしに{本番|ほんばん}へ{反映|はんえい}することのないよう、チーム{全体|ぜんたい}で{徹底|てってい}していこう！",
                en: "Hmm, splendid mindset! Going forward, let's make sure across the entire team that nothing ever ships to production without a prior review!",
              },
            ],
            punchline:
              "Every engineer in the room nodded vigorously—and silently thanked Leo for turning a Friday-night fire drill into a permanent safety net.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Indispensable N1 Links",
            body: "• **Noun + なくしては + [Negative]**: 'Without X, Y cannot exist/happen.'\n• **Noun A + あっての + Noun B**: 'B exists only because of A / owes everything to A.'\n• **V-dict + ことなしに / Noun + なしに**: Formal 'without doing X / without X.'\n• **V-dict + ことのないように**: Careful, thorough precaution ('so as never to...').",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "成り立つ",
        reading: "なりたつ",
        meaning: "to hold true; to be viable; to stand",
        note: "Top partner for なくしては",
      },
      {
        word: "痛感する",
        reading: "つうかんする",
        meaning: "to feel keenly / realize deeply",
        note: "健康あっての毎日だと痛感する",
      },
      {
        word: "手を抜く",
        reading: "てをぬく",
        meaning: "to cut corners; skimp on effort",
        note: "Everyday & craftsman idiom",
      },
      {
        word: "機密",
        reading: "きみつ",
        meaning: "confidential; top-secret (data/info)",
        note: "機密データ = confidential data",
      },
      { word: "秘訣", reading: "ひけつ", meaning: "secret key (to success/longevity)", note: "成功の秘訣" },
      {
        word: "復旧",
        reading: "ふっきゅう",
        meaning: "restoration; recovery (system/service)",
        note: "IT & infrastructure staple",
      },
      { word: "心構え", reading: "こころがまえ", meaning: "mindset; mental preparedness", note: "素晴らしい心構え" },
      {
        word: "徹底",
        reading: "てってい",
        meaning: "thoroughness; enforcing completely",
        note: "徹底する = enforce thoroughly",
      },
    ],
    miniChecks: [
      {
        id: "n1-163-check-1",
        prompt: "Which sentence uses 〜あっての naturally?",
        choices: [
          "ファンの応援あってのアイドルグループだ。",
          "ファンの応援あっての成り立たない。",
          "ファンの応援あっての行かないようにしよう。",
          "ファンの応援あっての休むことなしに。",
        ],
        answerIndex: 0,
        explanation:
          "**`Noun A + あっての + Noun B`** (`ファンの応援あってのアイドルグループ`) directly links two nouns to say B owes its existence to A.",
      },
      {
        id: "n1-163-check-2",
        prompt: "Fill in the blank: 家族の理解（　）、海外での起業は実現できなかっただろう。",
        choices: ["あっての", "なくしては", "ことのないように", "ことなしに"],
        answerIndex: 1,
        explanation:
          "Because the sentence ends with a negative (`実現できなかっただろう`), **`なくしては`** ('without family's understanding') is the exact match.",
      },
      {
        id: "n1-163-check-3",
        prompt: "What does 「二度と同じ過ちを繰り返すことのないように」 express?",
        choices: [
          "They repeated the same mistake twice.",
          "Careful precaution so as never to repeat the same mistake again.",
          "Without repeating the mistake, they couldn't succeed.",
          "The mistake was impossible to imagine.",
        ],
        answerIndex: 1,
        explanation: "**`V-dict + ことのないように`** expresses formal, thorough precaution ('so as never to...').",
      },
      {
        id: "n1-163-check-4",
        prompt: "Choose the natural completion: 彼は一度も弱音を吐く（　）、最後までやり抜いた。",
        choices: ["あっての", "なくしては", "ことなしに", "たりとも"],
        answerIndex: 2,
        explanation: "**`V-dict + ことなしに`** (`弱音を吐くことなしに`) is formal 'without complaining even once.'",
      },
    ],
    takeaway:
      "Express gratitude, necessity, and care with N1 elegance: **`〜なくしては`** (+ negative) for what cannot stand without X, **`〜あっての`** for positive tributes, **`〜ことなしに / なしに`** for formal 'without,' and **`〜ことのないように`** for thorough precaution.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare なくしては vs. あっての",
        reason:
          "See how flipping from negative predicate to noun-noun link changes the emotional warmth of a sentence.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill N1 workplace & craft nouns",
        reason: "Review 成り立つ, 痛感する, 秘訣, and 心構え to strengthen N1 reading comprehension.",
      },
    ],
  },

  "no-way-to-subeganai": {
    slug: "no-way-to-subeganai",
    hook: {
      setting:
        "Outside Leo's Apartment Door · Sunday night, 10:15 PM · Wearing house slippers, holding a bag of convenience-store ice cream, and realizing his spare key is sitting peacefully on his kitchen table",
      text: "Standing in his hallway in house slippers with a melting pint of matcha ice cream, Leo discovered the exact moment JLPT N1 helplessness grammar comes alive. With the auto-lock clicked shut and his phone at 2% battery, he had **no way left** to open the door (`開ける術がない`), **couldn't climb up to his third-floor balcony even if he wanted to** (`登ろうにも登れない`), was **completely helpless** (`どうにもならない`), knew panicking **wouldn't help no matter what** (`焦ってもどうにもならない`), and admitted that sleeping on the welcome mat was **unrealistic** (`玄関前で寝るのには無理がある`). Five vivid N1 expressions for when every door is literally locked!",
    },
    sections: [
      {
        id: "subeganai-younimo",
        heading: "1. No Means Left & 'Even If I Wanted To, I Couldn't': 〜術がない and 〜ようにも〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two dramatic, crystal-clear N1 expressions for **total roadblocks**: **`Verb dictionary form + 術がない`** (`すべがない` — literally 'there is no method/means') and **`Verb volitional + にも + Same Verb (negative potential)`** (`〜ようにも〜ない`)!",
              "**`V-dict + 術がない`** (often written in hiragana `すべがない` too) means **'there is no way / no means left to do X.'** It sounds far more poignant and final than everyday `方法がない`—like looking out at a dead end with empty hands: `連絡先が分からないので、確かめる術がない` (since I don't know their contact info, there is no way to verify); `遠く離れた故郷の家族を助ける術がなく、胸が痛んだ` (having no way to help my family far away in my hometown broke my heart).",
              "**`V-volitional + にも + V-potential-negative`** (`行こうにも行けない`, `話そうにも話せない`, `寝ようにも寝られない`) means **'even if I wanted to do X, I simply CANNOT!'** Look at that unmistakable echo rhythm: you take the **volitional form** (`登ろう`, `買おう`, `連絡しよう`), add **`にも`**, and follow it with the **negative potential** of the exact same verb (`登れない`, `買えない`, `連絡できない`)! `財布を忘れて、買おうにも買えない` (forgot my wallet, so even if I want to buy it I can't!); `喉が痛くて、声を出そうにも出せない` (my throat hurts so much I couldn't make a sound even if I tried!).",
              "Notice how vivid and dramatic that verb echo feels compared to plain `できない`: saying `入れない` simply states a fact, whereas saying **`入ろうにも入れない`** paints the entire frustrating scene of wanting desperately to step inside yet being completely blocked by an immovable obstacle—whether it is a locked apartment door or a mountain of deadlines!",
            ],
          },
          {
            type: "examples",
            title: "Dead Ends & Blocked Intentions",
            items: [
              {
                jp: "合鍵も部屋の中に置いてきてしまい、今の私にはドアを開ける術がない。",
                markup:
                  "{合鍵|あいかぎ}も{部屋|へや}の{中|なか}に{置|お}いてきてしまい、{今|いま}の{私|わたし}にはドアを{開|あ}ける{術|すべ}がない。",
                en: "I even left my spare key inside the room, so right now I have no way at all to open the door.",
                literal: "Spare-key also room inside left-behind-completely, present me to door open means-not-exists.",
              },
              {
                jp: "当時の記録がまったく残っていないため、真相を知る術はない。",
                markup:
                  "{当時|とうじ}の{記録|きろく}がまったく{残|のこ}っていないため、{真相|しんそう}を{知|し}る{術|すべ}はない。",
                en: "Because no records from that time remain at all, there is no way to know the truth.",
                literal: "At-that-time records completely remain-not because, true-facts know means-not-exists.",
              },
              {
                jp: "三階のベランダなんて、外から登ろうにも登れるはずがない。",
                markup: "{三階|さんがい}のベランダなんて、{外|そと}から{登|のぼ}ろうにも{登|のぼ}れるはずがない。",
                en: "A third-floor balcony—even if I wanted to climb it from outside, there's no way I could!",
                literal:
                  "Third-floor balcony such-as, outside from want-to-climb-even can-climb expectation-not-exists.",
              },
              {
                jp: "仕事が山積みで、休もうにも休めない状況が二週間も続いている。",
                markup:
                  "{仕事|しごと}が{山積|やまづ}みで、{休|やす}もうにも{休|やす}めない{状況|じょうきょう}が{二週間|にしゅうかん}も{続|つづ}いている。",
                en: "With work piled sky-high, a situation where I couldn't rest even if I wanted to has lasted two whole weeks.",
                literal: "Work mountain-piled-with, want-to-rest-even cannot-rest situation two-weeks-even continues.",
              },
            ],
          },
        ],
      },
      {
        id: "dounimo-muri-ga-aru",
        heading:
          "2. Utter Helplessness & Unrealistic Plans: どうにも〜ない, 〜てもどうにもならない, and 〜には無理がある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Rounding out our N1 roadblock toolkit are three super-high-frequency expressions you will hear in both boardrooms and everyday Tokyo life: **`どうにも〜ない`**, **`〜てもどうにもならない`**, and **`〜には無理がある`**!",
              "**`どうにも + [Negative]`** means **'no matter what I try, it simply cannot be helped / utterly impossible!'** (`どうにも我慢できない` — simply cannot stand it anymore; `どうにも納得がいかない` — just can't bring myself to accept it; `どうにも思い出せない` — just can't remember no matter how hard I rack my brain!). Right beside it sits **`Verb て-form + もどうにもならない`**, meaning **'even if you do X, it won't change a thing / it's no use doing X!'** (`今さら後悔してもどうにもならない` — regretting it now won't change a thing; `一人で悩んでいてもどうにもならない` — worrying alone won't solve anything!).",
              "Finally, **`Verb-dict の / Noun + には無理がある`** (`にはむりがある`) is the polite, analytical way to say **'there is something unrealistic / strained / forced about X!'** Instead of blurting out `それは無理だ！` ('That's impossible!'), Japanese professionals and critics calmly observe: `三日で全ページを作り直すのには無理がある` (rebuilding every page in three days is unrealistic); `そのスケジュールには少し無理があると思います` (I think that schedule is a bit strained/unrealistic). Soft, objective, and devastatingly persuasive!",
              "In fact, **`〜には無理がある`** is one of the single most valuable workplace diplomacy phrases in all of JLPT N1: because it frames the issue as an objective flaw in the *plan* rather than a personal failure of the *people*, Japanese managers immediately listen with respect rather than getting defensive! Combine it with **`術がない`**, **`ようにも〜ない`**, **`どうにも〜ない`**, and **`てもどうにもならない`**, and you can describe every shade of impossibility—from comedic apartment lockouts to calm executive schedule pushback—without ever sounding blunt or defeated.",
              "Whether you are reading a suspenseful Japanese novel where the hero has no way out (`逃げる術がない`) or negotiating a realistic project timeline with your team in Tokyo, these five expressions give you razor-sharp clarity, calm professionalism, and effortless N1 poise under pressure whenever real life throws a locked door, a sudden setback, or an impossible deadline right in your path—helping you handle every unexpected roadblock with calm grace and humor.",
            ],
          },
          {
            type: "examples",
            title: "Can't Be Helped, No Use Worrying & Politely Calling Out Unrealistic Plans",
            items: [
              {
                jp: "あの俳優の名前、顔は浮かんでいるのに、どうにも思い出せない！",
                markup:
                  "あの{俳優|はいゆう}の{名前|なまえ}、{顔|かお}は{浮|う}かんでいるのに、どうにも{思|おも}い{出|だ}せない！",
                en: "That actor's name—I can picture his face clearly, yet I simply cannot remember it no matter what!",
                literal: "That actor's name, face is-floating even-though, no-way-at-all cannot-recall!",
              },
              {
                jp: "終わってしまった失敗をいつまでも悔やんでいても、どうにもならないよ。",
                markup: "{終|お}わってしまった{失敗|しっぱい}をいつまでも{悔|く}やんでいても、どうにもならないよ。",
                en: "No matter how long you keep regretting a mistake that's already over, it won't change a thing!",
                literal: "Ended-completely failure forever regretting-even, becomes-nothing-at-all.",
              },
              {
                jp: "この予算と人数で一週間以内にイベントを準備するのには、さすがに無理がある。",
                markup:
                  "この{予算|よさん}と{人数|にんずう}で{一週間以内|いっしゅうかんいない}にイベントを{準備|じゅんび}するのには、さすがに{無理|むり}がある。",
                en: "Preparing the event within a week with this budget and headcount is honestly unrealistic.",
                literal:
                  "This budget and headcount with one-week-within event preparing-in, truly strain/impossibility exists.",
              },
              {
                jp: "その推理小説の結末には、ちょっと展開に無理がある気がした。",
                markup:
                  "その{推理小説|すいりしょうせつ}の{結末|けつまつ}には、ちょっと{展開|てんかい}に{無理|むり}がある{気|き}がした。",
                en: "With the ending of that mystery novel, the plot twist felt a bit forced/far-fetched to me.",
                literal: "That mystery-novel's ending in, a-little development in strain exists feeling-did.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Always Match Both Verbs in 〜ようにも〜ない!",
            wrong: {
              jp: "鍵を忘れて、入ろうにも開けられない。",
              markup: "{鍵|かぎ}を{忘|わす}れて、{入|はい}ろうにも{開|あ}けられない。",
              literal: "Forgetting my key, even wanting to enter, I cannot open (mismatched verbs).",
            },
            right: {
              jp: "鍵を忘れて、入ろうにも入れない（／開けようにも開けられない）。",
              markup:
                "{鍵|かぎ}を{忘|わす}れて、{入|はい}ろうにも{入|はい}れない（／{開|あ}けようにも{開|あ}けられない）。",
              en: "I forgot my key, so even if I want to go in, I can't!",
            },
            explanation:
              "**`〜ようにも〜ない`** echoes the **exact same verb** in volitional + negative potential (`入ろうにも入れない`, `開けようにも開けられない`).",
          },
        ],
      },
      {
        id: "lockout-scene",
        heading: "3. Story Scene: The Matcha Ice-Cream Lockout",
        blocks: [
          {
            type: "scene",
            title: "Slippers in the Hallway at 10:15 PM",
            location: "Outside Leo's Apartment · Sunday, 10:15 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "もしもしダイキ！？ごめん、助けて！コンビニ行ったらオートロック閉まっちゃって、部屋に入ろうにも入れないんだよ！",
                markup:
                  "もしもしダイキ！？ごめん、{助|たす}けて！コンビニ{行|い}ったらオートロック{閉|し}まっちゃって、{部屋|へや}に{入|はい}ろうにも{入|はい}れないんだよ！",
                en: "Hello, Daiki?! Sorry, help me! I went to the konbini and the auto-lock clicked shut—even though I want to get into my room, I can't!",
              },
              {
                speaker: "Daiki",
                jp: "うわ、やっちまったな！管理人さんはもう帰ってるから、今夜は鍵を開ける術がないじゃん。今からうちに来いよ！",
                markup:
                  "うわ、やっちまったな！{管理人|かんりにん}さんはもう{帰|かえ}ってるから、{今夜|こんや}は{鍵|かぎ}を{開|あ}ける{術|すべ}がないじゃん。{今|いま}からうちに{来|こ}いよ！",
                en: "Oof, you really did it! The building manager's already gone home, so there's no way to unlock it tonight. Come crash at my place right now!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう、神様！！ここで焦ってもどうにもならないし、溶けかけの抹茶アイス持っていくよ！",
                markup:
                  "ありがとう、{神様|かみさま}！！ここで{焦|あせ}ってもどうにもならないし、{溶|と}けかけの{抹茶|まっちゃ}アイス{持|も}っていくよ！",
                en: "Thank you, you're a lifesaver!! Panicking here won't change a thing anyway—I'll bring over this half-melted matcha ice cream!",
              },
            ],
            punchline:
              "Leo arrived at Daiki's apartment in house slippers clutching two spoons and a pint of matcha soup—and immediately ordered a magnetic key hook the next morning.",
          },
        ],
      },
      {
        id: "schedule-pushback-scene",
        heading: "4. Story Scene: Pushing Back Politely on an Unrealistic Deadline",
        blocks: [
          {
            type: "scene",
            title: "Keeping the Schedule Sane",
            location: "Tokyo Office · Tuesday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "部長、新しいランディングページの件ですが、今週の金曜日までに全言語対応を終えるのには少し無理があると思います。",
                markup:
                  "{部長|ぶちょう}、{新|あたら}しいランディングページの{件|けん}ですが、{今週|こんしゅう}の{金曜日|きんようび}までに{全言語対応|ぜんげんごたいおう}を{終|お}えるのには{少|すこ}し{無理|むり}があると{思|おも}います。",
                en: "Buchō, regarding the new landing page, I think finishing full multi-language support by this Friday is a bit unrealistic.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "なるほど。確かに翻訳チェックまで含めると、三日で終わらせようにも終わらせられないか。",
                markup:
                  "なるほど。{確|たし}かに{翻訳|ほんやく}チェックまで{含|ふく}めると、{三日|みっか}で{終|お}わらせようにも{終|お}わらせられないか。",
                en: "I see. True—including translation review, even if we wanted to finish in three days, we couldn't.",
              },
              {
                speaker: "Sato-san",
                jp: "はい、無理して品質を落としてはどうにもなりませんから、来週水曜日の公開に調整しましょう！",
                markup:
                  "はい、{無理|むり}して{品質|ひんしつ}を{落|お}としてはどうにもなりませんから、{来週|らいしゅう}{水曜日|すいようび}の{公開|こうかい}に{調整|ちょうせい}しましょう！",
                en: "Right—pushing too hard and dropping quality won't do anyone any good, so let's adjust the launch to next Wednesday!",
              },
            ],
            punchline:
              "Using calm, objective **`〜には無理がある`** turned a potential crunch-week meltdown into a clean, respected schedule adjustment in thirty seconds flat.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five N1 Roadblock & Helplessness Patterns",
            body: "• **V-dict + 術がない**: 'There is no way/means left to...' (`開ける術がない`, `知る術はない`).\n• **V-volitional + にも + V-potential-neg**: 'Even if I wanted to, I couldn't' (`入ろうにも入れない`).\n• **どうにも + [Negative]**: 'Simply cannot... no matter what' (`どうにも思い出せない`).\n• **V-て + もどうにもならない**: 'Even if you do X, it won't help/change a thing.'\n• **V-dict の / N + には無理がある**: Polite, analytical 'X is unrealistic / strained / forced.'",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "術", reading: "すべ", meaning: "means; way; method (literary)", note: "知る術がない = no way to know" },
      {
        word: "合鍵",
        reading: "あいかぎ",
        meaning: "spare key / duplicate key",
        note: "Essential Tokyo apartment word",
      },
      { word: "真相", reading: "しんそう", meaning: "the true facts; truth of a matter", note: "真相を知る術はない" },
      { word: "山積み", reading: "やまづみ", meaning: "piled up like a mountain", note: "仕事が山積みだ" },
      { word: "悔やむ", reading: "くやむ", meaning: "to regret deeply; lament", note: "悔やんでもどうにもならない" },
      {
        word: "展開",
        reading: "てんかい",
        meaning: "plot development; unfolding",
        note: "展開に無理がある = forced plot",
      },
      {
        word: "管理人",
        reading: "かんりにん",
        meaning: "building manager / superintendent",
        note: "Apartment life staple",
      },
      { word: "品質", reading: "ひんしつ", meaning: "quality (of product/work)", note: "品質を落とす = lower quality" },
    ],
    miniChecks: [
      {
        id: "n1-164-check-1",
        prompt: "Which sentence uses 〜ようにも〜ない grammatically?",
        choices: [
          "スマホの充電が切れて、連絡しようにも連絡できない。",
          "スマホの充電が切れて、連絡しようにも電話できない。",
          "スマホの充電が切れて、連絡するにも連絡できない。",
          "スマホの充電が切れて、連絡しようにも連絡した。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜ようにも〜ない`** echoes the **same verb** in volitional + negative potential (`連絡しようにも連絡できない`).",
      },
      {
        id: "n1-164-check-2",
        prompt: "Fill in the blank: 証人も記録もすべて失われてしまい、今では事実を確かめる（　）。",
        choices: ["術がない", "羽目になる", "ずじまいだ", "あっての"],
        answerIndex: 0,
        explanation: "**`確かめる術がない`** means 'there is no way/means left to verify the facts.'",
      },
      {
        id: "n1-164-check-3",
        prompt: "Which phrase politely and analytically calls out an unrealistic deadline?",
        choices: [
          "明日までに全部終わらせるのには無理があると思います。",
          "明日までに全部終わらせる術がないぞ！",
          "明日までに全部終わらせずじまいだ。",
          "明日までに全部終わらせる始末だ。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜のには無理がある`** is the poised, objective way to flag an unrealistic plan or schedule in Japanese workplaces.",
      },
      {
        id: "n1-164-check-4",
        prompt: "What does 「今さら焦ってもどうにもならない」 mean?",
        choices: [
          "If we hurry now, everything will be fine.",
          "Panicking now won't help or change a thing.",
          "We are forced to panic now.",
          "Even without panicking, we'll be late.",
        ],
        answerIndex: 1,
        explanation: "**`〜てもどうにもならない`** means 'even if you do X, it won't change anything / it's no use.'",
      },
    ],
    takeaway:
      "Express dead ends and realistic limits with N1 clarity: **`〜術がない`** for having no means left, **`〜ようにも〜ない`** for 'couldn't even if I wanted to,' **`どうにも〜ない / 〜てもどうにもならない`** for utter helplessness, and **`〜には無理がある`** for politely flagging unrealistic plans.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Drill volitional & potential forms",
        reason:
          "Pairing volitional + negative potential (`登ろうにも登れない`) becomes automatic with fast conjugation recall.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Analyze N1 helplessness clauses",
        reason: "See how 術がない and には無理がある appear in Japanese news and workplace discussions.",
      },
    ],
  },
};
