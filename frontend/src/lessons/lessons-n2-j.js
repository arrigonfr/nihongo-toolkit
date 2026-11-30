/**
 * JLPT N2 Lessons — Batch 10 (Lessons 149–152).
 *
 * Covers:
 * - Lesson 149: Long Ago, Before Long & In One Go (とっくに・やがて・いよいよ・再び・一気に・いきなり)
 * - Lesson 150: Beyond, At Least, Barely & Tremendously (以上に・少なくとも・わずかに・よほど・ばかり)
 * - Lesson 151: More or Less, Anyhow & Sure Enough (一応・どうせ・果たして・いわゆる)
 * - Lesson 152: To Sum Up, Incidentally & Come to Think Of It (要するに・ということは・ちなみに・そう言えば)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "time-adverbs-tokkuni-iyoiyo": {
    slug: "time-adverbs-tokkuni-iyoiyo",
    hook: {
      setting:
        "Shinjuku Station Chūō Line Platform & Kichijōji Autumn Festival · Saturday night to Sunday morning · One long-gone last train, one festival opening drumroll, and a thriller novel devoured in a single sitting",
      text: "Great Japanese storytelling lives and dies by its **pacing adverbs**. Without them, everything happens at the same flat tempo. With them, your listener feels the comedy of sprinting up the stairs only to discover the last train left ages ago (`とっくに出てしまった`), the quiet anticipation of dawn arriving before long (`やがて`), the electric drumroll when the long-awaited festival finally begins (`いよいよ`), the joy of reuniting once more (`再び`), the rush of finishing a page-turner in one uninterrupted burst (`一気に`), and the slapstick shock when a neighborhood cat leaps onto your shoulder without warning (`いきなり`). Six vivid JLPT N2 adverbs that turn plain sentences into cinema!",
    },
    sections: [
      {
        id: "tokkuni-yagate-iyoiyo",
        heading: "1. Long Ago, Before Long & At Last: とっくに, やがて, and いよいよ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with three adverbs that control the **timeline of anticipation**: **`とっくに`**, **`やがて`**, and **`いよいよ`**.",
              "**`とっくに`** means **'long ago / ages ago / way earlier than you think!'** It almost always carries a playful touch of surprise, impatience, or gentle teasing toward someone who is behind the curve: `終電はとっくに出てしまった` (the last train left ages ago!), `そのメールならとっくに返信したよ` (if you mean that email, I replied ages ago!). Because it describes something already finished well before now, it ALWAYS pairs with **past tense** (`〜た`) or **completed state** (`〜ている / 〜てしまった`).",
              "**`やがて`** means **'before long / eventually / in due course'**—describing a **natural, unhurried progression of time** where one phase gently gives way to the next: `空が暗くなり、やがて星が見え始めた` (the sky grew dark, and before long stars began to appear), `小さな喫茶店は、やがて街の名物になった` (the small coffee shop eventually became a neighborhood landmark). Notice its warm, literary narrator voice—you won't use `やがて` for a sudden alarm clock ringing in 10 seconds!",
              "**`いよいよ`** means **'at last! / finally! / the big moment has arrived!'** Think of a drumroll right before the curtain rises: `いよいよ明日はJLPTの本番だ` (tomorrow is finally the big JLPT exam day!), `いよいよ祭りが始まる` (at last the festival is starting!). Compare it with N4 `やっと` ('finally after a long struggle'): **`やっと`** looks backward with relief at an obstacle you overcame (`やっと合格した`), whereas **`いよいよ`** looks forward with excitement or suspense at a long-awaited climax arriving right now!",
              "Here is a practical listening trick for Tokyo daily life: whenever a Japanese narrator, train announcer, or friend opens a sentence with **`とっくに`**, **`やがて`**, or **`いよいよ`**, your brain already knows the emotional tense before the verb even appears! **`とっくに`** warns you that the ship already sailed; **`やがて`** slows the camera down for a gentle transition; and **`いよいよ`** raises the curtain on a long-awaited event. Pair those three with **`再び`**, **`一気に`**, and **`いきなり`** below and you can direct the exact tempo of any story you tell in Japanese.",
            ],
          },
          {
            type: "examples",
            title: "Controlling Story Time Like a Filmmaker",
            items: [
              {
                jp: "慌てて駅まで走ったのに、終電はとっくに出てしまった後だった。",
                markup:
                  "{慌|あわ}てて{駅|えき}まで{走|はし}ったのに、{終電|しゅうでん}はとっくに{出|で}てしまった{後|あと}だった。",
                en: "Even though I sprinted to the station in a panic, the last train had already left ages ago.",
                literal: "Flusteredly station to ran even-though, last-train long-ago left-completely after was.",
              },
              {
                jp: "レオ君が探している資料なら、とっくに佐藤さんに渡したよ。",
                markup:
                  "レオ{君|くん}が{探|さが}している{資料|しりょう}なら、とっくに{佐藤|さとう}さんに{渡|わた}したよ。",
                en: "If you mean the file you're looking for, Leo, I handed it to Sato-san ages ago!",
                literal: "Leo is-searching materials if, long-ago Sato-san to handed.",
              },
              {
                jp: "激しい雨も午後には弱まり、やがて雲の切れ間から青空が見えた。",
                markup:
                  "{激|はげ}しい{雨|あめ}も{午後|ごご}には{弱|よわ}まり、やがて{雲|くも}の{切|き}れ{間|ま}から{青空|あおぞら}が{見|み}えた。",
                en: "Even the heavy rain eased in the afternoon, and before long blue sky peeked through the clouds.",
                literal:
                  "Fierce rain also afternoon in weakened-and, before-long cloud gap from blue-sky became-visible.",
              },
              {
                jp: "何ヶ月も準備してきた秋祭りが、いよいよ今週末に開幕する。",
                markup:
                  "{何ヶ月|なんかげつ}も{準備|じゅんび}してきた{秋祭|あきまつ}りが、いよいよ{今週末|こんしゅうまつ}に{開幕|かいまく}する。",
                en: "The autumn festival we've been preparing for months is finally kicking off this weekend!",
                literal: "Many-months prepared autumn-festival, at-last this-weekend on opens-curtain.",
              },
            ],
          },
        ],
      },
      {
        id: "futatabi-ikkini-ikinari",
        heading: "2. Once More, In One Go & Out of Nowhere: 再び, 一気に, and いきなり",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add three kinetic adverbs that pack punch into every verb: **`再び`** (`ふたたび`), **`一気に`** (`いっきに`), and **`いきなり`**.",
              "**`再び`** is the poised, formal twin of everyday `また` / `もう一度`—meaning **'once more / again (after a meaningful pause or break).'** You hear it in speeches, news, and heartfelt stories: `十年ぶりに再びこの街を訪れた` (visited this town once again after ten years), `一度下がった気温が再び上がり始めた` (temperatures that had dropped once began rising again). Don't use `再び` for asking for a second scoop of rice (`再びご飯をおかわりした` sounds like a historic proclamation!).",
              "**`一気に`** literally means 'in a single breath' (`一気`)—so it means **'all at once / in one go / without stopping!'** It works brilliantly for both personal bursts (`面白い小説を一気に読み終えた` — finished an exciting novel in one sitting; `冷たい麦茶を一気に飲み干した` — downed cold barley tea in one gulp) and sudden surges (`新商品のおかげで売上が一気に伸びた` — sales shot up all at once).",
              "**`いきなり`** means **'abruptly / out of the blue / without any warning or preliminary step!'** Notice how it differs from neutral `急に` ('suddenly'): `急に雨が降った` simply reports a sudden change, whereas **`いきなり`** highlights that **expected steps or warnings were completely skipped**—often startling or amusing the speaker! `初対面なのに、いきなり年齢を聞かれた` (even though we'd just met, they abruptly asked my age out of nowhere!); `もちがいきなりテーブルに飛び乗った` (Mochi suddenly leaped onto the table without warning!).",
            ],
          },
          {
            type: "examples",
            title: "Momentum, Returns & Comedic Surprises",
            items: [
              {
                jp: "留学を終えて帰国したが、三年後に仕事で再び東京へ戻ってきた。",
                markup:
                  "{留学|りゅうがく}を{終|お}えて{帰国|きこく}したが、{三年後|さんねんご}に{仕事|しごと}で{再|ふたた}び{東京|とうきょう}へ{戻|もど}ってきた。",
                en: "I returned home after finishing study abroad, but three years later I came back to Tokyo once again for work.",
                literal:
                  "Study-abroad finishing returned-home but, three-years-later work-for once-more Tokyo to returned.",
              },
              {
                jp: "ミカさんに借りたミステリー小説が面白すぎて、一晩で一気に読んでしまった。",
                markup:
                  "ミカさんに{借|か}りたミステリー{小説|しょうせつ}が{面白|おもしろ}すぎて、{一晩|ひとばん}で{一気|いっき}に{読|よ}んでしまった。",
                en: "The mystery novel I borrowed from Mika was so gripping that I read the whole thing in one sitting overnight.",
                literal:
                  "Mika from borrowed mystery novel too-interesting-and, one-night in in-one-breath ended-up-reading.",
              },
              {
                jp: "ノックもせずにいきなりドアが開いたので、心臓が止まるかと思った。",
                markup: "ノックもせずにいきなりドアが{開|あ}いたので、{心臓|しんぞう}が{止|と}まるかと{思|おも}った。",
                en: "Because the door flew open abruptly without even a knock, I thought my heart would stop.",
                literal: "Knock even-without abruptly door opened because, heart stops-question thought.",
              },
              {
                jp: "準備体操もしないでいきなり全力で走ると、足を痛めやすいですよ。",
                markup:
                  "{準備体操|じゅんびたいそう}もしないでいきなり{全力|ぜんりょく}で{走|はし}ると、{足|あし}を{痛|いた}めやすいですよ。",
                en: "If you sprint at full speed right away without even warming up, it's easy to injure your legs.",
                literal: "Warm-up exercises even-without abruptly full-power with run-if, legs easy-to-hurt.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up いよいよ and やっと!",
            wrong: {
              jp: "三時間も行列に並んで、いよいよ限定ラーメンを食べることができた！",
              markup:
                "{三時間|さんじかん}も{行列|ぎょうれつ}に{並|なら}んで、いよいよ{限定|げんてい}ラーメンを{食|た}べることができた！",
              literal: "Lining up for three hours, the drumroll arrived that I was able to eat the limited ramen!",
            },
            right: {
              jp: "三時間も行列に並んで、やっと限定ラーメンを食べることができた！",
              markup:
                "{三時間|さんじかん}も{行列|ぎょうれつ}に{並|なら}んで、やっと{限定|げんてい}ラーメンを{食|た}べることができた！",
              en: "After lining up for three whole hours, I finally got to eat the limited-edition ramen!",
            },
            explanation:
              "Use **`やっと`** for relief **after** accomplishing something difficult (`やっと食べられた`). Use **`いよいよ`** right **before or as** a long-awaited climax begins (`いよいよ私の番だ！` — 'At last, it's my turn!').",
          },
        ],
      },
      {
        id: "last-train-scene",
        heading: "3. Story Scene: The Last-Train Sprint",
        blocks: [
          {
            type: "scene",
            title: "Midnight on the Chūō Line",
            location: "Shinjuku Station Ticket Gate · Saturday, 12:42 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "はぁ、はぁ……ダイキ、急げ！まだ吉祥寺行きの終電に間に合うはずだよ！",
                markup:
                  "はぁ、はぁ……ダイキ、{急|いそ}げ！まだ{吉祥寺行|きちじょうじゆ}きの{終電|しゅうでん}に{間|ま}に{合|あ}うはずだよ！",
                en: "Huff, puff... Daiki, hurry! We should still make the last train to Kichijōji!",
              },
              {
                speaker: "Daiki",
                jp: "レオ、電光掲示板を見てみろよ。中央線の終電なら、十分前にとっくに出ちゃってるぜ……。",
                markup:
                  "レオ、{電光掲示板|でんこうけいじばん}を{見|み}てみろよ。{中央線|ちゅうおうせん}の{終電|しゅうでん}なら、{十分前|じゅっぷんまえ}にとっくに{出|で}ちゃってるぜ……。",
                en: "Leo, look at the electronic departure board. The last Chūō Line train left ages ago—ten minutes back...",
              },
              {
                speaker: "Leo",
                jp: "えっ、うそ！？さっきまで時計見ながら余裕だと思ってたのに、いきなりタクシー確定じゃないか！",
                markup:
                  "えっ、うそ！？さっきまで{時計|とけい}{見|み}ながら{余裕|よゆう}だと{思|おも}ってたのに、いきなりタクシー{確定|かくてい}じゃないか！",
                en: "What, no way?! Just a minute ago I was watching the clock thinking we had plenty of time, and out of nowhere we're locked into a taxi!",
              },
            ],
            punchline:
              "Splitting a midnight cab back to Kichijōji taught Leo a priceless Tokyo survival rule: check whether it's a weekday or weekend timetable BEFORE ordering the second round of yakitori.",
          },
        ],
      },
      {
        id: "festival-dawn-scene",
        heading: "4. Story Scene: The Festival Curtain Rises",
        blocks: [
          {
            type: "scene",
            title: "Sunday Morning at the Civic Hall",
            location: "Kichijōji Civic Hall Plaza · Sunday, 9:55 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、いよいよ吉祥寺秋祭りが始まるね！レオ、昨日借りたミステリー小説はもう読み始めた？",
                markup:
                  "わあ、いよいよ{吉祥寺|きちじょうじ}{秋祭|あきまつ}りが{始|はじ}まるね！レオ、{昨日|きのう}{借|か}りたミステリー{小説|しょうせつ}はもう{読|よ}み{始|はじ}めた？",
                en: "Whoa, the Kichijōji Autumn Festival is finally starting! Leo, did you start reading that mystery novel you borrowed yesterday?",
              },
              {
                speaker: "Leo",
                jp: "いや、実は面白すぎて、今朝コーヒー飲みながら最後の百ページを一気に読み終えちゃいました！",
                markup:
                  "いや、{実|じつ}は{面白|おもしろ}すぎて、{今朝|けさ}コーヒー{飲|の}みながら{最後|さいご}の{百|ひゃく}ページを{一気|いっき}に{読|よ}み{終|お}えちゃいました！",
                en: "Actually, it was so good that while drinking coffee this morning I blasted through the last hundred pages in one go!",
              },
              {
                speaker: "Kenji-san",
                jp: "おっ、いい顔してるな二人とも。今年は去年以上に人が集まって、やがてこの広場も満員になるぞ。さあ、再び祭りの始まりだ！",
                markup:
                  "おっ、いい{顔|かお}してるな{二人|ふたり}とも。{今年|ことし}は{去年以上|きょねんいじょう}に{人|ひと}が{集|あつ}まって、やがてこの{広場|ひろば}も{満員|まんいん}になるぞ。さあ、{再|ふたた}び{祭|まつ}りの{始|はじ}まりだ！",
                en: "Hey, you two are looking bright! Even more people are gathering than last year—before long this whole plaza will be packed. All right, once more the festival begins!",
              },
            ],
            punchline:
              "No sooner did the opening taiko drum boom than Leo realized his lens cap was STILL in his pocket—meaning this time, he got the shot!",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Six Cinematic Time & Pace Adverbs",
            body: "• **とっくに**: Long ago / ages ago (always past or completed state).\n• **やがて**: Before long / eventually (natural, unhurried unfolding).\n• **いよいよ**: At last! / finally! (excitement/suspense as a climax arrives).\n• **再び**: Once more / again (poised formal `また` after a pause).\n• **一気に**: In one go / all at once / in a single breath.\n• **いきなり**: Abruptly / out of nowhere (skipping expected steps or warnings).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "終電",
        reading: "しゅうでん",
        meaning: "last train of the night",
        note: "Pairs notoriously with とっくに出た",
      },
      {
        word: "開幕",
        reading: "かいまく",
        meaning: "opening; raising the curtain",
        note: "Classic partner for いよいよ",
      },
      {
        word: "電光掲示板",
        reading: "でんこうけいじばん",
        meaning: "electronic departure/bulletin board",
        note: "Every Japanese train platform",
      },
      {
        word: "一晩",
        reading: "ひとばん",
        meaning: "one night; overnight",
        note: "一晩で一気に = in one single night",
      },
      {
        word: "初対面",
        reading: "しょたいめん",
        meaning: "meeting for the first time",
        note: "Often contrasted with いきなり",
      },
      { word: "準備体操", reading: "じゅんびたいそう", meaning: "warm-up exercises", note: "School & sports staple" },
      {
        word: "飲み干す",
        reading: "のみほす",
        meaning: "to drink up completely; down in one go",
        note: "Natural match with 一気に",
      },
      {
        word: "切れ間",
        reading: "きれま",
        meaning: "break; gap (in clouds or rain)",
        note: "雲の切れ間 = break in the clouds",
      },
    ],
    miniChecks: [
      {
        id: "n2-149-check-1",
        prompt: "Which adverb fits: 「もう遅いよ、そのイベントの申し込みは先週（　）締め切られたよ。」",
        choices: ["いよいよ", "やがて", "とっくに", "いきなり"],
        answerIndex: 2,
        explanation:
          "**`とっくに`** means 'long ago / way earlier than you thought,' always paired with a past/completed state (`締め切られた`).",
      },
      {
        id: "n2-149-check-2",
        prompt: "Fill in the blank: 面白いマンガだったので、最終巻まで（　）読んでしまった。",
        choices: ["とっくに", "一気に", "やがて", "再び"],
        answerIndex: 1,
        explanation: "**`一気に`** means 'all in one go / without stopping' (`最終巻まで一気に読んだ`).",
      },
      {
        id: "n2-149-check-3",
        prompt: "Which sentence uses いきなり most naturally?",
        choices: [
          "秋が深まり、いきなり葉が少しずつ赤くなった。",
          "挨拶もせず、いきなり本題に入られて少し驚いた。",
          "三年間勉強して、いきなりN2に合格した。",
          "予約は先週いきなり終わっている。",
        ],
        answerIndex: 1,
        explanation:
          "**`いきなり`** highlights skipping an expected preliminary step (`挨拶もせず、いきなり本題に入った`).",
      },
      {
        id: "n2-149-check-4",
        prompt: "How does いよいよ differ from やっと?",
        choices: [
          "いよいよ signals a long-awaited climax arriving now; やっと expresses relief after overcoming a struggle.",
          "いよいよ is strictly negative; やっと is strictly positive.",
          "いよいよ only works in past tense; やっと only works in future tense.",
          "They are completely interchangeable in every sentence.",
        ],
        answerIndex: 0,
        explanation:
          "**`いよいよ`** builds anticipation right as a big moment arrives (`いよいよ明日は本番だ`); **`やっと`** exhales in relief after finally succeeding (`やっと終わった`).",
      },
    ],
    takeaway:
      "Give your Japanese stories real cinematic rhythm with six N2 adverbs: **`とっくに`** (ages ago), **`やがて`** (before long), **`いよいよ`** (at last!), **`再び`** (once more), **`一気に`** (all in one go), and **`いきなり`** (abruptly without warning).",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N2 time & pace adverbs",
        reason:
          "Fast recognition of とっくに, やがて, いよいよ, and 一気に speeds up JLPT N2 reading comprehension dramatically.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Spot adverbs in Japanese stories",
        reason: "See how narrative adverbs pair with verb tenses (past vs. ongoing vs. future) in real sentences.",
      },
    ],
  },

  "degree-ijouni-wazukani-yohodo": {
    slug: "degree-ijouni-wazukani-yohodo",
    hook: {
      setting:
        "Mt. Takao Trail #6 · Crisp Sunday afternoon · Leo, Mika, and Daiki realizing the 'easy scenic trail' was way steeper than advertised, with barely five minutes left before the last cable car",
      text: "Daiki had promised that Mt. Takao's riverside trail was a 'relaxing stroll.' Two hours later, Leo was leaning against a cedar tree discovering five indispensable JLPT N2 degree expressions all at once: the climb was **far tougher than expected** (`予想以上に`), Daiki was **way more exhausted** than he was letting on (`よほど疲れているらしい`), they had **at least** thirty minutes of stairs left (`少なくとも`), the summit was **barely** five minutes away (`わずかに五分`), and Leo had drunk **roughly** two liters of water (`二リットルばかり`). Let's calibrate your Japanese precision from 'barely a drop' to 'off the charts!'",
    },
    sections: [
      {
        id: "ijouni-yohodo",
        heading: "1. Beyond Expectations & Way More Than Normal: 〜以上に and よほど / よっぽど",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To say something exceeds a benchmark—'more than X / beyond X'—Japanese uses **`Noun / Plain Verb + 以上に`** (`いじょうに`). You will see it constantly paired with nouns of expectation like **`予想以上に`** (more than expected), **`想像以上に`** (beyond imagination), **`見た目以上に`** (more than it looks), and **`今まで以上に`** (even more than before). Notice how clean it is: `このハイキングコースは予想以上にきつかった` (this hiking trail was tougher than expected); `思った以上に日本語が通じて嬉しかった` (I was happy my Japanese was understood better than I thought).",
              "Now turn the intensity dial even higher with **`よほど`** (and its emphatic spoken cousin **`よっぽど`**), meaning **'to a tremendous degree / far more / must REALLY be...'** It shines in two classic JLPT N2 patterns:",
              "**Pattern A — Strong inference (`よほど〜らしい / ようだ / に違いない`):** Judging from someone's extreme behavior, you deduce how intensely they must feel: `あんなに急いで帰るなんて、よほど大事な用事があるに違いない` (rushing home like that—they must have a REALLY important errand!); `三杯もおかわりしたから、よほどお腹が空いていたんだろう` (they got three refills, so they must have been seriously starving!). **Pattern B — Dramatic comparison (`〜よりよほど〜`):** 'FAR better/worse than X!' (`満員電車に乗るより、歩いたほうがよほど快適だ` — walking is FAR more comfortable than riding a packed train!).",
              "Notice one subtle naturalness secret about **`よほど`**: native speakers almost never use it for simple direct statements about their own ordinary feelings (`今日はよほど嬉しい` sounds stiff and unnatural—just say `とても嬉しい`!). Instead, **`よほど`** lives inside **strong deductions about someone else** (`よほど驚いたのだろう`), **vivid comparisons** (`前よりよほど上手になった`), and **dramatic conditions** (`よほど運が良くなければ当たらない` — unless you are extraordinarily lucky, you won't win). Remembering that one rule will instantly make your N2 Japanese sound ten times more idiomatic!",
            ],
          },
          {
            type: "examples",
            title: "Exceeding Expectations & Dialing Up Intensity",
            items: [
              {
                jp: "高尾山の六号路は、ガイドブックで読んだ予想以上に急な階段が多かった。",
                markup:
                  "{高尾山|たかおさん}の{六号路|ろくごうろ}は、ガイドブックで{読|よ}んだ{予想以上|よそういじょう}に{急|きゅう}な{階段|かいだん}が{多|おお}かった。",
                en: "Mt. Takao's Trail 6 had way more steep stairs than we had expected from reading the guidebook.",
                literal: "Mt. Takao's Trail 6, guidebook in read expectation-beyond steep stairs were-many.",
              },
              {
                jp: "今回のプロジェクトを成功させるために、今まで以上にチームで協力しよう。",
                markup:
                  "{今回|こんかい}のプロジェクトを{成功|せいこう}させるために、{今|いま}まで{以上|いじょう}にチームで{協力|きょうりょく}しよう。",
                en: "To make this project succeed, let's collaborate as a team even more closely than before.",
                literal: "This project succeed-make in-order-to, until-now beyond team-as let's-cooperate.",
              },
              {
                jp: "ダイキがこんなに静かなんて、よほど疲れているに違いない。",
                markup: "ダイキがこんなに{静|しず}かなんて、よほど{疲|つか}れているに{違|ちが}いない。",
                en: "For Daiki to be this quiet, he must be tremendously exhausted!",
                literal: "Daiki this-much quiet to-think-that, exceedingly is-tired no-doubt.",
              },
              {
                jp: "渋滞に巻き込まれるより、電車で行ったほうがよっぽど早く着くよ。",
                markup:
                  "{渋滞|じゅうたい}に{巻|ま}き{込|こ}まれるより、{電車|でんしゃ}で{行|い}ったほうがよっぽど{早|はや}く{着|つ}くよ。",
                en: "Taking the train will get you there WAY faster than getting caught in a traffic jam!",
                literal: "Traffic-jam in get-caught than, train-by going side far-more early arrives.",
              },
            ],
          },
        ],
      },
      {
        id: "sukunakutomo-wazukani-bakari",
        heading: "2. Setting Floors, Razor-Thin Margins & Formal 'Roughly': 少なくとも, わずかに, and [Number] ばかり",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now let's calibrate quantities cleanly on the opposite side of the scale with **`少なくとも`** (`すくなくとも`), **`わずかに`** (`わずかに`), and approximate **`[Number] + ばかり`**.",
              "**`少なくとも`** literally means 'even if little'—so it translates cleanly as **'at least / at a minimum.'** Use it whenever you're setting a realistic floor on numbers, time, or effort: `山頂まで少なくともあと三十分はかかる` (it'll take at least another thirty minutes to the summit); `合格するには、少なくとも毎日三十分は復習したい` (to pass, I want to review at least thirty minutes a day). Notice the contrast with N2 `せめて`: **`せめて`** is an emotional wish ('at least give me one break!'), while **`少なくとも`** is an objective factual minimum ('at least 50 people attended').",
              "**`わずかに`** (`僅かに`, adjective form **`わずかな + Noun`**) means **'only slightly / barely / a tiny fraction.'** It highlights how remarkably small a margin, distance, or amount is: `終電までわずかに三分しかなかった` (there were barely three minutes left until the last train); `わずかな差で優勝を逃した` (missed the championship by a razor-thin margin); `先月より売上がわずかに増えた` (sales edged up slightly over last month).",
              "Finally, meet a refined literary use of **`ばかり`** you will encounter in novels, speeches, and N2 reading passages: **`[Number / Counter] + ばかり`** = **'roughly / about / around (formal ぐらい)!'** `一時間ばかりお待ちいただけますか` (could you wait about an hour?), `十人ばかり集まった` (around ten people gathered), `少しばかりお礼を` (a small token of thanks—classic `少しばかり`!). It sounds warm, graceful, and noticeably more polished than everyday `くらい`.",
              "Also keep an eye on how **`以上に`**, **`少なくとも`**, **`わずかに`**, and **`[Number] ばかり`** work together in Japanese news reports, travel blogs, and workplace emails. A single project update might say that attendance rose slightly beyond forecasts (`予想以上にわずかに増えた`), that at least twenty people stayed for about an hour (`少なくとも二十人が一時間ばかり残った`), and that the venue was far livelier than last year (`去年よりよほど盛り上がった`). Once you treat these five expressions as a unified calibration toolkit, numbers and margins in Japanese stop feeling vague and start clicking into razor-sharp focus!",
              "You will also notice how these five expressions help you sound genuinely persuasive during meetings, hikes, and casual debates alike. Instead of overusing plain `とても` or `ちょっと` for every single measurement, you can distinguish a dramatic leap beyond expectations from a razor-thin five-minute margin, set an objective minimum without sounding pushy, and even sprinkle in a graceful literary estimate when inviting someone to pause and rest over a cup of tea.",
            ],
          },
          {
            type: "examples",
            title: "Minimums, Razor-Thin Margins & Graceful Estimates",
            items: [
              {
                jp: "このイベントを成功させるには、少なくとも五十人のスタッフが必要だ。",
                markup:
                  "このイベントを{成功|せいこう}させるには、{少|すく}なくとも{五十人|ごじゅうにん}のスタッフが{必要|ひつよう}だ。",
                en: "To make this event a success, at least fifty staff members are needed.",
                literal: "This event succeed-make for, at-least 50-people staff is-needed.",
              },
              {
                jp: "ケーブルカーの最終便まで、残りはわずかに五分しかなかった。",
                markup: "ケーブルカーの{最終便|さいしゅうびん}まで、{残|のこ}りはわずかに{五分|ごふん}しかなかった。",
                en: "There were barely five minutes remaining until the final cable car.",
                literal: "Cable-car's final-run until, remainder barely five-minutes only-was.",
              },
              {
                jp: "わずかな油断が、大きなミスにつながることもあるので気をつけよう。",
                markup: "わずかな{油断|ゆだん}が、{大|おお}きなミスにつながることもあるので{気|き}をつけよう。",
                en: "Even a tiny moment of carelessness can lead to a major mistake, so let's be careful.",
                literal: "Slight carelessness, big mistake to-connect also-happens so let's-be-careful.",
              },
              {
                jp: "山頂のベンチで三十分ばかり休んでから、ゆっくり下山することにした。",
                markup:
                  "{山頂|さんちょう}のベンチで{三十分|さんじゅっぷん}ばかり{休|やす}んでから、ゆっくり{下山|げざん}することにした。",
                en: "After resting for about thirty minutes on a summit bench, we decided to head down leisurely.",
                literal: "Summit bench on 30-minutes roughly resting-after, slowly descend decided.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Confuse 少なくとも (Factual Floor) with せめて (Emotional Wish)!",
            wrong: {
              jp: "今日の会議には、せめて二十人の社員が出席した。",
              markup:
                "{今日|きょう}の{会議|かいぎ}には、せめて{二十人|にじゅうにん}の{社員|しゃいん}が{出席|しゅっせき}した。",
              literal: "At today's meeting, I wish-at-least twenty employees attended.",
            },
            right: {
              jp: "今日の会議には、少なくとも二十人の社員が出席した。",
              markup:
                "{今日|きょう}の{会議|かいぎ}には、{少|すく}なくとも{二十人|にじゅうにん}の{社員|しゃいん}が{出席|しゅっせき}した。",
              en: "At least twenty employees attended today's meeting.",
            },
            explanation:
              "Use **`少なくとも`** for objective factual minimums (past, present, or future). Save **`せめて`** for hopes, wishes, or requests (`せめて週末くらいゆっくり休みたい`).",
          },
        ],
      },
      {
        id: "takao-climb-scene",
        heading: "3. Story Scene: The 'Relaxing Stroll' Up Mt. Takao",
        blocks: [
          {
            type: "scene",
            title: "Trail 6 Reality Check",
            location: "Mt. Takao Trail 6 · Halfway up the wooden stairs",
            lines: [
              {
                speaker: "Leo",
                jp: "はぁ、はぁ……ダイキ、「楽なハイキング」って言ったよね？予想以上に階段が急じゃないか！",
                markup:
                  "はぁ、はぁ……ダイキ、「{楽|らく}なハイキング」って{言|い}ったよね？{予想以上|よそういじょう}に{階段|かいだん}が{急|きゅう}じゃないか！",
                en: "Huff, puff... Daiki, you called this an 'easy hike,' right? These stairs are WAY steeper than expected!",
              },
              {
                speaker: "Mika",
                jp: "あはは、ダイキも顔が真っ赤だよ。よほど運動不足だったに違いないね。",
                markup:
                  "あはは、ダイキも{顔|かお}が{真|ま}っ{赤|か}だよ。よほど{運動不足|うんどうぶそく}だったに{違|ちが}いないね。",
                en: "Ahaha, Daiki's face is bright red too. He must have been seriously out of shape!",
              },
              {
                speaker: "Daiki",
                jp: "うう……でも地図によると、山頂まではもうわずかに十分くらいだ！少なくとも、あと百段登れば温かいとろろそばが待ってるぞ！",
                markup:
                  "うう……でも{地図|ちず}によると、{山頂|さんちょう}まではもうわずかに{十分|じゅっぷん}くらいだ！{少|すく}なくとも、あと{百段|ひゃくだん}{登|のぼ}れば{温|あたた}かいとろろそばが{待|ま}ってるぞ！",
                en: "Ugh... but according to the map, it's barely ten minutes left to the summit! At minimum, if we climb another hundred steps, hot tororo soba is waiting!",
              },
            ],
            punchline:
              "Mentioning hot noodles immediately doubled Leo's climbing speed—proving that soba is far more effective (`よほど効果的`) than any motivational speech.",
          },
        ],
      },
      {
        id: "cable-car-scene",
        heading: "4. Story Scene: Catching the Last Cable Car",
        blocks: [
          {
            type: "scene",
            title: "Five Minutes to Spare",
            location: "Mt. Takao Cable Car Station · 4:55 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、山頂で一時間ばかりゆっくりしすぎちゃった！最終ケーブルカーまで、わずかに五分しかないよ！",
                markup:
                  "わあ、{山頂|さんちょう}で{一時間|いちじかん}ばかりゆっくりしすぎちゃった！{最終|さいしゅう}ケーブルカーまで、わずかに{五分|ごふん}しかないよ！",
                en: "Whoa, we relaxed at the summit for about an hour too long! There are barely five minutes left until the last cable car!",
              },
              {
                speaker: "Leo",
                jp: "急げ急げ！今から歩いて下りるより、ケーブルカーに乗ったほうがよっぽど安全で楽だからね！",
                markup:
                  "{急|いそ}げ{急|いそ}げ！{今|いま}から{歩|ある}いて{下|お}りるより、ケーブルカーに{乗|の}ったほうがよっぽど{安全|あんぜん}で{楽|らく}だからね！",
                en: "Hurry, hurry! Riding the cable car is WAY safer and easier than walking down from here in the dark!",
              },
              {
                speaker: "Daiki",
                jp: "間に合った〜！ふぅ、今日は思った以上に体力を使ったけど、山頂からの富士山は最高だったな！",
                markup:
                  "{間|ま}に{合|あ}った〜！ふぅ、{今日|きょう}は{思|おも}った{以上|いじょう}に{体力|たいりょく}を{使|つか}ったけど、{山頂|さんちょう}からの{富士山|ふじさん}は{最高|さいこう}だったな！",
                en: "We made it! Phew, we used way more stamina than I thought today, but Mt. Fuji from the summit was unbeatable!",
              },
            ],
            punchline:
              "All three fell asleep in the cable car before it even reached the steepest slope—and woke up at the bottom feeling like seasoned alpine explorers.",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Check: Approximate [Number] ばかり vs. Other ばかり Uses",
            body: "By now you've met `ばかり` in several outfits! Keep them separate by what comes right before it:\n• **Number/Counter + ばかり** = 'roughly / about' (`三十分ばかり休む`)\n• **V-た + ばかり** = 'just did' (`食べたばかり`)\n• **V-dictionary + ばかりだ** = 'keeps worsening' (`増えるばかりだ`)\n• **Plain Form + ばかりに** = 'simply because (regret)' (`忘れたばかりに`)\nChecking the word right before `ばかり` unlocks the meaning instantly!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "予想以上",
        reading: "よそういじょう",
        meaning: "more than expected",
        note: "Top collocation for 以上に",
      },
      {
        word: "よほど",
        reading: "よほど",
        meaning: "to a huge degree; far more; must really",
        note: "Spoken emphatic form: よっぽど",
      },
      {
        word: "少なくとも",
        reading: "すくなくとも",
        meaning: "at least; at a minimum",
        note: "Objective factual floor",
      },
      { word: "わずか", reading: "わずか", meaning: "mere; slight; barely", note: "わずかに (adv) / わずかなN" },
      {
        word: "油断",
        reading: "ゆだん",
        meaning: "carelessness; letting one's guard down",
        note: "わずかな油断 = a slight lapse",
      },
      { word: "下山", reading: "げざん", meaning: "descending a mountain", note: "Antonym: 登山 (とざん)" },
      {
        word: "渋滞",
        reading: "じゅうたい",
        meaning: "traffic jam; congestion",
        note: "渋滞に巻き込まれる = get stuck in traffic",
      },
      {
        word: "少しばかり",
        reading: "すこしばかり",
        meaning: "a little bit; a small token (refined)",
        note: "Polite literary phrasing",
      },
    ],
    miniChecks: [
      {
        id: "n2-150-check-1",
        prompt: "Which sentence uses よほど naturally?",
        choices: [
          "昨日のテストは、よほど五分しかなかった。",
          "あんなに何度も見返しているなんて、よほどその映画が気に入ったんだろう。",
          "会議にはよほど十人の社員が参加した。",
          "三十分よほど休んでから出発しよう。",
        ],
        answerIndex: 1,
        explanation:
          "**`よほど`** shines in strong inferences (`よほど気に入ったんだろう` — 'they must REALLY have loved it!') and emphatic comparisons.",
      },
      {
        id: "n2-150-check-2",
        prompt: "Fill in the blank: ゴールまで（　）数メートルのところで転んでしまった。",
        choices: ["よほど", "少なくとも", "わずかに", "予想以上に"],
        answerIndex: 2,
        explanation:
          "**`わずかに`** (`わずかに数メートル`) highlights a razor-thin, tiny remaining distance ('barely a few meters from the finish line').",
      },
      {
        id: "n2-150-check-3",
        prompt: "What does 「一時間ばかりお待ちいただけますか」 mean?",
        choices: [
          "Could you wait ONLY one hour and not a second more?",
          "Could you wait about an hour?",
          "Simply because you waited one hour...",
          "You just finished waiting one hour.",
        ],
        answerIndex: 1,
        explanation:
          "**`[Number/Counter] + ばかり`** is a refined, slightly formal way of saying 'roughly / about' (`一時間ばかり` = about an hour).",
      },
      {
        id: "n2-150-check-4",
        prompt: "Choose the natural completion: 思った（　）作業が早く終わったので、少し早めに帰れそうだ。",
        choices: ["ばかり", "以上に", "わずかに", "少なくとも"],
        answerIndex: 1,
        explanation: "**`思った以上に`** means 'more than I thought / faster than expected.'",
      },
    ],
    takeaway:
      "Measure every margin with N2 precision: **`以上に`** for exceeding expectations, **`よほど / よっぽど`** for tremendous degree or strong inference, **`少なくとも`** for factual minimums, **`わずかに`** for razor-thin margins, and **`[Number] ばかり`** for refined 'roughly / about.'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare all ばかり patterns",
        reason:
          "Inspect sentences with [Number]ばかり, ばかりに, and ばかりだ side by side to tell them apart at a glance.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N2 degree vocabulary",
        reason: "Practice 予想以上, 油断, 渋滞, and わずか to lock in real-world collocations.",
      },
    ],
  },

  "stance-ichiou-douse-hatashite": {
    slug: "stance-ichiou-douse-hatashite",
    hook: {
      setting:
        "Leo's Office · Launch Day Morning · A spare hoodie packed 'just in case,' a bout of pre-demo pessimism, and one suspenseful moment before pressing the deploy button",
      text: "Half of sounding fluent in Japanese isn't grammar—it's **attitude**. On launch day for his team's new web feature, Leo brought a spare charger 'just in case' (`一応`), caught himself muttering a resigned 'well, nobody reads the release notes anyway' (`どうせ`), stared at the deploy button wondering 'will it REALLY work without a hitch?' (`果たして`), and laughed when Buchō Takahashi called their emergency snack drawer 'the so-called morale booster' (`いわゆる`). Four attitude-packed JLPT N2 adverbs that reveal exactly how the speaker feels before the verb even arrives!",
    },
    sections: [
      {
        id: "ichiou-douse",
        heading: "1. 'Just in Case / More or Less' vs. 'Anyway (Why Bother?)': 一応 and どうせ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`一応`** (`いちおう`) might be the most authentically Japanese adverb in daily office life! It carries **two tightly connected nuances**: (1) **'Just in case / to be on the safe side'** (`晴れているけど、一応傘を持っていこう` — it's sunny, but let's bring an umbrella just in case; `一応確認しておきますね` — I'll double-check just in case), and (2) **'More or less / tentatively / for now (though not 100% perfect)'** (`レポートは一応書き終えました` — I've more or less finished writing the report; `日本語は一応話せます` — I can speak Japanese, well, tentatively/to a modest degree). Notice how `一応` also works as humble Japanese modesty—downplaying your work so you never sound boastful!",
              "**`どうせ`** sits at the opposite end of the emotional spectrum: **resigned, pessimistic, or shrugging 'anyhow / in any case / it's going to turn out that way regardless.'** Because it carries a sigh of resignation or low expectations, you NEVER use `どうせ` for cheerful optimism (`どうせ明日は最高の日になるよ！` ✕). Instead, it shines in two vivid moods: (1) **Self-defeating or gloomy resignation** (`どうせ僕なんて受からないよ` — someone like me won't pass anyway; `どうせ誰も気づかないよ` — nobody's going to notice anyway), and (2) **Pragmatic 'if we're doing it anyway...' (`どうせ〜なら`)** (`どうせ買うなら、長く使えるいいものにしよう` — if we're buying one anyway, let's get a good one that lasts!). That `どうせ〜なら` twist turns resignation into smart pragmatism!",
              "Pay special attention to the social grace of **`一応`** in Japanese workplaces. When your manager asks whether you checked the slides, answering `はい、一応確認しました` doesn't mean you did a sloppy job—it means 'Yes, I went ahead and checked them as a precaution, though I remain humble and open to your feedback!' Meanwhile, if a teammate sighs `どうせ間に合わないよ`, you can flip their mood instantly with `どうせやるなら、楽しくやろうよ！` ('If we're doing it anyway, let's have fun with it!').",
            ],
          },
          {
            type: "examples",
            title: "Cautious Prep, Modest Hedges & Pragmatic Resignation",
            items: [
              {
                jp: "天気予報は晴れだけど、念のため一応折り畳み傘をカバンに入れておこう。",
                markup:
                  "{天気予報|てんきよほう}は{晴|は}れだけど、{念|ねん}のため{一応|いちおう}{折|お}り{畳|たた}み{傘|がさ}をカバンに{入|い}れておこう。",
                en: "The forecast says sunny, but just to be safe let's toss a folding umbrella in my bag just in case.",
                literal:
                  "Weather forecast sunny is but, for-precaution tentatively folding-umbrella bag into let's-put.",
              },
              {
                jp: "発表用のスライドは一応完成しましたが、もう一度細かい数字を見直します。",
                markup:
                  "{発表用|はっぴょうよう}のスライドは{一応|いちおう}{完成|かんせい}しましたが、もう{一度|いちど}{細|こま}かい{数字|すうじ}を{見直|みなお}します。",
                en: "The presentation slides are more or less finished, though I'll review the detailed figures one more time.",
                literal: "Presentation-use slides tentatively completed but, once-more fine numbers will-recheck.",
              },
              {
                jp: "どうせ遅刻するなら急いでも無駄だ、なんて諦めずに最後まで走ろう。",
                markup:
                  "どうせ{遅刻|ちこく}するなら{急|いそ}いでも{無駄|むだ}だ、なんて{諦|あきら}めずに{最後|さいご}まで{走|はし}ろう。",
                en: "Let's not give up thinking 'if I'm going to be late anyway, hurrying is pointless'—let's run to the end!",
                literal: "Anyway be-late if hurry-even pointless is, such without-giving-up end-until let's-run.",
              },
              {
                jp: "どうせ京都まで行くなら、一泊して早朝の静かなお寺も回りたいね。",
                markup:
                  "どうせ{京都|きょうと}まで{行|い}くなら、{一泊|いっぱく}して{早朝|そうちょう}の{静|しず}かなお{寺|てら}も{回|まわ}りたいね。",
                en: "If we're going all the way to Kyoto anyway, I'd love to stay one night and visit the quiet temples early in the morning too!",
                literal:
                  "In-any-case Kyoto all-the-way go if, one-night-staying early-morning quiet temples also want-to-tour.",
              },
            ],
          },
        ],
      },
      {
        id: "hatashite-iwayuru",
        heading: "2. Suspense & 'Sure Enough' vs. 'The So-Called': 果たして and いわゆる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two classic JLPT N2 reading-passage favorites: **`果たして`** (`はたして`) and **`いわゆる`**.",
              "**`果たして`** has **two dramatic faces**—and checking the end of the sentence tells you instantly which one you're reading! **Face 1 — Suspenseful 'Really? / I wonder if indeed...'** (paired with **`〜だろうか` / `〜か` / `〜のか`**): `果たしてこの計画は本当にうまくいくだろうか` (will this plan REALLY succeed, I wonder?). You hear it in movie trailers, sports commentary, and investigative journalism! **Face 2 — Confirming 'Just as expected / Sure enough!'** (paired with **past tense `〜た`**): `不安な予感がしていたが、果たして電車は遅延していた` (I had an uneasy hunch, and sure enough, the train was delayed!). Same word, two awesome storytelling superpowers!",
              "**`いわゆる`** (`所謂`, almost always written in hiragana) attaches directly before a **Noun** (`いわゆる + Noun`) and means **'what is commonly called / the so-called / what people refer to as...'** Unlike English 'so-called,' which often sounds sarcastic, Japanese **`いわゆる`** is usually **completely neutral and explanatory**—it simply flags a buzzword, nickname, or well-known category: `彼は、いわゆる「デジタルノマド」という働き方をしている` (he works in what's commonly called the 'digital nomad' style); `これが、いわゆる五月病というやつかもしれない` (this might be what people call 'May blues').",
              "On the JLPT N2 exam, both **`果たして`** and **`いわゆる`** act as powerful reading compasses. The moment you spot **`果たして`** at the start of a paragraph followed by `だろうか`, you immediately know the author is posing the central research question or mystery that the rest of the passage will investigate! And the moment you spot **`いわゆる`**, you know the author is introducing a familiar cultural term or buzzword—often right before explaining, refining, or challenging how people normally think about it.",
              "Once you start listening for **`一応`**, **`どうせ`**, **`果たして`**, and **`いわゆる`** in podcasts, dramas, and office chats, you will hear them constantly—because they carry the unspoken wink, sigh, shrug, or raised eyebrow that turns textbook sentences into real human Japanese!",
            ],
          },
          {
            type: "examples",
            title: "Suspense, Confirmation & Everyday Labels",
            items: [
              {
                jp: "新しいサービスは、果たしてユーザーに受け入れられるだろうか。",
                markup: "{新|あたら}しいサービスは、{果|は}たしてユーザーに{受|う}け{入|い}れられるだろうか。",
                en: "Will the new service really be accepted by users, I wonder?",
                literal: "New service, really users by will-be-accepted-wonder?",
              },
              {
                jp: "嫌な予感がして確認したら、果たして設定ファイルにミスが見つかった。",
                markup:
                  "{嫌|いや}な{予感|よかん}がして{確認|かくにん}したら、{果|は}たして{設定|せってい}ファイルにミスが{見|み}つかった。",
                en: "I had a bad hunch and checked—and sure enough, a mistake was found in the config file.",
                literal: "Bad hunch feeling checked-when, sure-enough config file in mistake was-found.",
              },
              {
                jp: "吉祥寺は、いわゆる「住みたい街ランキング」で常に上位に入っている。",
                markup:
                  "{吉祥寺|きちじょうじ}は、いわゆる「{住|す}みたい{街|まち}ランキング」で{常|つね}に{上位|じょうい}に{入|はい}っている。",
                en: "Kichijōji consistently ranks near the top of the so-called 'Most Desirable Neighborhoods Ranking.'",
                literal: "Kichijōji, so-called 'want-to-live town ranking' in always top-tier enters.",
              },
              {
                jp: "健司さんの店は、いわゆる昭和レトロな雰囲気で若い世代にも人気がある。",
                markup:
                  "{健司|けんじ}さんの{店|みせ}は、いわゆる{昭和|しょうわ}レトロな{雰囲気|ふんいき}で{若|わか}い{世代|せだい}にも{人気|にんき}がある。",
                en: "Kenji-san's shop has what people call a Shōwa-retro atmosphere and is popular even with younger generations.",
                literal:
                  "Kenji-san's shop, so-called Showa-retro atmosphere with young generation to-also popularity has.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use いわゆる Before Verbs or Standalone Predicates!",
            wrong: {
              jp: "この店のコーヒーは、いわゆるとてもおいしいです。",
              markup: "この{店|みせ}のコーヒーは、いわゆるとてもおいしいです。",
              literal: "This shop's coffee is what-is-called very delicious.",
            },
            right: {
              jp: "この店のコーヒーは、いわゆる「こだわりの一杯」です。",
              markup: "この{店|みせ}のコーヒーは、いわゆる「こだわりの{一杯|いっぱい}」です。",
              en: "This shop's coffee is what people call a 'carefully crafted cup.'",
            },
            explanation:
              "**`いわゆる`** is a pre-noun modifier (`連体詞`)—it MUST come right before a **Noun** or **quoted noun phrase** (`いわゆる〜`) that represents a recognized term, nickname, or category.",
          },
        ],
      },
      {
        id: "launch-day-scene",
        heading: "3. Story Scene: Launch-Day Jitters",
        blocks: [
          {
            type: "scene",
            title: "Five Minutes Before Deploy",
            location: "Tokyo Office · Product Team Island · 10:55 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "佐藤さん、リリース前のチェックリストは一応全部終わりました！でも……果たして本番環境でも問題なく動くでしょうか？",
                markup:
                  "{佐藤|さとう}さん、リリース{前|まえ}のチェックリストは{一応|いちおう}{全部|ぜんぶ}{終|お}わりました！でも……{果|は}たして{本番環境|ほんばんかんきょう}でも{問題|もんだい}なく{動|うご}くでしょうか？",
                en: "Sato-san, the pre-release checklist is more or less all done! Still... will it REALLY run smoothly in production too, I wonder?",
              },
              {
                speaker: "Sato-san",
                jp: "レオ君、大丈夫だよ！「どうせバグが出る」なんて弱気にならないで。僕たちは三回もテストしたんだから。",
                markup:
                  "レオ{君|くん}、{大丈夫|だいじょうぶ}だよ！「どうせバグが{出|で}る」なんて{弱気|よわき}にならないで。{僕|ぼく}たちは{三回|さんかい}もテストしたんだから。",
                en: "You've got this, Leo! Don't get discouraged thinking 'a bug will pop up anyway.' We tested it three whole times!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "よし、どうせ緊張するなら、いわゆる「景気づけ」に全員で熱いお茶を一杯飲んでから公開ボタンを押そう！",
                markup:
                  "よし、どうせ{緊張|きんちょう}するなら、いわゆる「{景気|けいき}づけ」に{全員|ぜんいん}で{熱|あつ}いお{茶|ちゃ}を{一杯|いっぱい}{飲|の}んでから{公開|こうかい}ボタンを{押|お}そう！",
                en: "All right, if we're going to be nervous anyway, let's all drink a cup of hot tea as a so-called 'morale booster' before hitting the publish button!",
              },
            ],
            punchline:
              "They pressed deploy at 11:00 AM sharp, watched the metrics turn bright green, and cheered—only to realize Buchō had accidentally brewed decaf barley tea.",
          },
        ],
      },
      {
        id: "hunch-scene",
        heading: "4. Story Scene: Sure Enough, It Was Mochi",
        blocks: [
          {
            type: "scene",
            title: "The Mystery of the Missing Scone",
            location: "Kissaten Kohaku · Friday evening",
            lines: [
              {
                speaker: "Mika",
                jp: "あれ？さっきテーブルに置いたはずのバタースコーン、一個足りなくない？",
                markup: "あれ？さっきテーブルに{置|お}いたはずのバタースコーン、{一個|いっこ}{足|た}りなくない？",
                en: "Huh? Isn't one of the butter scones I put on the table earlier missing?",
              },
              {
                speaker: "Leo",
                jp: "えっ、まさかと思ってレジの後ろを覗いたら……果たして、もちが口の周りにパンくずをつけて澄ました顔で座ってました！",
                markup:
                  "えっ、まさかと{思|おも}ってレジの{後|うし}ろを{覗|のぞ}いたら……{果|は}たして、もちが{口|くち}の{周|まわ}りにパンくずをつけて{澄|す}ました{顔|かお}で{座|すわ}ってました！",
                en: "Wait—thinking 'no way,' I peeked behind the register... and sure enough, Mochi was sitting there with crumbs around his mouth looking completely innocent!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、あいつはいわゆる「確信犯」だな。一応もう一個焼いておいてよかったよ。",
                markup:
                  "はは、あいつはいわゆる「{確信犯|かくしんはん}」だな。{一応|いちおう}もう{一個|いっこ}{焼|や}いておいてよかったよ。",
                en: "Haha, he's what you'd call a 'repeat intentional offender.' Good thing I baked one extra just in case!",
              },
            ],
            punchline:
              "Mochi blinked slowly, licked a single crumb off his whisker, and clearly felt zero remorse (`反省の色なし`).",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Attitude Adverbs Cheat Sheet",
            body: "• **一応 (いちおう)**: 'Just in case' OR 'more or less / tentatively' (polite hedge).\n• **どうせ**: Resigned 'anyway / anyhow' (`どうせ無理`) OR pragmatic 'if we're doing it anyway...' (`どうせ行くなら`).\n• **果たして (はたして)**: (1) Suspenseful 'really...?' with `〜だろうか / か`, OR (2) Confirming 'sure enough!' with past `〜た`.\n• **いわゆる**: 'The so-called / what people call' — always directly before a Noun.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "一応",
        reading: "いちおう",
        meaning: "tentatively; more or less; just in case",
        note: "Top daily Japanese office adverb",
      },
      {
        word: "どうせ",
        reading: "どうせ",
        meaning: "anyhow; in any case; anyway",
        note: "どうせ〜なら = if anyway, then...",
      },
      {
        word: "果たして",
        reading: "はたして",
        meaning: "really? (suspense) / sure enough! (past)",
        note: "Check sentence ending for meaning",
      },
      {
        word: "いわゆる",
        reading: "いわゆる",
        meaning: "so-called; what is commonly called",
        note: "Pre-noun modifier (before nouns only)",
      },
      {
        word: "本番環境",
        reading: "ほんばんかんきょう",
        meaning: "production environment (IT)",
        note: "Compare テスト環境",
      },
      {
        word: "景気づけ",
        reading: "けいきづけ",
        meaning: "morale booster; getting spirits up",
        note: "Warm workplace/event noun",
      },
      { word: "弱気", reading: "よわき", meaning: "timid; faint-hearted; pessimistic", note: "Antonym: 強気 (つよき)" },
      { word: "予感", reading: "よかん", meaning: "hunch; premonition", note: "嫌な予感がする = have a bad feeling" },
    ],
    miniChecks: [
      {
        id: "n2-151-check-1",
        prompt: "Which sentence uses 一応 accurately?",
        choices: [
          "雨は降らないと思うけど、一応傘を持っていこう。",
          "この料理は一応世界一絶対に完璧だ！",
          "一応、どうせ遅刻するから走らない。",
          "彼は一応の「デジタルノマド」だ。",
        ],
        answerIndex: 0,
        explanation: "**`一応`** naturally expresses 'just in case / as a precaution' (`一応傘を持っていこう`).",
      },
      {
        id: "n2-151-check-2",
        prompt: "In 「嫌な予感がして外を見たら、果たして雨が降り出していた」, what does 果たして mean?",
        choices: ["Just in case", "Sure enough / just as I feared", "Anyway / why bother", "So-called"],
        answerIndex: 1,
        explanation:
          "When paired with a past-tense confirmation (`降り出していた`), **`果たして`** means 'sure enough / just as expected!'",
      },
      {
        id: "n2-151-check-3",
        prompt: "Choose the natural completion: （　）新しいパソコンを買うなら、仕事にも使える性能のいいものにしよう。",
        choices: ["いわゆる", "果たして", "どうせ", "わずかに"],
        answerIndex: 2,
        explanation:
          "**`どうせ〜なら`** turns resignation into smart pragmatism: 'if you're going to buy a new PC anyway...'",
      },
      {
        id: "n2-151-check-4",
        prompt: "Which sentence uses いわゆる grammatically?",
        choices: [
          "彼は、いわゆる「朝型人間」で毎朝五時に起きる。",
          "この映画は、いわゆるとても面白かった。",
          "明日、いわゆる雨が降るかもしれない。",
          "宿題を、いわゆる終わらせた。",
        ],
        answerIndex: 0,
        explanation:
          "**`いわゆる`** must modify a **Noun** or recognized noun label (`いわゆる「朝型人間」` — 'what people call a morning person').",
      },
    ],
    takeaway:
      "Color your Japanese with authentic speaker stance: **`一応`** for cautious prep or modest hedges, **`どうせ`** for resignation or pragmatic `どうせ〜なら`, **`果たして`** for suspense (`〜だろうか`) or confirmation (`〜た`), and **`いわゆる`** to introduce recognized labels before nouns.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare both faces of 果たして",
        reason: "See how sentence endings (`だろうか` vs. `た`) flip 果たして between suspense and confirmation.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Practice N2 attitude adverbs",
        reason: "Drill 一応, どうせ, 果たして, and いわゆる alongside real workplace vocabulary.",
      },
    ],
  },

  "discourse-yousuruni-chinamini": {
    slug: "discourse-yousuruni-chinamini",
    hook: {
      setting:
        "Tokyo Office Conference Room B · Thursday, 4:40 PM · Forty minutes of tangled brainstorming, a whiteboard covered in arrows, and Leo stepping up to pull the entire room together",
      text: "Forty minutes into the quarterly planning meeting, the whiteboard looked like a bowl of spaghetti. Then Leo picked up a blue marker and deployed six high-impact JLPT N2 discourse markers that instantly snapped the room into focus: 'In short, we need two things (`要するに`)'; 'Which means we move the launch up a week (`ということは`)'; 'Incidentally, the design team already finished the icons (`ちなみに`)'; 'Come to think of it, Sato-san mentioned a similar case (`そう言えば`)'; 'If we do that, we'll save three days (`そうすると`)'; and finally a bold rally—'Let us make this launch our best one yet (`成功させようではないか`)!' Welcome to the art of steering Japanese conversations and presentations like a leader.",
    },
    sections: [
      {
        id: "yousuruni-toiu-kotowa",
        heading: "1. Distilling & Drawing Conclusions: 要するに and ということは",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When a discussion gets long and windy, **`要するに`** (`ようするに`) is your laser pointer—meaning **'in short / to sum up / basically, the point is...'** It cuts straight through extra details to deliver the core bottom line, often closing with `〜ということだ` (`要するに、予算が足りないということですね` — in short, you mean we don't have enough budget, right?). Compare it with N3 `つまり`: both summarize cleanly, while **`要するに`** feels slightly more decisive and executive—like distilling a ten-page memo into one crystal-clear sentence!",
              "Right beside it sits **`ということは`** ('which means that... / so that implies...'). Whenever someone gives you a clue or a fact and you immediately deduce the **logical conclusion**, open your reply with **`ということは`**! `あ、今日が祝日なんだ。ということは、銀行も閉まっているね` (Oh, today's a national holiday. Which means the banks are closed too!). In meetings, **`ということは`** is pure gold for confirming alignment without sounding pushy: `ということは、来週の火曜日が締め切りということですね？` (So that means next Tuesday is the deadline, right?)",
            ],
          },
          {
            type: "examples",
            title: "Cutting to the Chase & Confirming Logic",
            items: [
              {
                jp: "いろいろな意見が出ましたが、要するに「使いやすさ」が一番大事だということですね。",
                markup:
                  "いろいろな{意見|いけん}が{出|で}ましたが、{要|よう}するに「{使|つか}いやすさ」が{一番|いちばん}{大事|だいじ}だということですね。",
                en: "Lots of ideas came up, but in short, the point is that ease of use matters most, right?",
                literal:
                  "Various opinions came-out but, in-short 'ease-of-use' number-one important is that-thing-is right.",
              },
              {
                jp: "説明が長くなりましたが、要するに事前の準備がすべてです。",
                markup:
                  "{説明|せつめい}が{長|なが}くなりましたが、{要|よう}するに{事前|じぜん}の{準備|じゅんび}がすべてです。",
                en: "My explanation got a bit long, but basically, advance preparation is everything.",
                literal: "Explanation long became but, in-short prior preparation everything is.",
              },
              {
                jp: "新しい駅まで歩いて三分？ということは、通勤時間が二十分も短くなるんだね！",
                markup:
                  "{新|あたら}しい{駅|えき}まで{歩|ある}いて{三分|さんぷん}？ということは、{通勤時間|つうきんじかん}が{二十分|にじゅっぷん}も{短|みじか}くなるんだね！",
                en: "A three-minute walk to the new station? Which means your commute will get twenty minutes shorter!",
                literal:
                  "New station to walking three-minutes? That-means, commute-time 20-minutes-even becomes-shorter!",
              },
              {
                jp: "今度の会議に部長も参加されるんですか。ということは、最終決定までその場で進みそうですね。",
                markup:
                  "{今度|こんど}の{会議|かいぎ}に{部長|ぶちょう}も{参加|さんか}されるんですか。ということは、{最終決定|さいしゅうけってい}までその{場|ば}で{進|すす}みそうですね。",
                en: "Buchō is joining the upcoming meeting too? That means we'll likely move all the way to a final decision on the spot.",
                literal:
                  "Next meeting in department-chief also participates? That-means, final decision until on-the-spot seems-to-advance.",
              },
            ],
          },
        ],
      },
      {
        id: "chinamini-souieba-sousuruto",
        heading: "2. Smooth Asides & Logical Pivots: ちなみに, そう言えば, and そうすると",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Great speakers never pivot abruptly—they use smooth bridge connectors so listeners follow every turn effortlessly! Meet the trio you will hear in practically every real Japanese conversation: **`ちなみに`**, **`そう言えば`**, and **`そうすると`**.",
              "**`ちなみに`** (`因みに`) means **'incidentally / by the way (adding a handy related bonus fact)!'** Notice the crucial difference between `ちなみに` and `ところで`: `ところで` changes the topic completely ('on a totally different note...'), whereas **`ちなみに`** stays **linked to the exact topic you were just discussing** and tacks on a useful footnote, trivia nugget, or helpful extra (`会議は三時からです。ちなみに、資料はもうメールで送りました` — the meeting is at 3:00; by the way, I already emailed the slides!).",
              "**`そう言えば`** (`そういえば`) means **'come to think of it / speaking of which (now that you mention it, I just remembered...)'**—triggered when something just said jogs your memory (`そう言えば、来週は健司さんの誕生日だったね！` — come to think of it, next week is Kenji-san's birthday!).",
              "**`そうすると`** means **'if we do that / then (as a direct logical next step)...'** Use it to trace the natural consequence of an action just proposed (`先にデータを整理しよう。そうすると、後の分析がずっと楽になる` — let's organize the data first; if we do that, the analysis afterward becomes way easier!).",
            ],
          },
          {
            type: "examples",
            title: "Natural Bridges That Keep Conversations Flowing",
            items: [
              {
                jp: "新しいカフェは来週オープンです。ちなみに、初日はコーヒーが半額になるそうですよ。",
                markup:
                  "{新|あたら}しいカフェは{来週|らいしゅう}オープンです。ちなみに、{初日|しょにち}はコーヒーが{半額|はんがく}になるそうですよ。",
                en: "The new café opens next week. Incidentally, I hear coffee is half-price on opening day!",
                literal: "New café next week opens. Incidentally, first-day coffee half-price becomes I-hear.",
              },
              {
                jp: "そう言えば、さっきミカさんから「今夜一緒にご飯食べない？」ってメッセージが来てたよ。",
                markup:
                  "そう{言|い}えば、さっきミカさんから「{今夜|こんや}{一緒|いっしょ}にご{飯|はん}{食|た}べない？」ってメッセージが{来|き}てたよ。",
                en: "Come to think of it, Mika sent a message earlier asking 'Want to grab dinner together tonight?'",
                literal: "Speaking-of-which, earlier Mika from 'tonight together meal won't-eat?' message had-come.",
              },
              {
                jp: "駅前の角を右に曲がってください。そうすると、左手に赤い看板の喫茶店が見えます。",
                markup:
                  "{駅前|えきまえ}の{角|かど}を{右|みぎ}に{曲|ま}がってください。そうすると、{左手|ひだりて}に{赤|あか}い{看板|かんばん}の{喫茶店|きっさてん}が{見|み}えます。",
                en: "Please turn right at the corner in front of the station. Then you'll see a coffee shop with a red sign on your left.",
                literal:
                  "Station-front corner right turn please. If-you-do-that, left-hand on red sign coffee-shop is-visible.",
              },
            ],
          },
        ],
      },
      {
        id: "you-dewa-naika",
        heading: "3. The Formal Rally Cry: 〜ようではないか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, when a leader, essayist, or speaker wants to close a speech or call a group to action with genuine **gravitas and inspiration**, plain `〜しよう` ('let's do it') feels too casual. JLPT N2 introduces the stately rally cry: **`Verb volitional form + ではないか`** (or polite **`〜ようではありませんか`** / spoken **`〜じゃないか`**) — meaning **'Let us...! / Come, why don't we...!'**",
              "You hear **`〜ようではないか`** in graduation speeches (`それぞれの夢に向かって一歩を踏み出そうではないか` — let us each take a bold step toward our dreams!), environmental editorials (`未来の子どもたちのために、今できることから始めようではないか` — for future generations, let us start with what we can do today!), and team pep talks (`みんなで力を合わせて、このプロジェクトを成功させようではありませんか` — let us join forces and make this project a triumph!).",
              "Just remember the register rule: **`〜ようではないか`** is meant for **speeches, essays, and spirited group rallies**—not asking your roommate what to eat for dinner (unless you're deliberately being hilarious: `今夜こそ、最高のカレーを作ろうではないか！` — 'Tonight, let us forge the ultimate curry!').",
            ],
          },
          {
            type: "examples",
            title: "Inspiring Speeches & Playful Rallies",
            items: [
              {
                jp: "チーム全員で知恵を出し合い、この新企画を必ず成功させようではありませんか。",
                markup:
                  "チーム{全員|ぜんいん}で{知恵|ちえ}を{出|だ}し{合|あ}い、この{新企画|しんきかく}を{必|かなら}ず{成功|せいこう}させようではありませんか。",
                en: "Let us pool the wisdom of the entire team and ensure this new project succeeds!",
                literal: "Team everyone-with wisdom pooling, this new-plan surely let-us-make-succeed isn't-it?",
              },
              {
                jp: "失敗を恐れず、まずは小さな一歩から挑戦してみようではないか。",
                markup:
                  "{失敗|しっぱい}を{恐|おそ}れず、まずは{小|ちい}さな{一歩|いっぽ}から{挑戦|ちょうせん}してみようではないか。",
                en: "Without fearing failure, let us first take on the challenge starting from one small step!",
                literal: "Failure without-fearing, first small one-step from let-us-try-challenging!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use ちなみに to Jump to a Completely Unrelated Topic!",
            wrong: {
              jp: "このレポートは明日までです。ちなみに、来月の旅行は北海道に行きたいです。",
              markup:
                "このレポートは{明日|あした}までです。ちなみに、{来月|らいげつ}の{旅行|りょこう}は{北海道|ほっかいどう}に{行|い}きたいです。",
              literal: "This report is due tomorrow. As-a-related-footnote, I want to go to Hokkaido next month.",
            },
            right: {
              jp: "このレポートは明日までです。ところで、来月の旅行は北海道に行きたいね。",
              markup:
                "このレポートは{明日|あした}までです。ところで、{来月|らいげつ}の{旅行|りょこう}は{北海道|ほっかいどう}に{行|い}きたいね。",
              en: "This report is due tomorrow. By the way (changing the subject), I'd love to go to Hokkaido for next month's trip!",
            },
            explanation:
              "**`ちなみに`** ALWAYS adds a bonus detail **connected to the current topic**. When switching to an unrelated topic, use **`ところで`**!",
          },
        ],
      },
      {
        id: "wrap-up-meeting-scene",
        heading: "4. Story Scene: Taming the 40-Minute Meeting",
        blocks: [
          {
            type: "scene",
            title: "Leo Takes the Whiteboard Marker",
            location: "Tokyo Office Conference Room B · Thursday, 4:45 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "皆さん、たくさん意見が出ましたね。要するに、デザインをシンプルにして、読み込み速度を上げるのが最優先ということですね。",
                markup:
                  "{皆|みな}さん、たくさん{意見|いけん}が{出|で}ましたね。{要|よう}するに、デザインをシンプルにして、{読|よ}み{込|こ}み{速度|そくど}を{上|あ}げるのが{最優先|さいゆうせん}ということですね。",
                en: "Everyone, we got lots of great ideas. In short, simplifying the design and speeding up load time is our top priority, right?",
              },
              {
                speaker: "Sato-san",
                jp: "その通り！ちなみに、デザインチームからはもう軽量版のアイコンが届いてるよ。そうすると、開発は予定より二日早く終わりそうだね。",
                markup:
                  "その{通|とお}り！ちなみに、デザインチームからはもう{軽量版|けいりょうばん}のアイコンが{届|とど}いてるよ。そうすると、{開発|かいはつ}は{予定|よてい}より{二日|ふつか}{早|はや}く{終|お}わりそうだね。",
                en: "Spot on! Incidentally, the lightweight icons have already arrived from the design team. If so, development should finish two days ahead of schedule!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "おお、素晴らしい！ということは、金曜日に余裕を持って最終確認ができるわけだな。よし、全員で最高のリリースを実現しようではないか！",
                markup:
                  "おお、{素晴|すば}らしい！ということは、{金曜日|きんようび}に{余裕|よゆう}を{持|も}って{最終確認|さいしゅうかくにん}ができるわけだな。よし、{全員|ぜんいん}で{最高|さいこう}のリリースを{実現|じつげん}しようではないか！",
                en: "Oh, wonderful! That means we can do our final check on Friday with room to spare. All right, let us all achieve our best release yet!",
              },
            ],
            punchline:
              "The meeting ended five minutes early—a miracle so rare in Tokyo office history that Sato-san immediately took a commemorative photo of the whiteboard.",
          },
          {
            type: "scene",
            title: "After-Work Ramen Decision",
            location: "Kichijōji Station South Exit · Thursday, 6:30 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "そう言えばレオ、今日の会議うまくまとまったって言ってたよね！お疲れさま！",
                markup:
                  "そう{言|い}えばレオ、{今日|きょう}の{会議|かいぎ}うまくまとまったって{言|い}ってたよね！お{疲|つか}れさま！",
                en: "Come to think of it, Leo, you said today's meeting came together really well! Great work!",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！ちなみに、来週の金曜日にチームで打ち上げをすることになったんですよ。",
                markup:
                  "ありがとうございます！ちなみに、{来週|らいしゅう}の{金曜日|きんようび}にチームで{打|う}ち{上|あ}げをすることになったんですよ。",
                en: "Thanks! Incidentally, our team decided to hold a wrap-up celebration party next Friday.",
              },
              {
                speaker: "Mika",
                jp: "いいなあ！ということは、今夜は前祝いだね。よし、あそこの餃子屋で乾杯しようではないか！",
                markup:
                  "いいなあ！ということは、{今夜|こんや}は{前祝|まえいわ}いだね。よし、あそこの{餃子屋|ぎょうざや}で{乾杯|かんぱい}しようではないか！",
                en: "Nice! Which means tonight is a pre-celebration. All right, let us toast at that gyoza spot over there!",
              },
            ],
            punchline:
              "Using heroic speech grammar (`乾杯しようではないか`) to order pan-fried gyoza is officially Leo and Mika's favorite comedy move.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Six Conversation-Steering Tools",
            body: "• **要するに**: 'In short / basically' (distills a long discussion to its core).\n• **ということは**: 'Which means... / so that implies...' (draws a logical conclusion).\n• **ちなみに**: 'Incidentally / by the way' (adds a related bonus detail).\n• **そう言えば**: 'Come to think of it' (recalls something triggered by the conversation).\n• **そうすると**: 'If we do that / then...' (traces the direct next step).\n• **〜ようではないか**: 'Let us...!' (formal, inspiring rally or humorous mock-heroic call).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "要するに",
        reading: "ようするに",
        meaning: "in short; to sum up; basically",
        note: "Often ends with ということだ",
      },
      {
        word: "ちなみに",
        reading: "ちなみに",
        meaning: "incidentally; by the way (related)",
        note: "Stays linked to current topic",
      },
      { word: "最優先", reading: "さいゆうせん", meaning: "top priority", note: "Business & project planning staple" },
      { word: "軽量版", reading: "けいりょうばん", meaning: "lightweight version", note: "Tech & product term" },
      { word: "知恵", reading: "ちえ", meaning: "wisdom; ideas; ingenuity", note: "知恵を出し合う = pool ideas" },
      { word: "打ち上げ", reading: "うちあげ", meaning: "wrap-up celebration party", note: "Also rocket launch!" },
      {
        word: "前祝い",
        reading: "まえいわい",
        meaning: "pre-celebration; celebrating in advance",
        note: "Warm cultural word",
      },
      {
        word: "実現",
        reading: "じつげん",
        meaning: "realization; making something come true",
        note: "Pairs naturally with ようではないか",
      },
    ],
    miniChecks: [
      {
        id: "n2-152-check-1",
        prompt: "Which connector best adds a related bonus fact right after 「明日のイベントは無料です」?",
        choices: ["要するに", "ちなみに", "そうすると", "ようではないか"],
        answerIndex: 1,
        explanation:
          "**`ちなみに`** introduces a helpful, related bonus detail (`ちなみに、先着百名にはお土産もあります`).",
      },
      {
        id: "n2-152-check-2",
        prompt: "Fill in the blank: 電車が止まっているの？（　）、バスで行くしかないね。",
        choices: ["ちなみに", "そう言えば", "ということは", "要するに"],
        answerIndex: 2,
        explanation:
          "**`ということは`** draws the logical conclusion from what you just heard ('The trains are stopped? Which means we have no choice but to take the bus!').",
      },
      {
        id: "n2-152-check-3",
        prompt: "Which sentence uses 〜ようではないか accurately?",
        choices: [
          "昨日の映画をもう一度見ようではないかだった。",
          "美しい自然を守るために、今こそ行動を起こそうではないか。",
          "すみません、トイレを借りようではないか。",
          "雨が降っているから、傘を持とうではないかでした。",
        ],
        answerIndex: 1,
        explanation:
          "**`Verb volitional + ではないか`** is a formal, inspiring call to action ('Let us take action right now to protect nature!').",
      },
      {
        id: "n2-152-check-4",
        prompt: "What does そう言えば signal in conversation?",
        choices: [
          "A formal summary of a business report",
          "A sudden memory triggered by what was just said ('come to think of it...')",
          "A direct cause-and-effect step ('if you do that, then...')",
          "A polite refusal to a superior",
        ],
        answerIndex: 1,
        explanation:
          "**`そう言えば`** (`そういえば`) signals 'come to think of it / now that you mention it...' when something jogs your memory.",
      },
    ],
    takeaway:
      "Lead Japanese conversations smoothly: distill big debates with **`要するに`**, confirm logical conclusions with **`ということは`**, add related footnotes with **`ちなみに`**, follow memory sparks with **`そう言えば`**, trace next steps with **`そうすると`**, and rally a room with **`〜ようではないか`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect discourse markers in essays",
        reason: "See how 要するに, ということは, and そうすると glue paragraphs together in JLPT N2 reading passages.",
      },
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Drill volitional verb forms",
        reason: "Instant recall of volitional forms (`始めよう`, `実現しよう`) makes 〜ようではないか effortless.",
      },
    ],
  },
};
