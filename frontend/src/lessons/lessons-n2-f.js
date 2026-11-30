// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "unless-and-bad-if-n2": {
    slug: "unless-and-bad-if-n2",
    hook: {
      setting: "Tuesday, 10:15 p.m. · Staring at a stubborn bug on Leo's laptop while rubbing tired eyes",
      text: "Leo has been chasing one sneaky bug for two hours, **writing code and deleting it over and over** (**`書いては消し、書いては消し`**). When Sato-san checks in on chat, he drops four classic JLPT N2 conditional warnings in one message: '**Unless** you test the logs directly, you won't find the cause (**`ログを見てみないことには分からない`**)—and **if you keep** skipping sleep like that (**`そんなふうに寝ないでいては / そんなようでは`**), you'll burn out before Friday! **As long as** you're healthy (**`元気である限り`**), we can fix anything tomorrow!' Four razor-sharp JLPT N2 conditional and repetitive frames!",
    },
    sections: [
      {
        id: "naikotoniha-and-kagiri",
        heading: "1. Strict Prerequisites (〜ないことには〜ない) & Boundaries (〜限り)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N4 you used plain `〜なければ` for 'if not.' At JLPT N2, two ultra-crisp boundary conditions lock down **strict prerequisites** and **limits**:",
              "• **`Vない + ことには〜ない`** ('unless X happens, Y simply CANNOT happen!'): stresses that **X is the non-negotiable gatekeeper** before Y is even possible—so BOTH halves are negative! **`実際にやってみないことには、できるかどうか分からない`** ('Unless you actually try it, you won't know whether you can do it'), **`本人に確認しないことには、話を進められない`** ('Unless we confirm with the person themselves, we cannot move forward').\n• **`[Plain clause] + 限り（は）`** (`かぎり` — 'as long as ~ / as far as ~'): wears **two clean hats**: (1) **Condition boundary ('as long as state X continues')**: **`生きている限り、夢をあきらめない`** ('As long as I'm alive, I won't give up on my dream'), **`大きな事故がない限り、予定どおり開催する`** ('As long as there's no major accident, we will hold it on schedule'); and (2) **Knowledge/ability limit ('as far as I know/can see')**: **`私の知る限り、彼は一度も遅刻したことがない`** ('As far as I know, he has never been late once').",
            ],
          },
          {
            type: "examples",
            title: "Strict Conditions (〜ないことには) & Limits (〜限り)",
            items: [
              {
                jp: "自分の目で確かめないことには、安心して契約書にサインできない。",
                markup:
                  "{自分|じぶん}の{目|め}で{確|たし}かめないことには、{安心|あんしん}して{契約書|けいやくしょ}にサインできない。",
                en: "Unless I verify it with my own eyes, I cannot sign the contract with peace of mind.",
                literal: "Own eyes-with confirm-not-thing-in-as-for, relieved contract-on cannot-sign.",
              },
              {
                jp: "私が調べた限りでは、この条件に合う物件は駅前に二件だけだった。",
                markup:
                  "{私|わたし}が{調|しら}べた{限|かぎ}りでは、この{条件|じょうけん}に{合|あ}う{物件|ぶっけん}は{駅前|えきまえ}に{二件|にけん}だけだった。",
                en: "As far as I investigated, there were only two properties by the station matching these conditions.",
                literal:
                  "I investigated limit-within-as-for, this condition-to match properties station-front-at two-only-were.",
              },
            ],
          },
        ],
      },
      {
        id: "youdewa-and-teitewa",
        heading: "2. Ominous 'If You Keep Doing That…': 〜ようでは and 〜ていては",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you see someone heading down a risky path and want to warn them—**'If things stay like THAT / if you keep doing X like that, something BAD is going to happen!'**—JLPT N2 hands you two unmistakable warning frames:",
              "• **`[Plain clause] + ようでは`** ('if it's at a poor level like that…'): **`こんな簡単な問題も解けないようでは、本番の試験は厳しいよ`** ('If you can't even solve a simple question like this, the real exam is going to be rough!'), **`少し注意されたくらいで落ち込むようでは、社会でやっていけない`** ('If you get depressed just from a tiny reminder, you won't get by in the working world').\n• **`Vていては / Vないでいては`** ('if you keep staying in state X…'): **`毎日夜更かししていては、いつか体を壊すよ`** ('If you keep staying up late every night, you'll ruin your health someday!'), **`いつまでも迷っていては、せっかくのチャンスを逃してしまう`** ('If you keep hesitating forever, you'll miss this precious chance!').",
              "Notice the shared N2 exam rule: BOTH **`ようでは`** and **`ていては`** ALWAYS lead into an **unfavorable, worrying, or warning conclusion**—never a happy reward!",
            ],
          },
          {
            type: "examples",
            title: "Warning Against Bad Habits With 〜ようでは & 〜ていては",
            items: [
              {
                jp: "毎朝ギリギリに起きているようでは、いつか大事な会議に遅刻してしまうよ。",
                markup:
                  "{毎朝|まいあさ}ギリギリに{起|お}きているようでは、いつか{大事|だいじ}な{会議|かいぎ}に{遅刻|ちこく}してしまうよ。",
                en: "If you keep waking up at the last second every morning, someday you'll end up late to an important meeting.",
                literal:
                  "Every-morning barely waking-up state-in-as-for, someday important meeting-to late-regrettably.",
              },
              {
                jp: "そんなに遠慮してばかりいては、自分の本当に言いたいことが伝わらない。",
                markup:
                  "そんなに{遠慮|えんりょ}してばかりいては、{自分|じぶん}の{本当|ほんとう}に{言|い}いたいことが{伝|つた}わらない。",
                en: "If you keep holding back that much, what you truly want to say won't get across.",
                literal: "That-much holding-back-only-staying-as-for, own truly want-to-say-thing conveys-not.",
              },
            ],
          },
        ],
      },
      {
        id: "tewa-repetitive-and-conditional",
        heading: "3. Repeating Cycles (〜ては〜ては) & Negative Conditional 〜ては",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, unlock two crisp everyday uses of **`Vて + は`** (`では` for voiced stems):",
              "1. **Repeating back-and-forth cycle (`V1ては V2`)**: **`書いては消し、書いては消しを繰り返した`** ('I repeated writing and erasing, writing and erasing'), **`波が寄せては返す`** ('Waves roll in and recede'), **`休日は食べては寝ての連続だった`** ('On my day off it was a nonstop cycle of eating and sleeping!').\n2. **Negative conditional warning (`Vては / Vないでは` + bad result)**: **`そんなに甘いものばかり食べては、虫歯になるよ`** ('If you eat nothing but sweets like that, you'll get cavities!'). Just like `ていては`, conditional **`ては`** warns that doing X will trigger an undesirable outcome!",
            ],
          },
          {
            type: "examples",
            title: "Cycles (〜ては) & Warnings (〜ては)",
            items: [
              {
                jp: "試験が近づくと、参考書を開いては閉じ、落ち着かない気持ちになる。",
                markup:
                  "{試験|しけん}が{近|ちか}づくと、{参考書|さんこうしょ}を{開|ひら}いては{閉|と}じ、{落|お}ち{着|つ}かない{気持|きも}ちになる。",
                en: "When the exam gets close, I keep opening and closing my textbook, feeling restless.",
                literal: "Exam approaches-when, reference-book opening-and closing, restless feeling becomes.",
              },
              {
                jp: "こんなに雨が降っては、明日の屋外イベントは中止になるかもしれない。",
                markup:
                  "こんなに{雨|あめ}が{降|ふ}っては、{明日|あした}の{屋外|おくがい}イベントは{中止|ちゅうし}になるかもしれない。",
                en: "If it rains this hard, tomorrow's outdoor event might be canceled.",
                literal: "This-much rain falling-as-for, tomorrow's outdoor event canceled become might.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "All Four Conditions in One Glance",
            body: "〜ないことには〜ない = strict prerequisite ('unless A, cannot B'). 〜限り = 'as long as / as far as'. 〜ようでは / 〜ていては = ominous warning ('if you keep on like that, bad result!'). 〜ては〜 = repeating cycle (書いては消し) OR negative warning!",
          },
        ],
      },
      {
        id: "late-night-debug-scene",
        heading: "4. Story Time: Debugging at Midnight & Fresh Morning Eyes",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Peek over Leo's shoulder at 10:15 p.m. as a stubborn code bug tests his patience—watching **`書いては消し`**, **`ないことには`**, **`ていては`**, **`ようでは`**, and **`限り`** turn late-night frustration into a crisp morning breakthrough!",
              "Listen closely to how each conditional pattern guides Leo back to sanity across both scenes: Leo's exhausted loop gets vivid **`書いては消し`**; Sato-san's calm debugging rule uses **`ログを確かめないことには分からない`** ('unless you check the logs, you won't know!'); his gentle mentor warning pairs **`寝ないでいては`** with **`そんなようでは`**; and his reassuring promise **`私が知る限り`** + **`元気である限り`** puts everything in perspective!",
              "Keep one awesome JLPT N2 exam shortcut in mind before you step into the debugging chat: **`〜ないことには`** is a **strict double-negative gatekeeper**—the second half MUST be negative (`分からない`, `始まらない`, `進めない`, `できない`)! Whenever an N2 choice pairs `〜ないことには` with a positive command or happy outcome, cross it out instantly. Now grab a mug of decaf and watch Leo squash the bug the smart way!",
              "Also keep an eye on the two crisp ways **`〜限り`** appears in formal Japanese writing: **`〜限り（は）`** sets a **conditional boundary** ('as long as X continues to hold true' — `体力が続く限り挑戦する`), while **`〜限りでは`** sets an **information limit** ('as far as I know / saw / checked' — `資料を見た限りでは問題なさそうだ`). Put those alongside ominous **`〜ようでは / 〜ていては`** and cyclical **`〜ては〜`**, and you can read every warning, boundary condition, and workplace coaching tip in JLPT N2 with total clarity—so step into Leo's midnight debugging chat below and watch fresh morning eyes beat late-night guesswork every single time, proving why good sleep always beats stubborn midnight code loops, tired eyes, and endless late-night frustration!",
            ],
          },
          {
            type: "scene",
            title: "The Endless Code-and-Delete Loop",
            location: "Leo's Apartment Desk · Tuesday 10:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うう……さっきからコードを書き直しては試し、失敗しては戻しての繰り返しだよ。一体どこがおかしいんだろう……。",
                markup:
                  "うう……さっきからコードを{書|か}き{直|なお}しては{試|ため}し、{失敗|しっぱい}しては{戻|もど}しての{繰|く}り{返|かえ}しだよ。{一体|いったい}どこがおかしいんだろう……。",
                en: "Ugh… for ages now it's been a cycle of rewriting code and testing, failing and reverting. Where on earth is the bug…?",
              },
              {
                speaker: "Sato-san",
                jp: "レオ君、まだ起きてたの？闇雲にいじらずに、まずサーバーのログを一行ずつ見てみないことには原因は特定できないよ。",
                markup:
                  "レオ{君|くん}、まだ{起|お}きてたの？{闇雲|やみくも}にいじらずに、まずサーバーのログを{一行|いちぎょう}ずつ{見|み}てみないことには{原因|げんいん}は{特定|とくてい}できないよ。",
                en: "Leo, you're still awake? Instead of poking at it blindly, unless you inspect the server logs line by line first, you can't pinpoint the cause.",
              },
              {
                speaker: "Leo",
                jp: "たしかに……。でも今日中に直さないと気になって眠れなくて……。",
                markup: "たしかに……。でも{今日中|きょうじゅう}に{直|なお}さないと{気|き}になって{眠|ねむ}れなくて……。",
                en: "True… Still, if I don't fix it tonight it'll bother me so much I can't sleep…",
              },
              {
                speaker: "Sato-san",
                jp: "そんなに夜遅くまで無理をしていては、明日の頭が働かなくなるよ。寝不足でフラフラしているようでは、見落としも増えるばかりさ。私が知る限り、朝の十五分は夜の二時間に勝つよ！",
                markup:
                  "そんなに{夜遅|よるおそ}くまで{無理|むり}をしていては、{明日|あした}の{頭|あたま}が{働|はたら}かなくなるよ。{寝不足|ねぶそく}でフラフラしているようでは、{見落|みお}としも{増|ふ}えるばかりさ。{私|わたし}が{知|し}る{限|かぎ}り、{朝|あさ}の{十五分|じゅうごふん}は{夜|よる}の{二時間|にじかん}に{勝|か}つよ！",
                en: "If you keep pushing yourself this late at night, your brain won't work tomorrow. If you're dizzy from lack of sleep like that, oversights will only multiply. As far as I know, fifteen minutes in the morning beats two hours at night!",
              },
            ],
            punchline: "Leo shut his laptop lid—and slept a full eight hours.",
          },
          {
            type: "scene",
            title: "The Ten-Minute Morning Fix",
            location: "Office Desk · Wednesday 9:10 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "佐藤さん、すごい！今朝ログを開いた瞬間、たった十分でバグの原因が見つかりました！",
                markup:
                  "{佐藤|さとう}さん、すごい！{今朝|けさ}ログを{開|ひら}いた{瞬間|しゅんかん}、たった{十分|じゅっぷん}でバグの{原因|げんいん}が{見|み}つかりました！",
                en: "Sato-san, amazing! The moment I opened the logs this morning, I found the bug's cause in just ten minutes!",
              },
              {
                speaker: "Sato-san",
                jp: "ほらね！大きな仕様変更がない限り、これで今週のリリースはバッチリ間に合うよ。",
                markup:
                  "ほらね！{大|おお}きな{仕様変更|しようへんこう}がない{限|かぎ}り、これで{今週|こんしゅう}のリリースはバッチリ{間|ま}に{合|あ}うよ。",
                en: "See?! As long as there are no major spec changes, we'll easily make this week's release with this!",
              },
              {
                speaker: "Leo",
                jp: "はい！これからは『頭が冴えている限り、仕事は速い』をモットーにします！",
                markup:
                  "はい！これからは『{頭|あたま}が{冴|さ}えている{限|かぎ}り、{仕事|しごと}は{速|はや}い』をモットーにします！",
                en: "Yes! From now on I'm making 'as long as my mind is sharp, work is fast' my motto!",
              },
            ],
            punchline: "Fifteen minutes of fresh morning focus officially defeated two hours of midnight debugging.",
          },
          {
            type: "pitfall",
            title: "Never Pair 〜ないことには With a Positive Second Clause!",
            wrong: {
              jp: "食べてみないことには、美味しいよ。",
              markup: "{食|た}べてみないことには、{美味|おい}しいよ。",
              literal:
                "〜ないことには ('unless you do X') MUST end with a negative predicate ('you won't know / can't do')!",
            },
            right: {
              jp: "食べてみないことには、本当に美味しいかどうか分からないよ。",
              markup: "{食|た}べてみないことには、{本当|ほんとう}に{美味|おい}しいかどうか{分|わ}からないよ。",
              en: "Unless you try eating it, you won't know whether it's truly delicious or not.",
            },
            explanation:
              "Always close 〜ないことには with a negative result (分からない, できない, 始まらない, 進めない).",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ようでは for Positive Encouraging Conditions!",
            wrong: {
              jp: "毎日こんなに頑張っているようでは、きっと合格するよ！",
              markup: "{毎日|まいにち}こんなに{頑張|がんば}っているようでは、きっと{合格|ごうかく}するよ！",
              literal: "〜ようでは ALWAYS warns of a bad or disappointing outcome—never positive encouragement!",
            },
            right: {
              jp: "毎日こんなに頑張っているなら、きっと合格するよ！",
              markup: "{毎日|まいにち}こんなに{頑張|がんば}っているなら、きっと{合格|ごうかく}するよ！",
              en: "If you're working this hard every day, you'll surely pass!",
            },
            explanation:
              "Use 〜なら for positive conditions. Reserve 〜ようでは and 〜ていては strictly for warnings about bad habits or weak performance!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ないことには〜ない",
        reading: "〜ないことには〜ない",
        meaning: "unless ~, cannot ~ (strict prerequisite)",
        note: "Both halves MUST be negative!",
      },
      {
        word: "〜限り（は）",
        reading: "〜かぎり（は）",
        meaning: "as long as ~ / as far as ~",
        note: "元気である限り / 私の知る限り",
      },
      {
        word: "〜ようでは",
        reading: "〜ようでは",
        meaning: "if things are like that ~ (ominous warning)",
        note: "Always ends in a bad/worrying outcome",
      },
      {
        word: "〜ていては",
        reading: "〜ていては",
        meaning: "if you keep doing ~ (warning)",
        note: "無理をしていては体を壊す",
      },
      {
        word: "〜ては〜",
        reading: "〜ては〜",
        meaning: "repeating cycle (書いては消し) / negative 'if'",
        note: "波が寄せては返す",
      },
      {
        word: "特定する",
        reading: "とくていする",
        meaning: "to pinpoint / identify specifically",
        note: "原因を特定する",
      },
      { word: "見落とし", reading: "みおとし", meaning: "oversight / something missed", note: "見落としが増える" },
      {
        word: "仕様変更",
        reading: "しようへんこう",
        meaning: "specification change (tech/business)",
        note: "大きな仕様変更",
      },
      {
        word: "頭が冴える",
        reading: "あたまがさえる",
        meaning: "for one's mind to be sharp and clear",
        note: "頭が冴えている朝",
      },
    ],
    miniChecks: [
      {
        id: "n2-l133-q1",
        prompt: "Choose the strict prerequisite ending: 「直接話を聞いてみない（　　）、本当の事情は分からない。」",
        choices: ["ことには", "限りでは", "ようでは", "ていては"],
        answerIndex: 0,
        explanation:
          "Vない + ことには〜ない ('unless we hear directly, we won't know the real situation') is the exact match!",
      },
      {
        id: "n2-l133-q2",
        prompt: "Fill the blank: 「私の覚えている（　　）、この店は二十年前からずっとここにある。」",
        choices: ["限りでは", "ことには", "ようでは", "ては"],
        answerIndex: 0,
        explanation: "Expressing the limit of one's memory ('as far as I remember') uses 〜限りでは.",
      },
      {
        id: "n2-l133-q3",
        prompt: "Complete the ominous warning: 「こんな初歩的なミスを繰り返す（　　）、大きな仕事は任せられない。」",
        choices: ["ようでは", "限りは", "ことには", "からには"],
        answerIndex: 0,
        explanation: "Warning that poor current behavior leads to a bad consequence uses 〜ようでは.",
      },
      {
        id: "n2-l133-q4",
        prompt: "Which sentence uses 〜ては to describe a repeating cycle?",
        choices: [
          "赤ん坊は泣いては笑い、笑っては泣いてとても忙しい。",
          "赤ん坊は泣くことには笑わない。",
          "赤ん坊は泣く限り笑う。",
          "赤ん坊は泣くようでは笑う。",
        ],
        answerIndex: 0,
        explanation: "V1ては V2 expresses an alternating, repeating cycle ('crying and laughing back and forth').",
      },
    ],
    takeaway:
      "Lock in N2 boundary conditions and warnings: state non-negotiable prerequisites with 〜ないことには〜ない, define limits with 〜限り, warn against risky habits with 〜ようでは and 〜ていては, and describe repeating cycles with 〜ては〜.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ないことには, 限り & ようでは",
        reason: "See how negative concord and warning clauses anchor N2 conditionals.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 tech & workplace vocabulary",
        reason: "Reinforce 特定する, 見落とし, 仕様変更, and 頭が冴える.",
      },
    ],
  },

  "whether-or-nishiro-toshitemo": {
    slug: "whether-or-nishiro-toshitemo",
    hook: {
      setting:
        "Thursday afternoon · Planning the company's Sunday picnic in Inokashira Park with an unpredictable forecast",
      text: "The weekend weather forecast keeps flip-flopping every two hours, so Leo builds a bulletproof picnic plan using four crisp JLPT N2 'all-bases-covered' patterns: '**Whether** it's sunny **or** cloudy (**`晴れにしろ曇りにしろ`**), we're meeting at the park gate! **Whether** we play frisbee **or** just eat sandwiches (**`遊ぶにしても、食べるにしても`**), everyone's welcome—and **even assuming** it pours (**`たとえ雨が降るとしても`**), we already reserved the upstairs room at a café, so **no matter how** hard it rains (**`どんなに降ろうとも`**), the party goes on!'",
    },
    sections: [
      {
        id: "niseyo-nishiro-nishitemo",
        heading: "1. Covering Every Possibility: 〜にせよ・〜にしろ & 〜にしても〜にしても",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to say **'whether A or B, the conclusion C stays 100% the same!'**—or **'even if A is true, still B!'**—JLPT N2 hands you three interchangeable powerhouse triplets that differ only in formality:",
              "• **`〜にしても`** (everyday polite/spoken) · **`〜にしろ`** (crisp spoken/semi-formal) · **`〜にせよ`** (formal/written/speech)!\n• **Paired 'Whether A or B'**: **`行くにせよ行かないにせよ、早めに連絡してほしい`** ('Whether you go or don't go, please let me know early'), **`賛成にしろ反対にしろ、理由をしっかり話し合おう`** ('Whether you agree or disagree, let's discuss our reasons clearly'), **`電車で行くにしても車で行くにしても、一時間はかかる`** ('Whether we go by train or by car, it takes an hour').\n• **Single 'Even granting A'**: **`冗談にしろ、そんな言い方はよくない`** ('Even if it was a joke, speaking like that isn't good'), **`どんな理由があるにせよ、無断欠勤は認められない`** ('Whatever reason there may be, unannounced absence is not permitted').",
              "Watch the super-clean attachment: **plain verbs, い-adjectives, and bare nouns / な-adjectives (drop `だ`!)** + **`にせよ / にしろ / にしても`** (`雨にしろ`, `忙しいにせよ`, `行くにしても`)!",
            ],
          },
          {
            type: "examples",
            title: "All Bases Covered With 〜にせよ・〜にしろ・〜にしても",
            items: [
              {
                jp: "成功するにせよ失敗するにせよ、挑戦してみなければ何も始まらない。",
                markup:
                  "{成功|せいこう}するにせよ{失敗|しっぱい}するにせよ、{挑戦|ちょうせん}してみなければ{何|なに}も{始|はじ}まらない。",
                en: "Whether we succeed or fail, unless we try challenging ourselves, nothing will begin.",
                literal: "Succeed-whether fail-whether, try-challenging-not-if nothing begins-not.",
              },
              {
                jp: "和食にするにしても洋食にするにしても、予約だけは今日中に入れておこう。",
                markup:
                  "{和食|わしょく}にするにしても{洋食|ようしょく}にするにしても、{予約|よやく}だけは{今日中|きょうじゅう}に{入|い}れておこう。",
                en: "Whether we go with Japanese food or Western food, let's at least put in a reservation by the end of today.",
                literal:
                  "Japanese-food choose-whether Western-food choose-whether, reservation-at-least today-within let's-make.",
              },
            ],
          },
        ],
      },
      {
        id: "toshitemo-even-assuming",
        heading: "2. 'Even Assuming That…': 〜としても",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember N3's **`〜としたら`** ('supposing that A…')? Flip `たら` into **`ても`** and you get JLPT N2's razor-sharp **`〜としても`** ('even supposing that A / even assuming A were true, STILL B!')!",
              "**`今から急いで出発したとしても、開演時間には間に合わないだろう`** ('Even assuming we leave in a rush right now, we probably won't make it by curtain time'), **`たとえ全員に反対されたとしても、自分の信念は曲げない`** ('Even if I were opposed by everyone, I won't bend my convictions'), **`彼が嘘をついていたとしても、悪気はなかったはずだ`** ('Even assuming he was lying, he surely meant no harm'). Notice that nouns and な-adjectives keep **`だ`** right before `としても` (`それが本当だとしても` — 'even assuming that's true')!",
            ],
          },
          {
            type: "examples",
            title: "Hypothetical Concessions With 〜としても",
            items: [
              {
                jp: "仮に新しい計画が承認されたとしても、実行できるのは来年からだ。",
                markup:
                  "{仮|かり}に{新|あたら}しい{計画|けいかく}が{承認|しょうにん}されたとしても、{実行|じっこう}できるのは{来年|らいねん}からだ。",
                en: "Even assuming the new plan gets approved, we can't actually put it into action until next year.",
                literal: "Supposing new plan approved-was even-assuming, execute-can-thing next-year-from-is.",
              },
              {
                jp: "少し遠回りだとしても、安全で歩きやすい道を選んだほうがいい。",
                markup:
                  "{少|すこ}し{遠回|とおまわ}りだとしても、{安全|あんぜん}で{歩|ある}きやすい{道|みち}を{選|えら}んだほうがいい。",
                en: "Even assuming it's a slight detour, it's better to choose a safe, easy-to-walk road.",
                literal: "A-little detour is-even-assuming, safe-and easy-to-walk road chose-side good.",
              },
            ],
          },
        ],
      },
      {
        id: "tomo-literary-even-if",
        heading: "3. Dramatic & Literary 'No Matter How / Even If': 〜とも",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet a sleek, slightly dramatic N2 cousin of `〜ても` that shines in speeches, songs, and literature: **`〜とも`**! Watch its two crisp forms:",
              "• **Volitional verb + `とも` (`Vよう + とも`)**: **`どんなに困難が待ち受けていようとも、前進し続ける`** ('No matter what hardships await, we will keep moving forward!'), **`誰が何と言おうとも、気にしない`** ('No matter who says what, I don't mind!').\n• **い-adjective (`く`) + `とも`**: **`どんなに遠くとも、必ず会いに行く`** ('No matter how far it is, I will definitely come see you!'), **`少なくとも`** ('at least' — yep, that's literally built on `少ない → 少なく + とも`!).",
              "Whenever you spot **`〜ようとも`** or **`〜くとも`** in a speech or N2 reading passage, translate it cleanly as dramatic **'no matter how / even if!'**",
            ],
          },
          {
            type: "examples",
            title: "Elevated Resolve With 〜ようとも・〜くとも",
            items: [
              {
                jp: "たとえどんなに時間がかかろうとも、納得のいく作品に仕上げたい。",
                markup:
                  "たとえどんなに{時間|じかん}がかかろうとも、{納得|なっとく}のいく{作品|さくひん}に{仕上|しあ}げたい。",
                en: "No matter how much time it may take, I want to finish it into a piece I'm truly satisfied with.",
                literal: "Even no-matter-how time take-volitional-even, convincing piece-into finish-want.",
              },
              {
                jp: "道がどれほど険しくとも、仲間と一緒なら乗り越えられる。",
                markup:
                  "{道|みち}がどれほど{険|けわ}しくとも、{仲間|なかま}と{一緒|いっしょ}なら{乗|の}り{越|こ}えられる。",
                en: "No matter how steep the road may be, together with teammates we can overcome it.",
                literal: "Road however-much steep-even-if, companions-with together-if can-overcome.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Watch だ Before としても vs. Dropping だ Before にしろ / にせよ!",
            body: "N + だとしても (雨だとしても ✓ — keeps だ!). N + にしろ / にせよ / にしても (雨にしろ ✓ — drops だ!). One tiny だ difference that shows up constantly on JLPT N2!",
          },
        ],
      },
      {
        id: "rainproof-picnic-scene",
        heading: "4. Story Time: The Rainproof Inokashira Park Picnic Plan",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo, Mika, and Sato-san as they map out a rainproof Sunday team picnic in Inokashira Park—putting **`にしろ〜にしろ`**, **`にせよ`**, **`にしても〜にしても`**, **`としても`**, and **`とも`** into lively action!",
              "Listen closely to how naturally all four patterns cover every possible weather twist: Leo pairs **`晴れにしろ曇りにしろ`** to lock in the meeting time; Sato-san plans for the worst case with **`雨が降るとしても`** ('even assuming it rains!') and **`参加するにしても欠席するにしても`**; and Mika laughs off the dramatic forecast with playful literary **`どんなに降ろうとも`** ('no matter how hard it may pour, our picnic spirit lives on!').",
              "Keep one awesome JLPT N2 exam check in mind as you read: notice how **`AにせよBにせよ`** and **`AにしろBにしろ`** love pairing **direct opposites** (`行くにせよ行かないにせよ`, `賛成にしろ反対にしろ`, `勝ちにせよ負けにせよ`) or **parallel alternatives** (`電車にしろバスにしろ`)! Spotting that balanced A/B pair immediately tells you the author is declaring: *'No matter which one happens, our rule or plan doesn't budge!'*",
              "Before you pack the picnic basket with Leo, Mika, and Sato-san, lock in the exact formality ladder across today's three twins so you always pick the right social tone:\n• **Casual / everyday conversation**: **`〜にしても〜にしても`** (`雨にしても晴れにしても`) and **`〜にしろ〜にしろ`** (`行くにしろ行かないにしろ`).\n• **Formal speeches, reports, and business notices**: **`〜にせよ〜にせよ`** (`賛成にせよ反対にせよ`) and **`〜としても`** (`仮に中止になったとしても`).\n• **Elevated speeches, songs, and inspiring slogans**: **`〜ようとも`** (`どんなに雨が降ろうとも`) and **`〜くとも`** (`道がどれほど険しくとも`).",
              "Notice also how **`〜としても`** differs subtly from N3's **`〜ても`**: plain `雨が降っても` handles ordinary everyday possibilities, whereas **`仮に雨が降るとしても`** steps back into a **deliberate, analytical hypothetical** ('even supposing for the sake of argument that it rains, we still have our backup café!'). That extra precision makes your Japanese business planning, debates, and JLPT N2 reading comprehension feel effortlessly sharp—so step into the office break corner and watch Leo and Sato-san build a 100% weather-proof Sunday picnic!",
              "One last quick exam tip before you read both scenes: remember that **`〜にしろ`** and **`〜にせよ`** work equally well **solo** ('even granting that A is true' — `忙しいにせよ、一言連絡すべきだ`) AND **in matched pairs** ('whether A or B' — `行くにしろ行かないにしろ`). Recognizing both single and paired uses immediately unlocks dozens of real-world business emails, group chats, and formal JLPT N2 reading passages—and you'll hear both styles flow naturally right below! Meanwhile, notice how **`仮に〜としても`** is Japan's clearest way to test a worst-case scenario in project planning without sounding pessimistic: you acknowledge the hypothetical risk calmly, show your backup plan is already in place, and keep the whole team smiling and confident no matter what the Sunday forecast decides to do—from sunny park lawns to cozy upstairs café tables! Once you master all four patterns, covering every possible angle in Japanese conversation becomes second nature, whether you are coordinating a weekend outing or presenting a detailed contingency plan at work.",
            ],
          },
          {
            type: "scene",
            title: "The Bulletproof Backup Plan",
            location: "Office Break Corner · Thursday 4:10 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "日曜日の井の頭公園ピクニック、天気予報がコロコロ変わってますね。でも晴れにしろ曇りにしろ、集合は十時で決定ですよね？",
                markup:
                  "{日曜日|にちようび}の{井の頭公園|いのかしらこうえん}ピクニック、{天気予報|てんきよほう}がコロコロ{変|か}わってますね。でも{晴|は}れにしろ{曇|くも}りにしろ、{集合|しゅうごう}は{十時|じゅうじ}で{決定|けってい}ですよね？",
                en: "The weather forecast for Sunday's Inokashira Park picnic keeps flip-flopping. Still, whether it's sunny or cloudy, meeting at ten is locked in, right?",
              },
              {
                speaker: "Sato-san",
                jp: "うん！それに、仮に朝から雨が降るとしても、公園のすぐ横にあるカフェの二階を予約しておいたから安心だよ。",
                markup:
                  "うん！それに、{仮|かり}に{朝|あさ}から{雨|あめ}が{降|ふ}るとしても、{公園|こうえん}のすぐ{横|よこ}にあるカフェの{二階|にかい}を{予約|よやく}しておいたから{安心|あんしん}だよ。",
                en: "Yep! Plus, even assuming it rains from the morning, I reserved the second floor of the café right next to the park, so we're all set.",
              },
              {
                speaker: "Leo",
                jp: "おおっ、さすが佐藤さん！外で食べるにしてもカフェで食べるにしても、みんなで集まれるなら最高ですね！",
                markup:
                  "おおっ、さすが{佐藤|さとう}さん！{外|そと}で{食|た}べるにしてもカフェで{食|た}べるにしても、みんなで{集|あつ}まれるなら{最高|さいこう}ですね！",
                en: "Whoa, classic Sato-san! Whether we eat outside or eat at the café, as long as we can all gather together it'll be awesome!",
              },
            ],
            punchline: "A solid backup café reservation immediately cured everyone's weather anxiety.",
          },
          {
            type: "scene",
            title: "RSVP Reminder & Unstoppable Spirit",
            location: "Kissaten Kohaku · 6:00 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あ、グループチャットにリマインド送っておくね！『参加するにせよ不参加にせよ、明日の夕方までに返信をお願いします』っと。",
                markup:
                  "あ、グループチャットにリマインド{送|おく}っておくね！『{参加|さんか}するにせよ{不参加|ふさんか}にせよ、{明日|あした}の{夕方|ゆうがた}までに{返信|へんしん}をお{願|ねが}いします』っと。",
                en: "Oh, I'll send a reminder in the group chat! 'Whether you're attending or not attending, please reply by tomorrow evening.'",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！サンドイッチが手作りだとしても買ってきたものだとしても、公園で食べたら絶対美味しいよね。",
                markup:
                  "ありがとう！サンドイッチが{手作|てづく}りだとしても{買|か}ってきたものだとしても、{公園|こうえん}で{食|た}べたら{絶対|ぜったい}{美味|おい}しいよね。",
                en: "Thanks! Even assuming the sandwiches are store-bought instead of homemade, eating them in the park will definitely be delicious.",
              },
              {
                speaker: "Mika",
                jp: "うん！たとえ日曜日にどんなに雨が降ろうとも、私たちのピクニック気分は止められないよ！",
                markup:
                  "うん！たとえ{日曜日|にちようび}にどんなに{雨|あめ}が{降|ふ}ろうとも、{私|わたし}たちのピクニック{気分|きぶん}は{止|と}められないよ！",
                en: "Yep! Even no matter how hard it may rain on Sunday, nobody can stop our picnic spirit!",
              },
            ],
            punchline:
              "Sure enough, Sunday dawned sunny and twenty-two degrees—and the backup café became their after-picnic coffee stop.",
          },
          {
            type: "pitfall",
            title: "Don't Put だ Before にしろ / にせよ / にしても After a Noun!",
            wrong: {
              jp: "晴れだにしろ雨だにしろ、イベントは行います。",
              markup: "{晴|は}れだにしろ{雨|あめ}だにしろ、イベントは{行|おこな}います。",
              literal: "Nouns drop だ directly before にしろ / にせよ / にしても!",
            },
            right: {
              jp: "晴れにしろ雨にしろ、イベントは行います。",
              markup: "{晴|は}れにしろ{雨|あめ}にしろ、イベントは{行|おこな}います。",
              en: "Whether it's sunny or rainy, we will hold the event.",
            },
            explanation:
              "Drop だ before にしろ / にせよ / にしても (晴れにしろ雨にしろ), and KEEP だ before としても (雨だとしても)!",
          },
          {
            type: "pitfall",
            title: "Use Volitional (〜よう) or い-Adj (〜く) Before Literary 〜とも!",
            wrong: {
              jp: "どんなに時間かかるくとも、やり抜く。",
              markup: "どんなに{時間|じかん}かかるくとも、やり{抜|ぬ}く。",
              literal: "Verbs use the VOLITIONAL form (かかろうとも), while only い-adjectives take くとも (遅くとも)!",
            },
            right: {
              jp: "どんなに時間がかかろうとも、やり抜く。",
              markup: "どんなに{時間|じかん}がかかろうとも、やり{抜|ぬ}く。",
              en: "No matter how much time it may take, I will push through to the end.",
            },
            explanation:
              "Verbs → V(volitional) + とも (降ろうとも, 何と言おうとも). い-adjectives → い-stem + くとも (険しくとも, 少なくとも)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜にせよ／にしろ",
        reading: "〜にせよ／にしろ",
        meaning: "whether ~ or ~ / even if ~",
        note: "にせよ (formal) / にしろ (spoken); drops だ on N",
      },
      {
        word: "〜にしても〜にしても",
        reading: "〜にしても〜にしても",
        meaning: "whether A or B (everyday polite)",
        note: "行くにしても行かないにしても",
      },
      {
        word: "〜としても",
        reading: "〜としても",
        meaning: "even assuming that ~ / even supposing ~",
        note: "Keeps だ on N: 雨だとしても",
      },
      {
        word: "〜ようとも／くとも",
        reading: "〜ようとも／くとも",
        meaning: "no matter how ~ / even if ~ (literary/dramatic)",
        note: "どんなに降ろうとも, 険しくとも",
      },
      {
        word: "仮に",
        reading: "かりに",
        meaning: "supposing / hypothetically / even if",
        note: "Classic partner of 〜としても!",
      },
      {
        word: "承認する",
        reading: "しょうにんする",
        meaning: "to approve / authorize (a plan/request)",
        note: "計画が承認される",
      },
      {
        word: "遠回り",
        reading: "とおまわり",
        meaning: "detour / taking the long way around",
        note: "少し遠回りだとしても",
      },
      { word: "険しい", reading: "けわしい", meaning: "steep / rugged / severe (road, expression)", note: "険しい道" },
      {
        word: "不参加",
        reading: "ふさんか",
        meaning: "non-attendance / not participating",
        note: "参加するにせよ不参加にせよ",
      },
    ],
    miniChecks: [
      {
        id: "n2-l134-q1",
        prompt: "Choose the grammatically correct noun pairing: 「（　　）、事前に担当者へご連絡ください。」",
        choices: [
          "賛成にせよ反対にせよ",
          "賛成だにせよ反対だにせよ",
          "賛成のにせよ反対のにせよ",
          "賛成なせよ反対なせよ",
        ],
        answerIndex: 0,
        explanation: "Nouns attach directly to にせよ / にしろ without だ or の (賛成にせよ反対にせよ).",
      },
      {
        id: "n2-l134-q2",
        prompt: "Fill the blank: 「仮に今すぐタクシーに乗った（　　）、飛行機には間に合わないだろう。」",
        choices: ["としても", "にしろ", "ようとも", "限りは"],
        answerIndex: 0,
        explanation:
          "仮に〜としても ('even assuming we caught a taxi right now') is the textbook hypothetical concession pair!",
      },
      {
        id: "n2-l134-q3",
        prompt: "Complete the literary resolve: 「周囲に何を言わ（　　）、自分の信じる道を進む。」",
        choices: ["れようとも", "れるくとも", "れたとも", "れてとも"],
        answerIndex: 0,
        explanation:
          "Verbs attach to literary 〜とも via the volitional form: 言われようとも ('no matter what is said to me').",
      },
      {
        id: "n2-l134-q4",
        prompt: "Which sentence correctly attaches a noun to 〜としても?",
        choices: [
          "それが事実だとしても、まだ対策は取れる。",
          "それが事実のとしても、まだ対策は取れる。",
          "それが事実なとしても、まだ対策は取れる。",
          "それが事実くとしても、まだ対策は取れる。",
        ],
        answerIndex: 0,
        explanation: "Nouns and な-adjectives keep だ right before としても: 事実だとしても!",
      },
    ],
    takeaway:
      "Cover every possibility cleanly at JLPT N2: pair alternatives with 〜にせよ / 〜にしろ / 〜にしても, concede hypotheticals with 仮に〜としても (keeping だ!), and express dramatic literary resolve with Vようとも and い-adjくとも.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice volitional forms for 〜ようとも",
        reason: "Fast volitional conjugation makes literary 〜ようとも effortless to read and build.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 planning & debate vocabulary",
        reason: "Reinforce 仮に, 承認する, 遠回り, 険しい, and 不参加.",
      },
    ],
  },

  "regardless-and-excluding-n2": {
    slug: "regardless-and-excluding-n2",
    hook: {
      setting:
        "Saturday morning · Reading a colorful Kichijōji Community Art Contest flyer taped inside Kissaten Kohaku",
      text: "Leo spots a bright art-contest flyer on Kohaku's bulletin board and reads the official rules like an N2 pro: 'Open to everyone **regardless of** age or experience (**`年齢や経験を問わず / に関わらず`**)! Entries accepted every day **except** Mondays (**`月曜日を除いて`**). **Despite** being a small neighborhood event (**`小さな地域イベントにも関わらず`**), over 200 people enter every year—and **setting aside** winning a prize (**`入賞はともかく`**), joining sounds like a blast!' Six high-frequency JLPT N2 rule, exception, and priority markers in one flyer!",
    },
    sections: [
      {
        id: "nikakawarazu-wotowazu-nimokakawarazu",
        heading: "1. Regardless Of (に関わらず・を問わず) vs. Despite (にも関わらず)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One single tiny particle **`も`** completely changes the meaning here—making this one of JLPT N2's #1 most tested trios!",
              "• **`N / [AかBか] + に関わらず`** (`にかかわらず` — 'regardless of ~ / irrespective of ~'): **`天候に関わらず、イベントは予定どおり実施します`** ('Regardless of the weather, the event will be held as scheduled'), **`経験の有無に関わらず応募できます`** ('You can apply regardless of whether you have experience').\n• **`N + を問わず`** (`をとわず` — literally 'without asking ~' — 'regardless of [broad category]'): sleek, crisp, and ubiquitous on job postings and contest flyers! **`年齢・性別を問わず参加可能`** ('Open to participation regardless of age or gender'), **`昼夜を問わず営業している`** ('Open day and night, regardless of the hour'). Notice: **`を問わず`** ONLY attaches to **nouns**—never to `〜かどうか` verb clauses!\n• **`[Plain clause / N] + にも関わらず`** (`にもかかわらず` — 'DESPITE ~ / in spite of ~!'): add **`も`** and it transforms into the **formal, written twin of `〜のに`**! **`大雨にも関わらず、大勢の観客が詰めかけた`** ('Despite the heavy rain, a huge crowd packed the venue'), **`何度も注意したにも関わらず、同じミスが起きた`** ('Despite warning them many times, the same mistake happened').",
            ],
          },
          {
            type: "examples",
            title: "Sweeping Rules (に関わらず・を問わず) vs. Formal 'Despite' (にも関わらず)",
            items: [
              {
                jp: "このボランティア活動は、国籍や年齢を問わず誰でも参加できます。",
                markup:
                  "このボランティア{活動|かつどう}は、{国籍|こくせき}や{年齢|ねんれい}を{問|と}わず{誰|だれ}でも{参加|さんか}できます。",
                en: "Anyone can participate in this volunteer activity regardless of nationality or age.",
                literal: "This volunteer-activity, nationality-or age without-asking anyone can-participate.",
              },
              {
                jp: "平日の昼間にも関わらず、新しい美術館には長い列ができていた。",
                markup:
                  "{平日|へいじつ}の{昼間|ひるま}にも{関|かか}わらず、{新|あたら}しい{美術館|びじゅつかん}には{長|なが}い{列|れつ}ができていた。",
                en: "Despite being a weekday afternoon, a long line had formed at the new art museum.",
                literal: "Weekday daytime despite, new art-museum-at long line had-formed.",
              },
            ],
          },
        ],
      },
      {
        id: "wonozoite-and-igai",
        heading: "2. Carving Out Exceptions: 〜を除いて and 〜以外",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When stating a rule that applies to everything **except** one specific exception, Japanese uses **`N + を除いて（は）`** (`をのぞいて` — 'excluding ~ / except for ~') and **`N + 以外（は・に）`** (`いがい` — 'other than ~ / besides ~'):",
              "• **`〜を除いて`** cleanly **removes an exception** from a general rule: **`年末年始を除いて、毎日営業しております`** ('Excluding the year-end/New Year holidays, we are open every day'), **`一部の地域を除いて、全国的に晴れるでしょう`** ('Except for some areas, it should be sunny nationwide').\n• **`〜以外`** is even more flexible—it means BOTH **'except for'** (`土曜日以外は仕事だ` 'Except for Saturday, I work') AND **'in addition to / besides'** (`英語以外にフランス語も話せる` 'Besides English, I can speak French too!'). Notice how particle **`は`** (`〜以外は`) marks exclusion while **`に`** (`〜以外に`) often adds extra items!",
            ],
          },
          {
            type: "examples",
            title: "Exceptions & Additions With 〜を除いて & 〜以外",
            items: [
              {
                jp: "この図書館は、毎週月曜日と祝日を除いて朝九時から開いている。",
                markup:
                  "この{図書館|としょかん}は、{毎週月曜日|まいしゅうげつようび}と{祝日|しゅくじつ}を{除|のぞ}いて{朝九時|あさくじ}から{開|あ}いている。",
                en: "This library is open from 9:00 a.m. every day except Mondays and public holidays.",
                literal: "This library, every-Monday-and holidays excluding morning-9-from open-is.",
              },
              {
                jp: "コーヒー以外に、自家製のレモネードや季節の紅茶も人気がある。",
                markup:
                  "コーヒー{以外|いがい}に、{自家製|じかせい}のレモネードや{季節|きせつ}の{紅茶|こうちゃ}も{人気|にんき}がある。",
                en: "Besides coffee, homemade lemonade and seasonal black tea are popular too.",
                literal: "Coffee other-than-also, homemade lemonade-and seasonal tea-also popularity exists.",
              },
            ],
          },
        ],
      },
      {
        id: "watomokaku-setting-aside",
        heading: "3. Prioritizing What Matters First: N + はともかく（として）",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet **`N + はともかく（として）`** ('setting aside ~ for now / never mind ~ for the moment, what really matters is…')! Very close to N3's `は別として`, **`はともかく`** specifically **pushes secondary matter A aside** so you can jump straight to **the more important or urgent point B**!",
              "**`勝ち負けはともかく、最後まで楽しくプレーしよう`** ('Never mind winning or losing for now—let's play joyfully until the end!'), **`見た目はともかく、味は本当に美味しいよ！`** ('Never mind how it looks—the flavor is genuinely delicious!'), **`細かい条件はともかく、まずは一度会って話しましょう`** ('Setting aside the minor terms for now, let's meet once and talk first').",
            ],
          },
          {
            type: "examples",
            title: "Putting Priorities First With 〜はともかく",
            items: [
              {
                jp: "デザインの好みはともかくとして、このアプリは操作がとても分かりやすい。",
                markup: "デザインの{好|この}みはともかくとして、このアプリは{操作|そうさ}がとても{分|わ}かりやすい。",
                en: "Setting aside personal taste in design for now, this app's controls are super intuitive.",
                literal: "Design-of preference setting-aside, this app operation very easy-to-understand.",
              },
              {
                jp: "値段はともかく、毎日使うものだから品質にはこだわりたい。",
                markup: "{値段|ねだん}はともかく、{毎日使|まいにちつか}うものだから{品質|ひんしつ}にはこだわりたい。",
                en: "Setting aside price for a moment, since it's something I use every day, I want to be picky about quality.",
                literal: "Price aside-for-now, every-day-use thing-because quality-on want-to-be-particular.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Spot the Single も! に関わらず vs. にも関わらず",
            body: "に関わらず (NO も) = 'regardless of [range/pair]' (天候に関わらず). にも関わらず (WITH も) = 'DESPITE [contrasting fact]' (大雨にも関わらず)!",
          },
        ],
      },
      {
        id: "art-contest-flyer-scene",
        heading: "4. Story Time: Entering the Kichijōji Community Art Contest",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Read the Kichijōji Community Art Contest flyer alongside Leo, Mika, and Kenji-san—watching **`を問わず`**, **`に関わらず`**, **`を除いて`**, **`以外`**, **`にも関わらず`**, and **`はともかく`** make real Japanese posters and notices 100% transparent!",
              "Listen closely to how cleanly all six markers work together in everyday Tokyo life: the poster's eligibility line uses crisp **`年齢や経験を問わず`** and **`プロかアマチュアかに関わらず`**; the gallery hours use **`火曜日を除いて`**; Kenji-san marvels at the turnout with **`小さな町内イベントにも関わらず`**; and Leo commits to entering a sketch of Mochi with **`入賞はともかく、参加することに意味がある！`**!",
              "Keep one extra JLPT N2 exam check handy before you grab a sketchbook: **`〜を問わず`** loves **paired or spectrum nouns** like **`年齢を問わず`** ('regardless of age'), **`性別を問わず`** ('regardless of gender'), **`昼夜を問わず`** ('day or night'), **`晴雨を問わず`** ('rain or shine'), and **`国内外を問わず`** ('both domestically and abroad'). Spot one of those compact kango nouns before a blank and **`を問わず`** is your instant winner!",
              "Let's also nail two super-useful real-world distinctions that pop up constantly on Japanese signs and N2 exams. First, compare **`〜を除いて`** with **`〜以外`**: both can exclude an exception (`月曜を除いて` / `月曜以外は`), yet **`〜を除いて`** focuses strictly on **carving out one exception from a larger whole** (`一部の地域を除いて晴れる`), whereas **`〜以外に`** can ALSO mean **'in addition to / besides'** (`コーヒー以外に紅茶もある`). Second, compare **`〜はともかく`** with N3's **`〜は別として`**: both set matter A aside, yet **`〜はともかく`** carries a stronger sense of **'let's not even worry about A right now—what matters first is B!'** (`細かい条件はともかく、まず会いましょう`).",
              "Put all six markers together and every Japanese contest flyer, store-hours sign, and formal editorial suddenly reads like an open book! Step up to Kohaku's bulletin board with Leo, Mika, and Kenji-san below.",
              "Pay special attention in both scenes to how naturally formal flyer Japanese (`プロかアマチュアかに関わらず`, `年齢や経験を問わず`, `月曜日を除いて`) blends right into warm neighborhood conversation (`小さな地域イベントにも関わらず`, `入賞できるかどうかはともかく`, `スケッチ以外に写真部門もある`). Hearing written notices and spoken reactions side by side is the fastest way to make all six N2 framing patterns stick permanently—and once you've mastered that single-character contrast between **`に関わらず`** ('regardless of') and **`にも関わらず`** ('despite'), you'll never trip over one of JLPT N2's trickiest reading traps again! Now grab a fresh cup of coffee, step up to Kohaku's community bulletin board, and check out Kichijōji's sketch exhibition flyer with Leo, Mika, Kenji-san, and Mochi—discovering how effortless real Japanese posters, contest guidelines, store signs, gallery notices, official announcements, museum hours, and local neighborhood flyers become once these six essential markers click permanently into place for good!",
            ],
          },
          {
            type: "scene",
            title: "Spotting the Flyer on Kohaku's Board",
            location: "Kissaten Kohaku · Saturday 11:00 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、健司さん、掲示板のこのチラシ何ですか？『吉祥寺まちかどスケッチ展』！プロかアマチュアかに関わらず、年齢や経験を問わず誰でも応募できるんですね！",
                markup:
                  "あ、{健司|けんじ}さん、{掲示板|けいじばん}のこのチラシ{何|なん}ですか？『{吉祥寺|きちじょうじ}まちかどスケッチ{展|てん}』！プロかアマチュアかに{関|かか}わらず、{年齢|ねんれい}や{経験|けいけん}を{問|と}わず{誰|だれ}でも{応募|おうぼ}できるんですね！",
                en: "Oh, Kenji-san, what's this flyer on the bulletin board? 'Kichijōji Street-Corner Sketch Exhibition'! Regardless of whether you're a pro or amateur, anyone can enter regardless of age or experience!",
              },
              {
                speaker: "Kenji-san",
                jp: "そうだよ、毎年秋に商店街が開いているんだ。小さな地域イベントにも関わらず、去年は二百点以上の作品が集まったんだよ。",
                markup:
                  "そうだよ、{毎年秋|まいとしあき}に{商店街|しょうてんがい}が{開|ひら}いているんだ。{小|ちい}さな{地域|ちいき}イベントにも{関|かか}わらず、{去年|きょねん}は{二百点以上|にひゃくてんいじょう}の{作品|さくひん}が{集|あつ}まったんだよ。",
                en: "That's right—the shopping arcade holds it every autumn. Despite being a small local event, over 200 artworks were submitted last year.",
              },
              {
                speaker: "Mika",
                jp: "わあ、素敵！展示会場は月曜日を除いて毎日オープンなんだって。レオ君、いつもノートに描いてるもちの絵、応募してみたら？",
                markup:
                  "わあ、{素敵|すてき}！{展示会場|てんじかいじょう}は{月曜日|げつようび}を{除|のぞ}いて{毎日|まいにち}オープンなんだって。レオ{君|くん}、いつもノートに{描|か}いてるもちの{絵|え}、{応募|おうぼ}してみたら？",
                en: "Whoa, lovely! The exhibition hall is open every day except Mondays. Leo, why don't you submit one of the Mochi drawings you always sketch in your notebook?",
              },
            ],
            punchline: "Mochi perked up his ears at the mention of becoming a local gallery celebrity.",
          },
          {
            type: "scene",
            title: "Painting for the Joy of It",
            location: "Kohaku Window Seat · 11:20 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "えっ、僕の絵なんて恥ずかしいよ……！でも、入賞できるかどうかはともかく、吉祥寺の思い出に一枚描いてみるのは楽しそうだね！",
                markup:
                  "えっ、{僕|ぼく}の{絵|え}なんて{恥|は}ずかしいよ……！でも、{入賞|にゅうしょう}できるかどうかはともかく、{吉祥寺|きちじょうじ}の{思|おも}い{出|で}に{一枚|いちまい}{描|か}いてみるのは{楽|たの}しそうだね！",
                en: "Wait, my drawings are embarrassing…! Still, setting aside whether I can win a prize, trying to draw one piece as a Kichijōji memory does sound fun!",
              },
              {
                speaker: "Mika",
                jp: "そうそう！スケッチ以外に写真部門もあるみたいだから、私も井の頭公園の紅葉を撮って出してみようかな。",
                markup:
                  "そうそう！スケッチ{以外|いがい}に{写真部門|しゃしんぶもん}もあるみたいだから、{私|わたし}も{井の頭公園|いのかしらこうえん}の{紅葉|こうよう}を{撮|と}って{出|だ}してみようかな。",
                en: "Exactly! It looks like there's a photography category besides sketching too, so maybe I'll take a photo of Inokashira Park's autumn leaves and enter!",
              },
              {
                speaker: "Kenji-san",
                jp: "よし、二人の作品が飾られたら、お店の定休日以外は毎日見に行って応援するよ！",
                markup:
                  "よし、{二人|ふたり}の{作品|さくひん}が{飾|かざ}られたら、お{店|みせ}の{定休日以外|ていきゅうびいがい}は{毎日|まいにち}{見|み}に{行|い}って{応援|おうえん}するよ！",
                en: "Alright, once your two pieces are displayed, every day except the shop's closing day I'll go see them and cheer you on!",
              },
            ],
            punchline:
              "Two weeks later, Leo's watercolor of Mochi sleeping beside a siphon bulb won 'Neighborhood Crowd Favorite.'",
          },
          {
            type: "pitfall",
            title: "Don't Mix Up に関わらず ('Regardless Of') With にも関わらず ('Despite')!",
            wrong: {
              jp: "一生懸命勉強したに関わらず、試験に落ちてしまった。",
              markup:
                "{一生懸命|いっしょうけんめい}{勉強|べんきょう}したに{関|かか}わらず、{試験|しけん}に{落|お}ちてしまった。",
              literal: "Contrasting an actual fact ('despite studying hard') requires も → にも関わらず!",
            },
            right: {
              jp: "一生懸命勉強したにも関わらず、試験に落ちてしまった。",
              markup:
                "{一生懸命|いっしょうけんめい}{勉強|べんきょう}したにも{関|かか}わらず、{試験|しけん}に{落|お}ちてしまった。",
              en: "Despite studying with all my might, I ended up failing the exam.",
            },
            explanation: "Regardless of [variable/choice] → に関わらず. Despite [contrasting fact] → にも関わらず!",
          },
          {
            type: "pitfall",
            title: "Never Attach 〜を問わず to a Verb Clause!",
            wrong: {
              jp: "雨が降るかどうかを問わず、試合は行います。",
              markup: "{雨|あめ}が{降|ふ}るかどうかを{問|と}わず、{試合|しあい}は{行|おこな}います。",
              literal: "を問わず ONLY attaches to NOUNS (天候を問わず)—for 〜かどうか clauses, use に関わらず!",
            },
            right: {
              jp: "天候を問わず、試合は行います。／ 雨が降るかどうかに関わらず、試合は行います。",
              markup:
                "{天候|てんこう}を{問|と}わず、{試合|しあい}は{行|おこな}います。／ {雨|あめ}が{降|ふ}るかどうかに{関|かか}わらず、{試合|しあい}は{行|おこな}います。",
              en: "Regardless of the weather, the match will be held. / Regardless of whether it rains or not, the match will be held.",
            },
            explanation:
              "Use N + を問わず for clean category nouns (年齢, 性別, 天候, 経験), and 〜かどうかに関わらず for verb clauses!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に関わらず",
        reading: "〜にかかわらず",
        meaning: "regardless of ~ / irrespective of ~",
        note: "N / 〜かどうか + に関わらず",
      },
      {
        word: "〜を問わず",
        reading: "〜をとわず",
        meaning: "regardless of [broad noun category]",
        note: "N only! 年齢を問わず, 昼夜を問わず",
      },
      {
        word: "〜にも関わらず",
        reading: "〜にもかかわらず",
        meaning: "despite ~ / in spite of ~ (formal)",
        note: "Watch the も! Formal twin of 〜のに",
      },
      { word: "〜を除いて", reading: "〜をのぞいて", meaning: "excluding ~ / except for ~", note: "月曜日を除いて" },
      {
        word: "〜以外",
        reading: "〜いがい",
        meaning: "except for ~ (以外は) / besides ~ (以外に)",
        note: "コーヒー以外に紅茶も",
      },
      {
        word: "〜はともかく",
        reading: "〜はともかく",
        meaning: "setting aside ~ for now / never mind ~",
        note: "値段はともかく, 勝ち負けはともかく",
      },
      { word: "掲示板", reading: "けいじばん", meaning: "bulletin board / notice board", note: "店の掲示板" },
      {
        word: "応募する",
        reading: "おうぼする",
        meaning: "to apply / submit an entry (contest, job)",
        note: "コンテストに応募する",
      },
      {
        word: "詰めかける",
        reading: "つめかける",
        meaning: "to throng / pack into (a venue)",
        note: "大勢の観客が詰めかけた",
      },
    ],
    miniChecks: [
      {
        id: "n2-l135-q1",
        prompt: "Choose the formal 'despite' connector: 「強い風（　　）、フェリーは予定どおり出航した。」",
        choices: ["にも関わらず", "に関わらず", "を問わず", "を除いて"],
        answerIndex: 0,
        explanation: "Contrasting an actual fact ('despite the strong wind') requires にも関わらず (with も!).",
      },
      {
        id: "n2-l135-q2",
        prompt: "Fill the blank: 「この温泉旅館は、季節（　　）一年中多くの旅行者で賑わっている。」",
        choices: ["を問わず", "にも関わらず", "を除いて", "はともかく"],
        answerIndex: 0,
        explanation: "Category noun 季節 ('regardless of season') pairs cleanly with 〜を問わず.",
      },
      {
        id: "n2-l135-q3",
        prompt: "Complete the exception rule: 「お盆と年末年始（　　）、当クリニックは毎日診療しています。」",
        choices: ["を除いて", "を問わず", "にも関わらず", "はともかく"],
        answerIndex: 0,
        explanation:
          "Removing specific holidays from a daily schedule uses 〜を除いて ('excluding Obon and New Year's').",
      },
      {
        id: "n2-l135-q4",
        prompt: "Which phrase sets a secondary point aside to focus on what matters first?",
        choices: [
          "細かい費用はともかく、まずは安全性を最優先に考えよう。",
          "細かい費用を除いて、まずは安全性を最優先に考えよう。",
          "細かい費用にも関わらず、まずは安全性を最優先に考えよう。",
          "細かい費用を問わず、まずは安全性を最優先に考えよう。",
        ],
        answerIndex: 0,
        explanation: "〜はともかく pushes secondary matter A aside for now to prioritize B!",
      },
    ],
    takeaway:
      "Read every Japanese notice, contest rule, and essay like a pro: state sweeping rules with 〜に関わらず and Nを問わず, contrast formally with 〜にも関わらず, carve out exceptions with 〜を除いて and 〜以外, and prioritize cleanly with 〜はともかく.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare に関わらず vs. にも関わらず",
        reason: "Reinforce how one particle も flips 'regardless of' into 'despite.'",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 flyer & public-notice vocabulary",
        reason: "Reinforce 掲示板, 応募する, 祝日, and 詰めかける.",
      },
    ],
  },

  "kagiru-family-n2": {
    slug: "kagiru-family-n2",
    hook: {
      setting: "Monday evening · Caught in a sudden downpour on the ONE day Leo left his folding umbrella at home",
      text: "Murphy's Law has an official Japanese grammar pattern! Stepping out of the office into pouring rain, Leo groans: 'Why does it ALWAYS pour **of all days, on the exact day** I forgot my umbrella (**`傘を忘れた日に限って`**)?!' Ducking into a steaming ramen shop with Mika, he takes one hot slurp and sighs happily: 'In winter, **nothing beats** hot miso ramen (**`寒い日はラーメンに限る`**)—and from now on, **nothing is better than** keeping a spare umbrella at my desk (**`予備を置いておくに越したことはない`**)! Wait—it's **not limited to** umbrellas (**`傘に限らず`**), I need spare socks too!' Master the entire **`限る`** family plus **`に越したことはない`**!",
    },
    sections: [
      {
        id: "nikagiru-and-nikoshitakotowanai",
        heading: "1. 'Nothing Beats…!' (〜に限る) & 'Nothing Better Than…' (〜に越したことはない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two wonderful N2 ways to declare the **#1 best choice or smartest habit**:",
              "• **`N / V(dictionary / ない) + に限る`** (`にかぎる` — 'nothing beats ~ / ~ is hands down the best!'): expresses the speaker's **enthusiastic personal recommendation**! **`暑い夏の夜は冷たいビールに限る！`** ('On a hot summer night, nothing beats an ice-cold beer!'), **`疲れたときは早く寝るに限る`** ('When you're tired, nothing beats going to bed early!'), **`危ない場所には近づかないに限る`** ('When it comes to dangerous places, staying away is best').\n• **`V(dictionary) / Adj / N + に越したことはない`** (`にこしたことはない` — 'nothing is better than ~ / it never hurts to be ~'): calmer, wiser, and more practical than `に限る`—literally 'nothing surpasses X'! **`旅行の荷物は軽いに越したことはない`** ('When it comes to travel luggage, lighter is always better'), **`用心するに越したことはない`** ('You can never be too careful / nothing beats being cautious'), **`早めに出発するに越したことはない`** ('It's always best to leave early').",
            ],
          },
          {
            type: "examples",
            title: "Enthusiastic #1 Picks (〜に限る) & Wise Practicality (〜に越したことはない)",
            items: [
              {
                jp: "風邪をひいたときは、温かいおかゆを食べてゆっくり休むに限る。",
                markup:
                  "{風邪|かぜ}をひいたときは、{温|あたた}かいおかゆを{食|た}べてゆっくり{休|やす}むに{限|かぎ}る。",
                en: "When you catch a cold, nothing beats eating warm rice porridge and resting well.",
                literal: "Cold caught time, warm porridge eating slowly rest-to limits.",
              },
              {
                jp: "大事なデータは、万が一に備えてバックアップを取っておくに越したことはない。",
                markup:
                  "{大事|だいじ}なデータは、{万が一|まんがいち}に{備|そな}えてバックアップを{取|と}っておくに{越|こ}したことはない。",
                en: "For important data, nothing is better than keeping a backup just in case.",
                literal: "Important data, one-in-ten-thousand-for preparing backup take-in-advance surpasses-not.",
              },
            ],
          },
        ],
      },
      {
        id: "nikagitte-murphys-law",
        heading: "2. Murphy's Law & Uniquely Trusted: N + に限って",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Change `限る` to **`て`-form `〜に限って`** (`にかぎって`) and unlock **TWO wildly expressive N2 meanings** depending on whether the noun is a **time/day** or a **trusted person**:",
              "1. **Murphy's Law ('Of all days/times, specifically when… [something annoying happens!]')**: **`急いでいるときに限って、赤信号にばかり引っかかる`** ('Of all times, specifically when I'm in a hurry, I hit nothing but red lights!'), **`白いシャツを着た日に限って、カレーうどんを食べてしまう`** ('Of all days, on the exact day I wear a white shirt, I end up eating curry udon!').\n2. **Fierce Trust ('[This specific person] of all people would NEVER…!')**: **`真面目な彼に限って、そんな嘘をつくはずがない`** ('Serious him of all people would NEVER tell a lie like that!'), **`うちの子に限ってそんなことはしない`** ('My child of all kids would never do such a thing!').",
              "Both uses share one core image: **singling out ONE exact target (`限って`)**—either the worst possible timing or the one person you trust 100%!",
            ],
          },
          {
            type: "examples",
            title: "Murphy's Law & 100% Trust With 〜に限って",
            items: [
              {
                jp: "楽しみにしていた休日に限って、朝からずっと雨が降っている。",
                markup:
                  "{楽|たの}しみにしていた{休日|きゅうじつ}に{限|かぎ}って、{朝|あさ}からずっと{雨|あめ}が{降|ふ}っている。",
                en: "Of all days, on the exact day off I had been looking forward to, it's been raining nonstop since morning.",
                literal: "Looked-forward-to holiday-only-on, morning-from continuously rain falling-is.",
              },
              {
                jp: "時間に正確なミカさんに限って、連絡なしで遅刻するわけがない。",
                markup:
                  "{時間|じかん}に{正確|せいかく}なミカさんに{限|かぎ}って、{連絡|れんらく}なしで{遅刻|ちこく}するわけがない。",
                en: "Punctual Mika of all people would never be late without messaging.",
                literal: "Time-about accurate Mika-specifically, contact-without late-be no-way.",
              },
            ],
          },
        ],
      },
      {
        id: "nikagirazu-not-limited-to",
        heading: "3. 'Not Limited To / Not Only': N + に限らず",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, flip `限る` into classical negative **`〜に限らず`** (`にかぎらず` — 'not limited to ~ / not only ~, but also…')! It is the **sleek, broad-scope formal cousin of `〜だけでなく`**, attaching cleanly to **nouns** (`N + に限らず`):",
              "**`アニメは日本に限らず、世界中で愛されている`** ('Anime is loved not only in Japan, but all around the world'), **`このカフェは若者に限らず、お年寄りにも人気がある`** ('Not limited to young people, this café is popular with seniors too'), **`仕事に限らず、何事も基本が大切だ`** ('Not limited to work, in everything the basics matter').",
            ],
          },
          {
            type: "examples",
            title: "Broadening Scope With 〜に限らず",
            items: [
              {
                jp: "語学の勉強に限らず、毎日少しずつ続けることが上達の近道だ。",
                markup:
                  "{語学|ごがく}の{勉強|べんきょう}に{限|かぎ}らず、{毎日|まいにち}{少|すこ}しずつ{続|つづ}けることが{上達|じょうたつ}の{近道|ちかみち}だ。",
                en: "Not limited to language study, continuing little by little every day is the shortcut to improvement.",
                literal:
                  "Language-of study-to limited-not, every-day little-by-little continuing improvement's shortcut-is.",
              },
              {
                jp: "この公園は春に限らず、四季を通して美しい風景が楽しめる。",
                markup:
                  "この{公園|こうえん}は{春|はる}に{限|かぎ}らず、{四季|しき}を{通|とお}して{美|うつく}しい{風景|ふうけい}が{楽|たの}しめる。",
                en: "Not limited to spring, you can enjoy beautiful scenery at this park throughout all four seasons.",
                literal: "This park spring-to limited-not, four-seasons through beautiful scenery can-enjoy.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Complete 限る Family + に越したことはない",
            body: "〜に限る = enthusiastic 'nothing beats X!'. 〜に越したことはない = practical 'nothing is better than / never hurts to X'. 〜に限って = Murphy's Law ('of all days!') OR fierce trust ('X of all people would never!'). 〜に限らず = formal 'not limited to X'!",
          },
        ],
      },
      {
        id: "forgotten-umbrella-ramen-scene",
        heading: "4. Story Time: Murphy's Law & Hot Miso Ramen",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Duck out of a sudden Monday evening cloudburst into a steaming Kichijōji ramen shop with Leo and Mika—watching **`に限って`**, **`に限る`**, **`に越したことはない`**, and **`に限らず`** turn soggy misfortune into cozy N2 mastery!",
              "Listen closely to how effortlessly all four patterns bounce off each other across both scenes: Leo blames Murphy's Law with **`傘を忘れた日に限って`**; Mika defends Leo's reliability with **`レオ君に限って`**; Leo declares **`寒い雨の日は熱々の味噌ラーメンに限る！`**; and Mika wraps up with practical **`予備を置いておくに越したことはない`** and broad **`傘に限らず、タオルも置いておこう！`**.",
              "Notice how ONE verb—**`限る`** (`かぎる`, 'to limit')—gave you three totally distinct N2 superpowers just by shifting its ending: plain **`に限る`** ('nothing beats!'), **`て`-form `に限って`** ('of all days / X of all people'), and classical negative **`に限らず`** ('not limited to')! Add **`に越したことはない`** right beside `に限る`, and you've officially crossed the **halfway point of JLPT N2**!",
              "Before you duck out of the downpour into that steaming ramen shop with Leo and Mika, lock in one subtle contrast between **`〜に限る`** and **`〜に越したことはない`**: both praise X as the best choice, yet **`〜に限る`** is **subjective, warm, and enthusiastic**—perfect for food, comfort, and personal favorites (`夏はかき氷に限る！`, `疲れたら温泉に限る！`). By contrast, **`〜に越したことはない`** is **calm, practical, and sensible**—perfect for safety, preparation, money, and prudent habits (`健康に気をつけるに越したことはない`, `予備を用意しておくに越したことはない`).",
              "And remember **`〜に限って`**'s awesome double life: pair it with a **time or situation** (`急いでいるときに限って`) for hilarious Murphy's Law bad luck, or pair it with a **trusted person** (`真面目な彼に限ってそんなことはしない`) for 100% loyal confidence! Now grab a pair of chopsticks and warm up with Leo and Mika below.",
              "Listen closely across both scenes to how seamlessly **`限る`** transforms from Leo's exasperated rain complaint (`傘を忘れた日に限って`) and Mika's loyal compliment (`しっかりしてるレオ君に限って`) straight into cozy dinner bliss (`熱々の味噌ラーメンに限る`), practical preparedness (`予備を置いておくに越したことはない`), and broad scope (`傘に限らず、タオルも`)—four distinct N2 powers from one unforgettable rainy evening! Remember that **`〜に越したことはない`** also works smoothly with adjectives (`費用は安いに越したことはない` — 'when it comes to cost, cheaper is always better') and nouns (`健康に越したことはない` — 'nothing beats good health'), making it one of the most versatile, wise phrases in all of JLPT N2 across both daily conversation and formal writing—and a wonderful milestone as you cross the halfway mark of Stage 5 with real confidence, steady momentum, and genuine joy every single step of the way!",
            ],
          },
          {
            type: "scene",
            title: "The Umbrella Curse Strikes Again",
            location: "Outside Kichijōji Station · Monday 6:40 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、ひどい雨！なんで折りたたみ傘を家に忘れた日に限って、急に土砂降りになるんだよ〜！",
                markup:
                  "うわあ、ひどい{雨|あめ}！なんで{折|お}りたたみ{傘|かさ}を{家|いえ}に{忘|わす}れた{日|ひ}に{限|かぎ}って、{急|きゅう}に{土砂降|どしゃぶ}りになるんだよ〜！",
                en: "Ugh, what awful rain! Why does it always turn into a sudden downpour on the exact day I forget my folding umbrella at home~!",
              },
              {
                speaker: "Mika",
                jp: "あはは、あるあるだね！ほら、私の傘に入りなよ。でも、普段しっかりしてるレオ君に限って、天気予報を見落とすなんて珍しいね。",
                markup:
                  "あはは、あるあるだね！ほら、{私|わたし}の{傘|かさ}に{入|はい}りなよ。でも、{普段|ふだん}しっかりしてるレオ{君|くん}に{限|かぎ}って、{天気予報|てんきよほう}を{見落|みお}とすなんて{珍|めずら}しいね。",
                en: "Ahaha, so relatable! Here, share my umbrella. Still, normally-prepared Leo of all people missing the weather forecast is rare!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう、助かったよ！体も冷えたし、すぐそこのラーメン屋に入って温まろう！",
                markup:
                  "ありがとう、{助|たす}かったよ！{体|からだ}も{冷|ひ}えたし、すぐそこのラーメン{屋|や}に{入|はい}って{温|あたた}まろう！",
                en: "Thanks, you saved me! I'm chilled too, so let's duck into that ramen shop right there and warm up!",
              },
            ],
            punchline:
              "Two minutes later, the warm steam of miso broth fogged up Leo's glasses—in the best possible way.",
          },
          {
            type: "scene",
            title: "Nothing Beats Hot Miso Ramen",
            location: "Ramen Counter · 6:55 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ふう〜、美味しい！やっぱり寒い雨の夜は、熱々の味噌ラーメンに限るね！",
                markup:
                  "ふう〜、{美味|おい}しい！やっぱり{寒|さむ}い{雨|あめ}の{夜|よる}は、{熱々|あつあつ}の{味噌|みそ}ラーメンに{限|かぎ}るね！",
                en: "Whew, delicious! Really, on a cold rainy night, nothing beats piping-hot miso ramen!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだね！でも明日から会社のロッカーに予備の傘を一本置いておくに越したことはないよ。",
                markup:
                  "ほんとだね！でも{明日|あした}から{会社|かいしゃ}のロッカーに{予備|よび}の{傘|かさ}を{一本|いっぽん}{置|お}いておくに{越|こ}したことはないよ。",
                en: "Seriously! Still, starting tomorrow, nothing is better than keeping one spare umbrella in your office locker.",
              },
              {
                speaker: "Leo",
                jp: "大賛成！傘に限らず、ミニタオルと替えの靴下も備えておくに越したことはないね！",
                markup:
                  "{大賛成|だいさんせい}！{傘|かさ}に{限|かぎ}らず、ミニタオルと{替|か}えの{靴下|くつした}も{備|そな}えておくに{越|こ}したことはないね！",
                en: "Totally agreed! Not limited to umbrellas—keeping a hand towel and spare socks ready is always best too!",
              },
            ],
            punchline: "By Tuesday morning, Leo's office locker was officially typhoon-proof.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜に限って for Happy Coincidences!",
            wrong: {
              jp: "誕生日に限って、宝くじが当たって最高だった！",
              markup: "{誕生日|たんじょうび}に{限|かぎ}って、{宝|たから}くじが{当|あ}たって{最高|さいこう}だった！",
              literal: "Murphy's-Law 〜に限って is ONLY for annoying, ironic, or unfortunate timing!",
            },
            right: {
              jp: "誕生日に限って、急に仕事が忙しくなって残業になった。",
              markup:
                "{誕生日|たんじょうび}に{限|かぎ}って、{急|きゅう}に{仕事|しごと}が{忙|いそが}しくなって{残業|ざんぎょう}になった。",
              en: "Of all days, on my birthday, work suddenly got busy and I ended up doing overtime.",
            },
            explanation:
              "When used with times/days, 〜に限って expresses ironic Murphy's Law bad luck ('of all days!'). Never use it for lucky wins!",
          },
          {
            type: "pitfall",
            title: "Keep Nouns (Not Verb Clauses!) Before 〜に限らず!",
            wrong: {
              jp: "食べるに限らず、料理を作ることも好きだ。",
              markup: "{食|た}べるに{限|かぎ}らず、{料理|りょうり}を{作|つく}ることも{好|す}きだ。",
              literal: "に限らず attaches to NOUNS—nominalize a verb with こと first (食べること に限らず)!",
            },
            right: {
              jp: "食べることに限らず、料理を作ることも好きだ。",
              markup: "{食|た}べることに{限|かぎ}らず、{料理|りょうり}を{作|つく}ることも{好|す}きだ。",
              en: "Not limited to eating, I love cooking too.",
            },
            explanation: "Always place a noun (or Vこと) right before 〜に限らず (日本に限らず, 食べることに限らず)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に限る",
        reading: "〜にかぎる",
        meaning: "nothing beats ~ / ~ is hands down the best!",
        note: "寒い日はラーメンに限る",
      },
      {
        word: "〜に越したことはない",
        reading: "〜にこしたことはない",
        meaning: "nothing is better than ~ / never hurts to ~",
        note: "備えるに越したことはない",
      },
      {
        word: "〜に限って",
        reading: "〜にかぎって",
        meaning: "of all days/times (bad luck) / [Person] of all people (trust)",
        note: "傘を忘れた日に限って / 彼に限って〜はずがない",
      },
      {
        word: "〜に限らず",
        reading: "〜にかぎらず",
        meaning: "not limited to ~ / not only ~",
        note: "N + に限らず; 日本に限らず",
      },
      {
        word: "万が一",
        reading: "まんがいち",
        meaning: "just in case / in the unlikely event",
        note: "万が一に備える",
      },
      {
        word: "備える",
        reading: "そなえる",
        meaning: "to prepare / equip for (emergencies, future)",
        note: "備えておくに越したことはない",
      },
      { word: "近道", reading: "ちかみち", meaning: "shortcut / quickest way", note: "上達の近道" },
      {
        word: "あるある",
        reading: "あるある",
        meaning: "classic relatable moment ('so relatable!')",
        note: "Everyday modern Japanese!",
      },
      { word: "熱々", reading: "あつあつ", meaning: "piping hot (food/drink)", note: "熱々の味噌ラーメン" },
    ],
    miniChecks: [
      {
        id: "n2-l136-q1",
        prompt: "Choose the Murphy's Law marker: 「急いでいる朝（　　）、靴ひもが切れたり電車が遅れたりする。」",
        choices: ["に限って", "に限る", "に限らず", "に越したことはない"],
        answerIndex: 0,
        explanation: "Ironic bad timing ('of all mornings, specifically on a rushed morning!') uses 〜に限って.",
      },
      {
        id: "n2-l136-q2",
        prompt:
          "Fill the blank for an enthusiastic #1 recommendation: 「温泉に入った後は、やっぱり冷たい牛乳（　　）！」",
        choices: ["に限る", "に限って", "に限らず", "を問わず"],
        answerIndex: 0,
        explanation: "Enthusiastic 'nothing beats cold milk after a hot spring!' uses N + に限る.",
      },
      {
        id: "n2-l136-q3",
        prompt: "Complete the wise practical advice: 「約束の時間には、少し早めに着く（　　）。」",
        choices: ["に越したことはない", "に限って", "に限らず", "どころではない"],
        answerIndex: 0,
        explanation:
          "Practical wisdom ('nothing is better than / it never hurts to arrive a bit early') uses 〜に越したことはない.",
      },
      {
        id: "n2-l136-q4",
        prompt: "Fill the blank: 「このスポーツは男性（　　）、女性にも広く親しまれている。」",
        choices: ["に限らず", "に限って", "に限る", "に越したことはない"],
        answerIndex: 0,
        explanation: "Broadening scope ('not limited to men, popular with women too') uses N + に限らず.",
      },
    ],
    takeaway:
      "Master the entire 限る family plus に越したことはない: praise your #1 pick with 〜に限る, give practical wisdom with 〜に越したことはない, groan at Murphy's Law or voice fierce trust with 〜に限って, and broaden scope with 〜に限らず.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare に限る, に限って & に限らず",
        reason: "See how three endings on one verb 限る create three distinct N2 patterns.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 everyday & preparedness vocabulary",
        reason: "Reinforce 万が一, 備える, 近道, and 熱々.",
      },
    ],
  },
};
