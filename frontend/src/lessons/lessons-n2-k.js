/**
 * JLPT N2 Lessons — Batch 11 (Final N2 Batch: Lessons 153–156).
 *
 * Covers:
 * - Lesson 153: Formal Connectors & Chaotic Lists (及び・あるいは・といった・やら〜やら)
 * - Lesson 154: Written Conjunctions & Decoding Japanese News (連用形 chaining, 〜であり / 〜であって, 体言止め)
 * - Lesson 155: Onomatopoeia Beyond Sound Effects (Mimetic Precision: 擬態語)
 * - Lesson 156: Pragmatics of Indirectness, Silence & Irony (建前 vs. 本音 & polite subtext)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "listing-oyobi-aruiwa-yarayara": {
    slug: "listing-oyobi-aruiwa-yarayara",
    hook: {
      setting:
        "Leo's New Kichijōji Apartment · Moving Day Afternoon · A crisp rental contract in one hand, forty unlabeled cardboard boxes in the other, and Mochi investigating the bubble wrap",
      text: "Moving apartments in Tokyo is a hilarious crash course in Japanese register contrast. On his crisp rental agreement, formal legal connectors line up like soldiers: 'Name and address' (`氏名及び住所`), 'bank transfer or credit card' (`あるいは`), and 'appliances such as refrigerators and washing machines' (`といった`). Meanwhile, sitting cross-legged surrounded by tape, utility notices, half-assembled bookshelves, and missing power cables, Leo sighs in pure human overwhelm: 'Boxes and bills and whatnot!' (`段ボールやら請求書やら`). Today we master four essential JLPT N2 listing and connecting expressions—from courtroom-crisp contracts to glorious moving-day chaos.",
    },
    sections: [
      {
        id: "oyobi-aruiwa",
        heading: "1. Formal 'And' & 'Or / Perhaps': 及び and あるいは",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday speech, `と` means 'and' and `か / または` means 'or.' The moment you open a Japanese lease, employment contract, instruction manual, or JLPT N2 exam paper, those two put on formal attire: **`及び`** (`および`) and **`あるいは`**.",
              "**`Noun A 及び Noun B`** is the formal written equivalent of **`と`** ('and / as well as'). You see it constantly on official forms (`氏名及び住所をご記入ください` — please fill in your name and address), safety notices (`飲食及び喫煙はご遠慮ください` — please refrain from eating, drinking, and smoking), and corporate policies (`営業日及び営業時間のご案内`). Pro tip for legal/official Japanese: when listing **three or more** items formally, Japanese uses `、` and puts **`及び`** only before the final item (`水道、ガス及び電気の手続き` — water, gas, and electricity procedures), and never uses `及び` in casual conversation with friends!",
              "**`あるいは`** has **two super-useful formal roles**: (1) **Formal 'or / alternatively'** between nouns or clauses (`メールあるいはお電話にてご連絡ください` — please contact us by email or telephone; `当日会場で支払うか、あるいは事前に振り込む` — pay at the venue on the day, or transfer in advance), and (2) **Formal 'perhaps / possibly / maybe'** (`あるいは彼も参加するかもしれない` — perhaps he will join too). Notice how versatile **`あるいは`** is—it bridges two concrete options cleanly AND softens formal speculation in essays and business writing.",
              "A quick real-world reading tip for Tokyo life: whenever you rent an apartment, open a bank account, or sign up for a gym membership in Japan, **`及び`** and **`あるいは`** appear on almost every single page of the agreement. Recognizing immediately that **`及び`** simply means 'and' while **`あるいは`** simply means 'or / perhaps' strips away half the intimidation of Japanese legal paperwork and lets you read the actual rules calmly from top to bottom.",
            ],
          },
          {
            type: "examples",
            title: "Crisp Contracts, Signs & Formal Options",
            items: [
              {
                jp: "申込書には、ご氏名及び現住所を正確にご記入ください。",
                markup:
                  "{申込書|もうしこみしょ}には、ご{氏名|しめい}{及|およ}び{現住所|げんじゅうしょ}を{正確|せいかく}にご{記入|きにゅう}ください。",
                en: "Please enter your full name and current address accurately on the application form.",
                literal: "Application form on, honored full-name and current-address accurately please-enter.",
              },
              {
                jp: "館内での写真撮影及び通話はご遠慮いただいております。",
                markup:
                  "{館内|かんない}での{写真撮影|しゃしんさつえい}{及|およ}び{通話|つうわ}はご{遠慮|えんりょ}いただいております。",
                en: "We ask that you refrain from photography and phone calls inside the building.",
                literal: "Inside-building at photo-taking and phone-calls honored-restraint are-receiving.",
              },
              {
                jp: "お問い合わせは、専用フォームあるいはお電話にて承ります。",
                markup:
                  "お{問|と}い{合|あ}わせは、{専用|せんよう}フォームあるいはお{電話|でんわ}にて{承|うけたまわ}ります。",
                en: "We accept inquiries via our dedicated web form or by telephone.",
                literal: "Inquiries, dedicated form or honored-telephone via humbly-accept.",
              },
              {
                jp: "連絡がないところを見ると、あるいは道に迷っているのかもしれない。",
                markup:
                  "{連絡|れんらく}がないところを{見|み}ると、あるいは{道|みち}に{迷|まよ}っているのかもしれない。",
                en: "Judging from the lack of contact, perhaps they've lost their way.",
                literal: "Contact no-exists point looking-at, perhaps road on are-lost maybe.",
              },
            ],
          },
        ],
      },
      {
        id: "toitta-yarayara",
        heading: "2. Clean Categories vs. Overwhelmed Chaos: 〜といった and 〜やら〜やら",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare two vivid ways of giving examples in JLPT N2: **`A、B といった + Category Noun`** (polished, organized grouping) versus **`A やら B やら`** (messy, overwhelmed, 'this and that and goodness knows what else!').",
              "**`〜といった + Noun`** means **'such as A and B / [Category] like A and B.'** It works just like `〜のような` or `〜などの`, except **`〜といった`** feels crisper and cleaner in reports, articles, and presentations whenever you name 2–3 representative examples and then wrap them in an umbrella category noun: `冷蔵庫や洗濯機といった大型家電` (large appliances such as refrigerators and washing machines); `英語やフランス語といった外国語` (foreign languages such as English and French); `「ありがとう」「お疲れさま」といった一言` (simple phrases like 'thank you' and 'good work').",
              "**`〜やら〜やら`** is the polar opposite—delightfully expressive, emotional, and slightly frantic! Attach it to **Nouns**, **Plain Verbs**, or **Adjectives** (`箱やら書類やら`, `嬉しいやら恥ずかしいやら`, `降るやら吹くやら`) to list **multiple things piling up all at once**, leaving the speaker overwhelmed, flustered, or swept up in mixed feelings! Notice that **`やら〜やら`** ALWAYS comes in pairs (at least two `やら`s), and often signals that there's even more chaotic stuff left unmentioned: `引っ越しの手続きやら荷造りやらで、今週は目が回るほど忙しい` (with moving paperwork and packing and whatnot, I'm dizzyingly busy this week!).",
              "Also watch out for the joyful mixed-emotions classic: **`嬉しいやら恥ずかしいやら`** ('partly thrilled, partly embarrassed—I don't even know which feeling is winning!') or **`驚くやら呆れるやら`** ('partly shocked, partly exasperated'). Mastering both crisp **`といった`** and expressive **`やら〜やら`** lets you switch seamlessly from boardroom clarity to hilarious everyday storytelling.",
              "Keep one neat structural detail in mind for the JLPT N2 exam as well: **`といった`** is always followed directly by a **category noun** (`家電`, `スポット`, `一言`) that summarizes the examples you just listed, whereas **`やら〜やら`** acts like a bustling noun phrase of its own that flows right into particles like **`で`** (`仕事やら家事やらで忙しい`) or **`が`** (`本やら服やらが散らかっている`). Once you see that clean structural split, you will never hesitate between them on a test or in real conversation!",
            ],
          },
          {
            type: "examples",
            title: "Organized Categories & Glorious Overwhelm",
            items: [
              {
                jp: "冷蔵庫や洗濯機といった大型家電は、引っ越し業者が丁寧に運んでくれた。",
                markup:
                  "{冷蔵庫|れいぞうこ}や{洗濯機|せんたくき}といった{大型家電|おおがたかでん}は、{引|ひ}っ{越|こ}し{業者|ぎょうしゃ}が{丁寧|ていねい}に{運|はこ}んでくれた。",
                en: "The moving company carefully carried large appliances such as the refrigerator and washing machine.",
                literal:
                  "Refrigerator and washing-machine such-as large-appliances, moving company politely carried-for-me.",
              },
              {
                jp: "吉祥寺には、公園や老舗の喫茶店といった魅力的なスポットが多い。",
                markup:
                  "{吉祥寺|きちじょうじ}には、{公園|こうえん}や{老舗|しにせ}の{喫茶店|きっさてん}といった{魅力的|みりょくてき}なスポットが{多|おお}い。",
                en: "Kichijōji has many charming spots such as parks and long-established coffee shops.",
                literal: "Kichijōji in, parks and veteran coffee-shops such-as attractive spots are-many.",
              },
              {
                jp: "部屋の中は段ボールやら新聞紙やらで、足を踏み入れる場所もない。",
                markup:
                  "{部屋|へや}の{中|なか}は{段|だん}ボールやら{新聞紙|しんぶんし}やらで、{足|あし}を{踏|ふ}み{入|い}れる{場所|ばしょ}もない。",
                en: "Inside the room there are cardboard boxes and newspapers and whatnot everywhere—there's not even space to step!",
                literal: "Room inside cardboard-boxes-and newspapers-and-with, foot step-in place even-not-exists.",
              },
              {
                jp: "部長にみんなの前で褒められて、嬉しいやら恥ずかしいやらで顔が真っ赤になった。",
                markup:
                  "{部長|ぶちょう}にみんなの{前|まえ}で{褒|ほ}められて、{嬉|うれ}しいやら{恥|は}ずかしいやらで{顔|かお}が{真|ま}っ{赤|か}になった。",
                en: "Praised by Buchō in front of everyone, I felt half thrilled and half embarrassed, and my face turned bright red.",
                literal:
                  "Department-chief by everyone's front in being-praised, happy-and embarrassed-and-with face bright-red became.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 及び in Casual Chat—and Never Use Only One やら!",
            wrong: {
              jp: "今日のランチはカレー及びサラダを食べたよ。仕事やらで疲れた！",
              markup:
                "{今日|きょう}のランチはカレー{及|およ}びサラダを{食|た}べたよ。{仕事|しごと}やらで{疲|つか}れた！",
              literal: "For today's lunch I consumed curry AND-LEGALLY salad. Tired from work-and-(missing pair)!",
            },
            right: {
              jp: "今日のランチはカレーとサラダを食べたよ。仕事やら勉強やらで疲れた！",
              markup:
                "{今日|きょう}のランチはカレーとサラダを{食|た}べたよ。{仕事|しごと}やら{勉強|べんきょう}やらで{疲|つか}れた！",
              en: "For lunch today I had curry and salad. I'm wiped out from work and studying and whatnot!",
            },
            explanation:
              "Keep **`及び`** strictly for formal documents, signs, and contracts; use `と` in conversation. And always pair **`〜やら〜やら`** with at least two items!",
          },
        ],
      },
      {
        id: "moving-contract-scene",
        heading: "3. Story Scene: Signing the Lease",
        blocks: [
          {
            type: "scene",
            title: "At the Kichijōji Real Estate Office",
            location: "Kichijōji Real Estate Counter · Last Monday",
            lines: [
              {
                speaker: "Agent",
                jp: "こちらの契約書に、ご氏名及びご捺印をお願いいたします。お支払いは銀行振込あるいはクレジットカードがご利用いただけます。",
                markup:
                  "こちらの{契約書|けいやくしょ}に、ご{氏名|しめい}{及|およ}びご{捺印|なついん}をお{願|ねが}いいたします。お{支払|しはら}いは{銀行振込|ぎんこうふりこみ}あるいはクレジットカードがご{利用|りよう}いただけます。",
                en: "Please provide your full name and seal stamp on this contract. For payment, you may use bank transfer or a credit card.",
              },
              {
                speaker: "Leo",
                jp: "はい！あの、水道やガスといったライフラインの手続きは、入居日の前までに済ませたほうがいいですよね？",
                markup:
                  "はい！あの、{水道|すいどう}やガスといったライフラインの{手続|てつづ}きは、{入居日|にゅうきょび}の{前|まえ}までに{済|す}ませたほうがいいですよね？",
                en: "Yes! Um, for essential utilities such as water and gas, it's better to complete the setup before move-in day, right?",
              },
              {
                speaker: "Agent",
                jp: "はい、その通りです。電気及びインターネット回線も早めにご予約いただくと安心ですよ。",
                markup:
                  "はい、その{通|とお}りです。{電気|でんき}{及|およ}びインターネット{回線|かいせん}も{早|はや}めにご{予約|よやく}いただくと{安心|あんしん}ですよ。",
                en: "Yes, that's right. Booking electricity and your internet line early as well will give you peace of mind.",
              },
            ],
            punchline:
              "Leo nodded calmly through every formal `及び` and `あるいは`—then immediately texted Mika asking how to turn on a Japanese gas water heater.",
          },
        ],
      },
      {
        id: "moving-chaos-scene",
        heading: "4. Story Scene: The Great Unpacking Disaster",
        blocks: [
          {
            type: "scene",
            title: "Box Mountain in Kichijōji",
            location: "Leo's New Apartment · Saturday, 2:00 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "うわあ……レオ、部屋の中すごいことになってるね！本やらフライパンやら、なんで全部同じ箱に入ってるの？",
                markup:
                  "うわあ……レオ、{部屋|へや}の{中|なか}すごいことになってるね！{本|ほん}やらフライパンやら、なんで{全部|ぜんぶ}{同|おな}じ{箱|はこ}に{入|はい}ってるの？",
                en: "Whoa... Leo, your room is wild! Books and frying pans and whatnot—why are they all packed in the same box?",
              },
              {
                speaker: "Leo",
                jp: "いや、引っ越し直前に区役所の手続きやら荷造りやらでバタバタして、最後は目についたものを全部詰め込んじゃったんです……。",
                markup:
                  "いや、{引|ひ}っ{越|こ}し{直前|ちょくぜん}に{区役所|くやくしょ}の{手続|てつづ}きやら{荷造|にづく}りやらでバタバタして、{最後|さいご}は{目|め}についたものを{全部|ぜんぶ}{詰|つ}め{込|こ}んじゃったんです……。",
                en: "Well, right before the move I was scrambling with ward-office paperwork and packing and everything, so at the end I just crammed whatever caught my eye inside...",
              },
              {
                speaker: "Daiki",
                jp: "はは、まあ新しい部屋に住めるんだから、大変やらワクワクするやらだな！よし、まずテーブルや椅子といった大きい家具から片付けようぜ！",
                markup:
                  "はは、まあ{新|あたら}しい{部屋|へや}に{住|す}めるんだから、{大変|たいへん}やらワクワクするやらだな！よし、まずテーブルや{椅子|いす}といった{大|おお}きい{家具|かぐ}から{片付|かたづ}けようぜ！",
                en: "Haha, well you get to live in a brand-new place, so it's half exhausting and half exciting! Come on, let's tackle the big furniture like the table and chairs first!",
              },
            ],
            punchline:
              "Two hours and one delivery pizza later, the floor reappeared—and Leo finally found his coffee dripper tucked safely inside a winter boot.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Connectors from Formal to Frantic",
            body: "• **A 及び B**: Formal written 'and / as well as' (contracts, notices, legal lists).\n• **あるいは**: Formal 'or / alternatively' (`メールあるいは電話`) OR 'perhaps / possibly.'\n• **A や B といった + Noun**: Clean, organized 'such as A and B' grouping under a category noun.\n• **A やら B やら**: Expressive, overwhelmed 'A and B and whatnot' (always in pairs; also mixed feelings like `嬉しいやら恥ずかしいやら`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "及び",
        reading: "および",
        meaning: "and; as well as (formal written)",
        note: "Replaces と in contracts/notices",
      },
      {
        word: "あるいは",
        reading: "あるいは",
        meaning: "or; alternatively; perhaps",
        note: "Formal option or soft speculation",
      },
      {
        word: "捺印",
        reading: "なついん",
        meaning: "affixing a personal seal (hanko)",
        note: "Standard on Japanese contracts",
      },
      {
        word: "銀行振込",
        reading: "ぎんこうふりこみ",
        meaning: "bank transfer",
        note: "Everyday Japan payment method",
      },
      {
        word: "荷造り",
        reading: "にづくり",
        meaning: "packing (for moving/shipping)",
        note: "荷造りをする = to pack up",
      },
      {
        word: "大型家電",
        reading: "おおがたかでん",
        meaning: "large home appliances",
        note: "Fridge, washer, AC, etc.",
      },
      {
        word: "老舗",
        reading: "しにせ",
        meaning: "long-established shop (generations old)",
        note: "Irregular reading! し・に・せ",
      },
      { word: "目が回る", reading: "めがまわる", meaning: "to be dizzyingly busy", note: "目が回るほど忙しい" },
    ],
    miniChecks: [
      {
        id: "n2-153-check-1",
        prompt: "Which sentence uses 及び accurately?",
        choices: [
          "明日、友達及び映画を見に行きます。",
          "申込書に氏名及び連絡先をご記入ください。",
          "コーヒー及び紅茶、どちらがいいですか？",
          "仕事及び勉強やらで忙しい。",
        ],
        answerIndex: 1,
        explanation:
          "**`及び`** is formal written 'and / as well as,' ideal for official forms and notices (`氏名及び連絡先`).",
      },
      {
        id: "n2-153-check-2",
        prompt: "Fill in the blank: サッカーや野球（　）チームスポーツが大好きだ。",
        choices: ["及び", "あるいは", "といった", "やら"],
        answerIndex: 2,
        explanation:
          "**`〜といった + Category Noun`** cleanly groups representative examples under a category (`チームスポーツ`).",
      },
      {
        id: "n2-153-check-3",
        prompt: "What does 「嬉しいやら恥ずかしいやらで、うまく話せなかった」 express?",
        choices: [
          "A formal list of contract conditions",
          "Being swept up in mixed feelings—partly happy, partly embarrassed",
          "Choosing cleanly between being happy or embarrassed",
          "Feeling neither happy nor embarrassed",
        ],
        answerIndex: 1,
        explanation:
          "**`A やら B やら`** with feelings (`嬉しいやら恥ずかしいやら`) vividly conveys conflicting emotions hitting all at once.",
      },
      {
        id: "n2-153-check-4",
        prompt: "In 「連絡がないのは、あるいはメールが届いていないのかもしれない」, what does あるいは mean?",
        choices: ["And as well as", "Perhaps / possibly", "Such as", "And whatnot"],
        answerIndex: 1,
        explanation:
          "Beside formal 'or,' **`あるいは`** also means 'perhaps / possibly' when paired with `かもしれない`.",
      },
    ],
    takeaway:
      "Master the full spectrum of Japanese listing: **`及び`** and **`あるいは`** for crisp formal contracts and notices, **`〜といった`** for organized category examples, and **`〜やら〜やら`** for overwhelmed chaos and mixed emotions.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect formal clauses with 及び & あるいは",
        reason:
          "Paste real Japanese terms of service or notices to see how formal connectors structure long sentences.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice moving & contract vocabulary",
        reason: "Review 捺印, 銀行振込, 荷造り, and 老舗 so real-life Tokyo paperwork feels effortless.",
      },
    ],
  },

  "written-conjunctions-news": {
    slug: "written-conjunctions-news",
    hook: {
      setting:
        "Chūō Line Morning Commute · Tuesday, 8:20 AM · Leo unfolds a real Japanese newspaper—and cracks the secret code behind stem-chained sentences and twelve-kanji headlines",
      text: "For months, Leo could read casual Japanese blogs with ease, yet opening a real Japanese newspaper on the Chūō Line felt like stepping into an alternate universe. Where did all the `〜て` forms go? Why did verbs abruptly freeze at their `ます`-stem (`開き、` / `増え、`)? Why did `〜で` turn into `〜であり` and `〜であって`? And why on earth did half the headlines end with a bare noun (`新駅開業` / `過去最高を記録へ`) instead of a polite verb? Welcome to the sleek, high-density architecture of Japanese journalism and essays—once you learn these three compression tricks, Japanese newspapers unlock overnight!",
    },
    sections: [
      {
        id: "renyoukei-chaining",
        heading: "1. Dropping て for Sleek Flow: 連用形 (ます-stem) Chaining",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In spoken Japanese, you link actions and clauses with **`〜て`**: `朝早く起きて、新聞を読んで、会社へ向かった`. In Japanese newspapers, academic essays, business reports, and novels, repeating `〜て、〜て、〜て` feels chatty and heavy. So written Japanese swaps **`〜て`** for the verb's crisp **`ます`-stem (`連用形` — ren'yōkei)**, followed by a comma!",
              "Watch the transformation: `起きて、` → **`起き、`**; `読んで、` → **`読み、`**; `発表して、` → **`発表し、`**; `増えて、` → **`増え、`**! Even **`い`-adjectives** join the party: `高くて、` → **`高く、`** (`気温が高く、湿度も低い` — temperatures are high, and humidity is low), and **`ない`** becomes **`ず、`** or **`なく、`** (`諦めず、挑戦を続けた` — without giving up, continued challenging). Notice how **zero meaning changes**—the `ます`-stem simply carries the exact same 'and / doing X, then Y' link in a tighter, sharper, more journalistic rhythm!",
              "Once your eyes recognize **`Verb ます-stem + 、`** as a silent `〜て` bridge, long JLPT N2 reading sentences stop looking like unbreakable walls of kanji—you immediately spot every clause boundary like glowing runway lights!",
            ],
          },
          {
            type: "examples",
            title: "Spoken て-form vs. Crisp Written 連用形 Chaining",
            items: [
              {
                jp: "市長は午前十時に記者会見を開き、新しい環境政策を発表した。",
                markup:
                  "{市長|しちょう}は{午前十時|ごぜんじゅうじ}に{記者会見|きしゃかいけん}を{開|ひら}き、{新|あたら}しい{環境政策|かんきょうせいさく}を{発表|はっぴょう}した。",
                en: "The mayor held a press conference at 10:00 AM and announced a new environmental policy.",
                literal: "Mayor 10:00 AM at press-conference open(stem), new environmental-policy announced.",
              },
              {
                jp: "今年は天候に恵まれ、地元産のリンゴは甘みが増し、収穫量も過去最高となった。",
                markup:
                  "{今年|ことし}は{天候|てんこう}に{恵|めぐ}まれ、{地元産|じもとさん}のリンゴは{甘|あま}みが{増|ま}し、{収穫量|しゅうかくりょう}も{過去最高|かこさいこう}となった。",
                en: "Blessed with good weather this year, locally grown apples gained sweetness, and the harvest volume reached an all-time high.",
                literal:
                  "This year weather by blessed(stem), local apples sweetness increase(stem), harvest-volume also record-high became.",
              },
              {
                jp: "この図書館は蔵書数が多く、静かで落ち着いた学習空間を提供している。",
                markup:
                  "この{図書館|としょかん}は{蔵書数|ぞうしょすう}が{多|おお}く、{静|しず}かで{落|お}ち{着|つ}いた{学習空間|がくしゅうくうかん}を{提供|ていきょう}している。",
                en: "This library has a large collection of books and provides a quiet, calm study space.",
                literal: "This library book-collection-count many(く-stem), quiet-and calm study-space provides.",
              },
              {
                jp: "調査チームは現地を訪れ、住民の声を丁寧に聞き取り、報告書をまとめた。",
                markup:
                  "{調査|ちょうさ}チームは{現地|げんち}を{訪|おとず}れ、{住民|じゅうみん}の{声|こえ}を{丁寧|ていねい}に{聞|き}き{取|と}り、{報告書|ほうこくしょ}をまとめた。",
                en: "The survey team visited the site, carefully listened to residents' voices, and compiled a report.",
                literal:
                  "Survey team site visit(stem), residents' voices carefully listen-collect(stem), report compiled.",
              },
            ],
          },
        ],
      },
      {
        id: "deari-deatte",
        heading: "2. The Formal Copula Twins: 〜であり and 〜であって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just as verbs swap `〜て` for the `ます`-stem, the formal copula **`である`** ('is' — written version of `だ`) swaps plain `〜で、` for **`〜であり、`** and **`〜であって、`**! Understanding the subtle difference between these two twins makes essays and JLPT N2 passages crystal clear.",
              "**`Noun / な-adj + であり、`** is the smooth formal 'is X, and also Y'—linking two **parallel, equal traits or roles**: `吉祥寺は商業の街であり、豊かな自然が残る街でもある` (Kichijōji is a commercial town, and also a town where rich nature remains); `この制度は便利であり、誰にとっても分かりやすい` (this system is convenient and easy for everyone to understand).",
              "**`Noun / な-adj + であって、`** carries a slightly **stronger logical contrast or clarification**—especially in the beloved JLPT N2 correction pattern **`A であって、B ではない`** ('it is A—and specifically NOT B!'): `失敗は終わりであってはいけない。新しい学びの始まりであって、恥ではないのだ` (failure is the start of new learning, NOT a disgrace!). Notice how crisp and persuasive **`〜であって、〜ではない`** sounds in editorials and speeches!",
            ],
          },
          {
            type: "examples",
            title: "Parallel Elegance (であり) vs. Sharp Clarification (であって)",
            items: [
              {
                jp: "喫茶店琥珀は地元の憩いの場であり、旅行者にとっては隠れた名所でもある。",
                markup:
                  "{喫茶店|きっさてん}{琥珀|こはく}は{地元|じもと}の{憩|いこ}いの{場|ば}であり、{旅行者|りょこうしゃ}にとっては{隠|かく}れた{名所|めいしょ}でもある。",
                en: "Kissaten Kohaku is a local gathering place, and for travelers it is also a hidden gem.",
                literal: "Kissaten Kohaku local relaxation-place is-and, travelers for hidden famous-spot also-is.",
              },
              {
                jp: "言語は単なる暗記科目ではなく、人と人をつなぐ生きた道具であり、文化そのものだ。",
                markup:
                  "{言語|げんご}は{単|たん}なる{暗記科目|あんきかもく}ではなく、{人|ひと}と{人|ひと}をつなぐ{生|い}きた{道具|どうぐ}であり、{文化|ぶんか}そのものだ。",
                en: "Language is not merely a memorization subject; it is a living tool connecting people, and culture itself.",
                literal:
                  "Language mere memorization-subject is-not-and, person-and-person connecting living tool is-and, culture itself is.",
              },
              {
                jp: "これはあくまで仮の提案であって、最終決定ではありません。",
                markup:
                  "これはあくまで{仮|かり}の{提案|ていあん}であって、{最終決定|さいしゅうけってい}ではありません。",
                en: "This is strictly a tentative proposal, and NOT a final decision.",
                literal: "This strictly provisional proposal being-specifically, final decision is-not.",
              },
            ],
          },
        ],
      },
      {
        id: "taigendome-headlines",
        heading: "3. Cracking Japanese News Headlines: 体言止め (Noun Endings) & Kanji Compression",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now look at the front page of any Japanese newspaper or news app, and you'll spot **`体言止め`** (`たいげんどめ` — literally 'stopping on a noun') everywhere! Instead of writing a full polite sentence like `新しい市民広場が来春にオープンすることが決まりました`, a Japanese headline trims every particle and ending verb into a punchy noun-ending burst: **`新広場、来春オープンへ`** ('New plaza, toward opening next spring') or **`訪日客、過去最多を更新`** ('Foreign visitors: record high broken' — ending on the bare kanji compound `更新` without `した`!).",
              "Learn three instant headline decoding keys and Japanese news becomes a fun puzzle instead of a mystery: (1) **Drop `する` / `した` at the end** (`決定` = `決定した` 'decided'; `発表` = `発表した` 'announced'; `開始` = `開始した` 'began'), (2) **Watch for `〜へ`** at the very end (`導入へ` = 'heading toward adopting / set to introduce'), and (3) **Spot single-kanji abbreviations** (`日` = Japan, `米` = US, `都` = Tokyo Metropolis, `高` = high/rising, `増` = increase, `減` = decrease, `初` = first-ever). Suddenly `都内、今夏初の真夏日` ('Inside Tokyo: this summer's first midsummer day') reads as effortlessly as an English chyron!",
            ],
          },
          {
            type: "examples",
            title: "Translating Real Headline Compression into Full Japanese",
            items: [
              {
                jp: "【見出し】駅前広場、来春リニューアルへ → 駅前の広場が来年の春にリニューアルされる予定だ。",
                markup:
                  "【{見出|みだ}し】{駅前|えきまえ}{広場|ひろば}、{来春|らいしゅん}リニューアルへ → {駅前|えきまえ}の{広場|ひろば}が{来年|らいねん}の{春|はる}にリニューアルされる{予定|よてい}だ。",
                en: "[Headline] Station Plaza Set for Renewal Next Spring → The plaza in front of the station is scheduled to be renovated next spring.",
                literal: "Headline: Station-front plaza, next-spring renewal toward → scheduled to be renewed.",
              },
              {
                jp: "【見出し】地域の秋祭り、来場者数が過去最多を更新 → 地域の秋祭りで来場者数が過去最多を更新した。",
                markup:
                  "【{見出|みだ}し】{地域|ちいき}の{秋祭|あきまつ}り、{来場者数|らいじょうしゃすう}が{過去最多|かこさいた}を{更新|こうしん} → {地域|ちいき}の{秋祭|あきまつ}りで{来場者数|らいじょうしゃすう}が{過去最多|かこさいた}を{更新|こうしん}した。",
                en: "[Headline] Local Autumn Festival Breaks All-Time Attendance Record → Attendance at the local autumn festival set a new record.",
                literal: "Headline: Local autumn festival, visitor count past-most breaks(noun-stop).",
              },
              {
                jp: "【見出し】都内初の夜間図書館、今秋開館 → 東京都内で初めてとなる夜間図書館が今年の秋に開館する。",
                markup:
                  "【{見出|みだ}し】{都内初|とないはつ}の{夜間図書館|やかんとしょかん}、{今秋|こんしゅう}{開館|かいかん} → {東京都内|とうきょうとない}で{初|はじ}めてとなる{夜間図書館|やかんとしょかん}が{今年|ことし}の{秋|あき}に{開館|かいかん}する。",
                en: "[Headline] Tokyo's First Nighttime Library Opens This Autumn → The first nighttime library in Tokyo Metropolis opens this autumn.",
                literal: "Headline: Tokyo-first nighttime library, this-autumn opening(noun-stop).",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Speak in Newspaper 連用形 or Headlines at Dinner!",
            wrong: {
              jp: "昨日、駅に着き、友達と会い、ラーメンを食べた。",
              markup: "{昨日|きのう}、{駅|えき}に{着|つ}き、{友達|ともだち}と{会|あ}い、ラーメンを{食|た}べた。",
              literal: "Yesterday, station arriving(journalistic), friend meeting(journalistic), ramen consumed.",
            },
            right: {
              jp: "昨日、駅に着いて、友達と会って、ラーメンを食べたよ。",
              markup: "{昨日|きのう}、{駅|えき}に{着|つ}いて、{友達|ともだち}と{会|あ}って、ラーメンを{食|た}べたよ。",
              en: "Yesterday I got to the station, met my friend, and ate ramen!",
            },
            explanation:
              "**`連用形` chaining** (`着き、会い、`) and **`〜であり`** belong to written news, essays, formal speeches, and business reports. In everyday conversation, stick to natural **`〜て`**!",
          },
        ],
      },
      {
        id: "chuo-line-news-scene",
        heading: "4. Story Scene: Cracking the Morning Paper",
        blocks: [
          {
            type: "scene",
            title: "Newspaper Code-Breaking on the Chūō Line",
            location: "Chūō Line Express to Shinjuku · Tuesday, 8:25 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、今朝のニュースアプリの見出し見てください！「吉祥寺の新図書館、来春開館へ」……もう意味がスッと頭に入ってきました！",
                markup:
                  "ミカさん、{今朝|けさ}のニュースアプリの{見出|みだ}し{見|み}てください！「{吉祥寺|きちじょうじ}の{新図書館|しんとしょかん}、{来春|らいしゅん}{開館|かいかん}へ」……もう{意味|いみ}がスッと{頭|あたま}に{入|はい}ってきました！",
                en: "Mika, look at this morning's news app headline! 'Kichijōji's New Library, Set to Open Next Spring' ...the meaning just clicked right into my head!",
              },
              {
                speaker: "Mika",
                jp: "おお、すごいじゃんレオ！見出しの「〜へ」とか体言止めって、最初は暗号みたいに見えるのにね。",
                markup:
                  "おお、すごいじゃんレオ！{見出|みだ}しの「〜へ」とか{体言止|たいげんど}めって、{最初|さいしょ}は{暗号|あんごう}みたいに{見|み}えるのにね。",
                en: "Whoa, awesome job, Leo! Headline endings like '〜へ' and noun-stops look like secret code at first!",
              },
              {
                speaker: "Leo",
                jp: "しかも本文の「住民の声を取り入れ、緑豊かな空間を整備し、地域の新たな拠点を目指す」っていう連用形の流れも、全部「〜て」に置き換えたら一発で分かりました！",
                markup:
                  "しかも{本文|ほんぶん}の「{住民|じゅうみん}の{声|こえ}を{取|と}り{入|い}れ、{緑豊|みどりゆた}かな{空間|くうかん}を{整備|せいび}し、{地域|ちいき}の{新|あら}たな{拠点|きょてん}を{目指|めざ}す」っていう{連用形|れんようけい}の{流|なが}れも、{全部|ぜんぶ}「〜て」に{置|お}き{換|か}えたら{一発|いっぱつ}で{分|わ}かりました！",
                en: "Plus the article's stem-chained flow—'incorporating residents' voices, building a lush green space, and aiming to become a new neighborhood hub'—the second I swapped them mentally to て-forms, I understood it in one shot!",
              },
            ],
            punchline:
              "Leo felt so proud reading the morning paper on the train that he almost rode one stop past Shinjuku—saved only by Mika tugging his sleeve at the closing chime.",
          },
          {
            type: "scene",
            title: "Polishing the Quarterly Report",
            location: "Tokyo Office · Wednesday afternoon",
            lines: [
              {
                speaker: "Sato-san",
                jp: "レオ君、この報告書、すごく読みやすくなったね！特に「これは暫定案であって、最終案ではない」って書いた一文、すごく締まって見えるよ。",
                markup:
                  "レオ{君|くん}、この{報告書|ほうこくしょ}、すごく{読|よ}みやすくなったね！{特|とく}に「これは{暫定案|ざんていあん}であって、{最終案|さいしゅうあん}ではない」って{書|か}いた{一文|いちぶん}、すごく{締|し}まって{見|み}えるよ。",
                en: "Leo, this report got way easier to read! Especially that line 'This is a provisional draft, not the final version'—it looks super sharp!",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！前は全部「〜て」や「〜で」でつないでいたのを、連用形と「であり・であって」に書き換えてみたんです。",
                markup:
                  "ありがとうございます！{前|まえ}は{全部|ぜんぶ}「〜て」や「〜で」でつないでいたのを、{連用形|れんようけい}と「であり・であって」に{書|か}き{換|か}えてみたんです。",
                en: "Thank you! Before I was connecting everything with て and で, so I tried rewriting them with stem chaining and であり / であって.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "見事だな！よし、この調子で来月の役員向けサマリーも頼むぞ。",
                markup:
                  "{見事|みごと}だな！よし、この{調子|ちょうし}で{来月|らいげつ}の{役員向|やくいんむ}けサマリーも{頼|たの}むぞ。",
                en: "Splendid work! All right, keep this momentum going—I'm counting on you for next month's executive summary too!",
              },
            ],
            punchline:
              "Leveling up your written Japanese has one glorious side effect: suddenly people ask you to write the executive summaries.",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Three Keys to Reading Any Japanese Newspaper",
            body: "1. **Verb ます-stem + 、** (`開き、`, `増し、`) = silent written `〜て`.\n2. **〜であり、** = parallel formal 'is X, and...'; **〜であって、〜ではない** = sharp clarification 'is X, NOT Y.'\n3. **体言止め** (`開館`, `更新`) & **`〜へ`** = compressed headline shorthand for `〜した` and `〜する予定だ`.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "連用形",
        reading: "れんようけい",
        meaning: "continuative / ます-stem verb form",
        note: "Engine of written Japanese chaining",
      },
      {
        word: "体言止め",
        reading: "たいげんどめ",
        meaning: "ending a sentence/headline on a noun",
        note: "Signature of Japanese headlines & poetry",
      },
      { word: "見出し", reading: "みだし", meaning: "headline; heading", note: "新聞の見出し = newspaper headline" },
      {
        word: "記者会見",
        reading: "きしゃかいけん",
        meaning: "press conference",
        note: "記者会見を開く = hold a press conference",
      },
      {
        word: "過去最多",
        reading: "かこさいた",
        meaning: "highest number ever recorded",
        note: "Compare 過去最高 (highest level/score)",
      },
      {
        word: "更新",
        reading: "こうしん",
        meaning: "breaking a record; renewal; update",
        note: "記録を更新する = break a record",
      },
      {
        word: "暫定案",
        reading: "ざんていあん",
        meaning: "provisional draft / interim plan",
        note: "Business & policy staple",
      },
      {
        word: "憩いの場",
        reading: "いこいのば",
        meaning: "place of rest / cozy gathering spot",
        note: "Beloved journalistic phrase",
      },
    ],
    miniChecks: [
      {
        id: "n2-154-check-1",
        prompt: "What does the stem verb 開き、 do in 「市長は記者会見を開き、新政策を発表した」?",
        choices: [
          "It acts as a formal written equivalent of 開いて、 ('held... and').",
          "It turns the verb into a negative command.",
          "It means 'if the mayor opens a press conference.'",
          "It marks a casual conversational aside.",
        ],
        answerIndex: 0,
        explanation:
          "Written **`連用形` (`ます`-stem) chaining** (`開き、`) replaces `開いて、` to link clauses smoothly in news and reports.",
      },
      {
        id: "n2-154-check-2",
        prompt: "Which sentence uses 〜であって cleanly for a sharp clarification?",
        choices: [
          "これは単なる噂であって、事実ではない。",
          "これは単なる噂であって、とてもおいしい。",
          "昨日駅へ行ってであって、本を買った。",
          "明日雨が降るであって、傘を持つ。",
        ],
        answerIndex: 0,
        explanation:
          "**`A であって、B ではない`** (`噂であって、事実ではない` — 'it is merely a rumor, not a fact') is a hallmark formal clarification structure.",
      },
      {
        id: "n2-154-check-3",
        prompt: "How would you decode the Japanese headline 「新路線、来春開業へ」?",
        choices: [
          "The new line was canceled last spring.",
          "The new line is set to open next spring.",
          "The new line is moving toward next spring's station.",
          "The new line broke last spring's record.",
        ],
        answerIndex: 1,
        explanation:
          "Headline **`〜へ`** at the end (`開業へ`) is journalistic shorthand for 'moving toward / scheduled to open.'",
      },
      {
        id: "n2-154-check-4",
        prompt: "What is 体言止め (たいげんどめ)?",
        choices: [
          "Stopping a sentence or headline on a bare noun for punch and brevity.",
          "Using polite です／ます at the end of every sentence.",
          "Replacing kanji with katakana in advertisements.",
          "Adding ばかりに to express regret.",
        ],
        answerIndex: 0,
        explanation:
          "**`体言止め`** ends a headline or poetic line on a noun (`過去最多を更新`, `今秋開館`) to create crisp impact.",
      },
    ],
    takeaway:
      "Decode Japanese journalism and write sharp formal reports with three keys: **`連用形` (`ます`-stem) chaining** in place of `〜て`, **`〜であり / 〜であって`** for formal copula flow and clarification, and **`体言止め` / `〜へ`** for compressed headlines.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Analyze real NHK / news sentences",
        reason: "Paste a short Japanese news paragraph to spot every 連用形 stem bridge and formal copula in action.",
      },
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Review verb ます-stems",
        reason:
          "Instant recognition of verb stems makes reading journalistic Japanese feel as smooth as reading English.",
      },
    ],
  },

  "onomatopoeia-mimetic-precision": {
    slug: "onomatopoeia-mimetic-precision",
    hook: {
      setting:
        "Inokashira Park · Misty Sunday morning walk · Silky drizzle (`しとしと`), a crystal-clear mind after coffee (`すっきり`), one accidentally forgotten umbrella (`うっかり`), and bumping straight into Kenji-san (`ばったり`)",
      text: "In English, 'onomatopoeia' mostly means comic-book sounds like *bang*, *splash*, or *meow*. In Japanese, sound-symbolism goes ten layers deeper—into **`擬態語`** (`ぎたいご`, mimetic words) that paint **silent feelings, textures, mental states, and motion**! There is no physical sound when you sleep deeply (`ぐっすり`), feel vaguely unsettled (`もやもや`), slip up carelessly (`うっかり`), or bump into a friend unexpectedly (`ばったり`)—yet Japanese gives every single one a vivid rhythmic word. Even better, Japanese sound-symbolism follows a hidden phonetic code! Crack that code today and hundreds of N2 mimetic words suddenly make intuitive sense.",
    },
    sections: [
      {
        id: "sound-symbolism-code",
        heading: "1. The Secret Phonetic Code: Voicing & Rhythm (さらさら vs. ざらざら)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Japanese mimetic words aren't random syllables to memorize by brute force—they are built on **sound symbolism**! Master two core rules and you can practically *feel* the meaning of an unfamiliar word the first time you hear it.",
              "**Rule 1 — Unvoiced (light/smooth/small) vs. Voiced dakuten `゛` (heavy/rough/big/wet):** Compare **`さらさら`** (silky smooth hair, dry flowing sand, light breeze) against **`ざらざら`** (rough, gritty, sandpaper-like!). Compare **`ころころ`** (a small marble rolling lightly) against **`ごろごろ`** (a heavy boulder rolling, rumbling thunder, or lounging heavily on the sofa all Sunday!). Compare **`きらきら`** (delicate twinkling stars) against **`ぎらぎら`** (blinding, scorching glare of midsummer sun!). Adding those two little dakuten dots (`゛`) instantly turns up the weight, roughness, or intensity!",
              "**Rule 2 — Ending rhythm tells you how the action behaves:** **Doubled `ABAB`** (`もやもや`, `わくわく`, `いらいら`) paints a **continuous, repeating state or mood**. **`AっBり`** (`すっきり`, `ぐっすり`, `うっかり`, `ばったり`, `はっきり`, `ぴったり`) delivers a **clean, decisive, completed feel**! And **`〜ん` / `〜っと`** (`じっと`, `ほっと`, `シーンと`) captures a **single held moment or sudden quiet**. Once you hear those patterns, mimetic words stop feeling like trivia and start feeling like music!",
              "Even vowels carry subtle texture clues across Japanese sound symbolism! Words packed with **`i`** sounds (`ぴかぴか`, `きらきら`, `きりきり`) tend to feel **bright, sharp, small, or tight**, while words built around **`o`** or **`u`** (`ごろごろ`, `もやもや`, `ふわふわ`, `ぐっすり`) feel **round, heavy, soft, or deep**. You do not need to memorize a linguistics textbook—simply read each mimetic word aloud once and notice how your mouth physically mimics the texture or emotion it describes!",
            ],
          },
          {
            type: "examples",
            title: "Feeling the Shift Between Light, Heavy & Decisive",
            items: [
              {
                jp: "新しいシャンプーに変えたら、髪がさらさらになったのに、冬は手がざらざらする。",
                markup:
                  "{新|あたら}しいシャンプーに{変|か}えたら、{髪|かみ}がさらさらになったのに、{冬|ふゆ}は{手|て}がざらざらする。",
                en: "When I switched to a new shampoo my hair became silky smooth, yet in winter my hands feel rough and dry.",
                literal:
                  "New shampoo to changed-when, hair silky-smooth became even-though, winter hands gritty-rough feel.",
              },
              {
                jp: "休日は家でごろごろするつもりだったが、いい天気なので散歩に出かけた。",
                markup:
                  "{休日|きゅうじつ}は{家|いえ}でごろごろするつもりだったが、いい{天気|てんき}なので{散歩|さんぽ}に{出|で}かけた。",
                en: "I had planned to laze around at home on my day off, but since the weather was so nice I went out for a walk.",
                literal: "Day-off home at laze-heavily planned-was but, good weather because walk to headed-out.",
              },
              {
                jp: "真夏の太陽がぎらぎらと照りつけ、アスファルトが熱くなっている。",
                markup:
                  "{真夏|まなつ}の{太陽|たいよう}がぎらぎらと{照|て}りつけ、アスファルトが{熱|あつ}くなっている。",
                en: "The midsummer sun is glaring fiercely down, and the asphalt is getting scorching hot.",
                literal: "Midsummer sun glaringly beats-down, asphalt hot is becoming.",
              },
              {
                jp: "昨日は十時間もぐっすり眠れたおかげで、今朝は頭がすっきりしている。",
                markup:
                  "{昨日|きのう}は{十時間|じゅうじかん}もぐっすり{眠|ねむ}れたおかげで、{今朝|けさ}は{頭|あたま}がすっきりしている。",
                en: "Thanks to sleeping soundly for ten whole hours yesterday, my head feels totally refreshed this morning.",
                literal:
                  "Yesterday ten-hours-even soundly could-sleep thanks-to, this-morning head refreshed-clear is.",
              },
            ],
          },
        ],
      },
      {
        id: "everyday-gitaigo-and-slots",
        heading: "2. High-Frequency N2 Mimetics & Their Three Grammar Slots",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here are eight high-value JLPT N2 mimetic words that native speakers use every single day: **`すっきり`** (refreshed, clear, tidy), **`もやもや`** (mentally foggy, vaguely uneasy or unresolved), **`うっかり`** (carelessly, by accidental slip), **`ばったり`** (unexpectedly bumping into someone face-to-face), **`ぐっすり`** (deep, sound sleep), **`ぎりぎり`** (just barely in time / on the razor's edge), **`ほっと`** (breathing a sigh of relief), and **`じっくり`** (taking your time thoroughly, unhurriedly).",
              "Now lock in the **three grammar slots** that let you plug mimetic words into any sentence naturally without hesitation:",
              "**Slot 1 — Adverb (`[Word] + (と) + Verb`):** `ばったり会った` (ran into unexpectedly), `うっかり忘れた` (carelessly forgot), `じっくり考えた` (thought through thoroughly). Note: most `AっBり` words work smoothly with OR without `と` (`ぐっすり眠る` / `ぐっすりと眠る`), while single-beat `〜っと` words ALWAYS keep `と` (`ほっとする`, `じっと見る`)! **Slot 2 — `する` Verb (`[Word] + する`):** turns states and sensations directly into predicates (`頭がすっきりした`, `気持ちがもやもやする`, `手がざらざらする`). **Slot 3 — Noun Modifier (`[Word] + の / な / した + Noun`):** `ぴったりのサイズ` (exact fit size), `ふわふわのパンケーキ` (fluffy pancakes), `はっきりした答え` (a clear-cut answer)!",
              "Here is one more practical tip that makes your spoken Japanese sound remarkably natural overnight: native speakers rely on mimetic words instead of piling up long English-style adjectives. Rather than saying 'a quiet, steady, light rain fell for a long time,' a single **`しとしと降る雨`** paints the entire scene in four crisp beats. Rather than saying 'I finally felt a wave of mental relief after finishing my deadline,' **`ほっとした`** captures the exact exhale in one heartbeat. Start adopting just one new mimetic word per week in your daily diary or café chats and you will feel your expressive range double—and you will suddenly catch dozens of colorful, vivid nuances in Japanese novels, podcasts, anime, essays, and everyday neighborhood conversations that standard grammar textbooks rarely ever pause to explain in detail!",
            ],
          },
          {
            type: "examples",
            title: "Everyday N2 Mimetics in All Three Grammar Slots",
            items: [
              {
                jp: "さっき商店街を歩いていたら、大学時代の友達にばったり会ったよ！",
                markup:
                  "さっき{商店街|しょうてんがい}を{歩|ある}いていたら、{大学時代|だいがくじだい}の{友達|ともだち}にばったり{会|あ}ったよ！",
                en: "While walking through the shopping street just now, I bumped right into a friend from university!",
                literal:
                  "Moment-ago shopping-street walking-was-when, university-era friend with smack-unexpectedly met!",
              },
              {
                jp: "ずっと心の中がもやもやしていたが、ミカさんに相談して気持ちがすっきりした。",
                markup:
                  "ずっと{心|こころ}の{中|なか}がもやもやしていたが、ミカさんに{相談|そうだん}して{気持|きも}ちがすっきりした。",
                en: "My mind had been feeling foggy and unsettled for ages, but talking it over with Mika cleared my head completely.",
                literal:
                  "Continuously heart-inside hazy-unsettled was but, Mika to consulting feeling refreshed-cleared.",
              },
              {
                jp: "うっかり傘を電車の中に置き忘れてしまい、駅から走って帰った。",
                markup:
                  "うっかり{傘|かさ}を{電車|でんしゃ}の{中|なか}に{置|お}き{忘|わす}れてしまい、{駅|えき}から{走|はし}って{帰|かえ}った。",
                en: "I carelessly left my umbrella behind on the train and ran all the way home from the station.",
                literal: "Carelessly umbrella train inside left-behind-completely, station from running returned.",
              },
              {
                jp: "大事な進路のことだから、焦らずじっくり考えてから決めたほうがいいよ。",
                markup:
                  "{大事|だいじ}な{進路|しんろ}のことだから、{焦|あせ}らずじっくり{考|かんが}えてから{決|き}めたほうがいいよ。",
                en: "Because it's an important career path decision, it's better to think it through thoroughly without rushing.",
                literal:
                  "Important future-path matter because, without-rushing thoroughly thinking-after decide better.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Match Each Mimetic to Its True Verb Partner!",
            wrong: {
              jp: "昨日はとても疲れていたので、すっきり十時間も眠った。",
              markup: "{昨日|きのう}はとても{疲|つか}れていたので、すっきり{十時間|じゅうじかん}も{眠|ねむ}った。",
              literal: "Because I was very tired yesterday, I slept tidily/refreshedly for ten hours.",
            },
            right: {
              jp: "昨日はとても疲れていたので、ぐっすり十時間も眠った。",
              markup: "{昨日|きのう}はとても{疲|つか}れていたので、ぐっすり{十時間|じゅうじかん}も{眠|ねむ}った。",
              en: "Because I was very tired yesterday, I slept soundly for ten whole hours.",
            },
            explanation:
              "Deep, sound sleep ALWAYS pairs with **`ぐっすり`** (`ぐっすり眠る`). **`すっきり`** describes the **refreshed, clear feeling AFTER** waking up, tidying a room, or resolving a worry!",
          },
        ],
      },
      {
        id: "park-walk-scene",
        heading: "3. Story Scene: A Rainy Morning in Inokashira Park",
        blocks: [
          {
            type: "scene",
            title: "Unexpected Encounter by the Pond",
            location: "Inokashira Park · Sunday, 9:15 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、健司さん！こんな朝早くに公園でばったり会うなんて珍しいですね！",
                markup:
                  "あ、{健司|けんじ}さん！こんな{朝早|あさはや}くに{公園|こうえん}でばったり{会|あ}うなんて{珍|めずら}しいですね！",
                en: "Oh, Kenji-san! Bumping right into you in the park this early in the morning is rare!",
              },
              {
                speaker: "Kenji-san",
                jp: "おお、レオか！しとしと降る雨の朝の公園は静かでいいぞ。最近ちょっと新作ブレンドのことで頭がもやもやしててな、歩きながらじっくり考えようと思って。",
                markup:
                  "おお、レオか！しとしと{降|ふ}る{雨|あめ}の{朝|あさ}の{公園|こうえん}は{静|しず}かでいいぞ。{最近|さいきん}ちょっと{新作|しんさく}ブレンドのことで{頭|あたま}がもやもやしててな、{歩|ある}きながらじっくり{考|かんが}えようと{思|おも}って。",
                en: "Hey, Leo! The park on a softly drizzling morning is nice and quiet. My head's been a bit foggy over the new blend lately, so I figured I'd think it through carefully while walking.",
              },
              {
                speaker: "Leo",
                jp: "わかります！僕も昨日うっかり大事なメールの返信を忘れてて、今朝やっと送ってほっとしたところなんです。朝の空気を吸ったら気分がすっきりしましたよ！",
                markup:
                  "わかります！{僕|ぼく}も{昨日|きのう}うっかり{大事|だいじ}なメールの{返信|へんしん}を{忘|わす}れてて、{今朝|けさ}やっと{送|おく}ってほっとしたところなんです。{朝|あさ}の{空気|くうき}を{吸|す}ったら{気分|きぶん}がすっきりしましたよ！",
                en: "I get that! I accidentally forgot to reply to an important email yesterday too, and just breathed a sigh of relief after sending it this morning. Breathing the morning air cleared my head completely!",
              },
            ],
            punchline:
              "Halfway across the bridge, Kenji-san suddenly snapped his fingers (`はっとした`)—he had just cracked the exact roasting ratio for his winter blend.",
          },
        ],
      },
      {
        id: "pancake-scene",
        heading: "4. Story Scene: Fluffy Pancakes & Exact Fits",
        blocks: [
          {
            type: "scene",
            title: "Sunday Brunch at Kissaten Kohaku",
            location: "Kissaten Kohaku · Sunday, 11:00 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、健司さんのホットケーキ、外はカリッとして中はふわふわだね！この深煎りコーヒーにぴったりの味だよ！",
                markup:
                  "わあ、{健司|けんじ}さんのホットケーキ、{外|そと}はカリッとして{中|なか}はふわふわだね！この{深煎|ふかい}りコーヒーにぴったりの{味|あじ}だよ！",
                en: "Whoa, Kenji-san's pancakes are crisp on the outside and fluffy on the inside! They're the exact match for this dark-roast coffee!",
              },
              {
                speaker: "Leo",
                jp: "ほんとだ！昨日まで試験勉強でちょっとイライラしてたのに、一口食べたら一気にほっとしました。",
                markup:
                  "ほんとだ！{昨日|きのう}まで{試験勉強|しけんべんきょう}でちょっとイライラしてたのに、{一口|ひとくち}{食|た}べたら{一気|いっき}にほっとしました。",
                en: "Seriously! I was a little frazzled from exam studying until yesterday, and after one bite I instantly relaxed.",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、よかったな。今日はもう勉強のことは忘れて、家でぐっすり昼寝でもしろよ。",
                markup:
                  "はは、よかったな。{今日|きょう}はもう{勉強|べんきょう}のことは{忘|わす}れて、{家|いえ}でぐっすり{昼寝|ひるね}でもしろよ。",
                en: "Haha, glad to hear it. Forget about studying for today and go take a deep, sound nap at home.",
              },
            ],
            punchline:
              "Notice how in one three-line brunch chat, five mimetic words (`カリッと`, `ふわふわ`, `ぴったり`, `イライラ`, `ぐっすり`) did the work of twenty ordinary English adjectives!",
          },
          {
            type: "callout",
            kind: "culture",
            title: "Explore Even More in NihongoToolkit's Onomatopoeia Dictionary!",
            body: "Japanese has over 4,500 mimetic and sound-effect expressions—and you can browse, filter by category (textures, emotions, weather, motion), and hear real examples right inside NihongoToolkit's dedicated **Onomatope Jiten** (`onomatope-jiten.html`)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "擬態語",
        reading: "ぎたいご",
        meaning: "mimetic word (states, textures, moods)",
        note: "Compare 擬音語 (ぎおんご = sound effects)",
      },
      {
        word: "すっきり",
        reading: "すっきり",
        meaning: "refreshed; clear-headed; neat/tidy",
        note: "すっきりする = feel refreshed",
      },
      {
        word: "もやもや",
        reading: "もやもや",
        meaning: "hazy; mentally foggy; vaguely uneasy",
        note: "気持ち／頭がもやもやする",
      },
      {
        word: "うっかり",
        reading: "うっかり",
        meaning: "carelessly; accidentally; without thinking",
        note: "うっかり忘れる = accidentally forget",
      },
      {
        word: "ばったり",
        reading: "ばったり",
        meaning: "bumping into someone unexpectedly",
        note: "ばったり会う / 出くわす",
      },
      {
        word: "ぐっすり",
        reading: "ぐっすり",
        meaning: "soundly; deeply (sleeping)",
        note: "Specifically for sleep (ぐっすり眠る)",
      },
      {
        word: "じっくり",
        reading: "じっくり",
        meaning: "thoroughly; unhurriedly; taking one's time",
        note: "じっくり考える / 煮込む",
      },
      {
        word: "ほっとする",
        reading: "ほっとする",
        meaning: "to breathe a sigh of relief",
        note: "Always keeps と before する",
      },
    ],
    miniChecks: [
      {
        id: "n2-155-check-1",
        prompt:
          "How does voicing (adding dakuten ゛) typically change a Japanese mimetic word like さらさら → ざらざら?",
        choices: [
          "It makes the meaning lighter, smaller, and smoother.",
          "It makes the meaning heavier, rougher, larger, or more intense.",
          "It turns the word into past tense.",
          "It makes the word polite keigo.",
        ],
        answerIndex: 1,
        explanation:
          "Voiced consonants (`ざ・ご・ぎ`) systematically add weight, roughness, or intensity (`さらさら` silky smooth → `ざらざら` rough/gritty).",
      },
      {
        id: "n2-155-check-2",
        prompt: "Fill in the blank: 駅前の本屋で、十年ぶりに高校の同級生に（　）会った。",
        choices: ["ぐっすり", "ばったり", "もやもや", "じっくり"],
        answerIndex: 1,
        explanation:
          "**`ばったり`** (`ばったり会う`) specifically captures bumping into someone unexpectedly face-to-face.",
      },
      {
        id: "n2-155-check-3",
        prompt: "Which mimetic word describes feeling vaguely unsettled or mentally foggy about an unresolved issue?",
        choices: ["すっきり", "もやもや", "うっかり", "ぴったり"],
        answerIndex: 1,
        explanation:
          "**`もやもや`** paints a misty, hazy, unresolved feeling in your mind or chest (`心がもやもやする`).",
      },
      {
        id: "n2-155-check-4",
        prompt: "Which phrase uses the correct grammar slot for a noun modifier?",
        choices: ["ぴったりのサイズ", "うっかりのサイズ", "ほっとのサイズ", "ばったりのサイズ"],
        answerIndex: 0,
        explanation:
          "**`ぴったりの + Noun`** (`ぴったりのサイズ` — the exact-fit size) is a natural mimetic noun modifier.",
      },
    ],
    takeaway:
      "Unlock Japanese mimetics (`擬態語`) through sound symbolism—light unvoiced vs. heavy voiced (`さらさら` / `ざらざら`), continuous `ABAB` (`もやもや`) vs. decisive `AっBり` (`すっきり・ぐっすり・うっかり・ばったり`)—and plug them smoothly into adverbs, `する` verbs, and noun modifiers.",
    practiceTools: [
      {
        file: "onomatope-jiten.html",
        name: "Onomatope Jiten",
        action: "Browse mimetic words by mood & texture",
        reason: "Explore hundreds of 擬態語 and 擬音語 with examples, contrasts, and sound-symbolism notes.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Quiz N2 mimetic adverbs",
        reason: "Drill high-frequency mimetic pairs so their nuances pop into mind instantly in conversation.",
      },
    ],
  },

  "pragmatics-indirectness-irony": {
    slug: "pragmatics-indirectness-irony",
    hook: {
      setting:
        "Leo's Apartment Hallway & Kissaten Kohaku · Wednesday evening · A smiling downstairs neighbor compliments Leo's 'very energetic' 11:00 PM acoustic guitar practice—and Mika rushes in to translate Tokyo subtext",
      text: "Congratulations—you've reached the **JLPT N2 Finale (Lesson 156)**! You can now read formal notices, news headlines, business emails, and vivid stories. Yet there is one final boss of real-world Japanese that trips up even advanced learners: **pragmatics and polite subtext**. When Leo's downstairs neighbor beamed in the hallway and remarked, 'Your guitar last night was *so energetic* (`ずいぶん元気な音でしたね`),' Leo beamed back and said 'Thank you, I'll practice even harder tonight!' Five minutes later at Kissaten Kohaku, Mika nearly choked on her matcha latte. Today we decode **`建前`** (social harmony) versus **`本音`** (true intent), master the art of soft hedging (`〜というか`, `〜といえば`, `〜わけじゃないけど`), and learn how to read polite Tokyo warnings, indirect refusals, and strategic silence like a local!",
    },
    sections: [
      {
        id: "tatemae-honne",
        heading: "1. Reading 建前 vs. 本音: Polite Warnings & Indirect Refusals",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Many textbooks oversimplify **`建前`** (`たてまえ` — public social framing that preserves harmony) and **`本音`** (`ほんね` — one's unfiltered private feeling) as 'fake politeness vs. honesty.' In reality, Japanese speakers view **`建前`** as **social shock-absorption**—a considerate cushion that lets both people solve a delicate problem **without humiliating anyone or causing a public clash**!",
              "Listen closely to classic polite Tokyo subtext in action. If a neighbor says **`夜遅くまでお元気ですね`** ('My, you're full of energy late at night!') or **`ギター、よく聞こえますね`** ('Your guitar carries so clearly!'), they are NOT requesting an encore—they are giving you a **gentle, face-saving noise warning** so you can lower the volume voluntarily without an awkward confrontation! Likewise, in business or social invitations, phrases like **`ちょっと検討してみます`** ('I'll look into it a bit'), **`少し難しいかもしれません`** ('That might be a little difficult'), **`また機会があれば`** ('Perhaps if there's another opportunity'), or a trailing **`それはちょっと……`** ('That's a little...') almost always signal a **polite refusal**.",
              "Once you recognize that a trailing **`……`** or a gentle **`ちょっと`** is an act of kindness—sparing you a blunt 'No!'—you stop misreading polite warnings as compliments and start responding with effortless grace (`あ、申し訳ありません！音が響いていましたね。気をつけます！`).",
            ],
          },
          {
            type: "examples",
            title: "Decoding Everyday Japanese Subtext",
            items: [
              {
                jp: "昨日の夜、ずいぶん楽しそうにギターを弾いていらっしゃいましたね。（→ 少し音が大きかったです）",
                markup:
                  "{昨日|きのう}の{夜|よる}、ずいぶん{楽|たの}しそうにギターを{弾|ひ}いていらっしゃいましたね。（→ {少|すこ}し{音|おと}が{大|おお}きかったです）",
                en: "You sounded like you were having quite a lively time playing guitar last night! (Subtext: It was a bit loud.)",
                literal: "Yesterday night, quite happily guitar were-playing right. (→ A little sound was loud.)",
              },
              {
                jp: "せっかくのお誘いですが、今週はちょっと予定が立て込んでおりまして……。",
                markup:
                  "せっかくのお{誘|さそ}いですが、{今週|こんしゅう}はちょっと{予定|よてい}が{立|た}て{込|こ}んでおりまして……。",
                en: "Thank you for the kind invitation, though my schedule is a bit packed this week... (Polite decline)",
                literal: "Kind honored-invitation is but, this-week a-little schedule is-crowded-and...",
              },
              {
                jp: "ご提案ありがとうございます。社内で一度検討させていただきます。",
                markup:
                  "ご{提案|ていあん}ありがとうございます。{社内|しゃない}で{一度|いちど}{検討|けんとう}させていただきます。",
                en: "Thank you for your proposal. We will review it internally once. (Often a soft 'probably not right now')",
                literal: "Honored proposal thank-you. In-house once review humbly-receive-permission.",
              },
              {
                jp: "あ、音が響いてしまっていましたか？大変申し訳ありません、これからは気をつけます！",
                markup:
                  "あ、{音|おと}が{響|ひび}いてしまっていましたか？{大変|たいへん}{申|もう}し{訳|わけ}ありません、これからは{気|き}をつけます！",
                en: "Oh, was the sound carrying through? I'm terribly sorry—I'll be careful from now on!",
                literal: "Oh, sound was-reverberating-regrettably? Very inexcusable, from-now-on will-be-careful!",
              },
            ],
          },
        ],
      },
      {
        id: "hedging-disagreement",
        heading: "2. Softening Opinions & Disagreement: 〜というか, 〜といえば, and 〜わけじゃないけど",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Even when you DO want to share your honest **`本音`** or gently disagree in a meeting or café chat, throwing a blunt `それは違います` ('That's wrong') feels like slamming a door. Fluent Japanese speakers use three ultra-natural **hedging cushions** that keep the air warm while still making their exact point crystal clear!",
              "**Cushion 1 — `〜というか` ('or rather... / how should I put it... / not quite X, more like Y'):** Perfect for gently reframing a word or softening a critique (`高いというか、ちょっと予算に合わない感じです` — 'not so much expensive, or rather, it just doesn't quite fit our budget'; `怒っているというか、少し驚いただけだよ` — 'not angry per se, more like just a bit surprised').",
              "**Cushion 2 — `〜といえば〜だけど` ('well, if you put it that way, yes, BUT...'):** A masterclass in diplomatic agreement-before-pivot! You validate the other person's point FIRST (`便利といえば便利だけど、少し値段が高いね` — 'convenient if you look at it that way, sure, though it's a bit pricey'; `面白いといえば面白いけど、少し長すぎるかも` — 'interesting in a sense, though maybe a touch too long').",
              "**Cushion 3 — `〜わけじゃないけど / わけではないが` ('it's not that I..., it's just that...'):** Pre-emptively removes any misunderstanding before stating a reservation (`反対するわけじゃないけど、もう少し時間が必要だと思う` — 'it's not that I oppose it, I just think we need a bit more time'; `嫌いなわけじゃないけど、今日はちょっと甘い気分じゃないんだ` — 'it's not that I dislike it, I'm just not in the mood for sweets today'). Combine these three with a brief, thoughtful pause (`うーん、そうですね……`) and you can express any honest viewpoint in Japanese without ever bruising a relationship!",
            ],
          },
          {
            type: "examples",
            title: "Disagreeing Warmly & Diplomatically",
            items: [
              {
                jp: "このデザイン、悪いというわけじゃないけど、もう少し文字が大きいほうが見やすいかも。",
                markup:
                  "このデザイン、{悪|わる}いというわけじゃないけど、もう{少|すこ}し{文字|もじ}が{大|おお}きいほうが{見|み}やすいかも。",
                en: "It's not that this design is bad, it's just that slightly larger text might be easier to read.",
                literal: "This design, bad is reason-not-is but, a-little-more letters big side easy-to-see maybe.",
              },
              {
                jp: "反対というか、まずは小規模でテストしてから広げたほうが安心じゃないかな。",
                markup:
                  "{反対|はんたい}というか、まずは{小規模|しょうきぼ}でテストしてから{広|ひろ}げたほうが{安心|あんしん}じゃないかな。",
                en: "Rather than opposing it, wouldn't it feel safer to test on a small scale first and then expand?",
                literal: "Opposition or-rather, first small-scale at testing-after expanding side reassuring isn't-it?",
              },
              {
                jp: "駅前の新しいカフェ、おしゃれといえばおしゃれだけど、落ち着くのはやっぱり琥珀だね。",
                markup:
                  "{駅前|えきまえ}の{新|あたら}しいカフェ、おしゃれといえばおしゃれだけど、{落|お}ち{着|つ}くのはやっぱり{琥珀|こはく}だね。",
                en: "The new café by the station is stylish if you look at it that way, sure, but Kohaku is still the place where I truly unwind.",
                literal: "Station-front new café, stylish if-say stylish is but, relaxing place after-all Kohaku is.",
              },
              {
                jp: "急かすわけじゃないんですが、明日の午前中までに一度ご確認いただけると助かります。",
                markup:
                  "{急|せ}かすわけじゃないんですが、{明日|あした}の{午前中|ごぜんちゅう}までに{一度|いちど}ご{確認|かくにん}いただけると{助|たす}かります。",
                en: "I don't mean to rush you, but it would really help if you could take a quick look by tomorrow morning.",
                literal: "Rush reason-not-is but, tomorrow morning by once honored-check receive-if helps.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Miss a Face-Saving Warning!",
            wrong: {
              jp: "（隣人：夜遅くまでお元気ですね）→ ありがとうございます！今夜も十二時まで弾きますね！",
              markup:
                "（{隣人|りんじん}：{夜遅|よるおそ}くまでお{元気|げんき}ですね）→ ありがとうございます！{今夜|こんや}も{十二時|じゅうにじ}まで{弾|ひ}きますね！",
              literal:
                "(Neighbor: You're so energetic late at night!) → Thank you! I'll play until midnight tonight too!",
            },
            right: {
              jp: "（隣人：夜遅くまでお元気ですね）→ あっ、音が響いてしまいましたか？すみません、夜九時以降は控えますね！",
              markup:
                "（{隣人|りんじん}：{夜遅|よるおそ}くまでお{元気|げんき}ですね）→ あっ、{音|おと}が{響|ひび}いてしまいましたか？すみません、{夜九時以降|よるくじいこう}は{控|ひか}えますね！",
              en: "(Neighbor: You're so energetic late at night!) → Oh, did the sound carry through? I'm sorry—I'll hold off after 9:00 PM!",
            },
            explanation:
              "In Japanese apartment culture, remarks like `お元気ですね` or `よく聞こえますね` about late-night noise are polite, face-saving warnings. Acknowledge them warmly right away and you'll instantly earn your neighbor's respect!",
          },
        ],
      },
      {
        id: "guitar-intervention-scene",
        heading: "3. Story Scene: The Midnight Guitar Intervention",
        blocks: [
          {
            type: "scene",
            title: "Mika Decodes Tokyo Apartment Subtext",
            location: "Kissaten Kohaku · Wednesday, 7:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、聞いてください！下の階の住人さんが、僕のギターを「昨夜は十一時過ぎまでずいぶん元気な音でしたね」って褒めてくれたんですよ！",
                markup:
                  "ミカさん、{聞|き}いてください！{下|した}の{階|かい}の{住人|じゅうにん}さんが、{僕|ぼく}のギターを「{昨夜|さくや}は{十一時過|じゅういちじす}ぎまでずいぶん{元気|げんき}な{音|おと}でしたね」って{褒|ほ}めてくれたんですよ！",
                en: "Mika, listen to this! My downstairs neighbor complimented my guitar, saying 'That was quite an energetic sound past 11:00 PM last night!'",
              },
              {
                speaker: "Mika",
                jp: "ぶふっ……ごほっ！レオ、落ち着いて聞いて！それ、褒めてるわけじゃなくて、「夜十一時はちょっとうるさいですよ」っていう超やさしい注意だから！！",
                markup:
                  "ぶふっ……ごほっ！レオ、{落|お}ち{着|つ}いて{聞|き}いて！それ、{褒|ほ}めてるわけじゃなくて、「{夜十一時|よるじゅういちじ}はちょっとうるさいですよ」っていう{超|ちょう}やさしい{注意|ちゅうい}だから！！",
                en: "Pffft... cough! Leo, listen calmly! That's not a compliment—that's an ultra-gentle warning saying '11:00 PM is a bit too loud!!'",
              },
              {
                speaker: "Leo",
                jp: "ええっ！？うそっ！僕、「ありがとうございます、今夜も頑張ります！」って言っちゃいましたよ……！",
                markup:
                  "ええっ！？うそっ！{僕|ぼく}、「ありがとうございます、{今夜|こんや}も{頑張|がんば}ります！」って{言|い}っちゃいましたよ……！",
                en: "WHAAAT?! No way! I literally replied 'Thank you, I'll practice hard tonight too!'...",
              },
              {
                speaker: "Kenji-san",
                jp: "ははは、大丈夫だレオ。明日、小さいお菓子でも持って「昨日気づかなくてすみません、夜はヘッドホンにします」って挨拶すれば、一発で仲良くなれるぞ。",
                markup:
                  "ははは、{大丈夫|だいじょうぶ}だレオ。{明日|あした}、{小|ちい}さいお{菓子|かし}でも{持|も}って「{昨日|きのう}{気|き}づかなくてすみません、{夜|よる}はヘッドホンにします」って{挨拶|あいさつ}すれば、{一発|いっぱつ}で{仲良|なかよ}くなれるぞ。",
                en: "Hahaha, you're fine, Leo. Tomorrow just bring a small box of sweets and say 'Sorry I didn't catch on yesterday—I'll use headphones at night,' and you'll become fast friends in one shot.",
              },
            ],
            punchline:
              "Leo brought a box of Kichijōji castella the next afternoon; his neighbor laughed so hard she actually gave him two homegrown persimmons in return.",
          },
        ],
      },
      {
        id: "n2-graduation-scene",
        heading: "4. Story Scene: Raising a Cup to Finishing JLPT N2!",
        blocks: [
          {
            type: "scene",
            title: "Toast to Stage 5 Complete",
            location: "Kissaten Kohaku · Friday evening",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえレオ、思えば最初にここでアイスコーヒーを頼むのも緊張してたのに、今では会議もニュースも、建前と本音まで読み解けるようになったんだね！",
                markup:
                  "ねえレオ、{思|おも}えば{最初|さいしょ}にここでアイスコーヒーを{頼|たの}むのも{緊張|きんちょう}してたのに、{今|いま}では{会議|かいぎ}もニュースも、{建前|たてまえ}と{本音|ほんね}まで{読|よ}み{解|と}けるようになったんだね！",
                en: "Hey Leo, come to think of it, at first you were nervous just ordering an iced coffee here, and now you can decode meetings, news, and even tatemae and honne!",
              },
              {
                speaker: "Leo",
                jp: "完璧というわけじゃないけど、前よりずっと日本語の「行間」が読めるようになった気がします。まだまだ学びたいことがたくさんありますね！",
                markup:
                  "{完璧|かんぺき}というわけじゃないけど、{前|まえ}よりずっと{日本語|にほんご}の「{行間|ぎょうかん}」が{読|よ}めるようになった{気|き}がします。まだまだ{学|まな}びたいことがたくさんありますね！",
                en: "It's not that I'm perfect, but I feel like I can read between the lines of Japanese way better than before. There's still so much I want to learn!",
              },
              {
                speaker: "Kenji-san",
                jp: "よし、N2卒業祝いだ！次はついにN1――文学や古典の響きが待つ最後のステージだな。今夜は俺の特製ブレンドで乾杯しよう！",
                markup:
                  "よし、N2{卒業祝|そつぎょういわ}いだ！{次|つぎ}はついにN1――{文学|ぶんがく}や{古典|こてん}の{響|ひび}きが{待|ま}つ{最後|さいご}のステージだな。{今夜|こんや}は{俺|おれ}の{特製|とくせい}ブレンドで{乾杯|かんぱい}しよう！",
                en: "All right, a celebration for graduating N2! Next up is finally N1—the final stage where literary and classical echoes await. Tonight, let's toast with my special house blend!",
              },
            ],
            punchline:
              "You did it—**all 44 JLPT N2 lessons (Lessons 113–156)** are complete! Ahead lies **Stage 6: Literary Echoes (JLPT N1)**.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "Strategic Silence (`間` — ma) Is Not Awkwardness",
            body: "In Japanese conversation, a two-second pause before replying (`うーん……`) isn't a communication failure—it signals **thoughtfulness and respect** (`間`, *ma*), showing you are genuinely weighing the other person's words rather than firing back a knee-jerk reaction.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "建前",
        reading: "たてまえ",
        meaning: "public stance; social harmony framing",
        note: "Paired with 本音 (ほんね)",
      },
      {
        word: "本音",
        reading: "ほんね",
        meaning: "true feelings; real intention",
        note: "本音を言う = speak one's true mind",
      },
      {
        word: "行間を読む",
        reading: "ぎょうかんをよむ",
        meaning: "to read between the lines",
        note: "Core pragmatic skill in Japanese",
      },
      {
        word: "立て込む",
        reading: "たてこむ",
        meaning: "to be packed/crowded (schedule, tasks)",
        note: "予定が立て込む = schedule is packed",
      },
      {
        word: "控える",
        reading: "ひかえる",
        meaning: "to refrain from; to hold back on",
        note: "Polite promise after a gentle warning",
      },
      {
        word: "急かす",
        reading: "せかす",
        meaning: "to rush / hurry someone",
        note: "急かすわけじゃないんですが = not to rush you, but...",
      },
      {
        word: "響く",
        reading: "ひびく",
        meaning: "to carry / echo / reverberate (sound)",
        note: "音が響く = sound carries through walls",
      },
      {
        word: "検討",
        reading: "けんとう",
        meaning: "consideration; review (often a soft no)",
        note: "検討します = classic polite buffer",
      },
    ],
    miniChecks: [
      {
        id: "n2-156-check-1",
        prompt:
          "If a Tokyo neighbor smiles and says 「昨夜は遅くまでお元気でしたね」 after you played music at 11 PM, what is the most likely subtext?",
        choices: [
          "They loved your playlist and want you to turn it up louder.",
          "It is a polite, face-saving warning that the music was a bit loud late at night.",
          "They are inviting you to join their band.",
          "They are asking what time the train leaves.",
        ],
        answerIndex: 1,
        explanation:
          "Polite remarks about late-night energy (`お元気ですね`) or sound clarity (`よく聞こえますね`) are classic face-saving noise warnings in Japan.",
      },
      {
        id: "n2-156-check-2",
        prompt: "Which phrase softens a gentle disagreement most diplomatically?",
        choices: [
          "それは絶対に間違いです。",
          "反対というわけじゃないけど、もう少し検討したほうがいいかも。",
          "あなたの意見は聞きません。",
          "どうせ失敗するに決まっています。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜というわけじゃないけど`** ('it's not that I oppose it, just...') cushions disagreement while still stating your honest view clearly.",
      },
      {
        id: "n2-156-check-3",
        prompt: "What does 「便利といえば便利だけど、ちょっと高いね」 do conversationally?",
        choices: [
          "It validates the positive aspect first ('convenient in a sense, yes') before pivoting softly to a reservation.",
          "It declares the item is completely useless.",
          "It expresses regret for buying the item.",
          "It asks for a discount formally.",
        ],
        answerIndex: 0,
        explanation:
          "**`A といえば A だけど`** acknowledges the other person's perspective first before gently introducing a caveat.",
      },
      {
        id: "n2-156-check-4",
        prompt:
          "In Japanese workplace emails, what does 「急かすわけじゃないんですが、明日までにご確認いただけますか」 achieve?",
        choices: [
          "It cancels the deadline entirely.",
          "It politely sets a clear deadline while removing any harsh or pushy tone.",
          "It tells the recipient not to check the document.",
          "It switches to casual speech with a client.",
        ],
        answerIndex: 1,
        explanation:
          "Opening with **`急かすわけじゃないんですが`** ('not to rush you, but...') preserves harmony while still communicating a clear timeline.",
      },
    ],
    takeaway:
      "You've conquered **JLPT N2**! Beyond grammar and kanji, true fluency means reading between the lines (`行間を読む`)—honoring **`建前`** as social grace, recognizing indirect warnings and refusals, and expressing your honest **`本音`** warmly with **`〜というか`**, **`〜といえば`**, and **`〜わけじゃないけど`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Analyze N2 essays & dialogues",
        reason: "Practice breaking down nuanced hedged opinions and formal Japanese articles at full N2 speed.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review full JLPT N2 vocabulary",
        reason: "Celebrate finishing Stage 5 with a quick N2 vocabulary review before stepping into Stage 6 (JLPT N1)!",
      },
    ],
  },
};
