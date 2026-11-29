// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "clocks-calendars-time": {
    slug: "clocks-calendars-time",
    hook: {
      setting: "3:47 p.m. · Outside Kichijōji Station's famous clock pillar, staring at a phone message from Mika",
      text: "Mika's text looked harmless enough: 'Let's meet for ramen on April 4th at 4:00 p.m., right after I finish my 40-minute dentist appointment!' Leo opened his mouth to read it out loud for practice—and immediately tripped over four completely different ways Japanese pronounces the single digit 4. Why is 4 o'clock *yoji* instead of *yonji*, April *shigatsu*, the 4th of the month *yokka*, and 40 minutes *yonjuppun*? Welcome to Japanese time and calendars: a wonderfully logical system with just enough historical sound quirks to keep travelers humble—and once you spot the handful of irregulars, you can schedule dinner, catch express trains, and read every shop sign in Tokyo without ever showing up on the wrong Tuesday.",
    },
    sections: [
      {
        id: "telling-time-ji-fun",
        heading: "Telling Clock Time: 〜時, 〜分 & The Three Suspicious Hours",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with the good news: telling time in Japanese is mostly plug-and-play. Take a number from 1 to 12, add **`時 (じ)`** for the hour, and add **`分 (ふん / ぷん)`** for the minutes. Need 'half past'? Just drop **`半 (はん)`** right after the hour: `三時半` (*sanjihan* — 3:30). Want to specify a.m. or p.m.? Place **`午前 (ごぜん)`** (a.m.) or **`午後 (ごご)`** (p.m.) *before* the hour—the exact opposite of English (`午後四時` = 4:00 p.m.).",
              "Now meet the three suspicious hours that refuse to play by the default number list: **4 o'clock is `よじ`** (not *yonji* or *shiji*), **7 o'clock is `しちじ`** (though *nanaji* is often used on phones for clarity), and **9 o'clock is `くじ`** (not *kyūji*). Memorize the little rhythm chant **よ・しち・く (4, 7, 9)** and you have conquered every hour on the clock.",
              "For minutes, **`分`** alternates between **ぷん** and **ふん** simply to make pronunciation smoother on the tongue. Minutes ending in **1, 3, 4, 6, 8, and 10** snap to **ぷん** (often with a crisp tiny `っ`: `いっぷん` 1 min, `さんぷん` 3 min, `よんぷん` 4 min, `ろっぷん` 6 min, `はっぷん` 8 min, `じゅっぷん` 10 min). Minutes ending in **2, 5, 7, and 9** stay soft with **ふん** (`にふん`, `ごふん`, `ななふん`, `きゅうふん`). Notice how 5-minute increments (`ごふん`, `じゅっぷん`, `じゅうごふん`, `にじゅっぷん`, `さんじゅっぷん`) cover 90% of real-life train and meeting talk!",
              "When an action happens at a **specific clock time**, mark that time with the pinpoint particle **`に`**: `七時に起きます` ('I wake up at 7:00'). Remember from earlier, though: relative time words like `今日` (today), `明日` (tomorrow), `毎日` (every day), and `いつ` (when) do *not* take `に`!",
            ],
          },
          {
            type: "examples",
            title: "Clock Time in Action (with Pinpoint Particle に)",
            items: [
              {
                jp: "今、何時ですか。— 午後四時半です。",
                markup: "{今|いま}、{何時|なんじ}ですか。— {午後|ごご}{四時半|よじはん}です。",
                en: "What time is it now? — It's 4:30 p.m.",
                literal: "Now, what-hour is-? — Afternoon four-hour-half is.",
                note: "Remember: 午後 goes *before* the hour, and 4時 is よじ!",
              },
              {
                jp: "毎朝七時に起きます。",
                markup: "{毎朝|まいあさ}{七時|しちじ}に{起|お}きます。",
                en: "I wake up at 7:00 every morning.",
                literal: "Every-morning seven-o'clock-at wake-up.",
                note: "No に after 毎朝, but pinpoint に after 七時.",
              },
              {
                jp: "電車は九時十分に出ます。",
                markup: "{電車|でんしゃ}は{九時|くじ}{十分|じゅっぷん}に{出|で}ます。",
                en: "The train departs at 9:10.",
                literal: "Train as-for, nine-hour ten-minute-at leaves.",
                note: "9時 = くじ; 10分 = じゅっぷん.",
              },
              {
                jp: "あと五分で着きますよ。",
                markup: "あと{五分|ごふん}で{着|つ}きますよ。",
                en: "I'll arrive in five more minutes!",
                literal: "Remaining five-minutes-in arrive-you-know.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Why Does 4 Change Readings So Often?",
            body: "The older Sino-Japanese reading for 4 is **し**, which sounds identical to **死** (death). In daily speech—especially for room numbers, hospital floors, and counting—Japanese prefers the native reading **よ / よん**. Yet fixed calendar and clock phrases like **四月 (しがつ)** and **四時 (よじ)** froze centuries ago, which is why you hear both!",
          },
        ],
      },
      {
        id: "days-months-dates",
        heading: "Days of the Week, Months & The First Ten Calendar Dates",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Days of the week in Japanese are pure poetic fantasy—each day is named after a celestial element plus **`曜日 (ようび)`**: **月曜日** (Monday, moon), **火曜日** (Tuesday, fire), **水曜日** (Wednesday, water), **木曜日** (Thursday, wood/tree), **金曜日** (Friday, gold/money—payday!), **土曜日** (Saturday, earth/soil), and **日曜日** (Sunday, sun). On calendars and store signs, you will almost always see just the single kanji in parentheses: `(月)`, `(火)`, `(水)`, `(木)`, `(金)`, `(土)`, `(日)`.",
              "Months are even simpler: just take numbers 1 through 12 and attach **`月 (がつ)`**. Again, only our familiar trio of **4, 7, and 9** needs a quick sticky note: **四月 (`しがつ` — April)**, **七月 (`しちがつ` — July)**, and **九月 (`くがつ` — September)**. Every other month is completely regular (`いちがつ`, `にがつ`, `さんがつ`, `ごがつ`, `ろくがつ`...).",
              "Now brace yourself for the one genuine rite of passage in N5 time: **days of the month**. Days 11 through 31 are mostly super regular (`じゅういちにち`, `じゅうににち`, with tiny blips on the 14th `じゅうよっか`, 20th `はつか`, and 24th `にじゅうよっか`). Days **1 through 10**, however, use ancient native Japanese readings: **1st `ついたち`**, **2nd `ふつか`**, **3rd `みっか`**, **4th `よっか`**, **5th `いつか`**, **6th `むいか`**, **7th `なのか`**, **8th `ようか`**, **9th `ここのか`**, and **10th `とおか`**.",
              "Don't panic and try to brute-force all ten in one sitting! Notice the handy sound echo: `ふつか` (2) / `むいか` (6) / `みっか` (3) / `よっか` (4) / `ようか` (8) all share the same native roots as the general item counters (`ひとつ・ふたつ・みっつ・よっつ`)! And notice that days 2 through 10 also double as *lengths of days*: `みっか` means both 'the 3rd of the month' and 'for three days' (`一日` is the lone split: `ついたち` for the 1st of the month, `いちにち` for one whole day).",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Say いちにち When You Mean 'The 1st of the Month'",
            wrong: {
              jp: "四月いちにちに引っ越しました。",
              markup: "{四月|しがつ}いちにちに{引|ひ}っ{越|こ}しました。",
              literal: "I moved on April one-day-duration (unnatural for a calendar date).",
            },
            right: {
              jp: "四月一日（ついたち）に引っ越しました。",
              markup: "{四月|しがつ}{一日|ついたち}（ついたち）に{引|ひ}っ{越|こ}しました。",
              en: "I moved on April 1st.",
            },
            explanation:
              "一日 has two distinct readings: ついたち means 'the 1st of the month' (a calendar date), while いちにち means 'one full day' (a duration, as in 一日中 = all day long).",
          },
          {
            type: "scene",
            title: "Booking a Ramen Booth Without Time-Travel",
            location: "Kichijōji South Exit · Checking Schedules on Their Phones",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、新しいラーメン屋、いつ行こうか。四月四日の土曜日、空いてる？",
                markup:
                  "レオ、{新|あたら}しいラーメン{屋|や}、いつ{行|い}こうか。{四月|しがつ}{四日|よっか}の{土曜日|どようび}、{空|あ}いてる？",
                en: "Leo, when should we go to that new ramen place? Are you free Saturday, April 4th?",
              },
              {
                speaker: "Leo",
                jp: "しがつ・よっか……あっ、空いてるよ！何時に会おうか。",
                markup: "しがつ・よっか……あっ、{空|あ}いてるよ！{何時|なんじ}に{会|あ}おうか。",
                en: "Shigatsu yokka… oh, I'm free! What time should we meet?",
              },
              {
                speaker: "Mika",
                jp: "歯医者が三時から三時四十分までだから、四時はどう？",
                markup:
                  "{歯医者|はいしゃ}が{三時|さんじ}から{三時|さんじ}{四十分|よんじゅっぷん}までだから、{四時|よじ}はどう？",
                en: "My dentist is from 3:00 to 3:40, so how about 4:00?",
              },
              {
                speaker: "Leo",
                jp: "了解！四月四日の午後四時に、駅の時計の前で待ってるね。",
                markup:
                  "{了解|りょうかい}！{四月|しがつ}{四日|よっか}の{午後|ごご}{四時|よじ}に、{駅|えき}の{時計|とけい}の{前|まえ}で{待|ま}ってるね。",
                en: "Got it! I'll be waiting in front of the station clock on April 4th at 4:00 p.m.",
              },
            ],
            punchline:
              "Leo successfully navigated three different readings of 四 in a single breath and quietly pumped his fist.",
          },
        ],
      },
      {
        id: "kara-and-made",
        heading: "Setting Ranges with から (From) and まで (Until / As Far As)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Whenever you look at a café door in Japan, you will see two faithful bookend particles holding open the business hours: **`から`** (from / starting at) and **`まで`** (until / up to / as far as). Together, `[Start] から [End] まで` frames any span of **time** *or* **space** with crystal clarity.",
              "Look at how flexible this single pair is:\n• **Clock hours**: `九時から五時まで` (from 9:00 to 5:00)\n• **Days of the week**: `月曜日から金曜日まで` (from Monday through Friday)\n• **Places & distances**: `家から駅まで` (from home to the station); `東京から大阪まで` (from Tokyo to Osaka)",
              "You don't even have to use both halves at once! Use `から` alone when only the start matters (`授業は十時からです` — 'Class starts at 10:00'), or `まで` alone when only the deadline matters (`五時まで待ちます` — 'I'll wait until 5:00'). And notice that unlike English 'at 9:00', you *never* stack `に` with `から` or `まで` (`九時から`, never `九時にから`).",
            ],
          },
          {
            type: "examples",
            title: "Time & Distance Spans with から〜まで",
            items: [
              {
                jp: "喫茶店こはくは朝八時から夜七時までです。",
                markup: "{喫茶店|きっさてん}こはくは{朝|あさ}{八時|はちじ}から{夜|よる}{七時|しちじ}までです。",
                en: "Kissaten Kohaku is open from 8:00 a.m. to 7:00 p.m.",
                literal: "Kissaten Kohaku as-for, morning 8-o'clock-from night 7-o'clock-until is.",
              },
              {
                jp: "月曜日から金曜日まで会社で働きます。",
                markup: "{月曜日|げつようび}から{金曜日|きんようび}まで{会社|かいしゃ}で{働|はたら}きます。",
                en: "I work at the company from Monday to Friday.",
                literal: "Monday-from Friday-until company-at work.",
              },
              {
                jp: "ここから吉祥寺駅まで歩いて十分です。",
                markup: "ここから{吉祥寺駅|きちじょうじえき}まで{歩|ある}いて{十分|じゅっぷん}です。",
                en: "It's a ten-minute walk from here to Kichijōji Station.",
                literal: "Here-from Kichijōji-Station-to walking ten-minutes is.",
                note: "から〜まで works identically for physical distance!",
              },
              {
                jp: "夏休みは八月一日から二十日までです。",
                markup: "{夏休|なつやす}みは{八月|はちがつ}{一日|ついたち}から{二十日|はつか}までです。",
                en: "Summer break is from August 1st to the 20th.",
                literal: "Summer-break as-for, August 1st-from 20th-until is.",
                note: "Notice both irregular calendar stars: 一日 (ついたち) and 二十日 (はつか)!",
              },
            ],
          },
        ],
      },
      {
        id: "reading-real-shop-signs",
        heading: "Decoding a Real Tokyo Shop Sign",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One of the most rewarding early wins in Japan is walking up to a neighborhood bakery or café door and actually reading the wooden sign hanging in the window—no translation app needed. Almost every shop sign in Japan uses the exact building blocks from this lesson: `営業時間` (business hours), `〜から〜まで` (or a wave dash `〜`), and `定休日` (regular closing day, usually followed by a day-of-the-week kanji like `水曜`!).",
              "Listen to Leo proudly reading the chalk menu board outside Kissaten Kohaku while Kenji-san wipes down the espresso machine.",
            ],
          },
          {
            type: "scene",
            title: "Reading Kenji-san's Chalkboard Like a Local",
            location: "Kissaten Kohaku · Front Doorway",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、看板が読めました！「営業時間：八時から十九時。定休日：水曜日」ですね！",
                markup:
                  "{健司|けんじ}さん、{看板|かんばん}が{読|よ}めました！「{営業時間|えいぎょうじかん}：{八時|はちじ}から{十九時|じゅうくじ}。{定休日|ていきゅうび}：{水曜日|すいようび}」ですね！",
                en: "Kenji-san, I could read your sign! 'Business hours: 8:00 to 19:00. Regular holiday: Wednesday,' right!",
              },
              {
                speaker: "Kenji-san",
                jp: "おお、完璧じゃないか！あ、来週の十日だけ、午後二時に閉めるから気をつけてね。",
                markup:
                  "おお、{完璧|かんぺき}じゃないか！あ、{来週|らいしゅう}の{十日|とおか}だけ、{午後|ごご}{二時|にじ}に{閉|し}めるから{気|き}をつけてね。",
                en: "Whoa, isn't that spotless! Oh, just on the 10th next week, I'm closing at 2:00 p.m., so watch out.",
              },
              {
                speaker: "Leo",
                jp: "とおか……十日ですね！わかりました。その日は午前中に来ます！",
                markup: "とおか……{十日|とおか}ですね！わかりました。その{日|ひ}は{午前中|ごぜんちゅう}に{来|き}ます！",
                en: "Tōka… the 10th, right! Got it. I'll come in the morning that day!",
              },
            ],
            punchline:
              "Kenji-san slid a complimentary mini-cookie across the counter—the unofficial diploma for mastering the first ten dates.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "何時 / 〜時",
        reading: "なんじ / 〜じ",
        meaning: "what time / ~ o'clock",
        note: "Watch 4時 (よじ), 7時 (しちじ), 9時 (くじ)",
      },
      {
        word: "〜分",
        reading: "〜ふん / 〜ぷん",
        meaning: "~ minute(s)",
        note: "1, 3, 4, 6, 8, 10 take ぷん; 2, 5, 7, 9 take ふん",
      },
      { word: "半", reading: "はん", meaning: "half (past the hour)", note: "三時半 = 3:30" },
      {
        word: "午前 / 午後",
        reading: "ごぜん / ごご",
        meaning: "a.m. / p.m.",
        note: "Placed *before* the hour: 午後四時",
      },
      {
        word: "何曜日",
        reading: "なんようび",
        meaning: "what day of the week",
        note: "月・火・水・木・金・土・日 + 曜日",
      },
      {
        word: "一日",
        reading: "ついたち / いちにち",
        meaning: "1st of the month / one full day",
        note: "Reading changes by meaning",
      },
      {
        word: "四日 / 十日 / 二十日",
        reading: "よっか / とおか / はつか",
        meaning: "4th / 10th / 20th of the month",
        note: "Key irregular calendar dates to recognize early",
      },
      {
        word: "から",
        reading: "から",
        meaning: "from (time or place)",
        note: "Never combine with に (九時から, not 九時にから)",
      },
      {
        word: "まで",
        reading: "まで",
        meaning: "until, up to, as far as",
        note: "Works for both time spans and distances",
      },
      {
        word: "営業時間 / 定休日",
        reading: "えいぎょうじかん / ていきゅうび",
        meaning: "business hours / regular closed day",
        note: "Appears on nearly every shop sign in Japan",
      },
    ],
    miniChecks: [
      {
        id: "l18-check-four",
        prompt: "How do you pronounce 4:00 p.m. in natural Japanese?",
        choices: ["ごご よんじ", "ごご よじ", "よじ ごご", "しじ ごご"],
        answerIndex: 1,
        explanation: "午後 (p.m.) comes *before* the hour, and 4 o'clock is always read よじ (not よんじ or しじ).",
      },
      {
        id: "l18-check-first",
        prompt: "Which reading means 'May 1st' (a calendar date)?",
        choices: ["ごがつ いちにち", "ごがつ ついたち", "ごがつ ひとひ", "ごがつ いっか"],
        answerIndex: 1,
        explanation: "The 1st of any month is ついたち (while いちにち means a duration of one full day).",
      },
      {
        id: "l18-check-karamade",
        prompt: "Which sentence correctly says 'The library is open from 9:00 to 6:00'?",
        choices: [
          "図書館は九時にから六時にまでです。",
          "図書館は九時から六時までです。",
          "図書館は九時まで六時からです。",
          "図書館は九時をから六時までです。",
        ],
        answerIndex: 1,
        explanation: "Use [Start] から [End] まで directly without adding に.",
      },
      {
        id: "l18-check-ni-relative",
        prompt: "Which time expression does NOT take the particle に?",
        choices: ["七時 (7:00)", "月曜日 (Monday)", "四月四日 (April 4th)", "明日 (tomorrow)"],
        answerIndex: 3,
        explanation:
          "Pinpoint clock times, days of the week, and specific dates take に, whereas relative time words like 今日, 明日, 昨日, and 毎日 do not.",
      },
    ],
    takeaway:
      "Master the よ・しち・く (4, 7, 9) hour and month quirks, learn the first ten native dates (ついたち through とおか, plus 二十日 はつか), place 午前/午後 before the hour, and frame every schedule or commute with から〜まで. With just those tools, every Japanese clock, calendar, and shop sign opens right up.",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Verify date & counter readings",
        reason: "Double-check tricky calendar readings like 一日, 四日, 八日, and 二十日 with audio.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N5 time & day vocabulary",
        reason: "Build fast recall for days of the week, months, and everyday schedule words.",
      },
    ],
  },

  "always-sometimes-frequency": {
    slug: "always-sometimes-frequency",
    hook: {
      setting:
        "7:30 p.m. · Corner booth at Kissaten Kohaku, where Leo's brand-new '2026 Fitness Plan' notebook lies open",
      text: "In January, Leo told Mika he was going to jog around Inokashira Park *every single morning* for forty-five minutes. By mid-February, Mika gently audits his progress over iced hojicha. Does he *always* run? Well, no. *Often*? Depends how generously you define 'often.' *Hardly ever*? Let's not use harsh words—though his running shoes are currently serving as a luxury pillow for Mochi. Comparing Leo's heroic resolutions against his actual weekly habits is the easiest way to master Japanese frequency adverbs—especially the sneaky pair (**あまり** and **ぜんぜん**) that *demand* a negative verb—plus how to estimate times with **ごろ**, durations with **ぐらい**, and routines like **週に二回**.",
    },
    sections: [
      {
        id: "positive-frequency-ladder",
        heading: "The Frequency Ladder: いつも, たいてい, よく & ときどき",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of Japanese frequency adverbs as a volume dial turned from 100% down to 0%. The top half of the dial pairs cleanly with **positive verbs** (`〜ます` / `〜ますた`) and usually sits right near the start of the sentence or right before the verb:",
              "• **いつも (100% — always)**: `朝はいつもコーヒーを飲みます` ('In the morning I always drink coffee.')\n• **たいてい (80% — usually / mostly)**: `日曜日はたいてい家にいます` ('On Sundays I'm usually at home.')\n• **よく (65% — often / frequently)**: `この喫茶店によく来ます` ('I often come to this café.')\n• **ときどき (35% — sometimes)**: `ときどき自炊します` ('I sometimes cook for myself.')\n• **たまに (15% — occasionally / once in a while)**: `たまに映画を見ます` ('I watch a movie once in a while.')",
              "Quick sanity check on **よく**: you might also hear `よくわかります` ('I understand *well*') or `よく寝ました` ('I slept *well*'). That's the exact same word! Before a habit or repeated action, `よく` means 'often'; before verbs of skill, sleep, or understanding, it means 'well.' Context always makes the meaning obvious.",
            ],
          },
          {
            type: "examples",
            title: "The Positive Half of the Frequency Dial",
            items: [
              {
                jp: "レオさんはいつも同じ席に座ります。",
                markup: "レオさんはいつも{同|おな}じ{席|せき}に{座|すわ}ります。",
                en: "Leo always sits in the same seat.",
                literal: "Leo-san as-for, always same seat-in sits.",
              },
              {
                jp: "週末はたいてい公園を散歩します。",
                markup: "{週末|しゅうまつ}はたいてい{公園|こうえん}を{散歩|さんぽ}します。",
                en: "On weekends I usually stroll through the park.",
                literal: "Weekend as-for, usually park-through stroll.",
              },
              {
                jp: "仕事の後で、よくミカさんと話します。",
                markup: "{仕事|しごと}の{後|あと}で、よくミカさんと{話|はな}します。",
                en: "After work, I often chat with Mika.",
                literal: "Work's after-at, often Mika-san-with talk.",
              },
              {
                jp: "ときどき朝ご飯にパンを食べます。",
                markup: "ときどき{朝|あさ}ご{飯|はん}にパンを{食|た}べます。",
                en: "Sometimes I eat bread for breakfast.",
                literal: "Sometimes breakfast-for bread (object) eat.",
              },
            ],
          },
        ],
      },
      {
        id: "amari-zenzen-negative",
        heading: "The Negative-Only Twins: あまり〜ない & ぜんぜん〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now turn the dial down below 15% and meet the two N5 exam favorites that trip up almost every English speaker at least once: **`あまり`** ('not very / not much / rarely') and **`ぜんぜん`** ('not at all / never').",
              "In English, 'rarely' and 'never' carry the negative meaning inside the adverb, so the verb stays positive ('I *rarely* run'). Japanese flips that wiring: **`あまり` and `ぜんぜん` are magnets that REQUIRE a negative verb or negative adjective at the end of the sentence!**",
              "• **`あまり + negative`** = 'not very / not much / hardly ever': `あまり運動しません` ('I don't exercise much'), `あまり高くないです` ('It's not very expensive').\n• **`ぜんぜん + negative`** = 'not at all / never': `ぜんぜん走りません` ('I don't run at all'), `ぜんぜん難しくないです` ('It's not difficult at all').",
              "Hear how polite and gentle `あまり〜ない` is too! If someone asks whether you like natto (fermented soybeans) and you don't want to sound harsh, saying `あまり好きじゃないです` ('I'm not super fond of it') is ten times softer and more natural in Japanese than bluntly saying `嫌いです` ('I hate it').",
            ],
          },
          {
            type: "pitfall",
            title: "Never Pair あまり or ぜんぜん With a Positive Verb!",
            wrong: {
              jp: "最近、あまり運動します。テレビをぜんぜん見ます。",
              markup: "{最近|さいきん}、あまり{運動|うんどう}します。テレビをぜんぜん{見|み}ます。",
              literal: "Positive verb collides with negative-polarity adverbs あまり / ぜんぜん.",
            },
            right: {
              jp: "最近、あまり運動しません。テレビをぜんぜん見ません。",
              markup: "{最近|さいきん}、あまり{運動|うんどう}しません。テレビをぜんぜん{見|み}ません。",
              en: "Lately I hardly exercise. I don't watch TV at all.",
            },
            explanation:
              "In standard Japanese (and every JLPT test!), あまり and ぜんぜん require a negative ending (〜ません / 〜ない / 〜くない / 〜じゃない). Wait—you may hear young native speakers casually say ぜんぜんおいしい ('totally delicious!'), which is modern slang, but for N5 grammar and polite speech, always lock あまり and ぜんぜん to negatives.",
          },
          {
            type: "scene",
            title: "The Great Fitness Resolution Audit",
            location: "Kissaten Kohaku · Corner Table",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえレオ、最近、朝ジョギングしてる？",
                markup: "ねえレオ、{最近|さいきん}、{朝|あさ}ジョギングしてる？",
                en: "Hey Leo, have you been jogging in the morning lately?",
              },
              {
                speaker: "Leo",
                jp: "うーん……一月はよく走ったよ！でも二月は寒いから、あまり走りません。",
                markup:
                  "うーん……{一月|いちがつ}はよく{走|はし}ったよ！でも{二月|にがつ}は{寒|さむ}いから、あまり{走|はし}りません。",
                en: "Hmm… in January I ran often! But February is cold, so I don't run much.",
              },
              {
                speaker: "Mika",
                jp: "正直に言って。今週は何回走った？",
                markup: "{正直|しょうじき}に{言|い}って。{今週|こんしゅう}は{何回|なんかい}{走|はし}った？",
                en: "Be honest. How many times did you run this week?",
              },
              {
                speaker: "Leo",
                jp: "……ぜんぜん走っていません。でも、毎日三十分ぐらい歩いていますよ！",
                markup:
                  "……ぜんぜん{走|はし}っていません。でも、{毎日|まいにち}{三十分|さんじゅっぷん}ぐらい{歩|ある}いていますよ！",
                en: "…I haven't run at all. But I walk about thirty minutes every day!",
              },
            ],
            punchline:
              "Mika looked at the croissant crumbs on Leo's sweater and generously counted walking to the bakery as cardio.",
          },
        ],
      },
      {
        id: "goro-vs-gurai-and-per-period",
        heading: "Approximate Time (ごろ) vs. Duration (ぐらい) & Routines (週に二回)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Humans almost never live by atomic clocks—we meet 'around seven,' study for 'about two hours,' and go to the gym 'twice a week.' Japanese divides 'about / approximately' into two crystal-clear specialists so you never mix up a point in time with a length of time:",
              "1. **`ごろ` = around [a specific point in time]**: Attach `ごろ` directly after clock times, dates, months, or seasons (`七時ごろ` — around 7:00; `四月ごろ` — around April). Notice that **`に` is optional** after `ごろ` (`七時ごろ帰ります` and `七時ごろに帰ります` are both natural!).",
              "2. **`ぐらい` (or `くらい`) = about [a quantity or duration]**: Attach `ぐらい` after lengths of time, distances, prices, or counts (`三十分ぐらい` — about 30 minutes; `二時間ぐらい` — about 2 hours; `千円ぐらい` — about 1,000 yen). To ask 'how long / how much?', use **`どのくらい`** (or `どのぐらい`): `駅までどのくらいかかりますか` ('About how long does it take to the station?').",
              "Finally, want to describe a weekly or monthly routine like 'twice a week' or 'three times a month'? Use the tidy formula **`[Period] に [Count]`**: **`一週間に二回`** (or simply **`週に二回`** — twice a week), **`一日に三回`** (three times a day), **`一か月に一回`** (once a month). That little **`に`** means 'per'!",
              "One tiny particle rule that will save you countless small stumbles: **lengths of time (durations) do NOT take `に` or `を`**! English says 'I studied *for* two hours,' so learners often try to drop `に` after `二時間`. In Japanese, durations float cleanly right in front of the verb with zero particle: `二時間勉強しました` ('I studied for two hours'), `三十分ぐらい歩きました` ('I walked for about thirty minutes'). Save pinpoint `に` for clock times (`七時に`) and per-period rates (`週に二回`), and leave plain durations completely particle-free!",
              "Also notice how naturally `毎日` (every day), `毎週` (every week), `毎月` (every month), and `毎年` (every year) pair with your frequency ladder. Saying `毎週日曜日にたいてい公園へ行きます` ('Every Sunday I usually go to the park') gives listeners both the anchor day and the real-life habit in one smooth sentence.",
            ],
          },
          {
            type: "examples",
            title: "ごろ (Point in Time), ぐらい (Duration) & [Period] に [Count]",
            items: [
              {
                jp: "毎晩十一時ごろ寝ます。",
                markup: "{毎晩|まいばん}{十一時|じゅういちじ}ごろ{寝|ね}ます。",
                en: "I go to bed around 11:00 every night.",
                literal: "Every-night eleven-o'clock-around sleep.",
                note: "ごろ marks an approximate *point* on the clock.",
              },
              {
                jp: "毎日一時間ぐらい日本語を勉強します。",
                markup: "{毎日|まいにち}{一時間|いちじかん}ぐらい{日本語|にほんご}を{勉強|べんきょう}します。",
                en: "I study Japanese for about one hour every day.",
                literal: "Every-day one-hour-about Japanese (object) study.",
                note: "ぐらい marks an approximate *duration* (never 一時間ごろ!).",
              },
              {
                jp: "家から会社までどのくらいかかりますか。",
                markup: "{家|いえ}から{会社|かいしゃ}までどのくらいかかりますか。",
                en: "About how long does it take from your home to your office?",
                literal: "Home-from company-to how-much takes-?",
                note: "かかる means 'to take (time or money).'",
              },
              {
                jp: "週に三回、喫茶店こはくに行きます。",
                markup: "{週|しゅう}に{三回|さんかい}、{喫茶店|きっさてん}こはくに{行|い}きます。",
                en: "I go to Kissaten Kohaku three times a week.",
                literal: "Week-per three-times, Kissaten Kohaku-to go.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Zero-Confusion Rule: ごろ = Clock Dot, ぐらい = Ruler Span",
            body: "Ask yourself: can I point to this on a clock or calendar? Use **ごろ** (`八時ごろ`, `火曜日ごろ`). Am I measuring a *span* with a stopwatch, ruler, or wallet? Use **ぐらい** (`二時間ぐらい`, `十分ぐらい`, `五百円ぐらい`).",
          },
        ],
      },
      {
        id: "realistic-routine-scene",
        heading: "Negotiating a Realistic Weekly Schedule",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how frequency adverbs, `ごろ`, `ぐらい`, and `週に〜回` combine to paint an honest, human portrait of daily life. Watch Leo and Mika draft a much more realistic spring routine—one that Mochi actually approves of, and one that you can steal word-for-word the next time someone asks about your weekly hobbies, study rhythm, or workout streak in Japanese.",
            ],
          },
          {
            type: "scene",
            title: "The Realistic Spring Schedule",
            location: "Kissaten Kohaku · Closing Time",
            lines: [
              {
                speaker: "Leo",
                jp: "よし、計画を直そう！毎日じゃなくて、週に二回、公園を走るよ。",
                markup:
                  "よし、{計画|けいかく}を{直|なお}そう！{毎日|まいにち}じゃなくて、{週|しゅう}に{二回|にかい}、{公園|こうえん}を{走|はし}るよ。",
                en: "All right, let's fix the plan! Instead of every day, I'll run in the park twice a week.",
              },
              {
                speaker: "Mika",
                jp: "それなら続きそうだね！何時ごろ走るの？",
                markup: "それなら{続|つづ}きそうだね！{何時|なんじ}ごろ{走|はし}るの？",
                en: "That actually sounds sustainable! Around what time will you run?",
              },
              {
                speaker: "Leo",
                jp: "朝七時半ごろ出て、二十分ぐらい走る。そのあと、ときどきここでコーヒーを飲む！",
                markup:
                  "{朝|あさ}{七時半|しちじはん}ごろ{出|で}て、{二十分|にじゅっぷん}ぐらい{走|はし}る。そのあと、ときどきここでコーヒーを{飲|の}む！",
                en: "Leave around 7:30 a.m. and run for about twenty minutes. After that, sometimes grab coffee here!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、レオくんは「ときどき」じゃなくて、たいてい毎朝来ると思うけどね。",
                markup: "はは、レオくんは「ときどき」じゃなくて、たいてい{毎朝|まいあさ}{来|く}ると{思|おも}うけどね。",
                en: "Haha, I think you won't be 'sometimes,' Leo—you'll usually be here every morning.",
              },
            ],
            punchline:
              "Two weeks later, Leo's jogging streak was 2-for-4, but his Kissaten Kohaku attendance remained a proud 100%.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "いつも", reading: "いつも", meaning: "always", note: "Pairs with positive verbs (not negative!)" },
      { word: "たいてい", reading: "たいてい", meaning: "usually, mostly", note: "~80% frequency" },
      {
        word: "よく",
        reading: "よく",
        meaning: "often; well",
        note: "Means 'often' with habits and 'well' with skills/understanding",
      },
      { word: "ときどき", reading: "ときどき", meaning: "sometimes", note: "Also written 時々" },
      {
        word: "たまに",
        reading: "たまに",
        meaning: "occasionally, once in a while",
        note: "Lower frequency than ときどき",
      },
      {
        word: "あまり (〜ない)",
        reading: "あまり",
        meaning: "not very, not much, rarely",
        note: "Requires a negative ending",
      },
      {
        word: "ぜんぜん (〜ない)",
        reading: "ぜんぜん",
        meaning: "not at all, never",
        note: "Also written 全然; requires a negative ending in standard Japanese",
      },
      {
        word: "〜ごろ",
        reading: "〜ごろ",
        meaning: "around [point in time]",
        note: "Used for clock times, dates, months (七時ごろ)",
      },
      {
        word: "〜ぐらい / どのくらい",
        reading: "〜ぐらい / どのくらい",
        meaning: "about [duration/amount] / how long",
        note: "Used for spans and quantities (一時間ぐらい)",
      },
      {
        word: "週に二回",
        reading: "しゅうにかい",
        meaning: "twice a week",
        note: "[Period] に [Count] expresses frequency per period",
      },
    ],
    miniChecks: [
      {
        id: "l19-check-amari",
        prompt: "Which sentence correctly says 'I don't drink coffee much'?",
        choices: [
          "あまりコーヒーを飲みます。",
          "あまりコーヒーを飲みません。",
          "いつもコーヒーを飲みません。",
          "よくコーヒーを飲みません。",
        ],
        answerIndex: 1,
        explanation: "あまり ('not much / hardly') requires a negative verb ending: あまり飲みません.",
      },
      {
        id: "l19-check-goro-gurai",
        prompt: "Choose the correct pair for 'I slept for about 7 hours, and woke up around 8:00.'",
        choices: [
          "七時間ごろ寝て、八時ぐらい起きました。",
          "七時間ぐらい寝て、八時ごろ起きました。",
          "七時間ごろ寝て、八時ごろ起きました。",
          "七時間ぐらい寝て、八時ぐらい起きました。",
        ],
        answerIndex: 1,
        explanation:
          "Duration ('7 hours') takes ぐらい (七時間ぐらい), while a clock point ('8:00') takes ごろ (八時ごろ).",
      },
      {
        id: "l19-check-per-week",
        prompt: "How do you say 'I go to the gym three times a week'?",
        choices: [
          "週で三回ジムに行きます。",
          "週を三回ジムに行きます。",
          "週に三回ジムに行きます。",
          "週から三回ジムに行きます。",
        ],
        answerIndex: 2,
        explanation: "Use [Period] に [Count] to express 'per period': 週に三回 ('three times per week').",
      },
      {
        id: "l19-check-zenzen",
        prompt: "Which sentence means 'Today's test wasn't difficult at all'?",
        choices: [
          "今日のテストはぜんぜん難しかったです。",
          "今日のテストはぜんぜん難しくなかったです。",
          "今日のテストはいつも難しくないです。",
          "今日のテストはときどき難しくなかったです。",
        ],
        answerIndex: 1,
        explanation:
          "ぜんぜん pairs with a negative predicate—in the past tense, 難しくなかったです ('wasn't difficult at all').",
      },
    ],
    takeaway:
      "Use いつも, たいてい, よく, and ときどき with positive verbs, and always lock あまり and ぜんぜん to negative endings. Keep ごろ (clock/calendar points) separate from ぐらい (durations/amounts), and describe any weekly or monthly habit cleanly with [Period] に [Count] (週に二回).",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N5 adverbs & time expressions",
        reason: "Lock in frequency adverbs and daily-routine words through fast recall.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect habit sentences in context",
        reason: "Analyze how adverbs, ごろ/ぐらい, and negative verb endings work together.",
      },
    ],
  },

  "two-adjectives-judgmental-cat": {
    slug: "two-adjectives-judgmental-cat",
    hook: {
      setting:
        "2:15 p.m. · Sunny window sill of Kissaten Kohaku, where Mochi the calico cat is silently grading Leo's Japanese",
      text: "Leo wants to compliment Mochi. He looks at her glossy tricolor coat, her serene posture, and the fact that half of Kichijōji visits the café just to photograph her, and proudly declares, 'もちはきれいです！きれい猫です！' Mochi blinks slowly, turns her back 180 degrees, and walks off the sill. Why the feline cold shoulder? Because **きれい** ends in `-い`—yet it is secretly a **な-adjective** wearing a fake mustache! Japanese adjectives split cleanly into two distinct families (**い-adjectives** and **な-adjectives**), and once you learn how each family conjugates and spot the three famous impostors, describing anything from spicy curry to a judgmental calico cat becomes second nature.",
    },
    sections: [
      {
        id: "i-adjectives",
        heading: "Family 1: い-Adjectives (The Built-In Transformers)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Good news first: **い-adjectives** are tiny self-contained engines that conjugate all by themselves—just like verbs! Every true い-adjective ends in the hiragana **`い`** (`おいしい` delicious, `高い` expensive/tall, `新しい` new, `寒い` cold, `大きい` big).",
              "To place an い-adjective directly **before a noun**, do nothing at all—just set it in front: `おいしいコーヒー` ('delicious coffee'), `高い店` ('an expensive shop'). To end a polite sentence, just add `です` (`このコーヒーはおいしいです`).",
              "Now watch how cleanly every い-adjective shifts across all four core tenses—you simply swap the final **`い`**:\n• **Present positive**: keep `い` + `です` → `高いです` (It is expensive)\n• **Present negative**: drop `い`, add **`くないです`** → `高くないです` (It is not expensive)\n• **Past positive**: drop `い`, add **`かったです`** → `高かったです` (It was expensive)\n• **Past negative**: drop `い`, add **`くなかったです`** → `高くなかったです` (It was not expensive)",
              "Notice why **`です` itself never changes** on an い-adjective! Never say `高いでした` or `高いじゃないです`—the い-adjective already carries its own past (`かった`) and negative (`くない`) inside itself, and `です` simply sits at the end wearing a polite necktie.",
            ],
          },
          {
            type: "examples",
            title: "One い-Adjective Across All Four Tenses (高い · Expensive)",
            items: [
              {
                jp: "このケーキは高いです。",
                markup: "このケーキは{高|たか}いです。",
                en: "This cake is expensive.",
                literal: "This cake as-for, expensive is.",
              },
              {
                jp: "このケーキは高くないです。",
                markup: "このケーキは{高|たか}くないです。",
                en: "This cake is not expensive.",
                literal: "This cake as-for, not-expensive is.",
                note: "Extra-polite twin: 高くありません (you'll see both!).",
              },
              {
                jp: "昨日の天気はとても寒かったです。",
                markup: "{昨日|きのう}の{天気|てんき}はとても{寒|さむ}かったです。",
                en: "Yesterday's weather was very cold.",
                literal: "Yesterday's weather as-for, very was-cold.",
              },
              {
                jp: "テストはあまり難しくなかったです。",
                markup: "テストはあまり{難|むずか}しくなかったです。",
                en: "The test wasn't very difficult.",
                literal: "Test as-for, not-very was-not-difficult.",
                note: "Notice あまり locking cleanly onto the negative past くなかったです!",
              },
            ],
          },
        ],
      },
      {
        id: "na-adjectives",
        heading: "Family 2: な-Adjectives (The Noun-Like Squad)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**な-adjectives** (`静か` quiet, `元気` energetic/healthy, `便利` convenient, `親切` kind, `暇` free/unbusy, `好き` liked) are wonderfully easy to conjugate—because they behave **100% identically to nouns**!",
              "That means you already know every single tense of a な-adjective from Lesson 11 (`です / じゃないです / でした / じゃなかったです`):\n• **Present positive**: `静かです` (It is quiet)\n• **Present negative**: `静かじゃないです` (or `静かではありません` — It is not quiet)\n• **Past positive**: `静かでした` (It was quiet)\n• **Past negative**: `静かじゃなかったです` (It was not quiet)",
              "So why are they called **な-adjectives**? Because the moment you place one directly **before a noun**, it needs the little glue particle **`な`** to hold onto that noun: **`静かな喫茶店`** ('a quiet café'), **`親切な人`** ('a kind person'), **`便利な駅`** ('a convenient station'). When it sits at the end of a sentence before `です`, the `な` stays in its pocket (`この喫茶店は静かです`, never `静かなです`!).",
              "Think of how cleanly this ties back to Lesson 16: whenever someone asks you `どんな〜ですか` ('What kind of ~ is it?'), you simply answer with an い-adjective directly before the noun (`おいしい店です`) or a な-adjective glued on with `な` (`静かな店です`). Notice how both families play together effortlessly once you keep that single `な` toggle in mind.",
            ],
          },
          {
            type: "examples",
            title: "な-Adjectives Before a Noun (with な) vs. At the End (with です)",
            items: [
              {
                jp: "ここは静かな喫茶店です。",
                markup: "ここは{静|しず}かな{喫茶店|きっさてん}です。",
                en: "This is a quiet café.",
                literal: "Here as-for, quiet-na café is.",
                note: "な glues 静か onto the noun 喫茶店.",
              },
              {
                jp: "昨日はあまり静かじゃなかったです。",
                markup: "{昨日|きのう}はあまり{静|しず}かじゃなかったです。",
                en: "Yesterday wasn't very quiet.",
                literal: "Yesterday as-for, not-very quiet wasn't.",
              },
              {
                jp: "吉祥寺はとても便利な町です。",
                markup: "{吉祥寺|きちじょうじ}はとても{便利|べんり}な{町|まち}です。",
                en: "Kichijōji is a very convenient town.",
                literal: "Kichijōji as-for, very convenient-na town is.",
              },
              {
                jp: "健司さんは親切でした。",
                markup: "{健司|けんじ}さんは{親切|しんせつ}でした。",
                en: "Kenji-san was kind.",
                literal: "Kenji-san as-for, kind was.",
              },
            ],
          },
        ],
      },
      {
        id: "impostors-and-ii",
        heading: "The Three Famous Impostors & Irregular いい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now we solve Mochi's grudge! Most な-adjectives don't end in `-い`, so you can spot them from across the street (`静か`, `元気`, `便利`, `親切`). A tiny squad of **famous impostor な-adjectives**, however, happen to end in the sound `-い`—and trick every beginner once:",
              "• **`きれい` (pretty / clean)** → `きれいな猫` (a pretty cat), `きれいじゃないです` (not clean)\n• **`有名 (ゆうめい)` (famous)** → `有名な店` (a famous shop), `有名でした` (was famous)\n• **`嫌い (きらい)` (disliked)** → `嫌いな食べ物` (disliked food), `嫌いじゃないです` (don't dislike it)",
              "Why are `きれい` and `有名` secretly な-adjectives? Look at their kanji: `綺麗` and `有名` are two-kanji compound words whose final `い` is just part of the kanji pronunciation (`れい`, `めい`), *not* a dangling hiragana tail! Whenever a word is a neat two-kanji compound ending in `-い`, bet on な-adjective.",
              "And meet the **one irregular い-adjective** in the entire Japanese language: **`いい` (good)**! In the present positive, it's `いいです` (`いい天気ですね` — Nice weather!). The instant it conjugates into negative or past, however, it reveals its original classical root **`よい`**: **not good = `よくないです`**, **was good = `よかったです`**, **was not good = `よくなかったです`**. Never say `いくないです` or `いかったです`!",
              "You may also notice in Mika's and Kenji-san's dialogue that friends often drop `です` in casual speech—and here is one golden rule that separates natural Japanese from textbook glitches: **never attach `だ` to an い-adjective!** In casual speech, a な-adjective takes `だ` (`静かだ！` — It's quiet!; `きれいな猫だ！` — What a pretty cat!), while an い-adjective already finishes the sentence on its own (`おいしい！`, `寒かった！`, never `おいしいだ！`). Keeping that distinction clean right from N5 makes both your polite and casual Japanese sound remarkably polished.",
            ],
          },
          {
            type: "examples",
            title: "Irregular いい (Good) & Impostor きれい (Pretty/Clean) Side by Side",
            items: [
              {
                jp: "今日はいい天気ですね。",
                markup: "{今日|きょう}はいい{天気|てんき}ですね。",
                en: "It's nice weather today, isn't it?",
                literal: "Today as-for, good weather is-right.",
                note: "Present positive stays いい (before a noun or before です).",
              },
              {
                jp: "昨日はあまり天気がよくなかったです。",
                markup: "{昨日|きのう}はあまり{天気|てんき}がよくなかったです。",
                en: "The weather wasn't very good yesterday.",
                literal: "Yesterday as-for, not-very weather wasn't-good.",
                note: "All negative and past forms switch to the よ- stem: よくなかったです.",
              },
              {
                jp: "新しい部屋はとてもきれいです。",
                markup: "{新|あたら}しい{部屋|へや}はとてもきれいです。",
                en: "The new room is very clean.",
                literal: "New room as-for, very clean is.",
                note: "きれい means both 'pretty/beautiful' and 'clean/tidy' depending on context.",
              },
              {
                jp: "あの喫茶店はちょっと狭いですが、とても静かです。",
                markup: "あの{喫茶店|きっさてん}はちょっと{狭|せま}いですが、とても{静|しず}かです。",
                en: "That café is a little cramped, but it's very quiet.",
                literal: "That café as-for, a-bit narrow is-but, very quiet is.",
                note: "ちょっと softens a negative adjective gracefully before ですが ('but').",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Conjugate きれい or いい the Wrong Way!",
            wrong: {
              jp: "きれい猫ですね！昨日の映画はいかったです。",
              markup: "きれい{猫|ねこ}ですね！{昨日|きのう}の{映画|えいが}はいかったです。",
              literal: "Missing な on impostor きれい, and wrong stem on irregular いい.",
            },
            right: {
              jp: "きれいな猫ですね！昨日の映画はよかったです。",
              markup: "きれいな{猫|ねこ}ですね！{昨日|きのう}の{映画|えいが}はよかったです。",
              en: "What a pretty cat! Yesterday's movie was great.",
            },
            explanation:
              "きれい is a な-adjective (きれいな猫 / きれいじゃないです), and いい mutates to よ- for every conjugated form (よくないです, よかったです, よくなかったです).",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Dialing Intensity Up or Down: とても・すごく・ちょっと・すこし",
            body: "Boost any adjective with **とても** ('very' — polite & versatile) or **すごく** ('super / really' — warm everyday speech). Soften a complaint politely with **ちょっと** ('a bit') or **すこし** ('a little'): `この部屋はちょっと狭いです` ('This room is a little cramped') sounds far friendlier than a blunt complaint!",
          },
        ],
      },
      {
        id: "mochi-review-scene",
        heading: "Winning Back Mochi's Approval",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Armed with both adjective families, the three impostors, irregular `いい`, and polite intensifiers, Leo gets a second chance to describe Kissaten Kohaku's true boss—and Mochi finally grants him a slow, dignified purr.",
              "Before you read the rematch, tuck one bonus N5 secret into your pocket: **`好き (すき)`** ('liked') and **`嫌い (きらい)`** ('disliked') are *not* verbs in Japanese—they are **な-adjectives**! That is why Japanese says **`猫が好きです`** (literally 'Cats are likeable' — using **`が`** instead of `を`!) and **`納豆はあまり好きじゃないです`** ('I'm not very fond of natto'). Treating `好き` and `嫌い` as な-adjectives explains both their `が` particle and why they say `好きな音楽` ('favorite music') with `な` before a noun. Once that clicks, an entire corner of Japanese grammar snaps into focus.",
            ],
          },
          {
            type: "scene",
            title: "The Second Feline Performance Review",
            location: "Kissaten Kohaku · Sunny Window Sill",
            lines: [
              {
                speaker: "Leo",
                jp: "もち、ごめんね！もちは本当にきれいな猫だね。しかも、この町でとても有名な猫だ！",
                markup:
                  "もち、ごめんね！もちは{本当|ほんとう}にきれいな{猫|ねこ}だね。しかも、この{町|まち}でとても{有名|ゆうめい}な{猫|ねこ}だ！",
                en: "Sorry, Mochi! You really are a gorgeous cat. Plus, you're a very famous cat in this town!",
              },
              {
                speaker: "Mika",
                jp: "あはは、今度は「な」が完璧！昨日買ったおもちゃ、もちは気に入ったかな。",
                markup:
                  "あはは、{今度|こんど}は「な」が{完璧|かんぺき}！{昨日|きのう}{買|か}ったおもちゃ、もちは{気|き}に{入|い}ったかな。",
                en: "Ahaha, your な was spotless this time! I wonder if Mochi liked the toy we bought yesterday.",
              },
              {
                speaker: "Kenji-san",
                jp: "最初はあまり元気じゃなかったけど、今朝はすごく楽しそうだったよ。すごくいいおもちゃだったね。",
                markup:
                  "{最初|さいしょ}はあまり{元気|げんき}じゃなかったけど、{今朝|けさ}はすごく{楽|たの}しそうだったよ。すごくいいおもちゃだったね。",
                en: "At first she wasn't very energetic, but this morning she looked super happy. It was a really great toy.",
              },
              {
                speaker: "Leo",
                jp: "よかった！高くないおもちゃだったけど、気に入ってくれてうれしいです。",
                markup: "よかった！{高|たか}くないおもちゃだったけど、{気|き}に{入|い}ってくれてうれしいです。",
                en: "What a relief! It wasn't an expensive toy, so I'm glad she likes it.",
              },
            ],
            punchline:
              "Mochi allowed Leo exactly three chin scratches before returning to her royal nap—an A+ in cat grammar.",
          },
          {
            type: "scene",
            title: "Quick Café Taste-Test",
            location: "Kissaten Kohaku · Counter Seats",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "新しいブレンドだよ。味はどうかな。",
                markup: "{新|あたら}しいブレンドだよ。{味|あじ}はどうかな。",
                en: "Here's my new blend. How's the flavor?",
              },
              {
                speaker: "Leo",
                jp: "わあ、とてもおいしいです！あまり苦くないですね。",
                markup: "わあ、とてもおいしいです！あまり{苦|にが}くないですね。",
                en: "Whoa, it's really delicious! It's not very bitter at all.",
              },
              {
                speaker: "Mika",
                jp: "うん、香りもいいし、昨日よりちょっと甘い感じがする！",
                markup: "うん、{香|かお}りもいいし、{昨日|きのう}よりちょっと{甘|あま}い{感|かん}じがする！",
                en: "Yeah, the aroma is great too, and it feels a little sweeter than yesterday's!",
              },
            ],
            punchline: "Both cups were empty in four minutes—the highest compliment any kissaten master can receive.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "高い / 安い",
        reading: "たかい / やすい",
        meaning: "expensive (or tall) / cheap",
        note: "True い-adjectives",
      },
      {
        word: "新しい / 古い",
        reading: "あたらしい / ふるい",
        meaning: "new / old (for things)",
        note: "Do not use 古い for people's age",
      },
      { word: "静か (な)", reading: "しずか", meaning: "quiet", note: "な-adjective: 静かな店 / 静かでした" },
      { word: "便利 (な)", reading: "べんり", meaning: "convenient", note: "Opposite: 不便 (ふべん, inconvenient)" },
      { word: "親切 (な)", reading: "しんせつ", meaning: "kind, helpful", note: "な-adjective: 親切な人" },
      {
        word: "きれい (な)",
        reading: "きれい",
        meaning: "pretty, clean",
        note: "Famous impostor な-adjective (takes な, not くれない!)",
      },
      { word: "有名 (な)", reading: "ゆうめい", meaning: "famous", note: "Famous impostor な-adjective: 有名な店" },
      {
        word: "嫌い (な)",
        reading: "きらい",
        meaning: "disliked",
        note: "Impostor な-adjective; opposite of 好き (な)",
      },
      {
        word: "いい (よい)",
        reading: "いい / よい",
        meaning: "good",
        note: "Irregular: よくない, よかった, よくなかった",
      },
      {
        word: "とても / ちょっと",
        reading: "とても / ちょっと",
        meaning: "very / a little, a bit",
        note: "Handy degree adverbs before adjectives",
      },
    ],
    miniChecks: [
      {
        id: "l20-check-kirei",
        prompt: "How do you say 'This park is not clean' using きれい?",
        choices: [
          "この公園はきれくないです。",
          "この公園はきれいじゃないです。",
          "この公園はきれなかったです。",
          "この公園はきれいなじゃないです。",
        ],
        answerIndex: 1,
        explanation:
          "きれい is a な-adjective (not an い-adjective), so it conjugates like a noun: きれいじゃないです.",
      },
      {
        id: "l20-check-ii-past",
        prompt: "How do you say 'Yesterday's weather was good'?",
        choices: [
          "昨日の天気はいかったです。",
          "昨日の天気はいいでした。",
          "昨日の天気はよかったです。",
          "昨日の天気はよくなかったです。",
        ],
        answerIndex: 2,
        explanation:
          "いい is irregular and always uses the よ- stem in conjugated forms: past positive is よかったです.",
      },
      {
        id: "l20-check-i-past-neg",
        prompt: "Which sentence means 'That movie wasn't interesting'?",
        choices: [
          "あの映画はおもしろいじゃなかったです。",
          "あの映画はおもしろくなかったです。",
          "あの映画はおもしろかったじゃないです。",
          "あの映画はおもしろくないでした。",
        ],
        answerIndex: 1,
        explanation: "For い-adjectives, drop い and add くなかったです for past negative: おもしろくなかったです.",
      },
      {
        id: "l20-check-yuumei-noun",
        prompt: "Fill in the blank for 'a famous restaurant': ___ レストラン",
        choices: ["有名", "有名の", "有名な", "有名い"],
        answerIndex: 2,
        explanation:
          "有名 (ゆうめい) is an impostor な-adjective, so it needs な directly before a noun: 有名なレストラン.",
      },
    ],
    takeaway:
      "い-adjectives transform their own tail (〜い / 〜くない / 〜かった / 〜くなかった) and sit directly before nouns. な-adjectives conjugate just like nouns (です / じゃない / でした / じゃなかった) and add な before a noun. Remember the three famous impostors (きれい, 有名, 嫌い) and irregular いい → よ- (よくない・よかった), and you can describe anything in Japan smoothly.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Inspect adjective conjugation tables",
        reason: "Look up any い- or な-adjective to see its polite and plain forms side by side.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill い- and な-adjective tenses",
        reason: "Build automatic muscle memory for 〜くない, 〜かった, and 〜じゃなかった forms.",
      },
    ],
  },
};
