// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "gradual-shifts-te-kuru-iku": {
    slug: "gradual-shifts-te-kuru-iku",
    hook: {
      setting:
        "6:55 a.m. · Inokashira Park's lakeside jogging trail, where Leo is genuinely enjoying his third consecutive week of morning runs",
      text: "A month ago, Leo couldn't jog five minutes without wheezing at the swan boats. Now, after consciously trying to wake up earlier every morning (**`早く起きるようにしている`**), he has gradually *become able* to run all the way around the pond (**`走れるようになった`**)! Meanwhile, spring has been *creeping warmer* week by week (**`暖かくなってきた`**), and he plans to *keep studying Japanese into the future* (**`勉強していく`**). Today we unlock three of Japanese's most poetic, high-mileage change engines: **`〜ようになる`**, **`〜ようにする`**, and directional time motion **`〜てくる / 〜ていく`**.",
    },
    sections: [
      {
        id: "you-ni-naru-gradual-change",
        heading: "Gradual Shifts & New Abilities: 〜ようになる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 21, you used **`〜くなる / 〜になる`** for *adjectives and nouns* changing state (`寒くなった`, `静かになった`). What if a **VERB** changes state—'I became able to read Japanese,' 'I started eating natto,' 'He stopped smoking'? You cannot attach `になる` directly to a verb (`読めるになる` crashes!). Instead, Japanese slips **`よう`** ('state/way') in between: **`V(dictionary / potential / ない) + ようになる`**!",
              "Watch the two classic ways **`〜ようになる`** shines:\n1. **Gaining (or losing) an ability (with a potential verb)**: **`漢字が読めるようになりました`** ('I became able to read kanji!'), **`日本語で話せるようになりたいです`** ('I want to become able to speak in Japanese!'), **`目が悪くて小さい字が見えなくなった`** ('My eyes got worse and I became unable to see small letters').\n2. **A gradual habit shift**: **`日本に来てから、毎日緑茶を飲むようになりました`** ('Since coming to Japan, I've come to drink green tea every day'), **`最近、あまり甘いものを食べなくなりました`** ('Lately I've stopped eating sweets much' — notice how negative `Vない + ようになる` shortens smoothly into **`Vなくなる`**!).",
              "Notice that **`〜ようになる`** always describes a **natural, gradual shift over time**—not a sudden one-time decision. When you look back at where you were six months ago and smile at how far you've come, **`〜ようになった`** is the exact right phrase!",
            ],
          },
          {
            type: "examples",
            title: "Tracking Growth & Habit Shifts With 〜ようになる",
            items: [
              {
                jp: "毎日練習して、やっと日本語のニュースがわかるようになりました。",
                markup:
                  "{毎日|まいにち}{練習|れんしゅう}して、やっと{日本語|にほんご}のニュースがわかるようになりました。",
                en: "By practicing every day, I finally came to understand Japanese news!",
                literal: "Every-day practicing, at-last Japanese news understand-way-became.",
              },
              {
                jp: "最近、朝六時に起きられるようになりました。",
                markup: "{最近|さいきん}、{朝六時|あさろくじ}に{起|お}きられるようになりました。",
                en: "Lately I've become able to wake up at 6:00 a.m.",
                literal: "Lately, morning-6-at can-wake-up-way-became.",
                note: "Pairs constantly with Lesson 46's potential verbs!",
              },
              {
                jp: "昔は辛いものが嫌いでしたが、今は食べられるようになりました。",
                markup:
                  "{昔|むかし}は{辛|から}いものが{嫌|きら}いでしたが、{今|いま}は{食|た}べられるようになりました。",
                en: "I used to dislike spicy food, but now I've become able to eat it.",
                literal: "Long-ago spicy-things disliked-but, now can-eat-way-became.",
              },
              {
                jp: "引っ越してから、電車に乗らなくなりました。",
                markup: "{引|ひ}っ{越|こ}してから、{電車|でんしゃ}に{乗|の}らなくなりました。",
                en: "Since moving, I stopped riding the train.",
                literal: "Moving-since, train-on ride-not-became.",
                note: "Vない + なくなる = stopped doing / no longer do.",
              },
            ],
          },
        ],
      },
      {
        id: "you-ni-suru-conscious-effort",
        heading: "Conscious Effort & Good Habits: 〜ようにする / 〜ようにしている",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now swap `なる` (become naturally) for **`する`** (make an effort on purpose!): **`V(dictionary / ない) + ようにする`** means **'make sure to do V / make a conscious effort to do V'**!",
              "• **One-time or ongoing effort (`〜ようにします / 〜ようにしてください`)**: **`明日からは遅れないようにします`** ('Starting tomorrow, I'll make sure not to be late!'), **`風邪をひかないようにしてください`** ('Please make sure not to catch a cold!').\n• **Ongoing healthy habit (`〜ようにしています`)**: **`毎日野菜をたくさん食べるようにしています`** ('I make a point of eating lots of vegetables every day'), **`寝る前はスマホを見ないようにしています`** ('I try not to look at my phone before bed!').",
              "Compare **`〜ようになる`** vs. **`〜ようにする`** side by side: **`早く起きるようにしている`** = 'I'm making a conscious effort to wake up early (setting alarms, going to bed on time!).' **`早く起きられるようになった`** = 'As a result, I've now become able to wake up early!' Effort (`ようにする`) leads to transformation (`ようになる`)!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 〜ようになる (Resulting Shift) With 〜ようにする (Conscious Effort)!",
            wrong: {
              jp: "健康のために、毎日歩くようになります。",
              markup: "{健康|けんこう}のために、{毎日|まいにち}{歩|ある}くようになります。",
              literal: "Sounds like walking every day will magically happen to you without your effort.",
            },
            right: {
              jp: "健康のために、毎日歩くようにしています。",
              markup: "{健康|けんこう}のために、{毎日|まいにち}{歩|ある}くようにしています。",
              en: "For my health, I make a point of walking every day.",
            },
            explanation:
              "Use 〜ようにする / 〜ようにしている for deliberate personal habits and efforts; save 〜ようになる for abilities or changes that gradually came about.",
          },
        ],
      },
      {
        id: "directional-time-te-kuru-te-iku",
        heading: "Moving Through Space & Time: 〜てくる & 〜ていく",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, unlock one of the most vivid, poetic patterns in Japanese: attaching **`くる` (come toward NOW/HERE)** or **`いく` (go onward into the FUTURE/AWAY)** to any verb's `て`-form!",
              "1. **Physical motion (`てくる` = toward speaker; `ていく` = away from speaker)**:\n   • `もちが走ってきた！` ('Mochi came running toward me!') vs. `もちが走っていった` ('Mochi ran away!')\n   • `ちょっとコーヒーを買ってきます` ('I'll go buy coffee and *come right back*!' — super common everyday phrase!).\n2. **Time & gradual change (`てくる` = PAST → NOW; `ていく` = NOW → FUTURE)**:\n   • **`〜てきた` (up until now / starting to)**: **`最近、だんだん暖かくなってきましたね`** ('Lately it's been getting warmer and warmer!'), **`日本語が少しずつわかってきた！`** ('I'm starting to understand Japanese little by little!'), **`雨が降ってきた`** ('It's started to rain!').\n   • **`〜ていく` (from now onward into the future)**: **`これからも日本語を勉強していきます`** ('From now on too, I will keep studying Japanese!'), **`これからもっと暑くなっていくでしょう`** ('From here on, it will probably keep getting hotter!').",
              "Picture yourself standing on a timeline at **NOW**: changes flowing **from the past right up to your feet** use **`〜てくる / 〜てきた`**, while actions and trends heading **from your feet out into the future** use **`〜ていく`**!",
            ],
          },
          {
            type: "examples",
            title: "Time & Direction With 〜てくる & 〜ていく",
            items: [
              {
                jp: "三月になって、ずいぶん暖かくなってきましたね。",
                markup: "{三月|さんがつ}になって、ずいぶん{暖|あたた}かくなってきましたね。",
                en: "Now that it's March, it has gotten quite warm, hasn't it!",
                literal: "March becoming, considerably warm-becoming-came-right.",
                note: "Past-to-present gradual shift → てきた!",
              },
              {
                jp: "あ、雨が降ってきたよ！早く帰ろう。",
                markup: "あ、{雨|あめ}が{降|ふ}ってきたよ！{早|はや}く{帰|かえ}ろう。",
                en: "Oh, it's started raining! Let's hurry home.",
                literal: "Oh, rain falling-came-hey! Quickly return-volitional.",
              },
              {
                jp: "これからも毎日コツコツ続けていきます。",
                markup: "これからも{毎日|まいにち}コツコツ{続|つづ}けていきます。",
                en: "From now on too, I'll keep at it steadily every day.",
                literal: "From-now-on-also every-day steadily continuing-go.",
                note: "Present-into-future ongoing effort → ていく!",
              },
              {
                jp: "ちょっとコンビニでお茶を買ってきますね。",
                markup: "ちょっとコンビニでお{茶|ちゃ}を{買|か}ってきますね。",
                en: "I'll go grab some tea at the convenience store and be right back!",
                literal: "A-bit konbini-at tea buy-and-come-back-right.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Your Time & Habit Compass",
            body: "• **Gradual shift / new ability**: `V(dict/potential/ない) + ようになる` (`話せるようになった`)\n• **Conscious effort / habit**: `V(dict/ない) + ようにする / ようにしている` (`毎日歩くようにしている`)\n• **Past → NOW (or go & return)**: `〜てくる / 〜てきた` (`暖かくなってきた`)\n• **NOW → Future (or move away)**: `〜ていく` (`これからも続けていく`)",
          },
        ],
      },
      {
        id: "inokashira-jogging-triumph",
        heading: "One Month Later: Leo's Morning Jogging Triumph",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika on the sunlit jogging path around Inokashira Pond—where one month of steady effort (`ようにしている`) turns into real progress (`ようになった`, `てきた`, and `ていく`). Notice how effortlessly all three patterns work together when telling any story of personal growth, whether it's fitness, cooking, or mastering Japanese!",
              "Also keep an eye on one awesome stacked combo Leo uses in the scene: **`起きられるようになってきた`** ('I've started becoming able to wake up easily!'). Combining **`ようになる`** with **`〜てきた`** paints a super-natural, modest picture of progress that is *still unfolding right now*—not an overnight miracle, just real momentum building day by day. And remember **`買ってくる`** ('go buy and come back'): whenever you step out briefly to grab coffee, water, or snacks and return right away, `〜てきます` is what every Japanese speaker says as they head out the door!",
              "Putting `ようになる`, `ようにする`, `てくる`, and `ていく` together gives you the complete Japanese toolkit for describing personal growth, seasonal shifts, and long-term goals—both looking back with pride at how far you've come and looking forward with steady momentum every single week.",
            ],
          },
          {
            type: "scene",
            title: "Laps Around Inokashira Pond",
            location: "Inokashira Park · 7:10 a.m. Lakeside Path",
            lines: [
              {
                speaker: "Mika",
                jp: "すごいじゃん、レオ！一か月前はすぐ息が切れていたのに、もう池を一周走れるようになったんだね！",
                markup:
                  "すごいじゃん、レオ！{一|いっ}か{月前|げつまえ}はすぐ{息|いき}が{切|き}れていたのに、もう{池|いけ}を{一周|いっしゅう}{走|はし}れるようになったんだね！",
                en: "You're amazing, Leo! A month ago you were out of breath immediately, yet now you've become able to run a full lap around the pond!",
              },
              {
                speaker: "Leo",
                jp: "うん！夜十二時前に寝るようにしているんだ。そしたら、朝も楽に起きられるようになってきたよ。",
                markup:
                  "うん！{夜十二時前|よるじゅうにじまえ}に{寝|ね}るようにしているんだ。そしたら、{朝|あさ}も{楽|らく}に{起|お}きられるようになってきたよ。",
                en: "Yeah! I've been making a point of sleeping before midnight. Once I did that, I started becoming able to wake up easily in the morning too.",
              },
              {
                speaker: "Mika",
                jp: "えらいっ！あ、だんだん日が昇って暖かくなってきたね。そろそろこはくへ行こうか。",
                markup:
                  "えらいっ！あ、だんだん{日|ひ}が{昇|のぼ}って{暖|あたた}かくなってきたね。そろそろこはくへ{行|い}こうか。",
                en: "So disciplined! Oh, the sun is gradually rising and it's gotten warmer. Shall we head to Kohaku soon?",
              },
              {
                speaker: "Leo",
                jp: "賛成！これからも週に三回は走る習慣を続けていくつもりだよ。",
                markup:
                  "{賛成|さんせい}！これからも{週|しゅう}に{三回|さんかい}は{走|はし}る{習慣|しゅうかん}を{続|つづ}けていくつもりだよ。",
                en: "Agreed! From now on too, I plan to keep up the habit of running at least three times a week.",
              },
            ],
            punchline:
              "Even the park ducks seemed impressed—and Leo didn't even need to sit down on the swan-boat bench once.",
          },
          {
            type: "scene",
            title: "Post-Run Coffee at Kissaten Kohaku",
            location: "Kissaten Kohaku · 8:05 a.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おはよう、二人とも！おっ、レオくん、前より顔色がずっと元気になってきたね。",
                markup:
                  "おはよう、{二人|ふたり}とも！おっ、レオくん、{前|まえ}より{顔色|かおいろ}がずっと{元気|げんき}になってきたね。",
                en: "Morning, you two! Ooh, Leo, you've been looking way more energetic than before!",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！最近は朝ご飯もしっかり食べるようにしています。あ、今日はホットコーヒーをお願いします！",
                markup:
                  "ありがとうございます！{最近|さいきん}は{朝|あさ}ご{飯|はん}もしっかり{食|た}べるようにしています。あ、{今日|きょう}はホットコーヒーをお{願|ねが}いします！",
                en: "Thank you! Lately I've been making sure to eat a solid breakfast too. Oh, today I'll have a hot coffee, please!",
              },
              {
                speaker: "Kenji-san",
                jp: "よし、おいしい一杯を淹れるよ。これからも健康第一でいこうね！",
                markup:
                  "よし、おいしい{一杯|いっぱい}を{淹|い}れるよ。これからも{健康第一|けんこうだいいち}でいこうね！",
                en: "Alright, I'll brew you a great cup. Let's keep putting health first from here on too!",
              },
            ],
            punchline:
              "Look how smoothly Leo stacked 〜ようにしている, 〜ようになってきた, and 〜ていく—real JLPT N4 momentum!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ようになる",
        reading: "〜ようになる",
        meaning: "come to ~, become able to ~ (gradual shift)",
        note: "Negative: Vない + なくなる (stopped doing)",
      },
      {
        word: "〜ようにする",
        reading: "〜ようにする",
        meaning: "make sure to ~, try to ~ (conscious effort)",
        note: "Ongoing habit: 〜ようにしています",
      },
      {
        word: "〜てくる",
        reading: "〜てくる",
        meaning: "come toward speaker; change up to now; go & come back",
        note: "暖かくなってきた = it has gotten warmer",
      },
      {
        word: "〜ていく",
        reading: "〜ていく",
        meaning: "move away; continue/change into the future",
        note: "これからも続けていく = keep continuing from now on",
      },
      {
        word: "習慣",
        reading: "しゅうかん",
        meaning: "habit, custom",
        note: "いい習慣を続ける = keep up a good habit",
      },
      {
        word: "だんだん",
        reading: "だんだん",
        meaning: "gradually, little by little",
        note: "Pairs naturally with 〜てくる and 〜ようになる",
      },
      {
        word: "コツコツ",
        reading: "コツコツ",
        meaning: "steadily, diligently bit by bit",
        note: "Classic Japanese study-effort onomatopoeia!",
      },
      {
        word: "一周",
        reading: "いっしゅう",
        meaning: "one lap, one trip around",
        note: "池を一周走る = run one lap around the pond",
      },
      {
        word: "息が切れる",
        reading: "いきが切れる",
        meaning: "to run out of breath",
        note: "息が切れる (いきがきれる)",
      },
      {
        word: "健康第一",
        reading: "けんこうだいいち",
        meaning: "health comes first",
        note: "Warm four-kanji idiom loved across Japan",
      },
    ],
    miniChecks: [
      {
        id: "l57-check-youninaru",
        prompt: "How do you say 'I became able to read Japanese manga' (読める)?",
        choices: [
          "日本のマンガが読めるようにしました。",
          "日本のマンガが読めるようになりました。",
          "日本のマンガが読むようにしました。",
          "日本のマンガが読めてなりました。",
        ],
        answerIndex: 1,
        explanation: "Gaining a new ability over time uses V(potential) + ようになりました: 読めるようになりました.",
      },
      {
        id: "l57-check-younisuru",
        prompt: "Which sentence means 'I make a conscious effort not to eat late at night'?",
        choices: [
          "夜遅く食べないようにしています。",
          "夜遅く食べないようになりました。",
          "夜遅く食べないように来ます。",
          "夜遅く食べてようにしています。",
        ],
        answerIndex: 0,
        explanation: "Conscious personal habits use V(dictionary / ない) + ようにしています.",
      },
      {
        id: "l57-check-tekuru",
        prompt:
          "You notice it has been gradually getting colder lately. Which sentence captures that past-to-now trend?",
        choices: [
          "最近、だんだん寒くなってきましたね。",
          "最近、だんだん寒くなっていきましたね。",
          "最近、だんだん寒くするようにしましたね。",
          "最近、だんだん寒くなくなりましたね。",
        ],
        answerIndex: 0,
        explanation: "Changes approaching NOW from the past use 〜てくる / 〜てきた: 寒くなってきましたね.",
      },
      {
        id: "l57-check-teiku",
        prompt: "Which sentence means 'From now on too, I will keep studying Japanese'?",
        choices: [
          "これからも日本語を勉強してきます。",
          "これからも日本語を勉強していきます。",
          "これからも日本語を勉強していきました。",
          "これからも日本語を勉強できるようになりました。",
        ],
        answerIndex: 1,
        explanation: "Continuing an action from NOW onward into the future uses 〜ていく: 勉強していきます.",
      },
    ],
    takeaway:
      "Track every kind of personal growth and timeline shift cleanly: use 〜ようになる for gradual changes and newly gained abilities (話せるようになった), 〜ようにする / ようにしている for conscious daily habits and efforts (早く寝るようにしている), 〜てくる for physical motion or trends arriving up to NOW (暖かくなってきた), and 〜ていく for steady efforts continuing out into the future (これからも続けていく) across every season, habit, and personal milestone in Japan.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ようになる, ようにする & てくる/ていく",
        reason: "Inspect how these change engines appear in natural Japanese essays and stories.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Keep potential & て-forms sharp",
        reason: "Fast potential and て-form recall makes ようになる and てくる effortless.",
      },
    ],
  },

  "decisions-koto-ni-suru-naru-n4": {
    slug: "decisions-koto-ni-suru-naru-n4",
    hook: {
      setting:
        "2:30 p.m. · A Kichijōji real-estate office, signing a two-year apartment lease renewal over complimentary barley tea",
      text: "Life is split into two kinds of decisions: the ones **YOU actively make** ('I decided to renew my apartment lease for two more years!'), and the ones **fate, bosses, or rules make for you** ('It's been decided that I'll transfer to the Osaka branch next spring!'). Japanese draws that exact line with two razor-sharp sibling patterns: **`〜ことにする`** (MY personal choice!) vs. **`〜ことになる`** (external outcome, company decision, or official rule!). Plus, you'll unlock a sneaky N4 lookalike you need to separate from N5's `〜たことがある`: **`V(dictionary / ない) + ことがある`** ('There are times when… / Sometimes…').",
    },
    sections: [
      {
        id: "koto-ni-suru-personal-decision",
        heading: "Decisions YOU Make: V(dictionary / ない) + ことにする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember `カレーパンにします` ('I'll decide on curry bread' — Lesson 15)? Now swap a noun for a **verb wrapped in `こと`**, and you get **`V(dictionary / ない) + ことにする`** ('I decide to do / not to do V')!",
              "• **Deciding right now (`〜ことにします`)**: `今日は雨が強いから、家にいることにします` ('The rain is heavy today, so I'll decide to stay home!').\n• **Already decided (`〜ことにしました`)**: `来年も吉祥寺に住み続けることにしました` ('I decided to keep living in Kichijōji next year too!'), `健康のために、毎日コーヒーは二杯までにすることにしました` ('For my health, I decided to limit coffee to two cups a day').\n• **Personal rule / habit (`〜ことにしています`)**: `毎日三十分は日本語を読むことにしています` ('I have made it my personal rule to read Japanese for at least 30 minutes every day!').",
              "Notice the subtle flavor difference between **`〜ようにしている`** (Lesson 57: 'I *try* / make an effort to...') and **`〜ことにしている`** ('I've made it a **firm personal rule** to...'). `ことにしている` has extra backbone—it's a clear policy you set for yourself!",
            ],
          },
          {
            type: "examples",
            title: "Announcing Personal Choices With 〜ことにする",
            items: [
              {
                jp: "今年の夏、富士山に登ることにしました。",
                markup: "{今年|ことし}の{夏|なつ}、{富士山|ふじさん}に{登|のぼ}ることにしました。",
                en: "I decided to climb Mount Fuji this summer.",
                literal: "This-year's summer, Mt. Fuji-to climb-matter-decided.",
              },
              {
                jp: "明日は早いので、今夜はお酒を飲まないことにします。",
                markup: "{明日|あした}は{早|はや}いので、{今夜|こんや}はお{酒|さけ}を{飲|の}まないことにします。",
                en: "Because tomorrow is early, I'll decide not to drink alcohol tonight.",
                literal: "Tomorrow early-because, tonight alcohol drink-not-matter-decide.",
                note: "Negative decision uses V(ない-form) + ことにする.",
              },
              {
                jp: "日曜日は必ず家族に電話することにしています。",
                markup: "{日曜日|にちようび}は{必|かなら}ず{家族|かぞく}に{電話|でんわ}することにしています。",
                en: "I make it a personal rule to always call my family on Sundays.",
                literal: "Sunday as-for, surely family-to call-matter-am-deciding.",
              },
            ],
          },
        ],
      },
      {
        id: "koto-ni-naru-external-decision",
        heading: "Decisions Made by Others, Rules & Fate: 〜ことになる / 〜ことになっている",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now swap `する` for **`なる`**! **`V(dictionary / ない) + ことになる`** means **'It has been decided that ~ / It turned out that ~'**—highlighting that the decision came from a company, a school, a group vote, or circumstances beyond just your solo whim!",
              "• **External outcome (`〜ことになりました`)**: `来月、大阪へ出張することになりました` ('It's been decided that I'll go on a business trip to Osaka next month'), `台風で試合は中止になることになりました` ('It was decided that the match will be canceled due to the typhoon').\n• **Humble personal announcements**: Here is a wonderful Japanese cultural secret! Even when YOU played a big role in a happy decision—like getting married (`来年結婚することになりました` — 'It's been decided that we're getting married next year!') or moving to Japan—Japanese speakers often use **`〜ことになりました`** instead of `ことにしました` because it sounds wonderfully **modest and grateful**, as if destiny and everyone's support brought it about!\n• **Established rules & schedules (`〜ことになっている`)**: **`このアパートではペットを飼ってはいけないことになっています`** ('The rule in this apartment is that you're not allowed to keep pets'), **`会議は毎月一日に開かれることになっています`** ('Meetings are scheduled to be held on the 1st of every month').",
            ],
          },
          {
            type: "pitfall",
            title: "Use 〜ことになっている (Not 〜ことにしている!) for Official Rules & Schedules!",
            wrong: {
              jp: "この図書館では、本は二週間で返すことにしています。",
              markup: "この{図書館|としょかん}では、{本|ほん}は{二週間|にしゅうかん}で{返|かえ}すことにしています。",
              literal: "Sounds like YOU personally invented the library's return policy!",
            },
            right: {
              jp: "この図書館では、本は二週間で返すことになっています。",
              markup: "この{図書館|としょかん}では、{本|ほん}は{二週間|にしゅうかん}で{返|かえ}すことになっています。",
              en: "The rule at this library is that books are returned in two weeks.",
            },
            explanation:
              "Personal rules use 〜ことにしている; institutional rules, laws, and established schedules always use 〜ことになっている.",
          },
        ],
      },
      {
        id: "koto-ga-aru-occasionally",
        heading: "Don't Blink! V(dictionary / ない) + ことがある ('There Are Times When...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 34, you learned **`V(た-form) + ことがある`** ('I have experienced ~ before': `北海道へ行ったことがある`). Now watch what happens when you swap the **`た`-form** for the **plain DICTIONARY form** (or **`ない`-form**) right before `ことがある`!",
              "**`V(dictionary / ない) + ことがあります`** completely changes meaning to **'There are times when ~ / Sometimes ~ happens!'**\n• **`たまに朝ご飯を食べないことがあります`** ('There are times when I don't eat breakfast' / 'Occasionally I skip breakfast.')\n• **`仕事が忙しくて、終電を逃すことがあります`** ('Sometimes work is busy and I miss the last train.')\n• **`この電車は雨の日に遅れることがあります`** ('This train occasionally gets delayed on rainy days.')",
              "Compare the two side by side so they NEVER blur:\n• **`納豆を食べたことがあります`** (`た`-form) = 'I have eaten natto before (life experience).'\n• **`たまに納豆を食べることがあります`** (`dictionary` form) = 'There are times when I eat natto (occasional habit!).'",
            ],
          },
          {
            type: "examples",
            title: "Comparing ことになる, ことになっている & V(dict) + ことがある",
            items: [
              {
                jp: "来年から新しいプロジェクトを担当することになりました。",
                markup: "{来年|らいねん}から{新|あたら}しいプロジェクトを{担当|たんとう}することになりました。",
                en: "It's been decided that I'll be in charge of a new project starting next year.",
                literal: "Next-year-from new project handle-matter-became.",
              },
              {
                jp: "この部屋では靴を脱ぐことになっています。",
                markup: "この{部屋|へや}では{靴|くつ}を{脱|ぬ}ぐことになっています。",
                en: "The rule in this room is to take off your shoes.",
                literal: "This room-in shoes take-off-matter-is-set.",
              },
              {
                jp: "週末は昼まで寝ていることがあります。",
                markup: "{週末|しゅうまつ}は{昼|ひる}まで{寝|ね}ていることがあります。",
                en: "On weekends, there are times when I sleep in until noon.",
                literal: "Weekend as-for, noon-until sleeping-times exist.",
                note: "Non-past + ことがある = 'there are times when ~ / occasionally.'",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three こと Powerhouses Side by Side",
            body: "• **Personal choice / rule**: `V(dict/ない) + ことにする / ことにしている`\n• **External decision / official rule**: `V(dict/ない) + ことになる / ことになっている`\n• **Occasional event**: `V(dict/ない) + ことがある` (vs. `Vた + ことがある` = past life experience!)",
          },
        ],
      },
      {
        id: "lease-renewal-and-cafe-chat",
        heading: "Renewing the Lease & Celebrating Good News",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit across from Leo's friendly Kichijōji real-estate agent as he renews his lease—and then brings the happy news back to Kissaten Kohaku, weaving `ことにする`, `ことになる`, `ことになっている`, and `ことがある` together effortlessly.",
              "Pay special attention to the subtle cultural warmth behind Mika's announcement: **`新しい雑誌のチームに入ることになったんだ！`** ('It's been decided that I'm joining a new magazine team!'). Even though Mika probably worked hard and even applied for that spot herself, framing it with **`〜ことになった`** sounds humble, grateful, and natural in Japanese—whereas `入ることにした` would sound like she unilaterally walked in and assigned herself to the team! Meanwhile, Leo's **`ここで頑張ることにしました`** ('I decided to keep going here') uses `ことにした` cleanly because renewing his own apartment lease is 100% his personal choice.",
              "And remember our quick visual check for **`ことがある`**: **`Vた + ことがある`** = past life experience ('I have done X before'), while **`V(dictionary / ない) + ことがある`** = occasional frequency ('There are times when X happens'). One verb tense, two completely distinct N5/N4 superpowers! Notice too how smoothly you can combine **`ことになる`** with **`〜ています`** (`ことになっている`) whenever you explain neighborhood garbage schedules, apartment policies, or office norms to a visiting friend—it signals clearly that the rule is already established by the community rather than invented by you on the spot.",
            ],
          },
          {
            type: "scene",
            title: "Signing the Apartment Lease Renewal",
            location: "Kichijōji Real-Estate Office · 2:35 p.m.",
            lines: [
              {
                speaker: "Agent",
                jp: "レオさん、更新の手続きですね！あと二年間、今の部屋に住み続けることにしたんですね。",
                markup:
                  "レオさん、{更新|こうしん}の{手続|てつづ}きですね！あと{二年間|にねんかん}、{今|いま}の{部屋|へや}に{住|す}み{続|つづ}けることにしたんですね。",
                en: "Leo, it's the renewal paperwork! So you decided to keep living in your current apartment for two more years.",
              },
              {
                speaker: "Leo",
                jp: "はい！吉祥寺がとても気に入ったので、ここで頑張ることにしました。あ、ゴミ出しのルールは変わりましたか。",
                markup:
                  "はい！{吉祥寺|きちじょうじ}がとても{気|き}に{入|い}ったので、ここで{頑張|がんば}ることにしました。あ、ゴミ{出|だ}しのルールは{変|か}わりましたか。",
                en: "Yes! I've grown really fond of Kichijōji, so I decided to keep going here. Oh, have the trash rules changed?",
              },
              {
                speaker: "Agent",
                jp: "変わりませんよ。燃えるゴミは火曜と金曜の朝八時までに出すことになっています。",
                markup:
                  "{変|か}わりませんよ。{燃|も}えるゴミは{火曜|かよう}と{金曜|きんよう}の{朝八時|あさはちじ}までに{出|だ}すことになっています。",
                en: "They haven't changed. Burnable trash is set to be put out by 8:00 a.m. on Tuesdays and Fridays.",
              },
              {
                speaker: "Leo",
                jp: "わかりました！たまに寝坊して慌てることがあるので、前の晩に準備しておくことにします！",
                markup:
                  "わかりました！たまに{寝坊|ねぼう}して{慌|あわ}てることがあるので、{前|まえ}の{晩|ばん}に{準備|じゅんび}しておくことにします！",
                en: "Got it! There are times when I oversleep and rush, so I'll make it my plan to prep it the night before!",
              },
            ],
            punchline: "Leo stamped his hanko seal cleanly—officially a Kichijōji resident for two more years!",
          },
          {
            type: "scene",
            title: "Sharing Big Work News at Kissaten Kohaku",
            location: "Kissaten Kohaku · 5:15 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、実は私、来月から新しい雑誌のチームに入ることになったんだ！",
                markup:
                  "レオ、{実|じつ}は{私|わたし}、{来月|らいげつ}から{新|あたら}しい{雑誌|ざっし}のチームに{入|はい}ることになったんだ！",
                en: "Leo, actually, it's been decided that I'm joining a new magazine team starting next month!",
              },
              {
                speaker: "Leo",
                jp: "わあ、おめでとう！すごく大きなチャンスだね！週末に仕事が入ることもあるの？",
                markup:
                  "わあ、おめでとう！すごく{大|おお}きなチャンスだね！{週末|しゅうまつ}に{仕事|しごと}が{入|はい}ることもあるの？",
                en: "Whoa, congrats! That's a huge opportunity! Are there times when work comes up on weekends too?",
              },
              {
                speaker: "Mika",
                jp: "締切の前はときどき残業することもあるけど、基本は土日休みだよ。今日はお祝いにケーキを食べることにしよう！",
                markup:
                  "{締切|しめきり}の{前|まえ}はときどき{残業|ざんぎょう}することもあるけど、{基本|きほん}は{土日|どにち}{休|やす}みだよ。{今日|きょう}はお{祝|いわ}いにケーキを{食|た}べることにしよう！",
                en: "Before deadlines there are times I work overtime, but basically weekends are off. Today let's decide to eat cake to celebrate!",
              },
            ],
            punchline:
              "Kenji-san brought out two slices of strawberry shortcake—celebrating both Mika's promotion and Leo's brand-new two-year lease.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ことにする",
        reading: "〜ことにする",
        meaning: "decide to ~ (personal choice)",
        note: "Personal rule: 〜ことにしています",
      },
      {
        word: "〜ことになる",
        reading: "〜ことになる",
        meaning: "it is decided that ~ (external / humble)",
        note: "Official rule or schedule: 〜ことになっている",
      },
      {
        word: "V(dict/ない) + ことがある",
        reading: "〜ことがある",
        meaning: "there are times when ~, occasionally ~",
        note: "Contrast with Vた + ことがある (past experience!)",
      },
      {
        word: "更新",
        reading: "こうしん",
        meaning: "renewal (lease, license, membership)",
        note: "契約の更新 = contract renewal",
      },
      {
        word: "手続き",
        reading: "てつづき",
        meaning: "procedure, paperwork",
        note: "手続きをする = complete paperwork",
      },
      { word: "担当する", reading: "たんとうする", meaning: "to be in charge of", note: "プロジェクトを担当する" },
      { word: "寝坊する", reading: "ねぼうする", meaning: "to oversleep", note: "たまに寝坊することがある" },
      {
        word: "慌てる",
        reading: "あわてる",
        meaning: "to rush, get flustered",
        note: "Ichidan verb → 慌てて / 慌てないで",
      },
      { word: "締切", reading: "しめきり", meaning: "deadline", note: "締切の前 = before the deadline" },
      { word: "残業", reading: "ざんぎょう", meaning: "overtime work", note: "残業する = work overtime" },
    ],
    miniChecks: [
      {
        id: "l58-check-kotonisuru",
        prompt: "You made a personal decision to drink less soda this month. Which sentence fits best?",
        choices: [
          "今月はジュースをあまり飲まないことにしました。",
          "今月はジュースをあまり飲まないことになりました。",
          "今月はジュースをあまり飲まなかったことにしました。",
          "今月はジュースをあまり飲まないことがあります。",
        ],
        answerIndex: 0,
        explanation: "A personal choice you made yourself uses V(dictionary / ない) + ことにしました.",
      },
      {
        id: "l58-check-rule",
        prompt:
          "How do you explain a company policy: 'The rule at this office is to wear an ID badge' (IDカードをつける)?",
        choices: [
          "この会社ではIDカードをつけることにしています。",
          "この会社ではIDカードをつけることになっています。",
          "この会社ではIDカードをつけたことがあります。",
          "この会社ではIDカードをつけるつもりです。",
        ],
        answerIndex: 1,
        explanation: "Institutional rules and set policies always use 〜ことになっています.",
      },
      {
        id: "l58-check-kotogaaru-dict",
        prompt: "What does このバスは雨の日に遅れることがあります mean?",
        choices: [
          "This bus was late once ten years ago.",
          "There are times when this bus is delayed on rainy days.",
          "This bus decided to be late on rainy days.",
          "This bus can be late on rainy days.",
        ],
        answerIndex: 1,
        explanation: "Plain dictionary form (遅れる) + ことがあります means 'There are times when ~ / occasionally ~.'",
      },
      {
        id: "l58-check-kotoninaru",
        prompt: "Your company transferred you to Nagoya next spring. How do you announce it naturally?",
        choices: [
          "来年の春、名古屋へ転勤することになりました。",
          "来年の春、名古屋へ転勤することにしました。",
          "来年の春、名古屋へ転勤したことがあります。",
          "来年の春、名古屋へ転勤するようにしました。",
        ],
        answerIndex: 0,
        explanation: "External decisions made by a company or organization use 〜ことになりました.",
      },
    ],
    takeaway:
      "Separate personal choices from external outcomes cleanly: use V(dictionary / ない) + ことにする / ことにしている for your own decisions and firm personal rules, use 〜ことになる / ことになっている for company decisions, official apartment or workplace policies, and humble big-life announcements, and use V(dictionary / ない) + ことがある for 'there are times when / occasionally' (always keeping it distinct from Vた + ことがある for past life experiences so neither pattern ever blurs together in conversation, apartment lease renewals, workplace announcements, daily neighborhood rules, or official JLPT N4 grammar exams in Japan).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ことにする, ことになる & ことがある",
        reason: "See how dictionary form vs. た-form shifts the meaning of ことがある.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Review office & daily-life N4 vocabulary",
        reason: "Practice readings for 更新, 手続き, 担当, 締切, and 残業.",
      },
    ],
  },

  "starting-continuing-finishing": {
    slug: "starting-continuing-finishing",
    hook: {
      setting: "4:50 p.m. · Walking down Kichijōji's Nakamichi-dōri as the sky suddenly opens up without warning",
      text: "One second Leo is admiring a ceramic coffee mug in a shop window; the next second, big fat raindrops *suddenly burst out of nowhere* (**`雨が降り出した！`**). Back inside Kissaten Kohaku, he opens his N4 workbook (**`勉強し始める`**), keeps reading steadily for an hour (**`読み続ける`**), and finally finishes the whole chapter (**`読み終わる`**)! Japanese tracks the exact **lifecycle of any action**—gradual start, sudden burst, ongoing persistence, and complete finish—simply by snapping **four tiny helper verbs** directly onto any verb's **`ます`-stem**: **`始める`**, **`出す`**, **`続ける`**, and **`終わる`**.",
    },
    sections: [
      {
        id: "hajimeru-vs-dasu",
        heading: "Starting Gradually (〜始める) vs. Bursting Out Suddenly (〜出す)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both **`V(ます-stem) + 始める (はじめる)`** and **`V(ます-stem) + 出す (だす)`** mean **'to begin / start doing V'**, yet they paint completely different movies in your head!",
              "1. **`〜始める`** (Ichidan verb) = **normal, intentional, or gradual start**!\n   • `去年の春から日本語を勉強し始めました` ('I started studying Japanese last spring.')\n   • `公園の桜が咲き始めました` ('The park cherry blossoms have begun to bloom.')\n   • `そろそろ晩ご飯を作り始めよう` ('Let's start making dinner soon.')\n2. **`〜出す`** (Godan `す` verb) = **SUDDEN, unexpected, or impulsive burst!**\n   • **`急に雨が降り出しました！`** ('It suddenly started pouring rain!')\n   • **`赤ちゃんが急に泣き出した`** ('The baby suddenly burst out crying!')\n   • **`その冗談を聞いて、みんな笑い出した！`** ('Hearing that joke, everyone burst out laughing!')\n   • **`もちが急に走り出した！`** ('Mochi suddenly bolted off running!')",
              "Hear the contrast? You would *never* say `日本語を勉強し出した` for a planned study goal (use `勉強し始めた`!), while `急に笑い出した` ('burst out laughing!') and `雨が降り出した` ('rain suddenly broke out!') capture surprise and energy that `始める` simply can't match! *(Bonus: `〜出す` also keeps its literal 'outward' meaning in compounds like `取り出す` 'take out' and `思い出す` 'recall / pull a memory out'!)*",
            ],
          },
          {
            type: "examples",
            title: "Gradual Starts (〜始める) vs. Sudden Bursts (〜出す)",
            items: [
              {
                jp: "先月からピアノを習い始めました。",
                markup: "{先月|せんげつ}からピアノを{習|なら}い{始|はじ}めました。",
                en: "I started taking piano lessons last month.",
                literal: "Last-month-from piano learn-began.",
                note: "Planned, intentional start → 始める.",
              },
              {
                jp: "家を出た途端に、雨が降り出しました。",
                markup: "{家|いえ}を{出|で}た{途端|とたん}に、{雨|あめ}が{降|ふ}り{出|だ}しました。",
                en: "The moment I left the house, it suddenly started raining!",
                literal: "House left-moment-at, rain fall-burst-out.",
                note: "Sudden unexpected start → 出す!",
              },
              {
                jp: "レオの面白い話を聞いて、みんな笑い出しました。",
                markup: "レオの{面白|おもしろ}い{話|はなし}を{聞|き}いて、みんな{笑|わら}い{出|だ}しました。",
                en: "Hearing Leo's funny story, everyone burst out laughing.",
                literal: "Leo's funny story hearing, everyone laugh-burst-out.",
              },
              {
                jp: "やっと紅葉が赤くなり始めましたね。",
                markup: "やっと{紅葉|こうよう}が{赤|あか}くなり{始|はじ}めましたね。",
                en: "The autumn leaves have finally begun to turn red, haven't they!",
                literal: "At-last autumn-leaves red-become-began-right.",
              },
            ],
          },
        ],
      },
      {
        id: "tsuzukeru-continuing",
        heading: "Keeping It Going: V(ます-stem) + 続ける (つづける)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once an action is rolling, how do you say **'keep doing V / continue V-ing'** without stopping? Snap **`続ける`** (Ichidan verb) straight onto the **`ます`-stem**:",
              "• **`雨が三日間降り続けています`** ('It has kept raining for three straight days!')\n• **`これからも日本語を勉強し続けたいです`** ('I want to keep studying Japanese from now on too!')\n• **`一時間ずっと歩き続けました`** ('I kept walking nonstop for an hour!')\n• **`どんなに難しくても、諦めずに挑戦し続けます`** ('No matter how hard it is, I'll keep challenging myself without giving up!')",
              "Notice that **`〜続ける`** works smoothly for BOTH **continuous nonstop action** (`三時間走り続けた` — ran for 3 hours straight) AND **long-term persistent habits** (`五年間日記を書き続けている` — have kept writing a diary for five years!).",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put て-Form or Dictionary Form Before 始める・続ける・終わる・出す!",
            wrong: {
              jp: "本を読んで終わりました。雨が降る出しました。",
              markup: "{本|ほん}を{読|よ}んで{終|お}わりました。{雨|あめ}が{降|ふ}る{出|だ}しました。",
              literal: "Phase helpers attach ONLY to the ます-stem (never て-form or dictionary form).",
            },
            right: {
              jp: "本を読み終わりました。雨が降り出しました。",
              markup: "{本|ほん}を{読|よ}み{終|お}わりました。{雨|あめ}が{降|ふ}り{出|だ}しました。",
              en: "I finished reading the book. It suddenly started raining.",
            },
            explanation:
              "All four phase helpers (始める, 出す, 続ける, 終わる) snap directly onto the verb's ます-stem: 読み終わる, 降り出す, 勉強し始める, 歩き続ける.",
          },
        ],
      },
      {
        id: "owaru-finishing-completely",
        heading: "Crossing the Finish Line: V(ます-stem) + 終わる (おわる)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, when an action crosses the finish line completely—the book is read, the dinner is eaten, the report is written—snap **`終わる`** (Godan `る` verb) onto the **`ます`-stem**:",
              "• **`やっとレポートを書き終わりました！`** ('I finally finished writing the report!')\n• **`その本を読み終わったら、貸してくれませんか`** ('Once you finish reading that book, could you lend it to me?')\n• **`ご飯を食べ終わってから、お皿を片づけましょう`** ('After finishing eating, let's clear the plates!')",
              "Quick comparison with Lesson 54's **`〜てしまう`**: **`全部食べ終わりました`** neutrally and proudly reports completing the task ('I finished eating'), while **`全部食べてしまいました`** adds an emotional punch ('I ended up eating the whole thing!'). Both are super handy—and **`〜終わる`** pairs like a dream with `〜たら` (`書き終わったら`) and `〜てから` (`食べ終わってから`)!",
            ],
          },
          {
            type: "examples",
            title: "Persisting (〜続ける) & Finishing (〜終わる) in Daily Life",
            items: [
              {
                jp: "朝からずっと雨が降り続けています。",
                markup: "{朝|あさ}からずっと{雨|あめ}が{降|ふ}り{続|つづ}けています。",
                en: "It has kept raining nonstop since morning.",
                literal: "Morning-from continuously rain fall-continuing-is.",
              },
              {
                jp: "この小説を読み終わったら、感想を教えてね！",
                markup: "この{小説|しょうせつ}を{読|よ}み{終|お}わったら、{感想|かんそう}を{教|おし}えてね！",
                en: "Once you finish reading this novel, tell me your impressions!",
                literal: "This novel read-finish-once, impressions tell-me-right!",
              },
              {
                jp: "宿題をやり終わってから、ゲームをしましょう。",
                markup: "{宿題|しゅくだい}をやり{終|お}わってから、ゲームをしましょう。",
                en: "Let's play video games after finishing our homework.",
                literal: "Homework do-finishing-after, game let's-do.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Four-Stage Action Lifecycle (All on ます-Stem!)",
            body: "• **Gradual / planned start**: `Vます + 始める` (`勉強し始める`)\n• **Sudden burst**: `Vます + 出す` (`雨が降り出す`, `笑い出す`)\n• **Keep going**: `Vます + 続ける` (`降り続ける`, `歩き続ける`)\n• **Finish completely**: `Vます + 終わる` (`読み終わる`, `書き終わる`)",
          },
        ],
      },
      {
        id: "sudden-storm-on-nakamichi",
        heading: "Sudden Rainstorm & Finishing the Chapter at Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dash out of a sudden Kichijōji rainstorm with Leo and Mika into the warmth of Kissaten Kohaku—watching all four phase helpers (`降り出す`, `降り続ける`, `読み始める`, `読み終わる`) narrate a cozy rainy afternoon.",
              "Before you dash inside, catch two extra everyday tips that make compound phase verbs feel completely natural! First, notice how **each helper brings its own verb group** to the finished compound: **`始める`** and **`続ける`** are Ichidan verbs (`始めます / 始めた`, `続けます / 続けた`), while **`出す`** and **`終わる`** are Godan verbs (`出します / 出した`, `終わります / 終わった`). That means the original verb's group no longer matters once you snap the helper onto its `ます`-stem—only the final helper conjugates!",
              "Second, check what happens with **`する`-verbs** like `勉強する` ('study') or `掃除する` ('clean'): simply take the `ます`-stem `し` and snap the helper right on (`勉強し始める`, `勉強し続ける`, `掃除し終わる`). You will even hear native speakers use `〜始める`, `〜続ける`, and `〜終わる` with nouns directly (`勉強を始める`, `食事を続ける`), yet snapping them onto the verb's `ます`-stem lets you describe *any* action—from `泣き出す` ('burst out crying') to `食べ終わる` ('finish eating')—in one sleek, unforgettable word!",
              "One more fun nuance for **`〜出す`**: besides sudden weather (`降り出す`, `吹き出す` 'wind starts blowing') and sudden emotions (`笑い出す`, `泣き出す`), Japanese speakers also use it when someone suddenly bolts into motion—like `犬が急に走り出した！` ('The dog suddenly took off running!'). Whenever a scene shifts from calm to sudden motion in a single heartbeat, `Vます + 出す` is your cinematic zoom lens.",
              "You can even stack these phase helpers cleanly with other N4 patterns you've already mastered! Say **`読み始めたばかりです`** ('I just started reading it!'), **`降り続けそうです`** ('It looks like it'll keep raining!'), or **`書き終わらないといけません`** ('I have to finish writing it!'). Because every compound phase verb behaves like a regular verb of its final helper (`始める/続ける` = Ichidan; `出す/終わる` = Godan), they snap right into potential forms, `〜たら`, `〜てしまう`, and `〜ている` with zero irregular surprises—giving your storytelling real rhythm from the opening spark to the final period.",
            ],
          },
          {
            type: "examples",
            title: "Stacking Phase Verbs With Other N4 Patterns",
            items: [
              {
                jp: "この小説は昨日読み始めたばかりです。",
                markup: "この{小説|しょうせつ}は{昨日|きのう}{読|よ}み{始|はじ}めたばかりです。",
                en: "I just started reading this novel yesterday.",
                literal: "This novel as-for, yesterday read-began-just is.",
              },
              {
                jp: "急にお腹が痛くなって、途中で歩き続けられなくなりました。",
                markup:
                  "{急|きゅう}にお{腹|なか}が{痛|いた}くなって、{途中|とちゅう}で{歩|ある}き{続|つづ}けられなくなりました。",
                en: "My stomach suddenly hurt, and halfway through I became unable to keep walking.",
                literal: "Suddenly stomach hurting, halfway walk-continue-cannot-became.",
              },
            ],
          },
          {
            type: "scene",
            title: "Dashing Out of a Sudden Cloudburst",
            location: "Nakamichi-dōri · Sprinting to Kissaten Kohaku",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ！急に雨が降り出したよ！さっきまであんなに晴れていたのに！",
                markup:
                  "うわっ！{急|きゅう}に{雨|あめ}が{降|ふ}り{出|だ}したよ！さっきまであんなに{晴|は}れていたのに！",
                en: "Whoa! It suddenly started raining! Even though it was so sunny a second ago!",
              },
              {
                speaker: "Mika",
                jp: "きゃあ、走ろう！このまま夕方まで降り続けそうだね。こはくで雨宿りしよう！",
                markup:
                  "きゃあ、{走|はし}ろう！このまま{夕方|ゆうがた}まで{降|ふ}り{続|つづ}けそうだね。こはくで{雨宿|あまやど}りしよう！",
                en: "Eek, let's run! It looks like it'll keep raining like this until evening. Let's take shelter from the rain at Kohaku!",
              },
              {
                speaker: "Kenji-san (as they burst in)",
                jp: "ははは、二人ともすごい勢いで飛び込んできたね！ほら、温かいお茶を飲んで落ち着きなさい。",
                markup:
                  "ははは、{二人|ふたり}ともすごい{勢|いきお}いで{飛|と}び{込|こ}んできたね！ほら、{温|あたた}かいお{茶|ちゃ}を{飲|の}んで{落|お}ち{着|つ}きなさい。",
                en: "Hahaha, you two burst in with some serious momentum! Here, drink some hot tea and catch your breath.",
              },
            ],
            punchline:
              "Mochi stared at their dripping sneakers and immediately burst out laughing—well, as close to laughing as a dignified calico cat gets.",
          },
          {
            type: "scene",
            title: "Finishing a Whole Chapter Over Hot Tea",
            location: "Kissaten Kohaku · Cozy Rainy Window Table",
            lines: [
              {
                speaker: "Mika",
                jp: "あ、レオ、こないだ買った日本語の小説、もう読み始めた？",
                markup:
                  "あ、レオ、こないだ{買|か}った{日本語|にほんご}の{小説|しょうせつ}、もう{読|よ}み{始|はじ}めた？",
                en: "Oh, Leo, have you already started reading that Japanese novel you bought the other day?",
              },
              {
                speaker: "Leo",
                jp: "うん！一週間前から読み始めて、今ちょうど第一章を読み終わったところだよ！",
                markup:
                  "うん！{一週間前|いっしゅうかんまえ}から{読|よ}み{始|はじ}めて、{今|いま}ちょうど{第一章|だいいっしょう}を{読|よ}み{終|お}わったところだよ！",
                en: "Yep! I started reading it a week ago, and right now I just finished Chapter 1!",
              },
              {
                speaker: "Mika",
                jp: "すごい！わからない単語があっても、途中で諦めないで読み続けるのが大事だよね。",
                markup:
                  "すごい！わからない{単語|たんご}があっても、{途中|とちゅう}で{諦|あきら}めないで{読|よ}み{続|つづ}けるのが{大事|だいじ}だよね。",
                en: "Awesome! Even if there are unfamiliar words, keeping on reading without giving up halfway is what matters, right!",
              },
            ],
            punchline:
              "By the time the rain finally stopped, Leo was already halfway through Chapter 2—and had every phase verb locked in.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜始める",
        reading: "〜はじめる",
        meaning: "to begin, start doing ~ (gradual / planned)",
        note: "V(ます-stem) + 始める (Ichidan)",
      },
      {
        word: "〜出す",
        reading: "〜だす",
        meaning: "to suddenly burst out doing ~",
        note: "V(ます-stem) + 出す (Godan す): 降り出す, 笑い出す, 泣き出す",
      },
      {
        word: "〜続ける",
        reading: "〜つづける",
        meaning: "to keep doing ~, continue ~ing",
        note: "V(ます-stem) + 続ける (Ichidan)",
      },
      {
        word: "〜終わる",
        reading: "〜おわる",
        meaning: "to finish doing ~ completely",
        note: "V(ます-stem) + 終わる (Godan る)",
      },
      { word: "雨宿り", reading: "あまやどり", meaning: "taking shelter from the rain", note: "喫茶店で雨宿りする" },
      {
        word: "感想",
        reading: "かんそう",
        meaning: "impressions, thoughts (after reading/watching)",
        note: "感想を教えて = Tell me what you thought!",
      },
      { word: "第一章", reading: "だいいっしょう", meaning: "Chapter 1", note: "章 (しょう) = chapter" },
      {
        word: "途中",
        reading: "とちゅう",
        meaning: "halfway, on the way, in the middle of",
        note: "途中で諦めないで = Don't give up halfway",
      },
      {
        word: "咲く",
        reading: "さく",
        meaning: "to bloom",
        note: "桜が咲き始めました = Cherry blossoms started blooming",
      },
      {
        word: "勢い",
        reading: "いきおい",
        meaning: "momentum, force, vigor",
        note: "すごい勢いで = with great momentum",
      },
    ],
    miniChecks: [
      {
        id: "l59-check-dasu",
        prompt:
          "While walking outside, big raindrops suddenly start falling out of nowhere. Which verb captures that sudden burst best?",
        choices: ["雨が降り終わりました。", "雨が降り出しました！", "雨が降る出しました！", "雨が降って出しました！"],
        answerIndex: 1,
        explanation: "Sudden, unexpected starts take V(ます-stem) + 出す → 降り出しました!",
      },
      {
        id: "l59-check-hajimeru",
        prompt: "You intentionally started studying Japanese six months ago. Which sentence is most natural?",
        choices: [
          "半年前に日本語を勉強し出しました。",
          "半年前に日本語を勉強し始めました。",
          "半年前に日本語を勉強して始めました。",
          "半年前に日本語を勉強する始めました。",
        ],
        answerIndex: 1,
        explanation: "Intentional, planned starts take V(ます-stem) + 始める → 勉強し始めました.",
      },
      {
        id: "l59-check-tsuzukeru",
        prompt: "How do you say 'I kept walking (歩く) for two hours'?",
        choices: [
          "二時間歩くて続けました。",
          "二時間歩く続けました。",
          "二時間歩き続けました。",
          "二時間歩いた続けました。",
        ],
        answerIndex: 2,
        explanation: "Attach 続ける directly to the ます-stem (歩き + 続ける → 歩き続けました).",
      },
      {
        id: "l59-check-owaru",
        prompt: "How do you say 'Once I finish writing (書く) this email, I'll head home'?",
        choices: [
          "このメールを書き終わったら、帰ります。",
          "このメールを書いて終わったら、帰ります。",
          "このメールを書く終わったら、帰ります。",
          "このメールを書いた終わったら、帰ります。",
        ],
        answerIndex: 0,
        explanation: "Attach 終わる directly to the ます-stem (書き + 終わる → 書き終わったら).",
      },
    ],
    takeaway:
      "Snap four compact phase helpers directly onto any verb's ます-stem to track an action cleanly from opening spark to finish line: 〜始める for planned or gradual starts (勉強し始める, 咲き始める), 〜出す for sudden unexpected bursts of weather, emotion, or motion (降り出す, 笑い出す, 走り出す), 〜続ける for nonstop or long-term persistence (降り続ける, 読み続ける), and 〜終わる for crossing the finish line completely (読み終わる, 書き終わる)—remembering that only the final helper verb conjugates across polite, plain, potential, and conditional forms whenever you narrate stories, weather, sudden bursts, or daily study goals across Japan—making every single narrative flow smoothly from the very first spark to the finish line—whether you are narrating a sudden Tokyo cloudburst, a long study streak, or finishing your first Japanese novel.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill ます-stems for compound verbs",
        reason: "Instant ます-stem recall lets you snap on 始める, 出す, 続ける, and 終わる seamlessly.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect compound phase verbs in text",
        reason: "See how phase helpers appear in Japanese stories and weather reports.",
      },
    ],
  },

  "timing-tokoro-bakari-madeni": {
    slug: "timing-tokoro-bakari-madeni",
    hook: {
      setting:
        "4:42 p.m. · Leo's entryway, shoelaces half-tied, racing to beat the 5:00 p.m. post-office cutoff when his phone buzzes",
      text: "Mika calls right as Leo's hand touches the doorknob: 'Hey, are you free?' Leo laughs breathlessly: 'I'm literally **about to walk out the door** (`出るところ`)! I have to mail a package **by 5:00 p.m.** (`五時までに`)—and I **just finished** wrapping it thirty seconds ago (`包んだばかり`)!' Notice how laser-sharp Japanese time markers become at JLPT N4: **`ところ`** zooms into the exact split-second of an action (about to / right in the middle / literally just finished), **`〜たばかり`** captures that warm *'it still feels brand-new/recent'* feeling, and **`までに`** draws a hard deadline ('by 5:00') that you must NEVER mix up with N5's **`まで`** ('until 5:00')!",
    },
    sections: [
      {
        id: "precision-tokoro",
        heading: "Split-Second Timing: 〜ところだ, 〜ているところだ & 〜たところだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Literally, **`ところ (所)`** means 'place / spot.' Put a verb right in front of **`ところです`** and it points to the **exact spot in time** where the action sits right this second! Watch how changing ONLY the verb form shifts the camera across three split-second frames:",
              "1. **`V(dictionary) + ところです`** = **Just about to do V!**\n   • **`今、家を出るところです`** ('I'm literally just about to leave the house!')\n   • **`これから晩ご飯を食べるところです`** ('We're just about to eat dinner!')\n2. **`Vている + ところです`** = **Right in the middle of doing V!**\n   • **`今、レポートを書いているところです`** ('I'm right in the middle of writing the report!')\n   • **`ちょうどコーヒーを淹れているところだよ`** ('I'm right in the middle of brewing coffee!')\n3. **`Vた + ところです`** = **Literally JUST finished V (seconds/minutes ago)!**\n   • **`今、駅に着いたところです`** ('I literally just arrived at the station!')\n   • **`さっき仕事が終わったところです`** ('Work literally just finished a moment ago!')",
              "Notice how naturally **`今`** ('right now'), **`ちょうど`** ('just / right at'), **`これから`** ('from now'), and **`さっき`** ('just a moment ago') team up with **`〜ところです`** to make your timing crystal-clear!",
            ],
          },
          {
            type: "examples",
            title: "Zooming Into the Exact Moment With 〜ところです",
            items: [
              {
                jp: "すみません、今ちょうど昼ご飯を食べるところです。",
                markup: "すみません、{今|いま}ちょうど{昼|ひる}ご{飯|はん}を{食|た}べるところです。",
                en: "Sorry, I'm literally just about to eat lunch right now.",
                literal: "Excuse-me, now just lunch eat-spot is.",
              },
              {
                jp: "今、部長にメールを送っているところです。",
                markup: "{今|いま}、{部長|ぶちょう}にメールを{送|おく}っているところです。",
                en: "I'm right in the middle of sending an email to Buchō.",
                literal: "Now, manager-to email sending-spot is.",
              },
              {
                jp: "あ、電車が今出たところですよ！次の電車を待ちましょう。",
                markup:
                  "あ、{電車|でんしゃ}が{今|いま}{出|で}たところですよ！{次|つぎ}の{電車|でんしゃ}を{待|ま}ちましょう。",
                en: "Oh, the train literally just left! Let's wait for the next one.",
                literal: "Oh, train now left-spot is-you-know!",
              },
              {
                jp: "さっき帰ってきたところだから、まだコートを着ています。",
                markup: "さっき{帰|かえ}ってきたところだから、まだコートを{着|き}ています。",
                en: "I literally just got home a moment ago, so I'm still wearing my coat.",
                literal: "Just-now returned-spot-because, still coat wearing.",
              },
            ],
          },
        ],
      },
      {
        id: "feels-recent-ta-bakari",
        heading: "Feels Brand-New & Recent: 〜たばかり (vs. 〜たところ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Wait—if **`〜たところ`** means 'just finished,' what is **`V(た-form) + ばかり`** ('just did ~')? Here is one of JLPT N4's favorite, cleanest distinctions:",
              "• **`〜たところ`** is **OBJECTIVE stopwatch time**—literally seconds or a couple minutes ago (`今着いたところ` — I arrived 10 seconds ago!). You CANNOT say `先月日本へ来たところ` for something a month ago!\n• **`〜たばかり`** is **SUBJECTIVE emotional time**—it feels recent *in your heart*, whether it happened 2 minutes ago OR 3 months ago! **`先月日本へ来たばかりです`** ('I *just* came to Japan last month!'), **`去年結婚したばかりです`** ('They *just* got married last year!'), **`買ったばかりのスマホを落とした！`** ('I dropped the smartphone I *just* bought!').",
              "Bonus grammar note: because `ばかり` acts like a noun/な-adjective, when placing **`〜たばかり`** before a noun, connect with **`の`**: **`届いたばかりの荷物`** ('a package that just arrived'), **`焼きたてのパン` / `買ったばかりの靴`** ('shoes I just bought').",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜たところ for Events Weeks or Months Ago!",
            wrong: {
              jp: "先月、この会社に入ったところです。",
              markup: "{先月|せんげつ}、この{会社|かいしゃ}に{入|はい}ったところです。",
              literal: "たところ is strictly for moments seconds/minutes ago, not last month.",
            },
            right: {
              jp: "先月、この会社に入ったばかりです。",
              markup: "{先月|せんげつ}、この{会社|かいしゃ}に{入|はい}ったばかりです。",
              en: "I just joined this company last month.",
            },
            explanation:
              "Use 〜たところ for literal seconds/minutes ago (今着いたところ); use 〜たばかり for anything that still feels recent (minutes, weeks, or even months ago).",
          },
        ],
      },
      {
        id: "deadlines-madeni-vs-made",
        heading: "Hard Deadlines (までに 'By') vs. Continuous Duration (まで 'Until')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, lock down one of the most tested—and most practically vital—contrasts in Japanese: **`まで`** (Lesson 18: **'until'**, continuous action!) vs. **`までに`** (**'by'**, a one-time deadline!)!",
              "Feel the massive difference in real life:\n• **`五時まで働きます`** (`まで` = continuous!) → 'I will work *continuously until* 5:00.'\n• **`五時までにレポートを出します`** (`までに` = deadline!) → 'I will submit the report *by* 5:00 (at any point before 5:00—4:15, 4:40, 4:59!).'",
              "Imagine telling your boss `五時までレポートを出します` without `に`—it sounds like you're going to stand there endlessly handing in reports nonstop from 9:00 a.m. until 5:00 p.m.! Remember the one-second test: **Continuous state/action? → `まで`** (`五時まで待つ` — wait until 5:00). **One-time completion before a cutoff? → `までに`** (`五時までに帰る` — come home by 5:00; `金曜日までに払う` — pay by Friday)!",
            ],
          },
          {
            type: "examples",
            title: "Deadline までに ('By') vs. Continuous まで ('Until')",
            items: [
              {
                jp: "この荷物は五時までに郵便局へ出さないといけません。",
                markup: "この{荷物|にもつ}は{五時|ごじ}までに{郵便局|ゆうびんきょく}へ{出|だ}さないといけません。",
                en: "I have to mail this package at the post office by 5:00.",
                literal: "This package 5-o'clock-by post-office-to send-must.",
                note: "One-time action before a cutoff → までに!",
              },
              {
                jp: "五時までカフェで待っていますね。",
                markup: "{五時|ごじ}までカフェで{待|ま}っていますね。",
                en: "I'll be waiting at the café until 5:00, okay!",
                literal: "5-o'clock-until café-at am-waiting-right.",
                note: "Continuous waiting up to 5:00 → まで (no に!).",
              },
              {
                jp: "来週の水曜日までに申し込んでください。",
                markup: "{来週|らいしゅう}の{水曜日|すいようび}までに{申|もう}し{込|こ}んでください。",
                en: "Please apply by Wednesday of next week.",
                literal: "Next-week's Wednesday-by apply-please.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Precision Time Cheat Sheet",
            body: "• **Split-second camera (`ところ`)**: `V(dict) + ところ` (about to) / `Vている + ところ` (mid-action) / `Vた + ところ` (seconds ago)\n• **Feels recent (`たばかり`)**: `Vた + ばかり` (minutes, weeks, or months ago; `VたばかりのN`)\n• **Until vs. By**: `まで` (continuous until) vs. `までに` (one-time deadline by)",
          },
        ],
      },
      {
        id: "post-office-sprint-scene",
        heading: "Beating the 5:00 p.m. Post-Office Cutoff",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sprint down Kichijōji's main street with Leo as he races the 5:00 p.m. post-office clock—testing `出るところ`, `包んだばかり`, `着いたところ`, and `五時までに` under real Tokyo pressure.",
              "Watch one extra super-natural phrase hiding in everyday `ところ` speech: **`ちょうどいいところに来たね！`** ('You came at just the right time!'). Notice too how cleanly **`〜たばかり`** lets you describe brand-new life milestones (`日本に来たばかり` — 'just arrived in Japan', `引っ越したばかり` — 'just moved', `結婚したばかり` — 'newlyweds') even weeks or months afterward, while **`〜たところ`** keeps its stopwatch strictly on the last few seconds or minutes (`今豆を挽き終わったところ` — 'literally just finished grinding the beans right this second!'). And with **`まで`** ('until') vs. **`までに`** ('by') locked in, you will never miss a Japanese train cutoff, library due date, or office deadline again!",
              "One extra handy trick for **`ところ`**: you can even drop **`だ / です`** and attach **`に`** (`ちょうど家を出るところに、電話がかかってきた` — 'Just as I was about to leave the house, a phone call came in!'). That tiny noun `ところ` turns your Japanese into a high-speed camera catching life right down to the second, while `〜たばかり` and `〜までに` handle recent memories and hard deadlines effortlessly.",
            ],
          },
          {
            type: "scene",
            title: "The 4:42 p.m. Phone Call",
            location: "Leo's Apartment Entryway · Racing the Clock",
            lines: [
              {
                speaker: "Mika (on phone)",
                jp: "もしもしレオ？今、何してるの？",
                markup: "もしもしレオ？{今|いま}、{何|なに}してるの？",
                en: "Hey Leo? What are you up to right now?",
              },
              {
                speaker: "Leo",
                jp: "あっ、今ちょうど家を出るところなんだ！カナダの姉に荷物を送るんだけど、五時までに郵便局に着かないといけなくて！",
                markup:
                  "あっ、{今|いま}ちょうど{家|いえ}を{出|で}るところなんだ！カナダの{姉|あね}に{荷物|にもつ}を{送|おく}るんだけど、{五時|ごじ}までに{郵便局|ゆうびんきょく}に{着|つ}かないといけなくて！",
                en: "Oh, I'm literally just about to leave the house! I'm mailing a package to my sister in Canada, and I have to get to the post office by 5:00!",
              },
              {
                speaker: "Mika",
                jp: "わっ、急いで！じゃあ、私は五時半までこはくで待ってるから、出し終わったら来てね。",
                markup:
                  "わっ、{急|いそ}いで！じゃあ、{私|わたし}は{五時半|ごじはん}までこはくで{待|ま}ってるから、{出|だ}し{終|お}わったら{来|き}てね。",
                en: "Whoa, hurry! Then I'll wait at Kohaku until 5:30, so come once you finish mailing it!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！さっきやっと箱を閉めたばかりだから、全力で走ってくるよ！",
                markup:
                  "ありがとう！さっきやっと{箱|はこ}を{閉|し}めたばかりだから、{全力|ぜんりょく}で{走|はし}ってくるよ！",
                en: "Thanks! I literally just taped the box shut a second ago, so I'm going to sprint over at full speed!",
              },
            ],
            punchline:
              "Leo slid through the post-office doors at 4:56 p.m., mailed the matcha-filled care package with four minutes to spare, and walked casually into Kohaku at 5:12.",
          },
          {
            type: "scene",
            title: "Catching His Breath at Kissaten Kohaku",
            location: "Kissaten Kohaku · 5:12 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "お疲れさま！間に合った？",
                markup: "お{疲|つか}れさま！{間|ま}に{合|あ}った？",
                en: "Good work! Did you make it in time?",
              },
              {
                speaker: "Leo",
                jp: "うん、四分前にギリギリ間に合ったよ！あ、健司さん、今コーヒーを淹れているところですか。",
                markup:
                  "うん、{四分前|よんぷんまえ}にギリギリ{間|ま}に{合|あ}ったよ！あ、{健司|けんじ}さん、{今|いま}コーヒーを{淹|い}れているところですか。",
                en: "Yep, barely made it four minutes early! Oh, Kenji-san, are you right in the middle of brewing coffee?",
              },
              {
                speaker: "Kenji-san",
                jp: "そうそう、ちょうど今、豆を挽き終わったところだよ！先月届いたばかりの新しいエチオピア豆、飲んでみるかい？",
                markup:
                  "そうそう、ちょうど{今|いま}、{豆|まめ}を{挽|ひ}き{終|お}わったところだよ！{先月|せんげつ}{届|とど}いたばかりの{新|あたら}しいエチオピア{豆|まめ}、{飲|の}んでみるかい？",
                en: "Yep, I literally just finished grinding the beans right now! Want to try the new Ethiopian beans that just arrived last month?",
              },
            ],
            punchline:
              "Objective 今挽き終わったところ vs. subjective 先月届いたばかり—served piping hot in one perfect pour-over!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ところだ",
        reading: "〜ところだ",
        meaning: "about to ~ / mid-~ / literally just ~",
        note: "V(dict) = about to; Vている = in the middle; Vた = seconds ago",
      },
      {
        word: "〜たばかり",
        reading: "〜たばかり",
        meaning: "just did ~ (feels recent, even weeks/months ago)",
        note: "Before a noun: 買ったばかりの靴",
      },
      {
        word: "さっき",
        reading: "さっき",
        meaning: "just a moment ago, earlier",
        note: "Pairs naturally with 〜たところ and 〜たばかり",
      },
      {
        word: "〜までに",
        reading: "〜までに",
        meaning: "by [deadline]",
        note: "One-time action before a cutoff (contrast with まで = until)",
      },
      {
        word: "ちょうど",
        reading: "ちょうど",
        meaning: "just, right at, exactly",
        note: "ちょうど今 = right this second",
      },
      {
        word: "申し込む",
        reading: "もうしこむ",
        meaning: "to apply, sign up for",
        note: "金曜日までに申し込む = apply by Friday",
      },
      {
        word: "届く",
        reading: "とどく",
        meaning: "to arrive, be delivered (mail/packages)",
        note: "Intransitive Godan く → 届いたばかり",
      },
      { word: "包む", reading: "つつむ", meaning: "to wrap (a gift/package)", note: "Godan む → 包んだばかり" },
      { word: "挽く (豆を挽く)", reading: "ひく", meaning: "to grind (coffee beans)", note: "豆を挽き終わったところ" },
      {
        word: "全力で",
        reading: "ぜんりょくで",
        meaning: "at full speed / with all one's might",
        note: "全力で走る = sprint at full speed",
      },
    ],
    miniChecks: [
      {
        id: "l60-check-tokoro-about",
        prompt:
          "Your phone rings right as you're about to step onto the train (電車に乗る). How do you say 'I'm just about to board the train'?",
        choices: [
          "今、電車に乗るところです。",
          "今、電車に乗っているところです。",
          "今、電車に乗ったところです。",
          "今、電車に乗ったばかりです。",
        ],
        answerIndex: 0,
        explanation: "'Just about to do V' uses V(dictionary form) + ところです: 乗るところです.",
      },
      {
        id: "l60-check-bakari-vs-tokoro",
        prompt: "You want to say 'I just moved to Tokyo three months ago' (引っ越す). Which ending is correct?",
        choices: [
          "三か月前に東京へ引っ越したところです。",
          "三か月前に東京へ引っ越したばかりです。",
          "三か月前に東京へ引っ越すところです。",
          "三か月前に東京へ引っ越しているところです。",
        ],
        answerIndex: 1,
        explanation:
          "Because three months ago feels subjectively recent (not literally seconds ago), use 〜たばかりです.",
      },
      {
        id: "l60-check-madeni",
        prompt:
          "Choose the right particle: このレポートは金曜日の五時 ___ 出してください ('Please submit this report by 5:00 on Friday').",
        choices: ["まで", "までに", "ごろ", "ながら"],
        answerIndex: 1,
        explanation: "A one-time submission before a cutoff deadline requires までに ('by'), not まで ('until').",
      },
      {
        id: "l60-check-made-continuous",
        prompt: "Choose the right particle: 図書館で六時 ___ 勉強します ('I will study at the library until 6:00').",
        choices: ["までに", "まで", "ばかり", "ところ"],
        answerIndex: 1,
        explanation: "Studying continuously up to 6:00 uses まで (without に).",
      },
    ],
    takeaway:
      "Pinpoint every moment in Japanese with stopwatch precision: use V(dict) / Vている / Vた + ところです for the literal split-second (just about to / right in the middle / seconds ago), use Vた + ばかり for anything that still feels subjectively brand-new or recent (whether two minutes or three months ago), and keep continuous まで ('until') strictly separate from hard cutoff deadlines with までに ('by') so you never miss another train, post-office window, library due date, or important office submission or weekend meetup ever again.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ところ, たばかり & までに",
        reason: "See how exact timing markers appear in real conversations and office emails.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N4 time & errand vocabulary",
        reason: "Review words like さっき, ちょうど, 届く, and 申し込む.",
      },
    ],
  },
};
