/**
 * JLPT N2 Lessons — Batch 8 (Lessons 141–144).
 *
 * Covers:
 * - Lesson 141: Formal Framing: Debates, Basis & Guidance (をめぐって・に関わる・に基づいて・をもとに・に沿って・の下で)
 * - Lesson 142: Depending On, In Response To & As You Please (に応じて・に応えて・に向かって・次第で・ままに)
 * - Lesson 143: On the Occasion Of, Prior To & Spanning (に際して・にあたって・に先立ち・にわたって・にて)
 * - Lesson 144: Turning Points & After All That (をきっかけに・を契機に・あげく・末に)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "formal-framing-n2": {
    slug: "formal-framing-n2",
    hook: {
      setting:
        "Kichijōji Community Bulletin Board, outside Inokashira-dōri · Saturday morning · A suspiciously polished municipal poster and one very passionate neighborhood debate",
      text: "Leo was simply trying to buy a warm melon-pan when he spotted a crowd of twelve neighbors—plus Kenji-san in his coffee apron and Mika clutching an iced matcha—staring intently at a laminated city notice taped to the community board. The headline read: 「{広場|ひろば}の{再開発|さいかいはつ}をめぐって」 ('Concerning the debate surrounding the plaza redevelopment'). Within ninety seconds, Leo realized this single sheet of municipal paper was a goldmine of JLPT N2 formal framing: debates surrounding an issue (`をめぐって`), matters affecting daily life (`に関わる`), plans based on official surveys (`に基づいて`) or inspired by resident sketches (`をもとに`), construction proceeding along strict guidelines (`に沿って`), and everything happening under the supervision of an urban-planning professor (`の下で`). Also, someone had drawn a tiny protest cat in the bottom margin that looked suspiciously like Mochi.",
    },
    sections: [
      {
        id: "megutte-kakawaru",
        heading: "1. Debating Around & Affecting: 〜をめぐって and 〜に関わる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When Japanese newspapers, town-hall notices, or JLPT N2 reading passages describe a **controversy, competition, or multi-sided debate**, they rarely use plain `〜について` ('about'). Instead, they reach for **`Noun + をめぐって`** (or **`Noun + をめぐる + Noun`** when modifying a noun directly). Literally, `めぐる` means 'to circle around'—so picture two or more parties orbiting the exact same central issue, arguing, competing, or negotiating over it!",
              "Because **`をめぐって`** carries that built-in sense of circling contention, the second half of the sentence almost always features words like `議論` (debate), `対立` (opposition/clash), `争い` (dispute), `意見が分かれる` (opinions are divided), or `話し合い` (discussion). You would NOT say `天気予報をめぐってテレビを見た` ('I watched TV surrounding the weather forecast') unless two meteorologists were locked in an epic debate over whether it would rain!",
              "Right beside it sits **`Noun + に関わる`** ('to relate closely to / to affect / to have a serious bearing on'). Unlike neutral `に関係する` ('to be connected to'), **`に関わる`** carries genuine weight and stakes. You see it constantly with high-importance nouns like `命に関わる` (a matter of life and death), `信用に関わる` (affects credibility/trust), `将来に関わる` (affects one's future), and `地域住民の生活に関わる` (impacts local residents' daily lives). When you want a formal noun modifier, use **`〜に関わる + Noun`** (`生活に関わる問題`).",
            ],
          },
          {
            type: "examples",
            title: "Debates & High-Stakes Issues in Formal Japanese",
            items: [
              {
                jp: "駅前の広場の再開発をめぐって、住民の間で激しい議論が続いている。",
                markup:
                  "{駅前|えきまえ}の{広場|ひろば}の{再開発|さいかいはつ}をめぐって、{住民|じゅうみん}の{間|あいだ}で{激|はげ}しい{議論|ぎろん}が{続|つづ}いている。",
                en: "A heated debate continues among residents surrounding the redevelopment of the plaza in front of the station.",
                literal:
                  "Station-front plaza redevelopment circling-around, among residents fierce debate is continuing.",
              },
              {
                jp: "新しい図書館の建設をめぐる意見交換会が、来週の土曜日に開かれる。",
                markup:
                  "{新|あたら}しい{図書館|としょかん}の{建設|けんせつ}をめぐる{意見交換会|いけんこうかんかい}が、{来週|らいしゅう}の{土曜日|どようび}に{開|ひら}かれる。",
                en: "A public forum concerning the construction of the new library will be held next Saturday.",
                literal:
                  "New library construction circling opinion-exchange-meeting, next week's Saturday at will-be-opened.",
              },
              {
                jp: "個人情報の流出は、会社の信用に関わる重大な問題だ。",
                markup:
                  "{個人情報|こじんじょうほう}の{流出|りゅうしゅつ}は、{会社|かいしゃ}の{信用|しんよう}に{関|かか}わる{重大|じゅうだい}な{問題|もんだい}だ。",
                en: "A leak of personal data is a grave issue that affects the company's credibility.",
                literal: "Personal information leak-as-for, company's trust to relates-critically serious problem is.",
              },
              {
                jp: "古いベンチを残すかどうかは、お年寄りの日々の暮らしにも関わる話だ。",
                markup:
                  "{古|ふる}いベンチを{残|のこ}すかどうかは、お{年寄|としよ}りの{日々|ひび}の{暮|く}らしにも{関|かか}わる{話|はなし}だ。",
                en: "Whether to keep the old benches is a matter that also affects elderly residents' daily lives.",
                literal: "Old benches leave whether-or-not, elderly people's daily living to-also pertains story is.",
              },
            ],
          },
        ],
      },
      {
        id: "motozuite-moto-ni",
        heading: "2. Solid Foundation vs. Creative Springboard: 〜に基づいて vs. 〜をもとに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "English translates both **`Noun + に基づいて`** (`にもとづいて`) and **`Noun + をもとに (して)`** as 'based on,' which makes them one of the most famous pairs on the JLPT N2! Fortunately, the distinction is crystal clear once you picture an architect versus a novelist.",
              "**`〜に基づいて`** is the **architect's blueprint**: it means faithfully grounded in **objective facts, official data, laws, rules, contracts, or survey results**—you follow the foundation strictly without inventing things. Its noun-modifying form is **`〜に基づく + Noun`** (`データに基づく判断`). Think: `法律に基づいて` (based on the law), `調査結果に基づいて` (based on survey findings), `契約に基づいて` (in accordance with the contract).",
              "**`〜をもとに (して)`** is the **novelist's raw material**: it takes an existing story, experience, idea, sketch, or ingredient as a **starting point or inspiration** and builds something new on top of it! Its noun-modifying form is **`〜をもとにした + Noun`** (`実話をもとにした映画` — a movie based on a true story). You can also use `をもとに` for drafts or proposals built from feedback (`住民の意見をもとに案を作る`). Notice the subtle beauty: a movie based on a true story ALWAYS uses **`をもとに`** (because directors adapt and dramatize), NEVER `に基づいて` (which would sound like a courtroom compliance audit)!",
            ],
          },
          {
            type: "examples",
            title: "Fact-Grounded Rules vs. Creative Source Material",
            items: [
              {
                jp: "この再開発計画は、昨年の住民アンケートの結果に基づいて作成されました。",
                markup:
                  "この{再開発計画|さいかいはつけいかく}は、{昨年|さくねん}の{住民|じゅうみん}アンケートの{結果|けっか}に{基|もと}づいて{作成|さくせい}されました。",
                en: "This redevelopment plan was drafted strictly based on the results of last year's resident survey.",
                literal: "This redevelopment plan, last year's resident survey results grounded-on was created.",
              },
              {
                jp: "客観的なデータに基づく説明でないと、町内会の皆さんは納得しない。",
                markup:
                  "{客観的|きゃっかんてき}なデータに{基|もと}づく{説明|せつめい}でないと、{町内会|ちょうないかい}の{皆|みな}さんは{納得|なっとく}しない。",
                en: "Unless it's an explanation based on objective data, the neighborhood association members won't be convinced.",
                literal:
                  "Objective data grounded-on explanation if-not, neighborhood association everyone won't be convinced.",
              },
              {
                jp: "この広場の新デザインは、地元の小学生が描いた絵をもとに作られたそうだ。",
                markup:
                  "この{広場|ひろば}の{新|しん}デザインは、{地元|じもと}の{小学生|しょうがくせい}が{描|えが}いた{絵|え}をもとに{作|つく}られたそうだ。",
                en: "I hear the new plaza design was created based on drawings made by local elementary school kids.",
                literal:
                  "This plaza's new design, local elementary students drew pictures as-material was made I-hear.",
              },
              {
                jp: "健司さんのエッセイをもとにした短編ドラマが、地元のケーブルテレビで放送された。",
                markup:
                  "{健司|けんじ}さんのエッセイをもとにした{短編|たんぺん}ドラマが、{地元|じもと}のケーブルテレビで{放送|ほうそう}された。",
                en: "A short drama inspired by Kenji-san's essay aired on local cable TV.",
                literal: "Kenji-san's essay used-as-base short drama, local cable TV on was broadcast.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Audit a Novel with に基づいて!",
            wrong: {
              jp: "この映画は実話に基づいて作られたロマンチック・コメディです。",
              markup: "この{映画|えいが}は{実話|じつわ}に{基|もと}づいて{作|つく}られたロマンチック・コメディです。",
              literal: "This movie is a romantic comedy manufactured in strict legal compliance with a true story.",
            },
            right: {
              jp: "この映画は実話をもとに作られたロマンチック・コメディです。",
              markup: "この{映画|えいが}は{実話|じつわ}をもとに{作|つく}られたロマンチック・コメディです。",
              en: "This movie is a romantic comedy based on a true story.",
            },
            explanation:
              "Use **`をもとに (して)`** whenever creative work (novels, films, recipes, sketches, prototypes) adapts or draws inspiration from a source. Save **`に基づいて`** for strict adherence to laws, policies, data, and official standards.",
          },
          {
            type: "scene",
            title: "Blueprint vs. Sketchbook",
            location: "Kichijōji Community Hall · Public Forum Q&A",
            lines: [
              {
                speaker: "Resident",
                jp: "すみません、この広場の予算案は本当に昨年の調査データに基づいて作られたんですか？",
                markup:
                  "すみません、この{広場|ひろば}の{予算案|よさんあん}は{本当|ほんとう}に{昨年|さくねん}の{調査|ちょうさ}データに{基|もと}づいて{作|つく}られたんですか？",
                en: "Excuse me, was this plaza budget proposal really drafted based on last year's survey data?",
              },
              {
                speaker: "City Planner",
                jp: "はい、すべての数字は公式データに基づいて算出しております。一方、ベンチの曲線デザインは地元の方々のスケッチをもとにいたしました。",
                markup:
                  "はい、すべての{数字|すうじ}は{公式|こうしき}データに{基|もと}づいて{算出|さんしゅつ}しております。{一方|いっぽう}、ベンチの{曲線|きょくせん}デザインは{地元|じもと}の{方々|かたがた}のスケッチをもとにいたしました。",
                en: "Yes, every figure was calculated strictly based on official data. Meanwhile, the curved bench design was inspired by local residents' sketches.",
              },
              {
                speaker: "Leo",
                jp: "おお、データに基づいて数字を出して、絵をもとにデザインする……完璧な使い分けですね！",
                markup:
                  "おお、データに{基|もと}づいて{数字|すうじ}を{出|だ}して、{絵|え}をもとにデザインする……{完璧|かんぺき}な{使|つか}い{分|わ}けですね！",
                en: "Whoa, calculating numbers strictly on data, and designing from drawings... textbook distinction!",
              },
            ],
            punchline:
              "The planner smiled, relieved that at least one person in the front row was taking grammar notes instead of shouting about bicycle parking.",
          },
        ],
      },
      {
        id: "sotte-moto-de",
        heading: "3. Following the Track & Under the Umbrella: 〜に沿って and 〜の下で",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next on the municipal notice are two wonderfully visual spatial metaphors that show up everywhere in business and academic Japanese: **`Noun + に沿って`** (`にそって`) and **`Noun + の下で`** (`のもとで` / `のもとに`).",
              "**`〜に沿って`** literally means 'along (a physical line)'—like walking along a river (`川に沿って歩く`) or a railway track (`線路に沿って`). At JLPT N2, it shifts into an abstract guideline metaphor: **'in accordance with / following along (a policy, plan, manual, theme, or wishes)'**! Its noun-modifying form is **`〜に沿った + Noun`** (`方針に沿った提案` — a proposal aligned with the policy). If `に基づいて` is the concrete foundation beneath your feet, `に沿って` is the painted lane guiding every step forward.",
              "**`〜の下で` / `〜の下に`** (written `の下で` or in hiragana `のもとで`) literally means 'beneath / under,' and expresses two elegant formal nuances: (1) **under the guidance, mentorship, or supervision of a person/organization** (`有名な建築家の下で学ぶ` — study under a famous architect; `監督の指導の下で` — under the coach's guidance), and (2) **under a specific condition, agreement, or environment** (`平等の原則の下に` — under the principle of equality; `厳しい条件の下で` — under strict conditions). Notice how clean the contrast is: `の下で` emphasizes the environment or mentor you operate inside, while `の下に` often appears with abstract ideals, banners, or formal principles (`「緑を守る」というスローガンの下に集まった`).",
            ],
          },
          {
            type: "examples",
            title: "Guidelines & Mentorship in Action",
            items: [
              {
                jp: "工事は市の環境ガイドラインに沿って、慎重に進められる予定です。",
                markup:
                  "{工事|こうじ}は{市|し}の{環境|かんきょう}ガイドラインに{沿|そ}って、{慎重|しんちょう}に{進|すす}められる{予定|よてい}です。",
                en: "The construction is scheduled to proceed carefully in accordance with the city's environmental guidelines.",
                literal: "Construction, city's environmental guidelines along, carefully to-be-advanced schedule is.",
              },
              {
                jp: "住民の要望に沿った新しいベンチの配置案が、ようやく承認された。",
                markup:
                  "{住民|じゅうみん}の{要望|ようぼう}に{沿|そ}った{新|あたら}しいベンチの{配置案|はいちあん}が、ようやく{承認|しょうにん}された。",
                en: "A new bench layout proposal aligned with residents' requests was finally approved.",
                literal: "Residents' requests along-going new bench layout plan, finally was approved.",
              },
              {
                jp: "今回のプロジェクトは、都市計画の専門家の指導の下で進められている。",
                markup:
                  "{今回|こんかい}のプロジェクトは、{都市計画|としけいかく}の{専門家|せんもんか}の{指導|しどう}の{下|もと}で{進|すす}められている。",
                en: "This project is being carried out under the guidance of an urban-planning specialist.",
                literal: "This-time project, urban-planning specialist's guidance under is being advanced.",
              },
              {
                jp: "厳しい予算条件の下で、ここまで美しい広場を設計したのは見事だ。",
                markup:
                  "{厳|きび}しい{予算条件|よさんじょうけん}の{下|もと}で、ここまで{美|うつく}しい{広場|ひろば}を{設計|せっけい}したのは{見事|みごと}だ。",
                en: "Designing a plaza this beautiful under strict budget constraints is truly impressive.",
                literal: "Strict budget conditions under, up-to-here beautiful plaza designing is splendid.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Cheat Sheet: The 6 Formal Framing Anchors",
            body: "• **〜をめぐって / 〜をめぐるN** = surrounding a debate/dispute (conflict or multiple viewpoints)\n• **〜に関わる** = closely affects / has high stakes for (trust, life, daily living)\n• **〜に基づいて / 〜に基づくN** = strictly grounded in facts, data, rules, or laws\n• **〜をもとに(して) / 〜をもとにしたN** = inspired by or built from source material/ideas\n• **〜に沿って / 〜に沿ったN** = following along a guideline, policy, theme, or physical line\n• **〜の下で / 〜の下に** = under someone's mentorship/supervision or under a condition/principle",
          },
        ],
      },
      {
        id: "bulletin-board-scene",
        heading: "4. Story Scene: The Great Kichijōji Plaza Debate",
        blocks: [
          {
            type: "scene",
            title: "Democracy by the Melon-Pan Bakery",
            location: "Inokashira-dōri Community Bulletin Board · Saturday, 10:15 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "見て、レオ。この駅前の広場の再開発をめぐって、もう掲示板の前が小さな会議室みたいになってるよ。",
                markup:
                  "{見|み}て、レオ。この{駅前|えきまえ}の{広場|ひろば}の{再開発|さいかいはつ}をめぐって、もう{掲示板|けいじばん}の{前|まえ}が{小|ちい}さな{会議室|かいぎしつ}みたいになってるよ。",
                en: "Look, Leo. Over the redevelopment of the plaza in front of the station, the area in front of the bulletin board has already turned into a mini conference room.",
              },
              {
                speaker: "Kenji-san",
                jp: "まあ、あそこの木陰を残すかどうかは、夏場の近所の暮らしに関わる大事な話だからな。",
                markup:
                  "まあ、あそこの{木陰|こかげ}を{残|のこ}すかどうかは、{夏場|なつば}の{近所|きんじょ}の{暮|く}らしに{関|かか}わる{大事|だいじ}な{話|はなし}だからな。",
                en: "Well, whether they keep the tree shade over there is an important matter that affects neighborhood life in the summer.",
              },
              {
                speaker: "Leo",
                jp: "あ、でもよく読んでください！この計画、昨年の住民アンケートに基づいて作られたって書いてありますよ。しかも新しい噴水は、地元の子どもたちの絵をもとにデザインされたみたいです。",
                markup:
                  "あ、でもよく{読|よ}んでください！この{計画|けいかく}、{昨年|さくねん}の{住民|じゅうみん}アンケートに{基|もと}づいて{作|つく}られたって{書|か}いてありますよ。しかも{新|あたら}しい{噴水|ふんすい}は、{地元|じもと}の{子|こ}どもたちの{絵|え}をもとにデザインされたみたいです。",
                en: "Oh, wait—read it closely! It says this plan was created based on last year's resident survey. And the new fountain was apparently designed from drawings by local kids!",
              },
              {
                speaker: "Mika",
                jp: "本当だ！「緑を守る」という方針に沿って、大学教授の監修の下で工事を進めるって書いてある。……あれ、一番下の余白に猫の絵が描いてない？",
                markup:
                  "{本当|ほんとう}だ！「{緑|みどり}を{守|まも}る」という{方針|ほうしん}に{沿|そ}って、{大学教授|だいがくきょうじゅ}の{監修|かんしゅう}の{下|もと}で{工事|こうじ}を{進|すす}めるって{書|か}いてある。……あれ、{一番下|いちばんした}の{余白|よはく}に{猫|ねこ}の{絵|え}が{描|か}いてない？",
                en: "It's true! It says they'll carry out construction along the 'Protect Greenery' policy under the supervision of a university professor. ...Wait, isn't there a cat drawn in the bottom margin?",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、それは昨日もちをモデルに近所の小学生が落書きしたんだろう。「日向ぼっこスペースを死守せよ」ってな。",
                markup:
                  "はは、それは{昨日|きのう}もちをモデルに{近所|きんじょ}の{小学生|しょうがくせい}が{落書|らくが}きしたんだろう。「{日向|ひなた}ぼっこスペースを{死守|ししゅ}せよ」ってな。",
                en: "Haha, a neighborhood elementary student probably doodled that yesterday using Mochi as a model. 'Defend the sunbathing spot at all costs!'",
              },
            ],
            punchline:
              "When Leo attended the public forum the following week, the architect actually added a south-facing wooden bench—officially aligned with resident feedback (`要望に沿って`) and unofficially inspired by Mochi's afternoon nap schedule (`をもとに`).",
          },
          {
            type: "callout",
            kind: "culture",
            title: "Reading Japanese Municipal Notices Without Panicking",
            body: "Japanese ward offices (`区役所`), train stations, and neighborhood associations (`町内会`) love dense nominal framing—phrases like `〜をめぐり`, `〜に基づき`, `〜に沿い`, and `〜の下`. Notice those stem endings (`めぐり`, `基づき`, `沿い`)! In formal print, the `〜て` form is often swapped for the `ます`-stem (`連用形`) to sound crisp and official, with the exact same meaning.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "再開発",
        reading: "さいかいはつ",
        meaning: "redevelopment (urban)",
        note: "Frequent topic with をめぐって",
      },
      {
        word: "議論",
        reading: "ぎろん",
        meaning: "debate; argument; discussion",
        note: "Classic partner for をめぐって",
      },
      {
        word: "関わる",
        reading: "かかわる",
        meaning: "to affect; to relate closely to",
        note: "Used for high-stakes matters",
      },
      {
        word: "基づく",
        reading: "もとづく",
        meaning: "to be based on (facts/rules)",
        note: "Uses に基づいて / に基づくN",
      },
      { word: "方針", reading: "ほうしん", meaning: "policy; course of action", note: "Often paired with に沿って" },
      {
        word: "監修",
        reading: "かんしゅう",
        meaning: "editorial or expert supervision",
        note: "Often paired with の下で",
      },
      {
        word: "客観的",
        reading: "きゃっかんてき",
        meaning: "objective (vs. subjective)",
        note: "な-adjective; common in N2 reading",
      },
      {
        word: "承認",
        reading: "しょうにん",
        meaning: "approval; authorization",
        note: "Formal business/municipal verb (する)",
      },
    ],
    miniChecks: [
      {
        id: "n2-141-check-1",
        prompt: "Which sentence uses 〜に基づいて vs. 〜をもとに accurately?",
        choices: [
          "この小説は作者の体験に基づいて書かれたファンタジーです。",
          "この映画は実話をもとに作られた感動作です。",
          "法律をもとにした罰金が科せられた。",
          "レシピに基づいて勝手に材料を全部変えた。",
        ],
        answerIndex: 1,
        explanation:
          "Creative works adapted from real events use **`をもとに`** (`実話をもとに作られた`). Laws and strict standards use **`に基づいて`**.",
      },
      {
        id: "n2-141-check-2",
        prompt: "Fill in the blank: 新しいビルの建設（　）、地元住民の間で意見が対立している。",
        choices: ["に沿って", "をめぐって", "をもとに", "の下で"],
        answerIndex: 1,
        explanation:
          "Because opinions are clashing (`意見が対立している`) around a central issue, **`をめぐって`** ('surrounding the dispute over') is the exact match.",
      },
      {
        id: "n2-141-check-3",
        prompt: "What nuance does 会社の信用に関わる carry compared to neutral 関係がある?",
        choices: [
          "It means the issue has nothing to do with the company.",
          "It signals a serious, high-stakes impact on the company's credibility.",
          "It means the company is physically located nearby.",
          "It softens a polite refusal in an email.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜に関わる`** highlights that an issue directly affects something vital—such as life (`命`), credibility (`信用`), or daily livelihood (`暮らし`).",
      },
      {
        id: "n2-141-check-4",
        prompt: "Fill in the blank: 彼女は有名な料理研究家の指導（　）修行を積んだ。",
        choices: ["をめぐって", "の下で", "に関わって", "をもとに"],
        answerIndex: 1,
        explanation:
          "**`〜の下で`** (`のもとで`) expresses working, training, or operating under someone's guidance or supervision (`指導の下で`).",
      },
    ],
    takeaway:
      "Formal Japanese anchors every discussion with precision: use **`をめぐって`** for debates, **`に関わる`** for high-stakes impacts, **`に基づいて`** for strict data/rules, **`をもとに`** for creative source material, **`に沿って`** for guidelines, and **`の下で`** for mentorship or governing conditions.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Analyze formal notices & articles",
        reason:
          "Paste real Japanese news headlines with をめぐって and に基づいて to see their clause structure broken down.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Look up formal N2 nouns",
        reason: "Check collocations for 議論, 方針, 監修, and 承認 to reinforce formal reading comprehension.",
      },
    ],
  },

  "depending-on-oujite-shidai": {
    slug: "depending-on-oujite-shidai",
    hook: {
      setting:
        "Kissaten Kohaku · Tuesday afternoon · Three different coffee roasters humming while Kenji-san explains why no two cups of autumn coffee should taste identical",
      text: "Leo noticed something uncanny at Kissaten Kohaku: in July, his iced pour-over tasted bright and citrusy; in November, the exact same house blend tasted velvety and chocolaty. When he asked Kenji-san if he had secretly swapped suppliers, the master tapped his roasting logbook with a grin. 'We adjust the roast depending on the season (`季節に応じて`), tweak the menu in response to regulars' wishes (`要望に応えて`), and roast straight toward that one perfect winter cup (`理想の一杯に向かって`). Ultimately, the flavor depends entirely on your care (`手間次第で`). Meanwhile, Mochi lives entirely as his whiskers please (`気分のままに`).' Five JLPT N2 patterns, one unforgettable afternoon of caffeine.",
    },
    sections: [
      {
        id: "oujite-shidai",
        heading: "1. Flexible Matching vs. Decisive Factor: 〜に応じて vs. 〜次第で",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both **`Noun + に応じて`** (`におうじて`) and **`Noun + 次第で / 次第だ`** (`しだいで / しだいだ`) can translate into English as 'depending on'—so learners mix them up constantly! The secret is noticing **what kind of relationship** links X and Y.",
              "**`〜に応じて`** means **'matching / adjusting appropriately in proportion to X.'** As X varies (season, age, budget, skill level, number of guests), Y smoothly scales or adapts to fit it! You will see it on menus, gym plans, and HR manuals: `予算に応じてメニューを決める` (decide the menu according to your budget), `体力に応じて運動する` (exercise according to your stamina), `季節に応じた料理` (dishes tailored to the season—using **`に応じた + Noun`**).",
              "**`〜次第で`** (mid-sentence) and **`〜次第だ`** (at the end of a sentence) mean **'entirely determined by X / up to X.'** Instead of smooth scaling, **`次第`** puts the spotlight on the **one decisive factor** that determines the outcome—often with a motivational or philosophical ring: `合格できるかどうかは努力次第だ` (Whether you pass depends entirely on your effort!), `天気次第で中止になる` (Depending on the weather, it may be canceled—weather holds the deciding vote), `考え方次第で毎日が楽しくなる` (Depending on your mindset, every day becomes enjoyable). Watch out: `次第で` can end a sentence as `〜次第だ`, whereas `に応じて` NEVER ends a sentence as `〜に応じだ`!",
            ],
          },
          {
            type: "examples",
            title: "Scaling Smoothly vs. Holding the Deciding Vote",
            items: [
              {
                jp: "この喫茶店では、季節に応じて豆の焙煎度合いを少しずつ変えている。",
                markup:
                  "この{喫茶店|きっさてん}では、{季節|きせつ}に{応|おう}じて{豆|まめ}の{焙煎|ばいせん}{度合|どあ}いを{少|すこ}しずつ{変|か}えている。",
                en: "At this coffee shop, they gradually adjust the roast level of the beans depending on the season.",
                literal: "This coffee-shop at, season matching-to beans' roast-degree little-by-little are changing.",
              },
              {
                jp: "参加者のレベルに応じた教材を用意しますので、初心者の方もご安心ください。",
                markup:
                  "{参加者|さんかしゃ}のレベルに{応|おう}じた{教材|きょうざい}を{用意|ようい}しますので、{初心者|しょしんしゃ}の{方|かた}もご{安心|あんしん}ください。",
                en: "We prepare study materials tailored to each participant's level, so beginners can rest assured.",
                literal:
                  "Participants' level matching materials prepare because, beginner people also please feel-at-ease.",
              },
              {
                jp: "同じ豆でも、お湯の温度と注ぎ方次第で味がまったく変わるんだよ。",
                markup:
                  "{同|おな}じ{豆|まめ}でも、お{湯|ゆ}の{温度|おんど}と{注|そそ}ぎ{方|かた}{次第|しだい}で{味|あじ}がまったく{変|か}わるんだよ。",
                en: "Even with the same beans, the flavor changes completely depending on the water temperature and how you pour.",
                literal:
                  "Same beans even-with, hot-water temperature and pouring-way depending-solely-on taste completely changes.",
              },
              {
                jp: "イベントを屋外で開くかどうかは、当日の天気次第です。",
                markup:
                  "イベントを{屋外|おくがい}で{開|ひら}くかどうかは、{当日|とうじつ}の{天気|てんき}{次第|しだい}です。",
                en: "Whether we hold the event outdoors depends on the weather that day.",
                literal: "Event outdoors hold whether-or-not, day-of weather is-decided-by.",
              },
            ],
          },
        ],
      },
      {
        id: "kotaete-mukatte",
        heading: "2. Answering Expectations & Aiming Forward: 〜に応えて and 〜に向かって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now watch how two kanji twins separate cleanly: **`〜に応じて`** (matching a condition) versus **`〜に応えて`** (`にこたえて`, written with `応えて`, NOT `答えて`!). **`Noun + に応えて`** means **'in response to (expectations, requests, cheers, trust, or demand)'**—living up to someone's hopes by taking action! You hear it in sports interviews (`ファンの応援に応えてホームランを打った` — hit a home run in response to fans' cheers), business launches (`お客様の要望に応えて新商品を開発した` — developed a new product in response to customer requests), and personal gratitude (`両親の期待に応えたい` — I want to live up to my parents' expectations).",
              "Meanwhile, **`Noun + に向かって`** (`にむかって`) starts with literal physical direction—facing someone or heading toward a destination (`駅に向かって歩く`, `観客に向かってお辞儀をする`)—and expands into an inspiring JLPT N2 figurative meaning: **'working toward / moving steadily toward a goal, milestone, or future event'** (`合格に向かって毎日勉強する`, `夢に向かって挑戦する`). Pair it with **`〜に向けて`** (`にむけて`) in your head: `に向かって` emphasizes the **ongoing motion or direction** toward a target, while `に向けて` emphasizes **preparations aimed at** a future date or audience.",
            ],
          },
          {
            type: "examples",
            title: "Rising to Expectations & Marching Toward Goals",
            items: [
              {
                jp: "常連客の熱い要望に応えて、幻のシナモントーストが冬限定で復活した。",
                markup:
                  "{常連客|じょうれんきゃく}の{熱|あつ}い{要望|ようぼう}に{応|こた}えて、{幻|まぼろし}のシナモントーストが{冬限定|ふゆげんてい}で{復活|ふっかつ}した。",
                en: "In response to passionate requests from regulars, the legendary cinnamon toast returned for winter only.",
                literal: "Regulars' warm requests answering-to, phantom cinnamon toast winter-limited revived.",
              },
              {
                jp: "部長の期待に応えられるよう、プレゼン資料を何度も見直した。",
                markup:
                  "{部長|ぶちょう}の{期待|きたい}に{応|こた}えられるよう、プレゼン{資料|しりょう}を{何度|なんど}も{見直|みなお}した。",
                en: "I reviewed the presentation slides over and over so I could live up to Buchō's expectations.",
                literal:
                  "Department-chief's expectations can-answer so-that, presentation materials many-times reviewed.",
              },
              {
                jp: "レオは来月のJLPT N2合格に向かって、毎朝三十分早く起きている。",
                markup:
                  "レオは{来月|らいげつ}のJLPT N2{合格|ごうかく}に{向|む}かって、{毎朝|まいあさ}{三十分|さんじゅっぷん}{早|はや}く{起|お}きている。",
                en: "Leo has been waking up thirty minutes early every morning as he works toward passing JLPT N2 next month.",
                literal: "Leo, next month's JLPT N2 passing facing-toward, every morning 30 minutes early is waking.",
              },
              {
                jp: "春に向かって、井の頭公園の桜のつぼみが少しずつ膨らんできた。",
                markup:
                  "{春|はる}に{向|む}かって、{井|い}の{頭公園|かしらこうえん}の{桜|さくら}のつぼみが{少|すこ}しずつ{膨|ふく}らんできた。",
                en: "Heading into spring, the cherry blossom buds in Inokashira Park have gradually begun to swell.",
                literal: "Spring toward, Inokashira Park's cherry buds little-by-little have swelled.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use に応じて When Living Up to Hopes!",
            wrong: {
              jp: "両親の期待に応じて、一生懸命がんばります。",
              markup: "{両親|りょうしん}の{期待|きたい}に{応|おう}じて、{一生懸命|いっしょうけんめい}がんばります。",
              literal: "Proportionally scaling to my parents' expectations, I will do my best.",
            },
            right: {
              jp: "両親の期待に応えて、一生懸命がんばります。",
              markup: "{両親|りょうしん}の{期待|きたい}に{応|こた}えて、{一生懸命|いっしょうけんめい}がんばります。",
              en: "I'll do my very best to live up to my parents' expectations.",
            },
            explanation:
              "When the noun is an emotional hope, cheer, or request (`期待`, `応援`, `要望`, `リクエスト`), always use **`に応えて`** (`にこたえて`). Reserve **`に応じて`** (`におうじて`) for variable conditions like budget, age, season, or ability.",
          },
          {
            type: "scene",
            title: "The Weekend Hike Debate",
            location: "Kichijōji Station North Exit · Saturday, 8:00 AM",
            lines: [
              {
                speaker: "Daiki",
                jp: "レオ、今日の高尾山ハイキング、体力に応じて初心者コースにしようぜ！",
                markup:
                  "レオ、{今日|きょう}の{高尾山|たかおさん}ハイキング、{体力|たいりょく}に{応|おう}じて{初心者|しょしんしゃ}コースにしようぜ！",
                en: "Leo, for today's Mt. Takao hike, let's pick the beginner trail according to our stamina!",
              },
              {
                speaker: "Leo",
                jp: "賛成！でも山頂のそば屋が開いてるかどうかは、当日の天気次第だよね。",
                markup:
                  "{賛成|さんせい}！でも{山頂|さんちょう}のそば{屋|や}が{開|あ}いてるかどうかは、{当日|とうじつ}の{天気|てんき}{次第|しだい}だよね。",
                en: "Agreed! Though whether the soba shop at the summit is open depends entirely on the weather today.",
              },
              {
                speaker: "Mika",
                jp: "大丈夫、晴れてきたよ！よし、温かいとろろそばに向かって出発しよう！",
                markup:
                  "{大丈夫|だいじょうぶ}、{晴|は}れてきたよ！よし、{温|あたた}かいとろろそばに{向|む}かって{出発|しゅっぱつ}しよう！",
                en: "We're good, it's clearing up! All right, let's head out toward hot tororo soba!",
              },
            ],
            punchline:
              "Nothing motivates a group of Tokyo twenty-somethings to climb a mountain faster than marching boldly toward noodles (`そばに向かって`).",
          },
        ],
      },
      {
        id: "mama-ni",
        heading: "3. Yielding & Letting Go: 〜ままに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in JLPT N4, you learned `〜まま` for leaving a state untouched (`窓を開けたまま寝た` — slept with the window left open). At JLPT N2, **`ままに`** steps into a much more literary, expressive role: **'just as X dictates / letting X carry you / as one pleases.'**",
              "It connects in two classic ways: **`Verb (dictionary / た-form) + ままに`** and **`Noun + のままに`**. Picture two flavors of surrender: (1) **Yielding to someone's instructions or a natural force** (`言われるままにサインした` — signed just as I was told without questioning; `風に吹かれるままに歩く` — walk wherever the wind blows), and (2) **Following your own whim or body freely** (`心のままに描く` — paint freely as your heart desires; `気の向くままに旅をする` — travel wherever the mood takes you; `足の向くままに散歩する` — stroll wherever your feet lead).",
              "Because **`ままに`** sounds slightly poetic and vivid, you will see it all over novels, travel essays, coffee-shop diaries, and JLPT N2 reading passages describing characters who either let go of control or follow pure instinct—just like a certain calico cat sleeping on a warm espresso machine!",
            ],
          },
          {
            type: "examples",
            title: "Following Whims, Instincts & Instructions",
            items: [
              {
                jp: "休日は予定を立てず、気の向くままに吉祥寺の裏通りを歩くのが一番だ。",
                markup:
                  "{休日|きゅうじつ}は{予定|よてい}を{立|た}てず、{気|き}の{向|む}くままに{吉祥寺|きちじょうじ}の{裏通|うらどお}りを{歩|ある}くのが{一番|いちばん}だ。",
                en: "On days off, making no plans and walking Kichijōji's backstreets wherever the mood takes you is the best.",
                literal:
                  "Holiday schedule without-making, spirit-facing as-it-goes Kichijōji backstreets walking is number-one.",
              },
              {
                jp: "店員に勧められるままに、気づいたら高級なコーヒーミルを買ってしまった。",
                markup:
                  "{店員|てんいん}に{勧|すす}められるままに、{気|き}づいたら{高級|こうきゅう}なコーヒーミルを{買|か}ってしまった。",
                en: "Just going along with the clerk's recommendations, before I knew it I had bought a luxury coffee grinder.",
                literal: "Clerk by being-recommended as-it-went, when-noticed high-grade coffee mill ended-up-buying.",
              },
              {
                jp: "もちは日差しの動くままに、一日に三回も昼寝の場所を変える。",
                markup:
                  "もちは{日差|ひざ}しの{動|うご}くままに、{一日|いちにち}に{三回|さんかい}も{昼寝|ひるね}の{場所|ばしょ}を{変|か}える。",
                en: "Following the movement of the sunlight, Mochi changes his nap spot three times a day.",
                literal: "Mochi sunlight moving as-it-goes, in-one-day three-times-even nap spot changes.",
              },
            ],
          },
        ],
      },
      {
        id: "roastery-scene",
        heading: "4. Story Scene: The Winter Blend Tasting",
        blocks: [
          {
            type: "scene",
            title: "Master Kenji's Seasonal Secret",
            location: "Kissaten Kohaku Counter · Tuesday, 4:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、今日のブレンド、夏に飲んだのよりずっとコクがありますね！豆を変えたんですか？",
                markup:
                  "{健司|けんじ}さん、{今日|きょう}のブレンド、{夏|なつ}に{飲|の}んだのよりずっとコクがありますね！{豆|まめ}を{変|か}えたんですか？",
                en: "Kenji-san, today's blend has way more body than the one I drank in summer! Did you change the beans?",
              },
              {
                speaker: "Kenji-san",
                jp: "よく気づいたな、レオ。同じ農園の豆でも、気温や湿度に応じて焙煎時間を変えてるんだよ。",
                markup:
                  "よく{気|き}づいたな、レオ。{同|おな}じ{農園|のうえん}の{豆|まめ}でも、{気温|きおん}や{湿度|しつど}に{応|おう}じて{焙煎時間|ばいせんじかん}を{変|か}えてるんだよ。",
                en: "Good catch, Leo. Even with beans from the same farm, I adjust the roasting time depending on the temperature and humidity.",
              },
              {
                speaker: "Mika",
                jp: "しかも先週、常連さんたちの「冬は深煎りが飲みたい！」っていう要望に応えて、新作も試作中なんでしょう？",
                markup:
                  "しかも{先週|せんしゅう}、{常連|じょうれん}さんたちの「{冬|ふゆ}は{深煎|ふかい}りが{飲|の}みたい！」っていう{要望|ようぼう}に{応|こた}えて、{新作|しんさく}も{試作中|しさくちゅう}なんでしょう？",
                en: "Plus last week, in response to the regulars' requests saying 'We want a dark roast for winter!', you're prototyping a new blend too, right?",
              },
              {
                speaker: "Kenji-san",
                jp: "ああ、来月の発売に向かって毎日テストしてるよ。うまくいくかどうかは、最後の火加減次第だ。",
                markup:
                  "ああ、{来月|らいげつ}の{発売|はつばい}に{向|む}かって{毎日|まいにち}テストしてるよ。うまくいくかどうかは、{最後|さいご}の{火加減|ひかげん}{次第|しだい}だ。",
                en: "Yeah, I'm testing every day heading toward next month's launch. Whether it succeeds depends entirely on the final heat control.",
              },
              {
                speaker: "Leo",
                jp: "わあ、プロの世界だ……。一方でもちは、気の向くままに僕のジャケットの上で寝てますね。",
                markup:
                  "わあ、プロの{世界|せかい}だ……。{一方|いっぽう}でもちは、{気|き}の{向|む}くままに{僕|ぼく}のジャケットの{上|うえ}で{寝|ね}てますね。",
                en: "Whoa, that's the world of a true craftsman... Meanwhile, Mochi is sleeping on top of my jacket just as he pleases.",
              },
            ],
            punchline:
              "Kenji-san handed Leo a free sample cup anyway—because whether a customer can leave on time depends entirely on Mochi's waking schedule (`もちの機嫌次第`).",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Two Very Different Meanings of 次第 (しだい)",
            body: "Don't forget! **`Noun + 次第で / 次第だ`** means 'depending on X' (`努力次第だ`). Later in JLPT N2 (and in business emails like `確認次第ご連絡します`), **`Verb ます-stem + 次第`** means 'as soon as...'! Check what comes right before `次第`—a **Noun** means 'depending on,' while a **Verb stem** means 'as soon as.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "焙煎",
        reading: "ばいせん",
        meaning: "roasting (coffee, tea)",
        note: "Coffee-lover essential noun/する-verb",
      },
      { word: "要望", reading: "ようぼう", meaning: "request; demand; wish", note: "Top collocation for に応えて" },
      { word: "常連客", reading: "じょうれんきゃく", meaning: "regular customer", note: "Often shortened to 常連さん" },
      {
        word: "火加減",
        reading: "ひかげん",
        meaning: "heat control; level of flame",
        note: "Used in cooking & coffee roasting",
      },
      {
        word: "試作",
        reading: "しさく",
        meaning: "trial production; prototyping",
        note: "試作中 = currently prototyping",
      },
      { word: "屋外", reading: "おくがい", meaning: "outdoors", note: "Antonym: 屋内 (おくない)" },
      {
        word: "膨らむ",
        reading: "ふくらむ",
        meaning: "to swell; to expand (buds, hopes)",
        note: "Intransitive; pairs with 期待が膨らむ too",
      },
      {
        word: "気の向くままに",
        reading: "きのむくままに",
        meaning: "wherever the mood takes one",
        note: "Classic set phrase with ままに",
      },
    ],
    miniChecks: [
      {
        id: "n2-142-check-1",
        prompt: "Which pattern fits: 試合に勝てるかどうかは、これからの練習（　）だ。",
        choices: ["に応じて", "に応えて", "次第", "ままに"],
        answerIndex: 2,
        explanation:
          "Only **`次第だ`** can end a sentence to say 'depends entirely on (one decisive factor).' `に応じて` cannot be followed by `だ`.",
      },
      {
        id: "n2-142-check-2",
        prompt: "Choose the natural completion: 予算（　）、旅行のプランを三つ用意しました。",
        choices: ["に応えて", "に応じて", "に向かって", "のままに"],
        answerIndex: 1,
        explanation:
          "**`予算に応じて`** means 'tailored/scaled according to your budget'—matching options to a variable condition.",
      },
      {
        id: "n2-142-check-3",
        prompt: "What does 勧められるままに買った imply?",
        choices: [
          "They researched for weeks before buying.",
          "They simply went along passively with what was recommended and bought it.",
          "They refused the clerk's recommendation politely.",
          "They bought it in response to fans' expectations.",
        ],
        answerIndex: 1,
        explanation:
          "**`Passive Verb + ままに`** (`勧められるままに`, `言われるままに`) describes passively going along with someone else's direction without resisting.",
      },
      {
        id: "n2-142-check-4",
        prompt: "Which sentence uses 〜に応えて accurately?",
        choices: [
          "年齢に応えて入場料が変わります。",
          "ファンの熱い応援に応えて、選手は笑顔で手を振った。",
          "天気に応えてピクニックを中止した。",
          "気の向くに応えて散歩に出かけた。",
        ],
        answerIndex: 1,
        explanation:
          "**`に応えて`** (`にこたえて`) means responding to someone's cheers, expectations, or requests (`ファンの熱い応援に応えて`).",
      },
    ],
    takeaway:
      "Match conditions smoothly with **`に応じて`**, name the decisive factor with **`次第で / 次第だ`**, rise to hopes and requests with **`に応えて`**, push toward a goal with **`に向かって`**, and yield to whims or currents with **`ままに`**.",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N2 abstract nouns",
        reason:
          "Practice high-frequency nouns like 要望, 期待, 予算, and 体力 that pair directly with these five expressions.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare 次第 uses in context",
        reason: "Inspect sentences with Noun + 次第で versus Verb-stem + 次第 to lock in the visual difference.",
      },
    ],
  },

  "occasion-and-span-saishite": {
    slug: "occasion-and-span-saishite",
    hook: {
      setting:
        "Leo's Apartment Mailbox · Thursday evening · A cream-colored envelope embossed with gold cherry blossoms inviting him to the 30th Annual Kichijōji Autumn Culture Festival",
      text: "Most days, Leo's mailbox contains utility bills and pizza flyers. Tonight, however, it held a heavy cream envelope from the Kichijōji Cultural Association inviting Kissaten Kohaku's 'honorary photography volunteer' (that's Leo!) to the city's 30th annual three-day festival. Every single line of the invitation sounded like a ceremonial bow in ink: 'On the occasion of the 30th anniversary (`開催にあたり`), prior to the opening ceremony (`開会に先立ち`), spanning three days (`三日間にわたり`), at the Civic Hall (`市民会館にて`), beginning from 10:00 AM (`午前十時より`).' Welcome to the crisp, stately grammar of Japanese invitations, museum plaques, and official announcements!",
    },
    sections: [
      {
        id: "saishite-atatte",
        heading: "1. Marking the Big Occasion: 〜に際して and 〜にあたって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to say 'when doing X' in everyday Japanese, `〜とき` works just fine. But if you walk up to a podium at a wedding, a graduation, a company launch, or a festival opening and say `今日、始める時に...`, you sound like you're starting a board game. Formal Japanese uses **`〜に際して`** (`にさいして`) and **`〜にあたって`** (`にあたって` / `にあたり`) to elevate the moment to a **special occasion or milestone**!",
              "Both attach to **Verb (dictionary form)** or **Action Noun** (`結婚`, `出発`, `開会`, `ご利用`, `応募`), and both have sleek written equivalents: **`に際し`** / **`に際しての + Noun`** and **`にあたり`** / **`にあたっての + Noun`**.",
              "So how do they differ in nuance? **`〜に際して`** is crisp, objective, and neutral—it means **'at the time of / on the occasion of'** and is hugely popular in official rules, travel instructions, and procedural reminders (`ご搭乗に際してのお願い` — requests when boarding; `お申し込みに際して` — when applying; `帰国に際して` — upon returning to one's home country). **`〜にあたって`** carries a warmer, forward-looking, celebratory or purposeful energy—it means **'on the eve/occasion of embarking on something important'** (`新プロジェクトの開始にあたって一言ご挨拶申し上げます` — on launching the new project, I'd like to say a few words; `独立するにあたって` — when setting out independently). You generally do NOT use `にあたって` for sad or involuntary events like an accident or disaster, whereas `に際して` can frame serious procedures calmly.",
            ],
          },
          {
            type: "examples",
            title: "Ceremonial Milestones & Official Reminders",
            items: [
              {
                jp: "第三十回吉祥寺秋祭りの開催にあたり、地域の皆様に心より御礼申し上げます。",
                markup:
                  "{第三十回|だいさんじゅっかい}{吉祥寺|きちじょうじ}{秋祭|あきまつ}りの{開催|かいさい}にあたり、{地域|ちいき}の{皆様|みなさま}に{心|こころ}より{御礼|おんれい}{申|もう}し{上|あ}げます。",
                en: "On the occasion of holding the 30th Kichijōji Autumn Festival, we express our heartfelt gratitude to everyone in the community.",
                literal:
                  "30th Kichijōji Autumn Festival holding on-the-occasion-of, local everyone to from-heart thanks humbly-offer.",
              },
              {
                jp: "新しい事業を始めるにあたって、まず市場調査を徹底的に行った。",
                markup:
                  "{新|あたら}しい{事業|じぎょう}を{始|はじ}めるにあたって、まず{市場調査|しじょうちょうさ}を{徹底的|てっていてき}に{行|おこな}った。",
                en: "In launching the new business, we first conducted thorough market research.",
                literal: "New business starting on-embarking-upon, first market research thoroughly carried-out.",
              },
              {
                jp: "会場へのご入場に際して、受付にて招待状をご提示ください。",
                markup:
                  "{会場|かいじょう}へのご{入場|にゅうじょう}に{際|さい}して、{受付|うけつけ}にて{招待状|しょうたいじょう}をご{提示|ていじ}ください。",
                en: "Upon entering the venue, please present your invitation at the reception desk.",
                literal: "Venue into honored-entry on-the-occasion-of, reception at invitation please-present.",
              },
              {
                jp: "海外出張に際しての注意事項が、総務部からメールで届いた。",
                markup:
                  "{海外出張|かいがいしゅっちょう}に{際|さい}しての{注意事項|ちゅういじこう}が、{総務部|そうむぶ}からメールで{届|とど}いた。",
                en: "A list of precautions for overseas business trips arrived by email from General Affairs.",
                literal:
                  "Overseas business-trip on-the-occasion-of precautions, General Affairs from by-email arrived.",
              },
            ],
          },
        ],
      },
      {
        id: "sakidachi-watatte",
        heading: "2. Prior To & Spanning Across: 〜に先立ち and 〜にわたって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Right after announcing the occasion, formal notices almost always tell you two practical things: **what happens beforehand** and **how wide or long the event stretches**.",
              "For 'prior to / ahead of (an important event),' Japanese uses **`Noun / Verb-dictionary + に先立って`** (`にさきだって`), or its crisp written stem **`に先立ち`** (`にさきだち`), and noun-modifier **`に先立つ + Noun`**. Think of it as the formal big sibling of `〜前に`—you wouldn't use it for brushing your teeth before bed (`寝るに先立ち歯を磨く` sounds hilarious unless your bedtime is a royal state banquet!), because **`に先立って`** is reserved for **preparatory actions or opening steps ahead of a major event** (`開会に先立ち、市長から挨拶があります` — prior to the opening, the mayor will give a speech; `発売に先立って予約受付を開始する` — begin pre-orders ahead of release).",
              "For 'spanning across / over (a period of time, number of times, area, or range of fields),' Japanese uses **`Noun + にわたって`** (`にわたって`), **`にわたり`**, or **`にわたる + Noun`**. It ALWAYS highlights **impressive breadth or duration**—so pair it with a span that feels substantial: `三日間にわたって` (spanning three full days), `十年間にわたる研究` (research spanning ten years), `全国にわたって` (across the entire nation), `多岐にわたる活動` (activities spanning a wide variety of fields). Saying `五分間にわたって歯を磨いた` sounds jokingly dramatic—which, to be fair, is great for comedy, just not for a JLPT exam!",
            ],
          },
          {
            type: "examples",
            title: "Ahead of the Event & Stretching Across Space and Time",
            items: [
              {
                jp: "開会式に先立ち、地元の吹奏楽部による記念演奏が行われます。",
                markup:
                  "{開会式|かいかいしき}に{先立|さきだ}ち、{地元|じもと}の{吹奏楽部|すいそうがくぶ}による{記念演奏|きねんえんそう}が{行|おこな}われます。",
                en: "Prior to the opening ceremony, a commemorative performance by the local brass band will take place.",
                literal: "Opening ceremony ahead-of, local brass band by commemorative performance will-be-held.",
              },
              {
                jp: "新商品の発売に先立って、一部の店舗で先行試飲会が開かれた。",
                markup:
                  "{新商品|しんしょうひん}の{発売|はつばい}に{先立|さきだ}って、{一部|いちぶ}の{店舗|てんぽ}で{先行|せんこう}{試飲会|しいんかい}が{開|ひら}かれた。",
                en: "Ahead of the new product's release, an early tasting event was held at select stores.",
                literal: "New product release prior-to, some stores at advance tasting-event was opened.",
              },
              {
                jp: "今年の文化祭は、今週末の三日間にわたって市民会館で開催される。",
                markup:
                  "{今年|ことし}の{文化祭|ぶんかさい}は、{今週末|こんしゅうまつ}の{三日間|みっかかん}にわたって{市民会館|しみんかいかん}で{開催|かいさい}される。",
                en: "This year's culture festival will be held at the Civic Hall spanning three days this weekend.",
                literal: "This year's culture festival, this weekend's three-days spanning Civic Hall at will-be-held.",
              },
              {
                jp: "五十年間にわたる歴史をまとめた写真展が、ロビーで公開されている。",
                markup:
                  "{五十年間|ごじゅうねんかん}にわたる{歴史|れきし}をまとめた{写真展|しゃしんてん}が、ロビーで{公開|こうかい}されている。",
                en: "A photo exhibition summarizing fifty years of history is on display in the lobby.",
                literal: "Fifty-years spanning history compiled photo-exhibition, lobby in is being shown publicly.",
              },
            ],
          },
        ],
      },
      {
        id: "nite-yori",
        heading: "3. Crisp Formal Particles: 〜にて and 〜より",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, every formal Japanese invitation, train announcement, and business email swaps two everyday particles—`で` and `から`—for their tuxedo-wearing twins: **`にて`** and **`より`**.",
              "**`Noun + にて`** is the formal written equivalent of the particle **`で`** for **location of an action**, **means/method**, or **time/condition**: `市民会館にて開催します` (will be held **at** the Civic Hall), `メールにてご連絡いたします` (we will contact you **by** email), `受付にて承ります` (we will assist you **at** the reception desk), `本日午後五時をもちまして終了` / `現金にてお支払い` (pay **in** cash). Just remember: `にて` does NOT replace `で` for reasons (`風邪で休んだ` never becomes `風邪にて休んだ`)!",
              "**`Noun + より`** is the formal written equivalent of **`から`** for **starting point in time, place, or sender**: `午前十時より開場いたします` (doors open **from** 10:00 AM), `東京駅より徒歩五分` (5 minutes on foot **from** Tokyo Station), `事務局よりご案内申し上げます` (an announcement **from** the secretariat). Don't confuse this with comparative `より` ('than')! When `より` follows a **clock time, date, place, or sender**, it cleanly means **'from'**.",
            ],
          },
          {
            type: "examples",
            title: "Spotting にて and より on Real Invitations & Signs",
            items: [
              {
                jp: "式典は、吉祥寺市民会館の大ホールにて午前十時より執り行われます。",
                markup:
                  "{式典|しきてん}は、{吉祥寺|きちじょうじ}{市民会館|しみんかいかん}の{大|おお}ホールにて{午前十時|ごぜんじゅうじ}より{執|と}り{行|おこな}われます。",
                en: "The ceremony will be conducted from 10:00 AM at the Main Hall of Kichijōji Civic Hall.",
                literal: "Ceremony, Kichijōji Civic Hall's Main Hall at 10:00 AM from will-be-solemnly-conducted.",
              },
              {
                jp: "ご出欠のご連絡は、今月二十日までにメールにてお願い申し上げます。",
                markup:
                  "ご{出欠|しゅっけつ}のご{連絡|れんらく}は、{今月|こんげつ}{二十日|はつか}までにメールにてお{願|ねが}い{申|もう}し{上|あ}げます。",
                en: "Please notify us of your attendance by email by the 20th of this month.",
                literal: "Honored attendance-or-absence contact, this month 20th by email-via humbly-request.",
              },
              {
                jp: "吉祥寺駅北口より徒歩七分の場所に、特設ブースが設けられています。",
                markup:
                  "{吉祥寺駅|きちじょうじえき}{北口|きたぐち}より{徒歩|とほ}{七分|ななふん}の{場所|ばしょ}に、{特設|とくせつ}ブースが{設|もう}けられています。",
                en: "A special booth has been set up at a spot seven minutes on foot from Kichijōji Station North Exit.",
                literal:
                  "Kichijōji Station North Exit from walking 7 minutes place at, special booth has been established.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use にて for Reasons or Everyday Casual Speech!",
            wrong: {
              jp: "昨日は台風にて、家でずっとゲームをしていました。",
              markup: "{昨日|きのう}は{台風|たいふう}にて、{家|いえ}でずっとゲームをしていました。",
              literal: "Yesterday via-venue-of typhoon, I played video games at home all day.",
            },
            right: {
              jp: "昨日は台風のため（／台風で）、家でずっとゲームをしていました。",
              markup:
                "{昨日|きのう}は{台風|たいふう}のため（／{台風|たいふう}で）、{家|いえ}でずっとゲームをしていました。",
              en: "Because of the typhoon yesterday, I played video games at home all day.",
            },
            explanation:
              "**`にて`** replaces `で` only for **location, means/method, or formal setting**—never for cause/reason! For formal causes, use `〜のため` or `〜につき` (coming right up in Lesson 145).",
          },
          {
            type: "scene",
            title: "At the Civic Hall Reception Desk",
            location: "Kichijōji Civic Hall Lobby · Saturday, 9:35 AM",
            lines: [
              {
                speaker: "Receptionist",
                jp: "本日はお越しいただきありがとうございます。ご入場に際して、こちらの受付にてお名前をご記入いただけますか。",
                markup:
                  "{本日|ほんじつ}はお{越|こ}しいただきありがとうございます。ご{入場|にゅうじょう}に{際|さい}して、こちらの{受付|うけつけ}にてお{名前|なまえ}をご{記入|きにゅう}いただけますか。",
                en: "Thank you for coming today. Upon entering, could you write your name here at the reception desk?",
              },
              {
                speaker: "Leo",
                jp: "はい、レオと申します！あの、カメラマンの事前説明会はもう始まっていますか？",
                markup:
                  "はい、レオと{申|もう}します！あの、カメラマンの{事前説明会|じぜんせつめいかい}はもう{始|はじ}まっていますか？",
                en: "Yes, my name is Leo! Um, has the pre-event briefing for photographers started yet?",
              },
              {
                speaker: "Receptionist",
                jp: "開会式に先立ち、九時四十五分より第二会議室にて行われます。まだ十分間に合いますよ。",
                markup:
                  "{開会式|かいかいしき}に{先立|さきだ}ち、{九時四十五分|くじよんじゅうごふん}より{第二会議室|だいにかいぎしつ}にて{行|おこな}われます。まだ{十分|じゅうぶん}{間|ま}に{合|あ}いますよ。",
                en: "Prior to the opening ceremony, it will be held from 9:45 in Conference Room 2. You still have plenty of time.",
              },
            ],
            punchline:
              "Leo bowed with crisp business poise—only slightly undermined when his lens cap popped off and rolled majestically across the marble lobby floor.",
          },
        ],
      },
      {
        id: "festival-invitation-scene",
        heading: "4. Story Scene: Decoding the Golden Invitation",
        blocks: [
          {
            type: "scene",
            title: "Honorary Photographer Leo",
            location: "Kissaten Kohaku · Friday, 6:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、見てください！吉祥寺秋祭りの招待状が届いたんですけど、日本語がフォーマルすぎて緊張してきました。",
                markup:
                  "ミカさん、{見|み}てください！{吉祥寺|きちじょうじ}{秋祭|あきまつ}りの{招待状|しょうたいじょう}が{届|とど}いたんですけど、{日本語|にほんご}がフォーマルすぎて{緊張|きんちょう}してきました。",
                en: "Mika, look! I got an invitation to the Kichijōji Autumn Festival, and the Japanese is so formal it's making me nervous.",
              },
              {
                speaker: "Mika",
                jp: "どれどれ……「開催にあたり、ご招待申し上げます。開会に先立ち、午前九時半より受付にてカメラマン用パスをお渡しいたします」だって！すごいじゃん、レオ！",
                markup:
                  "どれどれ……「{開催|かいさい}にあたり、ご{招待|しょうたい}{申|もう}し{上|あ}げます。{開会|かいかい}に{先立|さきだ}ち、{午前九時半|ごぜんくじはん}より{受付|うけつけ}にてカメラマン{用|よう}パスをお{渡|わた}しいたします」だって！すごいじゃん、レオ！",
                en: "Let's see... 'On the occasion of the festival, we invite you. Prior to the opening, from 9:30 AM at the reception desk, we will hand you a photographer pass!' That's awesome, Leo!",
              },
              {
                speaker: "Leo",
                jp: "しかも「三日間にわたり、市民会館にて開催」って書いてあります。僕、三日間ずっとカメラを抱えて走り回るんですか！？",
                markup:
                  "しかも「{三日間|みっかかん}にわたり、{市民会館|しみんかいかん}にて{開催|かいさい}」って{書|か}いてあります。{僕|ぼく}、{三日間|みっかかん}ずっとカメラを{抱|かか}えて{走|はし}り{回|まわ}るんですか！？",
                en: "And it says 'Held at the Civic Hall spanning three days.' Am I going to be running around carrying a camera for three straight days?!",
              },
              {
                speaker: "Kenji-san",
                jp: "安心しろ、レオ。下に「撮影に際して、休憩ブースにて珈琲を無料提供」って書いてあるぞ。俺も二日目にブースを出すからな。",
                markup:
                  "{安心|あんしん}しろ、レオ。{下|した}に「{撮影|さつえい}に{際|さい}して、{休憩|きゅうけい}ブースにて{珈琲|コーヒー}を{無料提供|むりょうていきょう}」って{書|か}いてあるぞ。{俺|おれ}も{二日目|ふつかめ}にブースを{出|だ}すからな。",
                en: "Relax, Leo. At the bottom it says 'During photography, complimentary coffee will be provided at the rest booth.' I'm running a booth on day two as well.",
              },
            ],
            punchline:
              "Leo's nervousness vanished the instant he decoded the fine print—proof that mastering formal JLPT N2 invitations doesn't just pass exams, it unlocks free artisanal coffee.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "The Formal Stem Shortcut: にあたり / に際し / に先立ち / にわたり",
            body: "Every one of these four `〜て` forms has a matching written `ます`-stem form (`にあたり`, `に際し`, `に先立ち`, `にわたり`) that you will see constantly on invitations, station posters, and corporate press releases. They mean the exact same thing as their `〜て` cousins—just pressed in a crisper suit!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "開催",
        reading: "かいさい",
        meaning: "holding an event",
        note: "Frequently paired with にあたり / にて",
      },
      {
        word: "招待状",
        reading: "しょうたいじょう",
        meaning: "written invitation card",
        note: "Formal paper or digital invite",
      },
      {
        word: "先立つ",
        reading: "さきだつ",
        meaning: "to precede; to come before",
        note: "Forms に先立って / に先立ち",
      },
      {
        word: "執り行う",
        reading: "とりおこなう",
        meaning: "to conduct (a solemn ceremony)",
        note: "High-register ceremonial verb",
      },
      {
        word: "出欠",
        reading: "しゅっけつ",
        meaning: "attendance or absence (RSVP)",
        note: "Standard on Japanese RSVP cards",
      },
      {
        word: "提示",
        reading: "ていじ",
        meaning: "presentation; showing (ID/ticket)",
        note: "ご提示ください = please present",
      },
      {
        word: "多岐にわたる",
        reading: "たきにわたる",
        meaning: "to span a wide range of fields",
        note: "Classic JLPT N2 set expression",
      },
      {
        word: "徒歩",
        reading: "とほ",
        meaning: "going on foot; walking",
        note: "駅より徒歩五分 = 5-min walk from station",
      },
    ],
    miniChecks: [
      {
        id: "n2-143-check-1",
        prompt: "Which phrase correctly means 'prior to the opening ceremony'?",
        choices: ["開会式にわたって", "開会式に先立ち", "開会式にて", "開会式より"],
        answerIndex: 1,
        explanation: "**`に先立ち`** (`に先立って`) means 'prior to / ahead of (an important event).'",
      },
      {
        id: "n2-143-check-2",
        prompt: "Choose the best fit: 会議は三時間（　）続けられ、ようやく結論が出た。",
        choices: ["にあたって", "に際して", "にわたって", "に先立って"],
        answerIndex: 2,
        explanation:
          "**`にわたって`** expresses spanning across a substantial duration (`三時間にわたって` — spanning three full hours).",
      },
      {
        id: "n2-143-check-3",
        prompt: "In 「東京駅より徒歩五分、特設会場にて開催」, what do より and にて mean?",
        choices: ["than / because of", "from / at", "until / toward", "before / during"],
        answerIndex: 1,
        explanation:
          "In formal notices, **`より`** = formal **`から`** ('from Tokyo Station') and **`にて`** = formal **`で`** ('at the special venue').",
      },
      {
        id: "n2-143-check-4",
        prompt: "Which phrase sounds most natural for opening a celebratory speech at a project launch?",
        choices: [
          "新プロジェクトの開始にあたり、一言ご挨拶申し上げます。",
          "新プロジェクトの開始にて、一言ご挨拶申し上げます。",
          "新プロジェクトの開始にわたり、一言ご挨拶申し上げます。",
          "新プロジェクトの開始より、一言ご挨拶申し上げます。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜にあたり / 〜にあたって`** is the warm, forward-looking formal framing for embarking on a milestone or celebration.",
      },
    ],
    takeaway:
      "Formal Japanese events follow a clean ceremonial blueprint: frame the milestone with **`にあたって / に際して`**, introduce what happens beforehand with **`に先立ち`**, express impressive spans with **`にわたって`**, and swap `で / から` for crisp **`にて / より`**.",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Study formal event vocabulary",
        reason: "Review 開催, 出欠, 提示, and 執り行う so invitations and official notices read effortlessly.",
      },
      {
        file: "kanji-chizucho.html",
        name: "Kanji Chizucho",
        action: "Explore 際, 先, and 渡",
        reason: "Inspect the core kanji behind に際して, に先立ち, and にわたって to cement their spatial metaphors.",
      },
    ],
  },

  "turning-points-kikkake-ageku": {
    slug: "turning-points-kikkake-ageku",
    hook: {
      setting:
        "Kissaten Kohaku · Sunday afternoon · Mochi curled up beside Leo's notebook as Leo tells Mika how a single rainy evening turned him into a Kichijōji regular—and how a three-hour menu debate ended in plain buttered toast",
      text: "Every great story has two kinds of moments: the tiny spark that changes everything, and the absurdly long journey that lands somewhere totally unexpected. For Leo, rescuing a damp calico kitten behind a vending machine was the turning point that made him fall in love with Kichijōji (`をきっかけに` / formal `を契機に`). On the flip side, last weekend he spent forty-five minutes agonizing over a thirty-page artisanal brunch menu, only to panic when the server arrived and order plain toast (`迷ったあげく`). Meanwhile, Kenji-san spent five years refining his signature blend and finally created Kissaten Kohaku's house roast (`研究した末に`). Sparks, anti-climaxes, and hard-won endings—let's master all four!",
    },
    sections: [
      {
        id: "kikkake-keiki",
        heading: "1. The Spark That Changed Everything: 〜をきっかけに and 〜を契機に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese, a **`きっかけ`** is a catalyst, trigger, or turning point—the specific event that sets a brand-new habit, friendship, career, or life chapter into motion. **`Noun + をきっかけに (して)`** (or **`Noun + がきっかけで`**) means **'taking X as a trigger / sparked by X.'** Notice the gentle nuance: **`がきっかけで`** simply reports the trigger objectively (`留学がきっかけで日本が好きになった`), while **`をきっかけに`** often carries a proactive sense of seizing that turning point to start something new (`引っ越しをきっかけに料理を始めた` — using the move as a catalyst, I started cooking).",
              "When the turning point is **historic, societal, corporate, or grand in scale**, formal Japanese upgrades `きっかけ` to its Sino-Japanese twin: **`Noun + を契機に (して)`** (`をけいきに`). You hear it on the evening news, in biographies, and in JLPT N2 essays: `オリンピックを契機に交通網が整備された` (with the Olympics as a turning point, the transit network was modernized), `合併を契機に社名を変更した` (taking the merger as a turning point, they changed the company name). Just don't use `を契機に` for tiny personal whims—saying `お腹が空いたことを契機にラーメンを食べた` ('taking my hunger as a historic turning point, I ate ramen') sounds hilariously grandiose!",
            ],
          },
          {
            type: "examples",
            title: "Personal Sparks vs. Historic Turning Points",
            items: [
              {
                jp: "雨の日に迷い猫のもちを拾ったことをきっかけに、この町が大好きになった。",
                markup:
                  "{雨|あめ}の{日|ひ}に{迷|まよ}い{猫|ねこ}のもちを{拾|ひろ}ったことをきっかけに、この{町|まち}が{大好|だいす}きになった。",
                en: "Taking the day I rescued stray cat Mochi in the rain as a turning point, I fell in love with this neighborhood.",
                literal: "Rainy day on stray cat Mochi picked-up fact as-catalyst, this town came-to-love.",
              },
              {
                jp: "日本のアニメを見たのがきっかけで、日本語の勉強を始めた人は多い。",
                markup:
                  "{日本|にほん}のアニメを{見|み}たのがきっかけで、{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めた{人|ひと}は{多|おお}い。",
                en: "Many people started studying Japanese because watching Japanese anime sparked their interest.",
                literal: "Japanese anime watched thing being-the-trigger, Japanese study started people are many.",
              },
              {
                jp: "新駅の開業を契機に、商店街は大きく活気を取り戻した。",
                markup:
                  "{新駅|しんえき}の{開業|かいぎょう}を{契機|けいき}に、{商店街|しょうてんがい}は{大|おお}きく{活気|かっき}を{取|と}り{戻|もど}した。",
                en: "With the opening of the new station as a turning point, the shopping street dramatically regained its vitality.",
                literal: "New station opening as-turning-point, shopping street greatly liveliness regained.",
              },
              {
                jp: "創立五十周年を契機として、社内の働き方改革が一気に進んだ。",
                markup:
                  "{創立|そうりつ}{五十周年|ごじゅっしゅうねん}を{契機|けいき}として、{社内|しゃない}の{働|はたら}き{方|かた}{改革|かいかく}が{一気|いっき}に{進|すす}んだ。",
                en: "Using the 50th founding anniversary as a catalyst, workplace reforms inside the company advanced rapidly.",
                literal:
                  "Founding 50th anniversary as-turning-point, in-house work-style reform at-a-stroke progressed.",
              },
            ],
          },
        ],
      },
      {
        id: "ageku",
        heading: "2. All That Effort... For THIS?!: 〜あげく (に)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now for one of the most relatable, deliciously ironic expressions in JLPT N2: **`Verb た-form + あげく (に)`** or **`Action Noun + のあげく (に)`** (sometimes written `挙げ句`). It means **'after all that / in the end, after a long bout of X, [something disappointing, regrettable, or hilariously anti-climactic happened].'**",
              "There are two golden rules for **`あげく`**. First, the action before `あげく` must take **prolonged time, effort, hesitation, or trouble** (`散々迷ったあげく` — after agonizing endlessly; `激しい口論のあげく` — after a fierce argument; `徹夜したあげく` — after pulling an all-nighter). Second, the outcome after `あげく` is **almost always negative, regrettable, or comically underwhelming**! You pulled an all-nighter studying, and in the end you overslept and missed the exam (`徹夜して勉強したあげく、寝坊して試験に遅れた`). You argued for two hours over where to eat, and in the end every restaurant closed (`二時間も迷ったあげく、どのお店も閉まってしまった`).",
              "Notice that **`あげくの果てに`** (`あげくのはてに`) dials the drama up to eleven—'after all that, as the ultimate bitter climax...'—making it a favorite for exasperated storytelling!",
            ],
          },
          {
            type: "examples",
            title: "Prolonged Effort Leading to Ironic or Regrettable Endings",
            items: [
              {
                jp: "メニューを三十分も迷ったあげく、いつものバタートーストを頼んでしまった。",
                markup:
                  "メニューを{三十分|さんじゅっぷん}も{迷|まよ}ったあげく、いつものバタートーストを{頼|たの}んでしまった。",
                en: "After agonizing over the menu for a full thirty minutes, I ended up ordering my usual buttered toast.",
                literal: "Menu 30-minutes-even hesitated at-the-end-of, usual butter toast ended-up-ordering.",
              },
              {
                jp: "安い航空券を探して徹夜したあげく、翌日の会議で居眠りしてしまった。",
                markup:
                  "{安|やす}い{航空券|こうくうけん}を{探|さが}して{徹夜|てつや}したあげく、{翌日|よくじつ}の{会議|かいぎ}で{居眠|いねむ}りしてしまった。",
                en: "After staying up all night hunting for cheap plane tickets, I ended up dozing off in the next day's meeting.",
                literal:
                  "Cheap flight ticket searching stayed-up-all-night at-the-end-of, next day's meeting at dozed-off.",
              },
              {
                jp: "夫婦で散々口論のあげく、その日の旅行計画は中止になってしまった。",
                markup:
                  "{夫婦|ふうふ}で{散々|さんざん}{口論|こうろん}のあげく、その{日|ひ}の{旅行計画|りょこうけいかく}は{中止|ちゅうし}になってしまった。",
                en: "After a long, bitter argument between the couple, that day's travel plans ended up getting canceled.",
                literal: "Couple thoroughly arguing at-the-end-of, that day's travel plan ended-up-canceled.",
              },
            ],
          },
        ],
      },
      {
        id: "sue-ni",
        heading: "3. At the End of a Long Road: 〜末に (すえに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What if a long, exhausting process ends in a **hard-won triumph, a solemn final decision, or a dignified conclusion** (good OR bad)? That's where **`Verb た-form + 末に`** (`すえに`) and **`Action Noun + の末に`** (or **`〜末の + Noun`**) shine!",
              "Compare **`あげく`** and **`末に`** side by side—this contrast is a classic JLPT N2 test favorite! **`あげく`** leans strongly **negative, ironic, or critical** ('all that fuss, only for it to flop!'). **`末に`** is **neutral to deeply respectful**—it honors the long struggle, careful deliberation, or years of effort that led to a decisive outcome, whether triumphant (`長い苦労の末に、ついに自分の店を開いた` — after long hardship, he finally opened his own shop) or bittersweet (`家族と何度も話し合った末に、転勤を受け入れることにした` — after talking it over with my family many times, I decided to accept the transfer).",
              "Because **`末に`** treats the journey seriously, it fits heartwarming victories, formal verdicts, and major life choices—whereas **`あげく`** is your comedy/tragedy punchline when effort goes hilariously sideways!",
            ],
          },
          {
            type: "examples",
            title: "Hard-Won Triumphs & Careful Final Decisions",
            items: [
              {
                jp: "五年間の試行錯誤の末に、健司さんは理想のブレンドを完成させた。",
                markup:
                  "{五年間|ごねんかん}の{試行錯誤|しこうさくご}の{末|すえ}に、{健司|けんじ}さんは{理想|りそう}のブレンドを{完成|かんせい}させた。",
                en: "After five years of trial and error, Kenji-san finally perfected his ideal blend.",
                literal: "Five years of trial-and-error at-the-end-of, Kenji-san ideal blend completed.",
              },
              {
                jp: "さんざん悩んだ末に、レオはもう一年東京で挑戦し続ける決心をした。",
                markup:
                  "さんざん{悩|なや}んだ{末|すえ}に、レオはもう{一年|いちねん}{東京|とうきょう}で{挑戦|ちょうせん}し{続|つづ}ける{決心|けっしん}をした。",
                en: "After agonizing over it deeply, Leo made up his mind to keep challenging himself in Tokyo for one more year.",
                literal: "Thoroughly worried at-the-end-of, Leo one-more-year Tokyo in keep-challenging decision made.",
              },
              {
                jp: "激しい接戦の末、地元の高校チームが念願の初優勝を果たした。",
                markup:
                  "{激|はげ}しい{接戦|せっせん}の{末|すえ}、{地元|じもと}の{高校|こうこう}チームが{念願|ねんがん}の{初優勝|はつゆうしょう}を{果|は}たした。",
                en: "At the end of a fierce close match, the local high school team achieved their long-cherished first championship.",
                literal: "Fierce close-game end-of, local high-school team long-desired first championship achieved.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Ruin a Hard-Won Victory with あげく!",
            wrong: {
              jp: "十年間努力したあげく、ついに夢のカフェを開くことができました！",
              markup:
                "{十年間|じゅうねんかん}{努力|どりょく}したあげく、ついに{夢|ゆめ}のカフェを{開|ひら}くことができました！",
              literal: "After ten ridiculous years of effort, I disappointingly ended up opening my dream café!",
            },
            right: {
              jp: "十年間努力した末に、ついに夢のカフェを開くことができました！",
              markup:
                "{十年間|じゅうねんかん}{努力|どりょく}した{末|すえ}に、ついに{夢|ゆめ}のカフェを{開|ひら}くことができました！",
              en: "After ten years of hard work, I was finally able to open my dream café!",
            },
            explanation:
              "Use **`〜末に`** for positive triumphs, serious decisions, and dignified conclusions. Keep **`〜あげく`** for negative, regrettable, or comically anti-climactic endings!",
          },
          {
            type: "scene",
            title: "The Legendary Ramen Quest",
            location: "Shinjuku West Exit · Last Friday night",
            lines: [
              {
                speaker: "Kenta",
                jp: "レオ、昨日の夜はちゃんと行きたかったラーメン屋に行けたの？",
                markup: "レオ、{昨日|きのう}の{夜|よる}はちゃんと{行|い}きたかったラーメン{屋|や}に{行|い}けたの？",
                en: "Leo, did you manage to get to that ramen shop you wanted to try last night?",
              },
              {
                speaker: "Leo",
                jp: "それがさ、地図アプリを見ながら四十分も歩き回ったあげく、着いたら「本日休業」の札が出てたんだよ……。",
                markup:
                  "それがさ、{地図|ちず}アプリを{見|み}ながら{四十分|よんじゅっぷん}も{歩|ある}き{回|まわ}ったあげく、{着|つ}いたら「{本日休業|ほんじつきゅうぎょう}」の{札|ふだ}が{出|で}てたんだよ……。",
                en: "Well, after walking around for forty whole minutes staring at my map app, when I got there a 'Closed Today' sign was hanging out front...",
              },
              {
                speaker: "Kenta",
                jp: "うわ、それはつらいな！でも、そのおかげで隣の隠れ家っぽい定食屋を見つけたんでしょ？粘り強く探した末に最高の一皿に出会えたなら勝ちだよ！",
                markup:
                  "うわ、それはつらいな！でも、そのおかげで{隣|となり}の{隠|かく}れ{家|が}っぽい{定食屋|ていしょくや}を{見|み}つけたんでしょ？{粘|ねば}り{強|づよ}く{探|さが}した{末|すえ}に{最高|さいこう}の{一皿|ひとさら}に{出会|であ}えたなら{勝|か}ちだよ！",
                en: "Oof, that's rough! Still, thanks to that you found that hidden-gem teishoku diner next door, right? If after searching persistently you met an amazing dish, that's a win!",
              },
            ],
            punchline:
              "Leo had to admit Kenta was right: one walk can be both an `あげく` disaster and a `末に` triumph depending on whether you stop at the closed door or peek next door.",
          },
        ],
      },
      {
        id: "toast-and-cat-scene",
        heading: "4. Story Scene: Sparks, Struggles & Plain Toast",
        blocks: [
          {
            type: "scene",
            title: "Sunday Confessions at Kissaten Kohaku",
            location: "Kissaten Kohaku · Sunday, 3:00 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "そういえばレオ、どうしてこんなに吉祥寺に詳しくなったんだっけ？最初は渋谷に住みたいって言ってなかった？",
                markup:
                  "そういえばレオ、どうしてこんなに{吉祥寺|きちじょうじ}に{詳|くわ}しくなったんだっけ？{最初|さいしょ}は{渋谷|しぶや}に{住|す}みたいって{言|い}ってなかった？",
                en: "Come to think of it, Leo, how did you get so knowledgeable about Kichijōji? Didn't you say at first you wanted to live in Shibuya?",
              },
              {
                speaker: "Leo",
                jp: "実はね、雨の日にこの近くでもちを保護したのをきっかけに、健司さんと知り合って……それで一気にこの町が好きになったんだ。",
                markup:
                  "{実|じつ}はね、{雨|あめ}の{日|ひ}にこの{近|ちか}くでもちを{保護|ほご}したのをきっかけに、{健司|けんじ}さんと{知|し}り{合|あ}って……それで{一気|いっき}にこの{町|まち}が{好|す}きになったんだ。",
                en: "Actually, rescuing Mochi near here on a rainy day was the turning point that introduced me to Kenji-san... and I fell in love with this neighborhood all at once.",
              },
              {
                speaker: "Kenji-san",
                jp: "俺もな、前の会社の退職を契機に、長年の夢だった喫茶店を始めたんだよ。三年も物件を探した末に、ようやくこの路地裏を見つけたんだ。",
                markup:
                  "{俺|おれ}もな、{前|まえ}の{会社|かいしゃ}の{退職|たいしょく}を{契機|けいき}に、{長年|ながねん}の{夢|ゆめ}だった{喫茶店|きっさてん}を{始|はじ}めたんだよ。{三年|さんねん}も{物件|ぶっけん}を{探|さが}した{末|すえ}に、ようやくこの{路地裏|ろじうら}を{見|み}つけたんだ。",
                en: "Me too—taking leaving my previous company as a turning point, I started the coffee shop I'd dreamed of for years. After searching for a property for three whole years, I finally found this back alley.",
              },
              {
                speaker: "Mika",
                jp: "わあ、素敵な話！……で、レオ、さっきから三十分も新作ケーキのメニューをにらんでるけど、そろそろ決まった？",
                markup:
                  "わあ、{素敵|すてき}な{話|はなし}！……で、レオ、さっきから{三十分|さんじゅっぷん}も{新作|しんさく}ケーキのメニューをにらんでるけど、そろそろ{決|き}まった？",
                en: "Whoa, what a wonderful story! ...So, Leo, you've been staring at the new cake menu for thirty minutes—have you decided yet?",
              },
              {
                speaker: "Leo",
                jp: "うーん……散々迷ったあげく、やっぱりいつものバタートーストにします！健司さん、一つお願いします！",
                markup:
                  "うーん……{散々|さんざん}{迷|まよ}ったあげく、やっぱりいつものバタートーストにします！{健司|けんじ}さん、{一|ひと}つお{願|ねが}いします！",
                en: "Hmm... after agonizing endlessly, I'll go with my usual buttered toast after all! Kenji-san, one order please!",
              },
            ],
            punchline:
              "Mika burst out laughing—some people spend years finding their dream coffee shop (`探した末に`), and some spend thirty minutes rediscovering buttered toast (`迷ったあげく`).",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Form Check: た-form vs. Noun + の",
            body: "Both **`あげく`** and **`末に`** attach to **Verb た-form** (`迷ったあげく`, `考えた末に`) OR **Action Noun + の** (`口論のあげく`, `努力の末に`). Never attach them to the plain dictionary form (`迷うあげく` ✕) or an adjective (`忙しい末に` ✕)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "契機",
        reading: "けいき",
        meaning: "turning point; catalyst (formal)",
        note: "Formal counterpart of きっかけ",
      },
      {
        word: "試行錯誤",
        reading: "しこうさくご",
        meaning: "trial and error",
        note: "Four-kanji idiom; classic with の末に",
      },
      { word: "口論", reading: "こうろん", meaning: "verbal argument; quarrel", note: "Frequent partner for のあげく" },
      {
        word: "接戦",
        reading: "せっせん",
        meaning: "close match; neck-and-neck game",
        note: "Often paired with 激しい接戦の末",
      },
      {
        word: "念願",
        reading: "ねんがん",
        meaning: "long-cherished wish; heartfelt desire",
        note: "念願の初優勝 = long-awaited first title",
      },
      {
        word: "活気",
        reading: "かっき",
        meaning: "liveliness; energy; bustle",
        note: "活気を取り戻す = regain vitality",
      },
      { word: "路地裏", reading: "ろじうら", meaning: "back alley", note: "Iconic Tokyo neighborhood word" },
      { word: "居眠り", reading: "いねむり", meaning: "dozing off; nodding off", note: "居眠りをする = to nod off" },
    ],
    miniChecks: [
      {
        id: "n2-144-check-1",
        prompt: "Which sentence uses 〜あげく naturally?",
        choices: [
          "長い苦労のあげく、ついに医学部に合格して皆で祝った。",
          "二時間も道に迷ったあげく、結局駅に戻ってきてしまった。",
          "新しい駅の開業のあげく、商店街がにぎやかになった。",
          "毎朝走るあげく、とても健康になった。",
        ],
        answerIndex: 1,
        explanation:
          "**`あげく`** takes a **た-form verb** (or action noun + `の`) and leads to a **negative, regrettable, or ironic outcome** (`迷ったあげく、結局駅に戻ってきてしまった`).",
      },
      {
        id: "n2-144-check-2",
        prompt: "Choose the best fit for a formal news article: 国際大会の開催（　）、市内のバリアフリー化が進んだ。",
        choices: ["を契機に", "のあげく", "の末に", "のままに"],
        answerIndex: 0,
        explanation:
          "**`を契機に`** is the formal way to express a major societal or organizational turning point/catalyst.",
      },
      {
        id: "n2-144-check-3",
        prompt: "Fill in the blank: 家族と何度も話し合った（　）、海外で働くことを決意した。",
        choices: ["きっかけに", "契機に", "末に", "あげくの"],
        answerIndex: 2,
        explanation:
          "**`話し合った末に`** expresses a serious, thoughtful final decision reached at the end of a long discussion—respectful and neutral rather than negative/ironic.",
      },
      {
        id: "n2-144-check-4",
        prompt: "Which sentence uses をきっかけに naturally for a personal turning point?",
        choices: [
          "日本旅行をきっかけに、本格的に日本語を学び始めた。",
          "日本旅行をきっかけに、結局空港で寝てしまった。",
          "日本旅行の末に、まだ出発していない。",
          "お腹が空いたのを契機に、おにぎりを一個買った。",
        ],
        answerIndex: 0,
        explanation:
          "**`をきっかけに`** frames a personal event (`日本旅行`) that sparked a brand-new habit or direction (`本格的に日本語を学び始めた`).",
      },
    ],
    takeaway:
      "Tell the full arc of any Japanese story with four connectors: **`をきっかけに`** for personal sparks, **`を契機に`** for major turning points, **`〜あげく`** for prolonged effort ending in irony or regret, and **`〜末に`** for hard-won triumphs and solemn final decisions.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare あげく vs. 末に",
        reason:
          "Inspect paired sentences side by side to reinforce the nuance split between ironic endings and hard-won outcomes.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review four-kanji idioms",
        reason: "Look up 試行錯誤 and other N2 idioms that commonly appear alongside の末に in reading passages.",
      },
    ],
  },
};
