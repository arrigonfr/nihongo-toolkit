// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "koto-family-n2": {
    slug: "koto-family-n2",
    hook: {
      setting:
        "Saturday morning · Arriving at Kissaten Kohaku ten minutes early only to find Mika already at the window table",
      text: "Just like `もの` unlocked nine N2 expressions, its sibling noun **`こと`** (`事`) unlocks five of JLPT N2's most expressive sentence frames! Walking into Kissaten Kohaku, Leo isn't surprised one bit to see Mika already seated with two menus: '**Because it's Mika we're talking about** (**`ミカさんのことだから`**), of course she's ten minutes early!' **Fortunately** (**`幸いなことに`**), she snagged the sunny window table! When Leo asks how to master N2 reading speed, Mika shares crisp mentor advice—'The key **is to** read a little every day (**`毎日少しずつ読むことだ`**), though just reading fast **doesn't mean** you understood it (**`理解したことにはならない`**)!'—and sighs, '**How** happy I'll be (**`どんなに嬉しいことか`**) when you pass!'",
    },
    sections: [
      {
        id: "kotoda-and-kotodakara",
        heading: "1. Direct Core Advice (〜ことだ) & Character-Based 'Because' (〜ことだから)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start **The `こと` Family** with two everyday N2 workhorses that immediately make your advice and people-reading sound 100% native:",
              "• **`V(dictionary / ない) + ことだ`** ('the best thing to do is… / you really ought to…'): delivers **crisp, practical, direct advice**! **`上手になりたければ、毎日声に出して練習することだ`** ('If you want to improve, the thing to do is practice out loud every day'), **`無理をしないことだ`** ('The key is not to overdo it'). Compare it with `〜ものだ` (timeless universal wisdom): **`〜ことだ`** is **actionable, right-now advice** for a specific goal!\n• **`[Person] + のことだから`** ('because it's [Person] we're talking about — knowing their personality…'): predicts a **natural outcome directly from someone's well-known character**! **`几帳面な佐藤さんのことだから、資料はもう完璧にできているはずだ`** ('Knowing meticulous Sato-san, the slides must already be flawlessly done!'), **`うっかり者の彼のことだから、また傘を忘れたに違いない`** ('Knowing scatterbrained him, he definitely forgot his umbrella again!'). Notice it ONLY attaches to **people (or named animals like Mochi!)**, never to inanimate objects like `このパソコンのことだから`!",
            ],
          },
          {
            type: "examples",
            title: "Practical Advice (〜ことだ) & Character Predictions (〜ことだから)",
            items: [
              {
                jp: "風邪を早く治したいなら、薬を飲んで暖かくして早く寝ることだ。",
                markup:
                  "{風邪|かぜ}を{早|はや}く{治|なお}したいなら、{薬|くすり}を{飲|の}んで{暖|あたた}かくして{早|はや}く{寝|ね}ることだ。",
                en: "If you want to cure your cold quickly, the thing to do is take medicine, stay warm, and go to bed early.",
                literal: "Cold quickly cure-want-if, medicine taking warmly early sleep thing-is.",
              },
              {
                jp: "時間に厳しい高橋部長のことだから、きっと十分前には会場に着いているよ。",
                markup:
                  "{時間|じかん}に{厳|きび}しい{高橋部長|たかはしぶちょう}のことだから、きっと{十分前|じゅっぷんまえ}には{会場|かいじょう}に{着|つ}いているよ。",
                en: "Because it's punctual Manager Takahashi we're talking about, he's surely arriving at the venue ten minutes early.",
                literal:
                  "Time-about strict Manager-Takahashi-of thing-because, surely 10-minutes-before venue-at arrived-is.",
              },
            ],
          },
        ],
      },
      {
        id: "kotoka-and-kotoni",
        heading: "2. Heartfelt Exclamation (どんなに〜ことか) & Emotional Framing (〜ことに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two deeply expressive N2 framing patterns that lift your speeches, thank-you letters, and stories:",
              "• **`どんなに / どれほど / なんと + [clause] + ことか`** ('how [adj/much] it was…!!'): expresses **deep, overflowing emotion** that plain words can barely measure! **`合格の知らせを聞いたとき、どんなに嬉しかったことか！`** ('How overjoyed I was when I heard the news that I passed!'), **`これまで何度あきらめそうになったことか`** ('How many times up to now I almost gave up!').\n• **`[Emotion/Fortune Adj] + ことに`** ('happily / surprisingly / regrettably…'): puts your **emotional reaction right at the start of the sentence** like a headline! **`幸いなことに、電車は予定どおり動いていた`** ('Fortunately, the trains were running on schedule'), **`驚いたことに、彼は独学でN2に合格したそうだ`** ('Surprisingly, I heard he passed N2 through self-study!'), **`残念なことに、チケットは売り切れていた`** ('Regrettably, the tickets were sold out'). Notice the clean attachment: **`幸いなことに`** (`な-adj + な`), **`嬉しいことに`** (`い-adj`), **`驚いたことに`** (`Vた`)!",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt Exclamation (〜ことか) & Emotional Headlines (〜ことに)",
            items: [
              {
                jp: "皆さんの温かい応援が、どれほど私の力になったことか分かりません。",
                markup:
                  "{皆|みな}さんの{温|あたた}かい{応援|おうえん}が、どれほど{私|わたし}の{力|ちから}になったことか{分|わ}かりません。",
                en: "I can't even express how much everyone's warm support became my strength.",
                literal: "Everyone's warm cheering, how-much my strength became thing-question know-not.",
              },
              {
                jp: "幸いなことに、台風は夜のうちに通り過ぎて朝には快晴になった。",
                markup:
                  "{幸|さいわ}いなことに、{台風|たいふう}は{夜|よる}のうちに{通|とお}り{過|す}ぎて{朝|あさ}には{快晴|かいせい}になった。",
                en: "Fortunately, the typhoon passed during the night and by morning it was crystal clear.",
                literal: "Fortunate-na thing-to, typhoon night-within passed-through morning-by clear-sky became.",
              },
            ],
          },
        ],
      },
      {
        id: "kotoniha-naranai",
        heading: "3. Sharp Logic Check: 〜ことにはならない ('Just Because X Doesn't Mean Y')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet a razor-sharp analytical pattern beloved by JLPT N2 essay writers and thoughtful debaters: **`V(plain) / だからといって + 〜ことにはならない`** ('just doing X does NOT mean Y / does NOT amount to Y')!",
              "**`単語をたくさん暗記したからといって、会話ができるようになったことにはならない`** ('Just because you memorized lots of vocabulary doesn't mean you've become able to hold a conversation'), **`謝らないのは、反省していないことにはならない`** ('Not apologizing right away doesn't necessarily mean they don't feel sorry'), **`参加するだけでは、協力したことにはならない`** ('Merely attending doesn't count as having cooperated'). Notice how calmly and logically **`ことにはならない`** separates **appearance from true substance**!",
            ],
          },
          {
            type: "examples",
            title: "Separating Surface From Substance With 〜ことにはならない",
            items: [
              {
                jp: "形だけ謝っても、原因を直さなければ解決したことにはならない。",
                markup:
                  "{形|かたち}だけ{謝|あやま}っても、{原因|げんいん}を{直|なお}さなければ{解決|かいけつ}したことにはならない。",
                en: "Even if you apologize for form's sake, unless you fix the root cause it doesn't count as having solved it.",
                literal: "Form-only apologize-even, cause fix-not-if solved-thing-to becomes-not.",
              },
              {
                jp: "会議に出席しただけでは、プロジェクトに貢献したことにはならない。",
                markup:
                  "{会議|かいぎ}に{出席|しゅっせき}しただけでは、プロジェクトに{貢献|こうけん}したことにはならない。",
                en: "Merely attending the meeting does not mean you contributed to the project.",
                literal: "Meeting-at attended-only-by, project-to contributed-thing-to becomes-not.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Five-Piece N2 こと Family",
            body: "Vことだ = practical core advice. [Person]のことだから = predicting from their character. どんなに〜ことか = heartfelt exclamation. [Adj/Vた]ことに = emotional headline (幸いなことに). 〜ことにはならない = 'doesn't mean / doesn't count as Y!'",
          },
        ],
      },
      {
        id: "window-seat-study-scene",
        heading: "4. Story Time: Early-Bird Mika & The Art of N2 Reading",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Grab the sunny window seat at Kissaten Kohaku with Leo and Mika as they map out Leo's JLPT N2 reading plan—putting **`ことだから`**, **`幸いなことに`**, **`驚いたことに`**, **`ことだ`**, **`ことにはならない`**, and **`どんなに〜ことか`** into warm, effortless Saturday banter!",
              "Listen closely to how naturally each **`こと`** pattern handles its own job across both scenes: Leo predicts Mika's early arrival with **`ミカさんのことだから`**; Mika celebrates snagging the sunny corner with **`幸いなことに`**; Kenji-san surprises them with **`驚いたことに`** and delivers crisp study advice with **`毎日少しずつ読むことだ`**; Mika adds a sharp reality check with **`理解したことにはならない`**; and Leo wraps up with heartfelt **`どんなに嬉しいことか`**!",
              "Keep one tiny grammar detail in mind before you open your N2 reader alongside Leo: in **`[Emotion] + ことに`**, ONLY words expressing **feelings, luck, or reactions** (`嬉しいことに`, `残念なことに`, `不思議なことに`, `困ったことに`, `驚いたことに`) can sit before `ことに`—never plain neutral facts like `赤いことに` or `食べたことに`! And remember that **`〜ことだから`** strictly requires a **person (or animal with personality)** right before `の`, followed by a confident guess (`〜はずだ`, `〜に違いない`, `きっと〜だろう`). Lock in those two quick checks and the entire **`こと`** family is yours!",
              "Also notice how **`〜ことだ`** compares cleanly with **`〜べきだ`** ('should/ought to') and **`〜ものだ`** ('timeless general truth'): when a coach, senior colleague, or friend gives you **practical, concrete, step-by-step advice** for getting a real result (`まずは毎日十分でも音読することだ` — 'First, the key is to read aloud for even ten minutes every day'), **`〜ことだ`** sounds focused, calm, and actionable rather than preachy. Meanwhile, **`どんなに〜ことか`** often pairs with **`分からない`** (`どれほど助かったことか分かりません` — 'I can't even tell you how much that helped!') to deliver some of the warmest, most heartfelt gratitude in formal Japanese speeches and thank-you notes!",
              "Pull up a chair beside Leo and Mika at the sunny window table of Kissaten Kohaku and watch all five **`こと`** patterns shine in real Saturday study banter—from character predictions and lucky window seats to sharp N2 reading advice! Pay close attention to how naturally Leo's spoken Japanese flows once he combines character-based **`ことだから`**, emotional **`幸いなことに`**, practical **`ことだ`**, logical **`ことにはならない`**, and heartfelt **`どんなに嬉しいことか`** into one lively morning conversation that feels completely effortless from the very first greeting right through the final cup of hot coffee and study notes!",
            ],
          },
          {
            type: "scene",
            title: "Ten Minutes Early as Always",
            location: "Kissaten Kohaku · Saturday 10:00 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、やっぱりミカさんもう着いてる！時間に正確なミカさんのことだから、きっと先に窓際の席を取ってくれてると思ったよ。",
                markup:
                  "あ、やっぱりミカさんもう{着|つ}いてる！{時間|じかん}に{正確|せいかく}なミカさんのことだから、きっと{先|さき}に{窓際|まどぎわ}の{席|せき}を{取|と}ってくれてると{思|おも}ったよ。",
                en: "Aha, sure enough Mika is already here! Because it's punctual Mika we're talking about, I knew she'd surely have grabbed the window seat ahead of time!",
              },
              {
                speaker: "Mika",
                jp: "ふふ、大当たり！幸いなことに、ちょうどさっき一番日当たりのいい席が空いたんだ。しかも驚いたことに、今日はもちが隣でずっと待ってたんだよ！",
                markup:
                  "ふふ、{大当|おおあ}たり！{幸|さいわ}いなことに、ちょうどさっき{一番|いちばん}{日当|ひあ}たりのいい{席|せき}が{空|あ}いたんだ。しかも{驚|おどろ}いたことに、{今日|きょう}はもちが{隣|となり}でずっと{待|ま}ってたんだよ！",
                en: "Hehe, bullseye! Fortunately, the sunniest seat opened up just a moment ago. Plus, surprisingly, Mochi was waiting right beside me the whole time today!",
              },
              {
                speaker: "Leo",
                jp: "おおっ、もちも僕たちのN2勉強会を応援してくれてるんだね！",
                markup: "おおっ、もちも{僕|ぼく}たちのN2{勉強会|べんきょうかい}を{応援|おうえん}してくれてるんだね！",
                en: "Whoa, Mochi is cheering on our N2 study session too!",
              },
            ],
            punchline: "Mochi gave one dignified yawn and settled squarely onto Leo's highlighter pouch.",
          },
          {
            type: "scene",
            title: "Cracking N2 Reading Speed",
            location: "Kohaku Window Table · 10:25 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うーん、N2の長文読解って長いなあ。とにかく速く読む練習をすればいいのかな？",
                markup:
                  "うーん、N2の{長文読解|ちょうぶんどっかい}って{長|なが}いなあ。とにかく{速|はや}く{読|よ}む{練習|れんしゅう}をすればいいのかな？",
                en: "Hmm, N2 long reading passages are so long! Should I just practice reading as fast as possible?",
              },
              {
                speaker: "Mika",
                jp: "ううん、目を速く動かしただけでは、内容を本当に理解したことにはならないよ。まずは接続詞に注目して、段落の要点をつかむことだね！",
                markup:
                  "ううん、{目|め}を{速|はや}く{動|うご}かしただけでは、{内容|ないよう}を{本当|ほんとう}に{理解|りかい}したことにはならないよ。まずは{接続詞|せつぞくし}に{注目|ちゅうもく}して、{段落|だんらく}の{要点|ようてん}をつかむことだね！",
                en: "Nope—merely moving your eyes fast doesn't mean you truly understood the content. First, the key is to focus on connectors and grasp each paragraph's main point!",
              },
              {
                speaker: "Leo",
                jp: "なるほど！これで今年N2に一発合格できたら、どんなに嬉しいことか！よし、毎日一記事ずつ読むぞ！",
                markup:
                  "なるほど！これで{今年|ことし}N2に{一発合格|いっぱつごうかく}できたら、どんなに{嬉|うれ}しいことか！よし、{毎日|まいにち}{一記事|ひときじ}ずつ{読|よ}むぞ！",
                en: "I see! If I can pass N2 on the first try this year with this, how happy I'll be! Alright, I'm reading one article every single day!",
              },
            ],
            punchline: "By noon, Leo had knocked out two full newspaper columns—with zero dictionary panic.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ことだから for Inanimate Things or Weather!",
            wrong: {
              jp: "この古いパソコンのことだから、またすぐフリーズするよ。",
              markup: "この{古|ふる}いパソコンのことだから、またすぐフリーズするよ。",
              literal: "ことだから ONLY predicts from a PERSON's (or pet's) well-known character!",
            },
            right: {
              jp: "慎重な彼女のことだから、きっと何重にも確認しているはずだ。",
              markup:
                "{慎重|しんちょう}な{彼女|かのじょ}のことだから、きっと{何重|なんじゅう}にも{確認|かくにん}しているはずだ。",
              en: "Knowing careful her, she has surely double- and triple-checked everything.",
            },
            explanation:
              "Always place a person (or named character) before 〜のことだから—never an object, machine, or weather event!",
          },
          {
            type: "pitfall",
            title: "Keep Emotional Words Before 〜ことに (Not Plain Factual Verbs!)",
            wrong: {
              jp: "食べたことに、そのラーメンはとても美味しかった。",
              markup: "{食|た}べたことに、そのラーメンはとても{美味|おい}しかった。",
              literal: "Plain action verbs like 食べた cannot form an emotional headline with ことに.",
            },
            right: {
              jp: "嬉しいことに、そのラーメン屋がうちの近所にオープンした！",
              markup: "{嬉|うれ}しいことに、そのラーメン{屋|や}がうちの{近所|きんじょ}にオープンした！",
              en: "Happily, that ramen shop opened right in my neighborhood!",
            },
            explanation:
              "Use emotion/reaction words before ことに: 幸いなことに, 嬉しいことに, 残念なことに, 驚いたことに, 困ったことに, 不思議なことに!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ことだ",
        reading: "〜ことだ",
        meaning: "the thing to do is ~ / you ought to ~ (direct advice)",
        note: "毎日練習することだ",
      },
      {
        word: "〜のことだから",
        reading: "〜のことだから",
        meaning: "because it's [Person] we're talking about...",
        note: "Predicts from someone's known personality",
      },
      {
        word: "どんなに〜ことか",
        reading: "どんなに〜ことか",
        meaning: "how [adj/much] ~!! (deep exclamation)",
        note: "Pairs with どんなに / どれほど / なんと",
      },
      {
        word: "［感情］＋ことに",
        reading: "〜ことに",
        meaning: "fortunately / surprisingly / regrettably...",
        note: "幸いなことに, 驚いたことに, 残念なことに",
      },
      {
        word: "〜ことにはならない",
        reading: "〜ことにはならない",
        meaning: "doesn't mean ~ / doesn't count as ~",
        note: "理解したことにはならない",
      },
      { word: "独学", reading: "どくがく", meaning: "self-study / teaching oneself", note: "独学で合格する" },
      {
        word: "長文読解",
        reading: "ちょうぶんどっかい",
        meaning: "long-passage reading comprehension",
        note: "JLPT N2/N1 core skill",
      },
      { word: "段落", reading: "だんらく", meaning: "paragraph", note: "段落の要点をつかむ" },
      {
        word: "貢献する",
        reading: "こうけんする",
        meaning: "to contribute (to a team, society, project)",
        note: "プロジェクトに貢献する",
      },
    ],
    miniChecks: [
      {
        id: "n2-l125-q1",
        prompt: "Choose the character-based prediction: 「優しい健司さん（　　）、きっと快く引き受けてくれるよ。」",
        choices: ["のことだから", "のことにはならない", "のことだ", "のことに"],
        answerIndex: 0,
        explanation:
          "Predicting a natural outcome from someone's personality ('knowing kind Kenji-san') uses 〜のことだから.",
      },
      {
        id: "n2-l125-q2",
        prompt: "Fill the blank: 「（　　）、事故に遭った乗客は全員無事だったそうだ。」",
        choices: ["幸いなことに", "食べたことに", "走ったことに", "読んだことに"],
        answerIndex: 0,
        explanation: "幸いなことに ('Fortunately…') frames the sentence with an emotional/fortune headline.",
      },
      {
        id: "n2-l125-q3",
        prompt: "Complete the sharp logic check: 「ただ高い教材を買っただけでは、英語が話せるようになった（　　）。」",
        choices: ["ことにはならない", "ことだから", "ことか", "ことに"],
        answerIndex: 0,
        explanation: "〜ことにはならない means 'just doing X does not mean / count as Y.'",
      },
      {
        id: "n2-l125-q4",
        prompt: "Which sentence uses 〜ことだ for crisp, practical advice?",
        choices: [
          "健康を維持したいなら、バランスのいい食事と十分な睡眠をとることだ。",
          "昨日、友達とカフェで話したことだ。",
          "明日は雨が降ることだ。",
          "彼は背が高いことだ。",
        ],
        answerIndex: 0,
        explanation: "V(dictionary / ない) + ことだ gives direct, actionable advice ('the key is to…').",
      },
    ],
    takeaway:
      "Command the full N2 こと family: deliver crisp advice with 〜ことだ, predict from character with 〜のことだから, voice deep feeling with どんなに〜ことか, headline your reaction with 幸いなことに / 驚いたことに, and test logic with 〜ことにはならない.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ことだ, ことだから & ことにはならない",
        reason: "See how five distinct N2 patterns all grow from the single noun こと.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 reading & study vocabulary",
        reason: "Reinforce 独学, 長文読解, 段落, and 貢献する.",
      },
    ],
  },

  "certainty-and-natural-touzen": {
    slug: "certainty-and-natural-touzen",
    hook: {
      setting: "Sunday morning · Meeting at Kichijōji Station when Leo's dead phone refuses to turn on",
      text: "Leo forgot to plug in his phone all weekend—and when the screen stays pitch black at Kichijōji Station, Mika doesn't blink: 'If you didn't charge it for two days, **of course** the battery died (**`切れるに決まっている / 切れて当然だ`**)! Honestly, it's **only natural** you got lost without GPS (**`迷うのももっともだ`**)—this is **nothing other than** your own carelessness (**`不注意にほかならない`**)!' Welcome to JLPT N2's six powerhouse certainty and common-sense frames: **`に決まっている`**, **`に相違ない`**, **`にほかならない`**, **`も当然だ`**, **`て当然だ`**, and **`のももっともだ`**!",
    },
    sections: [
      {
        id: "nikimatteiru-souinai-hokanaranai",
        heading: "1. Three Levels of Ironclad Certainty: に決まっている・に相違ない・にほかならない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N3 you learned `〜に違いない` ('no doubt!'). At JLPT N2, Japanese sharpens certainty into **three distinct registers**, each with its own exact job:",
              "• **`〜に決まっている`** ('is bound to / obviously / of course!' — **spoken & subjective**): expresses the speaker's **strong, slightly blunt personal conviction**! **`あんなに練習したんだから、合格するに決まっているよ！`** ('You practiced that hard, so of course you're bound to pass!'), **`こんなに暑い日はアイスが売れるに決まっている`** ('On a day this hot, obviously ice cream is bound to sell!'). Attaches to plain clauses (nouns and な-adjectives drop `だ`: `嘘に決まっている`, `大変に決まっている`).\n• **`〜に相違ない`** (`にそういない` — 'there is no doubt that…' — **formal & written**): the **dignified, courtroom/newspaper twin of `に違いない`**! **`この計画が成功すれば、地域経済に大きな効果をもたらすに相違ない`** ('If this plan succeeds, it will undoubtedly bring a major boost to the local economy').\n• **`N + にほかならない`** ('is nothing other than ~ / is none other than ~'): **emphatically pinpoints the ONE true cause or essence** in speeches and essays! **`今回の成功は、チーム全員の努力のたまものにほかならない`** ('This success is nothing other than the fruit of the entire team's hard work!').",
            ],
          },
          {
            type: "examples",
            title: "Spoken Conviction, Formal Proof & True Essence",
            items: [
              {
                jp: "毎日あんなに夜更かししていたら、朝起きられないに決まっている。",
                markup:
                  "{毎日|まいにち}あんなに{夜更|よふ}かししていたら、{朝|あさ}{起|お}きられないに{決|き}まっている。",
                en: "If you stay up that late every day, of course you're bound to be unable to wake up in the morning.",
                literal: "Every-day that-much stay-up-late-if, morning cannot-wake-up-to decided-is.",
              },
              {
                jp: "彼が厳しい意見を言ったのは、プロジェクトを成功させたいという熱意にほかならない。",
                markup:
                  "{彼|かれ}が{厳|きび}しい{意見|いけん}を{言|い}ったのは、プロジェクトを{成功|せいこう}させたいという{熱意|ねつい}にほかならない。",
                en: "The reason he gave tough feedback is nothing other than his passion to make the project succeed.",
                literal: "He strict opinion said-thing, project succeed-want passion-other-than-not.",
              },
            ],
          },
        ],
      },
      {
        id: "motouzen-tetouzen",
        heading: "2. 'Only Natural / As a Matter of Course': 〜も当然だ & 〜て当然だ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an outcome is **100% logical, fair, or inevitable** given what happened before, JLPT N2 gives you two super-clean **`当然だ`** (`とうぜんだ`, 'natural / a matter of course') structures:",
              "• **`V(plain) / N + のも当然だ`** (or **`N + も当然だ`**): **`あれだけ努力したのだから、優勝するのも当然だ`** ('Since they worked that hard, it's only natural that they won!'), **`約束を破ったのだから、怒られるのも当然だ`** ('Since he broke his promise, it's only natural he got scolded').\n• **`Vて + 当然だ`** ('it's only natural to do / be…'): even punchier and more direct! **`プロなんだから、時間どおりに仕上げて当然だ`** ('Since we're pros, it's a matter of course to finish on time'), **`一晩中ゲームをしていたら、眠くなって当然だよ`** ('If you gamed all night, of course you're sleepy!'). Notice how **`て当然だ`** works for BOTH praise ('earned it!') and blunt accountability ('you had it coming!')!",
            ],
          },
          {
            type: "examples",
            title: "Inevitable Outcomes With 〜のも当然だ & 〜て当然だ",
            items: [
              {
                jp: "二時間も行かずにキャンセルされたら、店側が困るのも当然だ。",
                markup:
                  "{二時間|にじかん}も{行|い}かずにキャンセルされたら、{店側|みせがわ}が{困|こま}るのも{当然|とうぜん}だ。",
                en: "If someone cancels less than two hours before without showing up, it's only natural that the restaurant is put in a bind.",
                literal: "Two-hours-even without-going canceled-if, shop-side troubled-thing-also natural-is.",
              },
              {
                jp: "あれほど丁寧な接客をしてくれたら、リピーターが増えて当然だ。",
                markup:
                  "あれほど{丁寧|ていねい}な{接客|せっきゃく}をしてくれたら、リピーターが{増|ふ}えて{当然|とうぜん}だ。",
                en: "When they provide hospitality that attentive, it's only natural that repeat customers increase.",
                literal: "That-much polite service did-if, repeaters increasing natural-is.",
              },
            ],
          },
        ],
      },
      {
        id: "nomo-mottomoda",
        heading: "3. Warm Empathy & 'No Wonder': 〜のももっともだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Compare slightly blunt **`当然だ`** ('of course!') with warm, empathetic **`V(plain) + のももっともだ`** ('it's completely understandable that… / no wonder they feel…')! Written with the kanji **`尤も`** ('reasonable / justifiable'), **`〜のももっともだ`** shows that you **genuinely sympathize with someone's reaction or feelings**:",
              "**`初めての一人暮らしなんだから、不安になるのももっともだ`** ('Since it's your first time living alone, it's completely understandable that you feel anxious'), **`何度も待たされたら、怒るのももっともだよ`** ('After being kept waiting so many times, it's totally understandable that they're upset'). Notice how **`のももっともだ`** almost always comments on **someone else's feelings or reaction** with genuine warmth—never use it coldly about inanimate physics like `雨が降るのももっともだ`!",
            ],
          },
          {
            type: "examples",
            title: "Empathetic Understanding With 〜のももっともだ",
            items: [
              {
                jp: "急に計画が白紙になったのだから、現場が混乱するのももっともだ。",
                markup:
                  "{急|きゅう}に{計画|けいかく}が{白紙|はくし}になったのだから、{現場|げんば}が{混乱|こんらん}するのももっともだ。",
                en: "Since the plan was suddenly wiped clean, it's completely understandable that the team on the ground is confused.",
                literal: "Suddenly plan blank-paper became-because, site confused-thing-also reasonable-is.",
              },
              {
                jp: "長年可愛がっていたペットと別れて、落ち込むのももっともだよ。",
                markup:
                  "{長年|ながねん}{可愛|かわい}がっていたペットと{別|わか}れて、{落|お}ち{込|こ}むのももっともだよ。",
                en: "Parting with a pet they loved for so many years, it's completely understandable that they're heartbroken.",
                literal: "Many-years cherished pet-with parting, feeling-down-thing-also reasonable-is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Picking the Exact N2 Certainty / Common-Sense Frame",
            body: "に決まっている = casual strong conviction ('of course!'). に相違ない = formal/written 'undoubtedly'. にほかならない = 'is nothing other than [true essence]'. て当然だ / のも当然だ = logical/fair inevitability. のももっともだ = warm empathy for someone's reaction!",
          },
        ],
      },
      {
        id: "dead-phone-station-scene",
        heading: "4. Story Time: The Dead-Battery Sunday Rescue",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet Mika by the Kichijōji Station ticket gate after Leo's phone battery hits 0%—watching **`に決まっている`**, **`て当然だ`**, **`のも当然だ`**, **`のももっともだ`**, **`にほかならない`**, and **`に相違ない`** turn one comic Sunday rescue into total N2 clarity!",
              "Listen closely to how naturally the six frames divide up the conversation: Mika teases Leo's dead phone with casual **`切れるに決まってる`** and **`切れて当然だよ`**; Leo concedes with playful formal drama **`僕の不注意にほかならない`** ('nothing other than my own carelessness!'); Mika softens immediately with empathetic **`迷うのももっともだね`** ('it's completely understandable you got lost without GPS!'); and Kenji-san finishes with dignified **`良い経験になるに相違ない`** ('it will undoubtedly become a great lesson!').",
              "Before you dive into the scenes, double-check one classic JLPT N2 attachment trap: **`〜に決まっている`**, **`〜に相違ない`**, and **`〜にほかならない`** all drop **`だ`** after nouns and な-adjectives (`嘘に決まっている`, `事実に相違ない`, `努力の結果にほかならない`—NEVER `嘘だに決まっている`!). Master that clean attachment and all six certainty frames will serve you flawlessly from casual banter right up to formal speeches!",
              "Notice one more helpful register cue that makes JLPT N2 listening and reading questions effortless: **`〜に決まっている`** is **subjective and conversational** (perfect for friendly teasing or passionate opinions like `おいしいに決まってるよ！`), **`〜に相違ない`** is **formal and analytical** (seen in editorials, detective deductions, and speeches), and **`〜にほかならない`** is **emphatic and essay-ready** (pinpointing the single true root cause behind an achievement or problem). Meanwhile, **`〜て当然だ`** and **`〜のも当然だ`** state objective fairness or logical inevitability, while **`〜のももっともだ`** wraps someone else's reaction in genuine human empathy!",
              "Now meet Mika outside Kichijōji Station's north exit as Leo's zero-percent phone battery puts all six N2 certainty and common-sense frames straight to the test! Notice how seamlessly the conversation moves from Mika's playful teasing (`切れるに決まってる`) and fair accountability (`切れて当然だよ`) to genuine empathy (`焦るのももっともだね`) and Kenji-san's dignified café wisdom (`良い経験になるに相違ない`)—giving you instant mastery across casual banter and formal prose alike.",
            ],
          },
          {
            type: "scene",
            title: "Zero Percent at Kichijōji Station",
            location: "Kichijōji Station North Exit · Sunday 11:15 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ごめんミカさん！スマホの充電がゼロになって、連絡も地図も見られなくなっちゃったんだ……！",
                markup:
                  "ごめんミカさん！スマホの{充電|じゅうでん}がゼロになって、{連絡|れんらく}も{地図|ちず}も{見|み}られなくなっちゃったんだ……！",
                en: "Sorry Mika! My phone battery hit zero, so I couldn't message you or check the map…!",
              },
              {
                speaker: "Mika",
                jp: "えっ、金曜日から一回も充電してなかったの？そりゃあ二日間も放置したら、電池が切れるに決まってるし、切れて当然だよ！",
                markup:
                  "えっ、{金曜日|きんようび}から{一回|いっかい}も{充電|じゅうでん}してなかったの？そりゃあ{二日間|ふつかかん}も{放置|ほうち}したら、{電池|でんち}が{切|き}れるに{決|き}まってるし、{切|き}れて{当然|とうぜん}だよ！",
                en: "Wait, you hadn't charged it once since Friday?! Well if you leave it alone for two days, of course the battery is bound to die—it's only natural it died!",
              },
              {
                speaker: "Leo",
                jp: "うう……反論できない。これは完全に僕の不注意にほかならないよ。あ、でもモバイルバッテリー持ってる？",
                markup:
                  "うう……{反論|はんろん}できない。これは{完全|かんぜん}に{僕|ぼく}の{不注意|ふちゅうい}にほかならないよ。あ、でもモバイルバッテリー{持|も}ってる？",
                en: "Ugh… I can't argue back. This is nothing other than my own carelessness. Uh, do you happen to have a power bank?",
              },
              {
                speaker: "Mika",
                jp: "ほら、貸してあげる！まあ、普段スマホの地図に頼りきりだから、画面が真っ暗になって焦るのももっともだね。",
                markup:
                  "ほら、{貸|か}してあげる！まあ、{普段|ふだん}スマホの{地図|ちず}に{頼|たよ}りきりだから、{画面|がめん}が{真|ま}っ{暗|くら}になって{焦|あせ}るのももっともだね。",
                en: "Here, I'll lend you mine! Well, since we rely completely on phone maps normally, it's totally understandable you panicked when the screen went pitch black.",
              },
            ],
            punchline: "Five minutes on Mika's power bank brought Leo's phone—and his dignity—back from the dead.",
          },
          {
            type: "scene",
            title: "Turning a Blunder Into Wisdom",
            location: "Kissaten Kohaku · 11:40 a.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "はは、スマホが切れて初めて町の看板をよく見るようになったんだろう？それもいい経験になるに相違ないよ。",
                markup:
                  "はは、スマホが{切|き}れて{初|はじ}めて{町|まち}の{看板|かんばん}をよく{見|み}るようになったんだろう？それもいい{経験|けいけん}になるに{相違|そうい}ないよ。",
                en: "Haha, only after your phone died did you really start looking at the street signs, right? That will undoubtedly turn into a good experience too.",
              },
              {
                speaker: "Leo",
                jp: "たしかに！でも二度と遅刻しないように、今日帰ったら予備の充電ケーブルを買って当然ですね。",
                markup:
                  "たしかに！でも{二度|にど}と{遅刻|ちこく}しないように、{今日|きょう}{帰|かえ}ったら{予備|よび}の{充電|じゅうでん}ケーブルを{買|か}って{当然|とうぜん}ですね。",
                en: "True! Still, so I never show up late again, buying a spare charging cable when I get home today is a matter of course.",
              },
              {
                speaker: "Mika",
                jp: "うん、ついでに今日のランチはレオ君がおごるのも当然だよね〜！",
                markup: "うん、ついでに{今日|きょう}のランチはレオ{君|くん}がおごるのも{当然|とうぜん}だよね〜！",
                en: "Yep—and while we're at it, Leo treating us to lunch today is only natural too, right~!",
              },
            ],
            punchline: "Leo laughed and paid for both lunch sets—already plugging his phone in at the counter outlet.",
          },
          {
            type: "pitfall",
            title: "Never Use 〜にほかならない After a Bare Verb Without Nominalizing!",
            wrong: {
              jp: "彼が勝ったのは、毎日練習したにほかならない。",
              markup: "{彼|かれ}が{勝|か}ったのは、{毎日|まいにち}{練習|れんしゅう}したにほかならない。",
              literal:
                "にほかならない requires a NOUN (or clause turned into a noun like 結果 / から) right before に!",
            },
            right: {
              jp: "彼が勝ったのは、毎日練習した結果にほかならない。",
              markup: "{彼|かれ}が{勝|か}ったのは、{毎日|まいにち}{練習|れんしゅう}した{結果|けっか}にほかならない。",
              en: "His victory is nothing other than the result of practicing every day.",
            },
            explanation:
              "Always attach 〜にほかならない to a NOUN (努力の結果にほかならない, 不注意にほかならない) or 〜からにほかならない ('precisely because…').",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜のももっともだ for Cold Physical Laws or Inanimate Objects!",
            wrong: {
              jp: "冬だから雪が降るのももっともだ。",
              markup: "{冬|ふゆ}だから{雪|ゆき}が{降|ふ}るのももっともだ。",
              literal:
                "のももっともだ expresses empathy for a PERSON's understandable feelings/reactions, not weather!",
            },
            right: {
              jp: "こんなに寒いのだから、誰も外に出たがらないのももっともだ。",
              markup: "こんなに{寒|さむ}いのだから、{誰|だれ}も{外|そと}に{出|で}たがらないのももっともだ。",
              en: "Since it's this cold, it's completely understandable that nobody wants to go outside.",
            },
            explanation:
              "Use 〜のももっともだ specifically to validate a person's reasonable feelings, worries, or reactions.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に決まっている",
        reading: "〜にきまっている",
        meaning: "is bound to ~ / obviously ~ (spoken conviction)",
        note: "Drop だ on N/な-adj: 嘘に決まっている",
      },
      {
        word: "〜に相違ない",
        reading: "〜にそういない",
        meaning: "there is no doubt that ~ (formal/written)",
        note: "Formal twin of 〜に違いない",
      },
      {
        word: "〜にほかならない",
        reading: "〜にほかならない",
        meaning: "is nothing other than ~ (pinpointing true essence)",
        note: "N + にほかならない / 〜からにほかならない",
      },
      {
        word: "〜のも当然だ／て当然だ",
        reading: "〜のもとうぜんだ／てとうぜんだ",
        meaning: "it's only natural that ~ / as a matter of course",
        note: "怒られるのも当然だ, 切れて当然だ",
      },
      {
        word: "〜のももっともだ",
        reading: "〜のももっともだ",
        meaning: "it's completely understandable that ~ (empathetic)",
        note: "Validates someone's feelings or reaction",
      },
      { word: "熱意", reading: "ねつい", meaning: "enthusiasm / passion / zeal", note: "熱意にほかならない" },
      {
        word: "白紙になる",
        reading: "はくしになる",
        meaning: "to be wiped clean / go back to square one",
        note: "計画が白紙になる",
      },
      {
        word: "放置する",
        reading: "ほうちする",
        meaning: "to leave untouched / neglect / leave alone",
        note: "二日間放置する",
      },
      {
        word: "反論する",
        reading: "はんろんする",
        meaning: "to argue back / rebut / object",
        note: "反論できない = can't argue back",
      },
    ],
    miniChecks: [
      {
        id: "n2-l126-q1",
        prompt: "Choose the formal essence-pinpointing ending: 「この成功は、皆さんのご協力のたまもの（　　）。」",
        choices: ["にほかならない", "て当然だ", "のももっともだ", "に決まっている"],
        answerIndex: 0,
        explanation:
          "N + にほかならない ('is nothing other than the fruit of your cooperation') is the textbook formal speech frame!",
      },
      {
        id: "n2-l126-q2",
        prompt: "Fill the blank for warm empathy: 「初めてのプレゼンでこんなに緊張する（　　）。」",
        choices: ["のももっともだ", "にほかならない", "に相違ない", "ことにはならない"],
        answerIndex: 0,
        explanation: "Validating someone's understandable nervousness uses 〜のももっともだ.",
      },
      {
        id: "n2-l126-q3",
        prompt: "Complete the casual conviction: 「あんなに美味しいお店なんだから、週末は混む（　　）よ！」",
        choices: ["に決まっている", "にほかならない", "のももっともだ", "ことにはならない"],
        answerIndex: 0,
        explanation: "Spoken 'of course it's bound to be crowded!' uses 〜に決まっている.",
      },
      {
        id: "n2-l126-q4",
        prompt: "Which sentence correctly uses 〜て当然だ?",
        choices: [
          "締め切りを守らなかったのだから、注意されて当然だ。",
          "締め切りを守らなかったのだから、注意するて当然だ。",
          "締め切りを守らなかったのだから、注意したて当然だ。",
          "締め切りを守らなかったのだから、注意してに当然だ。",
        ],
        answerIndex: 0,
        explanation:
          "Vて + 当然だ attaches directly to the て-form: 注意されて当然だ ('it's only natural to be warned').",
      },
    ],
    takeaway:
      "Express certainty and common sense across every register: 〜に決まっている for spoken conviction, 〜に相違ない for formal certainty, 〜にほかならない to pinpoint the true essence, 〜も当然だ / 〜て当然だ for logical inevitability, and 〜のももっともだ for warm empathy.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 formal debate & workplace nouns",
        reason: "Reinforce 熱意, 白紙, 放置, and 反論.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare に決まっている, に相違ない & にほかならない",
        reason: "See how noun attachments drop だ across all three certainty markers.",
      },
    ],
  },

  "judging-from-kara-miruto": {
    slug: "judging-from-kara-miruto",
    hook: {
      setting:
        "Wednesday lunch · Walking past a brand-new Kichijōji croissant bakery with a line stretching around the block",
      text: "A brand-new artisan bakery just opened on Nakamichi-dōri, and Leo turns instant food critic using five sleek JLPT N2 evidence-evaluation frames: '**Judging from** this line down the block (**`この行列からすると`**), it's already a mega-hit! **Even judging from the aroma alone** (**`匂いからして`**), the butter must be top-notch! **Seeing how** everyone walks out holding three bags (**`みんな三袋も買っているところを見ると`**), it's definitely delicious—though **in terms of** price (**`値段から言うと`**), it's a weekend treat, and **from a regular's viewpoint** (**`地元の人から見ると`**), it's exciting to see the street livelier!' Five crisp **`から〜`** and **`ところを見ると`** detective lenses in one delicious stroll!",
    },
    sections: [
      {
        id: "kara-iuto-and-kara-miruto",
        heading: "1. In Terms Of (〜から言うと) & From the Viewpoint Of (〜から見ると)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start by separating two super-common analytical lenses that both attach directly to **nouns** (`N + から言うと / から言えば` and `N + から見ると / から見れば`):",
              "• **`N + から言うと / から言えば`** ('in terms of ~ / speaking from the standpoint of ~'): selects ONE **criterion or dimension** (`値段`, `品質`, `経験`, `効率`, `結論`) to evaluate something! **`立地から言うと、このオフィスは抜群に便利だ`** ('In terms of location, this office is extraordinarily convenient'), **`結論から言うと、今回の案に賛成です`** ('Speaking from the conclusion first, I'm in favor of this plan').\n• **`N + から見ると / から見れば`** ('seen from [person/standpoint]'s viewpoint / judging from [evidence]'): looks at a situation through **someone's eyes or from an external vantage point**! **`外国人から見ると、日本の自動販売機の多さは驚くらしい`** ('Seen from foreigners' viewpoint, the sheer number of vending machines in Japan is apparently astonishing'), **`親から見れば、何歳になっても子どもは子どもだ`** ('From a parent's viewpoint, no matter how old they get, their child is still a child').",
            ],
          },
          {
            type: "examples",
            title: "Picking a Criterion (〜から言うと) vs. Switching Viewpoints (〜から見ると)",
            items: [
              {
                jp: "予算から言うと、少しオーバーしているが、品質の良さを考えれば納得できる。",
                markup:
                  "{予算|よさん}から{言|い}うと、{少|すこ}しオーバーしているが、{品質|ひんしつ}の{良|よ}さを{考|かんが}えれば{納得|なっとく}できる。",
                en: "In terms of budget, it's slightly over, yet considering the high quality it's convincing.",
                literal: "Budget-from say-when, a-little over-is-but, quality-of goodness consider-if agreeable.",
              },
              {
                jp: "プロの目から見ると、この配色にはまだ改善の余地があるそうだ。",
                markup:
                  "プロの{目|め}から{見|み}ると、この{配色|はいしょく}にはまだ{改善|かいぜん}の{余地|よち}があるそうだ。",
                en: "Seen from a pro's eyes, there is apparently still room for improvement in this color scheme.",
                literal: "Pro's eyes-from look-when, this color-scheme-in still improvement-of room exists heard.",
              },
            ],
          },
        ],
      },
      {
        id: "kara-suruto-and-tokoro-o-miruto",
        heading: "2. Drawing Inferences From Clues: 〜からすると & 〜ところを見ると",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now put on your Sherlock Holmes deerstalker! Two sleek N2 patterns let you **deduce a hidden conclusion directly from a visible clue**—so both love ending with inference markers like **`〜ようだ`**, **`〜らしい`**, **`〜に違いない`**, or **`〜のだろう`**:",
              "• **`N + からすると / からすれば`** ('judging from [clue/noun]'): **`今の彼の表情からすると、何かいいことがあったらしい`** ('Judging from his expression just now, something good must have happened!'), **`足跡の大きさからすると、かなり大きな犬に違いない`** ('Judging from the size of the paw prints, it must be a pretty big dog').\n• **`V(plain) + ところを見ると`** ('seeing that [live action/scene]…'): attaches to a **full verb clause** describing something you **directly witness right in front of you**! **`あんなに笑顔で話しているところを見ると、二人はもう仲直りしたようだ`** ('Seeing them chatting with smiles like that, it looks like the two have already made up!'), **`傘を持たずに出かけたところを見ると、天気予報を見ていないのだろう`** ('Seeing him head out without an umbrella, he probably didn't check the weather forecast').",
            ],
          },
          {
            type: "examples",
            title: "Detective Deductions With 〜からすると & 〜ところを見ると",
            items: [
              {
                jp: "部屋の明かりが消えているところを見ると、もう寝てしまったらしい。",
                markup: "{部屋|へや}の{明|あ}かりが{消|き}えているところを{見|み}ると、もう{寝|ね}てしまったらしい。",
                en: "Seeing that the room's light is off, it seems they've already gone to sleep.",
                literal: "Room's light turned-off-is scene see-when, already slept-regrettably seems.",
              },
              {
                jp: "これまでの売れ行きからすると、来月には目標を達成できそうだ。",
                markup:
                  "これまでの{売|う}れ{行|ゆ}きからすると、{来月|らいげつ}には{目標|もくひょう}を{達成|たっせい}できそうだ。",
                en: "Judging from sales so far, it looks like we can hit our target by next month.",
                literal: "Up-to-now sales-from judge-when, next-month-by goal achieve-able-seems.",
              },
            ],
          },
        ],
      },
      {
        id: "karashite-even-from-one-detail",
        heading: "3. 'Even Judging From Just This One Detail!': N + からして",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the punchiest detective zoom lens in JLPT N2: **`N + からして`** ('even judging from [this single small detail] alone — let alone everything else!')! **`からして`** zooms in on **one tiny surface clue** (a name, a smell, a cover, an opening attitude) to show that the **whole thing is unmistakably awesome OR unmistakably terrible**!",
              "**`この店、看板の書体からしておしゃれだね！`** ('Even judging from the font on the sign alone, this shop is stylish!'), **`彼は挨拶の仕方からして他の新人と違う`** ('Even just from the way he greets people, he's different from other new hires'), **`その企画は名前からして面白そうだ`** ('Even from the title alone, that project sounds fun!'). Spot **`からして`** and picture pointing at one single detail and saying, 'Need I say more?!'",
            ],
          },
          {
            type: "examples",
            title: "Zooming In on One Clue With 〜からして",
            items: [
              {
                jp: "この新しいパン屋は、店の外に漂うバターの香りからして本格的だ。",
                markup:
                  "この{新|あたら}しいパン{屋|や}は、{店|みせ}の{外|そと}に{漂|ただよ}うバターの{香|かお}りからして{本格的|ほんかくてき}だ。",
                en: "Even judging just from the buttery aroma wafting outside, this new bakery is the real deal.",
                literal: "This new bakery, shop-outside drifting butter-of aroma-from-even authentic-is.",
              },
              {
                jp: "彼は普段の姿勢からして、とても誠実な人柄が伝わってくる。",
                markup:
                  "{彼|かれ}は{普段|ふだん}の{姿勢|しせい}からして、とても{誠実|せいじつ}な{人柄|ひとがら}が{伝|つた}わってくる。",
                en: "Even just from his everyday demeanor, his very sincere character comes across.",
                literal: "He usual posture-from-even, very sincere character conveys-itself.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "All Five Evidence Lenses in One Glance",
            body: "Nから言うと = by criterion N. Nから見ると = from N's viewpoint. Nからすると = judging from noun-clue N. Vところを見ると = seeing live action V. Nからして = even judging from tiny detail N alone!",
          },
        ],
      },
      {
        id: "new-bakery-line-scene",
        heading: "4. Story Time: Reviewing Kichijōji's New Croissant Craze",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika on Nakamichi-dōri as they size up Kichijōji's hottest new croissant bakery—testing **`からすると`**, **`からして`**, **`ところを見ると`**, **`から言うと`**, and **`から見ると`** in one mouthwatering lunch break!",
              "Notice how cleanly each marker handles its exact evidence role across both scenes: Leo checks the crowd with **`この行列からすると`**; Mika inhales the butter steam with **`匂いからして`** ('even from the smell alone!'); Leo observes happy shoppers with **`みんな三袋も買っているところを見ると`**; Mika weighs the price tag objectively with **`値段から言うと`**; and Kenji-san adds neighborhood perspective with **`長年ここで店をやっている私から見ると`**!",
              "Keep one super-clear structural check in mind for JLPT N2: **`から言うと`**, **`から見ると`**, **`からすると`**, and **`からして`** ALL attach directly to **nouns** (`値段から言うと`, `匂いからして`), whereas **`ところを見ると`** attaches to a **verb clause** (`笑っているところを見ると`, `走っているところを見ると`). Simply checking whether a noun or a verb sits right before the blank will hand you free points on JLPT N2 every single time!",
              "Also notice how **`〜から言うと`**, **`〜から見ると`**, and **`〜からすると`** each have a slightly more formal conditional twin ending in **`〜ば`**: **`〜から言えば`**, **`〜から見れば`**, and **`〜からすれば`**! You'll encounter both forms interchangeably across Japanese business meetings, magazine reviews, and N2 reading passages (`経験から言えば…`, `専門家の目から見れば…`, `最近の状況からすれば…`). Meanwhile, **`〜からして`** stays crisp and punchy in both spoken reviews and written essays whenever one single detail tells the whole story!",
              "Now stroll down Nakamichi-dōri with Leo and Mika, follow the buttery aroma of Kichijōji's newest bakery craze, and hear all five detective lenses in delicious everyday action! Notice how cleanly each phrase matches its exact role—evaluating a price criterion with **`値段から言うと`**, stepping into a longtime local shopkeeper's viewpoint with **`私から見ると`**, deducing popularity from the block-long queue with **`行列からすると`**, catching a live crowd clue with **`ところを見ると`**, and praising the flaky crust from one single detail with **`焼き色からして`**—making every single clue, inference, and neighborhood viewpoint click effortlessly on sight across every conversation!",
            ],
          },
          {
            type: "scene",
            title: "The Block-Long Croissant Queue",
            location: "Nakamichi-dōri · Wednesday 12:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ、見てよミカさん！先週オープンしたパン屋、この行列からするととんでもない人気店になったみたいだね！",
                markup:
                  "うわっ、{見|み}てよミカさん！{先週|せんしゅう}オープンしたパン{屋|や}、この{行列|ぎょうれつ}からするととんでもない{人気店|にんきてん}になったみたいだね！",
                en: "Whoa, look Mika! Judging from this line, the bakery that opened last week has already become a massive hit!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！外まで漂ってくる焼き立てバターの匂いからして、絶対おいしいよこれ！あ、みんな笑顔で紙袋を三つも抱えて出てくるよ。",
                markup:
                  "ほんとだ！{外|そと}まで{漂|ただよ}ってくる{焼|や}き{立|た}てバターの{匂|にお}いからして、{絶対|ぜったい}おいしいよこれ！あ、みんな{笑顔|えがお}で{紙袋|かみぶくろ}を{三|みっ}つも{抱|かか}えて{出|で}てくるよ。",
                en: "Seriously! Even judging from the freshly baked butter aroma wafting outside alone, this is definitely delicious! Oh, everyone's coming out smiling carrying three paper bags!",
              },
              {
                speaker: "Leo",
                jp: "あんなにリピーターが多そうなところを見ると、クロワッサンだけじゃなくて惣菜パンも当たりに違いないね！",
                markup:
                  "あんなにリピーターが{多|おお}そうなところを{見|み}ると、クロワッサンだけじゃなくて{惣菜|そうざい}パンも{当|あ}たりに{違|ちが}いないね！",
                en: "Seeing how many repeat customers there seem to be, not just the croissants, the savory breads must be hits too!",
              },
            ],
            punchline: "Fifteen minutes later, they walked away proudly clutching two warm almond croissants.",
          },
          {
            type: "scene",
            title: "Tasting Verdict at Kissaten Kohaku",
            location: "Kissaten Kohaku · 12:40 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "うわ、サクサク！一個四百円って値段から言うとちょっと贅沢だけど、この味なら大満足だね！",
                markup:
                  "うわ、サクサク！{一個四百円|いっこよんひゃくえん}って{値段|ねだん}から{言|い}うとちょっと{贅沢|ぜいたく}だけど、この{味|あじ}なら{大満足|だいまんぞく}だね！",
                en: "Whoa, so flaky! In terms of price, 400 yen each is a bit of a splurge, yet with this flavor I'm totally satisfied!",
              },
              {
                speaker: "Kenji-san",
                jp: "おや、新しいパン屋のクロワッサンかい？長年この通りを見守ってきた私から見ると、若い職人さんが頑張って町が賑わうのは本当に嬉しいことだよ。",
                markup:
                  "おや、{新|あたら}しいパン{屋|や}のクロワッサンかい？{長年|ながねん}この{通|とお}りを{見守|みまも}ってきた{私|わたし}から{見|み}ると、{若|わか}い{職人|しょくにん}さんが{頑張|がんば}って{町|まち}が{賑|にぎ}わうのは{本当|ほんとう}に{嬉|うれ}しいことだよ。",
                en: "Oh, croissants from the new bakery? Seen from me, who has watched over this street for years, seeing young artisans work hard and liven up the town is truly wonderful.",
              },
              {
                speaker: "Leo",
                jp: "健司さんにも一つどうぞ！あ、表面の焼き色からして絶対コーヒーに合いますよ！",
                markup:
                  "{健司|けんじ}さんにも{一|ひと}つどうぞ！あ、{表面|ひょうめん}の{焼|や}き{色|いろ}からして{絶対|ぜったい}コーヒーに{合|あ}いますよ！",
                en: "Here's one for you too, Kenji-san! Oh, even just from the golden-brown crust alone, it'll definitely pair with coffee!",
              },
            ],
            punchline:
              "Kenji-san brewed a fresh pot of medium roast—and declared the new neighbors officially Kichijōji-approved.",
          },
          {
            type: "pitfall",
            title: "Don't Put a Bare Noun Directly Before ところを見ると!",
            wrong: {
              jp: "彼の表情ところを見ると、合格したらしい。",
              markup: "{彼|かれ}の{表情|ひょうじょう}ところを{見|み}ると、{合格|ごうかく}したらしい。",
              literal: "ところを見ると requires a VERB clause (not a bare noun—use からすると for nouns!).",
            },
            right: {
              jp: "彼の表情からすると、合格したらしい。／ 彼が笑っているところを見ると、合格したらしい。",
              markup:
                "{彼|かれ}の{表情|ひょうじょう}からすると、{合格|ごうかく}したらしい。／ {彼|かれ}が{笑|わら}っているところを{見|み}ると、{合格|ごうかく}したらしい。",
              en: "Judging from his expression, he seems to have passed. / Seeing him smiling, he seems to have passed.",
            },
            explanation:
              "Noun clue → N + からすると / からして. Live verb-clause observation → V(plain) + ところを見ると!",
          },
          {
            type: "pitfall",
            title: "Make Sure the Conclusion of 〜ところを見ると Is an Inference (Not a Known Personal Fact!)",
            wrong: {
              jp: "私がコーヒーを飲んでいるところを見ると、コーヒーが好きだ。",
              markup: "{私|わたし}がコーヒーを{飲|の}んでいるところを{見|み}ると、コーヒーが{好|す}きだ。",
              literal: "You don't 'deduce' your own preferences by watching yourself!",
            },
            right: {
              jp: "彼が毎日コーヒーを飲んでいるところを見ると、よほどコーヒーが好きなのだろう。",
              markup:
                "{彼|かれ}が{毎日|まいにち}コーヒーを{飲|の}んでいるところを{見|み}ると、よほどコーヒーが{好|す}きなのだろう。",
              en: "Seeing him drink coffee every single day, he must really love coffee.",
            },
            explanation:
              "〜ところを見ると draws an inference about someone else or a situation from what you observe—almost always ending in 〜らしい, 〜ようだ, 〜のだろう, or 〜に違いない.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜から言うと",
        reading: "〜からいうと",
        meaning: "in terms of ~ / speaking from [criterion]",
        note: "値段から言うと, 結論から言うと",
      },
      {
        word: "〜から見ると",
        reading: "〜からみると",
        meaning: "seen from [viewpoint] / from [person]'s eyes",
        note: "親から見ると, プロの目から見ると",
      },
      {
        word: "〜からすると",
        reading: "〜からすると",
        meaning: "judging from [noun clue]",
        note: "表情からすると, 行列からすると",
      },
      {
        word: "〜からして",
        reading: "〜からして",
        meaning: "even judging from [one tiny detail] alone!",
        note: "匂いからして, 名前からして",
      },
      {
        word: "〜ところを見ると",
        reading: "〜ところをみると",
        meaning: "seeing that [live verb clause]...",
        note: "Always pairs with an inference ending!",
      },
      {
        word: "漂う",
        reading: "ただよう",
        meaning: "to waft / drift in the air (aroma, mood)",
        note: "バターの香りが漂う",
      },
      { word: "改善の余地", reading: "かいぜんのよち", meaning: "room for improvement", note: "改善の余地がある" },
      {
        word: "売れ行き",
        reading: "うれゆき",
        meaning: "sales trend / how well something sells",
        note: "これまでの売れ行き",
      },
      { word: "誠実（な）", reading: "せいじつ", meaning: "sincere / honest / faithful", note: "誠実な人柄" },
    ],
    miniChecks: [
      {
        id: "n2-l127-q1",
        prompt:
          "Choose the marker for zooming in on one single detail: 「このレストランは、店の外観（　　）高級感があるね。」",
        choices: ["からして", "ところを見ると", "ことにはならない", "のももっともだ"],
        answerIndex: 0,
        explanation: "N + からして zooms in on one surface detail ('even from the exterior alone, it feels upscale!').",
      },
      {
        id: "n2-l127-q2",
        prompt: "Fill the blank: 「玄関に大きな靴が並んでいる（　　）、お客さんが来ているようだ。」",
        choices: ["ところを見ると", "から言うと", "からして", "からすれば"],
        answerIndex: 0,
        explanation: "Following a full verb clause (靴が並んでいる) with a deduction requires 〜ところを見ると.",
      },
      {
        id: "n2-l127-q3",
        prompt: "Complete the criterion statement: 「コストの面（　　）、A案のほうがずっと現実的だ。」",
        choices: ["から言うと", "ところを見ると", "のももっともだ", "にほかならない"],
        answerIndex: 0,
        explanation: "Evaluating by a specific criterion ('in terms of cost') uses N + から言うと.",
      },
      {
        id: "n2-l127-q4",
        prompt: "Which ending naturally completes 「空が急に暗くなってきたところを見ると、〜」?",
        choices: ["もうすぐ雨が降りそうだ。", "傘を買ってください。", "昨日も雨が降った。", "散歩に行きましょう。"],
        answerIndex: 0,
        explanation:
          "〜ところを見ると draws an inference from a live clue, so 〜そうだ / 〜らしい / 〜に違いない is the natural match!",
      },
    ],
    takeaway:
      "Evaluate clues and perspectives with N2 precision: choose a criterion with 〜から言うと, switch viewpoints with 〜から見ると, deduce from noun clues with 〜からすると or live actions with 〜ところを見ると, and spotlight one telling detail with 〜からして.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare から言うと, からすると & ところを見ると",
        reason: "Notice how noun clues vs. verb clauses select the exact right evidence marker.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 analytical & descriptive vocabulary",
        reason: "Reinforce 漂う, 改善の余地, 売れ行き, and 誠実.",
      },
    ],
  },

  "perspective-nishitara-jou": {
    slug: "perspective-nishitara-jou",
    hook: {
      setting: "Thursday afternoon · Reviewing a new company remote-work guideline with Buchō Takahashi and Sato-san",
      text: "Two people can stare at the exact same company policy and see totally different worlds! Looking at the new flex-time rules, Leo says: '**From a new hire's perspective** (**`新入社員にすれば`**), flexible hours can feel confusing at first.' Sato-san checks the HR handbook: '**Legally / on paper** (**`法律上 / 計算の上では`**), there's zero issue—so **it can be thought that** (**`〜と考えられる`**) clear examples will solve it! Let's organize the guide **in a way like** a quick Q&A (**`Q&Aというふうに`**)!' Five crisp JLPT N2 tools for stepping into someone's shoes, defining formal scope, and presenting objective conclusions!",
    },
    sections: [
      {
        id: "nishitara-nishireba-shoes",
        heading: "1. Stepping Into Someone's Shoes: N + にしたら / にすれば / にしても",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to step empathetically into **someone else's shoes** ('from X's perspective / if you put yourself in X's place…'), attach **`にしたら`** or **`にすれば`** directly to a **person or group**!",
              "**`親にすれば、子どもが遠くへ引っ越すのはやっぱり寂しいものだ`** ('From a parent's perspective, having their child move far away is naturally lonely'), **`私にしたらただの冗談だったのに、相手を怒らせてしまった`** ('From my point of view it was just a joke, yet I ended up making the other person angry'), **`店のスタッフにすれば、直前のキャンセルは本当に困る`** ('From the shop staff's viewpoint, last-minute cancellations are a real headache').",
              "Notice how **`にしたら / にすれば`** differs subtly from N3's **`にとって`**: **`にとって`** states an objective value judgment (`学生にとって便利だ` — 'useful for students'), whereas **`にしたら / にすれば`** zooms inside someone's **personal feelings, worries, or subjective reaction** ('putting yourself in *their* shoes, here's how it feels!')!",
            ],
          },
          {
            type: "examples",
            title: "Empathy & Viewpoint Shifts With 〜にしたら・〜にすれば",
            items: [
              {
                jp: "先輩にすれば親切なアドバイスのつもりでも、新人には少し厳しく聞こえることがある。",
                markup:
                  "{先輩|せんぱい}にすれば{親切|しんせつ}なアドバイスのつもりでも、{新人|しんじん}には{少|すこ}し{厳|きび}しく{聞|き}こえることがある。",
                en: "Even if from the senior's perspective it's meant as kind advice, to a newcomer it can sometimes sound a bit harsh.",
                literal:
                  "Senior-from-standpoint kind advice intention-even, newcomer-to a-little harsh sounds-sometimes.",
              },
              {
                jp: "普段忙しい彼にしたら、休日に一日中家で眠れるだけでも最高の贅沢だ。",
                markup:
                  "{普段|ふだん}{忙|いそが}しい{彼|かれ}にしたら、{休日|きゅうじつ}に{一日中|いちにちじゅう}{家|いえ}で{眠|ねむ}れるだけでも{最高|さいこう}の{贅沢|ぜいたく}だ。",
                en: "From the perspective of always-busy him, just being able to sleep at home all day on a day off is the ultimate luxury.",
                literal: "Usually busy him-from-perspective, day-off all-day home-at can-sleep-just-by top luxury-is.",
              },
            ],
          },
        ],
      },
      {
        id: "no-uedewa-and-jou",
        heading: "2. Defining Formal Scope: 〜の上では & Suffix 〜上 (じょう)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an essay, lawyer, or engineer wants to specify **'in terms of [field/aspect] / on paper / from the standpoint of [rule]'**, Japanese uses two crisp siblings built on the kanji **`上`**:",
              "• **`N + の上では`** (`のうえでは` — 'in terms of ~ / on the level of ~', often contrasting theory with reality!): **`計算の上では間に合うはずだが、実際の渋滞を考えると不安だ`** ('On paper / in terms of calculation we should make it, yet thinking of real traffic I'm uneasy'), **`仕事の上では厳しいが、普段はとても優しい`** ('In terms of work he's strict, yet normally he's super kind').\n• **`[Two-Kanji Noun] + 上（じょう）`** (pronunciation **`じょう`**, NOT `うえ`!): snaps directly onto formal kango nouns (`法律上` 'legally', `健康上` 'health-wise', `安全上` 'for safety reasons', `歴史上` 'historically', `教育上` 'educationally', `都合上` 'due to scheduling/circumstances')! Before another noun, it takes **`の`** (`安全上の理由`, `健康上の問題`). You will spot **`〜上`** on almost every Japanese train sign, contract, and newspaper page!",
            ],
          },
          {
            type: "examples",
            title: "Analytical Scope With 〜の上では & 〜上（じょう）",
            items: [
              {
                jp: "安全上の理由から、台風接近中は屋上テラスを閉鎖いたします。",
                markup:
                  "{安全上|あんぜんじょう}の{理由|りゆう}から、{台風接近中|たいふうせっきんちゅう}は{屋上|おくじょう}テラスを{閉鎖|へいさ}いたします。",
                en: "For safety reasons, the rooftop terrace will be closed while the typhoon is approaching.",
                literal: "Safety-wise-of reason-from, typhoon-approaching-during rooftop-terrace humbly-close.",
              },
              {
                jp: "法律の上では問題なくても、マナーとして気をつけるべきことがある。",
                markup:
                  "{法律|ほうりつ}の{上|うえ}では{問題|もんだい}なくても、マナーとして{気|き}をつけるべきことがある。",
                en: "Even if there is no problem legally, there are things one should be mindful of as etiquette.",
                literal: "Law-of level-on problem-not-even, manner-as should-be-careful things exist.",
              },
            ],
          },
        ],
      },
      {
        id: "to-kangaerareru-and-fuuni",
        heading: "3. Objective Conclusions (〜と考えられる) & Manner Framing (〜ふうに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out your analytical N2 toolkit with two staples of reports, lectures, and clear explanations:",
              "• **`[Plain clause] + と考えられる`** ('it can be thought that… / it is considered likely that…'): the **objective, academic/business way to state a well-reasoned conclusion** without sounding merely like personal opinion (`と思う`)! **`このデータから、若者の活字離れが進んでいると考えられる`** ('From this data, it can be inferred that young people are moving away from print'), **`今回のエラーは設定ミスが原因だと考えられる`** ('It is thought that a configuration error caused this glitch').\n• **`〜ふうに / 〜というふうに`** (`風に` — 'in a way like ~ / in such a manner that ~'): attaches to **`こんな / そんな / あんな / どんな`**, **`N + の`**, or **`[clause] + という`** to describe **style or method** smoothly! **`こんなふうに折るときれいですよ`** ('If you fold it like this, it looks neat!'), **`『まず結論、次に理由』というふうに整理しよう`** ('Let's organize it in the format of “first conclusion, next reason”!').",
            ],
          },
          {
            type: "examples",
            title: "Objective Analysis (〜と考えられる) & Clear Framing (〜ふうに)",
            items: [
              {
                jp: "今回のアンケート結果から、在宅勤務の希望者は今後も増えると考えられる。",
                markup:
                  "{今回|こんかい}のアンケート{結果|けっか}から、{在宅勤務|ざいたくきんむ}の{希望者|きぼうしゃ}は{今後|こんご}も{増|ふ}えると{考|かんが}えられる。",
                en: "From these survey results, it is thought that the number of people wishing to work from home will continue to grow.",
                literal: "This survey-result-from, remote-work applicants hereafter-also increase that can-be-thought.",
              },
              {
                jp: "初心者にも分かりやすいように、イラスト付きというふうに工夫してみた。",
                markup:
                  "{初心者|しょしんしゃ}にも{分|わ}かりやすいように、イラスト{付|つ}きというふうに{工夫|くふう}してみた。",
                en: "So that it's easy even for beginners to understand, I devised it in an illustrated format.",
                literal:
                  "Beginners-to-also easy-to-understand-so-that, illustration-attached such-way-in devised-tried.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Watch the Reading of 上! うえ vs. じょう",
            body: "With の (法律の上では, 計算の上では) → うえ. Directly glued to a two-kanji kango noun (法律上, 健康上, 安全上, 仕事上) → じょう!",
          },
        ],
      },
      {
        id: "flextime-policy-scene",
        heading: "4. Story Time: Designing a Human-Friendly Flex-Time Guide",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit in on Leo's Thursday afternoon HR-handbook review with Buchō Takahashi and Sato-san—watching **`にすれば`**, **`にしたら`**, **`法律上`**, **`計算の上では`**, **`と考えられる`**, and **`というふうに`** turn a dry policy document into a crystal-clear, empathetic guide!",
              "Listen closely to how naturally these five expressions balance **cold logic with human empathy**: Sato-san clears the compliance check with **`法律上`** and **`規定の上では`**; Leo steps directly into a newcomer's shoes with **`新入社員にすれば`**; Buchō Takahashi synthesizes the root issue with calm, objective **`〜と考えられる`**; and Leo proposes a reader-friendly layout with **`Q&Aというふうに`**!",
              "Keep one extra JLPT N2 reading insight in your pocket: whenever you read a formal Japanese report, academic paper, or newspaper editorial and spot **`〜と考えられる`** ('it can be thought that…'), **`〜とみられる`** ('it is seen as…'), or **`〜と言える`** ('it can be said that…'), you are staring directly at the **author's main thesis sentence**! Train your eyes to highlight **`と考えられる`** on sight and N2 reading comprehension immediately becomes twice as fast and twice as accurate.",
              "And remember how gracefully **`〜の上では`** and **`〜上（じょう）`** work together in business meetings and essays: use **`N + の上では`** when contrasting official theory or paperwork with lived reality (`ルールの上では自由だが、実際には…` — 'On paper/in terms of the rules it's free, yet in reality…'), and snap **`上（じょう）`** directly onto two-kanji nouns whenever you want to cite a crisp formal category (`安全上の理由`, `健康上の問題`, `業務上の連絡`). Pair those with empathetic **`〜にすれば / 〜にしたら`** and clear **`〜というふうに`**, and you can lead any Japanese policy discussion with calm N2 authority!",
              "Now step into Conference Room 3A with Leo, Sato-san, and Buchō Takahashi as they turn a dry flex-time handbook into a guide every new hire will actually love reading—listening for how smoothly **`法律上`**, **`規定の上では`**, **`新入社員にすれば`**, **`考えられる`**, and **`というふうに`** work together in real modern Japanese business teamwork, policy writing, and clear everyday office communication!",
            ],
          },
          {
            type: "scene",
            title: "Balancing Rules and Empathy",
            location: "Conference Room 3A · Thursday 2:00 p.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "新しいフレックスタイム制の案内、法律上も社内規定の上でもまったく問題ありませんでしたよ。",
                markup:
                  "{新|あたら}しいフレックスタイム{制|せい}の{案内|あんない}、{法律上|ほうりつじょう}も{社内規定|しゃないきてい}の{上|うえ}でもまったく{問題|もんだい}ありませんでしたよ。",
                en: "The new flex-time system guide had zero issues both legally and in terms of internal company regulations.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！ただ、入ったばかりの新入社員にすれば、『本当に十時に出社していいのかな』って少し迷いそうですよね。",
                markup:
                  "ありがとうございます！ただ、{入|はい}ったばかりの{新入社員|しんにゅうしゃいん}にすれば、『{本当|ほんとう}に{十時|じゅうじ}に{出社|しゅっしゃ}していいのかな』って{少|すこ}し{迷|まよ}いそうですよね。",
                en: "Thank you! Still, from the perspective of a brand-new hire who just joined, they might feel a little hesitant wondering 'Is it really okay to come in at ten?'",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "いい視点だね。ベテランにしたら当たり前のルールでも、新人には分かりにくい部分がまだ残っていると考えられるな。",
                markup:
                  "いい{視点|してん}だね。ベテランにしたら{当|あ}たり{前|まえ}のルールでも、{新人|しんじん}には{分|わ}かりにくい{部分|ぶぶん}がまだ{残|のこ}っていると{考|かんが}えられるな。",
                en: "Great perspective. Even rules that feel obvious from a veteran's viewpoint can be thought to still leave parts that are hard for newcomers to grasp.",
              },
            ],
            punchline: "Both Sato-san and Buchō Takahashi immediately jotted down Leo's newcomer-empathy note.",
          },
          {
            type: "scene",
            title: "Formatting It Like a Friendly Q&A",
            location: "Conference Room 3A · 2:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "じゃあ、最後に『こんなときはどうする？』というふうに、具体的なQ&Aコーナーを足してみませんか？",
                markup:
                  "じゃあ、{最後|さいご}に『こんなときはどうする？』というふうに、{具体的|ぐたいてき}なQ&Aコーナーを{足|た}してみませんか？",
                en: "Then at the end, how about we add a concrete Q&A section formatted like 'What should I do in this situation?'",
              },
              {
                speaker: "Sato-san",
                jp: "それいいね！『通院や健康上の理由で遅れる場合はチャットで一言』というふうに例を書けば、安心感が全然違うよ。",
                markup:
                  "それいいね！『{通院|つういん}や{健康上|けんこうじょう}の{理由|りゆう}で{遅|おく}れる{場合|ばあい}はチャットで{一言|ひとこと}』というふうに{例|れい}を{書|か}けば、{安心感|あんしんかん}が{全然|ぜんぜん}{違|ちが}うよ。",
                en: "Love that! If we write examples like 'If you're coming late for a clinic visit or health reasons, just drop one line in chat,' the sense of reassurance is completely different.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "よし、採用！この形なら、全社員が気持ちよく制度を活用できると考えられるね。",
                markup:
                  "よし、{採用|さいよう}！この{形|かたち}なら、{全社員|ぜんしゃいん}が{気持|きも}ちよく{制度|せいど}を{活用|かつよう}できると{考|かんが}えられるね。",
                en: "Alright, approved! In this format, it can be expected that all employees will be able to use the system comfortably.",
              },
            ],
            punchline: "The new Q&A handbook rolled out Monday—and got five-star reactions from every single new hire.",
          },
          {
            type: "pitfall",
            title: "Don't Read 〜上 Directly After a Two-Kanji Noun as うえ!",
            wrong: {
              jp: "安全上（あんぜんうえ）の理由で中止になった。",
              markup: "{安全上|あんぜんうえ}（あんぜんうえ）の{理由|りゆう}で{中止|ちゅうし}になった。",
              literal: "When glued directly to a kango noun without の, 上 is read じょう!",
            },
            right: {
              jp: "安全上（あんぜんじょう）の理由で中止になった。",
              markup: "{安全上|あんぜんじょう}（あんぜんじょう）の{理由|りゆう}で{中止|ちゅうし}になった。",
              en: "It was canceled for safety reasons.",
            },
            explanation:
              "Memorize the core じょう set: 安全上, 法律上, 健康上, 仕事上, 歴史上, 教育上, 都合上 — all read じょう!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜にしたら / 〜にすれば for Non-Living Objects!",
            wrong: {
              jp: "この古い建物にすれば、地震が心配だ。",
              markup: "この{古|ふる}い{建物|たてもの}にすれば、{地震|じしん}が{心配|しんぱい}だ。",
              literal: "A building doesn't have subjective feelings or a personal perspective!",
            },
            right: {
              jp: "この古い建物に住む住民にすれば、地震が心配だ。",
              markup:
                "この{古|ふる}い{建物|たてもの}に{住|す}む{住民|じゅうみん}にすれば、{地震|じしん}が{心配|しんぱい}だ。",
              en: "From the perspective of the residents living in this old building, earthquakes are worrying.",
            },
            explanation:
              "〜にしたら / 〜にすれば steps into a person's (or group's) subjective perspective—always put a human/group noun right before に!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜にしたら／にすれば",
        reading: "〜にしたら／にすれば",
        meaning: "from [person]'s perspective / in [person]'s shoes",
        note: "親にすれば, 新入社員にしたら",
      },
      {
        word: "〜の上では",
        reading: "〜のうえでは",
        meaning: "in terms of ~ / on paper / on the level of ~",
        note: "計算の上では, 法律の上では",
      },
      {
        word: "〜上（じょう）",
        reading: "〜じょう",
        meaning: "in terms of ~ / for [field] reasons (formal)",
        note: "安全上, 法律上, 健康上, 仕事上",
      },
      {
        word: "〜と考えられる",
        reading: "〜とかんがえられる",
        meaning: "it can be thought that ~ / it is considered likely",
        note: "Objective thesis marker in essays & reports",
      },
      {
        word: "〜ふうに／というふうに",
        reading: "〜ふうに／というふうに",
        meaning: "in a way like ~ / formatted like ~",
        note: "こんなふうに, Q&Aというふうに",
      },
      {
        word: "社内規定",
        reading: "しゃないきてい",
        meaning: "internal company regulations / policy",
        note: "社内規定の上では",
      },
      { word: "通院", reading: "つういん", meaning: "regular visits to a clinic/hospital", note: "通院や健康上の理由" },
      {
        word: "閉鎖する",
        reading: "へいさする",
        meaning: "to close off / shut down (a facility/area)",
        note: "屋上テラスを閉鎖する",
      },
      {
        word: "活用する",
        reading: "かつようする",
        meaning: "to make effective use of / utilize",
        note: "制度を活用する",
      },
    ],
    miniChecks: [
      {
        id: "n2-l128-q1",
        prompt: "How is 法律上 pronounced in 「法律上は問題ない」?",
        choices: ["ほうりつうえ", "ほうりつじょう", "ほうりつがみ", "ほうりつあがり"],
        answerIndex: 1,
        explanation: "Directly attached to a kango noun without の, 〜上 is always read じょう (ほうりつじょう).",
      },
      {
        id: "n2-l128-q2",
        prompt:
          "Choose the natural empathetic viewpoint marker: 「毎日掃除しているスタッフ（　　）、ゴミの放置は悲しいものだ。」",
        choices: ["にすれば", "上では", "と考えられる", "ふうに"],
        answerIndex: 0,
        explanation: "Stepping into the cleaning staff's shoes uses [person/group] + にすれば / にしたら.",
      },
      {
        id: "n2-l128-q3",
        prompt:
          "Fill the blank for an objective report conclusion: 「このグラフから、利用者は来年も増加する（　　）。」",
        choices: ["と考えられる", "にすれば", "の上では", "ふうに"],
        answerIndex: 0,
        explanation: "Stating an objective, data-backed conclusion in a report uses 〜と考えられる.",
      },
      {
        id: "n2-l128-q4",
        prompt:
          "Complete the manner explanation: 「初めての人にも分かるように、『ステップ1、ステップ2』（　　）番号をつけた。」",
        choices: ["というふうに", "にすれば", "上は", "に相違ない"],
        answerIndex: 0,
        explanation:
          "Describing how something is styled or formatted ('in the manner of Step 1, Step 2') uses 〜というふうに.",
      },
    ],
    takeaway:
      "Analyze complex issues cleanly at JLPT N2: step into someone's shoes with 〜にしたら / 〜にすれば, define formal scope with 〜の上では and 〜上 (じょう), state objective conclusions with 〜と考えられる, and frame styles smoothly with 〜ふうに / 〜というふうに.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 〜上 (じょう) & workplace nouns",
        reason: "Lock in 安全上, 法律上, 健康上, 社内規定, and 活用する.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect objective 〜と考えられる clauses",
        reason: "Spot how essays frame viewpoints and data-driven conclusions cleanly.",
      },
    ],
  },
};
