/**
 * JLPT N1 Lessons — Batch 1 (Lessons 157–160).
 *
 * Covers:
 * - Lesson 157: Classical Prohibitions & Moral Standing (べからず・まじき・たるもの・てしかるべきだ)
 * - Lesson 158: Bound to Happen & High Purpose (べく・べくして・べくもない・んがために)
 * - Lesson 159: Can't Help It & Can't Bear It (を禁じ得ない・に忍びない・てやまない・て敵わない)
 * - Lesson 160: Will Definitely & Won't End With Just That (ずにはおかない・ずには済まない・てみせる)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "classical-prohibitions-bekarazu": {
    slug: "classical-prohibitions-bekarazu",
    hook: {
      setting:
        "Inokashira Park Botanical Shrine Gate & Kissaten Kohaku · Crisp Saturday morning · A weathered wooden plaque reading 「{芝生|しばふ}に{入|はい}るべからず」 ('Do not enter the lawn') and Kenji-san's ten-point 'Coffee Lover's Code'",
      text: "Welcome to **Stage 6: Literary Echoes (JLPT N1)**! If JLPT N2 taught you how modern Tokyo works, JLPT N1 unlocks the **classical grammar fossils** hiding in plain sight across Japanese parks, editorials, samurai dramas, courtrooms, and high-stakes speeches. Standing outside a historic garden gate in Inokashira Park, Leo spotted a wooden sign proclaiming 「{芝生|しばふ}に{入|はい}るべからず」 ('Thou shalt not step upon the lawn!'). Within five minutes, Kenji-san had turned the whole morning into a hilarious seminar on N1's four grand moral-standing patterns: crisp classical bans (`〜べからず`), acts utterly unworthy of one's role (`〜まじき`), dignified expectations of what a true professional should be (`〜たるもの`), and outcomes that are only right and proper (`〜てしかるべきだ`).",
    },
    sections: [
      {
        id: "bekarazu-bekarazaru",
        heading: "1. Classical 'Must Not' & 'Unforgivable': 〜べからず and 〜べからざる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in JLPT N3, you learned `〜べきだ` ('should / ought to'). Its classical negative ancestor is **`Verb dictionary form + べからず`** (`〜べからず`, with `する` → **`するべからず`** or **`すべからず`**)—meaning **'must not / do not / it is forbidden to!'** You see it carved on temple gates (`許可なく入るべからず` — Do not enter without permission), printed on humorous 'Ten Commandments' lists (`会議中に居眠りすべからず` — Thou shalt not nod off during meetings!), and quoted in proverbs and formal essays.",
              "When you need to turn `べからず` into an adjective directly before a **Noun**, it shifts into its classical noun-modifying form: **`Verb dictionary form + べからざる + Noun`** (`許すべからざる行為` — an unforgivable act; `忘るべからざる教訓` — an unforgettable lesson; `欠くべからざる存在` — an indispensable presence!). Notice that **`欠くべからざる`** ('indispensable / cannot be lacked') and **`許すべからざる`** ('unforgivable') are two of the most famous N1 set phrases in Japanese journalism and literature.",
              "Keep one register tip in mind so you sound sharp rather than unintentionally theatrical: **`べからず`** is strictly for **public signs, formal maxims, essays, or playful mock-solemn rules** (`冷蔵庫のプリンを勝手に食うべからず！` — 'Thou shalt not eat the pudding in the fridge without permission!'). Never use it as an ordinary polite request to a customer (`ここで待つべからず` would sound like a feudal castle decree!).",
              "Here is why learning **`べからず`** and **`べからざる`** pays off far beyond the JLPT N1 exam room: Japanese journalism, historical museums, shrine gardens, business leadership books, and even witty social-media posts borrow this classical cadence whenever an author wants a rule to feel timeless, authoritative, or playfully epic. Once your ear recognizes the classical negative ending `〜ず` and its noun-modifying partner `〜ざる`, dozens of literary Japanese phrases immediately stop looking archaic and start reading like crisp, rhythmic English!",
            ],
          },
          {
            type: "examples",
            title: "Temple Plaques, High Essays & Unforgivable Acts",
            items: [
              {
                jp: "公園の古い立て札には「関係者以外、芝生に入るべからず」と記されていた。",
                markup:
                  "{公園|こうえん}の{古|ふる}い{立|た}て{札|ふだ}には「{関係者以外|かんけいしゃいがい}、{芝生|しばふ}に{入|はい}るべからず」と{記|しる}されていた。",
                en: "On the old wooden sign in the park was written, 'No entry onto the lawn except for authorized personnel.'",
                literal: "Park's old signboard on 'other-than-authorized, lawn into must-not-enter' was inscribed.",
              },
              {
                jp: "プロとして、お客様の信頼を裏切るような行動は断じて許すべからざる行為だ。",
                markup:
                  "プロとして、お{客様|きゃくさま}の{信頼|しんらい}を{裏切|うらぎ}るような{行動|こうどう}は{断|だん}じて{許|ゆる}すべからざる{行為|こうい}だ。",
                en: "As a professional, any behavior that betrays customers' trust is an utterly unforgivable act.",
                literal: "Pro as, customers' trust betraying-like conduct absolutely unforgivable act is.",
              },
              {
                jp: "健司さんの喫茶店は、今や吉祥寺の文化にとって欠くべからざる存在となっている。",
                markup:
                  "{健司|けんじ}さんの{喫茶店|きっさてん}は、{今|いま}や{吉祥寺|きちじょうじ}の{文化|ぶんか}にとって{欠|か}くべからざる{存在|そんざい}となっている。",
                en: "Kenji-san's coffee shop has now become an indispensable presence in Kichijōji's culture.",
                literal: "Kenji-san's coffee shop, now Kichijōji's culture for cannot-be-lacked existence has become.",
              },
              {
                jp: "一度決めた目標から、小さな失敗を理由に安易に逃げるべからず。",
                markup:
                  "{一度|いちど}{決|き}めた{目標|もくひょう}から、{小|ちい}さな{失敗|しっぱい}を{理由|りゆう}に{安易|あんい}に{逃|に}げるべからず。",
                en: "One must not easily flee from a chosen goal on the excuse of a minor failure.",
                literal: "Once decided goal from, small failure as-excuse easily must-not-flee.",
              },
            ],
          },
        ],
      },
      {
        id: "majiki-tarumono-shikarubeki",
        heading: "2. Moral Standing & Rightful Expectations: 〜まじき, 〜たるもの, and 〜てしかるべきだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet three stately N1 expressions that judge actions against **honor, social role, and fairness**: **`〜まじき`**, **`〜たるもの`**, and **`〜てしかるべきだ`**.",
              "**`Verb dictionary form + まじき + Noun`** (usually paired with `〜にあるまじき` — 'unthinkable for someone in the position of...') means **'unworthy of / utterly unacceptable for someone in that role!'** Think of newspaper editorials condemning a public scandal: `教師にあるまじき発言` (a remark unworthy of a teacher), `プロにあるまじきミス` (a blunder unacceptable for a professional), `人として許すまじき行為` (an act unforgivable as a human being). Because **`まじき`** is an old classical modifier, it ALWAYS stands right before a **Noun** (`発言`, `行為`, `態度`, `ミス`).",
              "**`Role Noun + たるもの`** (and modifier **`Noun + たる + Noun`**) means **'one who holds the noble/respected status of X (ought to...)!'** It attaches ONLY to **dignified roles, professions, or ideals** (`指導者たるもの` — one who is a leader; `職人たるもの` — one who is a true craftsman; `一流のシェフたるもの` — a true top-class chef), followed by a high moral expectation (`常に冷静であるべきだ`). You would NOT say `遅刻者たるもの` ('one who is a latecomer') unless you're cracking a joke!",
              "Finally, **`Verb て-form + しかるべきだ`** (`て然るべきだ`) means **'it is only right and proper that... / ought rightfully to...'** Unlike everyday `〜べきだ`, **`〜てしかるべきだ`** carries a calm, judicial sense of **fairness and due proportion**—saying that given the facts or someone's hard work, a specific reward, apology, or consequence is **rightfully deserved**: `これだけ貢献したのだから、もっと高く評価されてしかるべきだ` (having contributed this much, she rightfully deserves higher recognition); `会社は住民に対して誠実に説明してしかるべきだ` (the company ought rightfully to give residents an honest explanation).",
              "Notice how these three patterns form a complete ethical triangle in Japanese commentary: **`〜たるもの`** defines the noble standard of a role, **`〜にあるまじき`** condemns behavior that betrays that standard, and **`〜てしかるべきだ`** calmly states the fair recognition or accountability that ought to follow. Seeing all three side by side makes N1 opinion columns, formal speeches, and newspaper editorials effortless to follow from the very first paragraph!",
            ],
          },
          {
            type: "examples",
            title: "Honor, Professional Standards & Due Fairness",
            items: [
              {
                jp: "個人データを軽率に扱うなど、ＩＴ技術者にあるまじき行為である。",
                markup:
                  "{個人|こじん}データを{軽率|けいそつ}に{扱|あつか}うなど、ＩＴ{技術者|ぎじゅつしゃ}にあるまじき{行為|こうい}である。",
                en: "Handling personal data carelessly is conduct utterly unacceptable for an IT engineer.",
                literal: "Personal data carelessly handling such-as, IT engineer to-be-unworthy-of act is.",
              },
              {
                jp: "一国の指導者たるもの、目先の人気ではなく十年先の未来を見据えるべきだ。",
                markup:
                  "{一国|いっこく}の{指導者|しどうしゃ}たるもの、{目先|めさき}の{人気|にんき}ではなく{十年先|じゅうねんさき}の{未来|みらい}を{見据|みす}えるべきだ。",
                en: "One who serves as a nation's leader should look ahead to the future ten years from now, not short-term popularity.",
                literal:
                  "One-country's leader being-one-who, immediate popularity not-being 10-years-ahead future should-gaze-at.",
              },
              {
                jp: "三年もかけてこのシステムを作り上げた彼の努力は、もっと正当に評価されてしかるべきだ。",
                markup:
                  "{三年|さんねん}もかけてこのシステムを{作|つく}り{上|あ}げた{彼|かれ}の{努力|どりょく}は、もっと{正当|せいとう}に{評価|ひょうか}されてしかるべきだ。",
                en: "His effort in spending three full years building this system rightfully deserves fairer recognition.",
                literal:
                  "Three-years-even spending this system built-up his effort, more fairly being-evaluated is-only-proper.",
              },
              {
                jp: "明らかな不備があった以上、主催者側は速やかに謝罪してしかるべきだと思う。",
                markup:
                  "{明|あき}らかな{不備|ふび}があった{以上|いじょう}、{主催者側|しゅさいしゃがわ}は{速|すみ}やかに{謝罪|しゃざい}してしかるべきだと{思|おも}う。",
                en: "Given that there was a clear flaw, I believe the organizers ought rightfully to apologize promptly.",
                literal: "Clear defect existed now-that, organizer-side promptly apologizing is-only-right think.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use たるもの with Negative or Trivial Nouns!",
            wrong: {
              jp: "ただの観光客たるもの、地図くらい持っておくべきだ。",
              markup: "ただの{観光客|かんこうきゃく}たるもの、{地図|ちず}くらい{持|も}っておくべきだ。",
              literal: "One who holds the exalted station of a mere tourist ought to carry a map.",
            },
            right: {
              jp: "プロの写真家たるもの、天候を言い訳にせず最高の一枚を狙うべきだ。",
              markup:
                "プロの{写真家|しゃしんか}たるもの、{天候|てんこう}を{言|い}い{訳|わけ}にせず{最高|さいこう}の{一枚|いちまい}を{狙|ねら}うべきだ。",
              en: "A true professional photographer should never blame the weather and should aim for the finest shot.",
            },
            explanation:
              "**`〜たるもの`** elevates a **respected role, title, or vocation** (`指導者`, `職人`, `教育者`, `プロ`). Using it with `ただの〜` ('a mere...') clashes with its dignified register!",
          },
        ],
      },
      {
        id: "park-sign-scene",
        heading: "3. Story Scene: The Classical Garden Gate",
        blocks: [
          {
            type: "scene",
            title: "Reading Classical Prohibitions in Inokashira Park",
            location: "Inokashira Park Garden Gate · Saturday, 10:00 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、見てください！この古い木の看板に「芝生に入るべからず」って書いてあります！ついにN1の古典文法をリアルで発見しました！",
                markup:
                  "ミカさん、{見|み}てください！この{古|ふる}い{木|き}の{看板|かんばん}に「{芝生|しばふ}に{入|はい}るべからず」って{書|か}いてあります！ついにN1の{古典文法|こてんぶんぽう}をリアルで{発見|はっけん}しました！",
                en: "Mika, look! This old wooden sign says 'Thou shalt not enter the lawn'! I finally spotted N1 classical grammar in the wild!",
              },
              {
                speaker: "Mika",
                jp: "おお〜、いい発見じゃん！ちなみに「許可なく花を摘むべからず」とか、歴史ある公園や神社では今でも現役なんだよ。",
                markup:
                  "おお〜、いい{発見|はっけん}じゃん！ちなみに「{許可|きょか}なく{花|はな}を{摘|つ}むべからず」とか、{歴史|れきし}ある{公園|こうえん}や{神社|じんじゃ}では{今|いま}でも{現役|げんえき}なんだよ。",
                en: "Whoa, nice catch! Incidentally, phrases like 'Do not pick flowers without permission' are still actively used in historic parks and shrines today.",
              },
              {
                speaker: "Leo",
                jp: "かっこいいなあ！じゃあ僕も冷蔵庫に「レオのプリンを勝手に食べるべからず」って貼ろうかな……あ、一人暮らしでした。",
                markup:
                  "かっこいいなあ！じゃあ{僕|ぼく}も{冷蔵庫|れいぞうこ}に「レオのプリンを{勝手|かって}に{食|た}べるべからず」って{貼|は}ろうかな……あ、{一人暮|ひとりぐ}らしでした。",
                en: "That's so cool! Maybe I'll stick a sign on my fridge saying 'Thou shalt not eat Leo's pudding without permission!' ...Oh right, I live alone.",
              },
            ],
            punchline:
              "Mika pointed out that posting `夜十一時以降にプリンを食べるべからず` ('Thou shalt not eat pudding past 11 PM') might actually save Leo from himself.",
          },
        ],
      },
      {
        id: "coffee-code-scene",
        heading: "4. Story Scene: Kenji-san's Craftsman Code",
        blocks: [
          {
            type: "scene",
            title: "The Honor of the Pour-Over",
            location: "Kissaten Kohaku Counter · Saturday, 11:15 AM",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "いいかレオ、珈琲職人たるもの、どんなに忙しい日でもお湯の温度だけは絶対に妥協すべからずだ。",
                markup:
                  "いいかレオ、{珈琲職人|コーヒーしょくにん}たるもの、どんなに{忙|いそが}しい{日|ひ}でもお{湯|ゆ}の{温度|おんど}だけは{絶対|ぜったい}に{妥協|だきょう}すべからずだ。",
                en: "Listen, Leo: one who is a coffee craftsman must never compromise on water temperature, no matter how busy the day!",
              },
              {
                speaker: "Leo",
                jp: "おおっ、名言だ！沸騰したてのお湯をそのままドバっと注ぐなんて、バリスタにあるまじき行為ですね！",
                markup:
                  "おおっ、{名言|めいげん}だ！{沸騰|ふっとう}したてのお{湯|ゆ}をそのままドバっと{注|そそ}ぐなんて、バリスタにあるまじき{行為|こうい}ですね！",
                en: "Whoa, what a quote! Pouring freshly boiling water straight in all at once would be conduct utterly unworthy of a barista!",
              },
              {
                speaker: "Mika",
                jp: "あはは、健司さんのそのこだわりは、もっと雑誌とかで特集されてしかるべきだと思うよ！",
                markup:
                  "あはは、{健司|けんじ}さんのそのこだわりは、もっと{雑誌|ざっし}とかで{特集|とくしゅう}されてしかるべきだと{思|おも}うよ！",
                en: "Ahaha, I think Kenji-san's dedication rightfully deserves a full magazine feature!",
              },
            ],
            punchline:
              "Kenji-san blushed and immediately slid two complimentary warm scones across the counter—proof that flattery dressed in JLPT N1 grammar works every single time.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Classical Moral-Standing Blueprint",
            body: "• **V-dict + べからず**: Crisp formal ban ('must not / do not'). Modifier: **V-dict + べからざる + N** (`許すべからざる行為`, `欠くべからざる存在`).\n• **V-dict + まじき + N**: Unacceptable/unworthy for one's role (`プロにあるまじきミス`).\n• **Role Noun + たるもの**: Dignified 'one who holds the station of X (should...)'.\n• **V-て + しかるべきだ**: Calm, fair 'rightfully ought to / deserves to.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "立て札",
        reading: "たてふだ",
        meaning: "wooden notice board / signboard",
        note: "Classic home of べからず",
      },
      {
        word: "欠くべからざる",
        reading: "かくべからざる",
        meaning: "indispensable; essential",
        note: "Top JLPT N1 set expression",
      },
      {
        word: "軽率",
        reading: "けいそつ",
        meaning: "rash; careless; thoughtless",
        note: "な-adjective; formal criticism word",
      },
      {
        word: "見据える",
        reading: "みすえる",
        meaning: "to gaze steadily ahead at; envision",
        note: "未来を見据える = look ahead to the future",
      },
      {
        word: "正当",
        reading: "せいとう",
        meaning: "just; fair; legitimate",
        note: "正当に評価される = be fairly recognized",
      },
      { word: "不備", reading: "ふび", meaning: "flaw; defect; inadequacy", note: "書類の不備 = paperwork deficiency" },
      {
        word: "速やかに",
        reading: "すみやかに",
        meaning: "promptly; swiftly (formal)",
        note: "Business & legal favorite",
      },
      { word: "妥協", reading: "だきょう", meaning: "compromise", note: "妥協すべからず = must not compromise" },
    ],
    miniChecks: [
      {
        id: "n1-157-check-1",
        prompt: "Which phrase correctly means 'an indispensable presence'?",
        choices: ["欠くべからず存在", "欠くべからざる存在", "欠くたるもの存在", "欠くしかるべき存在"],
        answerIndex: 1,
        explanation:
          "Before a noun, `べからず` shifts to its noun-modifying form **`べからざる`** (`欠くべからざる存在`).",
      },
      {
        id: "n1-157-check-2",
        prompt: "Fill in the blank: 審判を侮辱するとは、スポーツ選手にある（　）態度だ。",
        choices: ["べからず", "まじき", "たるもの", "しかるべき"],
        answerIndex: 1,
        explanation:
          "**`〜にあるまじき + Noun`** expresses behavior utterly unworthy of one's role (`スポーツ選手にあるまじき態度`).",
      },
      {
        id: "n1-157-check-3",
        prompt: "Which sentence uses 〜てしかるべきだ most naturally?",
        choices: [
          "長年の功績を考えれば、彼女が表彰されてしかるべきだ。",
          "お腹が空いたから、ラーメンを食べてしかるべきだ。",
          "公園の芝生に入ってしかるべきだ。",
          "明日雨が降ってしかるべきだ。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜てしかるべきだ`** expresses a fair, well-deserved outcome or rightful expectation (`表彰されてしかるべきだ` — rightfully deserves to be honored).",
      },
      {
        id: "n1-157-check-4",
        prompt: "What kind of noun belongs before 〜たるもの?",
        choices: [
          "Any everyday object like コーヒー or 傘",
          "A respected social role, title, or vocation like 指導者, 職人, or プロ",
          "A negative insult or casual slang word",
          "An i-adjective or adverb",
        ],
        answerIndex: 1,
        explanation:
          "**`〜たるもの`** attaches to dignified roles and vocations to state the high standard expected of anyone holding that position.",
      },
    ],
    takeaway:
      "Your first step into JLPT N1 unlocks classical gravitas: **`べからず / べからざる`** for crisp bans and 'indispensable/unforgivable,' **`あるまじき`** for unworthy conduct, **`たるもの`** for noble roles, and **`てしかるべきだ`** for fair, rightful outcomes.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect classical N1 modifiers",
        reason: "See how べからざる and まじき sit right before nouns inside real newspaper editorials.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill N1 formal vocabulary",
        reason: "Practice 軽率, 不備, 正当, and 妥協—the high-register words that pair naturally with these patterns.",
      },
    ],
  },

  "beku-and-ngatameni-n1": {
    slug: "beku-and-ngatameni-n1",
    hook: {
      setting:
        "Kissaten Kohaku Bookshelf · Sunday afternoon · Leo opens a hardcover biography of a legendary Kyoto coffee roaster—and discovers the soaring classical `べく` family",
      text: "On Kenji-san's wooden bookshelf sits a worn biography of a famous Kyoto roaster who traveled across three continents in pursuit of the perfect bean. On the very first chapter, Leo ran headfirst into the grand classical **`べく`** family of JLPT N1: 'In order to master roasting (`焙煎を極めるべく`),' 'bound to win by natural destiny (`勝つべくして勝った`),' 'impossible for an amateur even to imitate (`素人の真似できるべくもない`),' and the ultra-emphatic literary purpose **`んがために`** ('solely in order to protect his craft' — `技を守らんがために`). Four soaring literary structures that make Japanese biographies, sports columns, and novels feel like epic cinema!",
    },
    sections: [
      {
        id: "beku-ngatameni",
        heading: "1. Soaring Purpose: 〜べく and 〜んがために",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `〜ために` means 'in order to.' In formal journalism, biographies, and speeches, JLPT N1 elevates purpose with **`Verb dictionary form + べく`** (with `する` → **`するべく`** or **`すべく`**) — meaning **'in order to / with the clear aim of!'** Notice its crisp, purposeful drive: `新製品を開発すべく、特別チームが結成された` (a special team was formed in order to develop the new product); `合格すべく、毎日早朝から机に向かっている` (facing my desk from early morning every day in order to pass).",
              "Just remember two strict rules for **`〜べく`**: (1) Both halves of the sentence must share the **same actor/subject**, and (2) it NEVER ends in a casual request, command, or wish (`合格すべく、応援してください` ✕ — you can't ask someone else to act for your `べく` clause!). It describes concrete, determined action already being taken.",
              "Want to turn that purpose up to **epic, heroic intensity**? Meet **`Verb ない-stem + んがために`** (with `する` → **`せんがために`** — literally classical volitional `〜ん` + `がために`)! It means **'solely in order to / driven by the fierce desire to...'** You see it in historical novels, dramatic sports reporting, and passionate essays: `ただ勝利を掴まんがために、彼は十年間すべてを捧げた` (solely in order to seize victory, he devoted everything for ten years); `自らの正しさを証明せんがために、世界中を旅した` (solely to prove his own theory right, he traveled the globe).",
              "Notice the unmistakable emotional difference between **`〜べく`** and **`〜んがために`** when you read Japanese nonfiction: **`〜べく`** sounds like a crisp, disciplined action plan—calm, focused, and journalist-friendly—whereas **`〜んがために`** rings with single-minded passion, sacrifice, and literary drama. On JLPT N1 reading passages, spotting `〜んがために` immediately alerts you that the author is spotlighting someone's deepest, all-consuming motivation!",
            ],
          },
          {
            type: "examples",
            title: "Determined Aim (べく) & Epic Dedication (んがために)",
            items: [
              {
                jp: "最高のコーヒー豆を買い付けるべく、若き焙煎士は単身で南米へ向かった。",
                markup:
                  "{最高|さいこう}のコーヒー{豆|まめ}を{買|か}い{付|つ}けるべく、{若|わか}き{焙煎士|ばいせんし}は{単身|たんしん}で{南米|なんべい}へ{向|む}かった。",
                en: "In order to source the finest coffee beans, the young roaster headed alone to South America.",
                literal: "Finest coffee beans buy-up in-order-to, young roaster alone South-America toward headed.",
              },
              {
                jp: "地域の商店街を活性化すべく、若手店主たちが新たな企画を立ち上げた。",
                markup:
                  "{地域|ちいき}の{商店街|しょうてんがい}を{活性化|かっせいか}すべく、{若手|わかて}{店主|てんしゅ}たちが{新|あら}たな{企画|きかく}を{立|た}ち{上|あ}げた。",
                en: "In order to revitalize the local shopping street, young shop owners launched a new initiative.",
                literal: "Local shopping-street revitalize in-order-to, young shopkeepers new plan launched.",
              },
              {
                jp: "失われかけた伝統の技を次世代へ伝えんがために、師匠は一冊の本を書き上げた。",
                markup:
                  "{失|うしな}われかけた{伝統|でんとう}の{技|わざ}を{次世代|じせだい}へ{伝|つた}えんがために、{師匠|ししょう}は{一冊|いっさつ}の{本|ほん}を{書|か}き{上|あ}げた。",
                en: "Solely in order to pass the nearly lost traditional craft to the next generation, the master completed a book.",
                literal:
                  "Nearly-lost traditional craft next-generation to solely-to-transmit, master one book finished-writing.",
              },
              {
                jp: "己の限界を超えんがために、彼女は雨の日も風の日も練習を休まなかった。",
                markup:
                  "{己|おのれ}の{限界|げんかい}を{超|こ}えんがために、{彼女|かのじょ}は{雨|あめ}の{日|ひ}も{風|かぜ}の{日|ひ}も{練習|れんしゅう}を{休|やす}まなかった。",
                en: "Driven solely to surpass her own limits, she never missed practice, rain or wind.",
                literal: "Own limits solely-to-surpass, she rainy days also windy days also practice did-not-rest.",
              },
            ],
          },
        ],
      },
      {
        id: "bekushite-bekumonai",
        heading: "2. Inevitable Destiny vs. Utter Impossibility: 〜べくして and 〜べくもない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now watch how the same classical root `べく` creates two breathtakingly expressive N1 patterns: **`V-dict + べくして + Same Verb (past)`** and **`V-dict + べくもない`**!",
              "**`V + べくして + V-た`** means **'happened because it was bound to happen / an inevitable triumph (or tragedy) with clear reasons behind it!'** It is almost always formed by **repeating the exact same verb** before and after `べくして`! Look at the classic headline stars: **`勝つべくして勝った`** (won because they were bound to win—not by luck, by preparation!), **`起こるべくして起きた事故`** (an accident that was bound to happen—warnings were ignored!), **`出会うべくして出会った二人`** (two people who were destined to meet!). That crisp verb-echo rhythm makes **`べくして`** one of the most memorable structures in all of Japanese.",
              "**`V-dict + べくもない`** (with `する` → **`すべくもない`** / **`するべくもない`**) means **'cannot possibly / there is no way one could ever...'** Unlike everyday `できない`, **`〜べくもない`** carries a solemn, reflective tone acknowledging that something lies completely beyond human reach—often paired with mental or comparative verbs like **`知るべくもない`** (there is no way to know), **`望むべくもない`** (cannot possibly hope for), **`比べるべくもない`** (cannot possibly be compared to), or **`想像すべくもない`** (beyond all possible imagination).",
              "Keeping the entire **`べく`** trio together in one mental snapshot makes N1 grammar remarkably intuitive: bare **`べく`** points forward toward a determined aim, echoed **`V + べくして + V-た`** looks back at an outcome that was naturally bound to happen, and negated **`べくもない`** humbly admits that something lies completely beyond possibility! Pair those three with soaring **`〜んがために`** and you will recognize the unmistakable rhythm of Japanese biographies, sports journalism, classical speeches, historical novels, and literary essays the very moment you turn a page or read a headline.",
            ],
          },
          {
            type: "examples",
            title: "Inevitable Outcomes & Things Beyond Reach",
            items: [
              {
                jp: "あのチームの優勝は偶然ではない。地道な練習を積み重ねた結果、勝つべくして勝ったのだ。",
                markup:
                  "あのチームの{優勝|ゆうしょう}は{偶然|ぐうぜん}ではない。{地道|じみち}な{練習|れんしゅう}を{積|つ}み{重|かさ}ねた{結果|けっか}、{勝|か}つべくして{勝|か}ったのだ。",
                en: "That team's championship was no fluke. As a result of steady practice, they won because they were bound to win.",
                literal: "That team's title coincidence is-not. Steady practice piled-up result, bound-to-win won.",
              },
              {
                jp: "安全点検を何年も怠っていたのだから、今回のトラブルは起こるべくして起きたと言える。",
                markup:
                  "{安全点検|あんぜんてんけん}を{何年|なんねん}も{怠|おこた}っていたのだから、{今回|こんかい}のトラブルは{起|お}こるべくして{起|お}きたと{言|い}える。",
                en: "Since safety inspections had been neglected for years, you could say this trouble was bound to happen.",
                literal:
                  "Safety inspection many-years neglected because, this trouble bound-to-occur occurred can-say.",
              },
              {
                jp: "当時の彼がどれほど苦労したか、今の私には知るべくもない。",
                markup:
                  "{当時|とうじ}の{彼|かれ}がどれほど{苦労|くろう}したか、{今|いま}の{私|わたし}には{知|し}るべくもない。",
                en: "How much hardship he endured back then is something I have no way of knowing today.",
                literal: "At-that-time he how-much suffered, present me to cannot-possibly-know.",
              },
              {
                jp: "素人の私が淹れた一杯など、三十年の経験を持つ師匠の味とは比べるべくもない。",
                markup:
                  "{素人|しろうと}の{私|わたし}が{淹|い}れた{一杯|いっぱい}など、{三十年|さんじゅうねん}の{経験|けいけん}を{持|も}つ{師匠|ししょう}の{味|あじ}とは{比|くら}べるべくもない。",
                en: "A cup brewed by an amateur like me cannot possibly be compared to the flavor of a master with thirty years of experience.",
                literal:
                  "Amateur me brewed cup such-as, 30-years experience having master's taste with cannot-possibly-compare.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use べく with Commands or Requests!",
            wrong: {
              jp: "試合に勝つべく、明日はみんなで一生懸命応援してください！",
              markup:
                "{試合|しあい}に{勝|か}つべく、{明日|あした}はみんなで{一生懸命|いっしょうけんめい}{応援|おうえん}してください！",
              literal: "In-order-for-(someone)-to-win, everyone please cheer hard tomorrow!",
            },
            right: {
              jp: "試合に勝つべく、選手たちは今日も日が暮れるまで練習を続けた。",
              markup:
                "{試合|しあい}に{勝|か}つべく、{選手|せんしゅ}たちは{今日|きょう}も{日|ひ}が{暮|く}れるまで{練習|れんしゅう}を{続|つづ}けた。",
              en: "In order to win the match, the players kept practicing until sundown today as well.",
            },
            explanation:
              "**`〜べく`** describes determined action by the **same subject**—never requests, commands, or wishes directed at someone else! Use `〜ために` for requests (`勝つために応援してください`).",
          },
        ],
      },
      {
        id: "biography-scene",
        heading: "3. Story Scene: The Roaster's Biography",
        blocks: [
          {
            type: "scene",
            title: "Reading Literary Echoes Over Coffee",
            location: "Kissaten Kohaku · Sunday, 3:20 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、本棚のこの京都の焙煎士さんの伝記、めちゃくちゃ熱いですね！「理想の香りを追い求めるべく、三十歳で店を畳んで旅に出た」って書いてありますよ！",
                markup:
                  "{健司|けんじ}さん、{本棚|ほんだな}のこの{京都|きょうと}の{焙煎士|ばいせんし}さんの{伝記|でんき}、めちゃくちゃ{熱|あつ}いですね！「{理想|りそう}の{香|かお}りを{追|お}い{求|もと}めるべく、{三十歳|さんじゅっさい}で{店|みせ}を{畳|たた}んで{旅|たび}に{出|で}た」って{書|か}いてありますよ！",
                en: "Kenji-san, this biography of the Kyoto roaster on your shelf is seriously inspiring! It says 'In order to pursue his ideal aroma, at age thirty he closed his shop and set out on a journey!'",
              },
              {
                speaker: "Kenji-san",
                jp: "おお、その本は俺のバイブルだ。あの人が世界大会で優勝したのも、十年間の研究を見ればまさに勝つべくして勝ったと言えるよな。",
                markup:
                  "おお、その{本|ほん}は{俺|おれ}のバイブルだ。あの{人|ひと}が{世界大会|せかいたいかい}で{優勝|ゆうしょう}したのも、{十年間|じゅうねんかん}の{研究|けんきゅう}を{見|み}ればまさに{勝|か}つべくして{勝|か}ったと{言|い}えるよな。",
                en: "Oh, that book is my bible. Looking at his ten years of research, his world championship win was truly a case of winning because he was bound to win!",
              },
              {
                speaker: "Leo",
                jp: "しかも「真の珈琲道を知らんがために」ってフレーズが渋すぎます！素人の僕には、その境地なんてまだ想像すべくもないですけど……。",
                markup:
                  "しかも「{真|しん}の{珈琲道|コーヒーどう}を{知|し}らんがために」ってフレーズが{渋|しぶ}すぎます！{素人|しろうと}の{僕|ぼく}には、その{境地|きょうち}なんてまだ{想像|そうぞう}すべくもないですけど……。",
                en: "And the line 'solely in order to know the true Way of Coffee' is way too cool! For an amateur like me, that level of mastery is still beyond all imagination...",
              },
            ],
            punchline:
              "Kenji-san laughed and said Leo didn't need to move to South America—just learning not to burn the morning toast was a noble enough `べく` to start with.",
          },
        ],
      },
      {
        id: "sports-column-scene",
        heading: "4. Story Scene: Decoding the Sports Section",
        blocks: [
          {
            type: "scene",
            title: "Monday Morning Coffee & Baseball",
            location: "Kissaten Kohaku · Monday, 8:10 AM",
            lines: [
              {
                speaker: "Daiki",
                jp: "レオ、昨日の試合見たか？スポーツ新聞の見出しに「王座を奪還すべく、エースが志願の連投」って書いてあるぞ！",
                markup:
                  "レオ、{昨日|きのう}の{試合|しあい}{見|み}たか？スポーツ{新聞|しんぶん}の{見出|みだ}しに「{王座|おうざ}を{奪還|だっかん}すべく、エースが{志願|しがん}の{連投|れんとう}」って{書|か}いてあるぞ！",
                en: "Leo, did you see yesterday's game? The sports paper headline says 'In order to reclaim the throne, the ace volunteered to pitch back-to-back!'",
              },
              {
                speaker: "Leo",
                jp: "見た見た！しかも相手の監督が「あれだけ準備されたら、相手は勝つべくして勝った」って潔く認めてたよね。",
                markup:
                  "{見|み}た{見|み}た！しかも{相手|あいて}の{監督|かんとく}が「あれだけ{準備|じゅんび}されたら、{相手|あいて}は{勝|か}つべくして{勝|か}った」って{潔|いさぎよ}く{認|みと}めてたよね。",
                en: "I saw it! And the opposing manager graciously admitted, 'When they prepare that thoroughly, they won because they were bound to win.'",
              },
              {
                speaker: "Daiki",
                jp: "やっぱプロの世界は熱いな！俺の草野球チームとは比べるべくもないけど、今週末はせめて三振を減らすべく素振りしようぜ！",
                markup:
                  "やっぱプロの{世界|せかい}は{熱|あつ}いな！{俺|おれ}の{草野球|くさやきゅう}チームとは{比|くら}べるべくもないけど、{今週末|こんしゅうまつ}はせめて{三振|さんしん}を{減|へ}らすべく{素振|すぶ}りしようぜ！",
                en: "The pro world is seriously fired up! You can't possibly compare it to my Sunday rec-league team, but let's take some practice swings to cut down on strikeouts this weekend!",
              },
            ],
            punchline:
              "Daiki swung an imaginary bat so enthusiastically that he nearly knocked over the sugar bowl—saved only by Leo's newly perfected café reflexes.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Four Classical べく / んがために Patterns",
            body: "• **V-dict + べく (`すべく`)**: Formal, determined 'in order to' (same subject, no commands/requests).\n• **V-ない-stem + んがために (`せんがために`)**: Soaring, emphatic 'solely in order to.'\n• **V + べくして + V-た**: Inevitable destiny ('bound to happen, and sure enough did' — `勝つべくして勝った`).\n• **V-dict + べくもない**: Solemn impossibility ('cannot possibly / no way to' — `知るべくもない`, `比べるべくもない`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "買い付ける",
        reading: "かいつける",
        meaning: "to purchase / source wholesale",
        note: "豆を買い付ける = source coffee beans",
      },
      {
        word: "単身",
        reading: "たんしん",
        meaning: "alone; by oneself (travel/transfer)",
        note: "単身赴任 = solo job transfer",
      },
      {
        word: "活性化",
        reading: "かっせいか",
        meaning: "revitalization; energization",
        note: "地域の活性化 = local revitalization",
      },
      {
        word: "怠る",
        reading: "おこたる",
        meaning: "to neglect; to fail to do (duty)",
        note: "点検を怠る = neglect inspections",
      },
      {
        word: "地道",
        reading: "じみち",
        meaning: "steady; honest; unflashy effort",
        note: "な-adjective; classic with 努力/練習",
      },
      {
        word: "境地",
        reading: "きょうち",
        meaning: "state of mind; level of mastery",
        note: "Literary & martial-arts/craft noun",
      },
      {
        word: "奪還",
        reading: "だっかん",
        meaning: "reclaiming; winning back (title/territory)",
        note: "Sports journalism favorite",
      },
      {
        word: "潔い",
        reading: "いさぎよい",
        meaning: "gracious; sportsmanlike; gallant",
        note: "潔く認める = admit graciously",
      },
    ],
    miniChecks: [
      {
        id: "n1-158-check-1",
        prompt: "Which sentence uses 〜べくして accurately?",
        choices: [
          "雨に降られるべくして、傘を買った。",
          "徹底的な準備を重ねたのだから、彼は勝つべくして勝ったのだ。",
          "駅に着くべくして、友達に電話した。",
          "明日合格するべくして、今夜は早く寝よう。",
        ],
        answerIndex: 1,
        explanation:
          "**`V + べくして + V-た`** echoes the same verb (`勝つべくして勝った`) to show an inevitable outcome backed by clear causes.",
      },
      {
        id: "n1-158-check-2",
        prompt: "What does 「当時の彼の心境は、私には知るべくもない」 mean?",
        choices: [
          "I want to know his feelings back then.",
          "There is no way I could possibly know what he was feeling back then.",
          "I knew his feelings back then inevitably.",
          "In order to know his feelings, I asked him.",
        ],
        answerIndex: 1,
        explanation:
          "**`V-dict + べくもない`** (`知るべくもない`) expresses solemn impossibility ('cannot possibly know').",
      },
      {
        id: "n1-158-check-3",
        prompt: "Fill in the blank: 新しい市場を開拓（　）、本社から精鋭チームが派遣された。",
        choices: ["すべく", "すべくもない", "するまじき", "してしかるべき"],
        answerIndex: 0,
        explanation:
          "**`開拓すべく`** (`する` → `すべく`) expresses formal, determined purpose ('in order to pioneer a new market').",
      },
      {
        id: "n1-158-check-4",
        prompt: "How does 〜んがために attach to the verb 守る (まもる)?",
        choices: ["守るんがために", "守らんがために", "守りんがために", "守ってんがために"],
        answerIndex: 1,
        explanation:
          "**`〜んがために`** attaches to the **ない-stem** (`守ら` + `んがために` → `守らんがために`, and `する` → `せんがために`).",
      },
    ],
    takeaway:
      "Master the four pillars of N1's classical `べく` family: **`〜べく`** for crisp formal purpose, **`〜んがために`** for soaring singular devotion, **`V + べくして + V-た`** for inevitable destiny, and **`〜べくもない`** for solemn impossibility.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare べく vs. べくして vs. べくもない",
        reason:
          "See how one classical stem shifts from purpose to inevitability to impossibility with just two particles.",
      },
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Review verb ない-stems",
        reason: "Fast recall of ない-stems makes reading 〜んがために (`守らんがために`, `伝えんがために`) effortless.",
      },
    ],
  },

  "irresistible-emotion-kinjienai": {
    slug: "irresistible-emotion-kinjienai",
    hook: {
      setting:
        "Tokyo Office Main Hall · Friday evening · A heartfelt farewell speech for a retiring senior engineer—and five N1 expressions that carry the full weight of human feeling",
      text: "At JLPT N2, you learned `〜てたまらない` and `〜てならない` for strong everyday feelings. At JLPT N1, emotional expression rises to **ceremonial, literary, and deeply moving heights**. Watching his mentor Sato-san deliver a farewell toast for a beloved retiring engineer, Leo heard every single shade of N1 emotion in ten minutes: 'unable to suppress my tears of gratitude' (`感謝の涙を禁じ得ない`), 'unable to bear seeing him go' (`見送るに忍びない`), 'wishing endlessly for his health and happiness' (`ご健康を願ってやまない`), plus the candid post-party sigh 'too hot/tiring to bear!' (`て敵わない`) and 'having a touching experience' (`温かい思いをする`). Let's unlock all five!",
    },
    sections: [
      {
        id: "kinjienai-shinobinai",
        heading: "1. Unable to Suppress & Unable to Bear: 〜を禁じ得ない and 〜に忍びない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an emotion swells up so powerfully in a formal speech, news report, or essay that you literally **cannot hold it back**, Japanese uses **`Emotion Noun + を禁じ得ない`** (`をきんじえない` — literally 'cannot manage to forbid/suppress X')! It pairs with crisp Sino-Japanese emotion nouns: **`驚きを禁じ得ない`** (cannot help feeling astonished), **`同情を禁じ得ない`** (cannot help feeling sympathy), **`怒りを禁じ得ない`** (cannot suppress indignation), **`感謝の念を禁じ得ない`** (cannot help feeling deep gratitude), and **`涙を禁じ得ない`** (unable to hold back tears). Notice its serious, dignified register—you wouldn't say `アイスへの喜びを禁じ得ない` unless you're deliberately being hilarious!",
              "Right beside it sits **`Verb dictionary form / Action Noun + に忍びない`** (`にしのびない`), meaning **'cannot bear to / it breaks my heart to...'** It captures deep **empathy and reluctance** when witnessing someone's pain or facing a painful farewell (`見るに忍びない` — too painful to watch; `聞くに忍びない` — unbearable to hear; `別れを告げるに忍びない` — cannot bear to say goodbye; `そのまま見捨てるに忍びない` — cannot bear to leave them behind). Because it expresses personal compassion, it almost always refers to the speaker's own tender hesitation.",
              "Notice how beautifully **`を禁じ得ない`** and **`に忍びない`** complement each other in Japanese speeches, memoirs, and literary fiction. **`を禁じ得ない`** describes an involuntary wave of emotion bursting upward inside you (`驚き`, `同情`, `感謝`, `涙`), while **`に忍びない`** describes your compassionate heart holding you back from doing something harsh or witnessing someone suffer. Both elevate ordinary feelings into poised, deeply resonant N1 Japanese without ever sounding melodramatic!",
            ],
          },
          {
            type: "examples",
            title: "Unstoppable Formal Feelings & Tender Reluctance",
            items: [
              {
                jp: "長年会社を支えてくださった先輩の退職を知り、寂しさと驚きを禁じ得ない。",
                markup:
                  "{長年|ながねん}{会社|かいしゃ}を{支|ささ}えてくださった{先輩|せんぱい}の{退職|たいしょく}を{知|し}り、{寂|さび}しさと{驚|おどろ}きを{禁|きん}じ{得|え}ない。",
                en: "Learning of the retirement of the senior colleague who supported our company for so many years, I cannot help feeling both sadness and surprise.",
                literal:
                  "Many-years company supported senior's retirement knowing, loneliness and surprise cannot-suppress.",
              },
              {
                jp: "被災地の映像を見るたびに、胸が締め付けられ同情を禁じ得ない。",
                markup:
                  "{被災地|ひさいち}の{映像|えいぞう}を{見|み}るたびに、{胸|むね}が{締|し}め{付|つ}けられ{同情|どうじょう}を{禁|きん}じ{得|え}ない。",
                en: "Every time I see footage of the disaster area, my chest tightens and I cannot help feeling deep sympathy.",
                literal: "Disaster-area footage see every-time, chest tightened sympathy cannot-suppress.",
              },
              {
                jp: "雨の中で震えている子猫を、そのまま通り過ぎるに忍びなかった。",
                markup:
                  "{雨|あめ}の{中|なか}で{震|ふる}えている{子猫|こねこ}を、そのまま{通|とお}り{過|す}ぎるに{忍|しの}びなかった。",
                en: "I simply couldn't bear to walk right past a kitten shivering in the rain.",
                literal: "Rain inside trembling kitten, as-is passing-by could-not-bear.",
              },
              {
                jp: "一生懸命準備した彼の落胆する姿は、見ていて本当に見るに忍びなかった。",
                markup:
                  "{一生懸命|いっしょうけんめい}{準備|じゅんび}した{彼|かれ}の{落胆|らくたん}する{姿|すがた}は、{見|み}ていて{本当|ほんとう}に{見|み}るに{忍|しの}びなかった。",
                en: "Seeing him look so crushed after preparing with all his heart was truly unbearable to watch.",
                literal: "All-out prepared his crestfallen figure, watching really to-watch could-not-bear.",
              },
            ],
          },
        ],
      },
      {
        id: "teyamanai-tekanawanai-omoi",
        heading:
          "2. Endless Wishes, Unbearable Strain & Experiencing Feeling: 〜てやまない, 〜て敵わない, and 〜思いをする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add three vivid emotional expressions spanning from grand closing speeches down to candid everyday groans!",
              "**`Verb て-form + やまない`** (`て止まない` — literally 'does not cease doing') means **'deeply and endlessly (wish / hope / admire / respect / love)!'** It is the crowning jewel of Japanese wedding toasts, graduation addresses, and farewell speeches: **`ご活躍を願ってやまない`** (endlessly wish for your continued success), **`一日も早い回復を祈ってやまない`** (pray unceasingly for your swift recovery), **`尊敬してやまない恩師`** (a mentor whom I respect endlessly). Keep it strictly for **deeply positive, heartfelt, enduring feelings** (`願う`, `祈る`, `愛する`, `尊敬する`, `期待する`)!",
              "**`Verb / Adj て-form + 敵わない`** (`てかなわない` — literally 'cannot match/stand up to') swings right back into candid, visceral human discomfort: **'so X that I can't stand it / unbearably X!'** You use it for **overwhelmingly unpleasant or exhausting sensations**: `今年の夏は暑くて敵わない` (this summer is unbearably hot!), `隣の工事の音がうるさくて敵わない` (the construction noise next door is unbearably loud!), `毎日残業続きで疲れて敵わない` (unbearably exhausted from nonstop overtime!). Notice the contrast with N2 `〜てたまらない`: `たまらない` works for positive cravings too (`嬉しくてたまらない`), whereas **`て敵わない`** is almost exclusively for **annoying, exhausting, or unpleasant burdens**!",
              "Finally, **`Modifier + 思いをする`** (`おもいをする`) means **'to experience a [certain] feeling / to go through an [emotional] ordeal or moment'**—especially **`悔しい思いをする`** (go through a bitter/frustrating experience), **`恥ずかしい思いをする`** (have an embarrassing experience), **`怖い思いをする`** (have a frightening scare), or **`温かい思いをする`** (have a heartwarming experience). It turns an adjective into a lived story!",
              "Pay attention to that everyday versatility: whereas **`を禁じ得ない`**, **`に忍びない`**, and **`てやまない`** shine in formal speeches, essays, and heartfelt letters, **`て敵わない`** and **`思いをする`** slip effortlessly into natural conversation with friends and coworkers—giving you complete mastery across both ceremonial halls and humid Tokyo summer sidewalks! Even better, on the JLPT N1 exam, knowing which expressions require a **positive heartfelt verb** (`てやまない`), which require a **formal emotion noun** (`を禁じ得ない`), and which require an **unpleasant burden** (`て敵わない`) lets you eliminate wrong multiple-choice options in seconds without second-guessing.",
              "Once you start listening closely during Japanese graduation addresses, company retirement toasts, and documentary narrations, you will hear these exact phrases carrying the emotional peak of the entire room—turning polite formality into genuine warmth, heartfelt gratitude, sincere empathy, quiet courage, and unforgettable human depth that stays with listeners long after the final applause fades away into the night.",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt Toasts, Unbearable Burdens & Lived Feelings",
            items: [
              {
                jp: "新天地でのご健康とさらなるご活躍を、心よりお祈りしてやみません。",
                markup:
                  "{新天地|しんてんち}でのご{健康|けんこう}とさらなるご{活躍|かつやく}を、{心|こころ}よりお{祈|いの}りしてやみません。",
                en: "From the bottom of my heart, I wish endlessly for your health and continued success in your new chapter.",
                literal: "New-world at honored-health and further honored-activity, heart-from praying-cease-not.",
              },
              {
                jp: "健司さんは、私にとって人生の師として尊敬してやまない存在だ。",
                markup:
                  "{健司|けんじ}さんは、{私|わたし}にとって{人生|じんせい}の{師|し}として{尊敬|そんけい}してやまない{存在|そんざい}だ。",
                en: "To me, Kenji-san is someone I respect endlessly as a mentor in life.",
                literal: "Kenji-san, me for life's teacher as respecting-ceases-not existence is.",
              },
              {
                jp: "梅雨の時期は毎日ジメジメと蒸し暑くて敵わない。",
                markup: "{梅雨|つゆ}の{時期|じき}は{毎日|まいにち}ジメジメと{蒸|む}し{暑|あつ}くて{敵|かな}わない。",
                en: "During the rainy season, it's unbearably muggy and humid every single day!",
                literal: "Rainy-season period every-day damply muggy-hot cannot-match.",
              },
              {
                jp: "初めてのプレゼンで原稿を忘れてしまい、本当に冷や汗が出るほど恥ずかしい思いをした。",
                markup:
                  "{初|はじ}めてのプレゼンで{原稿|げんこう}を{忘|わす}れてしまい、{本当|ほんとう}に{冷|ひ}や{汗|あせ}が{出|で}るほど{恥|は}ずかしい{思|おも}いをした。",
                en: "I forgot my script during my very first presentation and went through a genuinely sweat-inducing, embarrassing ordeal.",
                literal:
                  "First presentation at script forgot-completely, truly cold-sweat comes-out extent embarrassing feeling-did.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜て敵わない for Joyful Excitement!",
            wrong: {
              jp: "N2に合格できて、嬉しくて敵わない！",
              markup: "N2に{合格|ごうかく}できて、{嬉|うれ}しくて{敵|かな}わない！",
              literal: "Passing N2, I am unbearably burdened by happiness!",
            },
            right: {
              jp: "N2に合格できて、嬉しくてたまらない！",
              markup: "N2に{合格|ごうかく}できて、{嬉|うれ}しくてたまらない！",
              en: "I'm over the moon about passing N2!",
            },
            explanation:
              "Use **`〜てたまらない`** for joyful excitement or intense cravings. Save **`〜て敵わない`** for unpleasant, exhausting, or irritating sensations (`暑くて敵わない`, `うるさくて敵わない`).",
          },
        ],
      },
      {
        id: "farewell-speech-scene",
        heading: "3. Story Scene: The Farewell Toast",
        blocks: [
          {
            type: "scene",
            title: "Sending Off Senior Engineer Tanaka-san",
            location: "Tokyo Office Main Hall · Friday, 6:15 PM",
            lines: [
              {
                speaker: "Sato-san",
                jp: "田中さん、三十年間本当にお疲れさまでした。いつも優しく導いてくださった先輩をお見送りするのは、正直なところ別れを告げるに忍びない気持ちです。",
                markup:
                  "{田中|たなか}さん、{三十年間|さんじゅうねんかん}{本当|ほんとう}にお{疲|つか}れさまでした。いつも{優|やさ}しく{導|みちび}いてくださった{先輩|せんぱい}をお{見送|みおく}りするのは、{正直|しょうじき}なところ{別|わか}れを{告|つ}げるに{忍|しの}びない{気持|きも}ちです。",
                en: "Tanaka-san, thank you so sincerely for thirty wonderful years. Honestly, seeing off a senior who always guided us so kindly makes it almost unbearable to say goodbye.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "私自身、田中さんの誠実な仕事ぶりには敬意と感謝の念を禁じ得ません。どうかこれからもお元気で、第二の人生を満喫されることを願ってやみません。",
                markup:
                  "{私自身|わたしじしん}、{田中|たなか}さんの{誠実|せいじつ}な{仕事|しごと}ぶりには{敬意|けいい}と{感謝|かんしゃ}の{念|ねん}を{禁|きん}じ{得|え}ません。どうかこれからもお{元気|げんき}で、{第二|だいに}の{人生|じんせい}を{満喫|まんきつ}されることを{願|ねが}ってやみません。",
                en: "I myself cannot suppress my deepest respect and gratitude for Tanaka-san's sincere work ethic. I wish endlessly that you stay in great health and enjoy your second chapter to the fullest.",
              },
              {
                speaker: "Leo",
                jp: "（小声で）わあ……日本語のフォーマルな感情表現って、こんなに胸に響くんですね。僕もちょっと涙が出てきました。",
                markup:
                  "（{小声|こごえ}で）わあ……{日本語|にほんご}のフォーマルな{感情表現|かんじょうひょうげん}って、こんなに{胸|むね}に{響|ひび}くんですね。{僕|ぼく}もちょっと{涙|なみだ}が{出|で}てきました。",
                en: "(Whispering) Whoa... formal Japanese emotional expressions really resonate deep in your chest. Even I'm tearing up a little.",
              },
            ],
            punchline:
              "Tanaka-san wiped his eyes, bowed deeply, and joked that the hardest part of retiring was no longer getting free coffee refills in the break room.",
          },
        ],
      },
      {
        id: "summer-walk-scene",
        heading: "4. Story Scene: Walking Home Through Tokyo Humidity",
        blocks: [
          {
            type: "scene",
            title: "From Grand Speeches to Muggy Reality",
            location: "Kichijōji Station Walk Home · Friday, 8:40 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "ふぅ……今日の送別会、すごく感動したね！でも外に出たら夜なのに蒸し暑くて敵わないよ〜。",
                markup:
                  "ふぅ……{今日|きょう}の{送別会|そうべつかい}、すごく{感動|かんどう}したね！でも{外|そと}に{出|で}たら{夜|よる}なのに{蒸|む}し{暑|あつ}くて{敵|かな}わないよ〜。",
                en: "Phew... today's farewell party was so moving! Though stepping outside, it's unbearably muggy even at night!",
              },
              {
                speaker: "Leo",
                jp: "ほんとですね！しかも僕、さっき会場で緊張しすぎてマイクをオンにし忘れて話し始めちゃって、一瞬めちゃくちゃ恥ずかしい思いをしましたよ……。",
                markup:
                  "ほんとですね！しかも{僕|ぼく}、さっき{会場|かいじょう}で{緊張|きんちょう}しすぎてマイクをオンにし{忘|わす}れて{話|はな}し{始|はじ}めちゃって、{一瞬|いっしゅん}めちゃくちゃ{恥|は}ずかしい{思|おも}いをしましたよ……。",
                en: "Seriously! Plus back at the hall I was so nervous I forgot to switch the mic on before speaking, and went through a super embarrassing moment...",
              },
              {
                speaker: "Mika",
                jp: "あはは、あれのおかげで会場が一気に和んだから結果オーライだよ！ほら、コンビニで冷たいアイス買って帰ろう！",
                markup:
                  "あはは、あれのおかげで{会場|かいじょう}が{一気|いっき}に{和|なご}んだから{結果|けっか}オーライだよ！ほら、コンビニで{冷|つめ}たいアイス{買|か}って{帰|かえ}ろう！",
                en: "Ahaha, thanks to that the whole room warmed up instantly, so all's well that ends well! Come on, let's grab cold ice cream at the konbini on the way home!",
              },
            ],
            punchline:
              "In one single evening, Leo experienced both the solemn beauty of `願ってやまない` and the very real human truth of `蒸し暑くて敵わない`.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five N1 Emotional Register Tools",
            body: "• **Noun + を禁じ得ない**: Cannot suppress a strong formal emotion (`驚きを禁じ得ない`, `同情を禁じ得ない`).\n• **V-dict / N + に忍びない**: Cannot bear to / breaks one's heart to (`見るに忍びない`, `見捨てるに忍びない`).\n• **V-て + やまない**: Deeply, endlessly wish/admire/love (`願ってやまない`, `尊敬してやまない`).\n• **V/Adj-て + 敵わない**: Unbearably unpleasant/exhausting (`暑くて敵わない`, `うるさくて敵わない`).\n• **[Modifier] + 思いをする**: Experience a memorable emotional moment (`悔しい思いをする`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "禁じ得ない",
        reading: "きんじえない",
        meaning: "cannot help feeling / cannot suppress",
        note: "Pairs with 驚き, 怒り, 同情, 涙",
      },
      {
        word: "忍びない",
        reading: "しのびない",
        meaning: "cannot bear to; too painful to",
        note: "見るに忍びない = unbearable to watch",
      },
      {
        word: "新天地",
        reading: "しんてんち",
        meaning: "new world; new chapter / new post",
        note: "Classic farewell-speech word",
      },
      {
        word: "落胆",
        reading: "らくたん",
        meaning: "discouragement; crestfallen disappointment",
        note: "落胆する姿 = crestfallen look",
      },
      { word: "敬意", reading: "けいい", meaning: "respect; esteem", note: "敬意を表する = express respect" },
      { word: "満喫", reading: "まんきつ", meaning: "enjoying to the fullest", note: "旅行／人生を満喫する" },
      {
        word: "送別会",
        reading: "そうべつかい",
        meaning: "farewell party",
        note: "Major Japanese workplace tradition",
      },
      {
        word: "和む",
        reading: "なごむ",
        meaning: "to soften; warm up; become relaxed",
        note: "会場が和む = the room relaxes",
      },
    ],
    miniChecks: [
      {
        id: "n1-159-check-1",
        prompt: "Which noun pairs most naturally with を禁じ得ない?",
        choices: ["驚き (おどろき)", "テーブル", "図書館", "コーヒー"],
        answerIndex: 0,
        explanation:
          "**`を禁じ得ない`** pairs with strong formal emotion nouns like `驚き`, `同情`, `怒り`, `涙`, and `感謝の念`.",
      },
      {
        id: "n1-159-check-2",
        prompt: "Fill in the blank in a heartfelt wedding toast: お二人の末永いお幸せを（　）やみません。",
        choices: ["祈るに", "祈って", "祈らなくて", "祈り"],
        answerIndex: 1,
        explanation: "**`Verb て-form + やまない`** (`祈ってやみません`) expresses an endless, heartfelt wish.",
      },
      {
        id: "n1-159-check-3",
        prompt: "What does 「雨の中で震える犬をそのまま見捨てるに忍びなかった」 mean?",
        choices: [
          "I couldn't wait to walk past the dog.",
          "I couldn't bear to abandon the shivering dog in the rain.",
          "I was too hot to look at the dog.",
          "I endlessly wished for rain.",
        ],
        answerIndex: 1,
        explanation:
          "**`V-dict + に忍びない`** expresses deep compassion—being unable to bear doing something heartless or painful.",
      },
      {
        id: "n1-159-check-4",
        prompt: "Which sentence uses 〜て敵わない naturally?",
        choices: [
          "大好きなバンドのライブに行けて、楽しくて敵わない！",
          "連日の猛暑で外に出るのがつらくて敵わない。",
          "合格を願って敵わない。",
          "先生を尊敬して敵わない。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜て敵わない`** is reserved for overwhelmingly unpleasant, exhausting, or painful sensations (`つらくて敵わない`, `暑くて敵わない`).",
      },
    ],
    takeaway:
      "Elevate your emotional range to JLPT N1: **`を禁じ得ない`** for unstoppable formal feelings, **`に忍びない`** for compassionate reluctance, **`てやまない`** for endless heartfelt wishes, **`て敵わない`** for unbearable burdens, and **`思いをする`** for lived emotional experiences.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare N2 たまらない vs. N1 敵わない",
        reason: "Inspect paired emotional sentences to see how register and positive/negative nuance separate them.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice formal speech vocabulary",
        reason: "Review 新天地, 敬意, 満喫, and 落胆 so Japanese ceremonies and essays read smoothly.",
      },
    ],
  },

  "cannot-leave-undone-okanai": {
    slug: "cannot-leave-undone-okanai",
    hook: {
      setting:
        "Tokyo Office · Friday, 5:45 PM (15 minutes before a three-day weekend) · A critical production bug hits checkout—and Leo refuses to leave until he crushes it",
      text: "Fifteen minutes before a three-day weekend, the office Slack lit up red: a checkout bug had slipped into production. Everyone knew a quick 'oops, sorry!' wouldn't cut it (`謝って済むことではない` / `謝罪だけでは済まない`)—they couldn't get away without identifying the root cause (`原因を突き止めずには済まない`). As Sato-san rolled up his sleeves, Leo looked at the error trace with fiery determination: 'I WILL fix this tonight, just watch me!' (`今夜中に直してみせる`). Welcome to JLPT N1's fierce resolve and inescapable-consequence grammar: **`ずにはおかない`**, **`ずには済まない`**, **`では済まない`**, **`て済むことではない`**, and **`てみせる`**!",
    },
    sections: [
      {
        id: "zuniha-okanai-temiseru",
        heading: "1. Unstoppable Inevitability & Fierce Resolve: 〜ずにはおかない and 〜てみせる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two powerhouse expressions of **certainty and willpower**: **`Verb ない-stem + ずにはおかない`** (or **`ないではおかない`**, with `する` → **`せずにはおかない`**) and **`Verb て-form + みせる`**!",
              "**`〜ずにはおかない`** literally means 'will NOT leave it without doing X'—and it carries **two electrifying N1 meanings**: (1) **Inevitable emotional/social impact** ('will inevitably make everyone feel/do X'): `彼女の圧巻の歌声は、聴く人を感動させずにはおかない` (her breathtaking voice inevitably moves everyone who listens—you cannot help being moved!); `このニュースは社会に大きな波紋を広げずにはおかないだろう` (this news is bound to send huge ripples through society!). (2) **Fierce personal determination** ('I will definitely do X—I won't rest until I do!'): `今度こそ必ず真実を突き止めずにはおかない` (this time I will definitely uncover the truth!).",
              "**`Verb て-form + みせる`** (`て見せる` — literally 'do it and show you!') is pure spoken/narrative **grit and promise**: **'I WILL do it, just watch me!'** Unlike `〜てみる` ('try doing it to see what happens'), **`〜てみせる`** has ZERO hesitation—it is a bold vow made to yourself or to skeptics: `一年以内に必ずJLPT N1に合格してみせる！` (I WILL pass JLPT N1 within a year, just watch!); `今夜中にこのバグを直してみせます！` (I WILL fix this bug tonight!).",
              "Notice a great JLPT N1 reading clue with **`〜ずにはおかない`**: when the subject is a work of art, a dramatic speech, or a major news event, it almost always pairs with a **causative verb** (`感動させずにはおかない`, `涙を流させずにはおかない`, `注目させずにはおかない`), emphasizing that the impact on the audience is completely irresistible. And when the subject is a determined person—like Leo facing a Friday-night bug—**`〜てみせる`** delivers that unmistakable cinematic vow of willpower!",
            ],
          },
          {
            type: "examples",
            title: "Inevitable Impact & Unstoppable Grit",
            items: [
              {
                jp: "あの映画のラストシーンは、どんなに冷静な人でも涙を流させずにはおかない。",
                markup:
                  "あの{映画|えいが}のラストシーンは、どんなに{冷静|れいせい}な{人|ひと}でも{涙|なみだ}を{流|なが}させずにはおかない。",
                en: "The final scene of that movie is guaranteed to bring tears to even the most composed person's eyes.",
                literal: "That movie's last scene, however calm person even tears without-making-shed will-not-leave.",
              },
              {
                jp: "これほど大規模なデータ流出は、企業の信頼を揺るがさずにはおかないだろう。",
                markup:
                  "これほど{大規模|だいきぼ}なデータ{流出|りゅうしゅつ}は、{企業|きぎょう}の{信頼|しんらい}を{揺|ゆ}るがさずにはおかないだろう。",
                en: "A data leak on this scale will inevitably shake public trust in the company.",
                literal: "This-extent large-scale data leak, corporate trust without-shaking will-not-leave probably.",
              },
              {
                jp: "みんなに無理だと言われても、僕は必ず自分の力で成功してみせる。",
                markup:
                  "みんなに{無理|むり}だと{言|い}われても、{僕|ぼく}は{必|かなら}ず{自分|じぶん}の{力|ちから}で{成功|せいこう}してみせる。",
                en: "Even if everyone says it's impossible, I WILL succeed through my own strength—just watch me!",
                literal: "Everyone by impossible being-told even-if, I surely own power-with succeed-and-show.",
              },
              {
                jp: "連休前だからって諦めません！今夜中にこの不具合を直してみせます！",
                markup:
                  "{連休前|れんきゅうまえ}だからって{諦|あきら}めません！{今夜中|こんやじゅう}にこの{不具合|ふぐあい}を{直|なお}してみせます！",
                en: "I'm not giving up just because it's before a long weekend! I WILL fix this bug tonight!",
                literal: "Before-long-weekend just-because won't-give-up! Tonight-within this bug fix-and-show!",
              },
            ],
          },
        ],
      },
      {
        id: "zuniha-sumanai-dewa-sumanai",
        heading: "2. 'Sorry Won't Cut It!': 〜ずには済まない, 〜では済まない, and 〜て済むことではない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare **`ずにはおかない`** with its famous look-alike cousin **`ずには済まない`** (`ずにはすまない` / `ないでは済まない`)! This distinction is one of the highest-yield traps on JLPT N1—and super easy once you know the core verb `済む` ('to be settled / resolved / gotten away with').",
              "**`Verb ない-stem + ずには済まない`** means **'you CANNOT get away without doing X / moral duty or social rules force you to do X!'** Think of consequences and obligations you simply cannot dodge: `人のパソコンを壊したのだから、弁償せずには済まない` (since I broke someone's laptop, I can't get away without compensating them); `あそこまでお世話になった以上、お礼を言わずには済まない` (after receiving that much kindness, I can't possibly leave without thanking them).",
              "Right beside it sit two crisp siblings that say **'it won't end with just X / X alone won't settle this!'**: **`Noun / Plain-clause + では済まない`** (`「すみません」の一言では済まない` — a single 'sorry' won't settle this!; `罰金だけでは済まない` — it won't end with just a fine!) and **`Verb て-form + 済むことではない / 済む問題ではない`** (`謝って済むことではない` — it's not something that can be settled simply by apologizing!). Together, these three patterns draw a crystal-clear line whenever real accountability is required.",
              "Once you recognize the core verb **`済む`** ('to be resolved / settled / gotten away with'), this whole family clicks into place effortlessly: **`ずには済まない`** says you cannot settle the matter without doing X, **`では済まない`** says X alone is far too small to settle the matter, and **`て済むことではない`** solemnly declares that the issue is too serious to be brushed aside with a token gesture. You will hear these constantly in Japanese news reports, workplace post-mortems, and courtroom dramas—and contrasting them directly with **`ずにはおかない`** and **`てみせる`** guarantees you will never mix up external obligation with unstoppable inner resolve!",
              "Think of it as two halves of accountability in real Japanese life: when something goes wrong, **`では済まない`** and **`ずには済まない`** define what responsibility clearly demands, while **`てみせる`** and **`ずにはおかない`** supply the fierce determination, steady grit, calm leadership, and unstoppable momentum needed to step up, own the problem completely, earn everyone's lasting trust, and make things right before the long night is finally over.",
            ],
          },
          {
            type: "examples",
            title: "Inescapable Duty & Real Accountability",
            items: [
              {
                jp: "借りた大切なカメラを壊してしまった以上、きちんと弁償せずには済まない。",
                markup:
                  "{借|か}りた{大切|たいせつ}なカメラを{壊|こわ}してしまった{以上|いじょう}、きちんと{弁償|べんしょう}せずには{済|す}まない。",
                en: "Having broken a precious camera I borrowed, I cannot get away without properly compensating the owner.",
                literal: "Borrowed precious camera broke now-that, properly without-compensating will-not-settle.",
              },
              {
                jp: "顧客に大きな損失を与えてしまったのだから、「うっかりでした」では済まない。",
                markup:
                  "{顧客|こきゃく}に{大|おお}きな{損失|そんしつ}を{与|あた}えてしまったのだから、「うっかりでした」では{済|す}まない。",
                en: "Since we caused a major loss to a client, saying 'it was an accidental slip' won't cut it.",
                literal: "Client to big loss gave because, 'it-was-careless' with-as-for will-not-settle.",
              },
              {
                jp: "安全管理のミスは、担当者一人が謝って済むことではない。",
                markup:
                  "{安全管理|あんぜんかんり}のミスは、{担当者|たんとうしゃ}{一人|ひとり}が{謝|あやま}って{済|す}むことではない。",
                en: "A safety management failure is not something that can be resolved by a single staff member apologizing.",
                literal: "Safety-management mistake, person-in-charge one-person apologizing settles matter is-not.",
              },
              {
                jp: "これだけ体調が悪化しているのに、単なる疲れだと思って放置するわけにはいかない。病院へ行かずには済まないだろう。",
                markup:
                  "これだけ{体調|たいちょう}が{悪化|あっか}しているのに、{単|たん}なる{疲|つか}れだと{思|おも}って{放置|ほうち}するわけにはいかない。{病院|びょういん}へ{行|い}かずには{済|す}まないだろう。",
                en: "With my health deteriorating this much, I can't just brush it off as fatigue. I won't be able to get by without going to the hospital.",
                literal:
                  "This-much health worsening despite, mere fatigue thinking leave-alone cannot. Hospital to without-going won't-settle probably.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Confuse ずにはおかない vs. ずには済まない vs. ずにはいられない!",
            wrong: {
              jp: "この感動的な物語は、読者を泣かせずには済まない。",
              markup:
                "この{感動的|かんどうてき}な{物語|ものがたり}は、{読者|どくしゃ}を{泣|な}かせずには{済|す}まない。",
              literal: "This moving story cannot socially get away without making readers cry.",
            },
            right: {
              jp: "この感動的な物語は、読者を泣かせずにはおかない。",
              markup: "この{感動的|かんどうてき}な{物語|ものがたり}は、{読者|どくしゃ}を{泣|な}かせずにはおかない。",
              en: "This moving story inevitably brings readers to tears.",
            },
            explanation:
              "Keep the famous three-way N1 split crystal clear: **`ずにはいられない`** (N3: *I* can't stop myself from crying), **`ずにはおかない`** (N1: *it* inevitably makes everyone cry / fierce resolve), **`ずには済まない`** (N1: *duty/consequence* means you can't get away without doing it).",
          },
        ],
      },
      {
        id: "friday-bug-scene",
        heading: "3. Story Scene: Fifteen Minutes Before the Long Weekend",
        blocks: [
          {
            type: "scene",
            title: "Red Alert on Friday Evening",
            location: "Tokyo Office · Product Island · Friday, 5:45 PM",
            lines: [
              {
                speaker: "Sato-san",
                jp: "大変だ、決済画面でエラーが出てる！これ、お客様に直接影響するから「連休明けに直します」では済まないぞ！",
                markup:
                  "{大変|たいへん}だ、{決済画面|けっさいがめん}でエラーが{出|で}てる！これ、お{客様|きゃくさま}に{直接|ちょくせつ}{影響|えいきょう}するから「{連休明|れんきゅうあ}けに{直|なお}します」では{済|す}まないぞ！",
                en: "Uh-oh, an error is popping up on the checkout screen! This affects customers directly, so 'we'll fix it after the holiday' won't cut it!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "その通りだ。謝って済むことではないし、今夜中に原因を突き止めて修正せずには済まない。二人とも、すまないが力を貸してくれ。",
                markup:
                  "その{通|とお}りだ。{謝|あやま}って{済|す}むことではないし、{今夜中|こんやじゅう}に{原因|げんいん}を{突|つ}き{止|と}めて{修正|しゅうせい}せずには{済|す}まない。{二人|ふたり}とも、すまないが{力|ちから}を{貸|か}してくれ。",
                en: "Exactly. This isn't something that can be settled with an apology, and we can't leave without pinpointing the cause and fixing it tonight. Sorry, both of you, please lend me a hand.",
              },
              {
                speaker: "Leo",
                jp: "任せてください！ログを見たら原因の箇所が絞れてきました。一時間以内に必ず直してみせます！",
                markup:
                  "{任|まか}せてください！ログを{見|み}たら{原因|げんいん}の{箇所|かしょ}が{絞|しぼ}れてきました。{一時間以内|いちじかんいない}に{必|かなら}ず{直|なお}してみせます！",
                en: "Leave it to me! Looking at the logs, I've already narrowed down the exact spot. I WILL fix this within an hour—just watch!",
              },
            ],
            punchline:
              "Forty-two minutes later, the checkout tests turned green across the board—and Buchō Takahashi treated the entire squad to sizzling yakiniku on the company card.",
          },
        ],
      },
      {
        id: "yakiniku-toast-scene",
        heading: "4. Story Scene: Victory Yakiniku & Unstoppable N1 Resolve",
        blocks: [
          {
            type: "scene",
            title: "Celebrating a Clean Hotfix",
            location: "Kichijōji Yakiniku Restaurant · Friday, 7:30 PM",
            lines: [
              {
                speaker: "Sato-san",
                jp: "いやあ、レオ君のあの集中力、見ていて感心させずにはおかなかったよ！",
                markup:
                  "いやあ、レオ{君|くん}のあの{集中力|しゅうちゅうりょく}、{見|み}ていて{感心|かんしん}させずにはおかなかったよ！",
                en: "Man, Leo, your focus back there couldn't help but impress everyone watching!",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！でも実は僕、さっき慌てて佐藤さんのマグカップを倒して資料を濡らしちゃったから、しっかりお詫びせずには済まないと思って……。",
                markup:
                  "ありがとうございます！でも{実|じつ}は{僕|ぼく}、さっき{慌|あわ}てて{佐藤|さとう}さんのマグカップを{倒|たお}して{資料|しりょう}を{濡|ぬ}らしちゃったから、しっかりお{詫|わ}びせずには{済|す}まないと思って……。",
                en: "Thanks! Actually though, earlier in my rush I knocked over your mug and soaked your notes, so I knew I couldn't get away without properly apologizing...",
              },
              {
                speaker: "Sato-san",
                jp: "ははは、あれくらい笑い話で済むよ！よし、その勢いで今年のJLPT N1も一発で合格してみせてくれよな！",
                markup:
                  "ははは、あれくらい{笑|わら}い{話|ばなし}で{済|す}むよ！よし、その{勢|いきお}いで{今年|ことし}のJLPT N1も{一発|いっぱつ}で{合格|ごうかく}してみせてくれよな！",
                en: "Hahaha, something like that settles easily with a laugh! Come on, ride that momentum and pass JLPT N1 on your very first try—show us how it's done!",
              },
            ],
            punchline:
              "Leo raised his iced oolong tea high and vowed `必ず合格してみせます`—with the exact same fire he'd just used to save Friday night.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Comparison: おかない vs. 済まない vs. てみせる",
            body: "• **〜ずにはおかない**: Inevitable impact (`感動させずにはおかない`) OR fierce resolve.\n• **〜てみせる**: Bold personal vow ('I WILL do it, just watch!' — `直してみせる`).\n• **〜ずには済まない**: Duty/consequence means you cannot get away without doing X (`弁償せずには済まない`).\n• **〜では済まない / 〜て済むことではない**: 'X alone won't settle this / sorry won't cut it.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "突き止める",
        reading: "つきとめる",
        meaning: "to pinpoint; track down (cause/truth)",
        note: "原因を突き止める = find root cause",
      },
      {
        word: "弁償",
        reading: "べんしょう",
        meaning: "compensation; paying for damages",
        note: "Top partner for せずには済まない",
      },
      {
        word: "揺るがす",
        reading: "ゆるがす",
        meaning: "to shake; undermine (trust/foundations)",
        note: "信頼を揺るがす",
      },
      {
        word: "波紋",
        reading: "はもん",
        meaning: "ripples; stir; repercussions",
        note: "波紋を広げる = cause wide ripples",
      },
      { word: "圧巻", reading: "あっかん", meaning: "highlight; breathtaking masterpiece", note: "圧巻の演技／歌声" },
      { word: "損失", reading: "そんしつ", meaning: "loss (financial/business)", note: "大きな損失を与える" },
      { word: "放置", reading: "ほうち", meaning: "leaving untouched / neglecting", note: "問題を放置する" },
      { word: "お詫び", reading: "おわび", meaning: "formal apology", note: "Politer than 謝罪 in spoken apologies" },
    ],
    miniChecks: [
      {
        id: "n1-160-check-1",
        prompt: "Which sentence uses 〜ずにはおかない accurately?",
        choices: [
          "窓を割ってしまったので、弁償せずにはおかない。",
          "彼の力強い演説は、会場の聴衆を感動させずにはおかなかった。",
          "「ごめんなさい」の一言ではおかない。",
          "昨日ラーメンを食べずにはおかなかった。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ずにはおかない`** expresses an inevitable emotional or social impact (`聴衆を感動させずにはおかなかった` — inevitably moved the audience).",
      },
      {
        id: "n1-160-check-2",
        prompt: "Fill in the blank: あれだけ大きなミスをしたのだから、ただ謝るだけ（　）。",
        choices: ["では済まない", "てみせる", "ずにはおかない", "に忍びない"],
        answerIndex: 0,
        explanation:
          "**`〜だけでは済まない`** (`謝るだけでは済まない`) means 'simply apologizing won't settle this / won't cut it.'",
      },
      {
        id: "n1-160-check-3",
        prompt: "How does 「やってみる」 differ from 「やってみせる」?",
        choices: [
          "やってみる = try it out to see what happens; やってみせる = boldly vow 'I WILL accomplish it, just watch!'",
          "やってみる is formal N1; やってみせる is casual N5.",
          "やってみせる means 'cannot do it.'",
          "They have the exact same meaning.",
        ],
        answerIndex: 0,
        explanation:
          "**`〜てみせる`** carries fierce determination and a bold promise to succeed (`合格してみせる`, `直してみせる`).",
      },
      {
        id: "n1-160-check-4",
        prompt: "Choose the best fit for inescapable duty: 友達の自転車を壊した以上、修理代を払わ（　）。",
        choices: ["ずには済まない", "てみせる", "べくもない", "て敵わない"],
        answerIndex: 0,
        explanation: "**`払わずには済まない`** means 'cannot get away without paying for the repairs.'",
      },
    ],
    takeaway:
      "Speak with N1 resolve and accountability: **`〜ずにはおかない`** for inevitable impact or fierce resolve, **`〜てみせる`** for bold personal vows, **`〜ずには済まない`** for inescapable obligations, and **`〜では済まない / 〜て済むことではない`** whenever 'sorry' isn't enough.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast おかない vs. 済まない vs. いられない",
        reason: "See all three 〜ずには patterns side by side so you never confuse them on JLPT N1.",
      },
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Practice causative & ない-stems",
        reason: "Causative + ずにはおかない (`感動させずにはおかない`) is a signature N1 pattern worth drilling.",
      },
    ],
  },
};
