// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "pointing-olympics-kosoado": {
    slug: "pointing-olympics-kosoado",
    hook: {
      setting: "9:18 a.m. · A warm neighborhood bakery two blocks from Kichijōji Station",
      text: "The line behind Leo is six people deep, the scent of toasted butter is actively short-circuiting his frontal lobe, and there are fourteen glistening pastries behind a curved glass counter. Leo points earnestly at a golden crusted bun near the clerk's elbow and announces, 'これ！' The clerk glances down at the basket of plastic tongs sitting directly in front of Leo's own stomach and blinks politely. Next to him, Mika muffles a laugh behind her tote bag. In English, 'this' and 'that' divide the world into two vague zones. Japanese splits space into a crisp three-ring radar—and throws in a fourth key for questions—so that pointing at a curry bun never accidentally turns into buying the bakery's tray rack.",
    },
    sections: [
      {
        id: "kosoado-radar",
        heading: "The こ・そ・あ・ど Distance Radar",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every beginner eventually falls in love with the **こ・そ・あ・ど (ko-so-a-do)** system because it is one of the most symmetrical, low-memorization patterns in the entire Japanese language. Once you learn four tiny prefixes, you automatically unlock dozens of demonstratives for things, specific nouns, places, directions, and even polite introductions.",
              "Here is the spatial radar in plain human terms:\n• **こ (ko-)** means *in the speaker's zone* (right here next to me, or in my hand).\n• **そ (so-)** means *in the listener's zone* (right there next to you, or in the clerk's hand).\n• **あ (a-)** means *far from both of us* (way over there on the top shelf across the room).\n• **ど (do-)** is always the question word: *which one? where? which way?*",
              "Notice why Leo's bakery moment misfired. In English, you can point across a display case and say 'this one' if you feel emotionally close to the pastry. In Japanese, if the pastry is physically closer to the baker than to you, it lives firmly in **そ-territory** (`それ` — 'that one by you'). Calling it `これ` makes the clerk look near *your* hands instead of hers. Respect the listener's bubble, and your pointing instantly becomes razor-sharp.",
              "The first row of the grid stands alone as independent pronouns—meaning you never put a noun directly after them: **これ** (this one), **それ** (that one near you), **あれ** (that one over there), and **どれ** (which one, out of three or more?). Because they already function as complete nouns, particles like は, が, を, and の attach straight onto them.",
            ],
          },
          {
            type: "examples",
            title: "Standalone Pronouns: これ・それ・あれ・どれ",
            items: [
              {
                jp: "これはメロンパンです。",
                markup: "これはメロンパンです。",
                en: "This (in my hand / near me) is melon-pan.",
                literal: "This-one as-for, melon-bread is.",
                note: "こ-zone: close to the speaker.",
              },
              {
                jp: "それはカレーパンですか。",
                markup: "それはカレーパンですか。",
                en: "Is that (near you) curry bread?",
                literal: "That-one-by-you as-for, curry-bread is-?",
                note: "そ-zone: close to the listener.",
              },
              {
                jp: "あれは新しいケーキです。",
                markup: "あれは{新|あたら}しいケーキです。",
                en: "That one over there is a new cake.",
                literal: "That-over-there as-for, new cake is.",
                note: "あ-zone: far from both speaker and listener.",
              },
              {
                jp: "おすすめはどれですか。",
                markup: "おすすめはどれですか。",
                en: "Which one is your recommendation?",
                literal: "Recommendation as-for, which-one is-?",
                note: "ど-question: asks to pick one from three or more items.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "The Invisible Bubble Rule for これ vs. それ",
            body: "If you and a friend are standing shoulder-to-shoulder staring at the same menu or pastry shelf, you share one bubble—so items close to both of you become これ, slightly further items become それ, and across-the-room items become あれ. Face-to-face across a counter, though, your side is こ and the clerk's side is そ!",
          },
        ],
      },
      {
        id: "kono-sono-ano-dono",
        heading: "Attaching a Noun: この・その・あの・どの",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What if pointing vaguely at 'that one' isn't specific enough—say, there are three different breads near the clerk and you want to specify *that curry bread* or *this bakery*? You cannot say `これパン` or `それ本`! The `-れ` words are allergic to being glued directly to a noun.",
              "Instead, swap `-れ` for **`-の`**: **この** (this [noun]), **その** (that [noun] near you), **あの** (that [noun] over there), and **どの** (which [noun]?). Unlike `これ`, these four words *cannot* stand alone—they are noun-hunters that must always be followed by a noun, as in `このパン` (this bread) or `どのケーキ` (which cake?).",
              "Think of it like a simple clothing rule: `これ` already wears pants and can walk out the door by itself (`これは高いです` — This is expensive). `この` is just a jacket—it needs a noun underneath (`このパンは高いです` — This bread is expensive). Never mix the two, and you dodge one of the most common N5 slip-ups on day one.",
            ],
          },
          {
            type: "pitfall",
            title: "Never Glue a Noun Directly After これ / それ / あれ",
            wrong: {
              jp: "これパンはおいしいです。",
              markup: "これパンはおいしいです。",
              literal: "This-one bread is delicious (ungrammatical clash).",
            },
            right: {
              jp: "このパンはおいしいです。",
              markup: "このパンはおいしいです。",
              en: "This bread is delicious.",
            },
            explanation:
              "これ, それ, あれ, and どれ are standalone pronouns and take particles directly (これはおいしいです). Whenever a noun comes right after, switch to この, その, あの, or どの (このパンはおいしいです).",
          },
          {
            type: "scene",
            title: "Round One at the Pastry Counter",
            location: "Boulangerie Kichijōji · Glass Display Case",
            lines: [
              {
                speaker: "Leo",
                jp: "すみません。そのパンは何ですか。",
                markup: "すみません。そのパンは{何|なん}ですか。",
                en: "Excuse me. What is that bread near you?",
              },
              {
                speaker: "Clerk",
                jp: "こちらはあんパンです。あちらの丸いパンはメロンパンです。",
                markup: "こちらはあんパンです。あちらの{丸|まる}いパンはメロンパンです。",
                en: "This one here is red-bean bread. That round bread over there is melon-pan.",
              },
              {
                speaker: "Mika",
                jp: "レオ、この店のカレーパンは本当に有名だよ。",
                markup: "レオ、この{店|みせ}のカレーパンは{本当|ほんとう}に{有名|ゆうめい}だよ。",
                en: "Leo, this shop's curry bread is seriously famous.",
              },
              {
                speaker: "Leo",
                jp: "へえ！じゃあ、どのカレーパンが一番からいですか。",
                markup: "へえ！じゃあ、どのカレーパンが{一番|いちばん}からいですか。",
                en: "Whoa! Then which curry bread is the spiciest?",
              },
            ],
            punchline: "The clerk smiled and handed him the mildest one anyway, reading the quiet terror in his eyes.",
          },
        ],
      },
      {
        id: "koko-soko-asoko-kochira",
        heading: "Places & Polite Directions: ここ・そこ・あそこ & こちら",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now swap the ending to talk about **places**: **ここ** (here, where I am), **そこ** (there, where you are), **あそこ** (over there, away from both of us—notice the extra `そ`!), and **どこ** (where?). Just like `これ`, place words are full nouns, so you pair them with は, に, で, or の without needing an extra word for 'place.'",
              "You may also have noticed the clerk in the bakery scene saying **`こちら`** and **`あちら`** instead of `これ` and `あれ`. Welcome to the polite, multipurpose row of the grid: **こちら** (this way / this one / this person), **そちら** (that way / your side), **あちら** (that way over there), and **どちら** (which way / which of *two* choices?).",
              "Store clerks, hotel staff, and hosts love the `-ちら` series because it softens direct pointing into graceful direction. When a café server gestures toward a cozy corner table and says `こちらへどうぞ` ('Right this way, please'), or asks `コーヒーと紅茶、どちらがいいですか` ('Coffee or black tea—which of the two would you prefer?'), you are hearing `-ちら` in action. Notice that special bonus: **どれ** chooses among *three or more* items, while **どちら** (casual: **どっち**) chooses between *two*!",
            ],
          },
          {
            type: "examples",
            title: "Places (ここ) & Polite Directions / Two-Way Choices (こちら)",
            items: [
              {
                jp: "ここは静かな喫茶店です。",
                markup: "ここは{静|しず}かな{喫茶店|きっさてん}です。",
                en: "This place here is a quiet kissaten café.",
                literal: "Here as-for, quiet café is.",
              },
              {
                jp: "お手洗いはあそこです。",
                markup: "お{手洗|てあら}いはあそこです。",
                en: "The restroom is over there.",
                literal: "Restroom as-for, over-there is.",
                note: "Remember あそこ (not あこ!) for far-away places.",
              },
              {
                jp: "お席はこちらです。どうぞ。",
                markup: "お{席|せき}はこちらです。どうぞ。",
                en: "Your seat is right this way. Please go ahead.",
                literal: "Honorable-seat as-for, this-way is.",
                note: "こちら is the polite equivalent of ここ and これ in customer service.",
              },
              {
                jp: "ホットとアイス、どちらがいいですか。",
                markup: "ホットとアイス、どちらがいいですか。",
                en: "Hot or iced—which of the two would you like?",
                literal: "Hot and iced, which-of-two good is-?",
                note: "Use どちら for 2 options and どれ for 3+ options.",
              },
            ],
          },
        ],
      },
      {
        id: "ordering-kudasai-ni-suru",
        heading: "Sealing the Deal: 〜をください vs. 〜にします",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pointing accurately gets you halfway to breakfast; now you actually have to claim the pastry. Your first everyday superpower is **`[Noun] をください`** ('Please give me [Noun]'). It works at bakeries, cafés, ramen counters, train ticket windows, and convenience stores. You can stack a number right after `を`: `カレーパンを一つください` ('One curry bread, please') or `これを二つください` ('Two of these, please').",
              "Your second superpower—and the one that immediately makes you sound like you actually live in Japan—is **`[Noun] にします`** ('I'll decide on / go with [Noun]'). Literally, `にする` means 'to make my choice be X.' Whenever you've been comparing options on a menu, debating flavors with a friend, or telling a server what you've settled on, `にします` is effortlessly natural.",
              "What is the subtle vibe difference? **`〜をください`** is a direct request to the staff ('Please hand me an iced coffee'). **`〜にします`** announces your decision ('I'll go with the iced coffee'—great both when talking to Mika before the waiter arrives and when ordering at the table!). Pair your こ・そ・あ・ど radar with these two endings and you can navigate almost any shop in Tokyo without breaking a sweat.",
            ],
          },
          {
            type: "scene",
            title: "Victory at the Register",
            location: "Boulangerie Kichijōji · Checkout Counter",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、決まった？私はこのクロワッサンにする。",
                markup: "レオ、{決|き}まった？{私|わたし}はこのクロワッサンにする。",
                en: "Leo, decided? I'm going with this croissant.",
              },
              {
                speaker: "Leo",
                jp: "うん！じゃあ、僕はそのカレーパンにします。",
                markup: "うん！じゃあ、{僕|ぼく}はそのカレーパンにします。",
                en: "Yep! Then I'll go with that curry bread.",
              },
              {
                speaker: "Leo",
                jp: "すみません。そのカレーパンを一つと、あれを一つください。",
                markup: "すみません。そのカレーパンを{一|ひと}つと、あれを{一|ひと}つください。",
                en: "Excuse me. One of that curry bread and one of that one over there, please.",
              },
              {
                speaker: "Clerk",
                jp: "かしこまりました。お飲み物はいかがですか。コーヒーと紅茶、どちらになさいますか。",
                markup:
                  "かしこまりました。お{飲|の}み{物|もの}はいかがですか。コーヒーと{紅茶|こうちゃ}、どちらになさいますか。",
                en: "Certainly. Would you like a drink? Coffee or black tea, which would you prefer?",
              },
              {
                speaker: "Leo",
                jp: "ホットコーヒーにします。ありがとうございます！",
                markup: "ホットコーヒーにします。ありがとうございます！",
                en: "I'll have a hot coffee. Thank you!",
              },
            ],
            punchline: "Leo walked out with two warm pastries, zero plastic tongs, and a genuine thumbs-up from Mika.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "これ / それ / あれ / どれ",
        reading: "これ / それ / あれ / どれ",
        meaning: "this / that (near you) / that (over there) / which one (3+)",
        note: "Standalone pronouns; never place a noun directly after them",
      },
      {
        word: "この / その / あの / どの",
        reading: "この / その / あの / どの",
        meaning: "this / that / that (over there) / which [noun]",
        note: "Must always be followed directly by a noun",
      },
      {
        word: "ここ / そこ / あそこ / どこ",
        reading: "ここ / そこ / あそこ / どこ",
        meaning: "here / there / over there / where",
        note: "Note the extra そ in あそこ",
      },
      {
        word: "こちら / そちら / あちら / どちら",
        reading: "こちら / そちら / あちら / どちら",
        meaning: "this way / that way / over there / which of two",
        note: "Polite direction & service form; also used for two-way choices",
      },
      {
        word: "〜をください",
        reading: "〜をください",
        meaning: "Please give me ~",
        note: "All-purpose polite ordering phrase",
      },
      {
        word: "〜にします",
        reading: "〜にします",
        meaning: "I'll decide on / go with ~",
        note: "Expresses making a choice from options",
      },
      {
        word: "おすすめ",
        reading: "おすすめ",
        meaning: "recommendation",
        note: "Invaluable at restaurants and bakeries",
      },
      { word: "店", reading: "みせ", meaning: "shop, store, restaurant", note: "Polite form: お店 (おみせ)" },
      {
        word: "一つ / 二つ",
        reading: "ひとつ / ふたつ",
        meaning: "one / two (general items)",
        note: "Native Japanese counters for everyday objects",
      },
      { word: "紅茶", reading: "こうちゃ", meaning: "black tea", note: "Contrast with 緑茶 (りょくちゃ, green tea)" },
    ],
    miniChecks: [
      {
        id: "l15-check-sore",
        prompt:
          "You are pointing at a muffin sitting right next to the bakery clerk across the counter. Which word fits best?",
        choices: ["これ", "それ", "あれ", "どれ"],
        answerIndex: 1,
        explanation:
          "Because the muffin is in the listener's (clerk's) zone across the counter, Japanese uses the そ-series: それ.",
      },
      {
        id: "l15-check-kono",
        prompt: "Which sentence correctly says 'This coffee is delicious'?",
        choices: [
          "これコーヒーはおいしいです。",
          "このコーヒーはおいしいです。",
          "ここコーヒーはおいしいです。",
          "どれコーヒーはおいしいです。",
        ],
        answerIndex: 1,
        explanation:
          "When a noun follows immediately, you must use the -の series (このコーヒー), never standalone これ.",
      },
      {
        id: "l15-check-dochira",
        prompt:
          "A waiter asks whether you want hot coffee or iced coffee (two options). Which question word fits best?",
        choices: ["どれ", "どの", "どちら", "どこ"],
        answerIndex: 2,
        explanation:
          "どちら (casual: どっち) asks 'which of two options?' while どれ is for choosing among three or more.",
      },
      {
        id: "l15-check-nisuru",
        prompt: "After reading the menu, you tell Mika 'I'll go with the melon-pan.' Which ending is most natural?",
        choices: ["メロンパンにします。", "メロンパンがいます。", "メロンパンをどこです。", "メロンパンにどれです。"],
        answerIndex: 0,
        explanation: "[Noun] にします means 'I'll decide on / go with [Noun]'—perfect for announcing your menu choice.",
      },
    ],
    takeaway:
      "The こ・そ・あ・ど radar divides space cleanly into my zone (こ), your zone (そ), far from both of us (あ), and question (ど). Use これ・それ・あれ alone, この・その・あの before a noun, ここ・そこ・あそこ for places, and こちら・どちら for polite directions or two-way choices. Finish every order smoothly with 〜をください ('please give me') or 〜にします ('I'll go with').",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up bakery & shop words",
        reason: "Check readings, pitch notes, and natural examples for everyday ordering nouns.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N5 core vocabulary",
        reason: "Practice recognizing demonstratives and everyday N5 nouns under quick recall.",
      },
    ],
  },

  "asking-the-right-question": {
    slug: "asking-the-right-question",
    hook: {
      setting: "6:42 p.m. · Under the awning of Kichijōji Station North Exit in a light drizzle",
      text: "Kenji-san scribbled the name of a legendary basement jazz café on a paper napkin, drew a map that strongly resembles a confused octopus, and told Leo, 'Just ask someone at the station if you get turned around!' Five minutes later, Leo is standing in front of a cheerful station attendant trying to ask *how* to get there—and accidentally asks *why* the jazz café exists. The attendant pauses thoughtfully, as if considering the philosophical origins of live saxophone in western Tokyo, before gently offering directions anyway. Knowing your core question words—especially the subtle split between どう, どんな, どうして, and どうやって—is the difference between reaching dinner dry and launching an impromptu TED Talk in the rain.",
    },
    sections: [
      {
        id: "core-question-words",
        heading: "The Everyday Question Toolkit: 何・だれ・どこ・いつ・いくら",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One of Japanese's kindest gifts to learners is that **question words stay in the exact same slot as the answer**. English forces you to yank question words to the front and scramble your verbs ('Where *did* you buy that?'). Japanese refuses to play musical chairs: take a normal statement, drop the question word right where the missing piece belongs, and tack **か** onto the end.",
              "Look how clean that is: `駅はあそこです` ('The station is over there') becomes `駅はどこですか` ('Where is the station?'). `これは五百円です` ('This is 500 yen') becomes `これはいくらですか` ('How much is this?'). Your five everyday anchors are **何 (なん / なに)** (what), **だれ** (who — polite: **どなた**), **どこ** (where), **いつ** (when), and **いくら** (how much money).",
              "Quick pronunciation tip for **何**: use **なん** before `です`, `の`, counters (`何時`, `何人`, `何円`), and `t/d/n` sounds (`何ですか` — What is it?). Use **なに** before `を`, `が`, and most verbs (`何を食べますか` — What will you eat?). That single rhythm check gets you right 95% of the time.",
            ],
          },
          {
            type: "examples",
            title: "Question Words Stay in the Answer Slot",
            items: [
              {
                jp: "すみません、これは何ですか。",
                markup: "すみません、これは{何|なん}ですか。",
                en: "Excuse me, what is this?",
                literal: "Excuse-me, this as-for what is-?",
                note: "Before です, 何 is always read なん.",
              },
              {
                jp: "あの人はだれですか。",
                markup: "あの{人|ひと}はだれですか。",
                en: "Who is that person over there?",
                literal: "That person as-for who is-?",
                note: "Use どなたですか for extra politeness with strangers or bosses.",
              },
              {
                jp: "パーティーはいつですか。",
                markup: "パーティーはいつですか。",
                en: "When is the party?",
                literal: "Party as-for when is-?",
              },
              {
                jp: "この傘はいくらですか。",
                markup: "この{傘|かさ}はいくらですか。",
                en: "How much is this umbrella?",
                literal: "This umbrella as-for how-much is-?",
              },
            ],
          },
        ],
      },
      {
        id: "dou-donna-doushite-douyatte",
        heading: "The Four どう Siblings: どう, どんな, どうして & どうやって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is where beginners almost always tangle their tongues—because four essential N5 question words all begin with **`どう`**, yet each asks a completely different question. Separate them cleanly once, and they never blur together again.",
              "1. **`どう` (how? / what's it like?)**: Asks for an impression, condition, or opinion. `日本はどうですか` ('How is Japan?'), `新しい仕事はどうですか` ('How's the new job?'). Notice it does *not* sit directly before a noun.",
              "2. **`どんな + [Noun]` (what kind of [Noun]?)**: Always hugs a noun immediately after it! `どんな音楽が好きですか` ('What kind of music do you like?'), `どんな店ですか` ('What kind of shop is it?'). Whenever English says 'what kind of ___', reach straight for `どんな`.",
              "3. **`どうして` (why?)**: Asks for a reason (`なぜ` is slightly more formal; `なんで` is casual). `どうして遅れましたか` ('Why were you late?'). Answer it with `〜から` ('because ~').",
              "4. **`どうやって` (how / by what method?)**: Literally 'doing how?'—asks for the *steps, method, or route* to do an action. `駅までどうやって行きますか` ('How do you get to the station?'), `これはどうやって食べますか` ('How do you eat this?'). That is the exact word Leo needed in the rain!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use どう Alone to Ask 'How Do I Do X?'",
            wrong: {
              jp: "この漢字はどう書きますか。",
              markup: "この{漢字|かんじ}はどう{書|か}きますか。",
              literal: "How-impression do you write this kanji? (sounds unnatural for method).",
            },
            right: {
              jp: "この漢字はどうやって書きますか。",
              markup: "この{漢字|かんじ}はどうやって{書|か}きますか。",
              en: "How (by what method) do you write this kanji?",
            },
            explanation:
              "Use どう for impressions or opinions (味はどうですか — How's the flavor?). Whenever you want instructions, steps, or directions for an action, use どうやって (by what means).",
          },
          {
            type: "scene",
            title: "Navigating Kichijōji in the Drizzle",
            location: "Kichijōji Station · North Exit Information Booth",
            lines: [
              {
                speaker: "Leo",
                jp: "すみません。「ブルーノート」という喫茶店はどこですか。",
                markup: "すみません。「ブルーノート」という{喫茶店|きっさてん}はどこですか。",
                en: "Excuse me. Where is the café called 'Blue Note'?",
              },
              {
                speaker: "Attendant",
                jp: "ああ、サンロードの近くですよ。とてもいいお店です。",
                markup: "ああ、サンロードの{近|ちか}くですよ。とてもいいお{店|みせ}です。",
                en: "Ah, it's near Sunroad. It's a really nice shop.",
              },
              {
                speaker: "Leo",
                jp: "ここからどうやって行きますか。",
                markup: "ここからどうやって{行|い}きますか。",
                en: "How do I get there from here?",
              },
              {
                speaker: "Attendant",
                jp: "この道をまっすぐ行って、二つ目の角を右に曲がります。三分ぐらいですよ。",
                markup:
                  "この{道|みち}をまっすぐ{行|い}って、{二|ふた}つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がります。{三分|さんぷん}ぐらいですよ。",
                en: "Go straight down this street and turn right at the second corner. It's about three minutes.",
              },
            ],
            punchline: "No philosophical detour required—just three minutes straight ahead and a warm dry jazz booth.",
          },
        ],
      },
      {
        id: "wa-dou-desu-ka",
        heading: "Friendly Suggestions & Check-Ins: 〜はどうですか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once you know `どう`, you get one of the friendliest, highest-mileage conversational phrases in Japanese for free: **`[Noun] はどうですか`** ('How about [Noun]?' / 'How is [Noun]?'). Depending on context, it smoothly handles two completely different social jobs.",
              "Job #1 is **asking someone's opinion** about something they already tried: `そのコーヒーはどうですか` ('How is that coffee?'). Job #2 is **making a warm, zero-pressure suggestion**: `土曜日はどうですか` ('How about Saturday?'), `ラーメンはどうですか` ('How about ramen?'). Notice how gentle it feels compared to a blunt 'Let's go!'—you are opening the door and letting the other person step through comfortably.",
              "And what when someone asks you **`どうして`** ('Why?')? Your go-to answer tag is **`〜からです`** ('because ~') placed at the end of your reason: `どうして遅れましたか` ('Why were you late?') → `電車が遅れたからです` ('Because the train was delayed'), or even simpler at N5, `安いですから` ('Because it's cheap'). Meanwhile, if you hear **`なぜ`** in a news clip or **`なんで`** from Mika over coffee, don't blink—they are just the formal and casual coats worn by the exact same 'why?' question.",
              "In polite hospitality—like Kenji-san offering a fresh refill at Kissaten Kohaku—you will often hear the upgraded twin **`いかがですか`** (`もう一杯いかがですか` — 'Would you care for another cup?'). Similarly, `だれ` upgrades to `どなた`, and `どこ` upgrades to `どちら`. You don't have to produce formal hospitality Japanese yourself at N5, yet recognizing `いかが`, `どなた`, and `どちら` as polite cousins of `どう`, `だれ`, and `どこ` instantly makes restaurants, hotels, and station counters feel welcoming instead of intimidating.",
            ],
          },
          {
            type: "examples",
            title: "Using 〜はどうですか for Opinions & Suggestions",
            items: [
              {
                jp: "日本の生活はどうですか。",
                markup: "{日本|にほん}の{生活|せいかつ}はどうですか。",
                en: "How is life in Japan?",
                literal: "Japan's life as-for how is-?",
                note: "Asking for an impression/opinion.",
              },
              {
                jp: "明日、映画はどうですか。",
                markup: "{明日|あした}、{映画|えいが}はどうですか。",
                en: "How about a movie tomorrow?",
                literal: "Tomorrow, movie as-for how is-?",
                note: "Making a casual, friendly suggestion.",
              },
              {
                jp: "どんな映画が好きですか。",
                markup: "どんな{映画|えいが}が{好|す}きですか。",
                en: "What kind of movies do you like?",
                literal: "What-kind-of movie (subject) likeable is-?",
              },
              {
                jp: "どうしてその店が人気ですか。",
                markup: "どうしてその{店|みせ}が{人気|にんき}ですか。",
                en: "Why is that shop popular?",
                literal: "Why that shop (subject) popular is-?",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Watch the Particle Before Question Words as Subjects!",
            body: "When a question word like だれ or 何 is the *subject* of a sentence, it takes **が**, never **は**: `だれが来ましたか` ('Who came?'), `何が一番おいしいですか` ('What is the most delicious?'). You can't mark an unknown mystery as a known topic!",
          },
        ],
      },
      {
        id: "putting-questions-together",
        heading: "Inside the Jazz Café: Asking Naturally",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how real conversations weave these question words together effortlessly. Instead of firing off stiff textbook prompts, Japanese speakers use `どんな` to show genuine curiosity, `どうして` to invite a story, `どうやって` to learn practical tips, and `〜はどうですか` to keep the hangout moving.",
              "Listen to Leo and Mika settling into a booth at the basement jazz café—dry, warm, and finally asking the exact questions they meant to ask.",
            ],
          },
          {
            type: "scene",
            title: "Dry Shoes and Vinyl Records",
            location: "Basement Jazz Café · Kichijōji",
            lines: [
              {
                speaker: "Mika",
                jp: "うわあ、いい雰囲気！ここはどんな音楽が流れますか。",
                markup: "うわあ、いい{雰囲気|ふんいき}！ここはどんな{音楽|おんがく}が{流|なが}れますか。",
                en: "Whoa, great atmosphere! What kind of music plays here?",
              },
              {
                speaker: "Leo",
                jp: "健司さんによると、古いジャズだって。ねえ、どうして健司さんはこの店を知っているのかな。",
                markup:
                  "{健司|けんじ}さんによると、{古|ふる}いジャズだって。ねえ、どうして{健司|けんじ}さんはこの{店|みせ}を{知|し}っているのかな。",
                en: "According to Kenji-san, old jazz. Hey, why does Kenji-san know this place, I wonder?",
              },
              {
                speaker: "Mika",
                jp: "昔、ここでバイトしていたらしいよ！ねえ、チーズケーキはどうですか。",
                markup: "{昔|むかし}、ここでバイトしていたらしいよ！ねえ、チーズケーキはどうですか。",
                en: "Apparently he worked part-time here back in the day! Hey, how about cheesecake?",
              },
              {
                speaker: "Leo",
                jp: "いいね！あ、これ、どうやって注文しますか。券売機？",
                markup: "いいね！あ、これ、どうやって{注文|ちゅうもん}しますか。{券売機|けんばいき}？",
                en: "Sounds great! Oh, how do we order here? Ticket machine?",
              },
              {
                speaker: "Mika",
                jp: "ううん、テーブルで手を挙げて「すみません」で大丈夫だよ。",
                markup: "ううん、テーブルで{手|て}を{挙|あ}げて「すみません」で{大丈夫|だいじょうぶ}だよ。",
                en: "Nope, just raise your hand at the table and say 'sumimasen'—you're good.",
              },
            ],
            punchline:
              "Leo raised his hand, said 'sumimasen' with crisp pitch, and ordered two slices of cheesecake without a single existential detour.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "何",
        reading: "なん / なに",
        meaning: "what",
        note: "なん before です/の/counters; なに before を/が/verbs",
      },
      {
        word: "だれ / どなた",
        reading: "だれ / どなた",
        meaning: "who (plain / polite)",
        note: "Takes が (not は) when asking who did an action",
      },
      {
        word: "いつ",
        reading: "いつ",
        meaning: "when",
        note: "Does not take に (say いつ来ますか, not いつに来ますか)",
      },
      {
        word: "いくら",
        reading: "いくら",
        meaning: "how much (price)",
        note: "これはいくらですか = How much is this?",
      },
      { word: "どう", reading: "どう", meaning: "how, what is it like", note: "Polite service twin: いかが" },
      {
        word: "どんな",
        reading: "どんな",
        meaning: "what kind of [noun]",
        note: "Must always be followed directly by a noun",
      },
      { word: "どうして", reading: "どうして", meaning: "why", note: "Formal: なぜ; casual: なんで" },
      {
        word: "どうやって",
        reading: "どうやって",
        meaning: "how, by what method / route",
        note: "Used before verbs to ask for steps or directions",
      },
      {
        word: "〜はどうですか",
        reading: "〜はどうですか",
        meaning: "How about ~? / How is ~?",
        note: "Used for both opinions and polite suggestions",
      },
      {
        word: "道",
        reading: "みち",
        meaning: "road, street, way",
        note: "この道をまっすぐ = straight down this street",
      },
    ],
    miniChecks: [
      {
        id: "l16-check-donna",
        prompt:
          "You want to ask 'What kind of food do you like?' Which word goes in the blank: ___ 食べ物が好きですか。",
        choices: ["どう", "どんな", "どうして", "どうやって"],
        answerIndex: 1,
        explanation: "Because a noun (食べ物) immediately follows and you're asking 'what kind of', you need どんな.",
      },
      {
        id: "l16-check-douyatte",
        prompt: "You are holding an unfamiliar Japanese snack and want to ask 'How do you eat this?' Which is right?",
        choices: [
          "これはどう食べますか。",
          "これはどんな食べますか。",
          "これはどうやって食べますか。",
          "これはどうして食べますか。",
        ],
        answerIndex: 2,
        explanation: "Asking for the method or instructions to perform an action always uses どうやって.",
      },
      {
        id: "l16-check-darega",
        prompt: "How do you ask 'Who ate the cheesecake?'",
        choices: [
          "だれはチーズケーキを食べましたか。",
          "だれがチーズケーキを食べましたか。",
          "だれをチーズケーキを食べましたか。",
          "どなたはチーズケーキを食べましたか。",
        ],
        answerIndex: 1,
        explanation: "Question words acting as the subject take が (spotlight), never は: だれが食べましたか。",
      },
      {
        id: "l16-check-wadoudesuka",
        prompt: "Which sentence politely suggests grabbing ramen after class?",
        choices: [
          "授業の後、ラーメンはどうですか。",
          "授業の後、ラーメンはどうしてですか。",
          "授業の後、ラーメンはいつですか。",
          "授業の後、ラーメンはいくらですか。",
        ],
        answerIndex: 0,
        explanation:
          "[Noun] はどうですか is the standard, friendly way to suggest an activity or food ('How about ramen?').",
      },
    ],
    takeaway:
      "Japanese question words stay right in the answer's slot—no word-order gymnastics required. Keep the four どう siblings distinct: どう for impressions/suggestions (〜はどうですか), どんな + noun for 'what kind of', どうして for 'why', and どうやって for 'by what method/route.' And remember: question words as subjects always take が, never は.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Break down question sentences",
        reason: "Paste real Japanese questions to see how question words and particles slot cleanly into place.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N5 question words",
        reason: "Drill core interrogatives and everyday nouns until they feel automatic.",
      },
    ],
  },

  "anyone-anything-nowhere": {
    slug: "anyone-anything-nowhere",
    hook: {
      setting: "5:55 p.m. · Sunroad Shopping Arcade, Kichijōji — right as the evening lanterns blink on",
      text: "Leo pats his coat pockets once, twice, and then with escalating theatrical panic: his left wool glove is gone. Somewhere between the second-hand bookstore and the croquette stand, it vanished into the bustling twilight of Sunroad Arcade. 'Did *someone* pick it up?' he wonders aloud. 'Is it *somewhere* near the bench? Did *nobody* see a giant green glove?' English forces you to memorize whole separate families of words—someone, anyone, nobody, nothing, nowhere. Japanese, ever the minimalist engineer, just snaps two tiny Lego bricks onto the question words you already learned in Lesson 16: **か** and **も**.",
    },
    sections: [
      {
        id: "question-plus-ka",
        heading: "Snap On か: Someone, Something, Somewhere, Sometime",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of the particle **か** as a tiny shrug of uncertainty—'I'm not sure exactly which one, *some* ~.' Glue **か** onto any core question word and you instantly create an indefinite pronoun without memorizing a single new vocabulary root:",
              "• **だれ + か → だれか** (someone / anyone)\n• **なに + か → なにか** (something / anything)\n• **どこ + か → どこか** (somewhere / anywhere)\n• **いつ + か → いつか** (sometime / someday)",
              "In positive statements, these translate naturally as 'some-' (`だれか来ました` — Someone came; `いつか京都に行きたいです` — I want to go to Kyoto someday). In questions, they often translate into English as 'any-' (`なにか飲みますか` — Will you drink anything? `だれかいますか` — Is anyone there?). That's why Japanese doesn't bother splitting 'something' and 'anything' into two words—context and the question mark handle it cleanly.",
              "Here is one tidy particle habit to notice early: when **だれか** or **なにか** is followed by `を` or `が`, casual and everyday polite Japanese very often drops the `を` or `が` (`なにか食べましたか` sounds much more natural than `なにかを食べましたか`). Other particles like `に`, `へ`, `と`, or `で`, however, stay right after `か`: `どこかに行きましたか` ('Did you go somewhere?') or `だれかと話しました` ('I talked with someone').",
            ],
          },
          {
            type: "examples",
            title: "Question Word + か (Some- / Any-)",
            items: [
              {
                jp: "だれか手袋を見ませんでしたか。",
                markup: "だれか{手袋|てぶくろ}を{見|み}ませんでしたか。",
                en: "Didn't anyone see a glove?",
                literal: "Someone glove (object) didn't-see-?",
                note: "が after だれか is commonly dropped in natural speech.",
              },
              {
                jp: "何か温かいものを飲みましょう。",
                markup: "{何|なに}か{温|あたた}かいものを{飲|の}みましょう。",
                en: "Let's drink something warm.",
                literal: "Something warm-thing (object) let's-drink.",
                note: "Notice 何か + adjective + もの ('something warm')—super useful!",
              },
              {
                jp: "週末、どこかに行きますか。",
                markup: "{週末|しゅうまつ}、どこかに{行|い}きますか。",
                en: "Are you going anywhere this weekend?",
                literal: "Weekend, somewhere-to go-?",
                note: "Direction particle に stays right after どこか.",
              },
              {
                jp: "いつか北海道に行ってみたいです。",
                markup: "いつか{北海道|ほっかいどう}に{行|い}ってみたいです。",
                en: "I want to try going to Hokkaido someday.",
                literal: "Someday Hokkaido-to go-and-try-want.",
              },
            ],
          },
        ],
      },
      {
        id: "question-plus-mo-negative",
        heading: "Snap On も + Negative: Nobody, Nothing, Nowhere",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now swap **か** for **も** and pair the sentence with a **negative verb** (`〜ません` / `〜ない`). Suddenly you have locked down total negation: nobody, nothing, nowhere!",
              "• **だれ + も + negative → だれも〜ません** (nobody / not anyone)\n• **なに + も + negative → なにも〜ません** (nothing / not anything)\n• **どこ + にも + negative → どこにも〜ません** (nowhere / not anywhere)",
              "Why does Japanese pair `だれも` with a negative verb? Because Japanese doesn't have a standalone word that means 'nobody' on its own—it literally says 'even who -> does not exist' (`だれもいません`). Forget the negative ending on the verb and the sentence breaks! Always check the tail of your sentence when you use `だれも`, `なにも`, or `どこにも`: the verb at the end *must* be negative.",
              "And watch out for one subtle exception: **`いつも`** does *not* mean 'never'! It means **always** (and usually pairs with positive verbs, as in `いつもコーヒーを飲みます` — 'I always drink coffee'). We'll meet `いつも` and the full frequency crew in Lesson 19.",
            ],
          },
          {
            type: "examples",
            title: "Question Word + も + Negative Verb",
            items: [
              {
                jp: "部屋にだれもいませんでした。",
                markup: "{部屋|へや}にだれもいませんでした。",
                en: "There was nobody in the room.",
                literal: "Room-in anyone-even did-not-exist.",
                note: "Notice が disappears completely before も.",
              },
              {
                jp: "今朝、何も食べませんでした。",
                markup: "{今朝|けさ}、{何|なに}も{食|た}べませんでした。",
                en: "I didn't eat anything this morning.",
                literal: "This-morning, anything-even did-not-eat.",
                note: "Notice を disappears completely before も.",
              },
              {
                jp: "日曜日はどこにも行きませんでした。",
                markup: "{日曜日|にちようび}はどこにも{行|い}きませんでした。",
                en: "I didn't go anywhere on Sunday.",
                literal: "Sunday as-for, anywhere-to-even did-not-go.",
                note: "Look closely: に slides *between* どこ and も → どこにも!",
              },
              {
                jp: "だれとも話しませんでした。",
                markup: "だれとも{話|はな}しませんでした。",
                en: "I didn't talk with anyone.",
                literal: "Anyone-with-even did-not-talk.",
                note: "と also slides *between* だれ and も → だれとも!",
              },
            ],
          },
        ],
      },
      {
        id: "particle-sandwich-rule",
        heading: "The Particle Sandwich Rule: どこかに vs. どこにも",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pause and admire that sneaky little difference you just saw—because it trips up almost every learner once, and once you see the logic it sticks forever.",
              "With **`か`**, the particle goes **OUTSIDE** (after `か`): **`どこかに`** (to somewhere), **`だれかと`** (with someone), **`どこかで`** (at somewhere). Think of `どこか` as a glued-together noun ('somewhere') that then takes a normal particle at the end.",
              "With **`も`**, the particle goes **INSIDE** (sandwiched *before* `も`): **`どこにも`** (to nowhere), **`だれとも`** (with nobody), **`どこでも`** (anywhere). Meanwhile, `は`, `が`, and `を` are shy—whenever `も` shows up, `は`, `が`, and `を` step aside and vanish completely (`なにも食べない`, never `なにをも食べない`!).",
              "One fun bonus before we go back to Leo's missing glove: what happens when you put **`でも`** after a question word with a **positive** verb? You get 'anyone / anything / anywhere at all!' (`だれでも` — anyone; `なんでも` — anything; `どこでも` — anywhere). When Mika asks 'Where do you want to eat?' and Leo shrugs `どこでもいいよ` ('Anywhere is fine!'), he's using `どこ + でも`. You can even use `いつでも` ('anytime!') when telling a friend to drop by Kissaten Kohaku whenever they like.",
              "Even better, the `か` and `も` Lego bricks also snap onto **`どれ`** ('which of 3+') and **`どちら`** ('which of 2'). **`どれか`** means 'one of them (whichever one),' while **`どれも`** means 'every single one of them' (`どれもおいしいです` — 'Every one of them is delicious!'). Likewise, **`どちらか`** means 'either one of the two,' and **`どちらも`** means 'both' (`コーヒーも紅茶も、どちらも好きです` — 'Coffee and tea, I like both!'). Notice that with a *positive* verb, `どれも` and `どちらも` flip into warm, enthusiastic inclusivity ('all of them' / 'both') rather than negation!",
              "Finally, tuck one of the most natural N5 patterns into your back pocket: **`何か + [Adjective] + もの`** ('something [adjective]') and **`どこか + [Adjective] + 所`** ('somewhere [adjective]'). Instead of translating word-for-word from English, Japanese slips the adjective right between `何か` and `もの` (`何か冷たいもの` — 'something cold'; `何か甘いもの` — 'something sweet') or between `どこか` and `所` (`どこか静かな所` — 'somewhere quiet'). Once you start using `何か温かいものを飲みたいです` ('I want to drink something warm'), your everyday Japanese immediately leaps up a level in naturalness.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put に After も (and Don't Keep を Before も)",
            wrong: {
              jp: "どこもに行きませんでした。何もを食べませんでした。",
              markup: "どこもに{行|い}きませんでした。{何|なに}もを{食|た}べませんでした。",
              literal: "Particle に trapped outside も, and を clashing with も.",
            },
            right: {
              jp: "どこにも行きませんでした。何も食べませんでした。",
              markup: "どこにも{行|い}きませんでした。{何|なに}も{食|た}べませんでした。",
              en: "I didn't go anywhere. I didn't eat anything.",
            },
            explanation:
              "With か, particles go after (どこかに). With も, particles like に, へ, で, and と go *before* も (どこにも, だれとも), while は, が, and を disappear completely (何も食べませんでした).",
          },
          {
            type: "callout",
            kind: "tip",
            title: "The Easy Pocket Cheat Sheet",
            body: "• **か (some/any)**: だれか・なにか・どこか → particles go **after** (`どこかに`, `だれかと`)\n• **も + negative (no-/none)**: だれも・なにも・どこにも → `に/で/と` sneak **inside** (`どこにも`, `だれとも`); `が/を` vanish\n• **でも + positive (any at all)**: だれでも・なんでも・どこでも (`なんでもいいです` = Anything is fine!)",
          },
          {
            type: "examples",
            title: "Everyday Indefinite Upgrades: どちらも, どれも & 何か + Adjective + もの",
            items: [
              {
                jp: "コーヒーも紅茶も、どちらも好きです。",
                markup: "コーヒーも{紅茶|こうちゃ}も、どちらも{好|す}きです。",
                en: "I like both coffee and black tea.",
                literal: "Coffee-also black-tea-also, both likeable is.",
                note: "どちらも + positive verb means 'both'; with a negative verb it means 'neither.'",
              },
              {
                jp: "この店のケーキはどれもおいしいです。",
                markup: "この{店|みせ}のケーキはどれもおいしいです。",
                en: "Every single cake at this shop is delicious.",
                literal: "This shop's cakes as-for, every-one delicious is.",
                note: "どれも + positive verb means 'every single one of them.'",
              },
              {
                jp: "どこか静かな所で話しましょう。",
                markup: "どこか{静|しず}かな{所|ところ}で{話|はな}しましょう。",
                en: "Let's talk somewhere quiet.",
                literal: "Somewhere quiet place-at let's-talk.",
                note: "どこか + [Adjective] + 所 ('somewhere [adjective]') is pure conversational gold.",
              },
              {
                jp: "いつでも遊びに来てくださいね。",
                markup: "いつでも{遊|あそ}びに{来|き}てくださいね。",
                en: "Please drop by to hang out anytime!",
                literal: "Anytime play-to come-please-right.",
              },
            ],
          },
        ],
      },
      {
        id: "great-glove-rescue",
        heading: "The Great Sunroad Glove Investigation",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Sunroad Arcade, Leo and Mika retrace their steps past the bookstore, the croquette counter, and finally the tiny police box (*kōban*) at the north entrance. Watch how naturally `だれか`, `なにか`, `どこか`, `なにも`, `だれも`, and `どこにも` bounce back and forth in real dialogue—turning a potentially stressful lost-item hunt into effortless, everyday Japanese.",
              "Pay special attention to how Mika combines indefinite words with casual softening endings (`かも` for 'maybe', `かな` for 'I wonder'). Even when you aren't sure of the exact answer, snapping `か` or `も` onto a question word lets you keep talking smoothly without pausing to translate English 'any-' or 'no-' phrases in your head.",
            ],
          },
          {
            type: "scene",
            title: "Case of the Missing Green Glove",
            location: "Sunroad Arcade · Near Kichijōji North Kōban",
            lines: [
              {
                speaker: "Leo",
                jp: "おかしいな……ポケットの中に何もないよ。",
                markup: "おかしいな……ポケットの{中|なか}に{何|なに}もないよ。",
                en: "That's weird… there's nothing inside my pocket.",
              },
              {
                speaker: "Mika",
                jp: "本屋の近くで何か落としたかも。だれか拾ったかな。",
                markup: "{本屋|ほんや}の{近|ちか}くで{何|なに}か{落|お}としたかも。だれか{拾|ひろ}ったかな。",
                en: "Maybe you dropped something near the bookstore. I wonder if someone picked it up.",
              },
              {
                speaker: "Leo",
                jp: "さっき戻ったけど、ベンチの上には何もなかったし、だれもいなかったんだ。",
                markup: "さっき{戻|もど}ったけど、ベンチの{上|うえ}には{何|なに}もなかったし、だれもいなかったんだ。",
                en: "I went back a minute ago, and there was nothing on the bench and nobody was there.",
              },
              {
                speaker: "Mika",
                jp: "じゃあ、交番で聞いてみよう！日本の忘れ物システムはすごいよ。",
                markup:
                  "じゃあ、{交番|こうばん}で{聞|き}いてみよう！{日本|にほん}の{忘|わす}れ{物|もの}システムはすごいよ。",
                en: "Then let's ask at the police box! Japan's lost-and-found system is amazing.",
              },
            ],
            punchline:
              "Two minutes later, the officer produced the green wool glove—neatly folded in a clear bag—before Leo could even finish describing it.",
          },
          {
            type: "scene",
            title: "Celebration Dinner (Zero Indecision)",
            location: "Outside Sunroad Arcade · Warm Evening Breeze",
            lines: [
              {
                speaker: "Leo",
                jp: "手袋が見つかってよかった！お礼に何かごちそうするよ。どこに行きたい？",
                markup:
                  "{手袋|てぶくろ}が{見|み}つかってよかった！お{礼|れい}に{何|なに}かごちそうするよ。どこに{行|い}きたい？",
                en: "I'm so glad my glove turned up! As thanks, I'll treat you to something. Where do you want to go?",
              },
              {
                speaker: "Mika",
                jp: "うーん、今日はどこでもいいよ！温かいものなら何でもおいしい季節だし。",
                markup:
                  "うーん、{今日|きょう}はどこでもいいよ！{温|あたた}かいものなら{何|なん}でもおいしい{季節|きせつ}だし。",
                en: "Hmm, anywhere is fine today! It's the season where anything warm tastes great.",
              },
              {
                speaker: "Leo",
                jp: "じゃあ、どこか近くのラーメン屋に入ろう！",
                markup: "じゃあ、どこか{近|ちか}くのラーメン{屋|や}に{入|はい}ろう！",
                en: "Then let's duck into a ramen shop somewhere nearby!",
              },
            ],
            punchline: "Both gloves stayed zipped inside Leo's coat pocket for the entire meal.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "だれか", reading: "だれか", meaning: "someone, anyone", note: "だれ + か" },
      { word: "何か", reading: "なにか", meaning: "something, anything", note: "なに + か" },
      {
        word: "どこか",
        reading: "どこか",
        meaning: "somewhere, anywhere",
        note: "Particles follow after か: どこかに",
      },
      { word: "いつか", reading: "いつか", meaning: "sometime, someday", note: "いつ + か" },
      {
        word: "だれも (〜ない)",
        reading: "だれも",
        meaning: "nobody, not anyone",
        note: "Requires a negative verb at the end",
      },
      {
        word: "何も (〜ない)",
        reading: "なにも",
        meaning: "nothing, not anything",
        note: "Drops を/が; requires a negative verb",
      },
      {
        word: "どこにも (〜ない)",
        reading: "どこにも",
        meaning: "nowhere, not anywhere",
        note: "Particle に slips inside before も",
      },
      {
        word: "何でも / どこでも",
        reading: "なんでも / どこでも",
        meaning: "anything / anywhere (at all)",
        note: "Pairs with positive verbs: 何でもいいよ",
      },
      { word: "手袋", reading: "てぶくろ", meaning: "gloves", note: "Literally 'hand-bags' (手 + 袋)" },
      {
        word: "交番",
        reading: "こうばん",
        meaning: "neighborhood police box",
        note: "Famous in Japan for directions and lost-and-found",
      },
    ],
    miniChecks: [
      {
        id: "l17-check-nanimo",
        prompt: "How do you say 'I didn't buy anything at the store'?",
        choices: [
          "店で何か買いませんでした。",
          "店で何も買いませんでした。",
          "店で何もを買いました。",
          "店で何でも買いませんでした。",
        ],
        answerIndex: 1,
        explanation:
          "Total negation ('not anything / nothing') uses 何も + negative verb, and を disappears before も.",
      },
      {
        id: "l17-check-dokonimo",
        prompt: "Which particle placement is correct for 'I didn't go anywhere yesterday'?",
        choices: [
          "昨日、どこもに行きませんでした。",
          "昨日、どこかにいきませんでした。",
          "昨日、どこにも行きませんでした。",
          "昨日、どこにも行きました。",
        ],
        answerIndex: 2,
        explanation:
          "With も, the particle に goes *between* どこ and も (どこにも), and the verb must be negative (行きませんでした).",
      },
      {
        id: "l17-check-nanika",
        prompt: "How do you ask a friend 'Do you want to eat something?'",
        choices: ["何か食べたいですか。", "何も食べたいですか。", "何を食べたいですか。", "どこにも食べたいですか。"],
        answerIndex: 0,
        explanation:
          "何か means 'something / anything' in questions and positive statements (を is naturally omitted after 何か).",
      },
      {
        id: "l17-check-nandemo",
        prompt: "Your friend asks what you want for lunch and you genuinely don't mind. What is the natural reply?",
        choices: ["何もいいです。", "何でもいいです。", "だれもいいです。", "どこにもいいです。"],
        answerIndex: 1,
        explanation: "何でも + positive verb means 'anything at all'—何でもいいです ('Anything is fine!').",
      },
    ],
    takeaway:
      "Snap か onto a question word for 'some-/any-' (だれか, 何か, どこか, いつか), snap も + a negative verb for 'no-/none' (だれも, 何も, どこにも), and snap でも + a positive verb for 'any at all' (何でもいい). Just remember the sandwich rule: particles sit *after* か (どこかに) but *inside* before も (どこにも), while が and を vanish before も.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect indefinite particles in context",
        reason: "See how どこかに vs. どこにも parse cleanly inside full Japanese sentences.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore everyday nouns and compounds",
        reason: "Look up clothing, lost-and-found, and weekend vocabulary with readings and examples.",
      },
    ],
  },
};
