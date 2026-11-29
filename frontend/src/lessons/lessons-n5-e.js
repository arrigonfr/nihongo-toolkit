// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "prepared-states-and-without-doing": {
    slug: "prepared-states-and-without-doing",
    hook: {
      setting:
        "6:50 p.m. · A secretly decorated Kissaten Kohaku ten minutes before Kenji-san's surprise birthday party",
      text: "Leo pushes open the café door and freezes in delight: the wooden tables are neatly pushed together, paper lanterns are hung along the beam, cold drinks are already chilled in the fridge, and a handwritten 'Happy Birthday!' banner is taped cleanly across the espresso bar. Nobody is actively hanging banners right now—everything was *deliberately prepared ahead of time*. In Japanese, that exact 'someone thoughtfully set this up' feeling has its own dedicated grammar engine: **`〜てある`**. Meanwhile, Mika bursts through the door completely drenched because she dashed out *without* taking an umbrella—unlocking today's second sleek N5 tool: **`〜ないで`** ('without doing X').",
    },
    sections: [
      {
        id: "prepared-state-te-aru",
        heading: "Deliberately Prepared States: Transitive Verb + 〜てある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Lesson 28, you saw how `〜ている` describes a state you simply observe (`窓が開いています` — 'The window is open'). Now imagine someone opened that window **on purpose** to air out the café before guests arrive, or wrote a name on a whiteboard *intentionally* so nobody forgets it. That is **`V(て-form) + ある`** (polite: **`〜てあります`**)!",
              "Here is the exact structural recipe for **`〜てある`**:\n1. Use a **transitive verb** (a verb that normally takes an object someone acts on—`開ける` to open something, `書く` to write something, `並べる` to line things up, `予約する` to reserve something, `冷やす` to chill something).\n2. Put the verb in **`て`-form + `あります`** (`開けてあります`, `書いてあります`, `並べてあります`, `予約してあります`).\n3. Notice the particle shift! Because you are now describing the **resulting state of the object** (not who did it), the object usually switches from `を` to **`が`** (or **`は`** when it's already the topic): `テーブルの上に料理が並べてあります` ('Dishes have been set out on the table'), `ホテルはもう予約してあります` ('The hotel is already reserved!').",
              "Listen to how reassuring **`〜てあります`** sounds in real life! When you tell a coworker `資料は机の上に置いてあります` ('The handouts have been placed on the desk') or tell a friend `ビールは冷蔵庫で冷やしてありますよ` ('The beer is already chilling in the fridge for you!'), you are quietly signaling: *'Relax—someone already took care of it on purpose.'*",
              "One subtle detail worth remembering: because `〜てある` highlights the *result* of preparation rather than the person who did it, you almost never mention the doer with `が`. If you want to say *who* did the action, use normal past tense (`ミカさんが料理を並べました` — 'Mika set out the dishes'). If you want to spotlight the ready state waiting for you, use **`料理が並べてあります`**!",
            ],
          },
          {
            type: "examples",
            title: "Seeing Deliberate Preparation With 〜てあります",
            items: [
              {
                jp: "黒板に今日の予定が書いてあります。",
                markup: "{黒板|こくばん}に{今日|きょう}の{予定|よてい}が{書|か}いてあります。",
                en: "Today's schedule is written on the blackboard.",
                literal: "Blackboard-on today's schedule (subject) written-exists.",
                note: "Someone intentionally wrote it there so everyone can read it.",
              },
              {
                jp: "レストランはもう予約してありますから、安心してください。",
                markup: "レストランはもう{予約|よやく}してありますから、{安心|あんしん}してください。",
                en: "The restaurant is already reserved, so please don't worry.",
                literal: "Restaurant as-for, already reserved-exists-because, relax-please.",
                note: "When the prepared thing is the topic, は replaces が cleanly.",
              },
              {
                jp: "パーティーのために、部屋がきれいに飾ってあります。",
                markup: "パーティーのために、{部屋|へや}がきれいに{飾|かざ}ってあります。",
                en: "The room has been decorated nicely for the party.",
                literal: "Party's sake-for, room (subject) neatly decorated-exists.",
              },
              {
                jp: "窓が開けてあります。部屋が涼しいですね。",
                markup: "{窓|まど}が{開|あ}けてあります。{部屋|へや}が{涼|すず}しいですね。",
                en: "The window has been left open (on purpose). The room is cool, isn't it?",
                literal: "Window (subject) opened-exists. Room cool is-right.",
              },
            ],
          },
        ],
      },
      {
        id: "te-aru-vs-te-iru",
        heading: "〜てある vs. 〜ている: The One-Question Difference",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Learners love asking: 'Wait—what is the actual difference between **`窓が開いています`** (`開く` + `ている`) and **`窓が開けてあります`** (`開ける` + `てある`)?' Both translate into English as 'The window is open!'",
              "Here is the one-question test that separates them cleanly every time: **Does the sentence hint that a human deliberately did it for a purpose?**\n• **`窓が開いています`** (`開く` intransitive + `ている`): Pure neutral observation. Maybe the wind blew it open, maybe someone forgot to close it—you're just reporting the fact that it's open.\n• **`窓が開けてあります`** (`開ける` transitive + `てある`): Intentional human preparation. Someone opened it *on purpose* to let fresh air in before guests arrive!",
              "Same with lights (`電気がついています` — 'The light is on' [neutral fact] vs. `電気がつけてあります` — 'The light has been left on for you' [thoughtful gesture!]). Notice the grammatical pair too: **`〜ている`** for states pairs with **intransitive verbs** (`開く`, `つく`, `閉まる`), while **`〜てある`** pairs with **transitive verbs** (`開ける`, `つける`, `閉める`)!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Side-by-Side: 〜ている vs. 〜てある",
            body: "• **Neutral state (`〜ている` + intransitive)**: `ドアが閉まっています` (The door is closed — neutral fact)\n• **Prepared state (`〜てある` + transitive)**: `ドアが閉めてあります` (The door has been intentionally closed for a reason)\n• **Written / placed / reserved**: `名前が書いてあります`, `切符が買ってあります`, `準備がしてあります`",
          },
        ],
      },
      {
        id: "without-doing-naide",
        heading: "Doing B Without Doing A: V(ない-form) + で",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip to Mika's rain-soaked entrance! How do you say you did one action **without** doing another—'I left home without taking an umbrella,' 'I drank coffee without putting in sugar,' 'I read the menu without using a dictionary'? Simply take the **`ない`-form** of Verb A and snap on **`で`**: **`[V1 ないで]、[V2]`**!",
              "You already saw `〜ないでください` ('please don't do ~') in Lesson 27. Drop `ください` and follow `〜ないで` with a second verb instead, and it transforms instantly into **'doing V2 without doing V1'**!\n• `傘を持たないで出かけました` ('I went out without taking an umbrella')\n• `砂糖を入れないでコーヒーを飲みます` ('I drink coffee without putting in sugar')\n• `朝ご飯を食べないで会社へ行きました` ('I went to work without eating breakfast')",
              "Notice a second handy nuance of **`〜ないで`**: it also means **'instead of doing V1, I do V2'**! When Mika says `バスに乗らないで、歩いて帰ろう` ('Instead of riding the bus, let's walk home'), she is using the exact same `〜ないで` bridge. One tiny syllable, two super-natural everyday meanings!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜なくて When You Mean 'Without Doing A, I Did B'!",
            wrong: {
              jp: "辞書を見なくて日本語の本を読みました。",
              markup: "{辞書|じしょ}を{見|み}なくて{日本語|にほんご}の{本|ほん}を{読|よ}みました。",
              literal: "〜なくて implies cause ('because I didn't look'), not 'without looking.'",
            },
            right: {
              jp: "辞書を見ないで日本語の本を読みました。",
              markup: "{辞書|じしょ}を{見|み}ないで{日本語|にほんご}の{本|ほん}を{読|よ}みました。",
              en: "I read a Japanese book without looking at a dictionary.",
            },
            explanation:
              "To express doing an action without doing another (or instead of another), always use V(ない-form) + で (見ないで, 食べないで, 持たないで).",
          },
          {
            type: "examples",
            title: "Everyday 'Without Doing / Instead of Doing' With 〜ないで",
            items: [
              {
                jp: "今朝は朝ご飯を食べないで家を出ました。",
                markup: "{今朝|けさ}は{朝|あさ}ご{飯|はん}を{食|た}べないで{家|いえ}を{出|で}ました。",
                en: "This morning I left the house without eating breakfast.",
                literal: "This-morning as-for, breakfast eating-without house left.",
              },
              {
                jp: "コーヒーは砂糖を入れないで飲みます。",
                markup: "コーヒーは{砂糖|さとう}を{入|い}れないで{飲|の}みます。",
                en: "I drink coffee without putting sugar in.",
                literal: "Coffee as-for, sugar putting-in-without drink.",
              },
              {
                jp: "エレベーターを使わないで、階段で上がりました。",
                markup: "エレベーターを{使|つか}わないで、{階段|かいだん}で{上|あ}がりました。",
                en: "Instead of using the elevator, I went up by the stairs.",
                literal: "Elevator using-without, stairs-by went-up.",
              },
              {
                jp: "何も言わないで帰ってしまいました。",
                markup: "{何|なに}も{言|い}わないで{帰|かえ}ってしまいました。",
                en: "He went home without saying anything.",
                literal: "Anything saying-without returned-home.",
              },
            ],
          },
        ],
      },
      {
        id: "surprise-party-scene",
        heading: "Kenji-san's Surprise Birthday at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Everything is set, the cake is hidden in the back fridge, and Mika just sprinted in from the sudden rainstorm. Listen to how naturally `〜てあります` and `〜ないで` bounce off each other in the final five minutes before Kenji-san returns from the coffee roaster.",
              "Notice how in casual conversation with Leo, Mika shortens `並べてあります` to `並べてある` and `冷やしてあります` to `冷やしてある`—keeping the exact same warm 'taken care of on purpose' nuance while matching friends' relaxed register. Meanwhile, Kenji-san's reaction `どうして電気が消してあるんだ？` ('Why have the lights been turned off?') shows why `〜てある` is so expressive: the moment he sees the dark café, he immediately senses a human hand behind the switch!",
            ],
          },
          {
            type: "scene",
            title: "Five Minutes Before the Surprise",
            location: "Kissaten Kohaku · Secret Party Setup",
            lines: [
              {
                speaker: "Mika",
                jp: "ごめんごめん！傘を持たないで出ちゃったから、びしょ濡れだよ！準備は大丈夫？",
                markup:
                  "ごめんごめん！{傘|かさ}を{持|も}たないで{出|で}ちゃったから、びしょ{濡|ぬ}れだよ！{準備|じゅんび}は{大丈夫|だいじょうぶ}？",
                en: "Sorry, sorry! I dashed out without an umbrella so I'm soaked! Is the prep all good?",
              },
              {
                speaker: "Leo",
                jp: "バッチリだよ！テーブルも並べてあるし、お皿とフォークも出してあります。",
                markup: "バッチリだよ！テーブルも{並|なら}べてあるし、お{皿|さら}とフォークも{出|だ}してあります。",
                en: "Spotless! The tables are lined up, and plates and forks are already set out too.",
              },
              {
                speaker: "Mika",
                jp: "ケーキは？冷蔵庫に入れてある？",
                markup: "ケーキは？{冷蔵庫|れいぞうこ}に{入|い}れてある？",
                en: "What about the cake? Is it put in the fridge?",
              },
              {
                speaker: "Leo",
                jp: "うん、ちゃんと冷やしてあるよ！あと、ろうそくも二十本用意してあります。",
                markup:
                  "うん、ちゃんと{冷|ひ}やしてあるよ！あと、ろうそくも{二十本|にじゅっぽん}{用意|ようい}してあります。",
                en: "Yep, it's properly chilled! Also, I've got twenty candles ready.",
              },
            ],
            punchline:
              "Kenji-san was turning fifty-eight, not twenty, yet he graciously accepted Leo's deeply flattering candle math.",
          },
          {
            type: "scene",
            title: "The Big Reveal",
            location: "Kissaten Kohaku · Lights Off, Then ON!",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "ただいま……って、あれ？どうして電気が消してあるんだ？",
                markup: "ただいま……って、あれ？どうして{電気|でんき}が{消|け}してあるんだ？",
                en: "I'm back… wait, huh? Why have the lights been turned off?",
              },
              {
                speaker: "Leo & Mika",
                jp: "健司さん、お誕生日おめでとうございます！",
                markup: "{健司|けんじ}さん、お{誕生日|たんじょうび}おめでとうございます！",
                en: "Happy birthday, Kenji-san!",
              },
              {
                speaker: "Kenji-san",
                jp: "うわあ、びっくりした！何も言わないでこんな素敵な準備をしてくれたのか！",
                markup:
                  "うわあ、びっくりした！{何|なに}も{言|い}わないでこんな{素敵|すてき}な{準備|じゅんび}をしてくれたのか！",
                en: "Whoa, you got me! You prepared all this wonderfully without saying a word!",
              },
            ],
            punchline:
              "Even Mochi wore a tiny paper birthday hat for exactly four seconds before batting it off with royal dignity.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜てある (〜てあります)",
        reading: "〜てある",
        meaning: "has been done (prepared state)",
        note: "Pairs with transitive verbs; marks the prepared thing with が or は",
      },
      {
        word: "〜ないで",
        reading: "〜ないで",
        meaning: "without doing ~; instead of doing ~",
        note: "Attaches to plain negative ない-form",
      },
      {
        word: "並べる",
        reading: "ならべる",
        meaning: "to line up, set out",
        note: "Transitive Ichidan verb → 並べてあります",
      },
      { word: "飾る", reading: "かざる", meaning: "to decorate", note: "Transitive Godan verb → 飾ってあります" },
      {
        word: "冷やす",
        reading: "ひやす",
        meaning: "to chill, cool something",
        note: "Transitive Godan す verb → 冷やしてあります",
      },
      {
        word: "予約する",
        reading: "よやくする",
        meaning: "to reserve, book",
        note: "予約してあります = It's already reserved",
      },
      {
        word: "用意する",
        reading: "よういする",
        meaning: "to prepare, get ready",
        note: "用意してあります = It's already prepared",
      },
      { word: "砂糖", reading: "さとう", meaning: "sugar", note: "砂糖を入れないで = without putting in sugar" },
      { word: "階段", reading: "かいだん", meaning: "stairs", note: "階段で上がる = go up by the stairs" },
      {
        word: "安心する",
        reading: "あんしんする",
        meaning: "to feel relieved, not worry",
        note: "安心してください = Please rest assured",
      },
    ],
    miniChecks: [
      {
        id: "l29-check-tearu",
        prompt:
          "You want to tell a guest 'The cold tea is already chilled in the fridge for you.' Which sentence uses 〜てある correctly?",
        choices: [
          "冷蔵庫に冷たいお茶が冷やしてあります。",
          "冷蔵庫に冷たいお茶を冷やしています。",
          "冷蔵庫に冷たいお茶が冷やないであります。",
          "冷蔵庫に冷たいお茶が冷やすあります。",
        ],
        answerIndex: 0,
        explanation:
          "Use [Object] が + transitive て-form + あります to describe a state deliberately prepared ahead of time.",
      },
      {
        id: "l29-check-naide",
        prompt: "How do you say 'I went to school without eating breakfast'?",
        choices: [
          "朝ご飯を食べてないで学校へ行きました。",
          "朝ご飯を食べないで学校へ行きました。",
          "朝ご飯を食べなくで学校へ行きました。",
          "朝ご飯を食べませんで学校へ行きました。",
        ],
        answerIndex: 1,
        explanation: "Attach で directly to the plain negative ない-form: 食べない + で → 食べないで.",
      },
      {
        id: "l29-check-contrast",
        prompt: "What is the nuance difference between 窓が開いています and 窓が開けてあります?",
        choices: [
          "They mean completely opposite things (open vs. closed).",
          "開いています is a neutral observation; 開けてあります implies someone opened it on purpose.",
          "開けてあります is past tense, while 開いています is future tense.",
          "開いています is polite, while 開けてあります is rude.",
        ],
        answerIndex: 1,
        explanation:
          "Intransitive + ている reports a neutral state; transitive + てある highlights that someone intentionally prepared that state.",
      },
      {
        id: "l29-check-instead",
        prompt: "What does タクシーに乗らないで、歩いて帰りました mean?",
        choices: [
          "I rode a taxi and walked home.",
          "Because I rode a taxi, I didn't walk home.",
          "Instead of taking a taxi, I walked home.",
          "Please don't take a taxi home.",
        ],
        answerIndex: 2,
        explanation: "V1 ないで + V2 expresses doing V2 without doing (or instead of doing) V1.",
      },
    ],
    takeaway:
      "Use transitive verb + 〜てあります (marking the item with が or は) to describe a state someone intentionally prepared ahead of time (予約してあります, 書いてあります). And snap で onto any verb's plain negative ない-form (〜ないで) to say 'without doing A' or 'instead of doing A' (傘を持たないで出かけました).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 〜てある and 〜ている sentences",
        reason: "Inspect real examples of prepared states and 〜ないで clauses side by side.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill て-form and ない-form speed",
        reason: "Fast recall of both forms makes 〜てある and 〜ないで effortless.",
      },
    ],
  },

  "likes-skills-and-nominalizing": {
    slug: "likes-skills-and-nominalizing",
    hook: {
      setting: "7:20 p.m. · A lively Kichijōji izakaya, where Leo's team is hosting his official office welcome dinner",
      text: "Sitting across from Buchō Takahashi and three smiling coworkers, Leo gets the classic icebreaker: 'What are your hobbies? What are you good at?' He already knows how to say `コーヒーが好きです` ('I like coffee'). Easy! That's a noun. Wait—how on earth do you say 'I like *cooking*,' 'I'm good at *taking photos*,' or 'I'm terrible at *singing*'? You can't slap `が好き` directly onto a verb (`料理を作るが好き` crashes immediately!). Today you learn Japanese's most elegant magic trick: wrapping any plain verb in the tiny bubble **`の`** (or **`こと`**) to turn an entire action into a noun—unlocking **`〜のが好き`**, **`〜のが上手`**, and **`〜のが下手`**!",
    },
    sections: [
      {
        id: "ga-family-predicates",
        heading: "Why Likes, Skills & Understanding All Take が (Never を!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before we turn verbs into nouns, lock in one rock-solid N5 particle family. In English, 'like,' 'understand,' and 'can do' are active verbs with direct objects. In Japanese, **likes, dislikes, skills, understanding, and ability** are framed as *qualities of the thing itself*, so the thing you like, understand, or are good at is marked with **`が`**—never `を`!",
              "Meet the six VIP members of the **`が`-squad**:\n• **`好き (すき)`** (な-adj) — liked (`音楽が好きです` — I like music)\n• **`嫌い (きらい)`** (な-adj) — disliked (`辛い食べ物が嫌いです` — I dislike spicy food)\n• **`上手 (じょうず)`** (な-adj) — skillful / good at (`日本語が上手ですね` — You're good at Japanese!)\n• **`下手 (へた)`** (な-adj) — unskilled / bad at (`絵が下手です` — I'm bad at drawing)\n• **`わかる`** (Godan verb) — to understand (`英語がわかります` — I understand English)\n• **`できる`** (Ichidan verb) — to be able to do (`料理ができます` — I can cook)",
              "Quick cultural superpower for **`上手 (じょうず)`**: use `上手` warmly to **compliment other people** (`ミカさんは料理が上手ですね！` — 'Mika, you're great at cooking!'), yet **never call *yourself* `上手`**—in Japanese modesty culture, calling yourself `上手` sounds like bragging! For your own skills, say `少しできます` ('I can do it a little') or use **`得意 (とくい)`** ('a strong point of mine') when sharing a specialty humbly. Calling *yourself* **`下手`** ('I'm terrible at singing!'), on the other hand, is completely normal and gets instant warm laughs—just avoid calling *someone else* `下手` to their face!",
            ],
          },
          {
            type: "examples",
            title: "The が-Squad in Everyday Conversation",
            items: [
              {
                jp: "私は日本の古い映画が好きです。",
                markup: "{私|わたし}は{日本|にほん}の{古|ふる}い{映画|えいが}が{好|す}きです。",
                en: "I like old Japanese movies.",
                literal: "I as-for, Japan's old movies (subject) likeable is.",
              },
              {
                jp: "健司さんはコーヒーを淹れるのが本当に上手ですね。",
                markup: "{健司|けんじ}さんはコーヒーを{淹|い}れるのが{本当|ほんとう}に{上手|じょうず}ですね。",
                en: "Kenji-san, you're really skilled at brewing coffee!",
                literal: "Kenji-san as-for, coffee brewing-thing (subject) truly skillful is-right.",
              },
              {
                jp: "私は漢字が少しわかります。",
                markup: "{私|わたし}は{漢字|かんじ}が{少|すこ}しわかります。",
                en: "I understand kanji a little.",
                literal: "I as-for, kanji (subject) a-little understand.",
                note: "Never say 漢字をわかります—わかる always takes が!",
              },
              {
                jp: "僕は絵がとても下手です。",
                markup: "{僕|ぼく}は{絵|え}がとても{下手|へた}です。",
                en: "I'm really bad at drawing.",
                literal: "I as-for, pictures (subject) very unskilled is.",
              },
            ],
          },
        ],
      },
      {
        id: "nominalizer-no",
        heading: "Turning Any Verb Into a Noun With の (〜のが好き・上手・下手)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now here is the magic bubble! Take any verb in its **plain dictionary form** (`食べる`, `走る`, `写真を撮る`, `料理を作る`) and put **`の`** directly after it. Instantly, **`[Plain Verb] + の`** turns the entire action into a **noun**—just like English '-ing' ('eating,' 'running,' 'taking photos')!",
              "Watch how effortlessly that plugs straight into every predicate on the `が`-squad:\n• **`[Plain Verb] のが好きです`** = I like [verb]ing → `写真を撮るのが好きです` ('I like taking photos')\n• **`[Plain Verb] のが上手です`** = [Someone] is good at [verb]ing → `ミカさんは歌うのが上手です` ('Mika is good at singing')\n• **`[Plain Verb] のが下手です`** = I'm bad at [verb]ing → `私は早く起きるのが下手です` ('I'm terrible at waking up early')",
              "And it doesn't stop with `好き` and `上手`! Once `[Plain Verb] + の` becomes a noun, it can be the **topic (`のは`)**, **subject (`のが`)**, or **object (`のを`)** of *any* sentence! Look at these everyday gems: `日本語を話すのは楽しいです` ('Speaking Japanese is fun!'), `漢字を覚えるのは大変です` ('Memorizing kanji is tough'), `鍵を閉めるのを忘れました` ('I forgot to lock the key!'). One tiny hiragana character—`の`—just multiplied your expressive power by ten!",
            ],
          },
          {
            type: "pitfall",
            title: "Use the Plain Dictionary Form Before の (Never ます + の!)",
            wrong: {
              jp: "音楽を聞きますのが好きです。",
              markup: "{音楽|おんがく}を{聞|き}きますのが{好|す}きです。",
              literal: "Polite ます-form cannot sit before nominalizer の.",
            },
            right: {
              jp: "音楽を聞くのが好きです。",
              markup: "{音楽|おんがく}を{聞|き}くのが{好|す}きです。",
              en: "I like listening to music.",
            },
            explanation:
              "Nominalizers の and こと always attach to the plain (dictionary) form of a verb (聞くの, 食べるの, 泳ぐの). Keep politeness at the end of the sentence (好きです).",
          },
        ],
      },
      {
        id: "no-vs-koto",
        heading: "の vs. こと: When to Use Each Nominalizer",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Japanese actually has **two** verb-to-noun wrappers: **`の`** and **`こと`** ('thing / act'). In many general sentences—like `泳ぐのが好きです` and `泳ぐことが好きです`—both are completely grammatical, with `の` sounding warmer and more conversational and `こと` sounding slightly more formal or objective.",
              "However, two quick rules make choosing between them dead simple:\n1. **Use `こと`** right before **`です`** when stating your hobby (`私の趣味は写真を撮ることです` — 'My hobby is taking photos'—never `撮るのです`!), and in fixed N5 patterns like **`〜ことができる`** ('can do ~') and **`〜たことがある`** ('have experienced ~') coming up in Lesson 34!\n2. **Use `の`** with feelings, perceptions, and everyday personal verbs like **`〜のが好き / 上手 / 下手`**, **`〜のを忘れる`** ('forget to do ~'), **`〜のを待つ`** ('wait for ~'), and **`〜のを見る / 聞く`** ('watch/hear someone doing ~').",
              "Follow that simple split—**`こと`** for `趣味は〜ことです` and fixed `こと` grammar, **`の`** for `のが好き / 上手 / 下手` and everyday conversation—and you will sound 100% natural every single time without ever second-guessing which nominalizer belongs in front of your favorite hobby or weekend pastime.",
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "The #1 Japanese Icebreaker Formula: 私の趣味は〜ことです",
            body: "At any welcome party, club meetup, or job interview in Japan, you will be asked `ご趣味は何ですか` ('What are your hobbies?'). Reply cleanly with **`私の趣味は [Plain Verb] ことです`**: `私の趣味は喫茶店を巡ることです` ('My hobby is visiting cafés!'). Remember: right before `です`, always pick `こと`, never `の`!",
          },
          {
            type: "examples",
            title: "Nominalizing Actions With の and こと Side by Side",
            items: [
              {
                jp: "日本語を話すのはとても楽しいです。",
                markup: "{日本語|にほんご}を{話|はな}すのはとても{楽|たの}しいです。",
                en: "Speaking Japanese is super fun.",
                literal: "Japanese speaking-thing as-for, very fun is.",
                note: "[Plain Verb] + のは turns an action into the topic of the sentence.",
              },
              {
                jp: "私の趣味は古いレコードを集めることです。",
                markup: "{私|わたし}の{趣味|しゅみ}は{古|ふる}いレコードを{集|あつ}めることです。",
                en: "My hobby is collecting old records.",
                literal: "My hobby as-for, old records collecting-thing is.",
                note: "Right before です, always use こと instead of の.",
              },
              {
                jp: "ドアを閉めるのを忘れました。",
                markup: "ドアを{閉|し}めるのを{忘|わす}れました。",
                en: "I forgot to close the door.",
                literal: "Door closing-thing (object) forgot.",
              },
            ],
          },
        ],
      },
      {
        id: "office-welcome-dinner",
        heading: "Icebreakers at Leo's Office Welcome Dinner",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Over sizzling yakitori and cold drinks, Buchō Takahashi and Leo's coworker Sato-san ask Leo about his hobbies and hidden talents. Notice how smoothly `のが好き`, `のが上手`, `のが下手`, and `趣味は〜ことです` carry the whole conversation.",
              "Before you read the dinner scene, notice one small everyday trap with **`〜のが好き`** vs. **`〜のは好き`**! Normally you mark your hobby with **`が`** (`料理を作るのが好きです`). When you want to contrast two activities, however, swap `が` for contrastive **`は`**: `料理を食べるのは好きですが、作るのはあまり好きじゃないです` ('I like *eating* food, but I don't really like *cooking* it!'). That tiny `が` → `は` contrast is a classic Tokyo dinner-table laugh line.",
              "Also keep an ear out for how `の` works after adjectives and nouns too—when you don't want to repeat a noun, `の` means 'one' (`赤いのが好きです` — 'I like the red one!'). Whether turning a verb into a noun (`走るの`) or standing in for a noun (`赤いの`), `の` is one of the handiest multi-tools in the entire language. Once you combine `[Plain Verb] のが好き` with the `が`-squad (`上手`, `下手`, `得意`, `わかる`, `できる`), you can handle almost any dinner-party icebreaker, job interview hobby question, or friendly café chat in Tokyo.",
            ],
          },
          {
            type: "scene",
            title: "Hidden Talents & Terrible Drawings",
            location: "Kichijōji Izakaya · Private Tatami Table",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "レオくん、ようこそ！仕事に少し慣れたかい？休みの日は何をするのが好き？",
                markup:
                  "レオくん、ようこそ！{仕事|しごと}に{少|すこ}し{慣|な}れたかい？{休|やす}みの{日|ひ}は{何|なに}をするのが{好|す}き？",
                en: "Welcome, Leo! Have you gotten a bit used to work? What do you like doing on your days off?",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！休みの日は、公園を散歩したり、カメラで写真を撮るのが好きです。",
                markup:
                  "ありがとうございます！{休|やす}みの{日|ひ}は、{公園|こうえん}を{散歩|さんぽ}したり、カメラで{写真|しゃしん}を{撮|と}るのが{好|す}きです。",
                en: "Thank you! On my days off, I like strolling in the park and taking photos with my camera.",
              },
              {
                speaker: "Sato-san",
                jp: "いいですね！私の趣味は料理を作ることです。レオさんは料理ができますか。",
                markup:
                  "いいですね！{私|わたし}の{趣味|しゅみ}は{料理|りょうり}を{作|つく}ることです。レオさんは{料理|りょうり}ができますか。",
                en: "Nice! My hobby is cooking. Can you cook, Leo?",
              },
              {
                speaker: "Leo",
                jp: "簡単なパスタなら少しできます。でも、朝早く起きるのがとても下手です！",
                markup:
                  "{簡単|かんたん}なパスタなら{少|すこ}しできます。でも、{朝|あさ}{早|はや}く{起|お}きるのがとても{下手|へた}です！",
                en: "If it's simple pasta, I can do a little. But I'm terrible at waking up early in the morning!",
              },
            ],
            punchline:
              "Buchō Takahashi burst out laughing and admitted he needed three alarm clocks himself—instant team bonding.",
          },
          {
            type: "scene",
            title: "Walk Home After Dinner",
            location: "Kichijōji Side Street · 9:45 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "歓迎会、楽しかった？日本語で話すの、もうだいぶ慣れたでしょ？",
                markup:
                  "{歓迎会|かんげいかい}、{楽|たの}しかった？{日本語|にほんご}で{話|はな}すの、もうだいぶ{慣|な}れたでしょ？",
                en: "Was the welcome party fun? You've gotten pretty used to speaking in Japanese by now, right?",
              },
              {
                speaker: "Leo",
                jp: "うん！みんなと話すのはすごく楽しかったよ。あ、しまった！部長に名刺をもらうのを忘れちゃった！",
                markup:
                  "うん！みんなと{話|はな}すのはすごく{楽|たの}しかったよ。あ、しまった！{部長|ぶちょう}に{名刺|めいし}をもらうのを{忘|わす}れちゃった！",
                en: "Yeah! Talking with everyone was super fun. Oh, darn! I forgot to get Buchō's business card!",
              },
              {
                speaker: "Mika",
                jp: "あはは、明日会社でもらえば大丈夫だよ！",
                markup: "あはは、{明日|あした}{会社|かいしゃ}でもらえば{大丈夫|だいじょうぶ}だよ！",
                en: "Ahaha, you'll be fine if you just get it at the office tomorrow!",
              },
            ],
            punchline: "Even forgetting a business card gave Leo a chance to nail 〜のを忘れました in the wild.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "好き / 嫌い (な)",
        reading: "すき / きらい",
        meaning: "liked / disliked",
        note: "Both are な-adjectives that mark their target with が",
      },
      {
        word: "上手 / 下手 (な)",
        reading: "じょうず / へた",
        meaning: "skillful / unskilled, bad at",
        note: "Use 上手 for others (never yourself!); 下手 is fine for yourself",
      },
      {
        word: "得意 (な)",
        reading: "とくい",
        meaning: "one's strong point, good at",
        note: "Humble, natural alternative to 上手 when talking about yourself",
      },
      {
        word: "わかる / できる",
        reading: "わかる / できる",
        meaning: "to understand / to be able to do",
        note: "Both mark their target with が (never を!)",
      },
      {
        word: "〜のが好き",
        reading: "〜のがすき",
        meaning: "like [verb]ing",
        note: "Plain dictionary verb + のが好きです",
      },
      {
        word: "〜のが上手 / 下手",
        reading: "〜のがじょうず / へた",
        meaning: "good / bad at [verb]ing",
        note: "Plain dictionary verb + のが上手です",
      },
      { word: "趣味", reading: "しゅみ", meaning: "hobby, pastime", note: "私の趣味は [V-dict] ことです" },
      {
        word: "〜のを忘れる",
        reading: "〜のをわすれる",
        meaning: "to forget to do ~",
        note: "鍵を閉めるのを忘れました = I forgot to lock up",
      },
      {
        word: "歓迎会",
        reading: "かんげいかい",
        meaning: "welcome party",
        note: "Classic Japanese office & club tradition",
      },
      { word: "名刺", reading: "めいし", meaning: "business card", note: "Always received with two hands in Japan" },
    ],
    miniChecks: [
      {
        id: "l30-check-nogasuki",
        prompt: "Which sentence correctly says 'I like watching movies'?",
        choices: [
          "映画を見ますのが好きです。",
          "映画を見るのが好きです。",
          "映画を見てのが好きです。",
          "映画を見るを好きです。",
        ],
        answerIndex: 1,
        explanation: "Use the plain dictionary form + の + が好きです: 映画を見るのが好きです.",
      },
      {
        id: "l30-check-shumi",
        prompt: "How do you say 'My hobby is baking bread' (パンを焼く)?",
        choices: [
          "私の趣味はパンを焼くのです。",
          "私の趣味はパンを焼くことです。",
          "私の趣味はパンを焼きますことです。",
          "私の趣味はパンを焼いてことです。",
        ],
        answerIndex: 1,
        explanation:
          "Directly before です in 趣味は〜ことです, always use こと (never の) with the plain dictionary form.",
      },
      {
        id: "l30-check-jouzu",
        prompt: "A coworker compliments your Japanese. Why should you avoid replying はい、私は日本語が上手です?",
        choices: [
          "上手 is an い-adjective, so です is wrong.",
          "Calling yourself 上手 sounds boastful; Japanese modesty prefers いいえ、まだまだです or 少しわかります.",
          "上手 can only be used for sports, never languages.",
          "上手 takes を instead of が.",
        ],
        answerIndex: 1,
        explanation:
          "上手 is used to praise others; for yourself, Japanese speakers stay modest (まだまだです or 得意です for a genuine specialty).",
      },
      {
        id: "l30-check-wakaru",
        prompt: "Choose the right particle: 私は英語 ___ 少しわかります。",
        choices: ["を", "に", "が", "で"],
        answerIndex: 2,
        explanation: "わかる ('to understand') belongs to the が-squad and always marks what you understand with が.",
      },
    ],
    takeaway:
      "Likes, dislikes, skills, understanding, and abilities (好き, 嫌い, 上手, 下手, わかる, できる) all take が. Wrap any plain dictionary verb in の to turn it into a noun (写真を撮るのが好き, 起きるのが下手, 閉めるのを忘れた), and use こと right before です for hobbies (私の趣味は〜ことです).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "See nominalizers の & こと parsed live",
        reason: "Inspect how [Verb + の] functions as a single noun block inside full sentences.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Expand your hobby & skill vocabulary",
        reason: "Drill N5 action verbs and hobby nouns to build rich self-introductions.",
      },
    ],
  },

  "wants-and-intentions": {
    slug: "wants-and-intentions",
    hook: {
      setting: "2:45 p.m. · Window-shopping along Sunroad Shopping Street in Kichijōji on a sunny Saturday",
      text: "Leo presses his nose against a vintage camera-shop window, transfixed by a sleek silver film camera. 'I want that camera!' he declares—and two seconds later, 'And I want to go to Kyoto this autumn! In fact, I plan to buy a Shinkansen ticket next week!' In English, the single verb 'want' handles both *owning a camera* and *taking a trip*. Japanese splits those cleanly into two super-memorable patterns: **`[Noun] がほしい`** (want to *have* a thing) vs. **`V(ます-stem) + たい`** (want to *do* an action)—and adds **`つもりです`** when a wish turns into a real plan!",
    },
    sections: [
      {
        id: "want-to-do-tai",
        heading: "Want to Do Something: V(ます-stem) + たい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Want to eat ramen, visit Kyoto, or sleep until noon? Take any verb's polite `ます` form, chop off **`ます`**, and snap on **`たいです`**:\n• `食べます` → **`食べたいです`** ('I want to eat')\n• `行きます` → **`行きたいです`** ('I want to go')\n• `買います` → **`買いたいです`** ('I want to buy')\n• `会います` → **`会いたいです`** ('I want to meet / I miss you!')",
              "Here is the best news about **`〜たい`**: the instant you attach `たい`, the whole word **transforms into a regular い-adjective!** That means you already know all four of its forms from Lesson 20:\n• **Present positive**: `行きたいです` (I want to go)\n• **Present negative**: **`行きたくないです`** (I don't want to go)\n• **Past positive**: **`行きたかったです`** (I wanted to go)\n• **Past negative**: **`行きたくなかったです`** (I didn't want to go)",
              "Bonus particle tip: with `〜たい`, you can mark the object with **either `を` or `が`**! Both `ラーメンを食べたいです` and `ラーメンが食べたいです` are 100% grammatical—using `が` puts a tiny extra spotlight on the craving ('*Ramen* is what I'm craving!'), while `を` keeps the focus on the action. (For verbs that take `に` or `へ`, like `京都へ行きたいです` or `友達に会いたいです`, keep `に` / `へ` as usual!)",
            ],
          },
          {
            type: "examples",
            title: "Expressing Desires With V(ます-stem) + たい",
            items: [
              {
                jp: "今年の秋、京都へ行きたいです。",
                markup: "{今年|ことし}の{秋|あき}、{京都|きょうと}へ{行|い}きたいです。",
                en: "I want to go to Kyoto this autumn.",
                literal: "This-year's autumn, Kyoto-to go-want.",
              },
              {
                jp: "今日は寒いから、温かいラーメンが食べたいです。",
                markup: "{今日|きょう}は{寒|さむ}いから、{温|あたた}かいラーメンが{食|た}べたいです。",
                en: "Because it's cold today, I want to eat hot ramen.",
                literal: "Today as-for cold-because, warm ramen (spotlight) eat-want.",
                note: "が spotlights the craving; を is equally correct!",
              },
              {
                jp: "疲れたから、今日はどこにも行きたくないです。",
                markup: "{疲|つか}れたから、{今日|きょう}はどこにも{行|い}きたくないです。",
                en: "I'm tired, so I don't want to go anywhere today.",
                literal: "Got-tired-because, today nowhere-to go-want-not.",
                note: "たい conjugates just like an い-adjective → たくないです!",
              },
              {
                jp: "子供のころ、パイロットになりたかったです。",
                markup: "{子供|こども}のころ、パイロットになりたかったです。",
                en: "When I was a kid, I wanted to become a pilot.",
                literal: "Child's time, pilot-to become-wanted.",
              },
            ],
          },
        ],
      },
      {
        id: "want-a-thing-ga-hoshii",
        heading: "Want to Own Something: [Noun] がほしい (And Third-Person 〜たがる)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want a **physical thing, pet, or abstract noun** (not an action)—a camera, a vacation, more time, a dog—do *not* use `たい`! Instead, use the **い-adjective `ほしい` (欲しい)** with **`が`**: **`[Noun] がほしいです`**!",
              "• `新しいカメラがほしいです` ('I want a new camera')\n• `もっと時間がほしいです` ('I want more time')\n• `何もほしくないです` ('I don't want anything' — regular い-adjective negative!)\n• `ずっとこの本がほしかったんです` ('I had wanted this book for ages!')",
              "Now catch a famous cultural nuance of Japanese: **`たい` and `ほしい` express *internal feelings* that only YOU can directly feel!** So you use them freely for **yourself** (`私は〜たいです`) and in **direct questions to a friend** (`何を食べたいですか` — 'What do you want to eat?'). Yet when talking about a **third person** (like Mika or Kenji-san), Japanese avoids stating their private thoughts as flat facts. Instead, either quote them (`ミカさんは行きたいと言っています` — 'Mika says she wants to go'), add **`〜たがっています`** ('shows signs of wanting to ~', from `〜たがる`!), or soften it with `ようです / みたいです`. For example: `もちは外に出たがっています` ('Mochi is acting like she wants to go outside!').",
            ],
          },
          {
            type: "pitfall",
            title: "Never Use ほしい Directly With a Verb (Or たい Directly With a Noun)!",
            wrong: {
              jp: "京都へ行くほしいです。新しいカメラたいです。",
              markup: "{京都|きょうと}へ{行|い}くほしいです。{新|あたら}しいカメラたいです。",
              literal: "Swapping the noun-desire word ほしい and the verb-desire suffix たい.",
            },
            right: {
              jp: "京都へ行きたいです。新しいカメラがほしいです。",
              markup: "{京都|きょうと}へ{行|い}きたいです。{新|あたら}しいカメラがほしいです。",
              en: "I want to go to Kyoto. I want a new camera.",
            },
            explanation:
              "Want to DO an action = V(ます-stem) + たいです (行きたいです). Want to HAVE a noun = [Noun] がほしいです (カメラがほしいです).",
          },
        ],
      },
      {
        id: "plans-and-intentions-tsumori",
        heading: "Turning Wishes Into Plans: V(dictionary / ない) + つもりです",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Daydreaming with `たい` is fun, yet sooner or later a wish graduates into an actual **plan or firm intention**: 'I intend to study abroad next year,' 'I plan to take the JLPT in December,' 'I don't plan to buy a car.' Meet **`つもりです`**!",
              "Attaching `つもりです` is refreshingly clean—just use the **plain dictionary form** (for positive plans) or the **plain negative `ない`-form** (for plans *not* to do something):\n• **Plan to do**: **`V(dictionary) + つもりです`** → `週末に京都へ行くつもりです` ('I plan to go to Kyoto this weekend')\n• **Plan NOT to do**: **`V(ない-form) + つもりです`** → `今日はお酒を飲まないつもりです` ('I intend not to drink alcohol today')\n• **Did NOT plan to (softer)**: `行くつもりはありません` ('I have no intention of going').",
              "Hear the difference between `行きたいです` and `行くつもりです`! `京都へ行きたいです` means 'I'd love to go to Kyoto someday' (a wish—maybe you haven't even checked train prices). `京都へ行くつもりです` means 'I actually intend to go to Kyoto' (a concrete plan already forming in your mind). Note too: just like `たい`, avoid asking your boss `部長は何をするつもりですか`—it can sound slightly interrogative ('What exactly do you intend to do?!'). With superiors, `ご予定はいかがですか` ('What are your plans?') is much softer!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Wish vs. Own vs. Plan — Three Clean Formulas",
            body: "• **Want to DO**: `V(ます-stem) + たいです` (`買いたいです` — I want to buy it)\n• **Want to HAVE**: `[Noun] がほしいです` (`カメラがほしいです` — I want a camera)\n• **Plan / Intend to**: `V(dictionary / ない) + つもりです` (`買うつもりです` — I plan to buy it; `買わないつもりです` — I plan not to buy it)",
          },
          {
            type: "examples",
            title: "Putting がほしい, 〜たがっている & 〜つもりです Into Motion",
            items: [
              {
                jp: "次の休みに新しい靴がほしいです。",
                markup: "{次|つぎ}の{休|やす}みに{新|あたら}しい{靴|くつ}がほしいです。",
                en: "I want new shoes on my next day off.",
                literal: "Next day-off-on new shoes (subject) wanted is.",
              },
              {
                jp: "来年、JLPTのN5を受けるつもりです。",
                markup: "{来年|らいねん}、JLPTのN5を{受|う}けるつもりです。",
                en: "I plan to take the JLPT N5 next year.",
                literal: "Next-year, JLPT's N5 taking-intention is.",
              },
              {
                jp: "もちは外で遊びたがっています。",
                markup: "もちは{外|そと}で{遊|あそ}びたがっています。",
                en: "Mochi is showing signs that she wants to play outside.",
                literal: "Mochi as-for, outside-at play-wanting-seems.",
              },
            ],
          },
        ],
      },
      {
        id: "sunroad-window-shopping",
        heading: "Window-Shopping & Weekend Planning on Sunroad",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk down Sunroad Shopping Street with Leo and Mika as a quick glance in a camera-shop window turns into a full autumn travel plan—complete with `がほしい`, `たい`, `たがっている`, and `つもりです`.",
              "Pay special attention to one subtle nuance in the dialogue: Leo says `今月は買わないつもりです` ('I plan not to buy it this month'), which expresses a firm decision *not* to do something. Contrast that with `買うつもりはありません` ('I have no intention of buying it at all'), which is even stronger and shuts the door completely! Meanwhile, when Mika teases Leo with `本当に欲しそうな顔してるよ` ('You really look like you want it!'), she is using `欲しそう`—the adjective 'looks like wanting'—which is another super-natural way Japanese talks about someone else's desires without pretending to read their mind.",
              "And remember: because `〜たい` and `ほしい` are both full い-adjectives, you can even stick them directly in front of nouns! `食べたいもの` means 'something I want to eat,' `行きたい場所` means 'a place I want to go,' and `ほしいもの` means 'things I want.' You'll hear `何か食べたいものある？` ('Is there anything you want to eat?') on almost every weekend hangout in Japan!",
            ],
          },
          {
            type: "scene",
            title: "The Silver Film Camera",
            location: "Sunroad Shopping Street · Vintage Camera Shop Window",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、ミカ、見て！あの古いフィルムカメラ、すごくかっこいい！新しいカメラがほしいなあ。",
                markup:
                  "うわあ、ミカ、{見|み}て！あの{古|ふる}いフィルムカメラ、すごくかっこいい！{新|あたら}しいカメラがほしいなあ。",
                en: "Whoa, Mika, look! That vintage film camera is super cool! Man, I want a new camera.",
              },
              {
                speaker: "Mika",
                jp: "あはは、本当に欲しそうな顔してるよ！買うつもりなの？",
                markup: "あはは、{本当|ほんとう}に{欲|ほ}しそうな{顔|かお}してるよ！{買|か}うつもりなの？",
                en: "Ahaha, you really have 'I want it' written all over your face! Are you planning to buy it?",
              },
              {
                speaker: "Leo",
                jp: "うーん、今はちょっと高いから、今月は買わないつもりです。でも、来月のボーナスで買いたいです！",
                markup:
                  "うーん、{今|いま}はちょっと{高|たか}いから、{今月|こんげつ}は{買|か}わないつもりです。でも、{来月|らいげつ}のボーナスで{買|か}いたいです！",
                en: "Hmm, right now it's a bit pricey, so I plan not to buy it this month. But I want to buy it with next month's bonus!",
              },
              {
                speaker: "Mika",
                jp: "いい計画だね！あ、そういえば健司さんも秋に京都へ行きたがっていたよ。",
                markup:
                  "いい{計画|けいかく}だね！あ、そういえば{健司|けんじ}さんも{秋|あき}に{京都|きょうと}へ{行|い}きたがっていたよ。",
                en: "Solid plan! Oh, come to think of it, Kenji-san was also acting like he wants to go to Kyoto in autumn.",
              },
            ],
            punchline:
              "Leo immediately started mentally framing fifty photos of autumn temples—before he even owned the camera.",
          },
          {
            type: "scene",
            title: "Solidifying the Weekend Plan",
            location: "Kissaten Kohaku · Over Iced Matcha",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "今度の連休、レオくんはどこか行くつもりかい？",
                markup: "{今度|こんど}の{連休|れんきゅう}、レオくんはどこか{行|い}くつもりかい？",
                en: "For the upcoming long weekend, are you planning to go anywhere, Leo?",
              },
              {
                speaker: "Leo",
                jp: "はい！鎌倉へ行って、海と大きい大仏を見るつもりです。",
                markup:
                  "はい！{鎌倉|かまくら}へ{行|い}って、{海|うみ}と{大|おお}きい{大仏|だいぶつ}を{見|み}るつもりです。",
                en: "Yes! I plan to go to Kamakura and see the ocean and the Great Buddha.",
              },
              {
                speaker: "Kenji-san",
                jp: "いいねえ。もし時間があったら、古い喫茶店にも寄ってみるといいよ。",
                markup:
                  "いいねえ。もし{時間|じかん}があったら、{古|ふる}い{喫茶店|きっさてん}にも{寄|よ}ってみるといいよ。",
                en: "Lovely. If you have time, you should drop by an old kissaten there too.",
              },
            ],
            punchline: "Of course Kenji-san's #1 travel recommendation in Kamakura was another kissaten.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たい",
        reading: "〜たい",
        meaning: "want to do ~",
        note: "V(ます-stem) + たい; conjugates like an い-adjective",
      },
      {
        word: "ほしい (欲しい)",
        reading: "ほしい",
        meaning: "want [a thing]",
        note: "い-adjective; marks the desired noun with が",
      },
      {
        word: "〜たがる",
        reading: "〜たがる",
        meaning: "show signs of wanting to ~ (3rd person)",
        note: "Often used as 〜たがっている for others",
      },
      {
        word: "〜つもりです",
        reading: "〜つもりです",
        meaning: "plan to ~, intend to ~",
        note: "Attaches to plain dictionary form or ない-form",
      },
      {
        word: "連休",
        reading: "れんきゅう",
        meaning: "consecutive holidays, long weekend",
        note: "Prime travel time in Japan",
      },
      { word: "計画", reading: "けいかく", meaning: "plan, schedule", note: "いい計画ですね = That's a great plan" },
      {
        word: "大仏",
        reading: "だいぶつ",
        meaning: "Great Buddha statue",
        note: "Famous landmark in Kamakura and Nara",
      },
      { word: "海", reading: "うみ", meaning: "sea, ocean, beach", note: "海を見に行く = go to see the ocean" },
      {
        word: "ボーナス",
        reading: "ボーナス",
        meaning: "bonus (salary)",
        note: "In Japan, often paid twice a year (summer & winter)",
      },
      { word: "寄る", reading: "よる", meaning: "to stop by, drop in", note: "Godan る verb → 寄って" },
    ],
    miniChecks: [
      {
        id: "l31-check-tai-neg",
        prompt: "How do you say 'I don't want to work tomorrow' using 働く (はたらく)?",
        choices: [
          "明日は働くたくないです。",
          "明日は働きたくないです。",
          "明日は働かないたいです。",
          "明日は働きたいじゃないです。",
        ],
        answerIndex: 1,
        explanation:
          "Attach たい to the ます-stem (働き + たい) and conjugate it like an い-adjective: 働きたくないです.",
      },
      {
        id: "l31-check-hoshii",
        prompt: "Which sentence correctly says 'I want a new bicycle'?",
        choices: [
          "新しい自転車をたいです。",
          "新しい自転車がほしいです。",
          "新しい自転車にほしいです。",
          "新しい自転車がほしたいです。",
        ],
        answerIndex: 1,
        explanation: "Wanting a noun/object uses [Noun] がほしいです: 新しい自転車がほしいです.",
      },
      {
        id: "l31-check-tsumori-neg",
        prompt: "How do you say 'I plan NOT to eat sweets this week' (甘いものを食べる)?",
        choices: [
          "今週は甘いものを食べないつもりです。",
          "今週は甘いものを食べませんつもりです。",
          "今週は甘いものを食べてないつもりです。",
          "今週は甘いものを食べたくないつもりです。",
        ],
        answerIndex: 0,
        explanation: "Use the plain negative ない-form directly before つもりです: 食べないつもりです.",
      },
      {
        id: "l31-check-third-person",
        prompt:
          "You notice Mochi scratching at the doorway because she wants to go outside. Which form best describes a third party's visible desire?",
        choices: [
          "もちは外に出たいです。",
          "もちは外に出たがっています。",
          "もちは外に出るほしいです。",
          "もちは外に出つもりです。",
        ],
        answerIndex: 1,
        explanation:
          "For a third party's visible desire, Japanese uses 〜たがっています (from 〜たがる) instead of bare 〜たいです.",
      },
    ],
    takeaway:
      "Use V(ます-stem) + たいです (conjugating like an い-adjective) for actions you want to do, [Noun] がほしいです for things you want to own, 〜たがっています for a third person's visible desire, and V(dictionary / ない) + つもりです when a wish turns into a concrete plan.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Practice ます-stems & い-adjective negatives",
        reason: "Fast stem recall makes たい / たくない / たかった automatic.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N5 travel & shopping vocabulary",
        reason: "Stock up on places and items to talk about your goals and plans.",
      },
    ],
  },

  "going-out-purpose-nagara": {
    slug: "going-out-purpose-nagara",
    hook: {
      setting: "4:10 p.m. · Walking across Inokashira Park toward a neighborhood indie cinema, iced tea in hand",
      text: "Leo is heading across town *to see a movie*, sipping iced tea *while walking*, and cutting right *through the park* before hopping off the bus. Notice those three super-compact motion patterns packed into one casual afternoon stroll! Today we master all three: stating the **purpose of going/coming** with **`V(ます-stem) + に行く`**, multitasking two actions at once with **`V(ます-stem) + ながら`**, and unlocking the sneaky **movement particle `を`** that lets you walk *through* a park, cross *a bridge*, and get *off* a train.",
    },
    sections: [
      {
        id: "purpose-ni-iku",
        heading: "Going Somewhere to Do Something: V(ます-stem) + に行く / 来る / 帰る",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, you say 'I'm going to Shibuya *to buy shoes*' or 'I came to Japan *to study Japanese*.' Japanese packs that entire 'to [do X]' purpose into one razor-sharp formula: take the **`ます`-stem** of the purpose verb, add **`に`**, and finish with a movement verb (**`行く`** go, **`来る`** come, or **`帰る`** return home)!",
              "Watch how clean it looks:\n• `映画を見ます` → **`映画を見に行きます`** ('I'm going [out] to see a movie')\n• `靴を買います` → **`渋谷へ靴を買いに行きます`** ('I'm going to Shibuya to buy shoes')\n• `日本語を勉強します` → **`日本へ日本語を勉強しに来ました`** ('I came to Japan to study Japanese')\n• `財布を取りに帰ります` → ('I'm going back home to grab my wallet')",
              "Bonus shortcut for **`する`-verbs** (like `買い物する` shopping, `散歩する` strolling, `勉強する` studying): you can even drop `し` and put `に` directly after the noun! Both **`買い物しに行きます`** and **`買い物に行きます`** ('I'm going shopping') are 100% natural—in fact, `買い物に行きます` and `食事に行きます` ('go out for a meal') are what you'll hear most on the street!",
            ],
          },
          {
            type: "examples",
            title: "Movement With a Purpose (〜に行く / 来る / 帰る)",
            items: [
              {
                jp: "週末、新宿へ映画を見に行きます。",
                markup: "{週末|しゅうまつ}、{新宿|しんじゅく}へ{映画|えいが}を{見|み}に{行|い}きます。",
                en: "This weekend I'm going to Shinjuku to see a movie.",
                literal: "Weekend, Shinjuku-to movie seeing-for go.",
                note: "Destination can take へ or に; purpose always takes に!",
              },
              {
                jp: "お昼を食べに行きませんか。",
                markup: "お{昼|ひる}を{食|た}べに{行|い}きませんか。",
                en: "Won't you go grab lunch with me?",
                literal: "Lunch eating-for go-won't-you?",
                note: "Combine 〜に行く with Lesson 14's polite invitation 〜ませんか!",
              },
              {
                jp: "友達が家へ遊びに来ました。",
                markup: "{友達|ともだち}が{家|いえ}へ{遊|あそ}びに{来|き}ました。",
                en: "A friend came over to my place to hang out.",
                literal: "Friend (subject) home-to hanging-out-for came.",
                note: "遊びに来る ('come over to hang out/visit') is an everyday Japanese staple!",
              },
              {
                jp: "忘れた傘を取りに帰りました。",
                markup: "{忘|わす}れた{傘|かさ}を{取|と}りに{帰|かえ}りました。",
                en: "I went back home to fetch the umbrella I forgot.",
                literal: "Forgot umbrella taking-for returned-home.",
              },
            ],
          },
        ],
      },
      {
        id: "simultaneous-nagara",
        heading: "Multitasking Two Actions at Once: V(ます-stem) + ながら",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sipping coffee while reading, listening to podcasts while walking, chatting while eating ramen—Japanese expresses **one person doing two actions simultaneously** with **`[V1 ます-stem] + ながら、[V2]`**!",
              "There is just **one golden rule** to remember with **`ながら`**, and it is super logical:\n1. **Both actions must be done by the SAME person** (never use `ながら` for 'while *you* cook, *I* will clean'—that uses `間に` later in N4!).\n2. **The MAIN action always comes SECOND (`V2`)**, while the background/secondary action wears **`ながら` (`V1`)**!",
              "Test that order with a quick smile: **`音楽を聞きながら勉強します`** means 'I study while listening to music' (studying is the main job; music is the background soundtrack). Flip them to `勉強しながら音楽を聞きます`, and suddenly it sounds like your main mission is listening to music while casually doing algebra in the background! Keep the background action on `ながら` and the main action at the end, and your sentence lands right on target every time.",
            ],
          },
          {
            type: "pitfall",
            title: "Keep the Main Action at the End—And Use the ます-Stem Before ながら!",
            wrong: {
              jp: "歩くながらスマホを見てはいけません。",
              markup: "{歩|ある}くながらスマホを{見|み}てはいけません。",
              literal: "Dictionary form 歩く cannot sit before ながら.",
            },
            right: {
              jp: "歩きながらスマホを見てはいけません。",
              markup: "{歩|ある}きながらスマホを{見|み}てはいけません。",
              en: "You must not look at your smartphone while walking.",
            },
            explanation:
              "ながら always attaches to the verb's ます-stem (歩き + ながら → 歩きながら, 食べ + ながら → 食べながら, 聞き + ながら → 聞きながら).",
          },
          {
            type: "examples",
            title: "Natural Multitasking With 〜ながら",
            items: [
              {
                jp: "毎朝、コーヒーを飲みながらニュースを読みます。",
                markup: "{毎朝|まいあさ}、コーヒーを{飲|の}みながらニュースを{読|よ}みます。",
                en: "Every morning I read the news while drinking coffee.",
                literal: "Every-morning, coffee drinking-while news read.",
              },
              {
                jp: "音楽を聞きながら公園を走ります。",
                markup: "{音楽|おんがく}を{聞|き}きながら{公園|こうえん}を{走|はし}ります。",
                en: "I jog through the park while listening to music.",
                literal: "Music listening-while park-through run.",
              },
              {
                jp: "テレビを見ながら晩ご飯を食べました。",
                markup: "テレビを{見|み}ながら{晩|ばん}ご{飯|はん}を{食|た}べました。",
                en: "I ate dinner while watching TV.",
                literal: "TV watching-while dinner ate.",
              },
              {
                jp: "働きながら日本語を勉強しています。",
                markup: "{働|はたら}きながら{日本語|にほんご}を{勉強|べんきょう}しています。",
                en: "I'm studying Japanese while working.",
                literal: "Working-while Japanese am-studying.",
                note: "ながら even works for long-term parallel life routines!",
              },
            ],
          },
        ],
      },
      {
        id: "movement-wo",
        heading: "The Secret Second Job of を: Moving Through & Leaving Places",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Wait a second—did you spot `公園を走ります` ('run *through* the park') in the example above? Why on earth did **`公園` (park)** take **`を`** instead of `で`?!",
              "Welcome to the quiet, super-important second job of **`を`**! Besides marking direct objects (`パンを食べる`), **`を`** also marks **the path you move across/through** OR **the place/vehicle you depart from** with motion verbs!\n• **Moving through / along / across**: `公園を歩く` (walk through the park), `道をまっすぐ行く` (go straight down the street), `橋を渡る` (cross a bridge), `角を右に曲がる` (turn right at the corner), `空を飛ぶ` (fly through the sky).\n• **Leaving / exiting**: `家を出る` (leave the house), `電車を降りる` (get off the train), `大学を卒業する` (graduate from university).",
              "Think of `を` here as painting a glowing trail across the space you pass through (`公園を歩く` = tracing a path *across* the park, whereas `公園で遊ぶ` = playing *at* the park). And watch the classic transit pair: **getting ON a train takes `に`** (`電車に乗る`), while **getting OFF a train takes `を`** (`電車を降りる`)! Remembering that single pair (`乗る` = `に`, `降りる` = `を`) earns instant points on both Tokyo commutes and JLPT N5.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "The Commuter's Pair: 電車に乗る (に) vs. 電車を降りる (を)",
            body: "• **Enter / Board (into a target)** → **`に`**: `電車に乗る` (get on the train), `部屋に入る` (enter the room)\n• **Exit / Leave (out of a space)** → **`を`**: `電車を降りる` (get off the train), `部屋を出る` (leave the room)\n• **Travel along / cross a path** → **`を`**: `公園を散歩する` (stroll through the park), `橋を渡る` (cross the bridge)",
          },
          {
            type: "examples",
            title: "Movement Particle を on Tokyo Streets & Trains",
            items: [
              {
                jp: "毎朝八時に家を出ます。",
                markup: "{毎朝|まいあさ}{八時|はちじ}に{家|いえ}を{出|で}ます。",
                en: "I leave home at 8:00 every morning.",
                literal: "Every-morning 8-o'clock-at house (departure) leave.",
              },
              {
                jp: "次の駅で電車を降ります。",
                markup: "{次|つぎ}の{駅|えき}で{電車|でんしゃ}を{降|お}ります。",
                en: "I'm getting off the train at the next station.",
                literal: "Next station-at train (departure) descend.",
              },
              {
                jp: "その角を右に曲がってください。",
                markup: "その{角|かど}を{右|みぎ}に{曲|ま}がってください。",
                en: "Please turn right at that corner.",
                literal: "That corner (path) right-to turn-please.",
              },
            ],
          },
        ],
      },
      {
        id: "movie-afternoon-scene",
        heading: "Across Inokashira Park to the Indie Cinema",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika on their sunny Saturday walk to Kichijōji's beloved indie movie theater—combining `〜に行く`, `〜ながら`, and movement `を` without missing a beat.",
              "Watch one neat extra detail in **`V(ます-stem) + に行く`**: when you mention *both* the destination and the purpose in one sentence, Japanese speakers love using **`へ`** for the destination so you don't repeat **`に`** twice right next to each other (`新宿へ映画を見に行きます` sounds much sleeker than `新宿に映画を見に行きます`, even though both are grammatical!). And if you already know where you're going, you can skip the destination completely and just say **`お昼を食べに行こう！`** ('Let's go grab lunch!').",
              "Likewise, with **`ながら`**, remember you can also use it with polite commands and warnings—like the famous train-station poster **`歩きながらスマホを見ないでください`** ('Please do not look at your smartphone while walking'). And remember that **`ながら`** even handles bigger life stretches, like `大学で勉強しながら、喫茶店でアルバイトをしています` ('While studying at university, I work part-time at a café!'). Together, `〜に行く`, `〜ながら`, and movement `を` cover virtually every afternoon errand, commute, and weekend stroll you will ever narrate in Japanese.",
            ],
          },
          {
            type: "scene",
            title: "Strolling Through the Park to the Cinema",
            location: "Inokashira Park · Lakeside Path",
            lines: [
              {
                speaker: "Mika",
                jp: "今日は天気もいいし、公園を歩きながら映画館へ行こう！",
                markup:
                  "{今日|きょう}は{天気|てんき}もいいし、{公園|こうえん}を{歩|ある}きながら{映画館|えいがかん}へ{行|い}こう！",
                en: "The weather's nice today, so let's walk through the park to the movie theater!",
              },
              {
                speaker: "Leo",
                jp: "いいね！あ、あの橋を渡って、次の角を左に曲がるんだよね？",
                markup:
                  "いいね！あ、あの{橋|はし}を{渡|わた}って、{次|つぎ}の{角|かど}を{左|ひだり}に{曲|ま}がるんだよね？",
                en: "Sounds great! Oh, we cross that bridge and turn left at the next corner, right?",
              },
              {
                speaker: "Mika",
                jp: "そうそう！映画が終わったら、サンロードへ甘いものを食べに行かない？",
                markup:
                  "そうそう！{映画|えいが}が{終|お}わったら、サンロードへ{甘|あま}いものを{食|た}べに{行|い}かない？",
                en: "Yep, yep! After the movie ends, want to go to Sunroad to grab something sweet?",
              },
              {
                speaker: "Leo",
                jp: "もちろんです！ポップコーンを食べながら映画を見て、その後でパフェを食べに行きましょう！",
                markup:
                  "もちろんです！ポップコーンを{食|た}べながら{映画|えいが}を{見|み}て、その{後|あと}でパフェを{食|た}べに{行|い}きましょう！",
                en: "Of course! Let's watch the movie while eating popcorn, and go eat a parfait afterward!",
              },
            ],
            punchline:
              "Leo finished his popcorn during the opening trailers—classic cinema pacing—and still had full room for a matcha parfait afterward.",
          },
          {
            type: "scene",
            title: "Catching the Last Local Train Back",
            location: "Chūō Line · Approaching Kichijōji Station",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、次は吉祥寺だよ！ここで電車を降りよう。",
                markup: "あ、{次|つぎ}は{吉祥寺|きちじょうじ}だよ！ここで{電車|でんしゃ}を{降|お}りよう。",
                en: "Oh, next stop is Kichijōji! Let's get off the train here.",
              },
              {
                speaker: "Mika",
                jp: "うん！明日は日曜日だから、また午後、こはくへコーヒーを飲みに行こうね。",
                markup:
                  "うん！{明日|あした}は{日曜日|にちようび}だから、また{午後|ごご}、こはくへコーヒーを{飲|の}みに{行|い}こうね。",
                en: "Yep! Tomorrow is Sunday, so let's go to Kohaku again in the afternoon to drink coffee.",
              },
              {
                speaker: "Leo",
                jp: "約束！今夜は音楽を聞きながら今日の日本語ノートを復習します。",
                markup:
                  "{約束|やくそく}！{今夜|こんや}は{音楽|おんがく}を{聞|き}きながら{今日|きょう}の{日本語|にほんご}ノートを{復習|ふくしゅう}します。",
                en: "Promise! Tonight I'll review today's Japanese notes while listening to music.",
              },
            ],
            punchline:
              "Both got off cleanly at Kichijōji—with zero missed stops and three brand-new motion patterns locked in.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に行く / 来る / 帰る",
        reading: "〜にいく / くる / かえる",
        meaning: "go / come / return to do ~",
        note: "V(ます-stem) + に行く; する-verbs can use [Noun] に行く",
      },
      {
        word: "〜ながら",
        reading: "〜ながら",
        meaning: "while doing ~ (same subject)",
        note: "V(ます-stem) + ながら; main action comes second",
      },
      {
        word: "遊びに行く / 来る",
        reading: "あそびにいく / くる",
        meaning: "go / come over to hang out or visit",
        note: "Super warm everyday Japanese expression",
      },
      { word: "橋を渡る", reading: "はしをわたる", meaning: "to cross a bridge", note: "Movement traversal uses を" },
      {
        word: "角を曲がる",
        reading: "かどをまがる",
        meaning: "to turn a corner",
        note: "次の角を右に曲がる = turn right at the next corner",
      },
      { word: "家を出る", reading: "いえをでる", meaning: "to leave the house", note: "Departure point takes を" },
      {
        word: "電車を降りる",
        reading: "でんしゃをおりる",
        meaning: "to get off the train",
        note: "Contrast with 電車に乗る (takes に!)",
      },
      {
        word: "映画館",
        reading: "えいがかん",
        meaning: "movie theater, cinema",
        note: "映画を見に行く = go to see a movie",
      },
      {
        word: "復習する",
        reading: "ふくしゅうする",
        meaning: "to review (studies)",
        note: "Opposite: 予習する (よしゅうする, preview/prep)",
      },
      { word: "約束", reading: "やくそく", meaning: "promise, appointment", note: "約束する = to promise" },
    ],
    miniChecks: [
      {
        id: "l32-check-ni-iku",
        prompt: "How do you say 'I'm going to the library to borrow a book' (本を借りる — Ichidan)?",
        choices: [
          "図書館へ本を借りるに行きます。",
          "図書館へ本を借りに来ます。",
          "図書館へ本を借りに行きます。",
          "図書館へ本を借りてに行きます。",
        ],
        answerIndex: 2,
        explanation: "Use the ます-stem of the purpose verb + に行く: 借ります → 借りに行きます.",
      },
      {
        id: "l32-check-nagara-main",
        prompt: "Which sentence means 'I study Japanese while listening to music' (studying is the main action)?",
        choices: [
          "音楽を聞きながら日本語を勉強します。",
          "日本語を勉強しながら音楽を聞きます。",
          "音楽を聞くながら日本語を勉強します。",
          "音楽を聞いてながら日本語を勉強します。",
        ],
        answerIndex: 0,
        explanation:
          "Put the background action in ます-stem + ながら (聞きながら) and place the main action at the end (勉強します).",
      },
      {
        id: "l32-check-oriru",
        prompt: "Choose the right particles: 新宿で電車 ___ 乗って、吉祥寺で電車 ___ 降りました。",
        choices: ["を / に", "に / を", "で / を", "に / に"],
        answerIndex: 1,
        explanation: "Getting ON a train takes に (電車に乗る), while getting OFF a train takes を (電車を降りる).",
      },
      {
        id: "l32-check-park-wo",
        prompt: "Which sentence correctly says 'I walk through the park every morning'?",
        choices: [
          "毎朝、公園を歩きます。",
          "毎朝、公園に歩きます。",
          "毎朝、公園へ歩きます。",
          "毎朝、公園と歩きます。",
        ],
        answerIndex: 0,
        explanation:
          "Walking through or along a space (park, street, bridge) uses movement particle を: 公園を歩きます.",
      },
    ],
    takeaway:
      "Snap に + 行く/来る/帰る onto a verb's ます-stem to state the purpose of a trip (映画を見に行く, 買い物に行く), snap ながら onto a ます-stem for simultaneous multitasking with the main action always coming second (音楽を聞きながら勉強する), and use movement を for paths you traverse (公園を歩く, 橋を渡る, 角を曲がる) and places or vehicles you depart from (家を出る, 電車を降りる)—three compact everyday motion patterns that immediately make your Japanese narratives flow like a local.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect に行く, ながら & movement を",
        reason: "See how movement particle を differs from direct-object を in real sentences.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill verb ます-stems",
        reason: "Both 〜に行く and 〜ながら rely on instant ます-stem recall.",
      },
    ],
  },
};
