// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "expectations-logic-wake-hazu": {
    slug: "expectations-logic-wake-hazu",
    hook: {
      setting: "12:15 p.m. · Stepping into a surprisingly packed Kissaten Kohaku on a Tuesday afternoon",
      text: "Leo blinks at the line of customers stretching out onto the sidewalk on a normally sleepy Tuesday—until Kenji-san laughs and holds up a local magazine feature: 'Aha! **No wonder** it's packed!' (**`混んでいるわけだ！`**). Five minutes later, Leo tries a bite of natto-toast and explains diplomatically, '**It's not that** I dislike natto…' (**`嫌いなわけではない`**), insists '**there's no way** Kenji-san would serve bad coffee!' (**`まずいわけがない`**), and adds, 'I have a big meeting at two, so **I can't possibly** stay late!' (**`遅れるわけにはいかない`**). One single noun—**`わけ (訳)`** ('reason / logic')—unlocks ALL FOUR of JLPT N3's most expressive logical structures!",
    },
    sections: [
      {
        id: "no-wonder-wake-da",
        heading: "1. Logical Conclusion & 'No Wonder!': 〜わけだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Literally, **`わけ (訳)`** means 'reason / logical sense.' When you put a plain clause in front of **`わけだ`** (polite: **`わけです`**; with nouns taking **`のわけだ`** or **`なわけだ`** and な-adjectives taking **`なわけだ`**), it signals a crystal-clear **'Aha! So THAT'S why / No wonder / That naturally means ~!'**",
              "• **'No wonder!' (paired constantly with `どうりで` or `だから`)**: **`あ、雑誌に載ったんだ！どうりで混んでいるわけだ！`** ('Oh, it was featured in a magazine! No wonder it's crowded!'), **`彼は十年も日本に住んでいたのか。日本語が上手なわけだ！`** ('He lived in Japan for ten years?! No wonder his Japanese is so good!').\n• **Logical math / conclusion ('So that means...')**: **`毎日千円貯金すれば、一年で三十六万円貯まるわけだ`** ('If you save 1,000 yen a day, that means you save 360,000 yen in a year!').",
              "Compare **`〜わけだ`** with N4's **`〜はずだ`**: **`はずだ`** predicts something you haven't confirmed yet ('It *should* arrive soon'), whereas **`わけだ`** explains a **fact already sitting right in front of your eyes** ('Aha! *No wonder* it's cold—the window is open!').",
            ],
          },
          {
            type: "examples",
            title: "Drawing Crisp Conclusions With 〜わけだ",
            items: [
              {
                jp: "窓が開いていたのか。どうりで部屋が寒いわけだ！",
                markup: "{窓|まど}が{開|あ}いていたのか。どうりで{部屋|へや}が{寒|さむ}いわけだ！",
                en: "The window was open! No wonder the room is cold!",
                literal: "Window was-open-huh. No-wonder room cold-reason-is!",
                note: "どうりで ('no wonder') + わけだ is a classic native combo!",
              },
              {
                jp: "五パーセント引きだから、千円が九百五十円になるわけですね。",
                markup:
                  "{五|ご}パーセント{引|び}きだから、{千円|せんえん}が{九百五十円|きゅうひゃくごじゅうえん}になるわけですね。",
                en: "It's 5% off, so that means 1,000 yen becomes 950 yen, right?",
                literal: "5%-off-because, 1000-yen 950-yen becomes-logic-is-right.",
              },
              {
                jp: "彼女はイタリアで料理を学んだそうだ。パスタがおいしいわけだ！",
                markup: "{彼女|かのじょ}はイタリアで{料理|りょうり}を{学|まな}んだそうだ。パスタがおいしいわけだ！",
                en: "I heard she studied cooking in Italy. No wonder her pasta is delicious!",
                literal: "She Italy-in cooking learned-heard. Pasta delicious-reason-is!",
              },
            ],
          },
        ],
      },
      {
        id: "partial-negation-wake-dewa-nai",
        heading: "2. Diplomatic Partial Negation: 〜わけではない ('It's Not That...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese, bluntly saying 'No, I don't like it' or 'No, I'm not rich' can feel sharp. **`〜わけではない`** (polite: **`〜わけではありません`**; casual: **`〜わけじゃない`**) is the ultimate polite softener: **'It's NOT that ~ / It doesn't necessarily mean that ~!'**",
              "• **`納豆が嫌いなわけではないんですが、においが少し苦手で……`** ('It's not that I hate natto, it's just that I'm a little weak with the smell…')\n• **`日本人がみんな毎日すしを食べるわけではない`** ('It's not the case that all Japanese people eat sushi every day.')\n• **`忙しいからといって、ぜんぜん休めないわけではないよ`** ('Just because I'm busy doesn't mean I can't rest at all!').",
              "Notice how diplomatically **`〜わけではない`** clarifies a misunderstanding! Whenever someone jumps to an extreme conclusion about you, gently defuse it with **`そういうわけではないんですが……`** ('It's not quite like that, actually…')!",
            ],
          },
        ],
      },
      {
        id: "impossibility-and-social-constraint-wake",
        heading: "3. Impossibility (わけがない) & Social Constraints (わけにはいかない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet the final two superstars of the **`わけ`** family—and watch why JLPT N3 loves testing them side by side:",
              "3. **`〜わけがない`** (polite: **`わけがありません`**) = **'There is NO WAY that ~ / It's logically impossible!'** (close cousin of N4's `はずがない`, with extra emphatic punch!):\n   • **`一日で漢字を千個も覚えられるわけがない！`** ('There's no way you can memorize 1,000 kanji in one day!')\n   • **`優しい健司さんが怒るわけがないよ`** ('There's no way kind Kenji-san would get angry!').\n4. **`V(dictionary) + わけにはいかない`** (polite: **`わけにはいきません`**) = **'I CANNOT do V (because of social duty, promises, morality, or pride!)'**:\n   • **`明日は大事な会議があるから、休むわけにはいかない`** ('There's an important meeting tomorrow, so I can't possibly take off!')\n   • **`友達との約束を破るわけにはいきません`** ('I simply cannot break a promise to a friend!')\n   • **Double-negative bonus (`Vない + わけにはいかない` = 'I HAVE to / cannot NOT do V!')**: **`部長に招待されたから、行かないわけにはいかない`** ('Since Buchō invited me, I can't NOT go!').",
              "Look at that sharp distinction: **`わけがない`** = *impossible by logic/reality* ('no way a pig can fly!'), while **`わけにはいかない`** = *physically possible, yet socially/morally out of the question* ('I physically *could* skip the meeting, yet my sense of responsibility won't allow it!')!",
            ],
          },
          {
            type: "pitfall",
            title:
              "Don't Swap わけがない ('Logically Impossible') With わけにはいかない ('Socially Can't Bring Myself To')!",
            wrong: {
              jp: "明日は大事な試験だから、寝坊するわけがない。（meaning 'I can't afford to oversleep!'）",
              markup:
                "{明日|あした}は{大事|だいじ}な{試験|しけん}だから、{寝坊|ねぼう}するわけがない。（meaning 'I can't afford to oversleep!'）",
              literal: "Sounds like 'It is physically impossible for me to oversleep!'",
            },
            right: {
              jp: "明日は大事な試験だから、寝坊するわけにはいかない！",
              markup: "{明日|あした}は{大事|だいじ}な{試験|しけん}だから、{寝坊|ねぼう}するわけにはいかない！",
              en: "Tomorrow is an important exam, so I can't afford to oversleep!",
            },
            explanation:
              "Use わけがない for objective impossibility ('no way that's true!'), and わけにはいかない when duty, promises, or consequences forbid you from doing something.",
          },
          {
            type: "examples",
            title: "All Four わけ Patterns Side by Side",
            items: [
              {
                jp: "高い店がいつもおいしいというわけではありません。",
                markup: "{高|たか}い{店|みせ}がいつもおいしいというわけではありません。",
                en: "It doesn't mean that expensive restaurants are always delicious.",
                literal: "Expensive shop always delicious-reason-isn't.",
              },
              {
                jp: "あんなに練習したんだから、負けるわけがない！",
                markup: "あんなに{練習|れんしゅう}したんだから、{負|ま}けるわけがない！",
                en: "After practicing that hard, there's no way we'll lose!",
                literal: "That-much practiced-because, lose-reason-doesn't-exist!",
              },
              {
                jp: "せっかく招待してもらったから、断るわけにはいかないよ。",
                markup: "せっかく{招待|しょうたい}してもらったから、{断|ことわ}るわけにはいかないよ。",
                en: "Since they went to the trouble of inviting me, I can't possibly refuse!",
                literal: "Specially invited-received-because, refuse-reason-won't-go.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Complete Four-Piece わけ Family",
            body: "• **`〜わけだ`**: 'No wonder! / So that means...' (logical conclusion)\n• **`〜わけではない`**: 'It's not that... / doesn't necessarily mean...' (diplomatic partial negation)\n• **`〜わけがない`**: 'There's NO WAY...' (logical impossibility)\n• **`〜わけにはいかない`**: 'I cannot possibly...' (social duty/consequences; `〜ないわけにはいかない` = can't NOT do!)",
          },
        ],
      },
      {
        id: "packed-tuesday-at-kohaku",
        heading: "The Tuesday Magazine Rush at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Squeeze into the last two counter seats at a surprisingly packed Kissaten Kohaku with Leo and Mika—hearing all four `わけ` siblings (`わけだ`, `わけではない`, `わけがない`, and `わけにはいかない`) shine in one lively lunchtime rush.",
              "Before you grab a counter seat, lock in one tiny bonus nuance that makes the **`わけ`** family even more natural in real Tokyo speech: notice how **`〜わけにはいかない`** also works in the **double negative (`Vない + わけにはいかない`)** when social duty forces you to say *yes*—like **`お世話になった先輩の結婚式だから、行かないわけにはいかない`** ('It's the wedding of the senior coworker who took care of me, so I can't NOT go!'). Meanwhile, **`〜わけではない`** is Japan's single most tactful way to soften a refusal or clarify a misconception without ever hurting someone's feelings. Master all four `わけ` patterns, and your N3 reasoning immediately sounds crisp, empathetic, and unmistakably adult!",
              "One more JLPT N3 exam favorite before the café door jingles open: watch the **attachment rules** right before `わけ`, because `わけ` is grammatically a **noun** (`訳`). That means verbs and い-adjectives attach directly in plain form (`忙しいわけだ`, `嫌いなわけではない`), な-adjectives take **`な`** (`簡単なわけがない`), and nouns take **`の`** or **`という`** (`プロというわけではない` — 'It's not that I'm a pro'). Keep that simple noun-modifier rule steady and you'll never trip over a single `わけ` sentence!",
            ],
          },
          {
            type: "scene",
            title: "Why Is Kohaku Packed on a Tuesday?!",
            location: "Kissaten Kohaku · Busy Tuesday Lunch",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ、平日の昼なのにすごい行列だね！何があったんだろう。",
                markup:
                  "うわっ、{平日|へいじつ}の{昼|ひる}なのにすごい{行列|ぎょうれつ}だね！{何|なに}があったんだろう。",
                en: "Whoa, even though it's a weekday lunchtime, there's a huge line! I wonder what happened.",
              },
              {
                speaker: "Mika",
                jp: "あ、ほら、入り口に雑誌が飾ってあるよ！『東京の名店喫茶』に載ったんだ！どうりで混んでいるわけだ！",
                markup:
                  "あ、ほら、{入|い}り{口|ぐち}に{雑誌|ざっし}が{飾|かざ}ってあるよ！『{東京|とうきょう}の{名店|めいてん}{喫茶|きっさ}』に{載|の}ったんだ！どうりで{混|こ}んでいるわけだ！",
                en: "Oh, look, a magazine is displayed by the entrance! It was featured in 'Tokyo's Iconic Kissaten'! No wonder it's packed!",
              },
              {
                speaker: "Leo",
                jp: "すごいなあ！でも、健司さん一人で全部作っているから、忙しすぎて大変そうだね……",
                markup:
                  "すごいなあ！でも、{健司|けんじ}さん{一人|ひとり}で{全部|ぜんぶ}{作|つく}っているから、{忙|いそが}しすぎて{大変|たいへん}そうだね……",
                en: "Awesome! Though Kenji-san makes everything by himself, so it looks super hectic…",
              },
              {
                speaker: "Mika",
                jp: "大丈夫だよ、普段からずっと混んでいるわけではないし、健司さんが焦って味を落とすわけがないよ！",
                markup:
                  "{大丈夫|だいじょうぶ}だよ、{普段|ふだん}からずっと{混|こ}んでいるわけではないし、{健司|けんじ}さんが{焦|あせ}って{味|あじ}を{落|お}とすわけがないよ！",
                en: "He's fine—it's not like it's packed nonstop every day, and there's no way Kenji-san would rush and drop his coffee quality!",
              },
            ],
            punchline:
              "Sure enough, Kenji-san poured four siphons at once with zen-like serenity—never spilling a single drop.",
          },
          {
            type: "scene",
            title: "Heading Back to Work on Time",
            location: "Kissaten Kohaku · 1:25 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "お待たせしたね、二人とも！ゆっくりしていきなさい。",
                markup: "お{待|ま}たせしたね、{二人|ふたり}とも！ゆっくりしていきなさい。",
                en: "Sorry to keep you waiting, you two! Take your time and relax.",
              },
              {
                speaker: "Leo",
                jp: "健司さん、雑誌掲載おめでとうございます！もっとゆっくりしたいんですが、二時から大事な会議があるので、遅れるわけにはいかないんです。",
                markup:
                  "{健司|けんじ}さん、{雑誌掲載|ざっしけいさい}おめでとうございます！もっとゆっくりしたいんですが、{二時|にじ}から{大事|だいじ}な{会議|かいぎ}があるので、{遅|おく}れるわけにはいかないんです。",
                en: "Congrats on the magazine feature, Kenji-san! I'd love to stay longer, though I have an important meeting at 2:00 so I can't possibly be late.",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、立派な社会人だね！また今週末にでも落ち着いて飲みに来なさい。",
                markup:
                  "はは、{立派|りっぱ}な{社会人|しゃかいじん}だね！また{今週末|こんしゅうまつ}にでも{落|お}ち{着|つ}いて{飲|の}みに{来|き}なさい。",
                en: "Haha, what a model working adult! Come back for a relaxed cup this weekend!",
              },
            ],
            punchline:
              "Four わけ patterns mastered in one lunch break—and Leo still walked into his 2:00 p.m. meeting with seven minutes to spare.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜わけだ",
        reading: "〜わけだ",
        meaning: "no wonder ~, so that means ~ (logical conclusion)",
        note: "Pairs naturally with どうりで",
      },
      {
        word: "〜わけではない",
        reading: "〜わけではない",
        meaning: "it's not that ~, doesn't necessarily mean ~",
        note: "Polite partial negation / clarification",
      },
      {
        word: "〜わけがない",
        reading: "〜わけがない",
        meaning: "there is no way ~, impossible that ~",
        note: "Strong logical denial",
      },
      {
        word: "〜わけにはいかない",
        reading: "〜わけにはいかない",
        meaning: "cannot possibly ~ (due to duty/morals/consequences)",
        note: "〜ないわけにはいかない = cannot NOT do (have to!)",
      },
      { word: "どうりで", reading: "どうりで", meaning: "no wonder, that explains why", note: "どうりで寒いわけだ！" },
      {
        word: "載る",
        reading: "のる",
        meaning: "to be featured / published (in a magazine/article)",
        note: "雑誌に載る = appear in a magazine",
      },
      { word: "名店", reading: "めいてん", meaning: "famous / iconic shop or restaurant", note: "東京の名店喫茶" },
      {
        word: "苦手 (な)",
        reading: "にがて",
        meaning: "weak at, not fond of (polite way to say dislike)",
        note: "嫌い sounds harsh; 苦手 is super polite!",
      },
      { word: "貯金する", reading: "ちょきんする", meaning: "to save money", note: "毎日千円貯金する" },
      {
        word: "社会人",
        reading: "しゃかいじん",
        meaning: "working adult, member of society",
        note: "立派な社会人 = a model working adult",
      },
    ],
    miniChecks: [
      {
        id: "l83-check-wakeda",
        prompt:
          "You learn your coworker grew up in Hokkaido, explaining why they don't mind the cold! Which ending means 'No wonder!'?",
        choices: [
          "どうりで寒さに強いわけがない！",
          "どうりで寒さに強いわけだ！",
          "どうりで寒さに強いわけではない！",
          "どうりで寒さに強いわけにはいかない！",
        ],
        answerIndex: 1,
        explanation: "どうりで〜わけだ expresses an 'Aha, no wonder!' logical realization.",
      },
      {
        id: "l83-check-wakedewanai",
        prompt: "How do you diplomatically clarify 'It's not that I dislike coffee—I just can't drink it at night'?",
        choices: [
          "コーヒーが嫌いなわけではないんですが、夜は飲めなくて……",
          "コーヒーが嫌いなわけがないんですが、夜は飲めなくて……",
          "コーヒーが嫌いなわけにはいかないんですが、夜は飲めなくて……",
          "コーヒーが嫌いなわけなんですが、夜は飲めなくて……",
        ],
        answerIndex: 0,
        explanation:
          "Diplomatic partial negation ('It's not that ~') uses 〜わけではない (な-adjective 嫌い takes な).",
      },
      {
        id: "l83-check-wakeniwaikanai",
        prompt: "Your best friend asked you to keep a secret. How do you say 'I can't possibly tell anyone else!'?",
        choices: [
          "他の人に話すわけがない。",
          "他の人に話すわけではない。",
          "他の人に話すわけにはいかない。",
          "他の人に話すわけだ。",
        ],
        answerIndex: 2,
        explanation:
          "Moral/social obligation preventing you from doing something uses V(dictionary) + わけにはいかない.",
      },
      {
        id: "l83-check-wakeganai",
        prompt: "Which sentence means 'There is no way a brand-new watch would break in one day!'?",
        choices: [
          "新品の時計が一日で壊れるわけがない！",
          "新品の時計が一日で壊れるわけにはいかない！",
          "新品の時計が一日で壊れるわけだ！",
          "新品の時計が一日で壊れるわけではない！",
        ],
        answerIndex: 0,
        explanation: "Strong logical impossibility ('There's no way ~!') uses 〜わけがない.",
      },
    ],
    takeaway:
      "Unlock the entire four-piece わけ family for crisp N3 reasoning: 〜わけだ ('no wonder / so that means'), 〜わけではない ('it's not necessarily that...'), 〜わけがない ('there's no way!'), and 〜わけにはいかない ('I cannot possibly, out of duty or promise'—plus 〜ないわけにはいかない for 'I can't NOT do it!').",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare all four わけ patterns in real sentences",
        reason: "See how one noun (わけ) shifts across conclusion, partial negation, impossibility, and duty.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 logic & workplace vocabulary",
        reason: "Review どうりで, 苦手, 載る, 貯金, and 社会人.",
      },
    ],
  },

  "not-necessarily-and-limits-n3": {
    slug: "not-necessarily-and-limits-n3",
    hook: {
      setting:
        "3:20 p.m. · Standing in front of an umbrella rack at a Kichijōji department store, comparing a 1,000-yen umbrella and a 12,000-yen designer umbrella",
      text: "Leo weighs the two umbrellas like a philosopher: 'Wait—just because an umbrella is expensive **doesn't necessarily mean** it won't break!' (**`高いからといって、壊れにくいとは限らない`**). Mika laughs, 'Well, **it's not that we can't** test them (**`試せないことはない`**), though that flimsy 500-yen one **doesn't look likely** to survive a typhoon (**`持ちそうもない`**) and if it snaps in half there's **no way to fix** it (**`直しようがない`**)!' Welcome to N3 nuance—where Japanese gracefully avoids blunt absolutes with **`とは限らない`**, **`ないことはない`**, **`ようがない`**, and **`そうもない`**.",
    },
    sections: [
      {
        id: "not-always-to-wa-kagiranai",
        heading: "Avoiding Sweeping Generalizations: 〜とは限らない ('Not Necessarily')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Nothing makes a speaker sound more thoughtful and intelligent in Japanese than **`〜とは限らない (とはかぎらない)`** (polite: **`〜とは限りません`** — literally 'it is not limited to ~' = **'Not necessarily / Not always true that ~'**)! It pairs constantly with **`いつも`** (always), **`みんな`** (everyone), and **`必ずしも`** ('not necessarily'):",
              "• **`高いものがいつもいいとは限らない`** ('Expensive things aren't necessarily always good.')\n• **`有名な店だからといって、おいしいとは限りません`** ('Just because a shop is famous doesn't necessarily mean it's delicious.')\n• **`天気がいいからといって、暖かいとは限らないよ`** ('Just because it's sunny doesn't always mean it's warm!').",
              "Watch the attachment rule: attach **`とは限らない`** directly to **plain forms**—and for nouns & な-adjectives, **`だ` is optional** (`本当だとは限らない` / `本当とは限らない` — both are natural!).",
            ],
          },
          {
            type: "examples",
            title: "Thoughtful Nuance With 〜とは限らない",
            items: [
              {
                jp: "高ければ必ず丈夫だとは限りません。",
                markup: "{高|たか}ければ{必|かなら}ず{丈夫|じょうぶ}だとは{限|かぎ}りません。",
                en: "Just because it's expensive doesn't necessarily mean it's sturdy.",
                literal: "Expensive-if surely sturdy-is-limited-not.",
              },
              {
                jp: "日本人がみんなアニメが好きだとは限らないよ。",
                markup: "{日本人|にほんじん}がみんなアニメが{好|す}きだとは{限|かぎ}らないよ。",
                en: "Not all Japanese people necessarily like anime!",
                literal: "Japanese everyone anime like-is-limited-not.",
              },
              {
                jp: "ネットで見た情報がいつも正しいとは限りません。",
                markup: "ネットで{見|み}た{情報|じょうほう}がいつも{正|ただ}しいとは{限|かぎ}りません。",
                en: "Information you saw online isn't always necessarily accurate.",
                literal: "Online saw information always correct-limited-not.",
              },
            ],
          },
        ],
      },
      {
        id: "double-negative-nai-koto-wa-nai",
        heading: "Cautious Double-Negative 'Yes': 〜ないことはない ('It's Not That I Can't...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Japanese speakers LOVE cautious understatement—especially when they don't want to brag or overpromise! **`〜ないことはない`** (polite: **`〜ないことはありません`**) is a classic double negative: **'It's not that I can't / don't ~ (so actually, yes, to some degree!)'**",
              "• **`辛い料理も、食べられないことはないです`** ('It's not that I *can't* eat spicy food — I can manage a bit!')\n• **`駅まで歩けないことはないけど、二十分ぐらいかかるよ`** ('It's not impossible to walk to the station, though it takes about twenty minutes.')\n• **`その映画、おもしろくないこともないよ`** ('It's not that the movie isn't interesting — it has its moments!').",
              "Hear how honest and tactful **`〜ないことはない`** sounds! It gives a qualified, lukewarm 'yes'—usually followed right away by **`が / けど`** explaining the catch (`できなくはないけど、ちょっと時間がかかります` — 'It's not that I can't do it, *but* it'll take a bit of time!').",
            ],
          },
        ],
      },
      {
        id: "no-way-youganai-and-unlikely-soumonai",
        heading: "No Way to Do It (〜ようがない) & Very Unlikely (〜そうもない / そうにない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet two super-sleek N3 patterns built directly on the **`ます`-stem** of any verb:\n1. **`V(ます-stem) + ようがない`** (polite: **`ようがありません`**) = **'There is NO way / NO method to do V!'** (literally 'no `よう` [way/means] exists'):\n   • **`連絡先を知らないから、連絡しようがない`** ('I don't know their contact info, so there's no way to reach them!')\n   • **`こんなに細かく割れたら、直しようがありません`** ('If it shattered into pieces this tiny, there's no way to fix it!')\n   • **`言葉で言いようがないほど美しい`** ('So beautiful there's no way to put it into words!').\n2. **`V(ます-stem) + そうもない`** (or **`そうにない`**) = **'Doesn't look likely at all to happen!'** (the strong negative of visual `Vます + そうだ` from Lesson 65!):\n   • **`この調子だと、雨はすぐにはやみそうもないね`** ('At this rate, the rain doesn't look likely to stop anytime soon.')\n   • **`仕事が多すぎて、今日中に終わりそうにありません`** ('There's too much work—it doesn't look like it'll finish today!').",
            ],
          },
          {
            type: "pitfall",
            title: "Use the ます-Stem Before ようがない and そうもない (Never Dictionary Form!)",
            wrong: {
              jp: "連絡するしようがない。雨がやむそうもない。",
              markup: "{連絡|れんらく}するしようがない。{雨|あめ}がやむそうもない。",
              literal: "Dictionary form cannot attach directly to ようがない or そうもない.",
            },
            right: {
              jp: "連絡しようがない。雨がやみそうもない。",
              markup: "{連絡|れんらく}しようがない。{雨|あめ}がやみそうもない。",
              en: "There's no way to contact them. The rain doesn't look likely to stop.",
            },
            explanation:
              "Both ようがない and そうもない / そうにない snap directly onto the verb's ます-stem (連絡し + ようがない; やみ + そうもない).",
          },
          {
            type: "examples",
            title: "Cautious 'Yes' (ないことはない), Impossible Means (ようがない) & Unlikely (そうもない)",
            items: [
              {
                jp: "歩いて行けないことはないですが、かなり遠いですよ。",
                markup: "{歩|ある}いて{行|い}けないことはないですが、かなり{遠|とお}いですよ。",
                en: "It's not that you can't go on foot, though it's pretty far!",
                literal: "Walking can-go-not-matter-doesn't-exist-but, quite far is.",
              },
              {
                jp: "ヒントが一つもないから、答えようがありません。",
                markup: "ヒントが{一|ひと}つもないから、{答|こた}えようがありません。",
                en: "There isn't a single hint, so there's no way to answer.",
                literal: "Hint one-even doesn't-exist-because, answer-way doesn't-exist.",
              },
              {
                jp: "道がすごく混んでいるから、七時には着きそうもありません。",
                markup: "{道|みち}がすごく{混|こ}んでいるから、{七時|しちじ}には{着|つ}きそうもありません。",
                en: "The road is super jammed, so we don't look likely to arrive by seven.",
                literal: "Road super crowded-because, 7-at arrive-likely-not.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Nuanced Possibility & Limits at N3",
            body: "• **Not always true**: `[Plain] + とは限らない` (`高いからといっていいとは限らない`)\n• **Qualified 'yes'**: `〜ないことはない` (`食べられないことはないけど…`)\n• **No means/method**: `V(ます-stem) + ようがない` (`直しようがない`)\n• **Very unlikely**: `V(ます-stem) + そうもない / そうにない` (`やみそうもない`)",
          },
        ],
      },
      {
        id: "umbrella-shopping-debate-scene",
        heading: "The Great Kichijōji Umbrella Debate",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika at the Kichijōji department store umbrella counter as they test ribs, fabrics, and prices—using `とは限らない`, `ないことはない`, `ようがない`, and `そうもない` like seasoned Tokyo shoppers.",
              "Before you open the 12,000-yen designer umbrella, pause and admire how these four N3 expressions capture the **signature Japanese art of balanced nuance**! In English, people often swing between blunt extremes ('That's definitely true!' vs. 'Impossible!'). In Japanese, thoughtful speakers love qualifying big claims with **`必ずしも〜とは限らない`** ('not necessarily always true') and giving humble, realistic 'yes-with-a-catch' answers using **`〜ないことはない`** (`食べられないことはないけど…` — 'It's not that I can't eat it, though…').",
              "At the exact same time, when something truly *has* no practical solution or zero chance of happening right now, **`V(ます-stem) + ようがない`** (`直しようがない` — 'no way to fix it', `言いようがない` — 'no way to express it') and **`V(ます-stem) + そうもない / そうにない`** (`やみそうもない` — 'doesn't look likely to stop') express that impossibility with razor-sharp elegance—without ever sounding harsh or dramatic. Keep all four in your N3 pocket and you'll immediately sound calmer, wiser, and more persuasive in every Japanese conversation!",
              "Watch one quick contrast that trips up learners on JLPT N3 reading passages: **`〜ようがない`** means there is **literally no method or means available** (`電話番号を知らないから、連絡しようがない` — 'I don't know their number, so there's no way to contact them'), whereas **`〜そうもない / そうにない`** is a **visual or situational forecast** ('judging by these dark clouds, the rain looks unlikely to stop anytime soon'). And remember: **`〜ないことはない`** almost always invites a gentle follow-up **`が / けど`** ('It's not that I *can't*, *but*…')—so when a Japanese friend uses it, listen closely for the polite caveat coming right after!",
              "Finally, keep a sharp eye on the small form difference between **`〜ようがない`** (which only attaches to **ます-stems** of verbs, like `食べようがない` or `直しようがない`) and **`〜とは限らない`** (which attaches to **plain-form clauses**—verbs, adjectives, and nouns with or without `だ`). Once you pair those four structures naturally, you can debate prices, weather, and tough choices in Japanese with genuine elegance!",
            ],
          },
          {
            type: "scene",
            title: "1,000 Yen vs. 12,000 Yen",
            location: "Kichijōji Department Store · 1st Floor Umbrella Section",
            lines: [
              {
                speaker: "Leo",
                jp: "うーん、一万二千円の高級な傘かあ。でも、高いものが必ず丈夫だとは限らないよね？",
                markup:
                  "うーん、{一万二千円|いちまんにせんえん}の{高級|こうきゅう}な{傘|かさ}かあ。でも、{高|たか}いものが{必|かなら}ず{丈夫|じょうぶ}だとは{限|かぎ}らないよね？",
                en: "Hmm, a 12,000-yen luxury umbrella, huh. Still, just because something is expensive doesn't necessarily mean it's sturdy, right?",
              },
              {
                speaker: "Mika",
                jp: "たしかに！それに、レオは電車に傘を忘れることもあるから、高すぎると無くしたとき立ち直りようがないよ！",
                markup:
                  "たしかに！それに、レオは{電車|でんしゃ}に{傘|かさ}を{忘|わす}れることもあるから、{高|たか}すぎると{無|な}くしたとき{立|た}ち{直|なお}りようがないよ！",
                en: "True! Besides, you sometimes leave umbrellas on the train too, Leo, so if it's too pricey there'll be no way to recover emotionally if you lose it!",
              },
              {
                speaker: "Leo",
                jp: "あはは、痛いところを突くね！じゃあ、こっちの三千円の傘はどうかな。骨がしっかりしていて、強い風でも折れそうもないよ。",
                markup:
                  "あはは、{痛|いた}いところを{突|つ}くね！じゃあ、こっちの{三千円|さんぜんえん}の{傘|かさ}はどうかな。{骨|ほね}がしっかりしていて、{強|つよ}い{風|かぜ}でも{折|お}れそうもないよ。",
                en: "Ahaha, you hit right where it hurts! Then how about this 3,000-yen umbrella? The ribs are sturdy—it doesn't look likely to snap even in strong wind!",
              },
              {
                speaker: "Mika",
                jp: "うん、色も素敵だし、少し重くないこともないけど、軽くてすぐ壊れるよりずっといいよ！",
                markup:
                  "うん、{色|いろ}も{素敵|すてき}だし、{少|すこ}し{重|おも}くないこともないけど、{軽|かる}くてすぐ{壊|こわ}れるよりずっといいよ！",
                en: "Yeah, the color is lovely too—it's not that it isn't a little heavy, yet it's way better than being light and breaking right away!",
              },
            ],
            punchline: "The 3,000-yen navy umbrella won unanimously—and survived three Tokyo typhoons in a row.",
          },
          {
            type: "scene",
            title: "Trying Out Spicy Mapo Tofu",
            location: "Neighborhood Chinese Restaurant · Dinner",
            lines: [
              {
                speaker: "Leo",
                jp: "わあ、この麻婆豆腐、真っ赤だね！ミカは辛いの大丈夫？",
                markup:
                  "わあ、この{麻婆豆腐|マーボードウフ}、{真|ま}っ{赤|か}だね！ミカは{辛|から}いの{大丈夫|だいじょうぶ}？",
                en: "Whoa, this mapo tofu is bright red! Are you okay with spicy food, Mika?",
              },
              {
                speaker: "Mika",
                jp: "食べられないことはないけど、一口食べてみないとわからないな。……おっ、見た目は真っ赤だけど、辛いとは限らないね！旨みがすごい！",
                markup:
                  "{食|た}べられないことはないけど、{一口|ひとくち}{食|た}べてみないとわからないな。……おっ、{見|み}た{目|め}は{真|ま}っ{赤|か}だけど、{辛|から}いとは{限|かぎ}らないね！{旨|うま}みがすごい！",
                en: "It's not that I can't eat it, though I won't know until I try a bite… Ooh, it looks bright red, yet that doesn't necessarily mean it's fiery! The umami is amazing!",
              },
              {
                speaker: "Leo",
                jp: "本当だ！これはおいしくて、ご飯が止まりそうもないよ！",
                markup: "{本当|ほんとう}だ！これはおいしくて、ご{飯|はん}が{止|と}まりそうもないよ！",
                en: "You're right! This is so good my chopsticks don't look likely to stop!",
              },
            ],
            punchline: "Neither of them judged a dish—or an umbrella—by appearances alone ever again.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜とは限らない",
        reading: "〜とはかぎらない",
        meaning: "not necessarily ~, not always true that ~",
        note: "Pairs naturally with 必ずしも / いつも / みんな",
      },
      {
        word: "〜ないことはない",
        reading: "〜ないことはない",
        meaning: "it's not that ~ not (qualified 'yes')",
        note: "Polite understatement, often followed by が / けど",
      },
      {
        word: "〜ようがない",
        reading: "〜ようがない",
        meaning: "there is no way / no method to ~",
        note: "V(ます-stem) + ようがない (直しようがない)",
      },
      {
        word: "〜そうもない / そうにない",
        reading: "〜そうもない",
        meaning: "doesn't look likely to ~ at all",
        note: "V(ます-stem) + そうもない (やみそうもない)",
      },
      {
        word: "丈夫 (な)",
        reading: "じょうぶ",
        meaning: "sturdy, durable, strong, healthy",
        note: "丈夫な傘 = sturdy umbrella",
      },
      {
        word: "立ち直る",
        reading: "たちなおる",
        meaning: "to recover emotionally, bounce back",
        note: "立ち直りようがない",
      },
      {
        word: "折れる",
        reading: "おれる",
        meaning: "to snap, break (a stick/umbrella rib)",
        note: "風で折れる = snap in the wind",
      },
      {
        word: "見た目",
        reading: "みため",
        meaning: "outward appearance, looks",
        note: "見た目は真っ赤 = bright red on the outside",
      },
      {
        word: "旨み",
        reading: "うまみ",
        meaning: "umami, rich savory flavor",
        note: "Essential Japanese food appreciation word!",
      },
      { word: "情報", reading: "じょうほう", meaning: "information", note: "ネットの情報 = online information" },
    ],
    miniChecks: [
      {
        id: "l84-check-towakagiranai",
        prompt: "How do you say 'Just because a book is famous doesn't necessarily mean it is interesting'?",
        choices: [
          "有名な本が必ず面白いとは限らない。",
          "有名な本が必ず面白いようがない。",
          "有名な本が必ず面白いそうもない。",
          "有名な本が必ず面白くないことはない。",
        ],
        answerIndex: 0,
        explanation: "Challenging a sweeping generalization ('not necessarily / not always') uses 〜とは限らない.",
      },
      {
        id: "l84-check-youganai",
        prompt:
          "Your phone is dead and you don't know your friend's address—'there's no way to look it up (調べる)!' Which is right?",
        choices: [
          "調べるようがありません。",
          "調べようがありません。",
          "調べてようがありません。",
          "調べたようがありません。",
        ],
        answerIndex: 1,
        explanation: "Attach ようがない directly to the ます-stem (調べ + ようがありません → 調べようがありません).",
      },
      {
        id: "l84-check-soumonai",
        prompt:
          "Looking at the huge stack of work on your desk, how do you say 'It doesn't look likely to finish (終わる) by six'?",
        choices: [
          "六時までには終わるそうもありません。",
          "六時までには終わりそうもありません。",
          "六時までには終わったそうもありません。",
          "六時までには終わってそうもありません。",
        ],
        answerIndex: 1,
        explanation: "Attach そうもない / そうにない directly to the ます-stem (終わり + そうもありません).",
      },
      {
        id: "l84-check-naikotowanai",
        prompt: "What does 納豆も食べられないことはないですが、あまり好きではありません mean?",
        choices: [
          "I love natto more than anything.",
          "It's not that I can't eat natto (I can manage it), though I don't really like it.",
          "There is no way anyone can eat natto.",
          "I have never eaten natto.",
        ],
        answerIndex: 1,
        explanation: "Double-negative 〜ないことはない gives a cautious, qualified 'yes' ('it's not that I can't...').",
      },
    ],
    takeaway:
      "Speak with genuine N3 sophistication by avoiding blunt absolutes: challenge generalizations with 〜とは限らない ('not necessarily'), give tactful qualified answers with 〜ないことはない ('it's not that I can't...'), express impossible methods with V(ます-stem) + ようがない, and report unlikely outcomes with V(ます-stem) + そうもない / そうにない.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect N3 nuance & double-negative clauses",
        reason: "See how とは限らない and ないことはない soften assertions in real Japanese.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Keep verb ます-stems sharp",
        reason: "Fast ます-stem recall powers both ようがない and そうもない.",
      },
    ],
  },

  "never-rarely-and-masaka": {
    slug: "never-rarely-and-masaka",
    hook: {
      setting:
        "12:50 p.m. · Office lunch table, where a wild rumor just circulated that Kissaten Kohaku might close for renovations",
      text: "Sato-san leans across the lunch table with a wild rumor: 'Hey, I heard Kissaten Kohaku might be closing next month!' Leo drops his chopsticks in pure shock: **'No way!!'** (**`まさか！`**). Then he catches himself and vows, 'I will **never** forget to check with Kenji-san first!' (**`決して忘れません`**). Back at the café, Kenji-san laughs off the rumor—he **rarely** even takes an extra day off (**`めったに休まない`**), couldn't **possibly** close his beloved shop (**`とても閉められない`**), and shrugs casually, '**Not really** tired at all!' (**`別に疲れていない`**). Five powerhouse N3 negative intensifiers—all locked to negative endings—in one hilarious afternoon!",
    },
    sections: [
      {
        id: "kesshite-and-mettani",
        heading: "Ironclad 'Never' (決して〜ない) & 'Rarely / Seldom' (めったに〜ない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "At N5 you met `ぜんぜん〜ない` ('not at all') and `あまり〜ない` ('not very'). At JLPT N3, upgrade to two dramatically more expressive negative-polarity adverbs:\n1. **`決して (けっして) + [Negative]`** = **'NEVER / by no means / under no circumstances!'** (solemn vows, firm principles, strong assurances!):\n   • **`今日の恩は決して忘れません`** ('I will never forget your kindness today!')\n   • **`この秘密は決して誰にも言いません`** ('I will never tell this secret to anyone!')\n   • **`日本語の勉強は決して簡単ではないが、とても楽しい`** ('Studying Japanese is by no means easy, yet it's super fun!').\n2. **`めったに + [Negative]`** = **'RARELY / SELDOM / hardly ever!'** (much rarer than `あまり〜ない`—think once or twice a year!):\n   • **`東京の冬はめったに大雪が降りません`** ('In Tokyo winters, heavy snow rarely falls.')\n   • **`健司さんはめったに風邪をひかない`** ('Kenji-san hardly ever catches a cold!')\n   • **`こんなチャンスはめったにありませんよ`** ('A chance like this rarely comes around!').",
            ],
          },
          {
            type: "examples",
            title: "Firm Vows (決して〜ない) & Rare Events (めったに〜ない)",
            items: [
              {
                jp: "どんなに大変でも、決して諦めません！",
                markup: "どんなに{大変|たいへん}でも、{決|けっ}して{諦|あきら}めません！",
                en: "No matter how tough it gets, I will never give up!",
                literal: "However tough-even, never give-up-not!",
              },
              {
                jp: "私は普段、めったにタクシーに乗りません。",
                markup: "{私|わたし}は{普段|ふだん}、めったにタクシーに{乗|の}りません。",
                en: "Normally, I rarely ever ride taxis.",
                literal: "I normally, seldom taxi-on ride-not.",
              },
              {
                jp: "この店は人気すぎて、めったに予約が取れません。",
                markup: "この{店|みせ}は{人気|にんき}すぎて、めったに{予約|よやく}が{取|と}れません。",
                en: "This shop is so popular you can hardly ever snag a reservation.",
                literal: "This shop popular-too-much, seldom reservation can-get-not.",
              },
            ],
          },
        ],
      },
      {
        id: "totemo-nai-and-betsuni-nai",
        heading: "Cannot Possibly (とても〜ない) & Casual 'Not Really' (別に〜ない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "3. **`とても + [Negative Potential]`** = **'CANNOT POSSIBLY ~ / no way I can ~!'**: Wait—didn't `とても` mean 'very' at N5?! YES—with *positive* adjectives (`とてもおいしい`), `とても` means 'very.' Put **`とても`** in front of a **negative verb (especially a negative potential!)**, and it flips into **'cannot possibly / utterly beyond my ability!'**:\n   • **`こんなに量が多いと、とても一人では食べきれません！`** ('With this much food, I can't possibly finish eating it alone!')\n   • **`あと十分では、とても駅まで間に合わないよ`** ('With only ten minutes left, we can't possibly make it to the station in time!')\n   • **`そんな高い時計は、とても買えません`** ('I couldn't possibly buy such an expensive watch!').",
              "4. **`別に (べつに) + [Negative]`** = **'Not particularly / Not really / Nothing special'** (relaxed, everyday shrug!):\n   • **`「何か欲しいものある？」「ううん、別にないよ」`** ('Do you want anything?' 'Nah, nothing in particular.')\n   • **`別に怒っていないよ、ただ少し眠いだけ`** ('I'm not really mad—just a little sleepy!').\n   *(Tone tip: say `別に` with a warm, light smile! Barking bare `別に。` flatly with crossed arms sounds like a sulky teenager—keeping the full negative phrase `別に大丈夫だよ` / `別に気にしていないよ` keeps it super friendly!)*",
            ],
          },
          {
            type: "pitfall",
            title: "Never Pair 決して or めったに With a Positive Verb!",
            wrong: {
              jp: "この町ではめったに雪が降ります。約束を決して守ります。",
              markup:
                "この{町|まち}ではめったに{雪|ゆき}が{降|ふ}ります。{約束|やくそく}を{決|けっ}して{守|まも}ります。",
              literal: "Negative-polarity adverbs めったに and 決して clashing with positive verbs.",
            },
            right: {
              jp: "この町ではめったに雪が降りません。約束を決して破りません。",
              markup:
                "この{町|まち}ではめったに{雪|ゆき}が{降|ふ}りません。{約束|やくそく}を{決|けっ}して{破|やぶ}りません。",
              en: "In this town it rarely snows. I will never break a promise.",
            },
            explanation:
              "Both めったに ('rarely') and 決して ('never') REQUIRE a negative verb or negative adjective at the end of the sentence.",
          },
        ],
      },
      {
        id: "disbelief-masaka",
        heading: "Shock & Disbelief: まさか ('No Way! / Surely Not!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "5. **`まさか` = 'No way! / Don't tell me…! / Surely not!'**: This is Japan's #1 exclamation of stunned disbelief—and it works in **TWO super-vivid ways**:\n• **Denying an unbelievable possibility (with negative `〜ない / はずがない / わけがない`)**: **`まさか健司さんが店を閉めるはずがないよ！`** ('No way would Kenji-san close his shop!'), **`まさか、そんなうまい話があるわけがない`** ('No way—a deal that good couldn't possibly exist!').\n• **Shocked realization that the unbelievable ACTUALLY happened (with `〜とは / 〜なんて`)**: **`まさか本当に優勝するとは思わなかった！`** ('No way—I never thought we'd actually win the championship!'), **`まさか東京で高校の友達に会うなんて！`** ('No way—running into a high-school friend in Tokyo!').",
              "Even on its own—**`えっ、まさか！`** ('Wait—no way!!')—`まさか` is one of the most expressive single words in the entire Japanese language!",
            ],
          },
          {
            type: "examples",
            title: "Everyday Power With とても〜ない, 別に〜ない & まさか",
            items: [
              {
                jp: "こんな難しい問題、とても五分では解けません！",
                markup: "こんな{難|むずか}しい{問題|もんだい}、とても{五分|ごふん}では{解|と}けません！",
                en: "I can't possibly solve such a hard problem in five minutes!",
                literal: "Such hard problem, utterly 5-min-in cannot-solve!",
              },
              {
                jp: "「今日、何か予定ある？」「いや、別に何もないよ。」",
                markup: "「{今日|きょう}、{何|なに}か{予定|よてい}ある？」「いや、{別|べつ}に{何|なに}もないよ。」",
                en: "'Do you have any plans today?' 'Nah, nothing in particular.'",
                literal: "'Today, some plan exists?' 'No, particularly nothing exists.'",
              },
              {
                jp: "まさか、あの真面目な佐藤さんが遅刻するとは思わなかった！",
                markup: "まさか、あの{真面目|まじめ}な{佐藤|さとう}さんが{遅刻|ちこく}するとは{思|おも}わなかった！",
                en: "No way—I never thought diligent Sato-san would be late!",
                literal: "No-way, that diligent Sato-san be-late-quote didn't-think!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five High-Impact N3 Negative Intensifiers",
            body: "• **`決して〜ない`**: NEVER / under no circumstances\n• **`めったに〜ない`**: rarely / seldom (once in a blue moon)\n• **`とても〜ない`**: cannot possibly ~ (with negative potential)\n• **`別に〜ない`**: not particularly / not really\n• **`まさか`**: No way! / Surely not! (disbelief or stunned shock)",
          },
        ],
      },
      {
        id: "kohaku-closing-rumor-scene",
        heading: "The Wild Rumor About Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo from a shocked office lunch straight to Kissaten Kohaku to fact-check a wild neighborhood rumor—watching `まさか`, `決して`, `めったに`, `とても〜ない`, and `別に〜ない` bring genuine drama and relief to the counter.",
              "Keep one awesome listening trick in mind as you read both scenes: native Japanese speakers often **pause right after `まさか`**—letting the stunned disbelief hang in the air (`えっ、まさか……！`) before even finishing the sentence! And notice the clean frequency ladder you now command from N5 through N3 for low-frequency events: **`あまり〜ない`** ('not very often'), **`めったに〜ない`** ('rarely / once in a blue moon'), **`ぜんぜん〜ない`** ('not at all'), and solemn, ironclad **`決して〜ない`** ('NEVER, under any circumstances!').",
              "Meanwhile, remember **`とても`**'s sneaky double life: before a positive adjective (`とても親切だ`), it means warm 'very'; before a negative potential verb (`とても食べきれない`, `とても集中できそうもない`), it shifts into emphatic **'cannot possibly!'**. Spotting that flip instantly on JLPT N3 listening and reading questions is one of the easiest point-savers in the entire exam!",
              "And don't forget the social-temperature rule on **`別に〜ない`**! Among close friends, **`別に怒ってないよ`** ('No worries, I'm not mad at all') feels relaxed and reassuring—just like Leo shrugging off a tiny mix-up. With a boss, client, or stranger, however, dropping a flat **`別に`** can sound dismissive or cold (`いいえ、大丈夫です` or `特に問題ありません` is much warmer there). Pair **`決して〜ない`** for solemn promises, **`めったに〜ない`** for rare treats, **`まさか`** for jaw-dropping twists, and **`とても〜ない`** for impossible feats, and your negative adverbs will ring 100% authentic!",
              "One last JLPT N3 exam trick: **`決して`** and **`めったに`** are classic **negative-concord (`呼応`) adverbs**—the moment you spot either word near the start of a long sentence, your eyes can jump straight to the end expecting a negative ending (`〜ない`, `〜ません`, `〜わけではない`). That single reading habit saves precious seconds on every N3 grammar and reading passage!",
            ],
          },
          {
            type: "scene",
            title: "The Lunch-Table Rumor",
            location: "Leo's Office · Lunch Break · 12:50 p.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "ねえレオさん、昨日聞いたんですけど、喫茶店こはくが来月閉まるかもしれないって本当ですか。",
                markup:
                  "ねえレオさん、{昨日|きのう}{聞|き}いたんですけど、{喫茶店|きっさてん}こはくが{来月|らいげつ}{閉|し}まるかもしれないって{本当|ほんとう}ですか。",
                en: "Hey Leo, I heard yesterday—is it true Kissaten Kohaku might be closing next month?",
              },
              {
                speaker: "Leo",
                jp: "えっ、まさか！！健司さんがあんなに大切にしている店を閉めるはずがありませんよ！",
                markup:
                  "えっ、まさか！！{健司|けんじ}さんがあんなに{大切|たいせつ}にしている{店|みせ}を{閉|し}めるはずがありませんよ！",
                en: "Wait, NO WAY!! There's no way Kenji-san would close the shop he cherishes so much!",
              },
              {
                speaker: "Sato-san",
                jp: "そうですよね、僕もまさかと思ったんです。でも念のため、仕事が終わったら直接聞きに行ってみましょうか。",
                markup:
                  "そうですよね、{僕|ぼく}もまさかと{思|おも}ったんです。でも{念|ねん}のため、{仕事|しごと}が{終|お}わったら{直接|ちょくせつ}{聞|き}きに{行|い}ってみましょうか。",
                en: "Right, I thought 'no way' too. Still, just to be sure, shall we go ask him directly after work?",
              },
              {
                speaker: "Leo",
                jp: "うん！仕事中、気になってとても集中できそうもないけど……あと四時間、絶対に確認しに行くよ！",
                markup:
                  "うん！{仕事中|しごとちゅう}、{気|き}になってとても{集中|しゅうちゅう}できそうもないけど……あと{四時間|よじかん}、{絶対|ぜったい}に{確認|かくにん}しに{行|い}くよ！",
                en: "Yeah! I'm so worried I can't possibly concentrate during work… four more hours, and I'm definitely going to check!",
              },
            ],
            punchline: "At 5:01 p.m. sharp, Leo and Sato-san power-walked straight to Kissaten Kohaku.",
          },
          {
            type: "scene",
            title: "Kenji-san Clears Up the Rumor",
            location: "Kissaten Kohaku · 5:15 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "ははは！なんだ、そんな噂が立っていたのかい？店を閉めるわけがないよ！来月、三日間だけエアコンの工事で休むだけさ。",
                markup:
                  "ははは！なんだ、そんな{噂|うわさ}が{立|た}っていたのかい？{店|みせ}を{閉|し}めるわけがないよ！{来月|らいげつ}、{三日間|みっかかん}だけエアコンの{工事|こうじ}で{休|やす}むだけさ。",
                en: "Hahaha! What, a rumor like that got started? There's no way I'm closing the shop! Next month I'm just closing for three days for air-conditioner work.",
              },
              {
                speaker: "Leo",
                jp: "うわあ、よかった！！健司さんはめったに連休を取らないから、みんなびっくりしたんですよ！",
                markup:
                  "うわあ、よかった！！{健司|けんじ}さんはめったに{連休|れんきゅう}を{取|と}らないから、みんなびっくりしたんですよ！",
                en: "Whoa, what a relief!! Since you rarely ever take consecutive days off, Kenji-san, everyone was shocked!",
              },
              {
                speaker: "Kenji-san",
                jp: "まあ、別に体がつらいわけじゃないからね。この店は僕が元気な限り、決して閉めないから安心しなさい！",
                markup:
                  "まあ、{別|べつ}に{体|からだ}がつらいわけじゃないからね。この{店|みせ}は{僕|ぼく}が{元気|げんき}な{限|かぎ}り、{決|けっ}して{閉|し}めないから{安心|あんしん}しなさい！",
                en: "Well, it's not particularly that my body is worn out or anything. As long as I'm healthy, I will never close this shop, so rest assured!",
              },
            ],
            punchline: "Leo, Sato-san, and Mochi all exhaled in unison—Kissaten Kohaku isn't going anywhere.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "決して (〜ない)",
        reading: "けっして",
        meaning: "never, by no means, under no circumstances",
        note: "Strong vow or firm negation",
      },
      {
        word: "めったに (〜ない)",
        reading: "めったに",
        meaning: "rarely, seldom, hardly ever",
        note: "Much rarer than あまり〜ない",
      },
      {
        word: "とても (〜ない)",
        reading: "とても",
        meaning: "cannot possibly ~ (with negative potential)",
        note: "とても食べきれない = can't possibly finish eating",
      },
      {
        word: "別に (〜ない)",
        reading: "べつに",
        meaning: "not particularly, not really, nothing special",
        note: "Keep warm tone with full negative phrase",
      },
      {
        word: "まさか",
        reading: "まさか",
        meaning: "No way! / Surely not! / Don't tell me…",
        note: "Iconic Japanese disbelief exclamation",
      },
      { word: "噂", reading: "うわさ", meaning: "rumor, gossip", note: "噂が立つ = a rumor spreads" },
      {
        word: "念のため",
        reading: "ねんのため",
        meaning: "just to be sure, just in case",
        note: "Super useful everyday office phrase!",
      },
      { word: "集中する", reading: "しゅうちゅうする", meaning: "to concentrate, focus", note: "仕事に集中する" },
      { word: "恩", reading: "おん", meaning: "debt of gratitude, kindness received", note: "恩は決して忘れません" },
      { word: "遅刻する", reading: "ちこくする", meaning: "to be late (to school/work)", note: "遅刻しないように" },
    ],
    miniChecks: [
      {
        id: "l85-check-kesshite",
        prompt: "Which sentence correctly uses 決して to vow 'I will never forget your kindness'?",
        choices: [
          "あなたの親切を決して覚えます。",
          "あなたの親切を決して忘れません。",
          "あなたの親切を決して忘れました。",
          "あなたの親切をめったに忘れません。",
        ],
        answerIndex: 1,
        explanation: "決して ('never / by no means') requires a negative ending: 決して忘れません.",
      },
      {
        id: "l85-check-mettani",
        prompt: "How do you say 'I rarely ever drink soda (ジュース)'?",
        choices: [
          "めったにジュースを飲みます。",
          "めったにジュースを飲みません。",
          "まさかジュースを飲みません。",
          "とてもジュースを飲みません。",
        ],
        answerIndex: 1,
        explanation: "めったに + negative expresses 'rarely / seldom': めったに飲みません.",
      },
      {
        id: "l85-check-totemo-neg",
        prompt: "What does この重い荷物は、とても一人では運べません mean?",
        choices: [
          "This heavy luggage is very easy to carry alone.",
          "I cannot possibly carry this heavy luggage by myself!",
          "I rarely carry heavy luggage by myself.",
          "I don't particularly mind carrying this luggage.",
        ],
        answerIndex: 1,
        explanation:
          "Paired with a negative potential verb (運べません), とても means 'cannot possibly / utterly unable to.'",
      },
      {
        id: "l85-check-masaka",
        prompt:
          "Your friend tells you a wild, unbelievable story and you gasp 'No way—there's no way that's true!' Which adverb opens it best?",
        choices: ["別に", "めったに", "まさか", "やっと"],
        answerIndex: 2,
        explanation: "まさか expresses shock and disbelief ('No way! / Surely not!').",
      },
    ],
    takeaway:
      "Power up your N3 negation and reactions with five unmistakable adverbs: 決して〜ない ('never'), めったに〜ない ('rarely/seldom'), とても〜ない ('cannot possibly' with negative potentials), 別に〜ない ('not really/nothing special'), and まさか ('No way!' for stunned disbelief)—remembering to lock them cleanly to negative endings.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "See negative-polarity adverbs in real text",
        reason: "Inspect how 決して, めったに, とても, and まさか pair with negative predicates.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 high-impact adverbs",
        reason: "Build fast recognition of 決して, めったに, 別に, まさか, and 念のため.",
      },
    ],
  },

  "certainty-and-gut-feelings-n3": {
    slug: "certainty-and-gut-feelings-n3",
    hook: {
      setting:
        "8:18 a.m. · Outside the mysteriously locked wooden door of Kissaten Kohaku on a normally open Thursday morning",
      text: "Kissaten Kohaku is ALWAYS open by 8:00 a.m.—yet today the blinds are drawn and the door is locked! Amateur detectives Leo and Mika immediately put N3's complete **conviction-to-hunch spectrum** to work: **`確かに`** ('admittedly / certainly') today isn't Wednesday, **`もしかしたら`** ('maybe / perhaps') Kenji-san overslept, Leo has a quiet gut feeling (**`ような気がする`**) he went to the bean roaster, Mika notices a delivery slip tucked in the mailbox (**`出かけていたとみえる`** — 'it appears he went out'), and finally Leo spots Kenji-san's bicycle parked around the corner: 'He's **undoubtedly** inside!' (**`中にいるに違いない！`**).",
    },
    sections: [
      {
        id: "conviction-ni-chigainai-and-tashikani",
        heading: "Ironclad Conviction (〜に違いない) & Thoughtful Concession (確かに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "1. **`〜に違いない (にちがいない)`** (polite: **`〜に違いありません`**) = **'There is NO DOUBT that ~ / It MUST be that ~!'** Literally 'there is no mistake/difference in ~'—strong, personal conviction based on clues or intuition! Attaches cleanly to **plain forms, dropping `だ` on nouns & な-adjectives**:\n   • **`自転車があるから、健司さんは中にいるに違いない！`** ('His bike is here, so Kenji-san MUST be inside!')\n   • **`あの行列の長さだと、おいしい店に違いない`** ('With a line that long, it's undoubtedly a delicious shop!')\n   • **`犯人はもちに違いない！`** ('The culprit is without a doubt Mochi!').\n   *(Compare with N4's **`〜はずだ`**: `はずだ` is cool, objective schedule/fact logic, while **`に違いない`** is passionate, personal Sherlock-Holmes conviction!)*",
              "2. **`確かに (たしかに)`** = **'Certainly / Admittedly / Indeed'**—used both to agree warmly (**`確かにそうですね！`** 'Indeed, that's true!') AND to **concede Point A right before countering with `が / けど` (`確かに〜が、…`)**:\n   • **`確かに日本語の漢字は難しいですが、覚えるととても便利です`** ('Admittedly Japanese kanji are hard, *but* once you learn them they're super convenient!')\n   • **`確かにあの店は少し高いけど、味は最高だよ`** ('Certainly that shop is a bit pricey, *but* the taste is the best!').",
            ],
          },
          {
            type: "examples",
            title: "Sherlock Conviction (に違いない) & Balanced Concession (確かに〜が)",
            items: [
              {
                jp: "こんなにいいにおいがするから、おいしいパン屋に違いありません。",
                markup: "こんなにいいにおいがするから、おいしいパン{屋|や}に{違|ちが}いありません。",
                en: "With an aroma this good, it must undoubtedly be a delicious bakery.",
                literal: "Such good smell happens-because, delicious bakery-no-doubt.",
                note: "Nouns and な-adjectives drop だ before に違いない!",
              },
              {
                jp: "確かにこの仕事は大変ですが、やりがいがあります。",
                markup: "{確|たし}かにこの{仕事|しごと}は{大変|たいへん}ですが、やりがいがあります。",
                en: "Admittedly this job is tough, yet it is deeply rewarding.",
                literal: "Certainly this work tough is-but, worth-doing exists.",
              },
              {
                jp: "彼がこんなに遅れるなんて、何かトラブルがあったに違いない。",
                markup: "{彼|かれ}がこんなに{遅|おく}れるなんて、{何|なに}かトラブルがあったに{違|ちが}いない。",
                en: "For him to be this late, there must undoubtedly have been some trouble.",
                literal: "He this-much be-late-such, some trouble existed-no-doubt.",
              },
            ],
          },
        ],
      },
      {
        id: "hunches-moshikashitara-and-youna-kigasuru",
        heading: "Soft Hunches & Possibilities: もしかしたら & 〜ような気がする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now dial the confidence meter down from Sherlock Holmes to a gentle, cautious **gut hunch**:\n1. **`もしかしたら〜かもしれない`** = **'Perhaps / Maybe / Just possibly…'** (the classic N3 cousin of `もしかして`, pairing seamlessly with `かもしれない` at the end!):\n   • **`もしかしたら、明日は雪が降るかもしれませんね`** ('Perhaps it might snow tomorrow, huh!')\n   • **`もしかしたら、健司さんは買い出しに出かけているのかも`** ('Maybe Kenji-san is out running a supply errand!').\n2. **`〜ような気がする`** = **'I have a vague feeling / hunch that ~ / It feels like ~'**: Upgrade Lesson 67's `気がする` by placing **`ような`** (from `ようだ`!) before `気がする` to sound wonderfully modest, thoughtful, and intuitive:\n   • **`最近、日本語のニュースが少し聞き取れるようになったような気がします`** ('Lately I feel like I've become able to catch Japanese news a little!')\n   • **`この道、前にも通ったことがあるような気がするんだよね`** ('I have a hunch I've walked down this street before…').",
            ],
          },
          {
            type: "pitfall",
            title: "Drop だ Before に違いない (Never だに違いない!)",
            wrong: {
              jp: "あの人はプロだに違いない。明日は雨だに違いない。",
              markup: "あの{人|ひと}はプロだに{違|ちが}いない。{明日|あした}は{雨|あめ}だに{違|ちが}いない。",
              literal: "Keeping だ directly before に違いない is ungrammatical.",
            },
            right: {
              jp: "あの人はプロに違いない。明日は雨に違いない。",
              markup: "あの{人|ひと}はプロに{違|ちが}いない。{明日|あした}は{雨|あめ}に{違|ちが}いない。",
              en: "That person is undoubtedly a pro. Tomorrow will undoubtedly be rain.",
            },
            explanation:
              "Before に違いない, nouns and な-adjectives drop だ cleanly (プロに違いない, 静かに違いない, 雨に違いない).",
          },
        ],
      },
      {
        id: "visual-seeming-youni-mieru-and-tomieru",
        heading: "Observational Seeming: 〜ように見える & Formal 〜とみえる / とみえて",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet two crisp observational expressions for describing **what something appears to be based on what you see**:\n1. **`〜ように見える`** = **'looks like ~ / appears as if ~'**: While N4's `若く見える` modifies an adjective, **`[Plain Verb / Adjective / Nの] + ように見える`** lets you describe an **entire action or impression**:\n   • **`遠くから見ると、鳥が踊っているように見えます`** ('Seen from afar, it looks as if the birds are dancing!')\n   • **`彼はいつも忙しそうにしているけど、本当は楽しんでいるように見える`** ('He always acts busy, yet he looks like he's actually enjoying it!').\n2. **`〜とみえる / 〜とみえて`** = **'It appears that ~ / Judging from what we see, apparently ~'** (slightly literary, analytical, or detective-like—a favorite in N3 reading and novels!):\n   • **`玄関に靴がない。もう出かけたとみえる`** ('There are no shoes in the entryway. It appears he already went out.')\n   • **`昨夜かなり雨が降ったとみえて、地面が濡れている`** ('Judging from the wet ground, it appears it rained heavily last night!').",
            ],
          },
          {
            type: "examples",
            title: "Hunches (ような気がする) & Detective Clues (ように見える・とみえる)",
            items: [
              {
                jp: "もしかしたら、今日は店が臨時休業かもしれません。",
                markup: "もしかしたら、{今日|きょう}は{店|みせ}が{臨時休業|りんじきゅうぎょう}かもしれません。",
                en: "Perhaps the shop might be temporarily closed today.",
                literal: "Perhaps, today shop temporary-closure might-be.",
              },
              {
                jp: "毎日音読しているからか、少し発音がよくなったような気がします。",
                markup:
                  "{毎日|まいにち}{音読|おんどく}しているからか、{少|すこ}し{発音|はつおん}がよくなったような{気|き}がします。",
                en: "Maybe because I read aloud every day, I feel like my pronunciation got a little better.",
                literal: "Every-day reading-aloud-because-?, a-bit pronunciation got-better-like feeling happens.",
              },
              {
                jp: "かなり急いでいたとみえて、テーブルの上に眼鏡が置きっぱなしになっている。",
                markup:
                  "かなり{急|いそ}いでいたとみえて、テーブルの{上|うえ}に{眼鏡|めがね}が{置|お}きっぱなしになっている。",
                en: "Judging by the glasses left behind on the table, it appears he was in quite a hurry.",
                literal: "Quite hurrying-was-appears-and, table's top-on glasses left-behind-are.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "N3 Conviction-to-Hunch Detective Scale",
            body: "• **Ironclad conviction**: `〜に違いない` (drops `だ`)\n• **Balanced concession**: `確かに〜が、…` ('Admittedly..., yet...')\n• **Cautious possibility / gut hunch**: `もしかしたら〜かもしれない` & `〜ような気がする`\n• **Observational appearance**: `〜ように見える` & analytical `〜とみえる / 〜とみえて`",
          },
        ],
      },
      {
        id: "locked-cafe-door-mystery",
        heading: "The Mystery of the Locked Door at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Put on your detective hat beside Leo and Mika outside the mysteriously locked door of Kissaten Kohaku—watching `に違いない`, `確かに`, `もしかしたら`, `ような気がする`, `ように見える`, and `とみえて` solve the case in ninety seconds flat.",
              "Notice one super-useful real-life habit as you watch Leo and Mika compare clues: **`確かに〜が、…`** ('Admittedly A, *yet* B') is the undisputed champion of polite Japanese debate and workplace feedback! Instead of shooting down a coworker's idea flatly, you first validate their point with **`確かにその方法も便利ですが……`** ('Certainly that method is convenient too, *but*…') before smoothly offering your suggestion. That single opening word immediately lowers defenses and makes people genuinely listen to you.",
              "And notice how **`〜とみえる / 〜とみえて`** gives your observations a sleek, analytical Sherlock-Holmes edge—drawing a quiet conclusion directly from visible evidence (`牛乳配達の箱が入っている → 朝早くから準備しているとみえて…`). Whether you're 99% convinced (**`に違いない`**), 50% guessing (**`もしかしたら〜かもしれない`**), or trusting a quiet intuition (**`ような気がする`**), you now own the entire N3 detective toolkit!",
              "One tiny speaker-perspective tip before you step up to the locked glass door: **`〜に違いない`** expresses *your own* strong personal conviction—often backed by emotion or deduction (`犯人はあいつに違いない！`)—so it pairs naturally with exclamation and storytelling, whereas **`〜はずだ`** (from N4/Lesson 83) leans more on a schedule, rule, or objective calculation (`電車はもう着くはずだ`). Meanwhile, **`〜ような気がする`** is delightfully humble because it literally translates to 'it feels to me like…', making it the safest, warmest way to voice a hunch without ever sounding bossy!",
              "Notice also how **`〜ように見える`** focuses purely on **surface visual appearance** (`楽しそうに見える`, `高そうに見える`, `閉まっているように見える`), while **`〜とみえる / 〜とみえて`** takes one extra detective step—inferring a hidden reason or situation *from* that visual clue (`電気がついているとみえて、中に誰かいるらしい`). Spot that subtle leap from 'looks like' to 'evidently', and N3 reading passages open right up! Even better, pair **`もしかしたら〜かもしれない`** when you want to float a gentle 'what if' without sounding pushy—every level of certainty now has its own exact Japanese home.",
            ],
          },
          {
            type: "scene",
            title: "Sherlock & Watson on a Thursday Morning",
            location: "Outside Kissaten Kohaku · 8:18 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あれっ？鍵が閉まってるよ！今日は木曜日だから、確かに定休日じゃないよね？",
                markup:
                  "あれっ？{鍵|かぎ}が{閉|し}まってるよ！{今日|きょう}は{木曜日|もくようび}だから、{確|たし}かに{定休日|ていきゅうび}じゃないよね？",
                en: "Huh?! The door is locked! Today is Thursday, so admittedly it's not their regular closed day, right?",
              },
              {
                speaker: "Mika",
                jp: "うん、水曜日が定休日だもんね。もしかしたら、健司さん、買い出しに出かけているのかもしれないよ。",
                markup:
                  "うん、{水曜日|すいようび}が{定休日|ていきゅうび}だもんね。もしかしたら、{健司|けんじ}さん、{買|か}い{出|だ}しに{出|で}かけているのかもしれないよ。",
                en: "Yeah, Wednesday is their closed day. Maybe Kenji-san is out running a supply errand!",
              },
              {
                speaker: "Leo",
                jp: "あ、待って！ほら、店の裏に健司さんの自転車が止まってるし、中からうっすら明かりが漏れているように見えるよ！",
                markup:
                  "あ、{待|ま}って！ほら、{店|みせ}の{裏|うら}に{健司|けんじ}さんの{自転車|じてんしゃ}が{止|と}まってるし、{中|なか}からうっすら{明|あ}かりが{漏|も}れているように{見|み}えるよ！",
                en: "Oh, wait! Look, Kenji-san's bicycle is parked behind the shop, and faint light looks like it's leaking from inside!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！しかも牛乳配達の箱も中に入ってる。朝早くから準備しているとみえて、今ちょうど豆を焙煎しているに違いないよ！",
                markup:
                  "ほんとだ！しかも{牛乳配達|ぎゅうにゅうはいたつ}の{箱|はこ}も{中|なか}に{入|はい}ってる。{朝早|あさはや}くから{準備|じゅんび}しているとみえて、{今|いま}ちょうど{豆|まめ}を{焙煎|ばいせん}しているに{違|ちが}いないよ！",
                en: "You're right! Plus the milk-delivery crate is already inside. It appears he's been prepping since early morning—he must undoubtedly be roasting beans right now!",
              },
            ],
            punchline:
              "Right on cue, the wooden lock clicked open and Kenji-san poked his head out smelling like fresh Brazilian roast!",
          },
          {
            type: "scene",
            title: "Case Solved Over Freshly Roasted Coffee",
            location: "Kissaten Kohaku · Inside the Warm Café",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっと、ごめんごめん！焙煎に夢中になって、鍵を開けるのをすっかり忘れていたよ！",
                markup:
                  "おっと、ごめんごめん！{焙煎|ばいせん}に{夢中|むちゅう}になって、{鍵|かぎ}を{開|あ}けるのをすっかり{忘|わす}れていたよ！",
                en: "Oops, sorry, sorry! I got so absorbed in roasting that I completely forgot to unlock the door!",
              },
              {
                speaker: "Leo",
                jp: "あはは、やっぱり！なんだかそんな気がしたんですよ。しかも、今日の豆はいつもよりさらにいい香りなような気がします！",
                markup:
                  "あはは、やっぱり！なんだかそんな{気|き}がしたんですよ。しかも、{今日|きょう}の{豆|まめ}はいつもよりさらにいい{香|かお}りなような{気|き}がします！",
                en: "Ahaha, I knew it! Somehow I had a hunch it was that. Plus, I feel like today's beans smell even better than usual!",
              },
              {
                speaker: "Kenji-san",
                jp: "確かに少し長く煎りすぎたかと思ったけど、これが大成功だったね！一番乗りの二人にサービスだよ。",
                markup:
                  "{確|たし}かに{少|すこ}し{長|なが}く{煎|い}りすぎたかと{思|おも}ったけど、これが{大成功|だいせいこう}だったね！{一番乗|いちばんの}りの{二人|ふたり}にサービスだよ。",
                en: "Admittedly I thought I roasted them a touch too long, yet it turned out a huge success! On the house for my first two guests!",
              },
            ],
            punchline:
              "Mystery solved, free fresh roast earned, and the entire N3 certainty-to-hunch spectrum locked in.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に違いない",
        reading: "〜にちがいない",
        meaning: "undoubtedly ~, must be ~ (strong conviction)",
        note: "Drops だ on nouns & な-adjectives",
      },
      {
        word: "確かに (〜が)",
        reading: "たしかに",
        meaning: "certainly, admittedly (often followed by が/けど)",
        note: "Great for balanced, polite arguments",
      },
      {
        word: "もしかしたら",
        reading: "もしかしたら",
        meaning: "perhaps, maybe, just possibly",
        note: "Pairs naturally with 〜かもしれない",
      },
      {
        word: "〜ような気がする",
        reading: "〜ようなきがする",
        meaning: "have a hunch/feeling that ~, feel like ~",
        note: "Soft, modest intuition",
      },
      {
        word: "〜ように見える",
        reading: "〜ようにみえる",
        meaning: "looks like ~, appears as if ~",
        note: "Describes full visual impressions/actions",
      },
      {
        word: "〜とみえる / とみえて",
        reading: "〜とみえる",
        meaning: "it appears that ~, judging from clues",
        note: "Analytical / literary observation",
      },
      {
        word: "買い出し",
        reading: "かいだし",
        meaning: "shopping for supplies / groceries",
        note: "買い出しに出かける",
      },
      {
        word: "臨時休業",
        reading: "りんじきゅうぎょう",
        meaning: "temporary closure (special closed day)",
        note: "Seen on Japanese shop doors",
      },
      {
        word: "音読",
        reading: "おんどく",
        meaning: "reading aloud (for language practice)",
        note: "音読すると発音がよくなる！",
      },
      {
        word: "一番乗り",
        reading: "いちばんのり",
        meaning: "first to arrive",
        note: "一番乗りの二人 = the first two guests in!",
      },
    ],
    miniChecks: [
      {
        id: "l86-check-nichigainai",
        prompt:
          "You see Kenji-san's bike parked outside and smell fresh coffee. How do you express strong conviction 'He must undoubtedly be inside!'?",
        choices: [
          "中にいるに違いない！",
          "中にいるような気がする！",
          "中にいるかもしれない！",
          "中にいるとは限らない！",
        ],
        answerIndex: 0,
        explanation: "Ironclad personal conviction ('must undoubtedly be ~!') uses 〜に違いない.",
      },
      {
        id: "l86-check-tashikani",
        prompt: "Fill in the blank for a balanced concession: ___ このアパートは少し古いですが、駅に近くて便利です。",
        choices: ["まさか", "確かに", "めったに", "決して"],
        answerIndex: 1,
        explanation:
          "確かに〜が ('Admittedly..., yet...') concedes one point gracefully before presenting the stronger counter-point.",
      },
      {
        id: "l86-check-younakigasuru",
        prompt: "Which phrase gently says 'I have a hunch that we've met somewhere before'?",
        choices: [
          "どこかで会ったことがあるような気がします。",
          "どこかで会ったことがあるに違いありません。",
          "どこかで会ったことがあるとみえます。",
          "どこかで会ったことがあるわけにはいきません。",
        ],
        answerIndex: 0,
        explanation: "〜ような気がする expresses a soft, intuitive hunch ('I feel like / have a hunch that ~').",
      },
      {
        id: "l86-check-tomiete",
        prompt: "What does かなり疲れていたとみえて、ソファですぐ眠ってしまった mean?",
        choices: [
          "He was never tired at all.",
          "Judging by how fast he fell asleep on the sofa, it appears he was quite tired.",
          "He refuses to sleep on the sofa.",
          "He ought not to sleep on the sofa.",
        ],
        answerIndex: 1,
        explanation: "〜とみえて draws an observational inference ('it appears that ~, judging from what we see').",
      },
    ],
    takeaway:
      "Navigate every shade of N3 detective reasoning cleanly: express strong conviction with 〜に違いない (dropping だ), concede gracefully with 確かに〜が, voice gentle hunches with もしかしたら〜かもしれない and 〜ような気がする, and report visual/clue-based appearances with 〜ように見える and analytical 〜とみえる / 〜とみえて.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare に違いない, ような気がする & とみえる",
        reason: "See how conviction and observation markers appear in real Japanese prose.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N3 reasoning & daily vocabulary",
        reason: "Drill 確かに, もしかしたら, 買い出し, 臨時休業, and 音読.",
      },
    ],
  },
};
