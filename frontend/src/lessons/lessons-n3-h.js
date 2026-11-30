// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "sources-niyoruto-niyotte-tsujite": {
    slug: "sources-niyoruto-niyotte-tsujite",
    hook: {
      setting: "Saturday morning · Flipping through a glossy coffee-culture magazine at Kissaten Kohaku",
      text: "Leo reads a magazine feature on Tokyo's kissaten scene aloud to Kenji-san: '**According to** a recent survey (**`調査によると`**), brewing preferences vary **depending on** the region (**`地域によって違う`**)! **Through** neighborhood cafés (**`地域の喫茶店を通じて`**), people of all ages still gather—even **in** the heart of modern Tokyo (**`現代の東京においても`**)!' Four of JLPT N3's highest-frequency essay, news, and conversation workhorses—**`によると・によれば`**, **`によって・による`**, **`を通じて・を通して`**, and **`において・における`**—all in one warm pour-over read!",
    },
    sections: [
      {
        id: "niyoruto-citing-sources",
        heading: "1. Citing Sources Cleanly: 〜によると and 〜によれば",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Whenever you quote a weather report, news article, survey, or friend's tip ('According to X, I heard that…'), snap **`によると`** (or its slightly crisper, written twin **`によれば`**) directly onto the **source noun**—and pair it with a hearsay ending at the end of the sentence like **`〜そうだ`**, **`〜らしい`**, or **`〜とのことだ`**!",
              "**`天気予報によると、明日は午後から晴れるそうだ`** ('According to the weather forecast, it's going to clear up from tomorrow afternoon'), **`新聞によれば、新しい美術館が来春オープンするらしい`** ('According to the newspaper, a new art museum is apparently opening next spring'). Notice that **`によると`** ALWAYS reports information coming from *outside* your own direct observation—so never pair it with `〜と思う` ('I think') or your own personal promise!",
            ],
          },
          {
            type: "examples",
            title: "Quoting Reports & Rumors With 〜によると・〜によれば",
            items: [
              {
                jp: "最新の調査によると、自宅でコーヒーを淹れる人が年々増えているそうだ。",
                markup:
                  "{最新|さいしん}の{調査|ちょうさ}によると、{自宅|じたく}でコーヒーを{淹|い}れる{人|ひと}が{年々|ねんねん}{増|ふ}えているそうだ。",
                en: "According to the latest survey, the number of people brewing coffee at home is increasing year by year.",
                literal: "Latest-of survey according-to, home-at coffee brew people year-by-year increasing-are heard.",
              },
              {
                jp: "ミカさんの話によれば、駅前のパン屋が来週リニューアルオープンするらしい。",
                markup:
                  "ミカさんの{話|はなし}によれば、{駅前|えきまえ}のパン{屋|や}が{来週|らいしゅう}リニューアルオープンするらしい。",
                en: "According to what Mika said, the bakery in front of the station is apparently reopening after renovations next week.",
                literal: "Mika's talk according-to, station-front bakery next-week renewal-open-does seems.",
              },
            ],
          },
        ],
      },
      {
        id: "niyotte-four-superpowers",
        heading: "2. The Swiss Army Knife of N3: 〜によって / 〜による",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`N + によって`** (noun-modifier: **`N + による + N`**) is arguably the single most versatile grammar pattern in JLPT N3! Instead of memorizing four unrelated rules, picture **`によって`** as **pointing to the decisive factor behind something**, wearing four crisp hats:",
              "1. **Variation ('depending on ~')**: **`人によって考え方が違う`** ('Ways of thinking differ depending on the person'), **`季節によってメニューが変わる`** ('The menu changes depending on the season').\n2. **Means / Method ('by means of ~')**: **`話し合いによって問題を解決する`** ('solve the problem through/by discussion'), **`インターネットによる予約`** ('reservation via the internet').\n3. **Cause / Reason ('due to ~', formal/news)**: **`台風によって電車が止まった`** ('Trains stopped due to the typhoon'), **`不注意による事故`** ('an accident caused by carelessness').\n4. **Creator / Author in Passive ('by [creator]')**: **`この小説は有名な作家によって書かれた`** ('This novel was written by a famous author').",
              "Spotting which of the four hats **`によって`** is wearing takes one glance at the verb: `違う / 変わる` = variation; `解決する / 連絡する` = means; `止まる / 起こる` = cause; passive `書かれた / 建てられた` = creator!",
            ],
          },
          {
            type: "examples",
            title: "All Four Hats of 〜によって・〜による",
            items: [
              {
                jp: "お正月の雑煮の味は、地域によってまったく違う。",
                markup: "お{正月|しょうがつ}の{雑煮|ぞうに}の{味|あじ}は、{地域|ちいき}によってまったく{違|ちが}う。",
                en: "The flavor of New Year's zōni soup differs completely depending on the region.",
                literal: "New-Year's zōni-of taste, region depending-on completely differs.",
              },
              {
                jp: "この古い橋は、百年以上前に地元の職人たちによって建てられた。",
                markup:
                  "この{古|ふる}い{橋|はし}は、{百年以上前|ひゃくねんいじょうまえ}に{地元|じもと}の{職人|しょくにん}たちによって{建|た}てられた。",
                en: "This old bridge was built over a hundred years ago by local craftspeople.",
                literal: "This old bridge, 100-years-plus-ago local craftspeople-by was-built.",
              },
              {
                jp: "大雨による影響で、一部の路線に遅れが出ています。",
                markup:
                  "{大雨|おおあめ}による{影響|えいきょう}で、{一部|いちぶ}の{路線|ろせん}に{遅|おく}れが{出|で}ています。",
                en: "Due to the impact of heavy rain, delays are occurring on some train lines.",
                literal: "Heavy-rain due-to impact-from, part-of lines-on delay emerging-is.",
              },
            ],
          },
        ],
      },
      {
        id: "tsujite-tooshite-ni-oite",
        heading: "3. Mediums & Full Spans (〜を通じて / を通して) & Formal Settings (〜において)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two sleek formal connectors that appear constantly in magazines, news reports, and N3 reading passages:",
              "• **`N + を通じて / を通して`** (`をつうじて・をとおして`) wears **two clean hats**: (1) **Medium / Channel ('through / via [person, experience, or tool]')**: **`アルバイトを通じて、敬語が自然と身についた`** ('Through my part-time job, keigo naturally stuck with me!'), **`友人の紹介を通して知り合った`** ('We met through a friend's introduction'); and (2) **Entire Time Span ('throughout [period]')**: **`一年を通じて温暖な気候だ`** ('It's a mild climate throughout the entire year!').\n• **`N + において / においては`** (noun-modifier: **`N + における + N`**) is the **formal, written/speech twin of location/context particle `で`** ('in / at / within [place, era, or field]')! **`現代社会において、情報リテラシーは欠かせない`** ('In modern society, information literacy is indispensable'), **`東京におけるイベント開催`** ('holding an event in Tokyo'). Don't use `において` for casual errands like `スーパーにおいて牛乳を買った`—save it for formal speeches, articles, and essays!",
            ],
          },
          {
            type: "examples",
            title: "Through Channels (を通じて) & Formal Contexts (において)",
            items: [
              {
                jp: "地域のボランティア活動を通じて、世代を超えた友達ができた。",
                markup:
                  "{地域|ちいき}のボランティア{活動|かつどう}を{通|つう}じて、{世代|せだい}を{超|こ}えた{友達|ともだち}ができた。",
                en: "Through local volunteer activities, I made friends across generations.",
                literal: "Local volunteer-activities through, generations crossed friends were-made.",
              },
              {
                jp: "新しい仕事を始めるにあたって、日本社会におけるマナーを学んだ。",
                markup:
                  "{新|あたら}しい{仕事|しごと}を{始|はじ}めるにあたって、{日本社会|にほんしゃかい}におけるマナーを{学|まな}んだ。",
                en: "Upon starting a new job, I studied etiquette within Japanese society.",
                literal: "New job start-upon, Japanese-society within manners learned.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three N3 Noun-Modifier Superstars",
            body: "〜によって → 〜による + N (台風による被害). 〜において → 〜における + N (現代における課題). 〜によると → always pairs with hearsay (〜そうだ / 〜らしい), never modifies a noun directly!",
          },
        ],
      },
      {
        id: "coffee-magazine-scene",
        heading: "4. Story Time: The Coffee Culture Feature at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Flip through the glossy Tokyo coffee feature with Leo, Mika, and Kenji-san—hearing **`によると`**, **`によって`**, **`による`**, **`を通じて`**, and **`において / における`** bring real magazine-style Japanese to life!",
              "Notice how each connector slots seamlessly into its exact job across both scenes: Leo cites the magazine's survey with **`調査によると〜そうだ`**; Mika contrasts regional tastes with **`地域によって違う`** and highlights community connection with **`喫茶店を通じて`**; and Kenji-san adds graceful, thoughtful depth with **`現代の東京において`** and **`焙煎の違いによる香り`**. Keep that crisp four-way split in mind—**source (`によると`), factor/variation/creator (`によって`), channel/full-span (`を通じて`), and formal setting (`において`)**—and JLPT N3 reading passages immediately become half as intimidating and twice as rewarding!",
              "Before you flip the magazine page with Leo, tuck away two quick JLPT N3 reading tips that save huge time on longer passages! First, notice how **`〜によって`** and **`〜を通じて`** can both express a 'means or channel,' yet **`〜を通じて / 〜を通して`** emphasizes a **bridge or intermediary** connecting two sides (`友人を通じて知り合った` — 'met through a friend', `ニュースを通じて知った` — 'learned through the news'), whereas **`〜によって`** emphasizes the **direct mechanism, cause, or varying factor** (`努力によって成功した`, `人によって違う`).",
              "Second, watch how cleanly **`〜において`** and **`〜における`** anchor formal headlines, reports, and business presentations—when a Japanese article opens with **`現代社会においては…`** ('Within modern society…') or **`今回の調査において…`** ('In the present survey…'), it's simply setting the stage with dignified polish, just like a formal version of `で`. Pair it with **`によると / によれば`** whenever you quote external evidence, and your N3 comprehension and formal writing will immediately level up!",
              "One last quick exam-day shortcut: whenever you see a passive verb like **`書かれた`** ('was written'), **`建てられた`** ('was built'), **`作られた`** ('was created'), or **`発見された`** ('was discovered') at the end of a formal sentence, look back for **`〜によって`** marking the creator or discoverer! Unlike everyday passive `に` (which marks a person who did something directly to you), **`〜によって`** is the crisp historical and journalistic way to credit authors, architects, scientists, and craftspeople. Combine all four markers and you can read real Japanese feature articles from start to finish with total confidence—and you'll immediately hear how smoothly Kenji-san, Mika, and Leo weave them into their morning coffee chat below as they explore Japan's regional kissaten traditions, roasting secrets, and neighborhood brewing craft together!",
            ],
          },
          {
            type: "scene",
            title: "Reading the Tokyo Kissaten Feature",
            location: "Kissaten Kohaku · Saturday 10:15 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、この雑誌の特集面白いですよ！最近の調査によると、二十代のあいだで昔ながらの喫茶店が大人気になっているそうです。",
                markup:
                  "{健司|けんじ}さん、この{雑誌|ざっし}の{特集|とくしゅう}{面白|おもしろ}いですよ！{最近|さいきん}の{調査|ちょうさ}によると、{二十代|にじゅうだい}のあいだで{昔|むかし}ながらの{喫茶店|きっさてん}が{大人気|だいにんき}になっているそうです。",
                en: "Kenji-san, this magazine feature is fascinating! According to a recent survey, classic kissaten have become hugely popular among people in their twenties.",
              },
              {
                speaker: "Mika",
                jp: "へえ、面白い！しかも地域によってモーニングのスタイルが全然違うんだって。名古屋のトースト文化はSNSを通じて全国に広まったらしいよ。",
                markup:
                  "へえ、{面白|おもしろ}い！しかも{地域|ちいき}によってモーニングのスタイルが{全然|ぜんぜん}{違|ちが}うんだって。{名古屋|なごや}のトースト{文化|ぶんか}はSNSを{通|つう}じて{全国|ぜんこく}に{広|ひろ}まったらしいよ。",
                en: "Whoa, cool! Plus depending on the region, breakfast-set styles are totally different. Apparently Nagoya's morning toast culture spread nationwide through social media.",
              },
              {
                speaker: "Kenji-san",
                jp: "うれしいね。忙しい現代社会において、ゆっくり一杯のコーヒーを味わう時間はやっぱり大切なんだろうね。",
                markup:
                  "うれしいね。{忙|いそが}しい{現代社会|げんだいしゃかい}において、ゆっくり{一杯|いっぱい}のコーヒーを{味|あじ}わう{時間|じかん}はやっぱり{大切|たいせつ}なんだろうね。",
                en: "That makes me happy. In busy modern society, taking time to savor a single cup of coffee slowly really must be precious.",
              },
            ],
            punchline:
              "On page 42, Leo spotted a tiny photo of Kissaten Kohaku's amber siphon—with Mochi photobombing the corner.",
          },
          {
            type: "scene",
            title: "One Cup, Infinite Variations",
            location: "Kohaku Counter · 10:30 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "同じ豆でも、焙煎の深さによって味がこんなに変わるんですね！まさに職人さんによる芸術です。",
                markup:
                  "{同|おな}じ{豆|まめ}でも、{焙煎|ばいせん}の{深|ふか}さによって{味|あじ}がこんなに{変|か}わるんですね！まさに{職人|しょくにん}さんによる{芸術|げいじゅつ}です。",
                en: "Even with the same beans, the flavor changes this much depending on the roast depth! It really is art by a craftsperson.",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、褒めすぎだよ。うちは一年を通じて、季節の空気や湿度に合わせて少しずつ調整しているんだ。",
                markup:
                  "はは、{褒|ほ}めすぎだよ。うちは{一年|いちねん}を{通|つう}じて、{季節|きせつ}の{空気|くうき}や{湿度|しつど}に{合|あ}わせて{少|すこ}しずつ{調整|ちょうせい}しているんだ。",
                en: "Haha, you're praising me too much. Throughout the entire year, we adjust little by little to match the seasonal air and humidity.",
              },
              {
                speaker: "Mika",
                jp: "すごい！ここでのコーヒー体験を通じて、私たちもすっかり豆の違いが分かるようになってきましたね！",
                markup:
                  "すごい！ここでのコーヒー{体験|たいけん}を{通|つう}じて、{私|わたし}たちもすっかり{豆|まめ}の{違|ちが}いが{分|わ}かるようになってきましたね！",
                en: "Amazing! Through our coffee experiences here, we've really started being able to tell the difference between beans too!",
              },
            ],
            punchline:
              "Kenji-san poured two tiny tasting cups of light-roast Ethiopian to put Mika's claim to the test.",
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 〜によると ('According To') With 〜によって ('Depending On / By')!",
            wrong: {
              jp: "天気予報によって、明日は雨が降るそうだ。",
              markup: "{天気予報|てんきよほう}によって、{明日|あした}は{雨|あめ}が{降|ふ}るそうだ。",
              literal: "Sounds like the weather forecast CAUSED the rain instead of reporting it!",
            },
            right: {
              jp: "天気予報によると、明日は雨が降るそうだ。",
              markup: "{天気予報|てんきよほう}によると、{明日|あした}は{雨|あめ}が{降|ふ}るそうだ。",
              en: "According to the weather forecast, it's going to rain tomorrow.",
            },
            explanation:
              "To cite a source of information (with 〜そうだ / 〜らしい), ALWAYS use 〜によると / 〜によれば—never 〜によって!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜において for Casual Everyday Errands!",
            wrong: {
              jp: "昨日、コンビニにおいておにぎりを買った。",
              markup: "{昨日|きのう}、コンビニにおいておにぎりを{買|か}った。",
              literal: "において is far too stiff and formal for grabbing a snack at a convenience store.",
            },
            right: {
              jp: "昨日、コンビニでおにぎりを買った。",
              markup: "{昨日|きのう}、コンビニでおにぎりを{買|か}った。",
              en: "Yesterday, I bought a rice ball at the convenience store.",
            },
            explanation:
              "Use plain で for everyday locations. Save 〜において / 〜における for formal events, ceremonies, reports, and abstract settings (式典において, 現代社会において).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜によると／によれば",
        reading: "〜によると／によれば",
        meaning: "according to [source]",
        note: "Pairs with hearsay: 〜そうだ / 〜らしい",
      },
      {
        word: "〜によって／による",
        reading: "〜によって／による",
        meaning: "depending on / by means of / due to / by [creator]",
        note: "Four core N3 uses; NによるN modifies nouns",
      },
      {
        word: "〜を通じて／を通して",
        reading: "〜をつうじて／をとおして",
        meaning: "through [channel/experience] / throughout [span]",
        note: "SNSを通じて, 一年を通じて",
      },
      {
        word: "〜において／における",
        reading: "〜において／における",
        meaning: "in / at / within (formal setting or context)",
        note: "現代社会において, 東京における会議",
      },
      { word: "特集", reading: "とくしゅう", meaning: "special feature (magazine/TV)", note: "雑誌の特集" },
      {
        word: "昔ながらの",
        reading: "むかしながらの",
        meaning: "traditional / old-fashioned / classic",
        note: "昔ながらの喫茶店",
      },
      { word: "職人", reading: "しょくにん", meaning: "artisan / craftsperson", note: "地元の職人" },
      { word: "湿度", reading: "しつど", meaning: "humidity", note: "空気や湿度" },
      {
        word: "調整する",
        reading: "ちょうせいする",
        meaning: "to adjust / fine-tune / coordinate",
        note: "少しずつ調整する",
      },
    ],
    miniChecks: [
      {
        id: "n3-l103-q1",
        prompt: "Choose the right connector: 「ニュース（　　）、今年の桜は例年より早く咲くそうだ。」",
        choices: ["によると", "によって", "において", "を通じて"],
        answerIndex: 0,
        explanation: "Citing an information source paired with hearsay (〜そうだ) requires 〜によると / 〜によれば.",
      },
      {
        id: "n3-l103-q2",
        prompt: "Fill the blank: 「同じ言葉でも、国や文化（　　）受け取り方が違うことがある。」",
        choices: ["によると", "によって", "において", "のおかげで"],
        answerIndex: 1,
        explanation: "Expressing variation ('depending on country or culture') uses N + によって.",
      },
      {
        id: "n3-l103-q3",
        prompt: "Which noun modifier fits 「現代（　　）働き方の変化について調べた」?",
        choices: ["における", "によると", "においての", "によっての"],
        answerIndex: 0,
        explanation: "Before a noun, 〜において transforms cleanly into 〜における + N (現代における働き方).",
      },
      {
        id: "n3-l103-q4",
        prompt: "What does 一年を通じて mean in 「この島は一年を通じて暖かい」?",
        choices: ["Only once a year", "Throughout the entire year", "Because of one year", "Compared to one year"],
        answerIndex: 1,
        explanation: "[Time span] + を通じて means 'throughout the entire [span].'",
      },
    ],
    takeaway:
      "Master four formal N3 workhorses: cite sources with 〜によると / によれば, express variation, means, cause, or creators with 〜によって / による, highlight channels or full spans with 〜を通じて / を通して, and frame formal settings with 〜において / における.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare によると, によって & において in news prose",
        reason: "See how these four markers structure real intermediate Japanese articles.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 media & culture vocabulary",
        reason: "Reinforce 特集, 職人, 湿度, and 調整する.",
      },
    ],
  },

  "focus-chuushin-hajime-betsu": {
    slug: "focus-chuushin-hajime-betsu",
    hook: {
      setting: "Sunday afternoon · Sketching a mini Kichijōji neighborhood guidebook page for visiting friends",
      text: "Leo and Mika are designing a one-page Kichijōji mini-guide for out-of-town friends! '**Centered on** Kichijōji Station (**`吉祥寺駅を中心に`**), this area is **famous for** cozy cafés and indie shops (**`カフェや雑貨屋で有名`**). **Starting with** Inokashira Park (**`井の頭公園をはじめ`**), there's plenty to explore—and **aside from** rainy days (**`雨の日は別として`**), **from late March through early April** (**`三月下旬から四月上旬にかけて`**) the cherry blossoms are unbeatable!' Five crisp N3 framing patterns for spotlighting focal points, examples, exceptions, and spans!",
    },
    sections: [
      {
        id: "chuushin-and-hajime",
        heading: "1. Focal Points (〜を中心に) & Flagship Examples (〜をはじめ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you're introducing a town, project, or trend, two crisp N3 expressions instantly organize your explanation like a pro journalist:",
              "• **`N + を中心に / を中心として`** (`をちゅうしんに` — 'centered on ~ / focusing primarily on ~'): puts ONE core anchor at the hub of a map, plan, or demographic! **`東京を中心に全国へ広がった`** ('It spread nationwide, centered on Tokyo'), **`若い世代を中心に人気を集めている`** ('It's gaining popularity, centered on younger generations'), **`駅を中心とした再開発`** ('redevelopment centered on the station').\n• **`N + をはじめ（として）`** ('starting with [flagship example] / including [the #1 representative] and others'): spotlights the **most famous or representative member** of a group to imply 'and many more like it!' **`富士山をはじめ、日本には美しい山がたくさんある`** ('Starting with Mt. Fuji, Japan has many beautiful mountains'), **`社長をはじめ、社員全員が参加した`** ('Starting with the company president, all employees participated'). Notice: always put the **biggest, most iconic example** right before `をはじめ`!",
            ],
          },
          {
            type: "examples",
            title: "Anchoring Explanations With 〜を中心に & 〜をはじめ",
            items: [
              {
                jp: "このイベントは地元の学生を中心に、毎年手作りで企画されている。",
                markup:
                  "このイベントは{地元|じもと}の{学生|がくせい}を{中心|ちゅうしん}に、{毎年|まいとし}{手作|てづく}りで{企画|きかく}されている。",
                en: "This event is planned from scratch every year, centered around local students.",
                literal: "This event local students centered-on, every-year handmade-by planned-is.",
              },
              {
                jp: "京都をはじめ、日本の古都には歴史あるお寺が数多く残っている。",
                markup:
                  "{京都|きょうと}をはじめ、{日本|にほん}の{古都|こと}には{歴史|れきし}あるお{寺|てら}が{数多|かずおお}く{残|のこ}っている。",
                en: "Starting with Kyoto, numerous historic temples remain across Japan's ancient capitals.",
                literal: "Kyoto starting-with, Japan-of ancient-capitals-in history-having temples numerously remain.",
              },
            ],
          },
        ],
      },
      {
        id: "betsu-toshite-and-yuumei",
        heading: "2. Setting Aside Exceptions (〜は別として) & Claims to Fame (〜は〜で有名)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two ultra-natural tools for setting exceptions aside and highlighting what a place is known for:",
              "• **`N + は別として`** (`はべつとして` — 'setting aside ~ / apart from ~'): temporarily **parks one factor or exception off to the side** so you can focus cleanly on the main point! **`値段は別として、デザインはとても気に入っている`** ('Setting aside the price, I really love the design!'), **`できるかどうかは別として、まず挑戦してみよう`** ('Setting aside whether we can do it or not, let's try first!'). Notice how diplomatic and clear it sounds in both reviews and business meetings.\n• **`AはBで有名だ`** ('A is famous for B'): a classic N4/N3 bridge pattern that uses particle **`で`** (NOT `に` or `を`!) to mark the **reason for fame** (`北海道はラーメンと海鮮で有名だ` — 'Hokkaido is famous for ramen and seafood').",
            ],
          },
          {
            type: "examples",
            title: "Parking Exceptions (は別として) & Fame (で有名)",
            items: [
              {
                jp: "結果は別として、最後まで全力で取り組んだことに意味がある。",
                markup:
                  "{結果|けっか}は{別|べつ}として、{最後|さいご}まで{全力|ぜんりょく}で{取|と}り{組|く}んだことに{意味|いみ}がある。",
                en: "Setting aside the result, there is meaning in having given it our all until the very end.",
                literal: "Result aside-as, end-until full-power-with tackled-thing-in meaning exists.",
              },
              {
                jp: "吉祥寺は住みやすさと個性的なカフェの多さで有名だ。",
                markup:
                  "{吉祥寺|きちじょうじ}は{住|す}みやすさと{個性的|こせいてき}なカフェの{多|おお}さで{有名|ゆうめい}だ。",
                en: "Kichijōji is famous for its livability and its abundance of unique cafés.",
                literal: "Kichijōji livability-and unique cafés-of abundance-for famous-is.",
              },
            ],
          },
        ],
      },
      {
        id: "kara-ni-kakete-span",
        heading: "3. Flowing Spans of Time & Geography: 〜から〜にかけて",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Compare **`AからBまで`** ('strictly from A to B, with sharp endpoints' — like `九時から五時まで`) with JLPT N3's **`AからBにかけて`** ('across the span from A through B — continuously and with soft, approximate boundaries')!",
              "You hear **`〜から〜にかけて`** on **every Japanese weather forecast and seasonal guide**: **`今夜から明日の朝にかけて、強い雨が降る見込みです`** ('From tonight through tomorrow morning, heavy rain is expected'), **`関東から東北にかけて広い範囲で晴れるでしょう`** ('Across a wide area from Kantō through Tōhoku, it should be sunny'). Notice that **`にかけて`** describes a **continuous spread or gradual phenomenon**—never a sharp business-hours boundary like `店は十時から八時にかけて開いている` (use `まで` for fixed store hours!).",
            ],
          },
          {
            type: "examples",
            title: "Soft Time & Geographic Spans With 〜から〜にかけて",
            items: [
              {
                jp: "三月の終わりから四月の初めにかけて、公園の桜が見頃を迎える。",
                markup:
                  "{三月|さんがつ}の{終|お}わりから{四月|しがつ}の{初|はじ}めにかけて、{公園|こうえん}の{桜|さくら}が{見頃|みごろ}を{迎|むか}える。",
                en: "From the end of March through the start of April, the park's cherry blossoms reach peak bloom.",
                literal: "March-of end-from April-of start-across, park-of cherry-blossoms peak-viewing welcome.",
              },
              {
                jp: "昨日の夕方から夜中にかけて、ずっと雷が鳴っていた。",
                markup:
                  "{昨日|きのう}の{夕方|ゆうがた}から{夜中|よなか}にかけて、ずっと{雷|かみなり}が{鳴|な}っていた。",
                en: "From yesterday evening through the middle of the night, thunder kept rumbling nonstop.",
                literal: "Yesterday-of evening-from midnight-across, continuously thunder rumbling-was.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "から〜まで vs. から〜にかけて",
            body: "Exact fixed schedule (9:00 a.m. to 5:00 p.m., page 1 to page 10) → から〜まで. Flowing natural/approximate span (tonight through tomorrow morning, spring through early summer, Kantō through Tōhoku) → から〜にかけて!",
          },
        ],
      },
      {
        id: "kichijoji-guidebook-scene",
        heading: "4. Story Time: Writing the Kichijōji Pocket Guide",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Spread out colored pens and a neighborhood map at Kissaten Kohaku as Leo, Mika, and Kenji-san craft their ultimate Kichijōji pocket guide—putting **`を中心に`**, **`をはじめ`**, **`は別として`**, **`で有名`**, and **`から〜にかけて`** into lively creative teamwork!",
              "Listen for how naturally all five patterns make a presentation or travel guide sound crisp and well-organized: **`駅周辺を中心に`** anchors the map; **`井の頭公園をはじめ`** opens with Kichijōji's flagship landmark; **`雑貨屋やジャズ喫茶で有名`** explains the neighborhood's charm; **`混雑は別として`** politely acknowledges weekend crowds while keeping focus on the fun; and **`三月下旬から四月上旬にかけて`** plus **`夕方から夜にかけて`** paint the seasonal and daily rhythms smoothly. Keep that exact distinction between `〜まで` (fixed endpoints) and `〜にかけて` (flowing natural span) in mind—it is one of the easiest points to grab on JLPT N3!",
              "Here is one more practical nuance that makes your Japanese sound genuinely editorial and thoughtful: compare **`〜を中心に`** ('centered on X as the hub') with **`〜をはじめ`** ('starting with X as the flagship representative example'). When you describe a festival organized primarily by local shopkeepers, say **`地元の商店を中心に`** (they are the core hub!). When you list famous Japanese dishes starting with sushi, say **`寿司をはじめ、日本の料理は世界で人気がある`** (sushi is the iconic representative leading the list!).",
              "Meanwhile, **`〜は別として`** is your diplomatic superpower whenever you want to keep a conversation constructive without ignoring a real drawback—like **`予算は別として、まずは理想の案を出してみよう`** ('Setting aside budget for now, let's brainstorm our ideal plan first!'). Combine all five framing phrases and you can write crisp neighborhood guides, slide decks, and travel recommendations with zero clutter!",
              "Notice one more helpful pair that shows up constantly in travel writing and N3 reading passages: **`〜を中心に`** can also appear in its noun-modifying form **`〜を中心とした + N`** (`駅を中心とした街づくり` — 'town planning centered on the station'), and **`〜をはじめ`** frequently appears in formal writing as **`〜をはじめとする + N`** (`京都をはじめとする古都` — 'ancient capitals starting with Kyoto'). Recognizing both the adverbial form (`〜を中心に`, `〜をはじめ`) and the noun-modifying form (`〜を中心とした`, `〜をはじめとする`) makes reading Japanese magazines, signs, and city guides feel completely effortless!",
              "Also keep in mind that **`〜にかけて`** can occasionally work even without `から` right in front of it when the starting area is already clear, though the full **`AからBにかけて`** pair is by far the most common pattern you will hear on daily Japanese weather forecasts and seasonal guides. Pull up a seat at Kissaten Kohaku and watch Leo, Mika, and Kenji-san put all five framing tools to work on their hand-drawn Kichijōji pocket guide for visiting out-of-town friends and fellow travelers!",
            ],
          },
          {
            type: "scene",
            title: "Drafting the Kichijōji Map",
            location: "Kissaten Kohaku · Sunday 2:00 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "よし、友達向けの吉祥寺ミニガイドを作ろう！まず吉祥寺駅を中心に、歩いて回れるスポットをまとめたいんだ。",
                markup:
                  "よし、{友達向|ともだちむ}けの{吉祥寺|きちじょうじ}ミニガイドを{作|つく}ろう！まず{吉祥寺駅|きちじょうじえき}を{中心|ちゅうしん}に、{歩|ある}いて{回|まわ}れるスポットをまとめたいんだ。",
                en: "Alright, let's make a Kichijōji mini-guide for our friends! First, centered on Kichijōji Station, I want to organize spots you can walk around.",
              },
              {
                speaker: "Mika",
                jp: "いいね！井の頭公園をはじめ、ハモニカ横丁とか中道通りとか、見どころがいっぱいあるもんね。あと吉祥寺は個性的なカフェで有名だから、喫茶『琥珀』も絶対載せなきゃ！",
                markup:
                  "いいね！{井の頭公園|いのかしらこうえん}をはじめ、ハモニカ{横丁|よこちょう}とか{中道通|なかみちどお}りとか、{見|み}どころがいっぱいあるもんね。あと{吉祥寺|きちじょうじ}は{個性的|こせいてき}なカフェで{有名|ゆうめい}だから、{喫茶|きっさ}『{琥珀|こはく}』も{絶対|ぜったい}{載|の}せなきゃ！",
                en: "Love it! Starting with Inokashira Park, there's Harmonica Alley and Nakamichi-dōri—so many highlights! Plus Kichijōji is famous for unique cafés, so we definitely have to include Kissaten Kohaku!",
              },
              {
                speaker: "Kenji-san",
                jp: "おや、光栄だね。あ、季節のおすすめを書くなら、三月下旬から四月上旬にかけての池の桜は外せないよ。",
                markup:
                  "おや、{光栄|こうえい}だね。あ、{季節|きせつ}のおすすめを{書|か}くなら、{三月下旬|さんがつげじゅん}から{四月上旬|しがつじょうじゅん}にかけての{池|いけ}の{桜|さくら}は{外|はず}せないよ。",
                en: "Oh, what an honor. Oh, if you're writing seasonal picks, you can't leave out the pond's cherry blossoms from late March through early April.",
              },
            ],
            punchline:
              "Mika immediately drew a tiny steaming coffee cup icon right over Kissaten Kohaku's street corner.",
          },
          {
            type: "scene",
            title: "Setting Aside the Crowds",
            location: "Kohaku Table · 2:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "たしかに！週末の混雑は別として、春の井の頭公園って本当に最高ですよね。",
                markup:
                  "たしかに！{週末|しゅうまつ}の{混雑|こんざつ}は{別|べつ}として、{春|はる}の{井の頭公園|いのかしらこうえん}って{本当|ほんとう}に{最高|さいこう}ですよね。",
                en: "Definitely! Setting aside the weekend crowds, Inokashira Park in spring really is unbeatable.",
              },
              {
                speaker: "Mika",
                jp: "それと、夕方から夜にかけてのハモニカ横丁の雰囲気も書いておこう！提灯が灯ってすごくきれいなんだよね。",
                markup:
                  "それと、{夕方|ゆうがた}から{夜|よる}にかけてのハモニカ{横丁|よこちょう}の{雰囲気|ふんいき}も{書|か}いておこう！{提灯|ちょうちん}が{灯|とも}ってすごくきれいなんだよね。",
                en: "And let's also write about Harmonica Alley's atmosphere from evening into night! The lanterns light up and it's super pretty.",
              },
              {
                speaker: "Leo",
                jp: "よし、完璧！デザインのうまい下手は別として、愛のこもったガイドブックができたぞ！",
                markup:
                  "よし、{完璧|かんぺき}！デザインのうまい{下手|へた}は{別|べつ}として、{愛|あい}のこもったガイドブックができたぞ！",
                en: "Alright, perfect! Setting aside whether the design is good or clumsy, we made a guidebook full of love!",
              },
            ],
            punchline:
              "Kenji-san liked the hand-drawn map so much he taped a photocopy right beside the café register.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜から〜にかけて for Exact Business Hours or Strict Limits!",
            wrong: {
              jp: "この銀行は午前九時から午後三時にかけて営業しています。",
              markup:
                "この{銀行|ぎんこう}は{午前九時|ごぜんくじ}から{午後三時|ごごさんじ}にかけて{営業|えいぎょう}しています。",
              literal: "Exact fixed opening/closing times take から〜まで, not にかけて.",
            },
            right: {
              jp: "この銀行は午前九時から午後三時まで営業しています。",
              markup:
                "この{銀行|ぎんこう}は{午前九時|ごぜんくじ}から{午後三時|ごごさんじ}まで{営業|えいぎょう}しています。",
              en: "This bank is open from 9:00 a.m. to 3:00 p.m.",
            },
            explanation:
              "Use 〜から〜まで for crisp, fixed start/end points. Reserve 〜から〜にかけて for gradual or approximate spans (weather, seasons, regions).",
          },
          {
            type: "pitfall",
            title: "Use Particle で (Not に!) With 〜で有名だ!",
            wrong: {
              jp: "宇治はおいしい抹茶に有名だ。",
              markup: "{宇治|うじ}はおいしい{抹茶|まっちゃ}に{有名|ゆうめい}だ。",
              literal: "The reason for fame takes で, not に.",
            },
            right: {
              jp: "宇治はおいしい抹茶で有名だ。",
              markup: "{宇治|うじ}はおいしい{抹茶|まっちゃ}で{有名|ゆうめい}だ。",
              en: "Uji is famous for delicious matcha.",
            },
            explanation:
              "Always pair 有名だ with で for the thing a place or person is famous for (抹茶で有名, 温泉で有名).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜を中心に",
        reading: "〜をちゅうしんに",
        meaning: "centered on ~ / focusing primarily on ~",
        note: "駅を中心に, 若い世代を中心に",
      },
      {
        word: "〜をはじめ",
        reading: "〜をはじめ",
        meaning: "starting with [flagship example] / including ~",
        note: "井の頭公園をはじめ",
      },
      {
        word: "〜は別として",
        reading: "〜はべつとして",
        meaning: "setting aside ~ / apart from ~",
        note: "値段は別として, 結果は別として",
      },
      {
        word: "〜は〜で有名",
        reading: "〜は〜でゆうめい",
        meaning: "A is famous for B",
        note: "Uses particle で for the reason!",
      },
      {
        word: "〜から〜にかけて",
        reading: "〜から〜にかけて",
        meaning: "from ~ through ~ (flowing/approximate span)",
        note: "Weather, seasons, geographic areas",
      },
      { word: "見頃", reading: "みごろ", meaning: "peak viewing time (blossoms, foliage)", note: "桜が見頃を迎える" },
      { word: "混雑", reading: "こんざつ", meaning: "crowding / congestion", note: "週末の混雑" },
      { word: "提灯", reading: "ちょうちん", meaning: "paper lantern", note: "提灯が灯る = lanterns light up" },
      { word: "光栄（な）", reading: "こうえい", meaning: "honored / an honor", note: "光栄です = I'm honored" },
    ],
    miniChecks: [
      {
        id: "n3-l104-q1",
        prompt: "Choose the natural completion: 「東京（　　）、日本の大都市には便利な地下鉄網がある。」",
        choices: ["をはじめ", "は別として", "にかけて", "で有名"],
        answerIndex: 0,
        explanation: "Spotting the flagship example ('starting with Tokyo') uses N + をはじめ.",
      },
      {
        id: "n3-l104-q2",
        prompt: "Fill the blank: 「今夜から明日の昼（　　）、雪が降るかもしれません。」",
        choices: ["までを", "にかけて", "を中心に", "をはじめ"],
        answerIndex: 1,
        explanation:
          "A flowing weather forecast window ('from tonight through tomorrow midday') uses 〜から〜にかけて.",
      },
      {
        id: "n3-l104-q3",
        prompt: "Which marker fits 「勝ち負け（　　）、みんなで楽しく試合をしよう！」?",
        choices: ["は別として", "を中心に", "をはじめ", "にかけて"],
        answerIndex: 0,
        explanation: "Setting winning or losing aside to focus on having fun uses 〜は別として.",
      },
      {
        id: "n3-l104-q4",
        prompt: "Complete the sentence: 「この企画は若手社員（　　）進められている。」",
        choices: ["を中心に", "にかけて", "で有名", "は別として"],
        answerIndex: 0,
        explanation: "Showing who forms the core driving group ('centered on young employees') uses 〜を中心に.",
      },
    ],
    takeaway:
      "Organize descriptions and presentations with crisp N3 focus tools: anchor your hub with 〜を中心に, lead with a flagship example via 〜をはじめ, park exceptions with 〜は別として, cite fame with 〜で有名, and sweep across natural spans with 〜から〜にかけて.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 travel & seasonal vocabulary",
        reason: "Reinforce 見頃, 混雑, 提灯, and 光栄.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare を中心に, をはじめ & にかけて",
        reason: "Inspect how these framing phrases lead smoothly into main clauses.",
      },
    ],
  },

  "manner-toorini-komete-furi": {
    slug: "manner-toorini-komete-furi",
    hook: {
      setting:
        "Tuesday evening · Folding origami paper cranes at a neighborhood workshop while trading Tokyo commute stories",
      text: "Leo squints at the origami diagram and folds every crisp corner **exactly as shown** (**`図のとおりに`**), putting his whole heart into a get-well crane for Sato-san (**`願いを込めて`**). When Kenji-san cracks a rapid-fire Shōwa-era pun, Leo nods and **pretends he understood** (**`分かったふりをする`**)—smiling **just like** a seasoned Tokyo local (**`まるで地元の人のように`**)! After a year in Kichijōji, he has even **gotten used to** Shinjuku's rush-hour transfers (**`乗り換えに慣れた`**). Five expressive N3 manner-and-adaptation gems in one warm evening!",
    },
    sections: [
      {
        id: "toorini-exact-match",
        heading: "1. Following Models & Expectations: 〜とおりに / 〜どおりに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`〜とおりに`** (`通りに` — 'just as / exactly according to') tells you that Action B **matches Model A beat for beat**! Watch its two super-clean attachment forms:",
              "• **After a plain verb or `N + の`**: keep the clear **`と`** sound (`先生の言ったとおりに書いた` 'I wrote it exactly as the teacher said', `説明書のとおりに組み立てた` 'I assembled it just as the manual showed', `思ったとおりの結果だった` 'It was the exact result I thought!').\n• **Directly after a noun (NO `の`!)**: **`とおり` voices to `どおり`** (`予定どおり` 'just as scheduled', `計画どおり` 'according to plan', `予想どおり` 'just as predicted', `希望どおり` 'just as hoped'). Spotting `予定どおり` vs. `予定のとおり` is a classic N3 listening and kanji win!",
            ],
          },
          {
            type: "examples",
            title: "Matching Instructions & Predictions With 〜とおりに・〜どおりに",
            items: [
              {
                jp: "レシピのとおりに作ったら、初めてでもお店みたいに美味しくできた。",
                markup: "レシピのとおりに{作|つく}ったら、{初|はじ}めてでもお{店|みせ}みたいに{美味|おい}しくできた。",
                en: "When I made it exactly according to the recipe, even on my first try it turned out as delicious as a restaurant's.",
                literal: "Recipe-of exact-way-in made-when, first-time-even shop-like deliciously turned-out.",
              },
              {
                jp: "電車が予定どおりに到着して、会議に余裕で間に合った。",
                markup:
                  "{電車|でんしゃ}が{予定|よてい}どおりに{到着|とうちゃく}して、{会議|かいぎ}に{余裕|よゆう}で{間|ま}に{合|あ}った。",
                en: "The train arrived right on schedule, so I made the meeting with time to spare.",
                literal: "Train schedule-exact-way-in arrived-and, meeting-for spare-time-with made-it.",
              },
            ],
          },
        ],
      },
      {
        id: "wokomete-and-marude",
        heading: "2. Pouring Feeling In (〜を込めて) & Vivid Similes (まるで〜ようだ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Two poetic yet everyday N3 expressions immediately add warmth and imagery to your Japanese:",
              "• **`[Emotion/Feeling Noun] + を込めて`** (`をこめて` — 'filled with [heart/gratitude/wishes]'): literally 'packing/pouring [feeling] into an action or gift!' **`感謝の気持ちを込めて手紙を書いた`** ('I wrote a letter filled with gratitude'), **`心を込めて作った料理`** ('a meal made with all one's heart'), **`願いを込めて折った千羽鶴`** ('paper cranes folded with a wish'). Always pair **`を込めて`** with heartfelt nouns like **`心`**, **`愛`**, **`感謝`**, **`願い`**, or **`祈り`**!\n• **`まるで〜ようだ / 〜みたいだ`** ('just like / as if [vivid image]'): drops right at the start of a simile to paint a scene in Technicolor! **`雪が積もって、まるで絵本の世界のようだ`** ('With the snow piled up, it's just like a picture-book world!'), **`彼女はまるでプロみたいに歌う`** ('She sings just like a pro!'). Always close **`まるで`** with **`ようだ / みたいだ`**!",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt Actions (を込めて) & Vivid Similes (まるで〜ようだ)",
            items: [
              {
                jp: "お世話になった先輩に、感謝の気持ちを込めて花束を贈った。",
                markup:
                  "お{世話|せわ}になった{先輩|せんぱい}に、{感謝|かんしゃ}の{気持|きも}ちを{込|こ}めて{花束|はなたば}を{贈|おく}った。",
                en: "To the senior colleague who took care of me, I gifted a bouquet filled with gratitude.",
                literal: "Cared-for-me senior-to, gratitude-of feeling pouring-in bouquet gifted.",
              },
              {
                jp: "久しぶりに実家へ帰ったら、まるで昨日まで住んでいたみたいに落ち着いた。",
                markup:
                  "{久|ひさ}しぶりに{実家|じっか}へ{帰|かえ}ったら、まるで{昨日|きのう}まで{住|す}んでいたみたいに{落|お}ち{着|つ}いた。",
                en: "When I returned to my parents' house for the first time in a while, I felt relaxed just as if I had lived there until yesterday.",
                literal:
                  "First-time-in-while hometown-to returned-when, just-like yesterday-until lived-as-if relaxed.",
              },
            ],
          },
        ],
      },
      {
        id: "furi-and-ninareru",
        heading: "3. Faking It (〜ふりをする) & Adapting Smoothly (〜に慣れる)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out Lesson 105 with two ultra-relatable everyday verbs:",
              "• **`〜ふりをする`** (`振りをする` — 'to pretend to… / act as if…'): attaches like a noun modifier (**plain verb / い-adj / な-adj + `な` / N + `の`** + `ふりをする`)! **`寝たふりをする`** ('pretend to be asleep'), **`知らないふりをする`** ('pretend not to know'), **`平気なふりをする`** ('pretend to be totally fine'), **`聞こえないふりをする`** ('pretend not to hear'). Hilarious, expressive, and heard every single day in dramas and manga!\n• **`N / Vこと + に慣れる`** (`になれる` — 'to get used to ~'): always uses particle **`に`** (NOT `を`!), and in the resulting state ('I AM used to it'), uses **`〜に慣れている`** (`東京の満員電車にもすっかり慣れた` 'I've gotten completely used to Tokyo's packed trains too', `敬語を使うことに慣れてきた` 'I've gradually gotten used to using keigo').",
            ],
          },
          {
            type: "examples",
            title: "Pretending (ふりをする) & Getting Used To (に慣れる)",
            items: [
              {
                jp: "本当は緊張していたけれど、みんなの前では平気なふりをした。",
                markup:
                  "{本当|ほんとう}は{緊張|きんちょう}していたけれど、みんなの{前|まえ}では{平気|へいき}なふりをした。",
                en: "Actually I was nervous, yet in front of everyone I pretended to be totally calm.",
                literal: "Truth-is nervous-was-but, everyone's front-in calm-na pretense-did.",
              },
              {
                jp: "新しいパソコンのキーボードにも、一週間ほどでだいぶ慣れてきた。",
                markup: "{新|あたら}しいパソコンのキーボードにも、{一週間|いっしゅうかん}ほどでだいぶ{慣|な}れてきた。",
                en: "I've gotten pretty used to my new laptop's keyboard too after about a week.",
                literal: "New PC-of keyboard-to-also, one-week-about-in considerably accustomed-came.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Watch the Sound Shift: のとおり vs. どおり!",
            body: "With の or a verb: 説明書のとおりに, 言ったとおりに (keep と!). Directly on a noun without の: 予定どおり, 計画どおり, 予想どおり (voices to ど!).",
          },
        ],
      },
      {
        id: "origami-crane-scene",
        heading: "4. Story Time: Paper Cranes & Pretending to Get the Pun",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit down with colored origami paper at Kissaten Kohaku as Leo folds a get-well paper crane for Sato-san—bringing **`とおりに`**, **`を込めて`**, **`ふりをする`**, **`まるで〜ようだ`**, and **`に慣れる`** to life in two warm, funny scenes!",
              "Listen for how naturally each pattern adds color and humanity: Leo follows Mika's folding steps **`図のとおりに`** and pours care into the crane with **`早く元気になるようにと願いを込めて`**; Kenji-san's classic dad joke catches Leo red-handed **`分かったふりをしてる`**; and Mika praises Leo's Tokyo adaptation with **`まるで昔から住んでいるみたい`** and **`すっかり慣れた`**. Keep **`に慣れる`**'s strict particle **`に`** and **`まるで〜ようだ`**'s matched closing pair firmly in mind—both are classic JLPT N3 favorites!",
              "Before you fold your first paper crane alongside Leo, tuck away three tiny real-life details that elevate these five expressions from textbook Japanese to effortless everyday fluency. First, **`〜とおりに`** doesn't just follow physical instructions like recipes or diagrams—it also works beautifully for **fulfilled predictions and expectations**: **`思ったとおり`** ('just as I thought!'), **`予想どおり`** ('just as predicted!'), and **`言ったとおりになった`** ('it turned out just as you said!').",
              "Second, notice how **`〜を込めて`** turns into a super-graceful noun modifier as **`〜を込めた + N`** (`感謝を込めたメッセージ` — 'a message filled with gratitude', `心を込めたおもてなし` — 'heartfelt hospitality')—something you'll spot on Japanese gift cards, greeting letters, and café menus everywhere! Third, watch how **`〜ふりをする`** also pops up in polite social diplomacy (`気づかないふりをする` — 'pretend not to notice' to spare someone embarrassment) as well as comedy. Pair all five with **`に慣れる`** (`もうすっかり慣れました！` — 'I'm completely used to it by now!') and your everyday Japanese sounds warm, vivid, and deeply human!",
              "And remember one quick listening trick on **`〜に慣れる`** vs. **`〜に慣れている`**! When you're describing the *process* of adapting over time, pair **`慣れる`** with **`〜てきた`** (`日本の生活にだいぶ慣れてきた` — 'I've gradually gotten pretty used to life in Japan'). Once you've completely adapted and want to state that steady comfort as a current fact, use **`〜に慣れている`** (`満員電車にはもう慣れています` — 'I'm already used to packed trains!'). Add in **`まるで〜ようだ`** for colorful storytelling and **`とおりに / どおりに`** for following instructions to the letter, and every single manner expression in Lesson 105 will feel second nature!",
              "One more fun cultural touch before you step into Scene 1: in Japan, folding paper cranes (**`折り鶴`**) with heartfelt wishes (**`願いを込めて`**) is one of the warmest, most timeless ways to cheer on a friend who is recovering from an illness or facing a big challenge. Watch Leo test both his origami skills and his poker face when Kenji-san unleashes a classic Shōwa-era dad joke right across the café counter—and notice how **`とおりに`**, **`を込めて`**, **`ふりをする`**, **`まるで〜ようだ`**, and **`に慣れる`** blend effortlessly into real everyday Japanese conversation from the very first line! Pay special attention to how naturally Leo and Mika switch between polite warmth, playful teasing, and genuine encouragement as the golden paper crane finally takes shape right beside their coffee cups—proving how much color these five everyday expressions bring to real Tokyo life.",
            ],
          },
          {
            type: "scene",
            title: "Folding With Heart",
            location: "Kissaten Kohaku · Tuesday 6:45 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うーん、図のとおりに折ったはずなのに、なぜか鶴じゃなくて不思議な三角形になったよ……。",
                markup:
                  "うーん、{図|ず}のとおりに{折|お}ったはずなのに、なぜか{鶴|つる}じゃなくて{不思議|ふしぎ}な{三角形|さんかっけい}になったよ……。",
                en: "Hmm, I was sure I folded it exactly as the diagram showed, yet somehow instead of a crane it turned into a mysterious triangle…",
              },
              {
                speaker: "Mika",
                jp: "あはは、角を逆向きに折っちゃったね！ほら、私の手の動きのとおりにゆっくりやってみて。佐藤さんの回復への願いを込めてね。",
                markup:
                  "あはは、{角|かど}を{逆向|ぎゃくむ}きに{折|お}っちゃったね！ほら、{私|わたし}の{手|て}の{動|うご}きのとおりにゆっくりやってみて。{佐藤|さとう}さんの{回復|かいふく}への{願|ねが}いを{込|こ}めてね。",
                en: "Ahaha, you folded the corner the opposite way! Here, try doing it slowly just like my hand movements—putting your wish for Sato-san's recovery into it.",
              },
              {
                speaker: "Leo",
                jp: "おおっ、今度は予定どおりきれいな翼ができた！まるで今にも飛び立ちそうだね！",
                markup:
                  "おおっ、{今度|こんど}は{予定|よてい}どおりきれいな{翼|つばさ}ができた！まるで{今|いま}にも{飛|と}び{立|た}ちそうだね！",
                en: "Whoa, this time neat wings turned out right on schedule! It looks just as if it's about to take flight any second!",
              },
            ],
            punchline: "On his third try, Leo's golden paper crane stood proudly beside his coffee saucer.",
          },
          {
            type: "scene",
            title: "Caught Pretending to Get the Dad Joke",
            location: "Kohaku Counter · 7:10 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっ、見事な鶴だね！『つる』っと滑らないように気をつけて持って帰りなさい……なんちゃって。",
                markup:
                  "おっ、{見事|みごと}な{鶴|つる}だね！『つる』っと{滑|すべ}らないように{気|き}をつけて{持|も}って{帰|かえ}りなさい……なんちゃって。",
                en: "Ooh, what a splendid crane (tsuru)! Be careful not to slip 'tsuru-tto' on the way home… just kidding!",
              },
              {
                speaker: "Leo",
                jp: "あ、あははは！なるほど、上手いですね！",
                markup: "あ、あははは！なるほど、{上手|うま}いですね！",
                en: "Ah, ahahaha! I see, that's clever!",
              },
              {
                speaker: "Mika",
                jp: "ちょっとレオ君、今ゼッタイ分かったふりしたでしょ！まあ、日本のダジャレのリアクションにはすっかり慣れたみたいだけどね！",
                markup:
                  "ちょっとレオ{君|くん}、{今|いま}ゼッタイ{分|わ}かったふりしたでしょ！まあ、{日本|にほん}のダジャレのリアクションにはすっかり{慣|な}れたみたいだけどね！",
                en: "Hey Leo, you totally just pretended to understand that! Well, you do seem completely used to reacting to Japanese dad jokes by now!",
              },
            ],
            punchline:
              "Once Mika explained tsuru (crane) vs. tsurutto (slippery), Leo laughed twice as hard—for real this time.",
          },
          {
            type: "pitfall",
            title: "Use Particle に (Never を!) With 慣れる!",
            wrong: {
              jp: "日本の生活をようやく慣れました。",
              markup: "{日本|にほん}の{生活|せいかつ}をようやく{慣|な}れました。",
              literal: "慣れる is intransitive and ALWAYS marks its target with に.",
            },
            right: {
              jp: "日本の生活にようやく慣れました。",
              markup: "{日本|にほん}の{生活|せいかつ}にようやく{慣|な}れました。",
              en: "I finally got used to life in Japan.",
            },
            explanation: "Always say Nに慣れる ('get used to N'): 日本の生活に慣れる, 敬語に慣れる, 通勤に慣れる!",
          },
          {
            type: "pitfall",
            title: "Always Close まるで With ようだ / みたいだ / そうだ!",
            wrong: {
              jp: "今日は暖かくて、まるで春だ。",
              markup: "{今日|きょう}は{暖|あたた}かくて、まるで{春|はる}だ。",
              literal: "まるで requires a simile ending (ようだ / みたいだ) to complete the comparison.",
            },
            right: {
              jp: "今日は暖かくて、まるで春のようだ。",
              markup: "{今日|きょう}は{暖|あたた}かくて、まるで{春|はる}のようだ。",
              en: "Today is so warm, it's just like spring!",
            },
            explanation:
              "まるで is a concord adverb that pairs with 〜ようだ, 〜みたいだ, or 〜そうだ ('just like / as if').",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜とおりに／どおりに",
        reading: "〜とおりに／どおりに",
        meaning: "just as ~ / according to ~",
        note: "図のとおりに / 予定どおりに",
      },
      {
        word: "〜を込めて",
        reading: "〜をこめて",
        meaning: "filled with [heart/gratitude/wishes]",
        note: "感謝の気持ちを込めて, 心を込めて",
      },
      {
        word: "〜ふりをする",
        reading: "〜ふりをする",
        meaning: "to pretend to ~ / act as if ~",
        note: "寝たふり, 分かったふり, 平気なふり",
      },
      {
        word: "まるで〜ようだ",
        reading: "まるで〜ようだ",
        meaning: "just like ~ / as if ~",
        note: "Pairs with ようだ / みたいだ / そうだ",
      },
      {
        word: "〜に慣れる",
        reading: "〜になれる",
        meaning: "to get used to ~ (takes に!)",
        note: "日本の生活に慣れる",
      },
      {
        word: "千羽鶴",
        reading: "せんばづる",
        meaning: "a thousand folded paper cranes",
        note: "Symbol of get-well wishes & peace",
      },
      { word: "見事（な）", reading: "みごと", meaning: "splendid / impressive / superb", note: "見事な鶴" },
      { word: "ダジャレ", reading: "ダジャレ", meaning: "pun / dad joke / wordplay", note: "日本のダジャレ文化" },
      { word: "翼", reading: "つばさ", meaning: "wings", note: "きれいな翼" },
    ],
    miniChecks: [
      {
        id: "n3-l105-q1",
        prompt: "Choose the natural completion: 「母の誕生日に、感謝の気持ち（　　）ケーキを焼いた。」",
        choices: ["を込めて", "のとおりに", "のふりをして", "に慣れて"],
        answerIndex: 0,
        explanation: "Pouring gratitude into baking a cake uses [emotion noun] + を込めて.",
      },
      {
        id: "n3-l105-q2",
        prompt: "Which phrase correctly uses どおり (voiced) directly on a noun?",
        choices: ["計画どおりに進んだ", "計画のどおりに進んだ", "計画たどおりに進んだ", "計画などおりに進んだ"],
        answerIndex: 0,
        explanation: "Without の, とおり voices to どおり directly after a noun: 計画どおり (or 計画のとおり with の).",
      },
      {
        id: "n3-l105-q3",
        prompt: "Fill the blank: 「眠くないのに、恥ずかしくて（　　）ふりをした。」",
        choices: ["寝た", "寝て", "寝ます", "寝よう"],
        answerIndex: 0,
        explanation: "ふりをする attaches to plain forms: 寝たふりをする ('pretend to be asleep').",
      },
      {
        id: "n3-l105-q4",
        prompt: "Pick the grammatically correct sentence with 慣れる:",
        choices: [
          "新しい職場をすぐ慣れました。",
          "新しい職場にすぐ慣れました。",
          "新しい職場ですぐ慣れました。",
          "新しい職場がすぐ慣れました。",
        ],
        answerIndex: 1,
        explanation: "慣れる always marks what you get used to with particle に: 新しい職場に慣れる.",
      },
    ],
    takeaway:
      "Express exact manner and rich imagery at N3: match models with 〜とおりに / 〜どおりに, pour feeling into actions with 〜を込めて, paint vivid similes with まるで〜ようだ, act playful with 〜ふりをする, and track adaptation with 〜に慣れる.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N3 emotion & daily-habit nouns",
        reason: "Reinforce 感謝, 願い, 見事, and ダジャレ.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect とおりに, ふりをする & まるで〜ようだ",
        reason: "See how noun modifiers and concord adverbs work smoothly in full sentences.",
      },
    ],
  },

  "tendencies-darake-gachi-ppoi": {
    slug: "tendencies-darake-gachi-ppoi",
    hook: {
      setting: "Sunday evening · Returning to Kichijōji after a muddy Mt. Takao rain hike",
      text: "Leo steps off the Keio Line train looking like a swamp explorer: his sneakers are **covered in mud** (**`泥だらけ`**), his throat feels **a touch of a cold** (**`風邪気味`**), and when he opens his notebook to review kanji, Mika laughs—it's **riddled with mistakes** (**`間違いだらけ`**) and **childish doodles** (**`子どもっぽい`**), because lately he's been **prone to skipping** his evening review (**`さぼりがち`**)! Welcome to JLPT N3's five most expressive suffixes: **`だらけ`**, **`がち`**, **`気味`**, **`っぽい`**, and **`的`**!",
    },
    sections: [
      {
        id: "darake-messy-abundance",
        heading: "1. Covered In / Riddled With (Undesirable!): N + だらけ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap **`だらけ`** directly onto a noun to say **'covered in / full of / riddled with [something messy, undesirable, or overwhelming]'**! Picture muddy boots (**`泥だらけ`**), a typo-packed draft (**`間違いだらけ`**), a dusty attic (**`ほこりだらけ`**), or a battle-scarred suitcase (**`傷だらけ`**).",
              "Remember the golden rule for **`だらけ`**: it almost ALWAYS carries a **negative, messy, or exasperated nuance**! Never praise a delicious cake as `イチゴだらけのケーキ` (that sounds like an unappetizing strawberry avalanche—use `イチゴたっぷりのケーキ` instead!). Before a noun, **`だらけ`** takes **`の`** (`間違いだらけのレポート`).",
            ],
          },
          {
            type: "examples",
            title: "Messy Abundance With N + だらけ",
            items: [
              {
                jp: "急いで書いたので、このレポートは誤字だらけになってしまった。",
                markup: "{急|いそ}いで{書|か}いたので、このレポートは{誤字|ごじ}だらけになってしまった。",
                en: "Because I wrote it in a hurry, this report ended up riddled with typos.",
                literal: "Hurrying wrote-so, this report typos-riddled-with became-regrettably.",
              },
              {
                jp: "雨の中でサッカーをして、ユニフォームが泥だらけになった。",
                markup: "{雨|あめ}の{中|なか}でサッカーをして、ユニフォームが{泥|どろ}だらけになった。",
                en: "Playing soccer in the rain, my uniform got completely covered in mud.",
                literal: "Rain-of inside-in soccer doing, uniform mud-covered became.",
              },
            ],
          },
        ],
      },
      {
        id: "gachi-vs-gimi",
        heading: "2. Repeated Habits (〜がち) vs. Slight Touch Right Now (〜気味)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Learners LOVE mixing up **`〜がち`** and **`〜気味`** (`ぎみ`) because both attach to **verb `ます`-stems and nouns**—yet their time frames are crystal clear!",
              "• **`V(ます-stem) / N + がち`** ('prone to / tends to [repeated undesirable habit or pattern]'): describes a **recurring tendency over time**! **`一人暮らしだと野菜が不足しがちだ`** ('Living alone, you tend to run short on vegetables'), **`冬は曇りがちの天気が続く`** ('In winter, cloudy-leaning weather continues'), **`病気になりがち`** ('prone to getting sick'), **`忘れがち`** ('prone to forgetting'). Before a noun, it takes **`な`** or **`の`** (`休みがちな生徒`).\n• **`V(ます-stem) / N + 気味`** ('a slight touch of / feeling slightly [right now]'): describes a **mild, current symptom or slight lean happening right now**! **`ちょっと風邪気味だ`** ('I've got a slight touch of a cold'), **`最近少し太り気味だ`** ('Lately I'm leaning a tiny bit heavier'), **`緊張気味`** ('slightly tense'), **`疲れ気味`** ('feeling a touch tired').",
              "Easy memory hook: **`がち` = repeated habit/pattern; `気味` = slight feeling/touch right now!**",
            ],
          },
          {
            type: "examples",
            title: "Recurring Tendencies (がち) vs. Slight Symptoms (気味)",
            items: [
              {
                jp: "忙しいと、つい睡眠時間を削ってしまいがちだ。",
                markup: "{忙|いそが}しいと、つい{睡眠時間|すいみんじかん}を{削|けず}ってしまいがちだ。",
                en: "When I'm busy, I tend to end up cutting back on sleep time.",
                literal: "Busy-when, inadvertently sleep-time shave-off-regrettably-prone-is.",
              },
              {
                jp: "今朝からのどが痛くて、少し風邪気味みたいだ。",
                markup: "{今朝|けさ}からのどが{痛|いた}くて、{少|すこ}し{風邪気味|かぜぎみ}みたいだ。",
                en: "My throat has hurt since this morning, so it looks like I have a touch of a cold.",
                literal: "This-morning-from throat hurts-and, a-little cold-touch seems.",
              },
            ],
          },
        ],
      },
      {
        id: "ppoi-and-teki",
        heading: "3. Casual '-ish' (〜っぽい) & Polished '-like / -ic' (〜的)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Complete your five-suffix power kit with two instant adjective-makers:",
              "• **`N / V(ます-stem) / い-adj(stem) + っぽい`** ('-ish / seems like / prone to') turns words into **い-adjectives** (`子どもっぽい` 'childish', `大人っぽい` 'mature/grown-up-looking', `白っぽい` 'whitish', `水っぽい` 'watery', `怒りっぽい` 'quick to get angry', `忘れっぽい` 'forgetful'). Super lively in everyday speech!\n• **`N + 的（な）`** (`てき` — '-ic / -al / -like') turns abstract nouns (especially two-kanji kango!) into **な-adjectives** (`現実的` 'realistic', `具体的` 'concrete/specific', `伝統的` 'traditional', `国際的` 'international', `個人的に` 'personally'). One suffix instantly multiplies your JLPT N3 adjective vocabulary by hundreds!",
            ],
          },
          {
            type: "examples",
            title: "Playful -ish (っぽい) & Crisp -al/-ic (的)",
            items: [
              {
                jp: "新しいコートを着ると、いつもより少し大人っぽく見えるね。",
                markup: "{新|あたら}しいコートを{着|き}ると、いつもより{少|すこ}し{大人|おとな}っぽく{見|み}えるね。",
                en: "When you wear that new coat, you look a bit more grown-up than usual!",
                literal: "New coat wear-when, usual-than a-little adult-ish look-do.",
              },
              {
                jp: "もう少し具体的な例を挙げて説明していただけますか。",
                markup: "もう{少|すこ}し{具体的|ぐたいてき}な{例|れい}を{挙|あ}げて{説明|せつめい}していただけますか。",
                en: "Could you please explain by giving a slightly more concrete example?",
                literal: "A-bit-more concrete-na example raising explain-for-me-could-you?",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Suffixes, Five Exact Flavors",
            body: "だらけ = covered in messy stuff (泥だらけ). がち = repeated bad tendency (忘れがち). 気味 = slight touch right now (風邪気味). っぽい = casual '-ish' い-adj (大人っぽい). 的 = formal '-ic/-al' な-adj (具体的).",
          },
        ],
      },
      {
        id: "mt-takao-hike-scene",
        heading: "4. Story Time: Post-Hike Mud, Ginger Tea & Realistic Plans",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dry off at Kissaten Kohaku after a rainy Mt. Takao hike as Leo, Mika, and Kenji-san bounce **`だらけ`**, **`がち`**, **`気味`**, **`っぽい`**, and **`的`** back and forth over steaming ginger tea!",
              "Watch how naturally each suffix snaps onto everyday nouns and verb stems: Leo's hiking boots earn **`泥だらけ`**; his scratchy throat gets **`風邪気味`** (current mild symptom) while his weekday desk routine gets **`運動不足になりがち`** (recurring habit); Mika teases his **`子どもっぽい`** hiking gear and **`間違いだらけ`** kanji notebook; and Kenji-san serves up warm, **`現実的`** ('realistic') advice with honey-ginger tea. Once you learn these five suffixes, you can decode dozens of new N3 words on sight without even opening a dictionary!",
              "Let's also nail one super-subtle three-way contrast that shows up again and again on JLPT N3 grammar tests: **`忘れがち`** vs. **`忘れ気味`** vs. **`忘れっぽい`**! Look at how each suffix shifts the exact spotlight on the very same verb stem (`忘れ`):\n• **`忘れがち`** = a **recurring situational pattern** ('When you get busy, you tend to forget deadlines' — `忙しいと締め切りを忘れがちだ`).\n• **`忘れ気味`** = a **mild, temporary state right now** ('Lately I've been feeling slightly forgetful about names' — `最近ちょっと名前を忘れ気味だ`).\n• **`忘れっぽい`** = a **built-in personality trait** ('I'm naturally a forgetful person!' — `僕は昔から忘れっぽい性格なんだ`).",
              "And don't underestimate the sheer power of **`〜的`** (`てき`) in formal Japanese! Simply snapping **`的`** onto everyday two-kanji nouns gives you an instant professional vocabulary: **`一般的`** ('general'), **`効果的`** ('effective'), **`積極的`** ('proactive'), **`科学的`** ('scientific'), and **`最終的`** ('final')—and adding **`に`** turns every single one into a sleek adverb (`個人的に`, `具体的に`, `最終的に`)!",
              "One final check before you step into Kissaten Kohaku to dry off with Leo and Mika: watch how **`〜っぽい`** also describes **subtle colors, flavors, and textures** in daily life! Saying **`白っぽいジャケット`** ('a whitish jacket'), **`黒っぽい服`** ('darkish clothes'), **`油っぽい料理`** ('oily/greasy food'), or **`水っぽいスープ`** ('watery soup') sounds 100% native and way more natural than stiff textbook phrases. Meanwhile, keep **`〜だらけ`** strictly for messy or unwanted piles (`ほこりだらけ`, `泥だらけ`, `間違いだらけ`), **`〜がち`** for recurring habits, and **`〜気味`** for mild current symptoms—five compact suffixes that immediately unlock hundreds of expressive intermediate words!",
              "Remember too how easily you can spot these suffixes on JLPT N3 vocabulary and grammar questions just by checking the **part of speech** right after them: **`〜だらけの + N`** (`間違いだらけの答案`), **`〜がちな + N`** (`休みがちな生徒`), **`〜気味だ / 〜気味の + N`** (`風邪気味だ`), **`〜っぽい + N`** (`子どもっぽい行動` — no `な`!), and **`〜的な + N`** (`具体的な計画`). Keep those five endings crystal-clear in your head and you'll breeze past every single suffix question on sight!",
              "Even better, once you recognize how productive these five suffixes are, you can read Japanese manga, essays, and daily social media posts with far less dictionary lookup—instantly sensing whether a writer is complaining about messy abundance (`だらけ`), noting a recurring habit (`がち`), checking in on a mild feeling (`気味`), teasing a playful trait (`っぽい`), or framing a crisp abstract concept (`的`). Now step inside Kissaten Kohaku, grab a warm mug of honey-ginger tea, and dry off with Leo and Mika after their rainy Mt. Takao adventure—spotting every single one of these five expressive suffixes in real action as Kenji-san serves up both hot tea and practical study wisdom that will stick with you long after the rain clears!",
            ],
          },
          {
            type: "scene",
            title: "Returning From Rainy Mt. Takao",
            location: "Kissaten Kohaku Entrance · Sunday 5:30 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ただいま戻りました！高尾山で急に雨に降られて、スニーカーが泥だらけになっちゃいました……。",
                markup:
                  "ただいま{戻|もど}りました！{高尾山|たかおさん}で{急|きゅう}に{雨|あめ}に{降|ふ}られて、スニーカーが{泥|どろ}だらけになっちゃいました……。",
                en: "We're back! We got caught in sudden rain on Mt. Takao, and my sneakers ended up covered in mud…",
              },
              {
                speaker: "Kenji-san",
                jp: "おやまあ、お疲れさま！レオ君、ちょっとくしゃみが出ていて風邪気味じゃないかい？今すぐ温かい生姜紅茶を淹れてあげよう。",
                markup:
                  "おやまあ、お{疲|つか}れさま！レオ{君|くん}、ちょっとくしゃみが{出|で}ていて{風邪気味|かぜぎみ}じゃないかい？{今|いま}すぐ{温|あたた}かい{生姜紅茶|しょうがこうちゃ}を{淹|い}れてあげよう。",
                en: "Oh my, good work out there! Leo, you're sneezing a bit—don't you have a touch of a cold? Let me brew you hot ginger tea right away.",
              },
              {
                speaker: "Mika",
                jp: "ありがとうございます！私も普段デスクワークで運動不足になりがちだから、今日は疲れ気味です……でも気持ちよかった！",
                markup:
                  "ありがとうございます！{私|わたし}も{普段|ふだん}デスクワークで{運動不足|うんどうぶそく}になりがちだから、{今日|きょう}は{疲|つか}れ{気味|ぎみ}です……でも{気持|きも}ちよかった！",
                en: "Thank you so much! Because I tend to get a lack of exercise from desk work normally, I'm feeling a touch tired today… still felt great though!",
              },
            ],
            punchline: "Kenji-san's honey-ginger tea immediately revived both muddy hikers.",
          },
          {
            type: "scene",
            title: "The Doodle-Filled Kanji Notebook",
            location: "Kohaku Counter · 5:50 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あ、そういえばレオ君の漢字ノート見せて！……わっ、間違いだらけの上に、余白に子どもっぽい猫の落書きがいっぱいあるじゃん！",
                markup:
                  "あ、そういえばレオ{君|くん}の{漢字|かんじ}ノート{見|み}せて！……わっ、{間違|まちが}いだらけの{上|うえ}に、{余白|よはく}に{子|こ}どもっぽい{猫|ねこ}の{落書|らくが}きがいっぱいあるじゃん！",
                en: "Oh, by the way, show me your kanji notebook! …Whoa, on top of being riddled with mistakes, the margins are full of childish cat doodles!",
              },
              {
                speaker: "Leo",
                jp: "あはは、だって最近忘れっぽくて、もちの絵を描くと覚えやすいんだもん！",
                markup:
                  "あはは、だって{最近|さいきん}{忘|わす}れっぽくて、もちの{絵|え}を{描|か}くと{覚|おぼ}えやすいんだもん！",
                en: "Ahaha, well lately I've been forgetful, and drawing Mochi helps me remember!",
              },
              {
                speaker: "Kenji-san",
                jp: "個人的にはすごくいい勉強法だと思うよ。無理な計画より、楽しく続けられる現実的な方法が一番さ。",
                markup:
                  "{個人的|こじんてき}にはすごくいい{勉強法|べんきょうほう}だと{思|おも}うよ。{無理|むり}な{計画|けいかく}より、{楽|たの}しく{続|つづ}けられる{現実的|げんじつてき}な{方法|ほうほう}が{一番|いちばん}さ。",
                en: "Personally, I think that's a great study method. More than an unrealistic plan, a realistic approach you can happily keep up is best.",
              },
            ],
            punchline: "Mochi inspected Leo's doodle of him, gave one dignified blink, and approved.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜だらけ for Pleasant, Desirable Abundance!",
            wrong: {
              jp: "このパフェはフルーツだらけで、とても美味しそうだ！",
              markup: "このパフェはフルーツだらけで、とても{美味|おい}しそうだ！",
              literal: "だらけ makes the fruit sound messy or unpleasant.",
            },
            right: {
              jp: "このパフェはフルーツたっぷりで、とても美味しそうだ！",
              markup: "このパフェはフルーツたっぷりで、とても{美味|おい}しそうだ！",
              en: "This parfait is packed with fruit and looks super delicious!",
            },
            explanation:
              "Reserve 〜だらけ for messy, negative, or unwanted things (泥だらけ, ゴミだらけ, 間違いだらけ, 傷だらけ). For delicious abundance, use たっぷり or いっぱい!",
          },
          {
            type: "pitfall",
            title: "Remember 〜っぽい Conjugates as an い-Adjective, While 〜的 Is a な-Adjective!",
            wrong: {
              jp: "子どもっぽいな服を着ている。／ 具体的い意見を言った。",
              markup:
                "{子|こ}どもっぽいな{服|ふく}を{着|き}ている。／ {具体的|ぐたいてき}い{意見|いけん}を{言|い}った。",
              literal: "Swapping い-adj and な-adj endings breaks both suffixes.",
            },
            right: {
              jp: "子どもっぽい服を着ている。／ 具体的な意見を言った。",
              markup: "{子|こ}どもっぽい{服|ふく}を{着|き}ている。／ {具体的|ぐたいてき}な{意見|いけん}を{言|い}った。",
              en: "They're wearing childish clothes. / They gave a concrete opinion.",
            },
            explanation:
              "〜っぽい behaves like an い-adjective (大人っぽい服, 大人っぽく見える). 〜的 behaves like a な-adjective (具体的な意見, 個人的に).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜だらけ",
        reading: "〜だらけ",
        meaning: "covered in / riddled with (messy/negative)",
        note: "泥だらけ, 間違いだらけ, 傷だらけ",
      },
      {
        word: "〜がち",
        reading: "〜がち",
        meaning: "prone to / tends to (recurring negative habit)",
        note: "忘れがち, 遅れがち, 不足しがち",
      },
      {
        word: "〜気味",
        reading: "〜ぎみ",
        meaning: "a slight touch of / feeling slightly (right now)",
        note: "風邪気味, 疲れ気味, 緊張気味",
      },
      {
        word: "〜っぽい",
        reading: "〜っぽい",
        meaning: "-ish / seems like / prone to (い-adjective!)",
        note: "子どもっぽい, 大人っぽい, 忘れっぽい",
      },
      {
        word: "〜的（な）",
        reading: "〜てき",
        meaning: "-ic / -al / -like (な-adjective!)",
        note: "現実的, 具体的, 個人的に",
      },
      { word: "誤字", reading: "ごじ", meaning: "typo / wrong character", note: "誤字だらけ" },
      { word: "運動不足", reading: "うんどうぶそく", meaning: "lack of exercise", note: "運動不足になりがち" },
      { word: "余白", reading: "よはく", meaning: "margin / blank space (on a page)", note: "ノートの余白" },
      { word: "落書き", reading: "らくがき", meaning: "doodle / scribble / graffiti", note: "猫の落書き" },
    ],
    miniChecks: [
      {
        id: "n3-l106-q1",
        prompt: "Choose the right suffix: 「最近残業が多くて、ちょっと疲れ（　　）なんだ。」",
        choices: ["だらけ", "気味", "的", "っぽい"],
        answerIndex: 1,
        explanation: "Feeling a slight current symptom of fatigue right now takes V(ます-stem) + 気味 (疲れ気味).",
      },
      {
        id: "n3-l106-q2",
        prompt:
          "Fill the blank: 「梅雨の時期は雨の日が多く、洗濯物が乾きにくくて部屋が湿気（　　）になる。」 / or better: 「この古い本はシミ（　　）だ。」",
        choices: ["だらけ", "がち", "気味", "的"],
        answerIndex: 0,
        explanation: "Covered/riddled with stains (シミだらけ) uses N + だらけ.",
      },
      {
        id: "n3-l106-q3",
        prompt: "Which sentence uses 〜がち naturally?",
        choices: [
          "冬になると、どうしても運動不足になりがちだ。",
          "このケーキはいちごがちで美味しい。",
          "彼はとても現実がちだ。",
          "昨日一回だけ遅刻しがちだった。",
        ],
        answerIndex: 0,
        explanation:
          "〜がち expresses a recurring, typically undesirable tendency over time ('tend to become short on exercise in winter').",
      },
      {
        id: "n3-l106-q4",
        prompt: "Choose the grammatically correct pair:",
        choices: [
          "大人っぽい雰囲気 ／ 伝統的な建物",
          "大人っぽいな雰囲気 ／ 伝統的建物",
          "大人っぽいの雰囲気 ／ 伝統的い建物",
          "大人っぽく雰囲気 ／ 伝統的に建物",
        ],
        answerIndex: 0,
        explanation: "〜っぽい is an い-adjective (大人っぽい雰囲気) and 〜的 is a な-adjective (伝統的な建物).",
      },
    ],
    takeaway:
      "Expand your expressive N3 vocabulary overnight with five high-power suffixes: 〜だらけ for messy abundance, 〜がち for recurring habits, 〜気味 for slight current symptoms, 〜っぽい for casual '-ish' い-adjectives, and 〜的 for crisp '-ic/-al' な-adjectives.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 〜的 and 〜がち compounds",
        reason: "Lock in high-frequency words like 具体的, 現実的, 伝統的, and 運動不足.",
      },
      {
        file: "kanji-kuizu.html",
        name: "漢字クイズ · Kanji Quiz",
        action: "Practice kanji in 気味・的・誤字・余白",
        reason: "Spot these common N3 suffix kanji instantly in reading passages.",
      },
    ],
  },

  "suitability-muke-muki-ppanashi": {
    slug: "suitability-muke-muki-ppanashi",
    hook: {
      setting: "Thursday evening · Bookstore shelf-browsing, followed by a gentle roommate lecture at Leo's apartment",
      text: "At Kichijōji Bookshop, Leo picks up a textbook **designed specifically for beginners** (**`初心者向けの教科書`**), then spots a quiet corner café **naturally suited for studying** (**`勉強向きのカフェ`**). Later at his apartment, Mika spots the refrigerator door **left wide open** (**`開けっぱなし`**) and sighs: 'You leave the lights on (**`つけっぱなし`**) and do **nothing but play games** (**`ゲームをしてばかりいる`**)!' Four razor-sharp JLPT N3 distinctions—**`向け`** vs. **`向き`**, **`っぱなし`**, and **`ばかりで / てばかりいる`**—in one hilarious evening!",
    },
    sections: [
      {
        id: "muke-vs-muki",
        heading: "1. Designed For (〜向け) vs. Naturally Suited For (〜向き)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One single vowel separates **`〜向け`** (`むけ`) and **`〜向き`** (`むき`), making them one of the most famous JLPT N3 exam traps! Yet once you see the difference, you will NEVER mix them up again:",
              "• **`N + 向け（の + N）`** = **INTENTIONALLY created, designed, or targeted for [audience]**! Someone *made it specifically with that audience in mind*: **`初心者向けのテキスト`** ('a textbook written for beginners'), **`子ども向けのアニメ`** ('anime made for kids'), **`外国人向けのガイドブック`** ('a guidebook created for foreign visitors').\n• **`N + 向き（の + N）`** = **NATURALLY suitable or well-fitted for [person/purpose]**—even if it wasn't originally manufactured for them! **`この部屋は一人暮らし向きだ`** ('This room is well-suited for living alone'), **`この仕事は几帳面な人向きだ`** ('This job suits meticulous people'), **`夏向きの涼しい素材`** ('cool fabric suitable for summer').",
              "Quick 1-second test: ask **'Was it intentionally MADE for X?'** → **`向け`**! **'Does it just happen to SUIT X well?'** → **`向き`**!",
            ],
          },
          {
            type: "examples",
            title: "Intended Audience (向け) vs. Natural Fit (向き)",
            items: [
              {
                jp: "このウェブサイトは、日本語学習者向けに分かりやすく作られている。",
                markup:
                  "このウェブサイトは、{日本語学習者向|にほんごがくしゅうしゃむ}けに{分|わ}かりやすく{作|つく}られている。",
                en: "This website is built clearly, specifically aimed at Japanese learners.",
                literal: "This website, Japanese-learners-aimed-at clearly is-made.",
              },
              {
                jp: "このカフェは静かでコンセントもあるので、パソコン作業向きだ。",
                markup: "このカフェは{静|しず}かでコンセントもあるので、パソコン{作業向|さぎょうむ}きだ。",
                en: "Because this café is quiet and has power outlets, it's well-suited for laptop work.",
                literal: "This café quiet-and outlets-also exist-so, PC-work-suitable-is.",
              },
            ],
          },
        ],
      },
      {
        id: "ppanashi-left-unchecked",
        heading: "2. Left On / Left Undone: V(ます-stem) + っぱなし",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone starts an action and **carelessly leaves it in that state**—never turning it off, closing it, or putting it away—Japanese snaps **`っぱなし`** directly onto the **verb `ます`-stem**! **`電気をつけっぱなしにする`** ('leave the lights on'), **`窓を開けっぱなしにする`** ('leave the window wide open'), **`水道の水を出しっぱなしにする`** ('leave the faucet running'), **`本を机に置きっぱなしにする`** ('leave books sitting out on the desk').",
              "Bonus second nuance: **`っぱなし`** also describes **being stuck in one continuous posture** for ages (`通勤電車で一時間ずっと立ちっぱなしだった` — 'I was stuck standing the whole hour on the commuter train!'). Either way, it almost always carries a hint of **annoyance, carelessness, or fatigue**!",
            ],
          },
          {
            type: "examples",
            title: "Carelessly Left On & Endless Postures With 〜っぱなし",
            items: [
              {
                jp: "テレビをつけっぱなしにしたまま、ソファで眠ってしまった。",
                markup: "テレビをつけっぱなしにしたまま、ソファで{眠|ねむ}ってしまった。",
                en: "I fell asleep on the sofa while leaving the TV on.",
                literal: "TV leave-on-state-as, sofa-on fell-asleep-regrettably.",
              },
              {
                jp: "今日はイベント会場で朝からずっと立ちっぱなしで、足がパンパンだ。",
                markup:
                  "{今日|きょう}はイベント{会場|かいじょう}で{朝|あさ}からずっと{立|た}ちっぱなしで、{足|あし}がパンパンだ。",
                en: "Today I was stuck standing nonstop at the event venue since morning, so my legs are completely sore.",
                literal: "Today event-venue-at morning-from continuously stand-left-in-state, legs swollen-tired-are.",
              },
            ],
          },
        ],
      },
      {
        id: "tebakari-and-bakaride",
        heading: "3. 'Doing Nothing But…': 〜てばかりいる and 〜ばかりで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to gently (or not-so-gently!) complain that someone **does nothing but X all day**—neglecting what they *should* be doing—snap **`ばかりいる`** onto the **`て`-form**: **`Vて + ばかりいる`**! **`スマホを見てばかりいないで、少し目を休めなよ`** ('Don't do nothing but stare at your phone—rest your eyes a bit!'), **`文句を言ってばかりいても何も変わらない`** ('Even if you do nothing but complain, nothing will change').",
              "Similarly, **`N + ばかりで`** or **`Vて + ばかりで`** highlights an **unbalanced, one-sided situation** ('nothing but X, and no Y!'): **`甘いものばかり食べていては体に悪い`** ('Eating nothing but sweets is bad for your health'), **`最近は仕事ばかりで、全然遊べていない`** ('Lately it's been nothing but work, and I haven't been able to hang out at all').",
            ],
          },
          {
            type: "examples",
            title: "Complaining About One-Sided Habits With 〜てばかりいる",
            items: [
              {
                jp: "休みの日は家でゴロゴロしてばかりいないで、たまには散歩に行こうよ。",
                markup:
                  "{休|やす}みの{日|ひ}は{家|いえ}でゴロゴロしてばかりいないで、たまには{散歩|さんぽ}に{行|い}こうよ。",
                en: "On days off, don't do nothing but laze around at home—let's go for a walk once in a while!",
                literal: "Day-off home-at lazing-around-only-being-not, occasionally walk-to let's-go.",
              },
              {
                jp: "失敗を恐れてばかりいては、新しいチャンスをつかめない。",
                markup: "{失敗|しっぱい}を{恐|おそ}れてばかりいては、{新|あたら}しいチャンスをつかめない。",
                en: "If you do nothing but fear failure, you can't grab new opportunities.",
                literal: "Failure fearing-only-being-if, new chance cannot-grasp.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "向け vs. 向き Instant Memory Trick",
            body: "向け (muke) = aimed AT someone (like 向ける, transitive: a creator aimed it at beginners → 初心者向け). 向き (muki) = naturally faces/suits something (like 向く, intransitive: it suits studying → 勉強向き)!",
          },
        ],
      },
      {
        id: "bookstore-and-fridge-scene",
        heading: "4. Story Time: The Beginner's Guide & The Open Fridge Door",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo and Mika from Kichijōji Bookshop back to Leo's apartment—watching **`向け`**, **`向き`**, **`っぱなし`**, and **`てばかりいる`** turn an ordinary Thursday evening into a hilarious N3 masterclass!",
              "Listen closely for the exact contrast between **`向け`** and **`向き`** in Scene 1: the bookstore display features a guide **explicitly written for** travelers (`旅行者向けのガイドブック`), while the quiet neighborhood café is **naturally well-suited for** long reading sessions (`読書向きの喫茶店`). Then in Scene 2, Mika catches Leo red-handed with **`開けっぱなし`**, **`つけっぱなし`**, and **`ゲームをしてばかりいる`**—the exact everyday phrases every Japanese roommate, parent, or partner uses! Master that clean transitive/intransitive link (`向ける → 向け`, `向く → 向き`) and you'll ace this pair for life.",
              "Before you step into Kichijōji Bookshop with Leo and Mika, lock in two extra exam-ready nuances that make all four patterns rock-solid. First, notice how **`〜向け`** can also take **`に`** adverbially (`子ども向けに書かれた本` — 'a book written for children') or **`の`** before a noun (`初心者向けの講座` — 'a course aimed at beginners'), whereas **`〜向き`** often ends a sentence directly as a predicate (`この料理は夏向きだ` — 'This dish is well-suited for summer!') or modifies a noun with **`の`** (`一人暮らし向きの部屋`).",
              "Second, watch the tiny grammar difference between **`〜っぱなし`** and N4's **`〜たまま`**! Both describe a state left unchanged (`窓を開けたまま寝た` vs. `窓を開けっぱなしにして寝た`), yet **`〜たまま`** is completely neutral (you can happily say `靴を履いたまま入れます` — 'You may enter with your shoes on'), whereas **`〜っぱなし`** almost always carries **carelessness, neglect, or exasperation**—which is why Mika instantly drops **`開けっぱなし`** and **`つけっぱなし`** the moment Leo's fridge starts beeping!",
              "Finally, keep an ear out for how **`〜てばかりいる`** pairs naturally with gentle advice or warning endings like **`〜ないで`** ('don't just keep doing X!') and **`〜てはだめだ / よくない`** ('it's no good if you do nothing but X!'). Whether you're browsing Kichijōji Bookshop for a **`初心者向け`** textbook, hunting for a **`勉強向き`** quiet café, scolding someone for leaving the lights **`つけっぱなし`**, or teasing a friend who is **`ゲームをしてばかりいる`**, these four N3 tools give your everyday Japanese real wit, precision, and polish!",
              "Here is one more quick shopping-in-Japan hack: the next time you walk into a Japanese bookstore, electronics shop, or clothing store, scan the shelf labels and you will spot **`〜向け`** (`初心者向け`, `学生向け`, `ファミリー向け`) and **`〜向き`** (`夏向き`, `一人暮らし向き`, `プレゼント向き`) everywhere! Seeing them in the wild confirms the exact same rule: **`向け`** is who the product was designed for, and **`向き`** is what the product naturally fits best—while **`〜っぱなし`** and **`〜てばかりいる`** capture the hilarious everyday habits of roommates everywhere. Enjoy both scenes below as Leo browses Kichijōji Bookshop for his next great read and then faces Mika's gentle, laughing kitchen inspection back at his apartment—where every single one of today's four N3 patterns lands right on cue with unmistakable everyday charm, natural rhythm, and great comedic timing from start to finish! You will recognize these exact phrases across real Japanese shops and homes every single week.",
            ],
          },
          {
            type: "scene",
            title: "Browsing Kichijōji Bookshop",
            location: "Kichijōji Bookshop · Thursday 6:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "おっ、見てよミカさん！この本、外国人向けに日本のマナーをマンガで解説してるんだって。すごく読みやすそう！",
                markup:
                  "おっ、{見|み}てよミカさん！この{本|ほん}、{外国人向|がいこくじんむ}けに{日本|にほん}のマナーをマンガで{解説|かいせつ}してるんだって。すごく{読|よ}みやすそう！",
                en: "Ooh, look Mika! This book explains Japanese etiquette in manga, aimed specifically at foreign readers. It looks super easy to read!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ、イラストも可愛いね！あ、その隣の小説は？休日のリラックス読書向きって帯に書いてあるよ。",
                markup:
                  "ほんとだ、イラストも{可愛|かわい}いね！あ、その{隣|となり}の{小説|しょうせつ}は？{休日|きゅうじつ}のリラックス{読書向|どくしょむ}きって{帯|おび}に{書|か}いてあるよ。",
                en: "Seriously, the illustrations are cute too! Oh, what about the novel next to it? The book band says it's well-suited for relaxed weekend reading.",
              },
              {
                speaker: "Leo",
                jp: "いいね、両方買っちゃおう！今日は立ち読みしすぎて足が立ちっぱなしでちょっと疲れたよ。",
                markup:
                  "いいね、{両方|りょうほう}{買|か}っちゃおう！{今日|きょう}は{立|た}ち{読|よ}みしすぎて{足|あし}が{立|た}ちっぱなしでちょっと{疲|つか}れたよ。",
                en: "Nice, I'll buy both! Today I browsed standing up so long that my legs are a bit tired from being on my feet nonstop.",
              },
            ],
            punchline: "Leo's tsundoku stack officially grew by two—one 向け and one 向き.",
          },
          {
            type: "scene",
            title: "The Gentle Roommate Inspection",
            location: "Leo's Apartment · 7:00 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "ちょっとレオ君！さっきからピーピー鳴ってるよ？冷蔵庫のドア、開けっぱなしじゃん！",
                markup:
                  "ちょっとレオ{君|くん}！さっきからピーピー{鳴|な}ってるよ？{冷蔵庫|れいぞうこ}のドア、{開|あ}けっぱなしじゃん！",
                en: "Hey Leo! Something's been beeping for a while—you left the refrigerator door wide open!",
              },
              {
                speaker: "Leo",
                jp: "うわっ、本当だ！冷たい麦茶を取り出して、そのまま閉め忘れてた……。",
                markup:
                  "うわっ、{本当|ほんとう}だ！{冷|つめ}たい{麦茶|むぎちゃ}を{取|と}り{出|だ}して、そのまま{閉|し}め{忘|わす}れてた……。",
                en: "Whoa, you're right! I took out cold barley tea and totally forgot to shut it…",
              },
              {
                speaker: "Mika",
                jp: "もう、洗面所の電気もつけっぱなしだし！ゲームをしてばかりいないで、まず部屋をちょっと片付けなよ！",
                markup:
                  "もう、{洗面所|せんめんじょ}の{電気|でんき}もつけっぱなしだし！ゲームをしてばかりいないで、まず{部屋|へや}をちょっと{片付|かたづ}けなよ！",
                en: "Jeez, you left the bathroom light on too! Don't do nothing but play games—tidy up the room a little first!",
              },
            ],
            punchline:
              "Leo shut the fridge, flipped off the bathroom switch, and earned a gold star from Mika in record time.",
          },
          {
            type: "pitfall",
            title: "Don't Swap 向け ('Made For') and 向き ('Naturally Suited For')!",
            wrong: {
              jp: "この狭いアパートは大家族向けだ。（talking about a tiny studio's natural fit）",
              markup:
                "この{狭|せま}いアパートは{大家族向|だいかぞくむ}けだ。（talking about a tiny studio's natural fit）",
              literal: "Evaluating whether a room naturally suits a group uses 向き, not 向け.",
            },
            right: {
              jp: "この狭いアパートは一人暮らし向きだ。",
              markup: "この{狭|せま}いアパートは{一人暮|ひとりぐ}らし{向|む}きだ。",
              en: "This compact apartment is well-suited for living alone.",
            },
            explanation:
              "Use 向け when a creator intentionally targets an audience (初心者向けの教材). Use 向き when judging natural suitability (一人暮らし向きの部屋, 夏向きの服).",
          },
          {
            type: "pitfall",
            title: "Attach 〜っぱなし to the ます-Stem (Never て-Form!)",
            wrong: {
              jp: "窓を開けてっぱなしにして出かけた。",
              markup: "{窓|まど}を{開|あ}けてっぱなしにして{出|で}かけた。",
              literal: "っぱなし snaps directly onto the ます-stem, never the て-form.",
            },
            right: {
              jp: "窓を開けっぱなしにして出かけた。",
              markup: "{窓|まど}を{開|あ}けっぱなしにして{出|で}かけた。",
              en: "I went out leaving the window wide open.",
            },
            explanation:
              "Always use V(ます-stem) + っぱなし: 開け + っぱなし, つけ + っぱなし, 出し + っぱなし, 立ち + っぱなし!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜向け",
        reading: "〜むけ",
        meaning: "designed/aimed specifically for [audience]",
        note: "初心者向け, 子ども向け, 外国人向け",
      },
      {
        word: "〜向き",
        reading: "〜むき",
        meaning: "naturally suitable/well-fitted for ~",
        note: "一人暮らし向き, 勉強向き, 夏向き",
      },
      {
        word: "〜っぱなし",
        reading: "〜っぱなし",
        meaning: "left on/open/undone / stuck doing nonstop",
        note: "V(ます-stem) + っぱなし; 開けっぱなし",
      },
      {
        word: "〜てばかりいる",
        reading: "〜てばかりいる",
        meaning: "doing nothing but ~ (critical)",
        note: "ゲームをしてばかりいる",
      },
      {
        word: "〜ばかりで",
        reading: "〜ばかりで",
        meaning: "nothing but ~ (one-sided situation)",
        note: "仕事ばかりで休めない",
      },
      {
        word: "解説する",
        reading: "かいせつする",
        meaning: "to explain / comment on in detail",
        note: "マンガで解説する",
      },
      {
        word: "立ち読み",
        reading: "たちよみ",
        meaning: "browsing/reading books standing up in a store",
        note: "Japanese bookstore classic!",
      },
      { word: "洗面所", reading: "せんめんじょ", meaning: "washroom / bathroom sink area", note: "洗面所の電気" },
      {
        word: "几帳面（な）",
        reading: "きちょうめん",
        meaning: "meticulous / methodical / neat",
        note: "几帳面な人向き",
      },
    ],
    miniChecks: [
      {
        id: "n3-l107-q1",
        prompt: "Choose the right suffix: 「この教材は、初めて日本語を学ぶ人（　　）に作られています。」",
        choices: ["向け", "向き", "っぱなし", "ばかり"],
        answerIndex: 0,
        explanation:
          "Because it was intentionally created for first-time learners (作られています), 〜向け is the exact fit!",
      },
      {
        id: "n3-l107-q2",
        prompt: "Fill the blank: 「水道の水を（　　）にしないで、ちゃんと止めてね。」",
        choices: ["出してっぱなし", "出しっぱなし", "出すっぱなし", "出したっぱなし"],
        answerIndex: 1,
        explanation: "〜っぱなし snaps directly onto the verb's ます-stem: 出し + っぱなし (出しっぱなし).",
      },
      {
        id: "n3-l107-q3",
        prompt: "Which sentence uses 〜向き correctly?",
        choices: [
          "この静かな図書館は集中して勉強する人向きだ。",
          "この絵本は三歳児向きに書かれた。",
          "ドアを開け向きにした。",
          "彼は食べて向きいる。",
        ],
        answerIndex: 0,
        explanation: "Judging natural suitability ('this quiet library naturally suits people studying') takes 〜向き.",
      },
      {
        id: "n3-l107-q4",
        prompt: "Complete the gentle scolding: 「最近、外食（　　）いるから、たまには野菜も食べなよ。」",
        choices: ["してばかり", "しっぱなし", "し向け", "し気味"],
        answerIndex: 0,
        explanation: "Vて + ばかりいる ('doing nothing but eating out') expresses criticism of a one-sided habit.",
      },
    ],
    takeaway:
      "Nail four everyday N3 distinctions: 〜向け for things intentionally designed for an audience, 〜向き for things naturally suited to a purpose, V(ます-stem)+っぱなし for actions left unchecked, and 〜てばかりいる / 〜ばかりで for one-sided habits.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Drill ます-stems & て-forms side by side",
        reason: "Quick distinction between Vます-stem (っぱなし) and Vて (てばかりいる) prevents conjugation slips.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 daily-life & bookstore vocabulary",
        reason: "Reinforce 解説, 立ち読み, 洗面所, and 几帳面.",
      },
    ],
  },
};
