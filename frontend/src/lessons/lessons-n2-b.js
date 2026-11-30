// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "will-not-and-cannot-afford-n2": {
    slug: "will-not-and-cannot-afford-n2",
    hook: {
      setting:
        "Friday, 11:45 p.m. · Standing outside Kichijōji Station in a light drizzle after a grueling deadline crunch",
      text: "Dragging himself out of the office after a late design sprint, Leo raises one exhausted fist to the Tokyo night sky and swears a solemn vow: 'I **will never** pull another all-nighter again!' (**`二度と徹夜するまい！`**). Standing by the taxi stand, he stands **torn between** catching a cab or walking home (**`乗ろうか乗るまいか`**)—until he remembers tomorrow's 9:00 a.m. workshop! He **can't afford to keep standing around** (**`迷ってはいられない`**), and as a teammate he **must never** break his promise to rest properly (**`体調管理を怠ってはならない`**). Four razor-sharp JLPT N2 patterns for fierce resolve, hesitation, urgency, and moral rules!",
    },
    sections: [
      {
        id: "mai-and-youka-maika",
        heading: "1. Fierce Negative Resolve (〜まい) & Torn Hesitation (〜ようか〜まいか)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet **`〜まい`**—the dignified, literary, and fiercely resolute **negative twin of the volitional (`〜よう`) and speculative (`〜だろう`) forms**! It carries **two crisp N2 meanings** depending on the subject:",
              "1. **First-person firm vow ('I will NEVER / I am determined NOT to…')**: **`二度と同じ失敗はするまい`** ('I will never make the same mistake twice!'), **`もうあんな怖い映画は見まい`** ('I won't ever watch a movie that scary again!').\n2. **Third-person strong negative guess ('probably won't / surely won't')**: **`こんな大雨では、誰も公園へ来るまい`** ('In a downpour like this, surely nobody will come to the park').",
              "Watch the super-clean attachment rules for **`〜まい`**: **Group 1 u-verbs** attach to the **dictionary form** (`行くまい`, `飲むまい`); **Group 2 ru-verbs** can attach to EITHER the dictionary form OR the **`ます`-stem** (`食べるまい / 食べまい`, `見るまい / 見まい`); and the two irregular verbs are **`する → するまい / すまい`** and **`来る → くるまい / こまい`**!",
              "Even cooler: pair the **volitional (`〜よう`)** with **`〜まい`** in **`Vようか Vまいか`** to express being **genuinely torn 50/50 between doing X or not doing X**! **`留学しようかするまいか、ずっと迷っている`** ('I've been agonizing over whether to study abroad or not'), **`本当のことを言おうか言うまいか考えた`** ('I debated whether to tell the truth or keep quiet'). Notice how vividly **`ようか〜まいか`** captures that back-and-forth pendulum in your head!",
            ],
          },
          {
            type: "examples",
            title: "Vows (〜まい) & 50/50 Hesitation (〜ようか〜まいか)",
            items: [
              {
                jp: "あんなに苦しい思いは、二度とすまいと心に誓った。",
                markup: "あんなに{苦|くる}しい{思|おも}いは、{二度|にど}とすまいと{心|こころ}に{誓|ちか}った。",
                en: "I swore in my heart that I would never go through an ordeal that painful again.",
                literal: "That-much painful experience, twice do-will-not heart-in swore.",
              },
              {
                jp: "限定スニーカーを買おうか買うまいか、店の前で十分も悩んでしまった。",
                markup:
                  "{限定|げんてい}スニーカーを{買|か}おうか{買|か}うまいか、{店|みせ}の{前|まえ}で{十分|じゅっぷん}も{悩|なや}んでしまった。",
                en: "Torn between buying the limited-edition sneakers or not, I ended up agonizing in front of the store for ten whole minutes.",
                literal: "Limited sneakers buy-volitional-or buy-not-or, shop-front-at 10-minutes-even agonized.",
              },
            ],
          },
        ],
      },
      {
        id: "tewa-irarenai-urgency",
        heading: "2. 'Cannot Afford To Keep Doing…': 〜てはいられない & 〜てばかりはいられない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When urgency kicks in and you realize **the clock is ticking—I simply CANNOT afford to sit around doing X anymore!**—snap **`はいられない`** onto the **`て`-form**: **`Vて + はいられない`** (and for stronger self-pep-talk: **`Vて + ばかりはいられない`** — 'I can't afford to do nothing but X!')!",
              "**`締め切りが明日なのだから、のんびり休んではいられない`** ('Since the deadline is tomorrow, I can't afford to relax lazily!'), **`いつまでも落ち込んでばかりはいられない。前を向こう！`** ('I can't afford to keep moping forever—let's look forward!'), **`電車が遅れているから、歩いてはいられない`** ('Because the train is delayed, I can't afford to walk!'). Notice how energetic and decisive **`てはいられない`** feels—it always signals **shifting from passive delay into immediate action**!",
            ],
          },
          {
            type: "examples",
            title: "Snapping Into Action With 〜てはいられない",
            items: [
              {
                jp: "試験まであと一週間しかない。もう遊んではいられないぞ！",
                markup: "{試験|しけん}まであと{一週間|いっしゅうかん}しかない。もう{遊|あそ}んではいられないぞ！",
                en: "There's only one week left until the exam. I can't afford to keep fooling around anymore!",
                literal: "Exam-until remaining one-week-only. Already playing-cannot-stay!",
              },
              {
                jp: "失敗を悔やんでばかりはいられない。次の対策を考えよう。",
                markup:
                  "{失敗|しっぱい}を{悔|く}やんでばかりはいられない。{次|つぎ}の{対策|たいさく}を{考|かんが}えよう。",
                en: "We can't afford to do nothing but regret the failure. Let's think of our next countermeasure.",
                literal: "Failure regretting-only-cannot-stay. Next countermeasure let's-think.",
              },
            ],
          },
        ],
      },
      {
        id: "tewa-naranai-moral-rule",
        heading: "3. Formal Prohibition & Universal Principles: 〜てはならない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N5, you learned everyday `〜てはいけない` ('must not do'). At JLPT N2, elevate that rule to **formal principles, ethical duties, laws, and official notices** with **`Vて + はならない`** ('must never / it is strictly forbidden to…')!",
              "**`個人の秘密を他人に漏らしてはならない`** ('One must never leak personal secrets to others'), **`歴史の教訓を忘れてはならない`** ('We must never forget the lessons of history'), **`会場内では飲食してはならない`** ('Eating and drinking are strictly prohibited inside the hall'). Remember the register rule: **`てはならない`** carries real **moral or institutional gravity**—don't use it to tell your friend 'don't eat my last cookie!' (that's `食べちゃだめ！`).",
            ],
          },
          {
            type: "examples",
            title: "Moral Principles & Official Rules With 〜てはならない",
            items: [
              {
                jp: "どんなに急いでいても、交通ルールを無視してはならない。",
                markup: "どんなに{急|いそ}いでいても、{交通|こうつう}ルールを{無視|むし}してはならない。",
                en: "No matter how much of a hurry you are in, you must never ignore traffic rules.",
                literal: "No-matter-how hurrying-even, traffic-rules ignore-must-never.",
              },
              {
                jp: "相手の立場を考えずに、一方的な判断をしてはならない。",
                markup:
                  "{相手|あいて}の{立場|たちば}を{考|かんが}えずに、{一方的|いっぽうてき}な{判断|はんだん}をしてはならない。",
                en: "One must never make a one-sided judgment without considering the other person's position.",
                literal: "Other-party's standpoint without-considering, one-sided judgment make-must-never.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Don't Mix Up 〜てはいられない vs. 〜てはならない!",
            body: "〜てはいられない = 'I can't afford to keep doing X (too urgent / no time to sit around!)'. 〜てはならない = 'One must never do X (strict moral, legal, or formal prohibition)'!",
          },
        ],
      },
      {
        id: "late-night-drizzle-scene",
        heading: "4. Story Time: The Midnight Taxi Dilemma & Saturday Morning Pep Talk",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk out of Kichijōji Station into the midnight drizzle with Leo and Sato-san—hearing **`まい`**, **`ようか〜まいか`**, **`てはいられない`**, **`てばかりはいられない`**, and **`てはならない`** turn a tough deadline week into crisp N2 fluency!",
              "Listen closely to how each grammar pattern captures its exact psychological state across both scenes: Leo's solemn vow **`二度と徹夜はするまい`** shows fierce first-person **`まい`**; his drizzle dilemma **`タクシーに乗ろうか乗るまいか`** nails 50/50 hesitation; Sato-san's reminder **`ゆっくりしてはいられない`** kicks in urgent **`てはいられない`**; and Buchō Takahashi's Saturday pep talk weaves dignified **`健康を軽んじてはならない`** ('we must never take health lightly') alongside energizing **`落ち込んでばかりはいられない`**!",
              "Keep one extra JLPT N2 exam check in your pocket before you step into the drizzle: notice how **`〜てはならない`** can also appear in its **double-negative** form **`〜ないではならない`** or its positive duty cousin **`〜なければならない / 〜ねばならない`**, whereas **`〜てはいられない`** almost always pairs with **urgency cues** like **`もう`** ('anymore'), **`いつまでも`** ('forever'), **`締め切りが近い`** ('deadline is close'), or **`ぼんやり / のんびり`** ('idly/lazily'). Spot those clue words in an N2 question and you'll pick the right ending in one heartbeat!",
              "Also notice how **`〜まい`** frequently teams up with **`二度と`** ('never again!') for dramatic personal vows (`二度とあんな無茶はするまい` — 'I will never do anything that reckless again!') and with **`とても`** or **`まず`** for skeptical third-person guesses (`この雨ではまず客は来るまい` — 'In this rain, customers surely won't come'). Meanwhile, **`〜ようか〜まいか`** pairs almost exclusively with verbs of mental deliberation like **`迷う`** ('hesitate'), **`悩む`** ('agonize'), and **`考える`** ('ponder'). Put all four patterns together and you can express fierce personal resolve, honest hesitation, urgent self-motivation, and serious ethical principles with authentic N2 poise!",
              "Now step outside Kichijōji Station into the midnight drizzle with Leo and Sato-san and hear all four patterns come alive in real Tokyo workplace banter! Watch especially how naturally Leo shifts from solemn midnight self-promises (`二度と組むまい`) to practical teamwork (`割り勘して帰ろう`) and energized Saturday focus (`落ち込んでばかりはいられない`), showing why JLPT N2 grammar isn't dry theory at all—it is the exact emotional vocabulary real Japanese professionals use whenever deadlines tighten, stakes rise, and big decisions matter.",
            ],
          },
          {
            type: "scene",
            title: "The Midnight Taxi Pendulum",
            location: "Kichijōji Station South Exit · Friday 11:50 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ふう、ようやく終わった……。こんなギリギリのスケジュール、二度と組むまいと心に決めたよ！",
                markup:
                  "ふう、ようやく{終|お}わった……。こんなギリギリのスケジュール、{二度|にど}と{組|く}むまいと{心|こころ}に{決|き}めたよ！",
                en: "Whew, finally finished… I've made up my mind I will never set a last-minute schedule like this again!",
              },
              {
                speaker: "Sato-san",
                jp: "お疲れさま！あ、霧雨が降ってきたね。タクシーに乗ろうか乗るまいか迷うくらいの雨だなあ。",
                markup:
                  "お{疲|つか}れさま！あ、{霧雨|きりさめ}が{降|ふ}ってきたね。タクシーに{乗|の}ろうか{乗|の}るまいか{迷|まよ}うくらいの{雨|あめ}だなあ。",
                en: "Good work! Oh, a drizzle started. It's just the kind of rain that leaves you torn between taking a taxi or not.",
              },
              {
                speaker: "Leo",
                jp: "明日は九時からワークショップだから、ここで迷ってはいられないですね！よし、二人で割り勘してタクシーで帰りましょう！",
                markup:
                  "{明日|あした}は{九時|くじ}からワークショップだから、ここで{迷|まよ}ってはいられないですね！よし、{二人|ふたり}で{割|わ}り{勘|かん}してタクシーで{帰|かえ}りましょう！",
                en: "Since tomorrow's workshop starts at nine, we can't afford to stand around hesitating here! Alright, let's split the fare and take a cab home!",
              },
            ],
            punchline:
              "Five minutes later, both were safely home—proving that splitting a cab beats a soggy midnight hike.",
          },
          {
            type: "scene",
            title: "Saturday Morning Workshop Wisdom",
            location: "Office Conference Room · Saturday 9:05 a.m.",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "二人とも昨日は遅くまでありがとう。ただ、いくら大きな案件でも、メンバーの健康を軽んじてはならない。来週は代休をしっかり取りなさい。",
                markup:
                  "{二人|ふたり}とも{昨日|きのう}は{遅|おそ}くまでありがとう。ただ、いくら{大|おお}きな{案件|あんけん}でも、メンバーの{健康|けんこう}を{軽|かろ}んじてはならない。{来週|らいしゅう}は{代休|だいきゅう}をしっかり{取|と}りなさい。",
                en: "Thank you both for staying late yesterday. However, no matter how big a project is, we must never take team members' health lightly. Make sure you take your comp days next week.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！昨日のミスを気にして落ち込んでばかりはいられないので、今日は切り替えて元気にいきます！",
                markup:
                  "ありがとうございます！{昨日|きのう}のミスを{気|き}にして{落|お}ち{込|こ}んでばかりはいられないので、{今日|きょう}は{切|き}り{替|か}えて{元気|げんき}にいきます！",
                en: "Thank you! I can't afford to keep moping over yesterday's slip-up, so today I'm resetting and bringing full energy!",
              },
              {
                speaker: "Sato-san",
                jp: "よし、この勢いなら今日の発表は絶対に失敗するまい！始めよう！",
                markup:
                  "よし、この{勢|いきお}いなら{今日|きょう}の{発表|はっぴょう}は{絶対|ぜったい}に{失敗|しっぱい}するまい！{始|はじ}めよう！",
                en: "Alright, with this momentum, today's presentation surely won't fail! Let's get started!",
              },
            ],
            punchline:
              "They nailed the workshop by noon—and immediately booked their Monday comp day at Kissaten Kohaku.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜てはならない for Everyday Casual Reminders!",
            wrong: {
              jp: "レオ君、冷蔵庫のプリンを勝手に食べてはならないよ！",
              markup: "レオ{君|くん}、{冷蔵庫|れいぞうこ}のプリンを{勝手|かって}に{食|た}べてはならないよ！",
              literal: "Sounds like a constitutional amendment about refrigerator pudding!",
            },
            right: {
              jp: "レオ君、冷蔵庫のプリンを勝手に食べちゃだめだよ！",
              markup: "レオ{君|くん}、{冷蔵庫|れいぞうこ}のプリンを{勝手|かって}に{食|た}べちゃだめだよ！",
              en: "Leo, don't eat the pudding in the fridge without asking!",
            },
            explanation:
              "〜てはならない carries solemn moral, ethical, or institutional weight (ルールを無視してはならない, 秘密を漏らしてはならない). For casual chats, stick with 〜ちゃだめ or 〜てはいけない!",
          },
          {
            type: "pitfall",
            title: "Don't Attach 〜まい to the ない-Stem!",
            wrong: {
              jp: "二度とあそこへ行かまい。",
              markup: "{二度|にど}とあそこへ{行|い}かまい。",
              literal: "Group 1 u-verbs attach まい to the DICTIONARY form (行くまい), never the ない-stem!",
            },
            right: {
              jp: "二度とあそこへ行くまい。",
              markup: "{二度|にど}とあそこへ{行|い}くまい。",
              en: "I will never go there again.",
            },
            explanation:
              "Group 1 verbs ALWAYS use dictionary form + まい (行くまい, 飲むまい, 書くまい). Only Group 2 verbs allow either dictionary form or ます-stem (食べるまい / 食べまい).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜まい",
        reading: "〜まい",
        meaning: "will never ~ (vow) / surely won't ~ (negative guess)",
        note: "U-verbs: dict + まい; する → するまい/すまい",
      },
      {
        word: "〜ようか〜まいか",
        reading: "〜ようか〜まいか",
        meaning: "torn between doing ~ or not",
        note: "買おうか買うまいか迷う",
      },
      {
        word: "〜てはいられない",
        reading: "〜てはいられない",
        meaning: "cannot afford to keep doing ~ (too urgent!)",
        note: "のんびり休んではいられない",
      },
      {
        word: "〜てばかりはいられない",
        reading: "〜てばかりはいられない",
        meaning: "cannot afford to do nothing but ~",
        note: "落ち込んでばかりはいられない",
      },
      {
        word: "〜てはならない",
        reading: "〜てはならない",
        meaning: "must never ~ (formal moral/legal prohibition)",
        note: "ルールを無視してはならない",
      },
      { word: "割り勘", reading: "わりかん", meaning: "splitting the bill evenly", note: "二人で割り勘する" },
      {
        word: "軽んじる",
        reading: "かろんじる",
        meaning: "to make light of / neglect / undervalue",
        note: "健康を軽んじてはならない",
      },
      { word: "代休", reading: "だいきゅう", meaning: "compensatory day off (comp day)", note: "代休を取る" },
      {
        word: "切り替える",
        reading: "きりかえる",
        meaning: "to switch gears / reset one's mindset",
        note: "気持ちを切り替える",
      },
    ],
    miniChecks: [
      {
        id: "n2-l117-q1",
        prompt: "Choose the correct form of 言う for 'I will never tell anyone':",
        choices: ["言わまい", "言うまい", "言いまい", "言えまい"],
        answerIndex: 1,
        explanation: "Group 1 u-verbs attach まい directly to the dictionary form: 言うまい!",
      },
      {
        id: "n2-l117-q2",
        prompt: "Complete the 50/50 dilemma: 「転職しようか（　　）、半年も悩んでいる。」",
        choices: ["するまいか", "しないまいか", "したまいか", "してまいか"],
        answerIndex: 0,
        explanation:
          "Vようか Vまいか expresses hesitation between doing and not doing (しようかするまいか / すまいか).",
      },
      {
        id: "n2-l117-q3",
        prompt: "Fill the blank: 「本番まであと十分だ。緊張して（　　）！」",
        choices: ["はいられない", "はならない", "まい", "かねない"],
        answerIndex: 0,
        explanation: "Urgency ('we can't afford to stay nervous with ten minutes left!') uses 〜てはいられない.",
      },
      {
        id: "n2-l117-q4",
        prompt: "Which sentence uses 〜てはならない in its proper formal register?",
        choices: [
          "医療現場では、安全確認を怠ってはならない。",
          "昨日買ったクッキーを食べてはならないよ。",
          "寒いから窓を開けてはならないかなあ。",
          "映画のネタバレを言ってはならないじゃん。",
        ],
        answerIndex: 0,
        explanation: "〜てはならない expresses serious ethical, legal, or institutional prohibitions.",
      },
    ],
    takeaway:
      "Master N2 resolve and urgency: make solemn vows or negative guesses with 〜まい, voice 50/50 dilemmas with 〜ようか〜まいか, snap out of delay with 〜てはいられない / 〜てばかりはいられない, and state solemn principles with 〜てはならない.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice volitional (〜よう) & dictionary forms",
        reason: "Fast volitional recall makes building 〜ようか〜まいか automatic.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 workplace & resolve vocabulary",
        reason: "Reinforce 割り勘, 軽んじる, 代休, and 切り替える.",
      },
    ],
  },

  "cant-help-it-naranai-tamaranai": {
    slug: "cant-help-it-naranai-tamaranai",
    hook: {
      setting: "Monday, 9:58 a.m. · Refreshing the JLPT exam results portal at Kissaten Kohaku with trembling fingers",
      text: "Two minutes until the JLPT results page goes live! Leo is **dying of curiosity** (**`気になってたまらない`**), **unbearably anxious** (**`不安でならない`**), and the *second* the word **`合格`** ('Passed!') flashes on his screen, he **can't stop himself from grinning** (**`笑わないではいられない`**)! After **pushing all the way through** six months of evening study (**`頑張り抜いた`**), that feeling is pure magic. Today you'll master JLPT N2's four powerhouse patterns for overwhelming emotion, irresistible urges, and unbreakable grit: **`てならない`**, **`てたまらない`**, **`ないではいられない`**, and **`〜抜く`**!",
    },
    sections: [
      {
        id: "tenaranai-vs-tetamaranai",
        heading: "1. Overwhelming Feelings: 〜てならない vs. 〜てたまらない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both **`〜てならない`** and **`〜てたまらない`** mean **'unbearably / overwhelmingly / can't help feeling…'**, and both attach to the **`て`-form** of adjectives and emotion/sensation verbs (`気になって`, `嬉しくて`, `心配で`, `眠くて`). Yet they have a super-clean difference in **tone and scope**:",
              "• **`〜てたまらない`** ('dying to… / unbearably…'): **vivid, visceral, and everyday**! Works for BOTH **physical sensations** (`暑くてたまらない` 'unbearably hot!', `喉が渇いてたまらない` 'dying of thirst!', `眠くてたまらない` 'unbearably sleepy!') AND **intense desires/emotions** (`会いたくてたまらない` 'dying to see you!', `嬉しくてたまらない` 'over the moon!').\n• **`〜てならない`** ('cannot help feeling… / deeply…'): **more reflective, emotional, and slightly written/formal**! Used strictly for **spontaneous inner emotions and thoughts** (`気がかりでならない` 'deeply worried', `残念でならない` 'deeply regrettable', `不思議に思えてならない` 'can't help finding it strange', `感謝の気持ちでならない`). Notice: NEVER use **`〜てならない`** for simple bodily cravings like 'I'm starving' or 'I'm itchy'—those belong to **`〜てたまらない`**!",
              "Also remember one shared rule for BOTH: because these describe **spontaneous, uncontrollable feelings rising inside YOU**, don't use them as commands or for deliberate plans!",
            ],
          },
          {
            type: "examples",
            title: "Deep Emotion (〜てならない) vs. Visceral Intensity (〜てたまらない)",
            items: [
              {
                jp: "長年親しんだ駅前の本屋が閉店すると聞いて、寂しくてならない。",
                markup:
                  "{長年|ながねん}{親|した}しんだ{駅前|えきまえ}の{本屋|ほんや}が{閉店|へいてん}すると{聞|き}いて、{寂|さび}しくてならない。",
                en: "Hearing that the station-front bookstore I've loved for years is closing, I feel overwhelmingly sad.",
                literal: "Many-years cherished station-front bookstore closes hearing, lonely-cannot-help.",
              },
              {
                jp: "真夏の外回りの後は、冷たい麦茶が飲みたくてたまらない！",
                markup:
                  "{真夏|まなつ}の{外回|そとまわ}りの{後|あと}は、{冷|つめ}たい{麦茶|むぎちゃ}が{飲|の}みたくてたまらない！",
                en: "After doing outdoor client visits in midsummer, I'm dying to drink ice-cold barley tea!",
                literal: "Midsummer outside-rounds after, cold barley-tea want-to-drink-unbearably!",
              },
            ],
          },
        ],
      },
      {
        id: "naidewa-irarenai",
        heading: "2. 'Simply Cannot Refrain From Doing': 〜ないではいられない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember N3's **`〜ずにはいられない`** ('can't help doing')? Meet its direct N2 twin **`Vない + ではいられない`**! Both mean **'an emotional urge, habit, or sense of conscience is so strong that I simply CANNOT hold back from doing X!'**",
              "**`その写真を見るたびに、思わず笑わないではいられない`** ('Every time I see that photo, I can't help laughing!'), **`困っている人を見たら、声をかけないではいられない`** ('Whenever I see someone in trouble, I can't refrain from speaking up to help'), **`お礼を言わないではいられない`** ('I simply have to say thank you'). Notice the slight flavor difference: **`〜ずにはいられない`** feels slightly more compact/literary, while **`〜ないではいられない`** flows super smoothly in spoken reflections and essays alike!",
            ],
          },
          {
            type: "examples",
            title: "Irresistible Urges & Conscience With 〜ないではいられない",
            items: [
              {
                jp: "あの子猫の寝顔を見ていると、可愛くて写真を撮らないではいられない。",
                markup:
                  "あの{子猫|こねこ}の{寝顔|ねがお}を{見|み}ていると、{可愛|かわい}くて{写真|しゃしん}を{撮|と}らないではいられない。",
                en: "Looking at that kitten's sleeping face, it's so cute I can't help taking a photo.",
                literal: "That kitten's sleeping-face looking-when, cute-and photo not-take-cannot-stay.",
              },
              {
                jp: "あの名作ドラマの最終回は、何度見ても泣かないではいられない。",
                markup:
                  "あの{名作|めいさく}ドラマの{最終回|さいしゅうかい}は、{何度|なんど}{見|み}ても{泣|な}かないではいられない。",
                en: "No matter how many times I watch the finale of that classic drama, I can't help crying.",
                literal: "That masterpiece drama's finale, how-many-times watch-even not-cry-cannot-stay.",
              },
            ],
          },
        ],
      },
      {
        id: "nuku-grit-to-the-end",
        heading: "3. Pushing Through With Pure Grit: V(ます-stem) + 抜く",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, upgrade your compound-verb arsenal with JLPT N2's most inspiring verb suffix: **`V(ます-stem) + 抜く`** (`ぬく` — literally 'pull/pierce cleanly all the way through')! **`〜抜く`** means **'push through a tough challenge with grit and determination all the way to the very end!'**",
              "Listen to the pure determination inside these high-frequency N2 verbs: **`やり抜く`** ('see a tough task all the way through'), **`頑張り抜く`** ('persevere to the very end'), **`考え抜く`** ('think something through exhaustively'), **`走り抜く`** ('run a grueling race all the way to the finish'), **`守り抜く`** ('defend/keep a promise to the very end'). Compare **`食べ切る`** (N3: simply finishing a plate of food) with **`やり抜く`** (N2: conquering something *genuinely hard* through sheer grit—never say `プリンを食べ抜いた` unless that pudding fought back!).",
            ],
          },
          {
            type: "examples",
            title: "Unbreakable Grit With 〜抜く",
            items: [
              {
                jp: "何度もくじけそうになったけれど、最後まで頑張り抜いて本当によかった。",
                markup:
                  "{何度|なんど}もくじけそうになったけれど、{最後|さいご}まで{頑張|がんば}り{抜|ぬ}いて{本当|ほんとう}によかった。",
                en: "I felt like giving up many times, yet I'm truly glad I persevered all the way to the end.",
                literal: "Many-times almost-discouraged-became-but, end-until persevered-through truly good-was.",
              },
              {
                jp: "一か月かけて考え抜いたアイデアが、ついにコンペで採用された！",
                markup:
                  "{一か月|いっかげつ}かけて{考|かんが}え{抜|ぬ}いたアイデアが、ついにコンペで{採用|さいよう}された！",
                en: "The idea I thought through exhaustively over a whole month was finally chosen in the competition!",
                literal: "One-month spending thought-through idea, finally competition-in was-adopted!",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Three 'Can't Help It' Stars Side by Side",
            body: "〜てたまらない = visceral physical/desire intensity (眠くてたまらない, 会いたくてたまらない). 〜てならない = deep reflective emotion (残念でならない, 心配でならない). 〜ないではいられない = irresistible urge to DO an action (笑わないではいられない)!",
          },
        ],
      },
      {
        id: "exam-results-scene",
        heading: "4. Story Time: Refreshing the JLPT Results Page at Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Count down the final sixty seconds to exam-results release at Kissaten Kohaku as Leo, Mika, and Kenji-san ride the rollercoaster of **`てたまらない`**, **`てならない`**, **`ないではいられない`**, and **`頑張り抜く`**!",
              "Notice how vividly each pattern hits its exact emotional chord across both scenes: before clicking refresh, Leo is viscerally **`気になってたまらない`** ('dying of curiosity!') and reflectively **`不安でならない`** ('deeply anxious'); the moment `合格` appears, his joy spills over into **`笑わないではいられない`** and **`報告しないではいられない`**; and Kenji-san honors his six months of late-night study with proud **`やり抜いた`** and **`頑張り抜いた`**! Keep that exact boundary between physical/visceral **`てたまらない`** and reflective **`てならない`** clear in your mind—it's one of JLPT N2's favorite test pairs!",
              "Before you count down the final thirty seconds beside Leo, lock in two more real-world nuances that make these four N2 patterns feel effortless. First, notice how **`〜ないではいられない`** uses **`する → しないではいられない`** (`応援しないではいられない` — 'I can't help cheering them on!'), while its N3 twin **`〜ずにはいられない`** uses **`する → せずにはいられない`** (`応援せずにはいられない`). Both express the exact same irresistible inner pull—whether it's laughter, tears, gratitude, or conscience forcing you to act!",
              "Second, watch how **`〜抜く`** also works in **mental and creative breakthroughs**, not just physical endurance! **`考え抜く`** ('think through exhaustively until you find the true answer'), **`選び抜く`** ('carefully select the very best from many options' — `選び抜かれた豆` 'carefully selected coffee beans!'), and **`守り抜く`** ('protect something precious all the way through') appear constantly in Japanese journalism, café menus, and inspiring speeches. Memorize those three high-value compounds and you'll spot **`〜抜く`** everywhere across Tokyo!",
              "Now grab a counter seat at Kissaten Kohaku and watch the exam results portal tick down to 10:00 a.m. sharp! Notice how naturally Leo's speech moves through all four levels of N2 emotional intensity—from visceral curiosity (`気になってたまらない`) and deep reflective worry (`不安でならない`) to unstoppable celebration (`笑わないではいられない`, `報告しないではいられない`) and proud, earned endurance (`頑張り抜いた`, `やり抜いた`). Every single one of those four patterns is a high-frequency staple in Japanese novels, interviews, dramas, and JLPT N2 reading passages, so hearing them side by side in one unforgettable morning locks all four into long-term memory effortlessly—giving you genuine emotional range whenever you share big news, encourage a friend, or cheer on someone who gave their absolute all from start to finish!",
            ],
          },
          {
            type: "scene",
            title: "Ten Seconds to Results",
            location: "Kissaten Kohaku · Monday 9:59 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、あと三十秒で結果発表だ！気になってたまらないよ……落ちたらどうしようって不安でならないんだ。",
                markup:
                  "うわあ、あと{三十秒|さんじゅうびょう}で{結果発表|けっかはっぴょう}だ！{気|き}になってたまらないよ……{落|お}ちたらどうしようって{不安|ふあん}でならないんだ。",
                en: "Whoa, thirty seconds until the results go live! I'm dying of curiosity… I can't help feeling anxious thinking 'what if I failed?'",
              },
              {
                speaker: "Mika",
                jp: "大丈夫だって！レオ君、この半年間、毎日仕事の後も頑張ってやり抜いたじゃん。ほら、十時になったよ！押して押して！",
                markup:
                  "{大丈夫|だいじょうぶ}だって！レオ{君|くん}、この{半年間|はんとしかん}、{毎日|まいにち}{仕事|しごと}の{後|あと}も{頑張|がんば}ってやり{抜|ぬ}いたじゃん。ほら、{十時|じゅうじ}になったよ！{押|お}して{押|お}して！",
                en: "You're totally fine! You pushed through studying every single day after work for the past six months! Look, it's ten o'clock! Click it, click it!",
              },
              {
                speaker: "Leo",
                jp: "いくぞ……ポチッ！……えっ！？『合格』！？やったああああ！！嬉しすぎて、思わずニヤニヤ笑わないではいられないよ！",
                markup:
                  "いくぞ……ポチッ！……えっ！？『{合格|ごうかく}』！？やったああああ！！{嬉|うれ}しすぎて、{思|おも}わずニヤニヤ{笑|わら}わないではいられないよ！",
                en: "Here goes… click! …Wait?! 'PASSED'?! YESSSSS!! I'm so happy I literally can't stop grinning ear to ear!",
              },
            ],
            punchline: "Mochi jumped two inches off his cushion at Leo's victory cheer, then immediately forgave him.",
          },
          {
            type: "scene",
            title: "Celebrating Pure Grit",
            location: "Kohaku Counter · 10:10 a.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "合格おめでとう、レオ君！忙しい中で最後まで頑張り抜いた姿を見ていたから、私も自分のことのように嬉しくてならないよ。",
                markup:
                  "{合格|ごうかく}おめでとう、レオ{君|くん}！{忙|いそが}しい{中|なか}で{最後|さいご}まで{頑張|がんば}り{抜|ぬ}いた{姿|すがた}を{見|み}ていたから、{私|わたし}も{自分|じぶん}のことのように{嬉|うれ}しくてならないよ。",
                en: "Congratulations on passing, Leo! Because I watched you persevere all the way to the end while busy, I feel overwhelmingly happy as if it were my own victory!",
              },
              {
                speaker: "Leo",
                jp: "健司さん、ありがとうございます！すぐ故郷の家族にも報告しないではいられません！",
                markup:
                  "{健司|けんじ}さん、ありがとうございます！すぐ{故郷|こきょう}の{家族|かぞく}にも{報告|ほうこく}しないではいられません！",
                en: "Thank you, Kenji-san! I simply can't hold back from telling my family back home right away!",
              },
              {
                speaker: "Mika",
                jp: "よし、今夜は焼肉でお祝いだ！私もうお腹がすいてたまらないよ！",
                markup:
                  "よし、{今夜|こんや}は{焼肉|やきにく}でお{祝|いわ}いだ！{私|わたし}もうお{腹|なか}がすいてたまらないよ！",
                en: "Alright, tonight we celebrate with yakiniku! I'm already unbearably hungry!",
              },
            ],
            punchline: "Kenji-san served two complimentary celebration puddings—complete with extra caramel.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜てならない for Purely Physical Sensations!",
            wrong: {
              jp: "昨日から歯が痛くてならない。",
              markup: "{昨日|きのう}から{歯|は}が{痛|いた}くてならない。",
              literal: "Physical pain, hunger, or sleepiness takes 〜てたまらない, not reflective 〜てならない.",
            },
            right: {
              jp: "昨日から歯が痛くてたまらない。",
              markup: "{昨日|きのう}から{歯|は}が{痛|いた}くてたまらない。",
              en: "My tooth has been hurting unbearably since yesterday.",
            },
            explanation:
              "Reserve 〜てならない for emotional/mental reactions (心配でならない, 寂しくてならない, 残念でならない). For physical pain, hunger, heat, or sleepiness, use 〜てたまらない!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜抜く for Trivial Everyday Tasks With Zero Struggle!",
            wrong: {
              jp: "今朝、歯を磨き抜いた。",
              markup: "{今朝|けさ}、{歯|は}を{磨|みが}き{抜|ぬ}いた。",
              literal: "Unless brushing your teeth was an epic 3-hour battle, 〜抜く is wildly overdramatic!",
            },
            right: {
              jp: "苦しい練習を最後まで耐え抜いた。",
              markup: "{苦|くる}しい{練習|れんしゅう}を{最後|さいご}まで{耐|た}え{抜|ぬ}いた。",
              en: "I endured the grueling practice all the way to the very end.",
            },
            explanation:
              "〜抜く specifically highlights grit and endurance through something genuinely challenging (やり抜く, 考え抜く, 頑張り抜く, 耐え抜く).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜てならない",
        reading: "〜てならない",
        meaning: "cannot help feeling ~ / overwhelmingly ~ (emotional)",
        note: "心配でならない, 残念でならない, 嬉しくてならない",
      },
      {
        word: "〜てたまらない",
        reading: "〜てたまらない",
        meaning: "unbearably ~ / dying to ~ (physical or intense desire)",
        note: "眠くてたまらない, 会いたくてたまらない",
      },
      {
        word: "〜ないではいられない",
        reading: "〜ないではいられない",
        meaning: "cannot refrain from doing ~ / can't help doing ~",
        note: "Close twin of 〜ずにはいられない",
      },
      {
        word: "〜抜く",
        reading: "〜ぬく",
        meaning: "to push through ~ with grit all the way to the end",
        note: "やり抜く, 頑張り抜く, 考え抜く, 耐え抜く",
      },
      { word: "結果発表", reading: "けっかはっぴょう", meaning: "announcement of results", note: "試験の結果発表" },
      {
        word: "くじける",
        reading: "くじける",
        meaning: "to lose heart / get discouraged",
        note: "くじけそうになる = almost lose heart",
      },
      {
        word: "外回り",
        reading: "そとまわり",
        meaning: "outside sales/client rounds away from the office",
        note: "真夏の外回り",
      },
      {
        word: "気がかり",
        reading: "きがかり",
        meaning: "worry / concern weighing on one's mind",
        note: "気がかりでならない",
      },
      { word: "名作", reading: "めいさく", meaning: "masterpiece / classic work", note: "名作ドラマ" },
    ],
    miniChecks: [
      {
        id: "n2-l118-q1",
        prompt: "Which expression best fits a purely physical sensation: 「さっきから眠くて（　　）。」?",
        choices: ["たまらない", "ならない", "抜いた", "いられない"],
        answerIndex: 0,
        explanation:
          "Physical sensations like sleepiness, hunger, heat, or pain require 〜てたまらない (not 〜てならない!).",
      },
      {
        id: "n2-l118-q2",
        prompt: "Complete the sentence: 「そのお笑い番組は面白すぎて、大声で（　　）。」",
        choices: ["笑わないではいられない", "笑って抜いた", "笑わまい", "笑いかねない"],
        answerIndex: 0,
        explanation:
          "An irresistible urge to perform an action ('can't help laughing out loud') uses 〜ないではいられない.",
      },
      {
        id: "n2-l118-q3",
        prompt: "Fill the blank with grit: 「厳しい冬を乗り越え、チーム全員でプロジェクトを最後まで（　　）。」",
        choices: ["やり抜いた", "やりかけた", "やりかねた", "やりっぱなしだ"],
        answerIndex: 0,
        explanation: "Pushing through a hard challenge all the way to completion uses V(ます-stem) + 抜く (やり抜く).",
      },
      {
        id: "n2-l118-q4",
        prompt: "Which sentence uses 〜てならない naturally?",
        choices: [
          "大切な試合に負けてしまって、悔しくてならない。",
          "辛いカレーを食べて、喉が渇いてならない。",
          "明日は早く起きてならない。",
          "このかばんは重くてならない。",
        ],
        answerIndex: 0,
        explanation:
          "Deep inner emotions like regret/frustration (悔しくてならない) are the exact home of 〜てならない.",
      },
    ],
    takeaway:
      "Express high-intensity N2 emotions and grit cleanly: 〜てたまらない for visceral physical sensations and cravings, 〜てならない for deep reflective emotions, 〜ないではいられない for irresistible urges to act, and V(ます-stem)+抜く for pushing through tough challenges to the very end.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Drill て-forms & ない-forms for emotion patterns",
        reason: "Fast switches between 嬉しくて (たまらない/ならない) and 笑わない (ではいられない) keep speech fluid.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 emotion & grit compounds",
        reason: "Reinforce やり抜く, 考え抜く, 気がかり, and くじける.",
      },
    ],
  },

  "getting-by-without-n2": {
    slug: "getting-by-without-n2",
    hook: {
      setting:
        "Tuesday morning · Jammed office printer rescued in ninety seconds, followed by a brisk coffee break with Mochi",
      text: "The office printer jams five minutes before a client meeting—and instead of panicking, Leo pops open the side tray, slides out one crinkled page, and **gets by without calling IT** (**`IT担当を呼ばずに済んだ`**)! Back at the meeting table, Buchō Takahashi smiles: 'Let's jump straight in **without formal introductions** (**`堅苦しい挨拶は抜きにして`**)!' Later at Kissaten Kohaku, Leo marvels that Kenji-san has brewed coffee every morning for thirty years **without ever once taking a sick day** (**`一度も休むことなく`**)—while Mochi naps right on Leo's keyboard **without caring a bit** (**`人の迷惑もかまわず`**). Four ultra-crisp JLPT N2 'without' tools in one lively day!",
    },
    sections: [
      {
        id: "nakutesumu-zunisu-mu",
        heading: "1. Dodging Hassle & Cost: 〜なくて済む and 〜ずに済む",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every time you breathe a sigh of relief because you **managed to avoid an annoying, expensive, or embarrassing action**, Japanese hands you **`Vなくて済む`** (`すむ`) and its slightly crisper twin **`Vずに済む`** (with `する → せずに済む`)—literally 'finished/settled without having to do X!'",
              "**`早めに出たので、タクシーに乗らなくて済んだ`** ('Because I left early, I got by without having to take a taxi!'), **`バックアップを取っていたおかげで、最初から作り直さずに済んだ`** ('Thanks to making a backup, I avoided having to redo it from scratch!'), **`軽いけがで、入院せずに済んで本当によかった`** ('It was a minor injury, so I'm really glad I avoided being hospitalized!'). Notice the built-in feeling of **relief**: you only use `なくて済む / ずに済む` when avoiding X is a **good thing**!",
            ],
          },
          {
            type: "examples",
            title: "Breathing a Sigh of Relief With 〜なくて済む・〜ずに済む",
            items: [
              {
                jp: "駅に着く直前に雨が止んだので、傘を買わずに済んだ。",
                markup:
                  "{駅|えき}に{着|つ}く{直前|ちょくぜん}に{雨|あめ}が{止|や}んだので、{傘|かさ}を{買|か}わずに{済|す}んだ。",
                en: "Because the rain stopped right before I reached the station, I got by without buying an umbrella.",
                literal: "Station-at arrive right-before rain stopped-so, umbrella without-buying got-by.",
              },
              {
                jp: "オンラインで手続きできたおかげで、わざわざ市役所へ行かなくて済んだ。",
                markup:
                  "オンラインで{手続き|てつづき}できたおかげで、わざわざ{市役所|しやくしょ}へ{行|い}かなくて{済|す}んだ。",
                en: "Thanks to being able to do the paperwork online, I avoided having to go all the way to city hall.",
                literal: "Online-by procedure could-do thanks-to, out-of-way city-hall-to without-going got-by.",
              },
            ],
          },
        ],
      },
      {
        id: "kotonaku-never-once",
        heading: "2. Dignified 'Without Ever Doing': V(dictionary) + ことなく",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`V(dictionary) + ことなく`** is the **formal, written, and admiring cousin of `〜ないで / 〜ずに`** ('without ever doing X / without once doing X')! You'll spot it constantly in biographies, speeches, and N2 essays praising steady persistence or smooth progress:",
              "**`彼はどんな逆境にもあきらめることなく、夢を追い続けた`** ('Without ever giving up in any adversity, he kept chasing his dream'), **`機械は十年以上、一度も故障することなく動き続けている`** ('For over ten years, the machine has kept running without breaking down even once'). Notice how graceful and elevated **`ことなく`** sounds—save it for impressive, formal, or written contexts rather than 'I ate sushi without soy sauce!'",
            ],
          },
          {
            type: "examples",
            title: "Admiring Persistence With 〜ことなく",
            items: [
              {
                jp: "彼女は雨の日も風の日も、一日も休むことなくジョギングを続けている。",
                markup:
                  "{彼女|かのじょ}は{雨|あめ}の{日|ひ}も{風|かぜ}の{日|ひ}も、{一日|いちにち}も{休|やす}むことなくジョギングを{続|つづ}けている。",
                en: "Rain or wind, she keeps up her jogging without taking even a single day off.",
                literal: "She rain day-also wind day-also, one-day-even resting-without jogging continues.",
              },
              {
                jp: "話し合いは一度も中断することなく、予定通り無事に終了した。",
                markup:
                  "{話|はな}し{合|あ}いは{一度|いちど}も{中断|ちゅうだん}することなく、{予定通|よていどお}り{無事|ぶじ}に{終了|しゅうりょう}した。",
                en: "The discussion concluded smoothly on schedule without being interrupted even once.",
                literal: "Discussion once-even interrupting-without, on-schedule safely concluded.",
              },
            ],
          },
        ],
      },
      {
        id: "nukide-and-mokamawazu",
        heading: "3. Leaving Out (〜抜きで / 抜きにして) & Not Caring a Bit (〜もかまわず)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two super-vivid N2 expressions for skipping essentials and ignoring surroundings:",
              "• **`N + 抜きで / 抜きにして`** (`ぬきで・ぬきにして` — 'without / leaving out [something normally included]')! Works equally well for **food orders** (`わさび抜きでお願いします` 'Without wasabi, please!', `昼ごはん抜きで働いた` 'I worked skipping lunch!') AND **social formalities** (`冗談抜きで話そう` 'Let's talk seriously, jokes aside!', `堅苦しい挨拶は抜きにして始めましょう` 'Let's skip the stiff greetings and get started!').\n• **`N + もかまわず`** ('without caring at all about ~ / heedless of ~'): paints a vivid, often dramatic or funny picture of someone completely ignoring an obvious obstacle or social norm! **`人目もかまわず大声で泣いた`** ('She cried out loud without caring who was watching'), **`雨に濡れるのもかまわず走り出した`** ('He dashed off without caring a bit about getting soaked in the rain!').",
            ],
          },
          {
            type: "examples",
            title: "Skipping Essentials (〜抜きで) & Ignoring Obstacles (〜もかまわず)",
            items: [
              {
                jp: "今日は時間がないので、前置きは抜きにして本題に入りましょう。",
                markup:
                  "{今日|きょう}は{時間|じかん}がないので、{前置|まえお}きは{抜|ぬ}きにして{本題|ほんだい}に{入|はい}りましょう。",
                en: "Since we're short on time today, let's skip the preamble and jump straight into the main topic.",
                literal: "Today time not-exists-so, preamble leaving-out main-topic-into let's-enter.",
              },
              {
                jp: "彼女は周囲の目もかまわず、再会を喜んで友達に抱きついた。",
                markup:
                  "{彼女|かのじょ}は{周囲|しゅうい}の{目|め}もかまわず、{再会|さいかい}を{喜|よろこ}んで{友達|ともだち}に{抱|だ}きついた。",
                en: "Without caring at all about the eyes around her, she rejoiced at the reunion and hugged her friend.",
                literal: "She surrounding eyes-even not-minding, reunion rejoicing friend-to hugged.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Ways to Say 'Without' at N2",
            body: "〜なくて済む / 〜ずに済む = relieved to avoid a hassle. 〜ことなく = formal/admiring 'without ever once doing'. 〜抜きで / 抜きにして = leaving out a normal ingredient or formality. 〜もかまわず = heedless of an obstacle or onlookers!",
          },
        ],
      },
      {
        id: "printer-jam-and-mochi-scene",
        heading: "4. Story Time: The 90-Second Printer Rescue & Mochi's Keyboard Nap",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo from a five-minute-to-showtime printer rescue straight to his favorite counter seat at Kissaten Kohaku—watching **`ずに済んだ`**, **`抜きにして`**, **`ことなく`**, and **`もかまわず`** handle every single shade of 'without' effortlessly!",
              "Listen closely to how each 'without' pattern carries its own distinct personality across both scenes: Leo breathes a sigh of relief with **`呼ばずに済んだ`** and **`遅刻しなくて済んだ`**; Buchō Takahashi keeps the meeting snappy with **`挨拶は抜きにして`**; Leo admires Kenji-san's thirty-year devotion with dignified **`一度も休むことなく`**; and Mochi steals the show by curling up right on Leo's laptop **`迷惑もかまわず`**! Notice too how **`〜抜きでは〜ない`** ('without X, Y is impossible' — `彼の協力抜きでは成功しなかった`) is a super-handy negative twist on **`抜き`** that you'll spot all over JLPT N2 reading passages!",
              "Let's also lock in two super-clear structural details that save easy points on JLPT N2 grammar tests! First, remember how **`〜ずに済む`** handles **`する`-verbs**: **`する`** turns into **`せず`**, giving **`入院せずに済んだ`** ('got by without being hospitalized') and **`キャンセルせずに済んだ`** ('got by without canceling'). Its twin **`〜なくて済む`** simply uses standard **`しないで → しなくて済む`** (`キャンセルしなくて済んだ`), and both share the exact same feeling of warm relief!",
              "Second, watch how **`〜もかまわず`** attaches cleanly to **nouns** (`人目もかまわず` — 'heedless of onlookers', `時間もかまわず` — 'ignoring the hour') AND to **clauses turned into nouns with `の`** (`雨が降っているのもかまわず` — 'heedless of the rain pouring down', `服が汚れるのもかまわず` — 'without caring that their clothes get dirty'). Pair that with admiring **`V(dict) + ことなく`** and practical **`〜抜きで / 〜抜きにして`**, and every single 'without' nuance in intermediate-to-advanced Japanese now has its own unmistakable place!",
              "Now step into the office copy corner five minutes before showtime and watch Leo's 90-second printer rescue—followed by Mochi's fearless keyboard nap at Kissaten Kohaku! Notice how cleanly the four 'without' expressions separate everyday workplace relief (`呼ばずに済んだ`, `遅らせなくて済んだ`), crisp efficiency (`挨拶は抜きにして`), heartfelt admiration for thirty years of craft (`一日も手を抜くことなく`), and comic disregard (`メモを打っているのもかまわず`). Once you hear all four in one lively Tuesday, you'll spot their exact shades of nuance immediately in every JLPT N2 listening and reading section—and use them naturally in real Tokyo offices and cafés alike! Pay special attention to how effortlessly `抜きで` shifts from ordering black coffee (`お砂糖抜きで`) to keeping a busy morning meeting focused and snappy—and notice how `ずに済む` turns every avoided hassle into a warm, unmistakable sigh of relief you can express in just three crisp words, whether you're rescuing jammed handouts, dodging a sudden Tokyo downpour, or saving an hour of tedious office paperwork!",
            ],
          },
          {
            type: "scene",
            title: "Ninety Seconds to Save the Handouts",
            location: "Office Copy Corner · Tuesday 9:55 a.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "うわっ、会議まであと五分なのに紙が詰まった！IT担当を呼ばなきゃダメかな……。",
                markup:
                  "うわっ、{会議|かいぎ}まであと{五分|ごふん}なのに{紙|かみ}が{詰|つ}まった！IT{担当|たんとう}を{呼|よ}ばなきゃダメかな……。",
                en: "Whoa, five minutes till the meeting and the paper jammed! Do we have to call IT support…?",
              },
              {
                speaker: "Leo",
                jp: "あ、待ってください！横のカバーを開けて……よし、取れた！業者もIT担当も呼ばずに済みましたよ！",
                markup:
                  "あ、{待|ま}ってください！{横|よこ}のカバーを{開|あ}けて……よし、{取|と}れた！{業者|ぎょうしゃ}もIT{担当|たんとう}も{呼|よ}ばずに{済|す}みましたよ！",
                en: "Oh, hold on! Open the side cover… alright, got it! We got by without calling a technician or IT!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "おお、さすがレオ君！おかげで開始を遅らせなくて済んだね。よし、時間が惜しいから堅苦しい挨拶は抜きにして、すぐ本題に入ろう！",
                markup:
                  "おお、さすがレオ{君|くん}！おかげで{開始|かいし}を{遅|おく}らせなくて{済|す}んだね。よし、{時間|じかん}が{惜|お}しいから{堅苦|かたくる}しい{挨拶|あいさつ}は{抜|ぬ}きにして、すぐ{本題|ほんだい}に{入|はい}ろう！",
                en: "Ooh, nice work Leo! Thanks to you we avoided delaying the start. Alright, since time is precious, let's skip the stiff greetings and jump straight into the main topic!",
              },
            ],
            punchline: "The handouts hit the conference table with forty seconds to spare.",
          },
          {
            type: "scene",
            title: "Thirty Years Without a Day Off & One Fearless Cat",
            location: "Kissaten Kohaku · 5:45 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さんって、本当にすごいですよね。三十年間、一日も手を抜くことなく毎朝豆を挽き続けているなんて……。",
                markup:
                  "{健司|けんじ}さんって、{本当|ほんとう}にすごいですよね。{三十年間|さんじゅうねんかん}、{一日|いちにち}も{手|て}を{抜|ぬ}くことなく{毎朝|まいあさ}{豆|まめ}を{挽|ひ}き{続|つづ}けているなんて……。",
                en: "Kenji-san, you're truly amazing. Grinding beans every single morning for thirty years without cutting corners even one day…",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、好きでやっているからね。あ、レオ君、今日はお砂糖抜きでよかったかい？",
                markup:
                  "はは、{好|す}きでやっているからね。あ、レオ{君|くん}、{今日|きょう}はお{砂糖|さとう}{抜|ぬ}きでよかったかい？",
                en: "Haha, because I do it out of love. Oh Leo, was without sugar good for you today?",
              },
              {
                speaker: "Leo",
                jp: "はい、ブラックでお願いします！……あっ、もち！僕がメモを打っているのもかまわず、キーボードの上で寝ちゃダメだよ！",
                markup:
                  "はい、ブラックでお{願|ねが}いします！……あっ、もち！{僕|ぼく}がメモを{打|う}っているのもかまわず、キーボードの{上|うえ}で{寝|ね}ちゃダメだよ！",
                en: "Yes, black please! …Hey, Mochi! You can't fall asleep right on my keyboard without caring a bit that I'm typing notes!",
              },
            ],
            punchline:
              "Mochi's paw contributed 'jjjjjjjjjjjjj' to Leo's meeting summary, then closed his eyes peacefully.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜なくて済む / 〜ずに済む for Something You WANTED to Do!",
            wrong: {
              jp: "風邪をひいたので、楽しみにしていた旅行に行かずに済んだ。",
              markup: "{風邪|かぜ}をひいたので、{楽|たの}しみにしていた{旅行|りょこう}に{行|い}かずに{済|す}んだ。",
              literal: "〜ずに済む expresses RELIEF at avoiding a burden—not sadness at missing a fun trip!",
            },
            right: {
              jp: "風邪が早く治ったので、楽しみにしていた旅行をキャンセルせずに済んだ！",
              markup:
                "{風邪|かぜ}が{早|はや}く{治|なお}ったので、{楽|たの}しみにしていた{旅行|りょこう}をキャンセルせずに{済|す}んだ！",
              en: "Because my cold healed quickly, I avoided having to cancel the trip I was looking forward to!",
            },
            explanation:
              "Always pair 〜なくて済む / 〜ずに済む with avoiding an unwanted chore, expense, or misfortune (キャンセルせずに済む, 遅刻しなくて済む).",
          },
          {
            type: "pitfall",
            title: "Use Dictionary Form (Never ない-Form!) Before ことなく!",
            wrong: {
              jp: "彼はあきらめないことなく努力を続けた。",
              markup: "{彼|かれ}はあきらめないことなく{努力|どりょく}を{続|つづ}けた。",
              literal: "ことなく ALREADY contains the negative ('without')—don't double-negate the verb!",
            },
            right: {
              jp: "彼はあきらめることなく努力を続けた。",
              markup: "{彼|かれ}はあきらめることなく{努力|どりょく}を{続|つづ}けた。",
              en: "He continued his efforts without ever giving up.",
            },
            explanation:
              "Attach ことなく directly to the positive dictionary form: あきらめることなく, 休むことなく, 迷うことなく!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜なくて済む／ずに済む",
        reading: "〜なくてすむ／ずにすむ",
        meaning: "to get by without having to ~ (relief!)",
        note: "呼ばずに済んだ, 買わなくて済んだ",
      },
      {
        word: "〜ことなく",
        reading: "〜ことなく",
        meaning: "without ever doing ~ (formal/admiring)",
        note: "V(dict) + ことなく; 休むことなく",
      },
      {
        word: "〜抜きで／抜きにして",
        reading: "〜ぬきで／ぬきにして",
        meaning: "without / leaving out [normal item or formality]",
        note: "わさび抜きで, 挨拶は抜きにして",
      },
      {
        word: "〜もかまわず",
        reading: "〜もかまわず",
        meaning: "without caring at all about ~ / heedless of ~",
        note: "人目もかまわず, 雨もかまわず",
      },
      { word: "前置き", reading: "まえおき", meaning: "preamble / introductory remarks", note: "前置きは抜きにして" },
      {
        word: "本題",
        reading: "ほんだい",
        meaning: "main subject / core topic",
        note: "本題に入る = get to the point",
      },
      { word: "手を抜く", reading: "てをぬく", meaning: "to cut corners / slack off", note: "一日も手を抜くことなく" },
      { word: "堅苦しい", reading: "かたくるしい", meaning: "stiff / overly formal", note: "堅苦しい挨拶" },
      {
        word: "中断する",
        reading: "ちゅうだんする",
        meaning: "to interrupt / suspend / pause",
        note: "中断することなく",
      },
    ],
    miniChecks: [
      {
        id: "n2-l119-q1",
        prompt: "Choose the natural completion for relief: 「友達が車で送ってくれたので、重い荷物を（　　）。」",
        choices: ["運ばずに済んだ", "運ぶことなく", "運び抜いた", "運ぶまい"],
        answerIndex: 0,
        explanation: "Getting by without having to carry heavy luggage (relief!) takes 〜ずに済む / 〜なくて済む.",
      },
      {
        id: "n2-l119-q2",
        prompt: "Fill the blank: 「彼はどんな困難に出会っても、（　　）前に進み続けた。」",
        choices: ["迷うことなく", "迷わないことなく", "迷ったことなく", "迷い抜きで"],
        answerIndex: 0,
        explanation: "V(dictionary) + ことなく means 'without ever hesitating' (never double-negate before ことなく!).",
      },
      {
        id: "n2-l119-q3",
        prompt: "How do you politely order ramen without green onions?",
        choices: [
          "ねぎ抜きでお願いします。",
          "ねぎことなくお願いします。",
          "ねぎもかまわずお願いします。",
          "ねぎずに済んでお願いします。",
        ],
        answerIndex: 0,
        explanation: "Leaving out a standard food ingredient uses N + 抜きで (ねぎ抜きで, わさび抜きで).",
      },
      {
        id: "n2-l119-q4",
        prompt: "Complete the vivid scene: 「子どもたちは泥で（　　）、元気に走り回っている。」",
        choices: ["汚れるのもかまわず", "汚れる抜きで", "汚れずに済んで", "汚れることなく"],
        answerIndex: 0,
        explanation: "Acting heedless of getting muddy uses 〜もかまわず (汚れるのもかまわず).",
      },
    ],
    takeaway:
      "Master four shades of 'without' at JLPT N2: breathe relief with 〜なくて済む / 〜ずに済む, admire unbroken persistence with V(dict)+ことなく, skip formalities or ingredients with 〜抜きで / 抜きにして, and paint fearless disregard with 〜もかまわず.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 office & daily idioms",
        reason: "Reinforce 手を抜く, 前置き, 本題, and 堅苦しい.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ずに済む, ことなく & もかまわず",
        reason: "See how each 'without' structure connects cleanly to its main verb.",
      },
    ],
  },

  "possible-impossible-eru-kkonai": {
    slug: "possible-impossible-eru-kkonai",
    hook: {
      setting: "Thursday evening · Checking train-delay alerts and debating wild office rumors at Kissaten Kohaku",
      text: "Even under a crystal-clear Tokyo sky, Leo's train app pings a sudden delay—and Kenji-san nods calmly: 'In rush-hour Tokyo, a five-minute delay **is totally possible** (**`あり得る`**)!' When Leo jokes that he might finish his 500-page report in ten minutes, Mika bursts out laughing: '**Not a chance in the world!** (**`終わりっこない / あり得ない！`**)'—though she adds diplomatically, 'Well, **it's not completely impossible** to finish the outline tonight (**`できなくはない`**)!' Welcome to JLPT N2's complete possibility spectrum: formal **`得る / 得ない`**, punchy spoken **`っこない`**, and tactful **`なくはない / なくもない`**!",
    },
    sections: [
      {
        id: "eru-uru-and-enai",
        heading: "1. Formal Possibility & Logical Impossibility: 〜得る (える／うる) & 〜得ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap **`得る`** (pronounced either **`える`** OR **`うる`** in dictionary form!) onto a verb's **`ます`-stem** to express **objective, formal possibility** ('can possibly happen / is conceivable / could occur'): **`誰にでも起こり得るミスだ`** ('It's a mistake that could happen to anyone'), **`考えられる限りの対策 / あり得る話だ`** ('a plausible/possible story'), **`成功し得る計画`** ('a plan capable of succeeding').",
              "Flip it into negative **`〜得ない`**—always pronounced **`えない`** (NEVER `うない`!)—and you get one of modern Japanese's favorite emphatic phrases: **'logically impossible / unthinkable!'** **`そんなことは絶対にあり得ない！`** ('Something like that is completely impossible / unthinkable!'), **`彼が遅刻するなんて信じ得ない`** ('It's unthinkable that he would be late').",
              "Remember the **exact pronunciation rule** JLPT N2 loves to test: in dictionary form before a noun or at the end of a sentence, both **`える`** and **`うる`** are valid (`ありえる / ありうる`). In ALL other conjugations—past **`えた`** (`あり得た`), negative **`えない`** (`あり得ない`), polite **`えます`** (`あり得ます`)—it is ALWAYS **`え`**!",
            ],
          },
          {
            type: "examples",
            title: "Objective Possibility (〜得る) & Unthinkable (〜得ない)",
            items: [
              {
                jp: "どんなに慎重に作業しても、人間である以上ミスは起こり得る。",
                markup:
                  "どんなに{慎重|しんちょう}に{作業|さぎょう}しても、{人間|にんげん}である{以上|いじょう}ミスは{起|お}こり{得|う}る。",
                en: "No matter how carefully we work, as long as we are human, mistakes can happen.",
                literal: "No-matter-how carefully work-even, human being-since mistakes occur-possible.",
              },
              {
                jp: "昨日のうちに確認した書類が消えるなんて、システム上あり得ないはずだ。",
                markup:
                  "{昨日|きのう}のうちに{確認|かくにん}した{書類|しょるい}が{消|き}えるなんて、システム{上|じょう}あり{得|え}ないはずだ。",
                en: "Documents we verified yesterday vanishing should be impossible from a system standpoint.",
                literal: "Yesterday-within confirmed documents vanish-such-thing, system-wise cannot-exist should.",
              },
            ],
          },
        ],
      },
      {
        id: "kkonai-no-chance",
        heading: "2. Punchy Spoken 'Not a Chance!': V(ます-stem) + っこない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If **`〜得ない`** wears a crisp business suit, **`V(ます-stem) + っこない`** wears sneakers and laughs out loud! Exclusively **casual, lively spoken Japanese**, **`〜っこない`** means **'there's NO WAY / not a chance in the world that X will happen!'**",
              "**`こんなに難しい漢字、小学生に読めっこないよ！`** ('No way an elementary schooler can read kanji this hard!'), **`一晩で千ページも覚えられっこない！`** ('Not a chance you can memorize a thousand pages in one night!'), **`あいつが約束を守りっこないよ`** ('No way that guy will keep his promise!'). Notice how **`っこない`** snaps straight onto the verb's **`ます`-stem** and expresses the speaker's **strong personal conviction** in casual speech—never drop it into a formal client email!",
            ],
          },
          {
            type: "examples",
            title: "Lively Spoken Denial With 〜っこない",
            items: [
              {
                jp: "雨がこんなに降っているんだから、洗濯物が乾きっこないよ。",
                markup: "{雨|あめ}がこんなに{降|ふ}っているんだから、{洗濯物|せんたくもの}が{乾|かわ}きっこないよ。",
                en: "With it raining this hard, there's no way the laundry is going to dry!",
                literal: "Rain this-much falling-is-because, laundry dry-no-chance!",
              },
              {
                jp: "プロの選手相手に、素人の僕が勝てっこないって！",
                markup: "プロの{選手相手|せんしゅあいて}に、{素人|しろうと}の{僕|ぼく}が{勝|か}てっこないって！",
                en: "Against a pro athlete, there's not a chance an amateur like me can win!",
                literal: "Pro player opponent-against, amateur me can-win-no-chance!",
              },
            ],
          },
        ],
      },
      {
        id: "nakuwanai-hedged-yes",
        heading: "3. Tactful Double-Negative 'Not Entirely Impossible': 〜なくはない / 〜なくもない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "At the exact center of the possibility spectrum sits Japan's favorite diplomatic hedge: **`〜なくはない / 〜なくもない`** ('it's not that it isn't… / well, it's not *completely* impossible, though…')! Built by slipping **`は`** or **`も`** inside a double negative (`できなくはない`, `高くなくはない`, `行けなくもない`, `好きじゃなくはない`), it gives a **reluctant, conditional, or modest 'yes-with-a-caveat'**!",
              "**`ちょっと高いけど、買えなくはないよ`** ('It's a bit pricey, though it's not that I *can't* buy it'), **`辛い料理も、少しなら食べられなくはない`** ('Spicy food too—if it's just a little, it's not that I can't eat it'). Just like N3's `ないことはない`, **`〜なくはない`** almost always hints at a gentle **`けど / が`** ('it's possible, *though* not ideal!').",
            ],
          },
          {
            type: "examples",
            title: "Reluctant & Diplomatic 'Yes-With-a-Catch' With 〜なくはない",
            items: [
              {
                jp: "駅から二十分歩くけど、天気がよければ歩けなくもない距離だね。",
                markup:
                  "{駅|えき}から{二十分|にじゅっぷん}{歩|ある}くけど、{天気|てんき}がよければ{歩|ある}けなくもない{距離|きょり}だね。",
                en: "It's a twenty-minute walk from the station, though if the weather is nice, it's not an unwalkable distance.",
                literal: "Station-from 20-minutes walk-but, weather good-if cannot-walk-is-not distance.",
              },
              {
                jp: "彼の言いたいことも、分からなくはないけれど、もう少し言い方があると思う。",
                markup:
                  "{彼|かれ}の{言|い}いたいことも、{分|わ}からなくはないけれど、もう{少|すこ}し{言|い}い{方|かた}があると{思|おも}う。",
                en: "It's not that I can't understand what he wants to say, yet I think there's a better way to phrase it.",
                literal: "He wants-to-say-thing-also, not-understand-is-not-but, a-bit-more phrasing exists think.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Full N2 Possibility Ladder",
            body: "あり得る (formal: objectively possible) → できなくはない (hedged: not completely impossible, with a catch) → あり得ない (formal/emphatic: logically unthinkable) → できるっこない (casual spoken: not a chance in the world!).",
          },
        ],
      },
      {
        id: "clear-sky-delay-scene",
        heading: "4. Story Time: Clear-Sky Train Delays & The 500-Page Bluff",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit down at Kissaten Kohaku as Leo checks a surprise Chūō Line alert and trades banter with Mika and Kenji-san—hearing **`あり得る`**, **`あり得ない`**, **`っこない`**, and **`なくはない / なくもない`** span the entire range from formal logic to playful disbelief!",
              "Listen closely to how the register shifts smoothly between speakers: Kenji-san uses calm, analytical **`十分にあり得る`** ('entirely possible') to explain Tokyo rush-hour delays; Mika bursts out laughing with lively casual **`終わりっこない`** ('no way on earth it'll finish!') when Leo bluffs about speed-writing his report; and Leo dials his claim back with realistic **`できなくもないけど…`** ('well, it's not completely impossible to finish the outline, though…'). Notice how both formal **`〜得る / 〜得ない`** and casual **`〜っこない`** snap straight onto the verb's **`ます`-stem** (`あり得る`, `起こり得る`, `終わりっこない`, `できっこない`)—one single conjugation base powers both ends of the N2 possibility spectrum!",
              "Before you check the Chūō Line status board with Leo, tuck away two practical JLPT N2 exam habits that make these three patterns effortless to spot. First, **`〜得る`** loves pairing with **objective, analytical verbs** like **`ある`** (`あり得る` 'possible'), **`起こる`** (`起こり得る` 'can occur'), **`考える`** (`考え得る` 'conceivable'), **`知る`** (`知り得る` 'knowable'), and **`解決する`** (`解決し得る` 'solvable')—never with purely physical personal skills like 'I can ride a bicycle' (that's still plain potential `乗れる`!).",
              "Second, watch how **`〜なくはない / 〜なくもない`** works across **verbs, い-adjectives, and な-adjectives/nouns** with equal grace: **`分からなくはない`** ('it's not that I don't understand'), **`高くなくはない`** ('it's not that it isn't expensive'), and **`好きじゃなくもない`** ('it's not that I dislike it'). Whenever a Japanese friend softens their answer with **`〜なくはないけど…`**, listen right after the comma—the polite caveat is always coming next! Enjoy both lively café scenes below, where Kenji-san's calm Tokyo commuter wisdom (`十分にあり得る`), Mika's hilarious blunt reality check (`読み終わりっこない`), and Leo's diplomatic retreat (`できなくもない`) bring the entire N2 possibility ladder to life in one relaxed evening chat—showing you exactly when to reach for formal logic, playful spoken disbelief, or a gentle, diplomatic hedge!",
              "Keep one extra listening clue handy too: in modern Tokyo speech, **`あり得ない！`** ('Unbelievable / No way!') has become one of the single most common everyday reactions to shocking news, wild plot twists, or absurd prices—you will hear it in almost every Japanese drama, podcast, and café conversation from Shibuya to Kichijōji, right alongside casual **`〜っこない`** and polite **`〜なくはない`**! Master all three levels of possibility—from formal analytical **`〜得る`** to playful spoken disbelief and tactful double-negative hedges—and you will never miss a subtle nuance, honest caveat, or comic exaggeration in real Japanese again, whether you're reading a serious news report or bantering over iced coffee with friends!",
            ],
          },
          {
            type: "scene",
            title: "Checking the Chūō Line Alert",
            location: "Kissaten Kohaku · Thursday 6:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あれっ、こんなに快晴なのに中央線が十分遅れてる！晴れた日に遅延なんてあり得ないと思ってたよ。",
                markup:
                  "あれっ、こんなに{快晴|かいせい}なのに{中央線|ちゅうおうせん}が{十分|じゅっぷん}{遅|おく}れてる！{晴|は}れた{日|ひ}に{遅延|ちえん}なんてあり{得|え}ないと{思|おも}ってたよ。",
                en: "Huh?! It's crystal clear out, yet the Chūō Line is ten minutes delayed! I thought delays on a sunny day were impossible!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、東京の夕方のラッシュなら、ちょっとした混雑や安全確認での遅れは十分にあり得ることさ。",
                markup:
                  "はは、{東京|とうきょう}の{夕方|ゆうがた}のラッシュなら、ちょっとした{混雑|こんざつ}や{安全確認|あんぜんかくにん}での{遅|おく}れは{十分|じゅうぶん}にあり{得|う}ることさ。",
                en: "Haha, during Tokyo's evening rush hour, a delay from light congestion or a safety check is entirely possible.",
              },
              {
                speaker: "Mika",
                jp: "うん、私も毎日乗ってるから分からなくはないよ。急ぐ日ほど遅れるんだよねえ。",
                markup:
                  "うん、{私|わたし}も{毎日|まいにち}{乗|の}ってるから{分|わ}からなくはないよ。{急|いそ}ぐ{日|ひ}ほど{遅|おく}れるんだよねえ。",
                en: "Yeah, I ride it every day too so it's not that I don't get it. The bigger a hurry you're in, the more it gets delayed!",
              },
            ],
            punchline:
              "Both agreed that 'Chūō Line delay during a sunny rush hour' belongs firmly in the あり得る column.",
          },
          {
            type: "scene",
            title: "The Ten-Minute Report Bluff",
            location: "Kohaku Counter · 6:35 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "よし、電車が空くまで三十分あるから、この五十ページの資料、今から全部読み終えてみせるよ！",
                markup:
                  "よし、{電車|でんしゃ}が{空|す}くまで{三十分|さんじゅっぷん}あるから、この{五十|ごじゅう}ページの{資料|しりょう}、{今|いま}から{全部|ぜんぶ}{読|よ}み{終|お}えてみせるよ！",
                en: "Alright, we have thirty minutes until the trains thin out, so I'm going to finish reading this entire fifty-page document right now!",
              },
              {
                speaker: "Mika",
                jp: "あはは、三十分で五十ページなんて、じっくり理解しながら読み終わりっこないって！",
                markup:
                  "あはは、{三十分|さんじゅっぷん}で{五十|ごじゅう}ページなんて、じっくり{理解|りかい}しながら{読|よ}み{終|お}わりっこないって！",
                en: "Ahaha, fifty pages in thirty minutes—there's not a chance you can finish reading while actually understanding it!",
              },
              {
                speaker: "Leo",
                jp: "うっ……まあ、見出しだけざっとチェックするくらいなら、できなくもないんだけどね！",
                markup: "うっ……まあ、{見出|みだ}しだけざっとチェックするくらいなら、できなくもないんだけどね！",
                en: "Oof… well, if it's just skimming the headings quickly, it's not completely impossible!",
              },
            ],
            punchline: "Leo settled happily for skimming the headings—and finishing his iced coffee in peace.",
          },
          {
            type: "pitfall",
            title: "Never Say ありうない — Negative 〜得ない Is ALWAYS えない!",
            wrong: {
              jp: "そんな不思議な偶然はありうない。",
              markup: "そんな{不思議|ふしぎ}な{偶然|ぐうぜん}はありうない。",
              literal:
                "Only the positive dictionary form allows うる (ありうる / ありえる); negative is ALWAYS えない!",
            },
            right: {
              jp: "そんな不思議な偶然はあり得ない（ありえない）。",
              markup: "そんな{不思議|ふしぎ}な{偶然|ぐうぜん}はあり{得|え}ない（ありえない）。",
              en: "Such a bizarre coincidence is impossible.",
            },
            explanation:
              "Dictionary form: える or うる (起こりえる / 起こりうる). Negative, past, polite: ALWAYS え (起こりえない, 起こりえた, 起こりえます)!",
          },
          {
            type: "pitfall",
            title: "Attach 〜っこない to the ます-Stem (And Keep It Out of Formal Emails!)",
            wrong: {
              jp: "部長、明日までにこの作業が終わるっこないです。",
              markup: "{部長|ぶちょう}、{明日|あした}までにこの{作業|さぎょう}が{終|お}わるっこないです。",
              literal: "First, use ます-stem (終わりっこない); second, っこない is way too casual for your boss!",
            },
            right: {
              jp: "（友達へ）明日までに終わりっこないよ！ ／ （部長へ）明日までの完了は難しいかと存じます。",
              markup:
                "（{友達|ともだち}へ）{明日|あした}までに{終|お}わりっこないよ！ ／ （{部長|ぶちょう}へ）{明日|あした}までの{完了|かんりょう}は{難|むずか}しいかと{存|ぞん}じます。",
              en: "(To a friend) No way it'll finish by tomorrow! / (To your manager) I believe completing it by tomorrow will be difficult.",
            },
            explanation:
              "〜っこない snaps onto the verb's ます-stem (終わりっこない, できっこない, 勝ちっこない) and belongs strictly in lively casual speech!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜得る（える／うる）",
        reading: "〜える／うる",
        meaning: "can possibly ~ / is conceivable (formal)",
        note: "あり得る, 起こり得る, 成功し得る",
      },
      {
        word: "〜得ない（えない）",
        reading: "〜えない",
        meaning: "impossible / unthinkable (ALWAYS えない!)",
        note: "あり得ない, 信じ得ない",
      },
      {
        word: "〜っこない",
        reading: "〜っこない",
        meaning: "not a chance / no way! (casual spoken)",
        note: "V(ます-stem) + っこない; できっこない",
      },
      {
        word: "〜なくはない／なくもない",
        reading: "〜なくはない／なくもない",
        meaning: "not entirely impossible / not that it isn't...",
        note: "Hedged 'yes with a catch'",
      },
      {
        word: "快晴",
        reading: "かいせい",
        meaning: "crystal-clear sunny weather",
        note: "快晴なのに = even though it's crystal clear",
      },
      { word: "遅延", reading: "ちえん", meaning: "delay (trains, flights, deliveries)", note: "電車の遅延" },
      {
        word: "見出し",
        reading: "みだし",
        meaning: "headline / heading / section title",
        note: "見出しをチェックする",
      },
      {
        word: "素人",
        reading: "しろうと",
        meaning: "amateur / layperson",
        note: "Contrast with プロ (pro) or 玄人 (expert)",
      },
      { word: "慎重（な）", reading: "しんちょう", meaning: "careful / cautious / prudent", note: "慎重に作業する" },
    ],
    miniChecks: [
      {
        id: "n2-l120-q1",
        prompt: "How is あり得ない pronounced?",
        choices: ["ありうない", "ありえない", "ありとくない", "ありぬない"],
        answerIndex: 1,
        explanation: "While positive あり得る can be ありえる or ありうる, negative あり得ない is ALWAYS ありえない!",
      },
      {
        id: "n2-l120-q2",
        prompt: "Choose the correct casual spoken form for 'There's no way I can finish memorizing this!':",
        choices: ["覚えっこないよ！", "覚えるっこないよ！", "覚えたっこないよ！", "覚えてっこないよ！"],
        answerIndex: 0,
        explanation: "〜っこない attaches directly to the verb's ます-stem: 覚え + っこない (覚えっこない)!",
      },
      {
        id: "n2-l120-q3",
        prompt: "What nuance does 「できなくはない」 convey?",
        choices: [
          "It's completely impossible.",
          "It's super easy and effortless.",
          "It's not completely impossible (a hedged 'yes, with a catch').",
          "I refuse to do it.",
        ],
        answerIndex: 2,
        explanation: "Double-negative 〜なくはない softens a 'yes' into 'it's not impossible, though not ideal.'",
      },
      {
        id: "n2-l120-q4",
        prompt: "Fill the blank: 「どんなに優れたシステムでも、予期せぬエラーは（　　）。」",
        choices: ["起こり得る", "起こりっこない", "起こらまい", "起こり抜く"],
        answerIndex: 0,
        explanation:
          "Formal objective possibility ('unexpected errors can occur') takes V(ます-stem) + 得る (起こり得る).",
      },
    ],
    takeaway:
      "Navigate the full N2 possibility spectrum: express objective possibility or logical impossibility with 〜得る (える/うる) and 〜得ない (always えない!), fire off lively spoken disbelief with V(ます-stem)+っこない, and offer diplomatic 'yes-with-a-catch' answers with 〜なくはない / 〜なくもない.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice ます-stem recall for 得る & っこない",
        reason: "Both formal 得る/得ない and casual っこない snap straight onto the verb's ます-stem.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 news & commute vocabulary",
        reason: "Reinforce 快晴, 遅延, 見出し, 素人, and 慎重.",
      },
    ],
  },
};
