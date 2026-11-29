// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "volitional-and-plans": {
    slug: "volitional-and-plans",
    hook: {
      setting:
        "4:15 p.m. · Corner table at Kissaten Kohaku, spreading a folding hiking map of Mount Takao across the wooden tabletop",
      text: "Leo traces the scenic trail up Mount Takao with his finger and wants to say three subtly different things: first, an enthusiastic casual **'Let's go!'** to Mika (**`行こう！`**); second, a tentative **'I'm thinking of climbing early Sunday morning'** (**`登ろうと思っています`**); and third, a locked-in **'The cable car is scheduled to depart at 8:30'** (**`出発する予定です`**). All three run on today's sleek N4 toolkit: building the **Volitional Form (`意向形`)**, turning it into warm intentions with **`〜ようと思う / 〜ようと思っている`**, and pinning down firm schedules with **`〜予定だ / 〜予定です`**.",
    },
    sections: [
      {
        id: "volitional-conjugation",
        heading: "Building the Volitional Form (意向形): Casual 'Let's!' & 'I Shall!'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of the **Volitional Form (`意向形`)** as the casual, energetic twin of polite **`〜ましょう`** (`行きましょう` → **`行こう`**, `食べましょう` → **`食べよう`**). Better yet, it has **zero tricky exceptions** outside the usual two irregular verbs!",
              "Learn the three clean switches once:\n1. **Godan verbs**: shift the final **`-u` sound to the `-o` column** and add **`う`** (creating a long `-ō` sound!) →\n   • `行く` (`ku`) → **`行こう`** ('Let's go!')\n   • `飲む` (`mu`) → **`飲もう`** ('Let's drink!')\n   • `話す` (`su`) → **`話そう`** ('Let's talk!')\n   • `買う` (`u`) → **`買おう`** ('Let's buy!')\n   • `待つ` (`tsu`) → **`待とう`** ('Let's wait!')\n   • `帰る` (`ru`) → **`帰ろう`** ('Let's head home!')\n2. **Ichidan verbs**: drop `る`, add **`よう`** →\n   • `食べる` → **`食べよう`** ('Let's eat!')\n   • `見る` → **`見よう`** ('Let's watch!')\n   • `寝る` → **`寝よう`** ('Let's sleep!')\n3. **Irregular verbs**:\n   • `する` → **`しよう`** ('Let's do it!')\n   • `来る (くる)` → **`来よう (こよう)`** ('Let's come!' — note `こ`, not `き`!).",
              "Used on its own with friends, volitional form means **'Let's ~!'** (`そろそろ行こう！` — 'Let's get going soon!'). Add **`か`** at the end and it becomes **'Shall we ~? / Shall I ~?'** (`何を食べようか` — 'What shall we eat?'; `手伝おうか？` — 'Shall I help you?'). Talking to yourself, it even means **'Alright, I'll ~!'** (`よし、今夜は早く寝よう！` — 'Alright, I'll go to bed early tonight!').",
            ],
          },
          {
            type: "examples",
            title: "Volitional Form in Casual Speech ('Let's / Shall We / I'll')",
            items: [
              {
                jp: "そろそろ喫茶店を出ようか。",
                markup: "そろそろ{喫茶店|きっさてん}を{出|で}ようか。",
                en: "Shall we head out of the café soon?",
                literal: "Soon café leave-volitional-?",
                note: "Ichidan 出る → 出よう + か ('Shall we ~?').",
              },
              {
                jp: "よし、今日から毎日十分漢字を勉強しよう！",
                markup:
                  "よし、{今日|きょう}から{毎日|まいにち}{十分|じゅっぷん}{漢字|かんじ}を{勉強|べんきょう}しよう！",
                en: "Alright, starting today I'll study kanji for ten minutes every day!",
                literal: "Alright, today-from every-day 10-min kanji study-volitional!",
                note: "Making a peppy resolution to yourself!",
              },
              {
                jp: "重そうだね。半分持とうか？",
                markup: "{重|おも}そうだね。{半分|はんぶん}{持|も}とうか？",
                en: "That looks heavy. Shall I carry half?",
                literal: "Heavy-looks-right. Half hold-volitional-?",
                note: "Godan 持つ (tsu) → 持とう + か = casual friendly offer!",
              },
              {
                jp: "来月またここに来ようね！",
                markup: "{来月|らいげつ}またここに{来|こ}ようね！",
                en: "Let's come back here again next month, okay!",
                literal: "Next-month again here-to come-volitional-right!",
                note: "Irregular 来る → 来よう (こよう)!",
              },
            ],
          },
        ],
      },
      {
        id: "volitional-to-omou",
        heading: "Voicing Your Intentions: 〜ようと思う vs. 〜ようと思っている",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now here is why the Volitional Form is an absolute N4 superstar: snap **`と思う`** or **`と思っている`** directly onto it, and you unlock the single most natural way in Japanese to say **'I'm thinking of doing X!'**",
              "Notice the neat, subtle split between **`〜ようと思う`** and **`〜ようと思っている`**:\n• **`V(volitional) + と思います`** = **spontaneous decision made RIGHT NOW in the moment!** Imagine seeing sunshine outside and deciding on the spot: **`天気がいいから、今日は公園を歩こうと思います`** ('The weather's nice, so I think I'll walk through the park today!').\n• **`V(volitional) + と思っています`** = **an intention you have been holding onto for a while!** **`今年の夏、富士山に登ろうと思っています`** ('I've been thinking of climbing Mount Fuji this summer!'), **`来月、新しいカメラを買おうと思っています`** ('I'm thinking of buying a new camera next month!').",
              "Bonus cultural superpower: unlike **`つもりです`** (Lesson 31, which sounds firm and committed), **`〜ようと思っています`** sounds delightfully **humble, flexible, and natural**—leaving gentle room in case plans change! And even better, you CAN use **`〜ようと思っている`** to talk about a **third person's** ongoing intention (`ミカさんは来週京都へ行こうと思っているらしいよ` — 'Apparently Mika is thinking of going to Kyoto next week!').",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use Plain Dictionary Form Before と思う When You Mean 'I Plan / Think I'll Do X'!",
            wrong: {
              jp: "週末、高尾山に登ると思っています。",
              markup: "{週末|しゅうまつ}、{高尾山|たかおさん}に{登|のぼ}ると{思|おも}っています。",
              literal: "Dictionary form + と思う sounds like predicting someone else's action, not your own intention.",
            },
            right: {
              jp: "週末、高尾山に登ろうと思っています。",
              markup: "{週末|しゅうまつ}、{高尾山|たかおさん}に{登|のぼ}ろうと{思|おも}っています。",
              en: "I'm thinking of climbing Mount Takao this weekend.",
            },
            explanation:
              "For your own intention ('I'm thinking of doing X'), always use the Volitional Form before と思う / と思っている: 登ろうと思っています.",
          },
        ],
      },
      {
        id: "firm-schedules-yotei-da",
        heading: "Firm Itineraries & Official Schedules: 〜予定だ / 〜予定です",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare a casual dream (`登ろうと思っている` — 'I'm thinking of climbing') with a **locked-in calendar schedule**—flight times, meetings, booked hotels, or official events! That is **`予定 (よてい)`** ('schedule / plan')!",
              "Because **`予定`** is a regular noun, connecting to it follows the exact noun-modifier rule from Lesson 45:\n• **Verb (plain dictionary form) + `予定です`**: **`八時半に出発する予定です`** ('We are scheduled to depart at 8:30'); **`会議は三時に終わる予定です`** ('The meeting is scheduled to end at 3:00').\n• **Noun + `の予定です`**: **`来週は大阪出張の予定です`** ('Next week I'm scheduled for an Osaka business trip'); **`テストは金曜日の予定です`** ('The test is scheduled for Friday').",
              "Put all three N5/N4 plan tools on one clean spectrum from softest to firmest:\n1. **`〜ようと思っている`** = 'I'm thinking of ~' (tentative, flexible intention)\n2. **`〜つもりだ`** = 'I intend to ~' (personal commitment in your heart)\n3. **`〜予定だ`** = 'It is scheduled to ~' (booked on the calendar, official timetable!).",
            ],
          },
          {
            type: "examples",
            title: "Tentative Intentions (ようと思う) vs. Calendar Schedules (予定だ)",
            items: [
              {
                jp: "今度の休みは、家でゆっくり本を読もうと思っています。",
                markup:
                  "{今度|こんど}の{休|やす}みは、{家|いえ}でゆっくり{本|ほん}を{読|よ}もうと{思|おも}っています。",
                en: "On my next day off, I'm thinking of relaxing at home and reading a book.",
                literal: "Next day-off as-for, home-at leisurely book read-volitional am-thinking.",
              },
              {
                jp: "飛行機は午後二時に成田に到着する予定です。",
                markup:
                  "{飛行機|ひこうき}は{午後二時|ごごにじ}に{成田|なりた}に{到着|とうちゃく}する{予定|よてい}です。",
                en: "The airplane is scheduled to arrive at Narita at 2:00 p.m.",
                literal: "Airplane as-for, 2pm-at Narita-at arrive-schedule is.",
                note: "Official timetables always use V(dictionary) + 予定です.",
              },
              {
                jp: "来月の十五日に引っ越しの予定です。",
                markup: "{来月|らいげつ}の{十五日|じゅうごにち}に{引|ひ}っ{越|こ}しの{予定|よてい}です。",
                en: "The move is scheduled for the 15th of next month.",
                literal: "Next-month's 15th-on moving's schedule is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Plan-Strength Ladder: ようと思う vs. つもり vs. 予定",
            body: "• **Tentative thought**: `登ろうと思っています` ('I'm thinking of climbing')\n• **Personal resolve**: `登るつもりです` ('I intend / plan to climb')\n• **Calendar / official schedule**: `登る予定です` ('I'm scheduled to climb / It's on the itinerary')",
          },
        ],
      },
      {
        id: "mount-takao-hiking-plan",
        heading: "Mapping Out the Mount Takao Weekend Hike",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Over iced coffee and a trail map at Kissaten Kohaku, Leo, Mika, and Kenji-san hammer out their Sunday Mount Takao itinerary—switching naturally between casual `行こう`, tentative `〜ようと思っている`, and booked `〜予定です`.",
              "Notice one super-natural everyday shortcut you'll hear throughout both scenes: when friends are excited about an idea, they love doubling a volitional verb right out loud—**`寄ろう寄ろう！`** ('Yes, let's definitely stop by!') or **`行こう行こう！`** ('Let's go, let's go!'). And notice how cleanly Kenji-san pairs **`予定がある`** ('I have a scheduled commitment') with a warm alternative offer using volitional form (`持たせてあげよう！` — 'I'll send you off with some!'). Whether you are planning a casual coffee stop, a weekend mountain hike, or an international flight itinerary, you now have the exact right Japanese register for every level of certainty!",
            ],
          },
          {
            type: "scene",
            title: "Planning the Mount Takao Trail",
            location: "Kissaten Kohaku · Table Covered in Trail Maps",
            lines: [
              {
                speaker: "Leo",
                jp: "日曜日の高尾山、朝八時に新宿駅で集合する予定だよね？",
                markup:
                  "{日曜日|にちようび}の{高尾山|たかおさん}、{朝八時|あさはちじ}に{新宿駅|しんじゅくえき}で{集合|しゅうごう}する{予定|よてい}だよね？",
                en: "For Mount Takao on Sunday, we're scheduled to meet at Shinjuku Station at 8:00 a.m., right?",
              },
              {
                speaker: "Mika",
                jp: "うん！京王線に乗って、九時ごろ高尾山口に着く予定だよ。登りは歩いて、帰りはケーブルカーに乗ろうと思ってるんだ。",
                markup:
                  "うん！{京王線|けいおうせん}に{乗|の}って、{九時|くじ}ごろ{高尾山口|たかおさんぐち}に{着|つ}く{予定|よてい}だよ。{登|のぼ}りは{歩|ある}いて、{帰|かえ}りはケーブルカーに{乗|の}ろうと{思|おも}ってるんだ。",
                en: "Yep! We're scheduled to take the Keio Line and arrive at Takaosanguchi around 9:00. I'm thinking of hiking up and riding the cable car back down.",
              },
              {
                speaker: "Leo",
                jp: "いいね！頂上で温かいとろろそばを食べよう！あ、健司さんも一緒に行きませんか。",
                markup:
                  "いいね！{頂上|ちょうじょう}で{温|あたた}かいとろろそばを{食|た}べよう！あ、{健司|けんじ}さんも{一緒|いっしょ}に{行|い}きませんか。",
                en: "Sounds awesome! Let's eat hot yam soba at the summit! Oh, Kenji-san, won't you come with us too?",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう！でも日曜日は店の焙煎の予定があるんだ。その代わり、おいしいおにぎりを作って持たせてあげよう！",
                markup:
                  "ありがとう！でも{日曜日|にちようび}は{店|みせ}の{焙煎|ばいせん}の{予定|よてい}があるんだ。その{代|か}わり、おいしいおにぎりを{作|つく}って{持|も}たせてあげよう！",
                en: "Thanks! Though on Sunday I'm scheduled to roast beans for the shop. Instead, I'll make delicious rice balls and send you off with them!",
              },
            ],
            punchline:
              "Nothing motivates an 8:00 a.m. Sunday train like Kenji-san's homemade salmon rice balls and a mountain summit.",
          },
          {
            type: "scene",
            title: "Making a Spontaneous Stop on the Way Down",
            location: "Mount Takao · Halfway Trail Fork",
            lines: [
              {
                speaker: "Leo",
                jp: "ふぅ、頂上の景色、最高だったね！あ、あそこに名物の焼きだんご屋があるよ！ちょっと寄ろうか？",
                markup:
                  "ふぅ、{頂上|ちょうじょう}の{景色|けしき}、{最高|さいこう}だったね！あ、あそこに{名物|めいぶつ}の{焼|や}きだんご{屋|や}があるよ！ちょっと{寄|よ}ろうか？",
                en: "Phew, the summit view was incredible! Oh, there's the famous grilled dango stand over there! Shall we stop by for a sec?",
              },
              {
                speaker: "Mika",
                jp: "寄ろう寄ろう！お土産に健司さんの分も買っていこうと思うよ。",
                markup:
                  "{寄|よ}ろう{寄|よ}ろう！お{土産|みやげ}に{健司|けんじ}さんの{分|ぶん}も{買|か}っていこうと{思|おも}うよ。",
                en: "Yes, let's stop by! I think I'll buy some for Kenji-san as a souvenir too.",
              },
              {
                speaker: "Leo",
                jp: "ナイスアイデア！三時ごろには吉祥寺に戻る予定だから、まだ温かいまま渡せるね！",
                markup:
                  "ナイスアイデア！{三時|さんじ}ごろには{吉祥寺|きちじょうじ}に{戻|もど}る{予定|よてい}だから、まだ{温|あたた}かいまま{渡|わた}せるね！",
                en: "Great idea! We're scheduled to be back in Kichijōji around three, so we can hand them over while they're still warm!",
              },
            ],
            punchline: "Kenji-san got warm sesame dango at 3:04 p.m.—right on schedule.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "行こう / 食べよう / しよう / 来よう",
        reading: "いこう / たべよう / しよう / こよう",
        meaning: "let's go / eat / do / come (volitional)",
        note: "Godan -おう; Ichidan -よう; 来る → 来よう (こよう)",
      },
      {
        word: "〜ようと思う",
        reading: "〜ようとおもう",
        meaning: "I think I'll ~ (spontaneous decision)",
        note: "Built on Volitional Form + と思う",
      },
      {
        word: "〜ようと思っている",
        reading: "〜ようとおもっている",
        meaning: "I've been thinking of ~ (ongoing intention)",
        note: "Softer and more flexible than つもりです",
      },
      {
        word: "〜予定だ / 予定です",
        reading: "〜よていだ",
        meaning: "be scheduled to ~, plan to ~",
        note: "V(dictionary) + 予定 / Nの + 予定",
      },
      {
        word: "出発する / 到着する",
        reading: "しゅっぱつする / とうちゃくする",
        meaning: "to depart / to arrive",
        note: "Essential travel timetable verbs",
      },
      {
        word: "集合する",
        reading: "しゅうごうする",
        meaning: "to gather, meet up (as a group)",
        note: "八時に駅前で集合 = meet at 8:00 by the station",
      },
      {
        word: "頂上",
        reading: "ちょうじょう",
        meaning: "summit, mountaintop",
        note: "頂上の景色 = view from the summit",
      },
      {
        word: "名物",
        reading: "めいぶつ",
        meaning: "local specialty, famous regional treat",
        note: "Every Japanese town and mountain has a 名物!",
      },
      {
        word: "出張",
        reading: "しゅっちょう",
        meaning: "business trip",
        note: "大阪出張の予定です = scheduled for an Osaka business trip",
      },
      { word: "渡す", reading: "わたす", meaning: "to hand over", note: "Godan す verb → 渡せる (can hand over)" },
    ],
    miniChecks: [
      {
        id: "l53-check-volitional-godan",
        prompt: "What is the volitional form ('Let's drink!') of the Godan verb 飲む (のむ)?",
        choices: ["飲みよう", "飲もう", "飲まよう", "飲めう"],
        answerIndex: 1,
        explanation: "Godan verbs shift their final -u sound to the -o column + う: 飲む (mu) → 飲もう (mou).",
      },
      {
        id: "l53-check-volitional-kuru",
        prompt: "What is the volitional form of irregular 来る (くる — 'to come')?",
        choices: ["きよう", "くよう", "こよう", "くろう"],
        answerIndex: 2,
        explanation: "Irregular 来る becomes 来よう (こよう — ko-yō) in volitional form.",
      },
      {
        id: "l53-check-yootoomou",
        prompt: "How do you say 'I've been thinking of studying abroad next year' (留学する)?",
        choices: [
          "来年、留学すると思っています。",
          "来年、留学しようと思っています。",
          "来年、留学してと思っています。",
          "来年、留学したと思っています。",
        ],
        answerIndex: 1,
        explanation: "Use Volitional Form (する → しよう) + と思っています for an ongoing personal intention.",
      },
      {
        id: "l53-check-yotei",
        prompt: "How do you say 'The meeting is scheduled to start at 10:00' using 予定です?",
        choices: [
          "会議は十時に始まる予定です。",
          "会議は十時に始まろう予定です。",
          "会議は十時に始まって予定です。",
          "会議は十時に始まりの予定です。",
        ],
        answerIndex: 0,
        explanation: "Verbs attach to 予定です in plain dictionary form (始まる予定です); nouns use の予定です.",
      },
    ],
    takeaway:
      "Build the Volitional Form cleanly (Godan -おう, Ichidan -よう, する→しよう, 来る→こよう) for casual 'Let's!', 'Shall we?', and personal pep talks, snap it onto と思う / と思っている to express spontaneous or ongoing intentions humbly without sounding pushy, and use V(dictionary) / Nの + 予定です for firm calendar schedules, flights, meetings, weekend hikes, and official timetables across Japan so every plan lands with the exact confidence and warmth you intended.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill Volitional Form across all verb groups",
        reason: "Fast volitional recall makes 〜ようと思う automatic in real conversation.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 〜ようと思う, 〜つもり & 〜予定",
        reason: "See how intention and schedule markers appear in natural Japanese text.",
      },
    ],
  },

  "trying-prepping-regret": {
    slug: "trying-prepping-regret",
    hook: {
      setting:
        "5:45 p.m. · Leo's brand-new Kichijōji kitchen, thirty minutes before hosting Mika and Sato-san for his first home-cooked dinner",
      text: "Hosting dinner in a one-burner Tokyo kitchen is the ultimate stress test for three of the most beloved **`て`-form helper verbs** in all of Japanese! Leo dips a spoon into his homemade tomato sauce *to see how it tastes* (**`味見してみる`**), chills the drinks *in advance* so they're ready when guests knock (**`冷やしておく`**), and—one distracted second later—*accidentally* burns the garlic bread to a crisp (**`焦がしてしまった`**, spoken **`焦がしちゃった！`**). Master **`〜てみる`**, **`〜ておく` (`〜とく`)**, and **`〜てしまう` (`〜ちゃう / 〜じゃう`)** today, and your Japanese will instantly sound ten times more vivid and idiomatic.",
    },
    sections: [
      {
        id: "try-and-see-te-miru",
        heading: "Try It and See What Happens: V(て-form) + みる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap **`みる`** ('to look/see' — written in hiragana when used as a helper!) onto any verb's `て`-form, and **`〜てみる`** means **'try doing V to see what happens / give V a try!'**",
              "• `食べてみます` ('I'll try eating it / give it a taste!')\n• `このジャケットを着てみてもいいですか` ('May I try on this jacket?' — golden phrase in Tokyo clothing stores!)\n• `ちょっと健司さんに聞いてみますね` ('I'll try asking Kenji-san!')\n• `一度富士山に登ってみたいです` ('I want to try climbing Mount Fuji once!')",
              "Because **`みる`** is a regular Ichidan verb, it conjugates smoothly into every form you know: **`〜てみてください`** ('Please give it a try!'), **`〜てみよう`** ('Let's try ~!'), **`〜てみたい`** ('I want to try ~!'), and **`〜てみました`** ('I tried ~ and saw how it went!'). Notice how gentle and friendly **`〜てみてください`** sounds compared to a blunt command—inviting someone to 'give it a try!'",
            ],
          },
          {
            type: "examples",
            title: "Giving Things a Try With 〜てみる",
            items: [
              {
                jp: "すごくおいしいから、一口食べてみてください！",
                markup: "すごくおいしいから、{一口|ひとくち}{食|た}べてみてください！",
                en: "It's super delicious, so please try a bite!",
                literal: "Super delicious-because, one-bite eat-and-see-please!",
              },
              {
                jp: "すみません、このシャツを着てみてもいいですか。",
                markup: "すみません、このシャツを{着|き}てみてもいいですか。",
                en: "Excuse me, may I try on this shirt?",
                literal: "Excuse-me, this shirt wear-and-see-even good is-?",
                note: "Essential Japanese shopping phrase!",
              },
              {
                jp: "難しそうだけど、自分で作ってみよう！",
                markup: "{難|むずか}しそうだけど、{自分|じぶん}で{作|つく}ってみよう！",
                en: "It looks tricky, but let's try making it myself!",
                literal: "Difficult-looks-but, myself-by make-and-see-volitional!",
              },
            ],
          },
        ],
      },
      {
        id: "prep-ahead-te-oku",
        heading: "Do It in Advance (Or Leave It As-Is): V(て-form) + おく (Spoken 〜とく)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet the ultimate planner's helper verb: **`V(て-form) + おく`** (literally 'do V and place it down' — written in hiragana!). It expresses **doing something IN ADVANCE to prepare for the future**, OR **leaving something in a useful state on purpose**:",
              "• **Advance prep**: `パーティーの前に、飲み物を冷やしておきます` ('Before the party, I'll chill the drinks ahead of time'), `旅行の前にホテルを予約しておきました` ('I booked the hotel in advance before the trip'), `テストの前に単語を覚えておこう` ('Let's memorize the vocab ahead of time before the test!').\n• **Leaving something as-is**: `あとで使うから、はさみはテーブルの上に置いておいてね` ('I'll use them later, so leave the scissors on the table, okay!'), `窓を開けておきましょう` ('Let's leave the window open').",
              "Now catch the **casual spoken contraction** you will hear nonstop in Tokyo kitchens and offices: **`ておく`** shrinks cleanly into **`とく`**, and **`でおく`** shrinks into **`どく`**!\n• `買っておく` → **`買っとく`** ('I'll buy it ahead of time!')\n• `読んでおいて` → **`読んどいて`** ('Read it ahead of time, okay!')\n• `やっておきます` → **`やっときます`** ('I'll get it done ahead of time!')",
            ],
          },
          {
            type: "examples",
            title: "Prepping Ahead With 〜ておく (And Spoken 〜とく)",
            items: [
              {
                jp: "お客さんが来る前に、部屋を掃除しておきました。",
                markup: "お{客|きゃく}さんが{来|く}る{前|まえ}に、{部屋|へや}を{掃除|そうじ}しておきました。",
                en: "Before the guests arrived, I cleaned the room in advance.",
                literal: "Guests come-before, room cleaned-in-advance.",
              },
              {
                jp: "明日すぐ使えるように、充電しておこう。",
                markup: "{明日|あした}すぐ{使|つか}えるように、{充電|じゅうでん}しておこう。",
                en: "Let's charge it ahead of time so I can use it right away tomorrow.",
                literal: "Tomorrow right-away can-use-so-that, charge-in-advance-volitional.",
              },
              {
                jp: "あ、資料は机の上に置いとくね！",
                markup: "あ、{資料|しりょう}は{机|つくえ}の{上|うえ}に{置|お}いとくね！",
                en: "Oh, I'll leave the handouts on the desk for you!",
                literal: "Oh, handouts desk's top-on place-in-advance-right!",
                note: "Spoken contraction: 置いておく → 置いとく!",
              },
            ],
          },
        ],
      },
      {
        id: "regret-completion-te-shimau",
        heading: "Oops Moments & Clean Completion: V(て-form) + しまう (Spoken 〜ちゃう / 〜じゃう)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the single most expressive verb ending in everyday Japanese: **`V(て-form) + しまう`** (polite: **`〜てしまいます / 〜てしまいました`**)! It carries TWO vivid, unforgettable meanings—and context always tells you which one:",
              "1. **Oops / Regret / Accidental ('ended up doing / accidentally did!')**:\n   • `電車に傘を忘れてしまいました！` ('Oh no, I accidentally left my umbrella on the train!')\n   • `ガーリックブレッドを焦がしてしまった！` ('I accidentally burned the garlic bread!')\n   • `携帯の画面を割ってしまいました` ('I accidentally cracked my phone screen!')\n2. **Complete finish ('completely / all the way to the end!')**:\n   • `ケーキを全部食べてしまった！` ('I ate the entire cake!')\n   • `今日中にこの本を読んでしまいます` ('I'll finish reading this entire book by the end of today!')",
              "And memorize the **#1 spoken contraction in all of Japanese**: in casual conversation, **`てしまう`** squishes into **`ちゃう`** (`食べてしまう` → **`食べちゃう`**, past **`食べちゃった！`**; `忘れてしまった` → **`忘れちゃった！`**), and voiced **`でしまう`** squishes into **`じゃう`** (`飲んでしまった` → **`飲んじゃった！`**, `読んでしまった` → **`読んじゃった！`**)! Watch how `ちゃう / じゃう` conjugates just like a regular Godan `う`-verb (`忘れちゃった`, `食べちゃおう` 'let's just eat it all!'). Once you start using `〜ちゃった`, you immediately sound like a Tokyo local!",
            ],
          },
          {
            type: "pitfall",
            title: "Keep てしまう / ちゃう for Regret or Full Completion—Not Neutral Everyday Actions!",
            wrong: {
              jp: "毎朝、七時に起きてしまいます。",
              markup: "{毎朝|まいあさ}、{七時|しちじ}に{起|お}きてしまいます。",
              literal: "Sounds like 'Every morning I accidentally/regrettably wake up at seven!'",
            },
            right: {
              jp: "今朝、十時まで寝てしまいました！（or 毎朝七時に起きます。）",
              markup:
                "{今朝|けさ}、{十時|じゅうじ}まで{寝|ね}てしまいました！（or {毎朝|まいあさ}{七時|しちじ}に{起|お}きます。）",
              en: "This morning I accidentally slept in until ten! (Or: I wake up at seven every morning.)",
            },
            explanation:
              "〜てしまう adds unmistakable regret, accident, or total completion—so save it for oops moments (寝てしまった, 忘れてしまった) or finishing something completely (全部読んでしまった).",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three て-Form Helper Superpowers (+ Spoken Shortcuts)",
            body: "• **Try & see**: `〜てみる` (`食べてみる` — give it a try!)\n• **Prep ahead / leave as-is**: `〜ておく` → spoken **`〜とく / 〜どく`** (`冷やしとく` — chill in advance)\n• **Oops / Finish completely**: `〜てしまう` → spoken **`〜ちゃう / 〜じゃう`** (`忘れちゃった！` — accidentally forgot!)",
          },
          {
            type: "examples",
            title: "Everyday Oops & Completion Moments With 〜てしまう / 〜ちゃう",
            items: [
              {
                jp: "電車に大切なノートを忘れてしまいました。",
                markup: "{電車|でんしゃ}に{大切|たいせつ}なノートを{忘|わす}れてしまいました。",
                en: "I accidentally left my important notebook on the train.",
                literal: "Train-on important notebook forgot-regrettably.",
              },
              {
                jp: "ごめん、最後のプリン、食べちゃった！",
                markup: "ごめん、{最後|さいご}のプリン、{食|た}べちゃった！",
                en: "Sorry, I ended up eating the last custard pudding!",
                literal: "Sorry, last pudding ate-completely!",
              },
            ],
          },
        ],
      },
      {
        id: "first-apartment-dinner-party",
        heading: "Leo's First Home-Cooked Dinner Party",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step into Leo's brand-new Kichijōji apartment as Mika and Sato-san arrive for housewarming pasta—and witness `てみる`, `ておく (とく)`, and `てしまう (ちゃう)` rescue the evening with big laughs.",
              "Before you ring Leo's doorbell, catch one neat detail about **`〜ておく`** (`〜とく`) vs. Lesson 29's **`〜てある`**! Both deal with preparation—so how do they differ? **`〜ておく`** is an **active action YOU do (or did) ahead of time** (`飲み物を冷やしておいた` — 'I chilled the drinks ahead of time,' taking **`を`**). **`〜てある`** looks at the **resulting ready state sitting in front of you right now** (`飲み物が冷やしてある` — 'The drinks are chilled and ready,' taking **`が`**). Notice too how **`〜ちゃう / 〜じゃう`** can even sound playfully enthusiastic when finishing delicious food (`全部食べちゃった！` — 'We ate the whole thing in a flash!')—proving `てしまう` isn't only for disasters, it's for every vivid 'all gone / oops / done!' moment!",
              "Notice also how naturally these three helpers combine with polite requests and desires you already know: **`食べてみたい`** ('I want to try eating it'), **`読んでおいてください`** ('Please read it ahead of time'), and **`忘れてしまわないように`** ('So I don't accidentally forget it'). Master `てみる`, `ておく`, and `てしまう`, and your everyday Japanese suddenly gains real human warmth, humor, and foresight.",
            ],
          },
          {
            type: "scene",
            title: "Kitchen Prep, Tasting & One Smoking Toaster Oven",
            location: "Leo's New Apartment · Tiny Kitchen Counter",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、部屋すごくきれいになってる！おじゃまします！",
                markup: "わあ、{部屋|へや}すごくきれいになってる！おじゃまします！",
                en: "Whoa, your room looks super neat! Pardon the intrusion!",
              },
              {
                speaker: "Leo",
                jp: "ようこそ！ビールとウーロン茶、冷蔵庫で冷やしといたよ！あ、今トマトソースを作ったから、ちょっと味見してみて！",
                markup:
                  "ようこそ！ビールとウーロン{茶|ちゃ}、{冷蔵庫|れいぞうこ}で{冷|ひ}やしといたよ！あ、{今|いま}トマトソースを{作|つく}ったから、ちょっと{味見|あじみ}してみて！",
                en: "Welcome! I chilled beer and oolong tea in the fridge ahead of time! Oh, I just made tomato sauce, so try tasting a little!",
              },
              {
                speaker: "Sato-san",
                jp: "おお、プロみたいに美味しいですよ！あれ、レオさん、トースターから少し煙が出ていませんか？",
                markup:
                  "おお、プロみたいに{美味|おい}しいですよ！あれ、レオさん、トースターから{少|すこ}し{煙|けむり}が{出|で}ていませんか？",
                en: "Whoa, it's delicious like a pro! Wait, Leo, isn't a little smoke coming out of the toaster oven?",
              },
              {
                speaker: "Leo",
                jp: "うわああっ！！しゃべっていて、ガーリックブレッドを焦がしちゃった！！",
                markup: "うわああっ！！しゃべっていて、ガーリックブレッドを{焦|こ}がしちゃった！！",
                en: "Whoaaa!! I was chatting and accidentally burned the garlic bread!!",
              },
            ],
            punchline:
              "Leo scraped off the charcoal crust heroically while Sato-san opened the window (`窓を開けておきましょう!`) to clear the smoke.",
          },
          {
            type: "scene",
            title: "Clean Plates & Zero Leftovers",
            location: "Leo's Dining Table · 8:30 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あはは、パスタがあまりにもおいしくて、三人であっという間に全部食べちゃったね！",
                markup:
                  "あはは、パスタがあまりにもおいしくて、{三人|さんにん}であっという{間|ま}に{全部|ぜんぶ}{食|た}べちゃったね！",
                en: "Ahaha, the pasta was so delicious that the three of us ate the whole thing in a flash!",
              },
              {
                speaker: "Sato-san",
                jp: "本当にごちそうさまでした！あ、お皿を洗っておきますよ。",
                markup: "{本当|ほんとう}にごちそうさまでした！あ、お{皿|さら}を{洗|あら}っておきますよ。",
                en: "Thank you so much for the feast! Oh, I'll wash the plates ahead of time for you.",
              },
              {
                speaker: "Leo",
                jp: "いいよいいよ、お皿はあとで僕が洗うから、そのまま置いておいて！次は日本のカレーも作ってみようと思ってるんだ。",
                markup:
                  "いいよいいよ、お{皿|さら}はあとで{僕|ぼく}が{洗|あら}うから、そのまま{置|お}いておいて！{次|つぎ}は{日本|にほん}のカレーも{作|つく}ってみようと{思|おも}ってるんだ。",
                en: "No, no, I'll wash the plates later, so just leave them right there! Next time I'm thinking of trying to make Japanese curry too.",
              },
            ],
            punchline:
              "Even with one slightly crispy garlic-bread casualty, Leo's housewarming dinner was a roaring success—and every single plate was wiped clean.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜てみる",
        reading: "〜てみる",
        meaning: "try doing ~ to see what happens",
        note: "Written in hiragana; conjugates as Ichidan verb",
      },
      {
        word: "〜ておく (〜とく)",
        reading: "〜ておく",
        meaning: "do ~ in advance; leave ~ as-is",
        note: "Spoken contractions: ておく → とく, でおく → どく",
      },
      {
        word: "〜てしまう (〜ちゃう)",
        reading: "〜てしまう",
        meaning: "accidentally do ~ (regret); finish ~ completely",
        note: "Spoken contractions: てしまう → ちゃう, でしまう → じゃう",
      },
      {
        word: "味見する",
        reading: "あじみする",
        meaning: "to taste-test (food while cooking)",
        note: "ちょっと味見してみて！ = Try tasting a bit!",
      },
      {
        word: "焦がす",
        reading: "こがす",
        meaning: "to burn, scorch (food)",
        note: "Transitive Godan す → 焦がしちゃった",
      },
      { word: "煙", reading: "けむり", meaning: "smoke", note: "煙が出ている = smoke is coming out" },
      {
        word: "あっという間に",
        reading: "あっというまに",
        meaning: "in the blink of an eye, in a flash",
        note: "Super vivid everyday expression!",
      },
      {
        word: "充電する",
        reading: "じゅうでんする",
        meaning: "to charge (a battery/phone)",
        note: "充電しておこう = Let's charge it ahead of time",
      },
      {
        word: "おじゃまします",
        reading: "おじゃまします",
        meaning: "Excuse me for intruding (entering someone's home)",
        note: "Essential Japanese house-visit greeting",
      },
      { word: "一口", reading: "ひとくち", meaning: "one bite, one sip", note: "一口食べてみて！ = Try one bite!" },
    ],
    miniChecks: [
      {
        id: "l54-check-temiru",
        prompt: "You want to politely ask a shop clerk 'May I try on (着る) this coat?'",
        choices: [
          "このコートを着ておいてもいいですか。",
          "このコートを着てみてもいいですか。",
          "このコートを着てしまってもいいですか。",
          "このコートを着るみてもいいですか。",
        ],
        answerIndex: 1,
        explanation: "'Try doing X to see how it feels/fits' uses Vて + みる → 着てみてもいいですか.",
      },
      {
        id: "l54-check-teoku",
        prompt:
          "Before guests arrive, you chill drinks in advance (冷やす). Which sentence expresses advance preparation?",
        choices: [
          "飲み物を冷やしてしまいます。",
          "飲み物を冷やしてみます。",
          "飲み物を冷やしておきます。",
          "飲み物を冷やすおきます。",
        ],
        answerIndex: 2,
        explanation:
          "Doing something in advance to prepare for later uses Vて + おく: 冷やしておきます (casual: 冷やしとく).",
      },
      {
        id: "l54-check-jau",
        prompt: "What is the casual spoken contraction of 飲んでしまった ('I accidentally drank it all!')?",
        choices: ["飲んちゃった", "飲んじゃった", "飲んどいた", "飲んみた"],
        answerIndex: 1,
        explanation: "Voiced でしまう contracts to じゃう: 飲んでしまった → 飲んじゃった!",
      },
      {
        id: "l54-check-complete",
        prompt: "In この本はすごくおもしろくて、一日で全部読んでしまいました, what nuance does てしまいました carry?",
        choices: [
          "Deep regret that the book was terrible.",
          "Clean, total completion ('I finished reading the whole thing in one day!').",
          "Advance preparation for next week.",
          "Trying to read just one page.",
        ],
        answerIndex: 1,
        explanation: "With 全部 ('all/completely'), 〜てしまう expresses finishing something all the way to the end!",
      },
    ],
    takeaway:
      "Three て-form helper verbs pack huge expressive power into everyday Japanese: 〜てみる to try something and see what happens, 〜ておく (spoken 〜とく / 〜どく) to prepare ahead or leave something in place, and 〜てしまう (spoken 〜ちゃう / 〜じゃう) for accidental oops moments or clean, total completion in kitchens, offices, trains, and neighborhood cafés across Tokyo every single day.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill て-form for instant helper combinations",
        reason: "Fast て-form recall powers てみる, ておく, and てしまう effortlessly.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Spot spoken contractions とく & ちゃう",
        reason: "See how helper verbs and their contractions parse in real dialogue.",
      },
    ],
  },

  "transitive-intransitive-teapot": {
    slug: "transitive-intransitive-teapot",
    hook: {
      setting:
        "10:25 a.m. · Behind the wooden counter of Kissaten Kohaku, where Kenji-san's favorite porcelain teapot lies cracked in two",
      text: "Nobody saw what happened—only a faint *clink*, a suspiciously innocent calico cat grooming her paw three feet away, and a cracked teapot. In English, the exact same verb ('break') works both ways: 'Mochi **broke** the teapot' AND 'The teapot **broke**.' Japanese refuses to let you blur responsibility like that! Almost every physical action in Japanese comes in a **matched verb pair**: a **Transitive verb (`他動詞` + `を`)** when *someone* does the action (`もちが急須を壊した` — 'Mochi broke the teapot!'), and an **Intransitive verb (`自動詞` + `が`)** when it *simply happens* (`急須が壊れた` — 'The teapot broke!'). Master these pairs today and you'll finally stop accidentally confessing to crimes you didn't commit!",
    },
    sections: [
      {
        id: "agency-wo-vs-ga",
        heading: "Blame vs. Innocent Observation: Transitive (を) vs. Intransitive (が)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **Transitive (`他動詞`)** and **Intransitive (`自動詞`)** verbs as two different camera lenses:\n• **Transitive (`[Person] が [Object] を [Verb]`)** puts the spotlight on **the agent who did it!** `レオが窓を開けました` ('Leo opened the window!'), `誰かが電気をつけました` ('Someone turned on the light!'), `もちが急須を壊しました` ('Mochi broke the teapot!'). Notice the unmistakable fingerprint: **direct object particle `を`**!\n• **Intransitive (`[Thing] が [Verb]`)** removes the human culprit completely and describes **what happened to the object by itself!** `窓が開きました` ('The window opened!'), `電気がつきました` ('The light came on!'), `急須が壊れました` ('The teapot broke!'). Notice the unmistakable fingerprint: **subject particle `が`**!",
              "Pause and appreciate the social genius of this split! In Japan, if you drop a café mug by accident—or if a printer jams at work—saying **`プリンターが壊れました`** ('The printer broke' — intransitive + `が`) reports the problem calmly without pointing a dramatic finger of blame, whereas **`私がプリンターを壊しました`** ('I broke the printer' — transitive + `を`) explicitly takes full personal responsibility!",
            ],
          },
          {
            type: "examples",
            title: "Side-by-Side: Someone Did It (を) vs. It Happened (が)",
            items: [
              {
                jp: "窓を開けました。 / 窓が開きました。",
                markup: "{窓|まど}を{開|あ}けました。 / {窓|まど}が{開|あ}きました。",
                en: "I opened the window. / The window opened.",
                literal: "Window (object) opened. / Window (subject) opened.",
                note: "開ける (transitive + を) vs. 開く (intransitive + が).",
              },
              {
                jp: "電気をつけました。 / 電気がつきました。",
                markup: "{電気|でんき}をつけました。 / {電気|でんき}がつきました。",
                en: "I turned on the light. / The light turned on.",
                literal: "Light (object) turned-on. / Light (subject) came-on.",
                note: "つける (transitive + を) vs. つく (intransitive + が).",
              },
              {
                jp: "携帯を落としました。 / 携帯が落ちました。",
                markup: "{携帯|けいたい}を{落|お}としました。 / {携帯|けいたい}が{落|お}ちました。",
                en: "I dropped my phone. / My phone fell.",
                literal: "Phone (object) dropped. / Phone (subject) fell.",
                note: "落とす (transitive + を) vs. 落ちる (intransitive + が).",
              },
              {
                jp: "授業を始めます。 / 授業が始まります。",
                markup: "{授業|じゅぎょう}を{始|はじ}めます。 / {授業|じゅぎょう}が{始|はじ}まります。",
                en: "I'll start the class. / Class starts.",
                literal: "Class (object) start. / Class (subject) begins.",
              },
            ],
          },
        ],
      },
      {
        id: "core-n4-pairs",
        heading: "The Essential N4 Transitive / Intransitive Pairs (Plus Sound Clues!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You do NOT need to memorize pairs blindly—Japanese drops helpful **sound-pattern clues** across dozens of verbs!\n• **`-す` is ALWAYS Transitive!** Whenever one verb ends in **`す`**, that's the one YOU do to something (`消す` turn off / `消える` go out; `壊す` break / `壊れる` break by itself; `落とす` drop / `落ちる` fall; `直す` fix / `直る` get fixed; `出す` take out / `出る` come out).\n• **`-ある` is almost ALWAYS Intransitive** paired with **`-える` Transitive!** (`始まる` begin / `始める` start; `閉まる` close / `閉める` close something; `止まる` stop / `止める` stop something; `決まる` be decided / `決める` decide; `集まる` gather / `集める` collect; `見つかる` be found / `見つける` find!).",
              "Here is your core N4 cheat list of the 10 pairs you will use every single week:\n1. `開ける` / `開く` (open) · 2. `閉める` / `閉まる` (close)\n3. `つける` / `つく` (turn on) · 4. `消す` / `消える` (turn off)\n5. `始める` / `始まる` (start) · 6. `止める` / `止まる` (stop)\n7. `壊す` / `壊れる` (break) · 8. `落とす` / `落ちる` (drop/fall)\n9. `見つける` / `見つかる` (find) · 10. `入れる` / `入る` (put in / enter).",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Two Instant Sound Shortcuts (80% Accuracy!)",
            body: "• **Ends in `-す`?** → **Transitive (`を`)!** (`壊す`, `消す`, `落とす`, `直す`, `出す`, `起こす`)\n• **Ends in `-ある`?** → **Intransitive (`が`)!** (`閉まる`, `止まる`, `始まる`, `決まる`, `見つかる`, `集まる`)",
          },
        ],
      },
      {
        id: "intransitive-plus-te-iru",
        heading: "Describing Resulting States: Intransitive Verb + 〜ている",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now connect today's pairs straight back to Lesson 28 (`〜ている`) and Lesson 29 (`〜てある`)! When you walk into a room and see a **broken teapot, an open window, a switched-on light, or a closed shop**, which verb do you put into **`〜ている`**? **ALWAYS the INTRANSITIVE verb + `ている` (with `が`)!**",
              "• **`急須が壊れています`** ('The teapot is broken!') — NOT `壊しています` (which means someone is actively smashing it right now with a hammer!).\n• **`ドアが閉まっています`** ('The door is closed') — NOT `閉めています` (which means someone is currently pulling it shut!).\n• **`電気が消えています`** ('The light is off') — NOT `消しています` (which means someone is currently flipping the switch!).\n• **`財布が落ちていますよ！`** ('Hey, a wallet is lying/dropped on the ground!').",
              "Look how crystal-clear the whole system becomes: **`[Transitive] + ている`** = someone is actively in the middle of doing the action (`ドアを閉めている` — 'He's closing the door right now'). **`[Intransitive] + ている`** = the resulting state sitting in front of your eyes (`ドアが閉まっている` — 'The door is closed'). **`[Transitive] + てある`** = intentionally prepared state (`ドアが閉めてある` — 'The door has been closed on purpose')!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use a Transitive Verb + ている to Describe a Broken Object!",
            wrong: {
              jp: "このパソコンは壊しています。",
              markup: "このパソコンは{壊|こわ}しています。",
              literal: "Means 'This computer is currently smashing something!'",
            },
            right: {
              jp: "このパソコンは壊れています。",
              markup: "このパソコンは{壊|こわ}れています。",
              en: "This computer is broken.",
            },
            explanation:
              "To describe an object's current broken/open/closed state, always pair the INTRANSITIVE verb (壊れる, 開く, 閉まる, 消える) with 〜ている.",
          },
          {
            type: "examples",
            title: "Everyday Intransitive + ている State Reports",
            items: [
              {
                jp: "あ、部屋の電気がついたままになっていますよ。",
                markup: "あ、{部屋|へや}の{電気|でんき}がついたままになっていますよ。",
                en: "Oh, the room light is still left on!",
                literal: "Oh, room's light came-on-as-is has-become.",
              },
              {
                jp: "店のドアが閉まっているから、今日は休みかもしれません。",
                markup: "{店|みせ}のドアが{閉|し}まっているから、{今日|きょう}は{休|やす}みかもしれません。",
                en: "The shop door is closed, so it might be closed today.",
                literal: "Shop's door is-in-closed-state-because, today holiday might-be.",
              },
            ],
          },
        ],
      },
      {
        id: "teapot-mystery-at-kohaku",
        heading: "Who Broke Kenji-san's Favorite Teapot?",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step behind the counter of Kissaten Kohaku as Leo, Mika, and Kenji-san investigate the cracked teapot—hearing `壊す / 壊れる`, `落とす / 落ちる`, `開ける / 開く`, and `見つかる / 見つける` in action.",
              "Watch one extra pair sneak into the dialogue too: **`割る` (transitive — to crack/shatter something) vs. `割れる` (intransitive — to crack/shatter by itself)**! When Leo rushes in shouting **`急須が床に落ちて、割れています！`** ('The teapot fell on the floor and is cracked!'), he uses **two intransitive verbs in a row** (`落ちる` + `割れる`)—reporting the scene purely as an innocent witness without accusing anyone yet. Then, the moment Kenji-san asks **`だれが落としたんだろう`** ('I wonder who dropped it'), the verb flips to **transitive `落とす`** because now there's a suspect! Keep your ears tuned to that `が` vs. `を` camera switch and transitive/intransitive pairs will start clicking automatically everywhere you read or listen in Japan.",
              "And here is one reassuring tip so you never freeze mid-sentence: whenever you learn a new verb from now on, check whether it has a partner—like `閉める` (close something) and `閉まる` (close by itself)—and memorize them together in one tiny contrast pair (`ドアを閉める` vs. `ドアが閉まる`). Pairing them in real mini-scenes locks both halves into memory twice as fast as memorizing single words alone!",
            ],
          },
          {
            type: "scene",
            title: "The Case of the Cracked Teapot",
            location: "Kissaten Kohaku · Behind the Counter",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ、健司さん！大変です！棚の急須が床に落ちて、割れています！",
                markup:
                  "あっ、{健司|けんじ}さん！{大変|たいへん}です！{棚|たな}の{急須|きゅうす}が{床|ゆか}に{落|お}ちて、{割|わ}れています！",
                en: "Oh, Kenji-san! Disaster! The teapot from the shelf fell on the floor and is cracked!",
              },
              {
                speaker: "Kenji-san",
                jp: "えっ、本当かい！？さっきまでちゃんと棚に置いてあったのに……だれが落としたんだろう。",
                markup:
                  "えっ、{本当|ほんとう}かい！？さっきまでちゃんと{棚|たな}に{置|お}いてあったのに……だれが{落|お}としたんだろう。",
                en: "Wait, really?! It was sitting neatly on the shelf just a minute ago… I wonder who dropped it.",
              },
              {
                speaker: "Mika",
                jp: "あ、見て！窓が少し開いているよ！きっと強い風が入ってきて、急須が落ちたんだね……あっ、それとも……",
                markup:
                  "あ、{見|み}て！{窓|まど}が{少|すこ}し{開|あ}いているよ！きっと{強|つよ}い{風|かぜ}が{入|はい}ってきて、{急須|きゅうす}が{落|お}ちたんだね……あっ、それとも……",
                en: "Oh, look! The window is slightly open! Surely a strong gust of wind came in and the teapot fell… oh, or else…",
              },
              {
                speaker: "Leo",
                jp: "もちが棚に飛び乗って、急須を落としたのかも！ほら、もちの近くにかけらが一枚落ちていますよ！",
                markup:
                  "もちが{棚|たな}に{飛|と}び{乗|の}って、{急須|きゅうす}を{落|お}としたのかも！ほら、もちの{近|ちか}くにかけらが{一枚|いちまい}{落|お}ちていますよ！",
                en: "Maybe Mochi jumped onto the shelf and knocked the teapot down! Look, a shard is lying right near Mochi!",
              },
            ],
            punchline:
              "Mochi looked straight at all three humans, yawned magnificently, and refused to testify without a lawyer.",
          },
          {
            type: "scene",
            title: "Fixing It With Kintsugi Gold",
            location: "Kissaten Kohaku · Next Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、急須は直せそうですか。新しい急須を一緒に見つけましょうか。",
                markup:
                  "{健司|けんじ}さん、{急須|きゅうす}は{直|なお}せそうですか。{新|あたら}しい{急須|きゅうす}を{一緒|いっしょ}に{見|み}つけましょうか。",
                en: "Kenji-san, does it look like you can fix the teapot? Shall we find a new one together?",
              },
              {
                speaker: "Kenji-san",
                jp: "いや、大丈夫だよ！友達の職人に金継ぎで直してもらうことにしたんだ。来週にはきれいに直るよ。",
                markup:
                  "いや、{大丈夫|だいじょうぶ}だよ！{友達|ともだち}の{職人|しょくにん}に{金継|きんつ}ぎで{直|なお}してもらうことにしたんだ。{来週|らいしゅう}にはきれいに{直|なお}るよ。",
                en: "No, it's totally fine! I decided to have my craftsperson friend repair it with kintsugi gold. By next week it'll be beautifully fixed.",
              },
              {
                speaker: "Mika",
                jp: "わあ、素敵！じゃあ、今のうちに棚のドアはちゃんと閉めておこうね、もちに見つからないように！",
                markup:
                  "わあ、{素敵|すてき}！じゃあ、{今|いま}のうちに{棚|たな}のドアはちゃんと{閉|し}めておこうね、もちに{見|み}つからないように！",
                en: "Whoa, lovely! Then while we're at it, let's keep the cabinet door properly closed so Mochi doesn't discover it!",
              },
            ],
            punchline:
              "A week later, the teapot returned gleaming with a golden kintsugi seam—even prettier than before Mochi's 'wind gust.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "開ける / 開く",
        reading: "あける / あく",
        meaning: "to open [something] / to open (by itself)",
        note: "Transitive (を) / Intransitive (が)",
      },
      {
        word: "閉める / 閉まる",
        reading: "しめる / しまる",
        meaning: "to close [something] / to close (by itself)",
        note: "ドアが閉まっている = The door is closed",
      },
      {
        word: "つける / つく",
        reading: "つける / つく",
        meaning: "to turn on / to come on (lights, power)",
        note: "電気がついています = The light is on",
      },
      {
        word: "消す / 消える",
        reading: "けす / きえる",
        meaning: "to turn off, erase / to go out, disappear",
        note: "-す marks the transitive half!",
      },
      {
        word: "壊す / 壊れる",
        reading: "こわす / こわれる",
        meaning: "to break [something] / to break, be broken",
        note: "壊れています = It is broken",
      },
      {
        word: "落とす / 落ちる",
        reading: "おとす / おちる",
        meaning: "to drop [something] / to fall, lie dropped",
        note: "財布が落ちています = A wallet is lying on the ground",
      },
      {
        word: "直す / 直る",
        reading: "なおす / なおる",
        meaning: "to fix [something] / to get fixed",
        note: "来週には直ります = It'll be fixed by next week",
      },
      {
        word: "見つける / 見つかる",
        reading: "みつける / みつかる",
        meaning: "to find [something] / to be found",
        note: "鍵が見つかりました！ = My keys turned up!",
      },
      {
        word: "急須",
        reading: "きゅうす",
        meaning: "Japanese teapot",
        note: "Traditional side-handled ceramic teapot",
      },
      {
        word: "金継ぎ",
        reading: "きんつぎ",
        meaning: "kintsugi (repairing pottery with gold lacquer)",
        note: "Celebrates breakage and repair as part of an object's history",
      },
    ],
    miniChecks: [
      {
        id: "l55-check-state",
        prompt:
          "You walk up to a café and notice the front door is closed. Which sentence describes that state accurately?",
        choices: ["ドアを閉めています。", "ドアが閉まっています。", "ドアを閉まっています。", "ドアが閉めています。"],
        answerIndex: 1,
        explanation: "Resulting states take the INTRANSITIVE verb + ている with が: ドアが閉まっています.",
      },
      {
        id: "l55-check-su-clue",
        prompt: "Using the '-す' sound clue, which verb is TRANSITIVE (takes を)?",
        choices: ["消える (きえる)", "落ちる (おちる)", "壊す (こわす)", "閉まる (しまる)"],
        answerIndex: 2,
        explanation: "Verbs ending in -す (壊す, 消す, 落とす, 直す) are always transitive and take を.",
      },
      {
        id: "l55-check-keys",
        prompt: "Your lost keys finally turned up! Which sentence naturally says 'My keys were found!'?",
        choices: ["鍵を見つけました！", "鍵が見つかりました！", "鍵を見つかりました！", "鍵が見つけました！"],
        answerIndex: 1,
        explanation:
          "鍵が見つかりました (intransitive 見つかる + が) means 'My keys turned up / were found!' (while 鍵を見つけました means 'I found the keys!').",
      },
      {
        id: "l55-check-fallen",
        prompt: "You see someone's glove lying on the sidewalk. Which sentence means 'A glove is lying dropped there'?",
        choices: [
          "手袋を落としていますよ。",
          "手袋が落ちていますよ。",
          "手袋が落としていますよ。",
          "手袋を落ちていますよ。",
        ],
        answerIndex: 1,
        explanation:
          "Intransitive 落ちる + ている with が describes an object lying dropped on the ground: 手袋が落ちていますよ.",
      },
    ],
    takeaway:
      "Japanese separates human action from spontaneous events through matched verb pairs: Transitive verbs (often -す or -える, taking を) show who did it, while Intransitive verbs (often -ある or -える, taking が) describe what happened—and Intransitive + ている describes resulting states like ドアが閉まっている and 急須が壊れている without ever blaming the wrong suspect or confessing to an accident you didn't even cause yourself.",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Compare transitive & intransitive verb pairs",
        reason: "Look up pairs like 開ける/開く, 消す/消える, and 見つける/見つかる with examples.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect を vs. が in real pair sentences",
        reason: "Practice spotting agency vs. resulting states inside full Japanese sentences.",
      },
    ],
  },

  "making-changes-and-mama": {
    slug: "making-changes-and-mama",
    hook: {
      setting:
        "7:15 a.m. · Leo's apartment, waking up on the sofa with the ceiling light blazing, the TV murmuring, and his glasses still on his nose",
      text: "Leo fell asleep studying Japanese flashcards at midnight and woke up with *everything left untouched*: the light still on (**`電気をつけたまま`**), the window still open (**`窓を開けたまま`**), and his notebook still spread across his chest! Half an hour later, he tidies up his desk (**`机をきれいにする`**) and turns the TV volume down (**`音を小さくする`**). Today we pair two crisp N4 tools—**making deliberate changes (`くする / にする`)** vs. **leaving states unchanged (`〜まま`)**—plus a quick, super-natural bonus: **soft cause with `〜て / 〜で`** (`聞いて安心した`).",
    },
    sections: [
      {
        id: "making-changes-ku-suru-ni-suru",
        heading: "Deliberately Changing Something: い-Adj くする & な-Adj / N にする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 21, you learned **`〜くなる / 〜になる`** ('to become [X]' naturally, on its own—`部屋がきれいになりました`, 'The room became clean'). Now meet its active, roll-up-your-sleeves twin: **`〜くする / 〜にする`** ('to intentionally MAKE something [X]')!",
              "The formula is 100% identical—just swap `なる` for **`する`**, and mark the thing you are changing with **`を`**:\n• **い-adjective**: drop `い` + **`くする`** → **`テレビの音を小さくしました`** ('I made the TV volume smaller / turned it down'), **`コーヒーを温かくします`** ('I'll warm up the coffee'), **`説明を短くしてください`** ('Please make the explanation shorter').\n• **な-adjective**: add **`にする`** → **`部屋をきれいにしました`** ('I made the room clean / tidied it up'), **`静かにしてください`** ('Please be quiet!').\n• **Noun**: add **`にする`** → **`明日の会議は三時にします`** ('Let's make/set tomorrow's meeting for 3:00'), **`息子を医者にしたい`** ('wants to make their son a doctor').",
              "Hear how neatly **`〜くなる`** (`が`) and **`〜くする`** (`を`) mirror Lesson 55's intransitive vs. transitive split! `部屋がきれいになった` = the room got clean (focus on result); `部屋をきれいにした` = I intentionally cleaned the room (focus on your action!).",
            ],
          },
          {
            type: "examples",
            title: "Making Deliberate Changes With 〜くする & 〜にする",
            items: [
              {
                jp: "すみません、エアコンをもう少し涼しくしてもいいですか。",
                markup: "すみません、エアコンをもう{少|すこ}し{涼|すず}しくしてもいいですか。",
                en: "Excuse me, may I turn the AC a little cooler?",
                literal: "Excuse-me, AC more a-little cool-make-even good is-?",
                note: "い-adjective 涼しい → 涼しくする.",
              },
              {
                jp: "図書館では静かにしてください。",
                markup: "{図書館|としょかん}では{静|しず}かにしてください。",
                en: "Please keep quiet in the library.",
                literal: "Library-in quiet-make-please.",
                note: "な-adjective 静か → 静かにする.",
              },
              {
                jp: "机の上をきれいにしてから勉強を始めました。",
                markup: "{机|つくえ}の{上|うえ}をきれいにしてから{勉強|べんきょう}を{始|はじ}めました。",
                en: "I started studying after tidying up my desk.",
                literal: "Desk's top clean-making-after, study started.",
              },
              {
                jp: "食べ物を大切にしてください。",
                markup: "{食|た}べ{物|もの}を{大切|たいせつ}にしてください。",
                en: "Please take good care of / cherish food.",
                literal: "Food important-make-please.",
                note: "大切にする ('cherish / take care of') is a gorgeous everyday expression!",
              },
            ],
          },
        ],
      },
      {
        id: "leaving-unchanged-mama",
        heading: "Leaving a State Untouched: 〜まま ('While Still / Without Changing')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip to Leo waking up on his sofa at 7:15 a.m.! Whenever you do Action B while **leaving State A completely unchanged**—especially when normally you *would* have changed it!—Japanese uses the noun **`まま`** ('as-is / remaining in that state'):",
              "Watch the exact connection rules right before **`まま`**:\n• **Verb (completed state)** → **ALWAYS plain past `た`-form + `まま`!** **`電気をつけたまま寝てしまいました`** ('I fell asleep with the light still turned on!'), **`靴を履いたまま入らないでください`** ('Please don't enter with your shoes still on!').\n• **Verb (negative state)** → **`ない`-form + `まま`**: **`朝ご飯を食べないまま家を出た`** ('I left home still not having eaten breakfast').\n• **い-adjective**: keeps `い` → `熱いまま食べる` ('eat it while it's still hot').\n• **な-adjective**: takes **`な`** → `きれいなまま残っている` ('remains still clean').\n• **Noun / Demonstrative**: takes **`の`** → **`そのまま`** ('just like that / as it is!'), `子供のままだ` ('still a child at heart').",
              "Pause and put a giant gold star next to **`そのまま`** ('just as it is!'): when a store clerk asks if you need a bag for a single bottle of tea, or asks whether to warm up your sandwich, saying **`そのままで大丈夫です！`** ('Just as it is is fine!') is one of the smoothest native phrases you will ever use in Tokyo!",
            ],
          },
          {
            type: "pitfall",
            title: "Use た-Form (Not て-Form or Dictionary Form!) Before まま for Positive Verbs!",
            wrong: {
              jp: "テレビをつけるまま寝てしまいました。",
              markup: "テレビをつけるまま{寝|ね}てしまいました。",
              literal: "Dictionary form つける cannot describe an already-on state before まま.",
            },
            right: {
              jp: "テレビをつけたまま寝てしまいました。",
              markup: "テレビをつけたまま{寝|ね}てしまいました。",
              en: "I fell asleep with the TV still turned on.",
            },
            explanation:
              "For positive verbs before まま, always use the plain past た-form (つけたまま, 開けたまま, 履いたまま, 着たまま) to show the state was already set and left unchanged.",
          },
          {
            type: "examples",
            title: "Unchanged States With 〜まま & そのまま",
            items: [
              {
                jp: "メガネをかけたままお風呂に入ってしまいました。",
                markup: "メガネをかけたままお{風呂|ふろ}に{入|はい}ってしまいました。",
                en: "I accidentally got into the bath with my glasses still on!",
                literal: "Glasses put-on-as-is bath-into entered-accidentally.",
              },
              {
                jp: "靴は脱がないで、そのまま入ってください。",
                markup: "{靴|くつ}は{脱|ぬ}がないで、そのまま{入|はい}ってください。",
                en: "Don't take off your shoes—please come right in as you are.",
                literal: "Shoes taking-off-without, that-as-is enter-please.",
                note: "そのまま = 'just as it is / as you are.'",
              },
              {
                jp: "窓を開けたまま出かけないでくださいね。",
                markup: "{窓|まど}を{開|あ}けたまま{出|で}かけないでくださいね。",
                en: "Please don't go out leaving the window open, okay!",
                literal: "Window opened-as-is go-out-not-please.",
              },
            ],
          },
        ],
      },
      {
        id: "soft-cause-te-de",
        heading: "Soft Cause & Natural Reaction: 〜て / 〜で ('Because of / Upon Hearing')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, unlock a sleek, super-common N4 use of **`て / で`** that connects a **cause** smoothly to an **automatic reaction, feeling, or inability**—without sounding as heavy as `から` or `ので`!",
              "• **Verbs (`て`-form / `なくて`)**: **`そのニュースを聞いて安心しました`** ('I heard that news and felt relieved'), **`忙しくて行けませんでした`** ('I was busy and couldn't go'), **`道がわからなくて困りました`** ('I didn't know the way and was in trouble').\n• **い-adjectives (`くて`)**: **`荷物が重くて持てません`** ('The luggage is so heavy I can't carry it!'), **`うれしくて涙が出ました`** ('I was so happy tears came out!').\n• **な-adjectives & Nouns (`で`)**: **`台風で電車が止まりました`** ('Because of the typhoon, the trains stopped'), **`風邪で会社を休みました`** ('I took off work due to a cold').",
              "Watch the one clean boundary: just like `と` and `のに`, causal **`〜て / 〜で`** connects to **natural results, feelings, or inability** (`困った`, `安心した`, `行けなかった`, `止まった`)—not deliberate commands or invitations (`台風で家にいましょう` is wrong; use `台風だから` for invitations!).",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Change, Unchanged & Soft Cause — Three Crisp Patterns",
            body: "• **Deliberate change**: `音を小さくする` / `部屋をきれいにする` (takes `を`)\n• **Left unchanged**: `電気をつけたまま` / `そのまま` (Vた + まま; Vない + まま)\n• **Soft cause → natural result/feeling**: `聞いて安心した`, `重くて持てない`, `台風で電車が止まった`",
          },
          {
            type: "examples",
            title: "Linking Soft Causes to Feelings & Events With 〜て / 〜で",
            items: [
              {
                jp: "テストに合格して、本当にうれしかったです。",
                markup: "テストに{合格|ごうかく}して、{本当|ほんとう}にうれしかったです。",
                en: "I passed the test and was truly happy!",
                literal: "Test-in passing, truly was-happy.",
              },
              {
                jp: "昨日の大雨で、公園の道が濡れています。",
                markup: "{昨日|きのう}の{大雨|おおあめ}で、{公園|こうえん}の{道|みち}が{濡|ぬ}れています。",
                en: "Because of yesterday's heavy rain, the park paths are wet.",
                literal: "Yesterday's heavy-rain-due-to, park's paths are-wet.",
              },
            ],
          },
        ],
      },
      {
        id: "sofa-nap-morning-scene",
        heading: "Waking Up With All the Lights On",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Peek into Leo's Kichijōji apartment on a groggy Thursday morning—and follow him to Kissaten Kohaku, where `〜まま`, `〜くする / 〜にする`, and causal `〜て / 〜で` tie the whole morning together.",
              "Notice one subtle, super-helpful contrast as you read: **`〜まま`** almost always implies a slight surprise or contrast—doing Action B while leaving State A untouched even though normally you'd change it (`電気をつけたまま寝た`, `靴を履いたまま入った`, `メガネをかけたままお風呂に入った`). Compare that with **`そのまま`** at a shop counter (`サンドイッチはそのままで大丈夫です`), which warmly tells the clerk 'no need to warm it up or slice it—leave it just as it is!' And notice how causal **`〜て / 〜で`** (`勉強して眠くて`, `大雨で遅れていた`, `無事に着いて安心しました`) strings cause and feeling together in one smooth, natural breath without sounding stiff or overly formal.",
              "Keep this handy three-part checklist in your back pocket for everyday life in Japan: when you want to adjust something yourself (room temperature, music volume, desk clutter), reach for **`〜くする / 〜にする`**; when something stays untouched or you want an item left as-is at a shop counter, reach for **`〜まま / そのまま`**; and when a weather event or piece of good news sparks an automatic feeling or result, link it effortlessly with **`〜て / 〜くて / 〜で`**.",
            ],
          },
          {
            type: "scene",
            title: "Morning Rescue After an Accidental Sofa Nap",
            location: "Leo's Apartment · 7:15 a.m.",
            lines: [
              {
                speaker: "Leo (muttering)",
                jp: "うわっ、もう七時十五分！？電気をつけたまま、ソファで寝ちゃったよ……しかもメガネもかけたままだった！",
                markup:
                  "うわっ、もう{七時|しちじ}{十五分|じゅうごふん}！？{電気|でんき}をつけたまま、ソファで{寝|ね}ちゃったよ……しかもメガネもかけたままだった！",
                en: "Whoa, it's already 7:15?! I fell asleep on the sofa with the light still on… and my glasses were still on too!",
              },
              {
                speaker: "Leo (on phone with Mika)",
                jp: "おはようミカ！昨日は遅くまで勉強して眠くて、服を着たまま寝ちゃったんだ。",
                markup:
                  "おはようミカ！{昨日|きのう}は{遅|おそ}くまで{勉強|べんきょう}して{眠|ねむ}くて、{服|ふく}を{着|き}たまま{寝|ね}ちゃったんだ。",
                en: "Morning Mika! Yesterday I studied late and was so sleepy I fell asleep with my clothes still on.",
              },
              {
                speaker: "Mika",
                jp: "あはは、無理しないでね！風邪をひかないように、今夜は部屋を暖かくして、ちゃんと布団で寝なよ！",
                markup:
                  "あはは、{無理|むり}しないでね！{風邪|かぜ}をひかないように、{今夜|こんや}は{部屋|へや}を{暖|あたた}かくして、ちゃんと{布団|ふとん}で{寝|ね}なよ！",
                en: "Ahaha, don't push yourself! So you don't catch a cold, warm up your room tonight and sleep properly in your futon!",
              },
            ],
            punchline:
              "Leo splashed cold water on his face, tidied up his flashcards (`机をきれいにして`), and still made the 8:10 Chūō Line train.",
          },
          {
            type: "scene",
            title: "Quick Convenience-Store Stop on the Way to Work",
            location: "Kichijōji Konbini · Checkout Counter",
            lines: [
              {
                speaker: "Clerk",
                jp: "おはようございます。こちらのサンドイッチ、温めますか。袋はおつけしますか。",
                markup: "おはようございます。こちらのサンドイッチ、{温|あたた}めますか。{袋|ふくろ}はおつけしますか。",
                en: "Good morning. Shall I warm up this sandwich? Would you like a bag?",
              },
              {
                speaker: "Leo",
                jp: "あ、サンドイッチはそのままで大丈夫です！袋もいりません。",
                markup: "あ、サンドイッチはそのままで{大丈夫|だいじょうぶ}です！{袋|ふくろ}もいりません。",
                en: "Oh, the sandwich is fine just as it is! I don't need a bag either.",
              },
              {
                speaker: "Sato-san (walking in)",
                jp: "おはようございます、レオさん！さっき大雨で電車が少し遅れていたけど、無事に着いて安心しましたね。",
                markup:
                  "おはようございます、レオさん！さっき{大雨|おおあめ}で{電車|でんしゃ}が{少|すこ}し{遅|おく}れていたけど、{無事|ぶじ}に{着|つ}いて{安心|あんしん}しましたね。",
                en: "Good morning, Leo! Earlier the trains were a bit delayed due to heavy rain, so I'm relieved we arrived safely.",
              },
            ],
            punchline:
              "One breezy そのままで大丈夫です at the register—Leo sounded like he had lived in Kichijōji for ten years.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜くする / 〜にする",
        reading: "〜くする / 〜にする",
        meaning: "to deliberately make something [adj/noun]",
        note: "音を小さくする = turn down volume; 部屋をきれいにする = tidy room",
      },
      {
        word: "〜まま",
        reading: "〜まま",
        meaning: "leaving a state unchanged, while still ~",
        note: "Positive verbs take た-form: 電気をつけたまま",
      },
      {
        word: "そのまま",
        reading: "そのまま",
        meaning: "just as it is, as you are",
        note: "そのままで大丈夫です = Fine just as it is!",
      },
      {
        word: "大切にする",
        reading: "たいせつにする",
        meaning: "to cherish, take good care of",
        note: "体を大切にしてください = Please take care of your health",
      },
      {
        word: "〜て / 〜で (cause)",
        reading: "〜て / 〜で",
        meaning: "because of ~, due to ~ (soft cause)",
        note: "Pairs with feelings, results, or inability (台風で止まった)",
      },
      { word: "困る", reading: "こまる", meaning: "to be troubled, in a bind", note: "道がわからなくて困った" },
      {
        word: "涙が出る",
        reading: "なみだがでる",
        meaning: "tears come out",
        note: "うれしくて涙が出た = I was so happy I cried",
      },
      {
        word: "台風 / 大雨",
        reading: "たいふう / おおあめ",
        meaning: "typhoon / heavy rain",
        note: "Classic causal で nouns: 台風で中止になった",
      },
      {
        word: "エアコン",
        reading: "エアコン",
        meaning: "air conditioner / heater unit",
        note: "In Japan, wall AC units both cool and heat",
      },
      { word: "布団", reading: "ふとん", meaning: "Japanese futon bedding", note: "布団で寝る = sleep in a futon" },
    ],
    miniChecks: [
      {
        id: "l56-check-kusuru",
        prompt: "How do you say 'Please make the music volume smaller (小さい)'?",
        choices: [
          "音楽の音を小さくしてください。",
          "音楽の音を小さいにしてください。",
          "音楽の音を小さくなってください。",
          "音楽の音を小さくてしてください。",
        ],
        answerIndex: 0,
        explanation: "Deliberately changing something with an い-adjective uses drop い + くする: 小さくしてください.",
      },
      {
        id: "l56-check-mama",
        prompt: "Which sentence correctly says 'I went out leaving the air conditioner turned on (つける)'?",
        choices: [
          "エアコンをつけるまま出かけました。",
          "エアコンをつけてまま出かけました。",
          "エアコンをつけたまま出かけました。",
          "エアコンがつくまま出かけました。",
        ],
        answerIndex: 2,
        explanation: "Positive verbs before まま ALWAYS use plain past た-form: エアコンをつけたまま.",
      },
      {
        id: "l56-check-cause-de",
        prompt:
          "Choose the right particle: 強い風 ___ 電車の運転が止まりました ('Due to strong wind, train service stopped').",
        choices: ["に", "で", "を", "へ"],
        answerIndex: 1,
        explanation: "Nouns express soft cause/reason for events with particle で: 強い風で, 台風で, 風邪で.",
      },
      {
        id: "l56-check-sonomama",
        prompt:
          "A bakery clerk asks if they should slice your loaf of bread, and you want it untouched. What is the natural reply?",
        choices: [
          "そのままで大丈夫です！",
          "それくして大丈夫です！",
          "それにまま大丈夫です！",
          "そのままにしてはいけません！",
        ],
        answerIndex: 0,
        explanation: "そのままで大丈夫です ('It's fine just as it is!') is the idiomatic everyday phrase.",
      },
    ],
    takeaway:
      "Distinguish active change from untouched states: use い-adj くする and な-adj/N にする (with を) when you intentionally alter something (音を小さくする, 部屋をきれいにする), use Vた + まま / そのまま when a state stays unchanged (電気をつけたまま寝た), and link soft causes to natural results or feelings cleanly with 〜て / 〜くて / 〜で every time you narrate daily life, chores, or rainy morning commutes anywhere in Japan without hesitation.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 〜くする, 〜まま & causal 〜て/で",
        reason: "Inspect real sentences showing intentional change vs. untouched states.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Practice た-form & adjective く forms",
        reason: "Both 〜まま and 〜くする build directly on instant stem recall.",
      },
    ],
  },
};
