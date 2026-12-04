/**
 * JLPT N1 — Batch 11 (Lessons 197–200)
 *
 * 197. vivid-similes-nbakarini     — んばかりに・とばかりに・ごとき / ごとく / ごとし・も同然だ・さも・いかにも
 * 198. seeming-suffixes-biru-buru  — びる・ぶる・じみた・めく・がましい・嫌いがある
 * 199. action-suffixes-makuru-sokonau — まくる・尽くす・放題・そびれる・損なう・に〜を重ねて
 * 200. paired-patterns-toii-tsutsu — といい〜といい・といわず〜といわず・なり〜なり・つ〜つ・かれ〜かれ
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "vivid-similes-nbakarini": {
    slug: "vivid-similes-nbakarini",
    hook: {
      setting: "A stormy Saturday afternoon; rain hammers the window as Mochi stares intently at the refrigerator",
      text: "Great storytelling lives in vivid comparisons. Mochi stares at the fridge **as if to say** 'feed me right now' (`とばかりに`). Rain pours down **as if** someone flipped a bucket (`ごとき`). Leo beams **as if about to** burst with pride (`んばかりに`), looking **truly** like a Nobel Prize winner (`さも` / `いかにも`)—even though he only passed a practice quiz, which is **virtually the same as** the real thing (`も同然だ`), right? Let's master N1's six most cinematic similes.",
    },
    sections: [
      {
        id: "n1-197-nbakarini-tobakarini",
        heading: "1. 〜んばかりに & 〜とばかりに — 'As If About To' vs. 'As If to Say'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an action or expression is so intense that it looks **on the very verge of exploding into another action**, N1 gives you **`Verb ない-stem + んばかりに`** (`んばかりに`, with `する` → **`せんばかりに`**). Literally, `ん` is a classical form of `よう`, so `泣き出さんばかりに` means **'as if about to burst into tears'** and `飛び上がらんばかりに喜んだ` means **'rejoiced as if about to leap into the air'**. Notice that it describes *someone else's* observable intensity—you almost never use it for your own calm intentions.",
              'Right beside it sits **`〜とばかりに`** (`とばかりに`): **\'as if to say "..." / with a look that clearly says "..."\'**. Attach it directly after a **quoted phrase or exclamation** (never actually spoken out loud!): `早く餌をくれと言わんばかりに` or simply **`「早くしろ」とばかりに`** (\'as if to say "hurry up!"\'). Picture Mochi tapping his empty bowl with one paw, silent yet unmistakably loud—that is pure `とばかりに` energy.',
              "Notice the neat distinction between the two: **`〜んばかりに`** attaches to a **verb stem** to show a physical action on the brink of happening (`張り裂けんばかりに`, 'as if about to burst'), while **`〜とばかりに`** attaches to a **silent message or attitude** ('as if saying...'). Both are staples of Japanese novels, sports commentary, and JLPT N1 reading comprehension.",
            ],
          },
          {
            type: "examples",
            title: "Cinematic intensity: 〜んばかりに & 〜とばかりに",
            items: [
              {
                jp: "合格通知を受け取った彼女は、飛び上がらんばかりに喜んだ。",
                markup:
                  "{合格通知|ごうかくつうち}を{受|う}け{取|と}った{彼女|かのじょ}は、{飛|と}び{上|あ}がらんばかりに{喜|よろこ}んだ。",
                en: "Upon receiving her acceptance letter, she rejoiced as if about to leap into the air.",
                literal: "She who received the pass notice rejoiced as if about to jump up.",
              },
              {
                jp: "もちは「早くごはんをくれ」とばかりに、冷蔵庫の前でじっとこちらを見つめている。",
                markup:
                  "もちは「{早|はや}くごはんをくれ」とばかりに、{冷蔵庫|れいぞうこ}の{前|まえ}でじっとこちらを{見|み}つめている。",
                en: "As if to say 'feed me right now,' Mochi is staring straight at us in front of the fridge.",
                literal: "Mochi, as if saying 'give me food quickly', stares steadily at us before the fridge.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-197-gotoki-modouzenda",
        heading: "2. 〜ごとき / ごとく / ごとし & 〜も同然だ — Classical Similes & 'Virtually Identical'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every Japanese reader eventually meets the majestic classical simile **`〜ごとし`** (predicate), **`〜ごとく`** (adverbial: 'like / as if'), and **`〜ごとき`** (noun modifier: 'like X'). Attach them to **Noun + の** or **Verb plain form**: `矢のごとく過ぎ去る` ('pass by like an arrow'), `滝のごとき大雨` ('heavy rain like a waterfall'), and the famous proverb `光陰矢のごとし` ('Time flies like an arrow').",
              "Watch out for **`〜ごとき`**'s spicy second use! When attached to a person or modest noun without `の` (`私ごときが`, 'someone insignificant like me'; `彼ごときに負けるか`, 'as if I'd lose to someone like him!'), **`ごとき`** expresses **humility or sharp disdain** ('the likes of...').",
              "Meanwhile, **`Noun / Verb た-form + も同然だ`** (`もどうぜんだ`) means **'is virtually the same as / is as good as X'**. It dramatizes how close something is to a finished state: `ここまで準備できたら、成功したも同然だ` ('With this much prepared, it's as good as succeeded!') or `ただも同然の値段` ('a price that's practically free').",
            ],
          },
          {
            type: "examples",
            title: "Classical elegance (ごとく) & 'as good as' (も同然だ)",
            items: [
              {
                jp: "バケツをひっくり返したかのごとき土砂降りの雨が降り出した。",
                markup: "バケツをひっくり{返|かえ}したかのごとき{土砂降|どしゃぶ}りの{雨|あめ}が{降|ふ}り{出|だ}した。",
                en: "Pouring rain began to fall as if someone had overturned a bucket.",
                literal: "Downpour rain like having flipped a bucket began to fall.",
              },
              {
                jp: "最終確認が終われば、このプロジェクトは完成したも同然だ。",
                markup:
                  "{最終確認|さいしゅうかくにん}が{終|お}われば、このプロジェクトは{完成|かんせい}したも{同然|どうぜん}だ。",
                en: "Once the final check is done, this project is as good as finished.",
                literal: "If final confirmation ends, this project is the same as completed.",
              },
            ],
          },
          {
            type: "scene",
            title: "Mochi's Dramatic Dinner Demand",
            location: "Leo's apartment, Saturday 5:58 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "うわ、外すごい雨だね！滝のごとく降ってるよ。",
                markup: "うわ、{外|そと}すごい{雨|あめ}だね！{滝|たき}のごとく{降|ふ}ってるよ。",
                en: "Whoa, it's pouring outside! Coming down like a waterfall!",
              },
              {
                speaker: "Leo",
                jp: "しかも見て、もちが「もう六時だぞ」とばかりに、僕の足をじっと睨んでるんだけど。",
                markup:
                  "しかも{見|み}て、もちが「もう{六時|ろくじ}だぞ」とばかりに、{僕|ぼく}の{足|あし}をじっと{睨|にら}んでるんだけど。",
                en: "And look—as if to say 'it's already six o'clock,' Mochi is glaring straight at my feet.",
              },
              {
                speaker: "Mika",
                jp: "あはは、さも一日中何も食べてないかのように鳴いてるね！さっきおやつ食べたのに。",
                markup:
                  "あはは、さも{一日中|いちにちじゅう}{何|なに}も{食|た}べてないかのように{鳴|な}いてるね！さっきおやつ{食|た}べたのに。",
                en: "Haha, he's meowing just as if he hasn't eaten a thing all day! Even though he just had a snack.",
              },
              {
                speaker: "Leo",
                jp: "いかにも「僕はかわいそうな猫です」って顔だよね。よしよし、今あげるよ！",
                markup:
                  "いかにも「{僕|ぼく}はかわいそうな{猫|ねこ}です」って{顔|かお}だよね。よしよし、{今|いま}あげるよ！",
                en: "He truly has that 'I'm such a pitiful cat' look on his face. Alright, alright, I'm feeding you now!",
              },
            ],
            punchline: "Mochi's acting skills deserve an Oscar (`さも` + `いかにも`).",
          },
        ],
      },
      {
        id: "n1-197-samo-ikanimo",
        heading: "3. さも & いかにも — 'Just As If' vs. 'Truly / Unmistakably'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet two expressive adverbs that pair naturally with similes and appearances: **`さも`** and **`いかにも`**.",
              "**`さも`** means **'truly / just as if (so convincingly!)'** and almost always pairs with **`〜そうに`**, **`〜かのように`**, or **`〜と言わんばかりに`**: `さも嬉しそうに笑った` ('smiled looking ever so happy'), `さも自分がやったかのように自慢する` ('brags just as if he had done it himself!'). Notice that `さも` often highlights **how convincing—or slightly exaggerated—an outward appearance looks**.",
              "**`いかにも`** means **'truly / unmistakably / just like (the textbook image of X)'**: `いかにも職人らしい手つき` ('truly the hand movements of a craftsman'), `いかにも夏らしい青空` ('an unmistakably summery blue sky'). While `さも` spotlights *acting/seeming as if*, **`いかにも`** affirms that **something completely fits its classic stereotype or image**.",
            ],
          },
          {
            type: "examples",
            title: "Convincing appearances (さも) & classic images (いかにも)",
            items: [
              {
                jp: "彼はさも美味しそうに、湯気の立つラーメンをすすった。",
                markup: "{彼|かれ}はさも{美味|おい}しそうに、{湯気|ゆげ}の{立|た}つラーメンをすすった。",
                en: "He slurped the steaming ramen looking ever so delighted with how delicious it was.",
                literal: "He truly delicious-lookingly slurped steaming ramen.",
              },
              {
                jp: "その古い喫茶店は、いかにも昭和の映画に出てきそうな雰囲気だった。",
                markup:
                  "その{古|ふる}い{喫茶店|きっさてん}は、いかにも{昭和|しょうわ}の{映画|えいが}に{出|で}てきそうな{雰囲気|ふんいき}だった。",
                en: "That old coffee shop had an atmosphere straight out of a Showa-era movie.",
                literal: "That old kissaten truly had an atmosphere seeming to appear in a Showa film.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜んばかりに for Ordinary Calm Plans!",
            wrong: {
              jp: "明日早く起きんばかりに、今夜は十時に寝るつもりだ。",
              markup:
                "{明日|あした}{早|はや}く{起|お}きんばかりに、{今夜|こんや}は{十時|じゅうじ}に{寝|ね}るつもりだ。",
              literal: "As if about to wake up early tomorrow, I plan to sleep at 10 tonight.",
            },
            right: {
              jp: "彼は今にも走り出さんばかりに、スタートラインで体を前に傾けた。",
              markup:
                "{彼|かれ}は{今|いま}にも{走|はし}り{出|だ}さんばかりに、スタートラインで{体|からだ}を{前|まえ}に{傾|かたむ}けた。",
              en: "As if about to sprint off at any second, he leaned forward at the starting line.",
            },
            explanation:
              "**`〜んばかりに`** describes **vivid, observable intensity on the verge of bursting out**—never a calm personal plan or purpose!",
          },
          {
            type: "scene",
            title: "The Practice Quiz Victory",
            location: "Kenji-san's café, Sunday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん！今日のN1模擬テスト、満点近かったんですよ！",
                markup: "{健司|けんじ}さん！{今日|きょう}のN1{模擬|もぎ}テスト、{満点近|まんてんちか}かったんですよ！",
                en: "Kenji-san! I nearly got a perfect score on today's N1 practice test!",
              },
              {
                speaker: "Kenji-san",
                jp: "おお、すごいじゃないか！ノーベル賞でも取ったかのごとき満面の笑みだね。",
                markup:
                  "おお、すごいじゃないか！ノーベル{賞|しょう}でも{取|と}ったかのごとき{満面|まんめん}の{笑|え}みだね。",
                en: "Whoa, that's amazing! You've got a beam across your face as if you just won the Nobel Prize.",
              },
              {
                speaker: "Leo",
                jp: "ここまで来たら、もう本番も合格したも同然ですよね！……あ、油断は禁物か。",
                markup:
                  "ここまで{来|き}たら、もう{本番|ほんばん}も{合格|ごうかく}したも{同然|どうぜん}ですよね！……あ、{油断|ゆだん}は{禁物|きんもつ}か。",
                en: "Having come this far, I've practically passed the real exam too, right?! ...Oh, I guess I shouldn't get overconfident.",
              },
            ],
            punchline: "Nothing brings out a ノーベル賞のごとき smile faster than a near-perfect N1 mock score.",
          },
        ],
      },
      {
        id: "n1-197-comparison",
        heading: "4. Six Cinematic Similes Side by Side",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Great N1 reading and writing rely on **choosing the exact simile for the visual image**. When an action is on the verge of exploding, use **`Verb ない-stem + んばかりに`**. When someone's silent expression screams a message, use **`「...」とばかりに`**. When you want classical, literary gravity—or sharp disdain for 'the likes of X'—use **`〜ごとく / ごとき / ごとし`**.",
              "When something is **virtually identical to X**, close the sentence with **`〜も同然だ`**. And to amplify vivid appearances, pair **`さも`** ('just as if / ever so...') with `〜そうに / 〜かのように`, or use **`いかにも`** ('truly / unmistakably...') when something fits a classic image to perfection. On the JLPT N1, spotting these six cues immediately tells you whether the author is painting dramatic action, classical elegance, or wry commentary. Notice especially how `んばかりに` and `とばかりに` show up in narrative fiction and sports journalism to capture body language without needing a single line of spoken dialogue, while `ごとく / ごとき / ごとし` elevates essays and proverbs with classical literary cadence. Meanwhile, `も同然だ` gives you a punchy way to declare that a goal is practically won—or a price is practically free—and pairing `さも` or `いかにも` with your descriptions makes every scene feel vivid, grounded, and unmistakably native. Practice reading these six patterns aloud so their rhythm becomes second nature whenever you read Japanese novels or watch NHK documentaries. Remember the quick form check too: `んばかりに` always takes the verb `ない`-stem (with `する` becoming `せんばかりに`), `とばかりに` follows an unspoken quote or exclamation, and `ごとく / ごとき / ごとし` inflects like a classical adjective depending on whether it modifies a verb, a noun, or closes the sentence with formal literary finality across essays, proverbs, and classical prose.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: Vivid N1 Similes",
            body: "• **As if about to burst into action** → `Verb ない-stem + んばかりに` (`する` → `せんばかりに`)\n• **As if to say (silent attitude)** → `Quote + とばかりに`\n• **Classical 'like' / 'the likes of'** → `〜ごとく` (adv) / `〜ごとき` (mod) / `〜ごとし` (pred)\n• **Virtually identical / as good as** → `〜も同然だ`\n• **Just as if / unmistakably** → `さも〜そうに` vs. `いかにも〜らしい`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "んばかりに",
        reading: "んばかりに",
        meaning: "as if about to (intense observable action)",
        note: "Verb ない-stem + んばかりに (する → せんばかりに).",
      },
      {
        word: "とばかりに",
        reading: "とばかりに",
        meaning: "as if to say / with a look saying",
        note: "Follows an unspoken quote or attitude.",
      },
      {
        word: "ごとく",
        reading: "ごとく",
        meaning: "like / as if (classical, literary)",
        note: "Also ごとき (noun modifier / 'the likes of') and ごとし (predicate).",
      },
      {
        word: "も同然だ",
        reading: "もどうぜんだ",
        meaning: "virtually identical to / as good as",
        note: "Noun / Verb た-form + も同然だ.",
      },
      {
        word: "さも",
        reading: "さも",
        meaning: "truly / just as if (convincing appearance)",
        note: "Pairs with 〜そうに or 〜かのように.",
      },
      {
        word: "いかにも",
        reading: "いかにも",
        meaning: "truly / unmistakably / just like (classic image)",
        note: "Pairs with 〜らしい, 〜そうだ, or 〜という顔.",
      },
      {
        word: "満面の笑み",
        reading: "まんめんのえみ",
        meaning: "a broad smile all over one's face",
        note: "Expressive N1 collocation for beaming joy.",
      },
      {
        word: "油断は禁物",
        reading: "ゆだんはきんもつ",
        meaning: "overconfidence is forbidden / never let your guard down",
        note: "Classic Japanese proverb for exam prep.",
      },
    ],
    miniChecks: [
      {
        id: "n1-197-check-1",
        prompt: "Fill in the blank: 彼女は今にも泣き出さ（　）の表情で、じっと手紙を見つめていた。",
        choices: ["んばかり", "とばかり", "も同然", "ごとし"],
        answerIndex: 0,
        explanation:
          "**`泣き出さんばかりの`** (`Verb ない-stem + んばかり`) means **'as if about to burst into tears'**.",
      },
      {
        id: "n1-197-check-2",
        prompt: "Fill in the blank: 彼は「もう時間がない」 （　）何度も腕時計を見た。",
        choices: ["んばかりに", "とばかりに", "も同然だ", "ごとき"],
        answerIndex: 1,
        explanation: "**`とばかりに`** follows an unspoken message or attitude ('as if to say \"we're out of time\"').",
      },
      {
        id: "n1-197-check-3",
        prompt: "Fill in the blank: こんなに安く買えたなんて、ただ（　）だね。",
        choices: ["も同然", "んばかり", "とばかり", "いかにも"],
        answerIndex: 0,
        explanation: "**`ただも同然`** means **'practically free / as good as free'**.",
      },
      {
        id: "n1-197-check-4",
        prompt: "Which sentence uses いかにも most naturally?",
        choices: [
          "その建物は、いかにも歴史ある美術館らしい風格を備えている。",
          "彼はいかにも昨日買い物に行った。",
          "いかにも明日雨が降るだろう。",
          "いかにもご飯を食べた。",
        ],
        answerIndex: 0,
        explanation: "**`いかにも〜らしい`** affirms that something **truly, unmistakably fits its classic image**.",
      },
    ],
    takeaway:
      "Paint unforgettable scenes at N1 level: **`んばかりに`** for actions about to burst, **`とばかりに`** for silent 'as if to say', **`ごとく / ごとき / ごとし`** for classical similes, **`も同然だ`** for 'as good as', and **`さも` / `いかにも`** for vivid appearances.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare んばかりに, とばかりに, and ごとく in stories",
        reason: "See how Japanese authors bring scenes to life with classical and modern similes.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review expressive adverbs さも and いかにも",
        reason: "Lock in their natural sentence partners for N1 reading and listening.",
      },
    ],
  },

  "seeming-suffixes-biru-buru": {
    slug: "seeming-suffixes-biru-buru",
    hook: {
      setting:
        "A crisp spring-like morning at a cozy, slightly weathered antique café where an acquaintance is lecturing everyone about wine",
      text: "Japanese packs an entire personality—or atmosphere—into a two-syllable suffix. A cozy antique-looking café (`古びた`) on a spring-like morning (`春めく`) feels warm and nostalgic. Meanwhile, an acquaintance putting on airs as a wine connoisseur (`通ぶる`) in a slightly pushy way (`押し付けがましい`) has an unfortunate tendency (`嫌いがある`) to talk over everyone. Let's master N1's six most nuanced 'seeming' suffixes.",
    },
    sections: [
      {
        id: "n1-198-biru-meku-jimita",
        heading: "1. 〜びる・〜めく・〜じみた — Aged Charm, Seasonal Shift & Oddly Tainted",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with three poetic suffixes that describe **how something looks, feels, or is subtly tinged**:",
              "**`〜びる`** (`びる`, often in its past-modifier form **`〜びた`**) means **'to take on the look/air of X'**. Its most beloved N1 collocations are **`古びた`** ('weathered / antique-looking', like `古びた喫茶店`, 'a charmingly weathered coffee shop') and **`大人びた`** ('mature-looking beyond one's years', like `大人びた子ども`, 'a precociously mature child').",
              "**`〜めく`** (`めく`) means **'to begin to feel like / show unmistakable signs of X'**, especially for **seasons and moods**: **`春めく`** ('begin to feel like spring'), **`秋めく`** ('grow autumnal'), **`謎めいた`** ('mysterious / enigmatic'), and **`皮肉めいた`** ('tinged with irony').",
              "**`〜じみる`** (`じみる`, almost always **`〜じみた`**) means **'to look oddly/unpleasantly like X / be tainted by X'**. Unlike neutral `めく`, **`じみた`** usually carries a **critical or uneasy nuance**: `子どもじみた言い訳` ('a childish excuse'), `狂気じみた行動` ('borderline-mad behavior'), or `説教じみた口調` ('a preachy tone').",
            ],
          },
          {
            type: "examples",
            title: "Subtle atmospheric suffixes",
            items: [
              {
                jp: "路地裏にある古びたカフェには、いつも穏やかなジャズが流れている。",
                markup:
                  "{路地裏|ろじうら}にある{古|ふる}びたカフェには、いつも{穏|おだ}やかなジャズが{流|なが}れている。",
                en: "Gentle jazz is always playing in the weathered little café tucked in the back alley.",
                literal: "In the antique-looking café in the back alley, calm jazz always flows.",
              },
              {
                jp: "三月に入り、風もずいぶん春めいてきた。",
                markup: "{三月|さんがつ}に{入|はい}り、{風|かぜ}もずいぶん{春|はる}めいてきた。",
                en: "Now that we're in March, the breeze has really started to feel like spring.",
                literal: "Entering March, the wind too has considerably become spring-like.",
              },
              {
                jp: "そんな子どもじみた言い訳は、社会人として通用しないよ。",
                markup:
                  "そんな{子|こ}どもじみた{言|い}い{訳|わけ}は、{社会人|しゃかいじん}として{通用|つうよう}しないよ。",
                en: "A childish excuse like that won't fly as a working adult.",
                literal: "Such a child-tainted excuse does not pass as a member of society.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-198-buru",
        heading: "2. 〜ぶる — Putting On Airs & Pretending to Be an Expert",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone **deliberately acts superior, pretends to know more than they do, or puts on airs**, Japanese skewers them cleanly with **`Noun / Adj stem + ぶる`** (`ぶる`). Notice that `ぶる` is **always intentional and slightly ridiculous**—the person is *trying* to look impressive, and everyone else can see right through it!",
              "You will see three superstar collocations everywhere on the JLPT N1 and in real Japanese conversation: **`知ったかぶる`** ('to act like a know-it-all / pretend to know'), **`大人ぶる`** ('to act all grown-up'), **`通ぶる`** ('to act like a connoisseur'), and **`上品ぶる`** ('to put on posh airs'). Compare `大人びた` (genuinely mature-looking—a compliment!) with `大人ぶる` (trying too hard to act grown-up—teasing or critical!).",
            ],
          },
          {
            type: "examples",
            title: "Putting on airs: 〜ぶる",
            items: [
              {
                jp: "知らないことを知ったかぶるより、素直に聞いたほうがずっと信頼される。",
                markup:
                  "{知|し}らないことを{知|し}ったかぶるより、{素直|すなお}に{聞|き}いたほうがずっと{信頼|しんらい}される。",
                en: "Rather than acting like a know-it-all about things you don't know, asking honestly earns far more trust.",
                literal: "More than pretending-to-know unknown things, asking honestly is trusted much more.",
              },
              {
                jp: "彼はワインの本を一冊読んだだけで、すっかり通ぶって語り始めた。",
                markup:
                  "{彼|かれ}はワインの{本|ほん}を{一冊|いっさつ}{読|よ}んだだけで、すっかり{通|つう}ぶって{語|かた}り{始|はじ}めた。",
                en: "After reading just one book on wine, he started lecturing completely like a self-proclaimed connoisseur.",
                literal: "Just by reading one wine book, he began talking completely putting on connoisseur airs.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Self-Proclaimed Coffee Connoisseur",
            location: "An antique neighborhood café, Sunday 11:00 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、この古びた木のカウンター、すごく落ち着くね。外もすっかり春めいてきたし！",
                markup:
                  "わあ、この{古|ふる}びた{木|き}のカウンター、すごく{落|お}ち{着|つ}くね。{外|そと}もすっかり{春|はる}めいてきたし！",
                en: "Whoa, this weathered wooden counter is so cozy. And it's really starting to feel like spring outside too!",
              },
              {
                speaker: "Daiki",
                jp: "ふふ、この豆は標高千八百メートルの農園産だね。酸味の奥にほのかな果実味を感じるよ。",
                markup:
                  "ふふ、この{豆|まめ}は{標高千八百|ひょうこうせんはっぴゃく}メートルの{農園産|のうえんさん}だね。{酸味|さんみ}の{奥|おく}にほのかな{果実味|かじつみ}を{感|かん}じるよ。",
                en: "Heh, these beans are from an 1,800-meter elevation farm. I detect a subtle fruity note behind the acidity.",
              },
              {
                speaker: "Leo",
                jp: "ダイキさん、さっきメニューの裏をこっそり読んでたのに、すっかり通ぶってますね……",
                markup:
                  "ダイキさん、さっきメニューの{裏|うら}をこっそり{読|よ}んでたのに、すっかり{通|つう}ぶってますね……",
                en: "Daiki-san, you were secretly reading the back of the menu two minutes ago, and now you're acting like a total connoisseur...",
              },
              {
                speaker: "Mika",
                jp: "あはは、ダイキさんってたまに知ったかぶる嫌いがあるよね！",
                markup: "あはは、ダイキさんってたまに{知|し}ったかぶる{嫌|きら}いがあるよね！",
                en: "Haha, Daiki-san does have a bit of a tendency to act like a know-it-all sometimes!",
              },
            ],
            punchline: "Daiki's 1,800-meter tasting note came directly from page 2 of the menu.",
          },
        ],
      },
      {
        id: "n1-198-gamashii-kiraigaaru",
        heading: "3. 〜がましい & 〜嫌いがある — Presumptuousness & Unfavorable Tendencies",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out this subtle personality toolkit with two diplomatic, ultra-N1 expressions:",
              "**`Noun / Verb ます-stem + がましい`** (`がましい`) is an い-adjective suffix meaning **'somewhat like X in an annoying, presumptuous, or overly forward way'**. Its top N1 collocations are **`押し付けがましい`** ('pushy / imposing one's kindness or opinions'), **`言い訳がましい`** ('sounding like an excuse'), **`恩着せがましい`** ('making someone feel indebted for a favor'), and **`差し出がましい`** ('presumptuous / speaking out of turn'—often used humbly: `差し出がましいようですが`, 'I hope I'm not overstepping, but...').",
              "**`Verb dict / Noun の + 嫌いがある`** (`きらいがある`) does *not* mean 'hate'! It is a formal, diplomatic way to point out an **unfavorable tendency or slight flaw**: **'has a tendency to / is prone to (something regrettable)'**. For example: `彼は少し早とちりする嫌いがある` ('He has a slight tendency to jump to conclusions') or `最近の議論は感情に流される嫌いがある` ('Recent debates tend to get swept away by emotion').",
            ],
          },
          {
            type: "examples",
            title: "Diplomatic critique: 〜がましい & 〜嫌いがある",
            items: [
              {
                jp: "親切のつもりでも、あまり押し付けがましいと相手は負担に感じてしまう。",
                markup:
                  "{親切|しんせつ}のつもりでも、あまり{押|お}し{付|つ}けがましいと{相手|あいて}は{負担|ふたん}に{感|かん}じてしまう。",
                en: "Even if you mean it kindly, if you're too pushy, the other person will feel burdened.",
                literal: "Even intending kindness, if too imposing-ish, the other person feels it as a burden.",
              },
              {
                jp: "彼は優秀だが、細かい確認を省く嫌いがあるのが玉に瑕だ。",
                markup:
                  "{彼|かれ}は{優秀|ゆうしゅう}だが、{細|こま}かい{確認|かくにん}を{省|はぶ}く{嫌|きら}いがあるのが{玉|たま}に{瑕|きず}だ。",
                en: "He is talented, though his one flaw is a tendency to skip detailed checks.",
                literal: "He is excellent, but having the tendency of omitting fine checks is a flaw in the gem.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 大人びた and 大人ぶる!",
            wrong: {
              jp: "あの子はまだ小学生なのに、とても大人ぶった落ち着いた話し方をするね。",
              markup:
                "あの{子|こ}はまだ{小学生|しょうがくせい}なのに、とても{大人|おとな}ぶった{落|お}ち{着|つ}いた{話|はな}し{方|かた}をするね。",
              literal:
                "Even though that kid is in elementary school, they speak in a pretentious, calm way (contradiction!).",
            },
            right: {
              jp: "あの子はまだ小学生なのに、とても大人びた落ち着いた話し方をするね。",
              markup:
                "あの{子|こ}はまだ{小学生|しょうがくせい}なのに、とても{大人|おとな}びた{落|お}ち{着|つ}いた{話|はな}し{方|かた}をするね。",
              en: "Even though that kid is still in elementary school, they speak in such a remarkably mature, calm way!",
            },
            explanation:
              "**`大人びた`** (`〜びる`) praises someone as **genuinely mature-looking**, while **`大人ぶる`** (`〜ぶる`) teases someone for **pretending / trying too hard to act grown-up**!",
          },
          {
            type: "scene",
            title: "Polite Feedback at the Office",
            location: "Office desk, Monday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "佐藤さん、差し出がましいようですが、このグラフの単位が一つずれている気がします。",
                markup:
                  "{佐藤|さとう}さん、{差|さ}し{出|で}がましいようですが、このグラフの{単位|たんい}が{一|ひと}つずれている{気|き}がします。",
                en: "Sato-san, I hope I'm not overstepping, but I think the unit on this graph is off by one.",
              },
              {
                speaker: "Sato-san",
                jp: "あっ、本当だ！ありがとうレオ君！私、急ぐと確認を飛ばす嫌いがあるんだよね……",
                markup:
                  "あっ、{本当|ほんとう}だ！ありがとうレオ{君|くん}！{私|わたし}、{急|いそ}ぐと{確認|かくにん}を{飛|と}ばす{嫌|きら}いがあるんだよね……",
                en: "Oh, you're right! Thank you, Leo! I really do have a tendency to skip double-checking when I'm in a rush...",
              },
              {
                speaker: "Leo",
                jp: "いえいえ！押し付けがましくなかったなら良かったです。",
                markup: "いえいえ！{押|お}し{付|つ}けがましくなかったなら{良|よ}かったです。",
                en: "Not at all! I'm just glad I didn't come across as pushy.",
              },
            ],
            punchline:
              "Opening with 差し出がましいようですが turns any awkward correction into pure workplace diplomacy.",
          },
        ],
      },
      {
        id: "n1-198-comparison",
        heading: "4. Six Nuanced N1 Suffixes at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how each of these six suffixes carries its own **built-in emotional lens**. **`〜びる`** (`古びた`, `大人びた`) sees natural charm or maturity. **`〜めく`** (`春めく`, `謎めいた`) senses a seasonal or atmospheric shift. **`〜じみた`** (`子どもじみた`, `説教じみた`) feels an uneasy or childish taint.",
              "**`〜ぶる`** (`知ったかぶる`, `通ぶる`) catches someone intentionally putting on airs. **`〜がましい`** (`押し付けがましい`, `差し出がましい`) flags presumptuousness—or politely cushions your own advice. And **`〜嫌いがある`** diplomatically names an unfavorable tendency without sounding harsh. Lock in these six lenses, and you will read subtle Japanese character descriptions like a native novelist. A great real-world habit is to notice how Japanese speakers soften criticism without ever raising their voice: instead of calling someone pushy or arrogant directly, they say `少し押し付けがましい` or `早とちりする嫌いがある`. Likewise, knowing the razor-sharp contrast between `大人びた` (admiring natural maturity) and `大人ぶる` (teasing someone for putting on grown-up airs) protects you from accidental social blunders while unlocking the exact emotional subtext that JLPT N1 reading comprehension questions love to test. Even in everyday conversations with friends or coworkers, recognizing `春めく`, `古びた`, and `差し出がましいようですが` lets you appreciate the warmth, seasonal sensitivity, and quiet courtesy woven into natural Japanese. Notice also how `じみた` and `がましい` are especially useful in reading comprehension when a narrator quietly disapproves of a character's tone—calling an argument `説教じみた` ('preachy') or a favor `恩着せがましい` ('making someone feel indebted') conveys volumes of social nuance in a single word. Pair that with `嫌いがある` for diplomatic workplace feedback, and you will be able to read between the lines of Japanese novels, essays, and office conversations with genuine N1 sensitivity and confidence. Remembering which suffixes praise natural charm (`びる`, `めく`) and which ones flag awkward airs or habits (`ぶる`, `じみた`, `がましい`, `嫌いがある`) makes every single item in this group crystal clear in both reading and listening sections of the JLPT N1 exam.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Emotional Lens Cheat Sheet",
            body: "• **Charmingly aged / mature** → `〜びる` (`古びた・大人びた`)\n• **Feeling like (season/mood)** → `〜めく` (`春めく・謎めいた`)\n• **Oddly / unpleasantly like** → `〜じみた` (`子どもじみた・説教じみた`)\n• **Putting on airs / pretending** → `〜ぶる` (`知ったかぶる・通ぶる`)\n• **Pushy / presumptuous** → `〜がましい` (`押し付けがましい・差し出がましい`)\n• **Unfavorable tendency** → `〜嫌いがある`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "古びた",
        reading: "ふるびた",
        meaning: "weathered / antique-looking / old-fashioned",
        note: "From 古びる; warm, nostalgic nuance.",
      },
      {
        word: "春めく",
        reading: "はるめく",
        meaning: "to begin to feel like spring",
        note: "〜めく marks seasonal or atmospheric shifts (秋めく, 謎めいた).",
      },
      {
        word: "子どもじみた",
        reading: "こどもじみた",
        meaning: "childish / immature (critical)",
        note: "〜じみた carries a negative or uneasy nuance.",
      },
      {
        word: "知ったかぶる",
        reading: "しったかぶる",
        meaning: "to act like a know-it-all / pretend to know",
        note: "Classic 〜ぶる verb; also 通ぶる, 大人ぶる.",
      },
      {
        word: "押し付けがましい",
        reading: "おしつけがましい",
        meaning: "pushy / imposing / overbearing",
        note: "Classic 〜がましい adjective.",
      },
      {
        word: "差し出がましい",
        reading: "さしでがましい",
        meaning: "presumptuous / speaking out of turn",
        note: "Humble opener: 差し出がましいようですが ('If I may...').",
      },
      {
        word: "嫌いがある",
        reading: "きらいがある",
        meaning: "to have an (unfavorable) tendency to",
        note: "Diplomatic N1 critique; does NOT mean 'to hate'.",
      },
      {
        word: "玉に瑕",
        reading: "たまにきず",
        meaning: "a single flaw in an otherwise great gem",
        note: "Classic idiom often paired with 〜嫌いがある.",
      },
    ],
    miniChecks: [
      {
        id: "n1-198-check-1",
        prompt: "Fill in the blank: 暖かくなって、すっかり（　）きたね。",
        choices: ["春ぶって", "春めいて", "春じみて", "春がましく"],
        answerIndex: 1,
        explanation:
          "**`春めいてきた`** (`〜めく`) expresses a **seasonal shift** ('it's really started to feel like spring').",
      },
      {
        id: "n1-198-check-2",
        prompt: "Which phrase means 'acting like a connoisseur / putting on expert airs'?",
        choices: ["通びる", "通ぶる", "通めく", "通がましい"],
        answerIndex: 1,
        explanation: "**`通ぶる`** (`〜ぶる`) means **deliberately putting on airs as an expert or connoisseur**.",
      },
      {
        id: "n1-198-check-3",
        prompt: "What does 「彼は少し楽観的すぎる嫌いがある」 mean?",
        choices: [
          "He hates being optimistic.",
          "He has a slight tendency to be a bit too optimistic.",
          "Everyone dislikes his optimism.",
          "He pretends to be optimistic.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜嫌いがある`** is a diplomatic way to point out an **unfavorable tendency** ('is a bit prone to being overly optimistic').",
      },
      {
        id: "n1-198-check-4",
        prompt: "Fill in the blank: （　）ようですが、一言アドバイスをしてもよろしいでしょうか。",
        choices: ["差し出がましい", "古びた", "子どもじみた", "春めいた"],
        answerIndex: 0,
        explanation:
          "**`差し出がましいようですが`** is the polite, humble opener meaning **'I hope I'm not overstepping, but...'**.",
      },
    ],
    takeaway:
      "Capture subtle character and mood at N1 level: **`〜びる`** (aged/mature charm), **`〜めく`** (seasonal/atmospheric shift), **`〜じみた`** (odd/unpleasant taint), **`〜ぶる`** (putting on airs), **`〜がましい`** (presumptuous/pushy), and **`〜嫌いがある`** (unfavorable tendency).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast びる, ぶる, じみた, and めく in novels",
        reason: "See how two-syllable suffixes carry entire character judgments in Japanese.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill N1 personality adjectives (押し付けがましい・差し出がましい)",
        reason: "Master polite diplomacy and nuanced workplace vocabulary.",
      },
    ],
  },

  "action-suffixes-makuru-sokonau": {
    slug: "action-suffixes-makuru-sokonau",
    hook: {
      setting: "A lively all-you-can-eat gyoza restaurant in Shinjuku; cameras are flashing and plates are stacking up",
      text: "Some Japanese verb suffixes are pure kinetic energy! At an all-you-can-eat dumpling spot (`食べ放題`), Leo snaps photos **nonstop** (`撮りまくる`), exhausts every single topic with Mika (`語り尽くす`), and then—oops—**misses his chance** to ask for a receipt (`言いそびれる`) and nearly **botches** the last train (`乗り損なう`). Add **`に〜を重ねて`** for hard-won success through repeated effort, and you have N1's most dynamic action suffixes.",
    },
    sections: [
      {
        id: "n1-199-makuru-tsukusu-houdai",
        heading: "1. 〜まくる・〜尽くす・〜放題 — Nonstop Energy, Total Exhaustion & Free Rein",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "All three of these dynamic suffixes attach directly to a **Verb ます-stem**, yet each unleashes a different kind of maximum intensity:",
              "**`Verb ます-stem + まくる`** (`まくる`) means **'to do X relentlessly / nonstop / like crazy'**. It is energetic, vivid, and slightly wild: `写真を撮りまくる` ('snap photos nonstop'), `休日にゲームをやりまくる` ('play video games nonstop on a day off'), `メモを書きまくる` ('scribble notes furiously').",
              "**`Verb ます-stem + 尽くす`** (`つくす`) means **'to do X completely to the very end / exhaust every last drop of X'**: `一晩中語り尽くす` ('talk through every single topic all night long'), `全力を出し尽くす` ('give every last ounce of one's strength'), `食べ尽くす` ('eat every last bit').",
              "**`Verb ます-stem + 放題`** (`ほうだい`) means **'all-you-can-X / unlimited X / doing X to one's heart's content'**. You already love it on restaurant signs (**`食べ放題`**, **`飲み放題`**), and at N1 you will also meet its critical side: `言いたい放題言う` ('say whatever one pleases without restraint') and `やりたい放題` ('running wild / doing whatever one wants').",
            ],
          },
          {
            type: "examples",
            title: "Maximum-intensity verb suffixes",
            items: [
              {
                jp: "旅行先で景色が綺麗すぎて、一日に三百枚も写真を撮りまくった。",
                markup:
                  "{旅行先|りょこうさき}で{景色|けしき}が{綺麗|きれい}すぎて、{一日|いちにち}に{三百枚|さんびゃくまい}も{写真|しゃしん}を{撮|と}りまくった。",
                en: "The scenery on the trip was so gorgeous that I snapped three hundred photos nonstop in a single day.",
                literal: "Scenery being too pretty on the trip, I took-nonstop 300 photos in one day.",
              },
              {
                jp: "久しぶりに再会した親友と、朝まで思い出を語り尽くした。",
                markup:
                  "{久|ひさ}しぶりに{再会|さいかい}した{親友|しんゆう}と、{朝|あさ}まで{思|おも}い{出|で}を{語|かた}り{尽|つ}くした。",
                en: "With my best friend whom I reunited with after ages, we talked through every single memory until morning.",
                literal: "With my reunited best friend, I talked-exhausted memories until morning.",
              },
              {
                jp: "この店は二千円でおいしい餃子が食べ放題だから、学生に大人気だ。",
                markup:
                  "この{店|みせ}は{二千円|にせんえん}でおいしい{餃子|ぎょうざ}が{食|た}べ{放題|ほうだい}だから、{学生|がくせい}に{大人気|だいにんき}だ。",
                en: "Because this shop offers all-you-can-eat delicious gyoza for 2,000 yen, it's a huge hit with students.",
                literal:
                  "Because delicious gyoza is eat-unlimited for 2,000 yen, this shop is hugely popular with students.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-199-sobireru-sokonau",
        heading: "2. 〜そびれる & 〜損なう / 損ねる — Missing the Moment vs. Failing / Botching",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip from maximum energy to **slipping up or missing the chance**. Both attach to a **Verb ます-stem**, and JLPT N1 loves contrasting them:",
              "**`Verb ます-stem + そびれる`** (`そびれる`) means **'to miss the right timing/opportunity to do X (because you hesitated or got interrupted)'**. Picture wanting to say 'thank you' or ask a question, waiting for a pause in the conversation, and suddenly the moment is gone: **`言いそびれる`** ('miss the chance to say'), **`聞きそびれる`** ('miss the chance to ask'), **`寝そびれる`** ('miss the window to fall asleep').",
              "**`Verb ます-stem + 損なう`** (`そこなう`, also **`損ねる`** / **`損じる`**) means **'to fail to do X / botch X / narrowly miss doing X'**. It covers both **physical misses** (`電車に乗り損なう`, 'miss the train'; `名作を見損なう`, 'miss seeing a masterpiece') and **nearly suffering harm** (`危うく命を落とし損ねた`, 'nearly lost one's life'). Notice the difference: `言いそびれる` = missed the right *timing* to speak; `言い損なう` = *misspoke* or failed to say it properly!",
            ],
          },
          {
            type: "examples",
            title: "Missed timing (そびれる) vs. botched attempt (損なう)",
            items: [
              {
                jp: "みんなが楽しそうに話していたので、帰るタイミングを言いそびれてしまった。",
                markup:
                  "みんなが{楽|たの}しそうに{話|はな}していたので、{帰|かえ}るタイミングを{言|い}いそびれてしまった。",
                en: "Everyone was chatting so happily that I missed the right moment to say I had to leave.",
                literal: "Because everyone was talking happily, I missed-the-chance to say my leaving timing.",
              },
              {
                jp: "お会計に手間取って、危うく最終電車に乗り損なうところだった。",
                markup:
                  "お{会計|かいけい}に{手間取|てまど}って、{危|あや}うく{最終電車|さいしゅうでんしゃ}に{乗|の}り{損|そこ}なうところだった。",
                en: "We got held up paying the bill and nearly missed the last train.",
                literal: "Taking time at checkout, we were on the point of failing-to-board the last train.",
              },
            ],
          },
          {
            type: "scene",
            title: "The All-You-Can-Eat Gyoza Feast",
            location: "Shinjuku gyoza restaurant, Friday 9:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、この焼き餃子、パリパリで最高！食べ放題だからって、もう四皿目だよ！",
                markup:
                  "うわあ、この{焼|や}き{餃子|ぎょうざ}、パリパリで{最高|さいこう}！{食|た}べ{放題|ほうだい}だからって、もう{四皿目|よんさらめ}だよ！",
                en: "Whoa, these pan-fried gyoza are crispy and incredible! Just because it's all-you-can-eat, I'm already on plate four!",
              },
              {
                speaker: "Mika",
                jp: "しかもレオ、さっきからスマホで写真撮りまくってるよね。食べきれるの？",
                markup: "しかもレオ、さっきからスマホで{写真|しゃしん}{撮|と}りまくってるよね。{食|た}べきれるの？",
                en: "Plus Leo, you've been snapping photos nonstop on your phone. Can you actually finish all that?",
              },
              {
                speaker: "Leo",
                jp: "もちろん！……あ、やばい、会計のときに領収書をお願いするのを言いそびれた！",
                markup:
                  "もちろん！……あ、やばい、{会計|かいけい}のときに{領収書|りょうしゅうしょ}をお{願|ねが}いするのを{言|い}いそびれた！",
                en: "Of course! ...Oh shoot, I missed my chance to ask for a receipt at the register!",
              },
              {
                speaker: "Mika",
                jp: "今すぐ戻ってもらってきなよ！急がないと終電に乗り損なうよ！",
                markup:
                  "{今|いま}すぐ{戻|もど}ってもらってきなよ！{急|いそ}がないと{終電|しゅうでん}に{乗|の}り{損|そこ}なうよ！",
                en: "Go right back and get it! If you don't hurry, we'll miss the last train!",
              },
            ],
            punchline: "Four plates of gyoza, forty photos, and one sprint to the platform.",
          },
        ],
      },
      {
        id: "n1-199-nikasanete",
        heading: "3. 〜に〜を重ねて — Hard-Won Triumph Through Repeated Effort",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet a noble, rhythmic N1 pattern that celebrates **perseverance and layered effort**: **`Noun A + に + Noun A + を重ねて`** (`に〜をかさねて`, literally 'piling A upon A'). You will see it in sports stories, scientific breakthroughs, and heartfelt speeches: **`努力に努力を重ねて`** ('piling effort upon effort'), **`研究に研究を重ねて`** ('after layer upon layer of research'), **`話し合いに話し合いを重ねて`** ('after repeated rounds of discussion'), and **`失敗に失敗を重ねて`** ('after failure upon failure').",
              "Repeating the exact same noun around `に...を重ねて` creates an unmistakable crescendo—it tells the reader that the final achievement wasn't luck; it was built brick by brick through sheer persistence.",
            ],
          },
          {
            type: "examples",
            title: "Building brick by brick: 〜に〜を重ねて",
            items: [
              {
                jp: "開発チームは試作に試作を重ねて、ついに理想のコーヒーメーカーを完成させた。",
                markup:
                  "{開発|かいはつ}チームは{試作|しさく}に{試作|しさく}を{重|かさ}ねて、ついに{理想|りそう}のコーヒーメーカーを{完成|かんせい}させた。",
                en: "Piling prototype upon prototype, the development team finally completed their ideal coffee maker.",
                literal: "The dev team, piling prototype upon prototype, finally completed the ideal coffee maker.",
              },
              {
                jp: "練習に練習を重ねた結果、彼女は全国大会で優勝を果たした。",
                markup:
                  "{練習|れんしゅう}に{練習|れんしゅう}を{重|かさ}ねた{結果|けっか}、{彼女|かのじょ}は{全国大会|ぜんこくたいかい}で{優勝|ゆうしょう}を{果|は}たした。",
                en: "As a result of piling practice upon practice, she won the national championship.",
                literal: "As a result of having piled practice on practice, she achieved victory at nationals.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜まくる in Formal Ceremonial Writing!",
            wrong: {
              jp: "本日の式典では、来賓の皆様が祝辞を述べまくりました。",
              markup:
                "{本日|ほんじつ}の{式典|しきてん}では、{来賓|らいひん}の{皆様|みなさま}が{祝辞|しゅくじ}を{述|の}べまくりました。",
              literal: "At today's ceremony, the honored guests delivered speeches like crazy!",
            },
            right: {
              jp: "本日の式典では、来賓の皆様から心のこもった祝辞をいただきました。",
              markup:
                "{本日|ほんじつ}の{式典|しきてん}では、{来賓|らいひん}の{皆様|みなさま}から{心|こころ}のこもった{祝辞|しゅくじ}をいただきました。",
              en: "At today's ceremony, we received heartfelt congratulatory speeches from our honored guests.",
            },
            explanation:
              "**`〜まくる`** is energetic and **colloquial/casual**—perfect for chatting about snapping photos or playing games, but hilarious and out of place in formal ceremonies!",
          },
          {
            type: "scene",
            title: "Kenji-san's Secret Blend",
            location: "Kenji-san's café, Saturday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、この新作ブレンド、香ばしくて甘みもあって絶品ですね！",
                markup:
                  "{健司|けんじ}さん、この{新作|しんさく}ブレンド、{香|こう}ばしくて{甘|あま}みもあって{絶品|ぜっぴん}ですね！",
                en: "Kenji-san, this new blend is aromatic, sweet, and absolutely exquisite!",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう。実は半年間、試作に試作を重ねてようやく納得いく味になったんだよ。",
                markup:
                  "ありがとう。{実|じつ}は{半年間|はんとしかん}、{試作|しさく}に{試作|しさく}を{重|かさ}ねてようやく{納得|なっとく}いく{味|あじ}になったんだよ。",
                en: "Thanks. Actually, after piling prototype upon prototype for six months, I finally reached a flavor I'm proud of.",
              },
              {
                speaker: "Mika",
                jp: "健司さんの情熱、語り尽くせないくらいすごいね！",
                markup: "{健司|けんじ}さんの{情熱|じょうねつ}、{語|かた}り{尽|つ}くせないくらいすごいね！",
                en: "Kenji-san's passion is so huge we could never finish talking about it!",
              },
            ],
            punchline: "Six months of 試作に試作を重ねて, enjoyed in five blissful minutes.",
          },
        ],
      },
      {
        id: "n1-199-comparison",
        heading: "4. Six Dynamic Action Patterns at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "All five verb suffixes in this lesson attach cleanly to a **Verb ます-stem**, giving you instant expressive range. Use **`〜まくる`** for wild nonstop energy, **`〜尽くす`** for exhausting something completely to the last drop, and **`〜放題`** for unlimited free rein (both delicious buffets and unruly behavior).",
              "Use **`〜そびれる`** when you miss the *right moment* to act, and **`〜損なう / 損ねる`** when you *fail or botch* the action itself. Finally, repeat a noun with **`A に A を重ねて`** whenever you want to honor hard-won triumph through relentless persistence. Together, these six patterns bring kinetic life to both spoken stories and formal N1 prose. On the JLPT N1 grammar section, pay special attention to the register and nuance split: `まくる` belongs to energetic, casual speech (`撮りまくる`, `食べまくる`), `尽くす` and `A に A を重ねて` shine in formal speeches and uplifting narratives (`全力を出し尽くす`, `努力に努力を重ねて`), `放題` swings effortlessly between cheerful restaurant buffets (`食べ放題`) and critical remarks about unrestrained behavior (`言いたい放題`), and `そびれる` versus `損なう` tests whether you can tell missed timing apart from a botched attempt. Keep those subtle boundaries sharp, and you will handle both high-energy casual dialogue and formal narrative prose with complete confidence. Next time you read a Japanese sports article or product development story, watch how `試作に試作を重ねて` and `全力を出し尽くす` build emotional momentum, while everyday conversations and comedy scenes come alive with `撮りまくる`, `食べ放題`, and `言いそびれる`—six versatile action patterns that cover every gear of Japanese expression. Notice too how `Verb ます-stem + 尽くす` can combine with negative potential (`語り尽くせない`, 'cannot finish telling—too much to tell!'), which is a beloved N1 phrase for expressing deep gratitude, beauty, or passion that overflows words. Mastering these dynamic verb suffixes turns flat sentences into vivid, energetic Japanese across every spoken and written situation you will encounter on the JLPT N1.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: Dynamic N1 Action Suffixes",
            body: "• **Nonstop / like crazy (casual)** → `Verb ます-stem + まくる`\n• **Exhaust completely to the end** → `Verb ます-stem + 尽くす`\n• **All-you-can-X / free rein** → `Verb ます-stem + 放題`\n• **Miss the right timing to X** → `Verb ます-stem + そびれる`\n• **Fail / botch / narrowly miss X** → `Verb ます-stem + 損なう / 損ねる`\n• **Through repeated effort** → `Noun A + に + Noun A + を重ねて`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "まくる",
        reading: "まくる",
        meaning: "to do nonstop / relentlessly / like crazy",
        note: "Verb ます-stem + まくる (撮りまくる, 食べまくる); colloquial.",
      },
      {
        word: "尽くす",
        reading: "つくす",
        meaning: "to exhaust completely / do to the very end",
        note: "Verb ます-stem + 尽くす (語り尽くす, 出し尽くす).",
      },
      {
        word: "放題",
        reading: "ほうだい",
        meaning: "all-you-can-X / unlimited / unrestrained",
        note: "食べ放題, 飲み放題, 言いたい放題.",
      },
      {
        word: "そびれる",
        reading: "そびれる",
        meaning: "to miss the right moment/chance to do X",
        note: "言いそびれる, 聞きそびれる, 寝そびれる.",
      },
      {
        word: "損なう",
        reading: "そこなう",
        meaning: "to fail to / botch / miss (also 損ねる)",
        note: "乗り損なう, 見損なう, 言い損なう.",
      },
      {
        word: "に〜を重ねて",
        reading: "に〜をかさねて",
        meaning: "piling X upon X / through repeated X",
        note: "努力に努力を重ねて, 試作に試作を重ねて.",
      },
      {
        word: "試作",
        reading: "しさく",
        meaning: "prototype / trial production",
        note: "Great N1 noun for craft and engineering stories.",
      },
      {
        word: "領収書",
        reading: "りょうしゅうしょ",
        meaning: "official receipt (for expense reimbursement)",
        note: "Essential everyday Japanese workplace vocabulary.",
      },
    ],
    miniChecks: [
      {
        id: "n1-199-check-1",
        prompt: "Fill in the blank: せっかくの機会だったのに、恥ずかしくてお礼を（　）しまった。",
        choices: ["言いまくって", "言い尽くして", "言いそびれて", "言い放題して"],
        answerIndex: 2,
        explanation:
          "**`言いそびれる`** means **'to miss the right moment to say something'** due to hesitation or timing.",
      },
      {
        id: "n1-199-check-2",
        prompt: "Fill in the blank: 彼は試合で自分の力を（　）、悔いはないと笑顔で語った。",
        choices: ["出し尽くし", "出しそびれ", "出し損ない", "出し放題"],
        answerIndex: 0,
        explanation: "**`力を出し尽くす`** means **'to give every last ounce of one's strength'**.",
      },
      {
        id: "n1-199-check-3",
        prompt: "What is the difference between 言いそびれる and 言い損なう?",
        choices: [
          "They are completely identical in every context.",
          "言いそびれる means missing the right timing to speak; 言い損なう means misspeaking or failing to say it properly.",
          "言いそびれる is only for formal ceremonies.",
          "言い損なう means talking nonstop.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜そびれる`** focuses on **missed timing/opportunity**, while **`〜損なう`** focuses on **failing or botching the action**.",
      },
      {
        id: "n1-199-check-4",
        prompt: "Fill in the blank: 研究（　）重ねた末、画期的な新素材が誕生した。",
        choices: ["に研究を", "と研究を", "で研究に", "が研究を"],
        answerIndex: 0,
        explanation: "**`研究に研究を重ねる`** (`Noun A に Noun A を重ねる`) expresses **relentless, layered effort**.",
      },
    ],
    takeaway:
      "Power up your verbs with N1 energy: **`〜まくる`** (nonstop), **`〜尽くす`** (to the very last drop), **`〜放題`** (unlimited), **`〜そびれる`** (missed timing), **`〜損なう`** (failed/botched), and **`A に A を重ねて`** (triumph through repeated effort).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare そびれる and 損なう in real Japanese sentences",
        reason: "Lock in the difference between missing a moment and botching an attempt.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review dynamic compound verbs (撮りまくる・語り尽くす)",
        reason: "Build natural fluency with high-energy Japanese verb stems.",
      },
    ],
  },

  "paired-patterns-toii-tsutsu": {
    slug: "paired-patterns-toii-tsutsu",
    hook: {
      setting: "A quiet evening at Kissaten Kohaku; warm jazz fills the room as Leo celebrates reaching Lesson 200",
      text: "Congratulations on reaching **Lesson 200**! To celebrate, let's master the rhythmic, symmetrical side of JLPT N1: praising a café from two angles (**`香りといい音楽といい`**, 'both the aroma and the music!'), sweeping across every place or time (**`昼といわず夜といわず`**, 'day and night alike'), offering flexible options (**`電話なりメールなり`**), narrating a neck-and-neck race (**`抜きつ抜かれつ`**), and acknowledging what happens **sooner or later** (**`遅かれ早かれ`**).",
    },
    sections: [
      {
        id: "n1-200-toii-toiwazu",
        heading: "1. 〜といい〜といい & 〜といわず〜といわず — Praising Two Angles & Sweeping Everywhere",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to evaluate something by spotlighting **two representative qualities that prove your point**, N1 uses **`Noun A + といい + Noun B + といい`**: **'both A and B (everything about it is...)'**. For example: `このカフェは香りといい音楽といい、本当に居心地がいい` ('Both the aroma and the music at this café—everything about it is so cozy!'). It works for both glowing praise and sharp criticism (`態度といい言葉遣いといい、失礼すぎる`, 'both his attitude and his wording are way too rude!'), always concluding with an overall judgment.",
              "Right beside it sits **`Noun A + といわず + Noun B + といわず`**: **'not just A or B—everywhere / all the time without exception!'**. Pair two contrasting nouns—like `昼といわず夜といわず` ('day and night alike'), `顔といわず手といわず` ('face, hands, everywhere!'), or `平日といわず休日といわず` ('weekdays and holidays alike')—to paint a vivid image of **total, nonstop coverage**.",
            ],
          },
          {
            type: "examples",
            title: "Balanced evaluation & sweeping coverage",
            items: [
              {
                jp: "喫茶コハクは、コーヒーの香りといい店の雰囲気といい、何度来ても最高だ。",
                markup:
                  "{喫茶|きっさ}コハクは、コーヒーの{香|かお}りといい{店|みせ}の{雰囲気|ふんいき}といい、{何度|なんど}{来|き}ても{最高|さいこう}だ。",
                en: "At Kissaten Kohaku, both the aroma of the coffee and the atmosphere of the shop are amazing no matter how many times I visit.",
                literal:
                  "Kissaten Kohaku, saying coffee aroma and saying shop atmosphere, is the best however many times I come.",
              },
              {
                jp: "試験前の彼女は、昼といわず夜といわず図書館で勉強していた。",
                markup:
                  "{試験前|しけんまえ}の{彼女|かのじょ}は、{昼|ひる}といわず{夜|よる}といわず{図書館|としょかん}で{勉強|べんきょう}していた。",
                en: "Before the exam, she was studying at the library day and night alike.",
                literal: "She before the exam, not saying day not saying night, was studying at the library.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-200-narinari-ni",
        heading: "2. 〜なり〜なり & Formal Additive に — Flexible Options & Poetic 'And'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to offer **a couple of easygoing, representative options** ('do A or B, whatever works for you'), N1 gives you **`A なり B なり`** (attaching to **Nouns** or **Verb dictionary form**): `電話なりメールなり、都合のいい方法で連絡してください` ('Contact me by phone or email—whichever is convenient') or `休むなり散歩するなり、好きに過ごしていいよ` ('Rest or take a walk—spend the time however you like'). Compared to `〜たり〜たり`, **`〜なり〜なり`** specifically means **pick one of these examples** rather than doing both!",
              "And in formal prose or menus, notice the sleek **additive `に`** (`A に B`, meaning 'A plus B / A and also B'): `白いご飯に味噌汁` ('white rice with miso soup'), `雨に風まで強くなってきた` ('on top of the rain, even the wind has picked up'). It is compact, rhythmic, and quintessentially Japanese.",
            ],
          },
          {
            type: "examples",
            title: "Flexible options (なり〜なり) & sleek additive に",
            items: [
              {
                jp: "困ったことがあったら、私なり部長なり、遠慮なく相談してください。",
                markup:
                  "{困|こま}ったことがあったら、{私|わたし}なり{部長|ぶちょう}なり、{遠慮|えんりょ}なく{相談|そうだん}してください。",
                en: "If anything troubles you, please don't hesitate to consult me or Buchō.",
                literal: "If there is a troubling thing, me or Buchō, please consult without hesitation.",
              },
              {
                jp: "疲れているなら、少し仮眠をとるなりコーヒーを飲むなりしたらどう？",
                markup: "{疲|つか}れているなら、{少|すこ}し{仮眠|かみん}をとるなりコーヒーを{飲|の}むなりしたらどう？",
                en: "If you're tired, how about taking a short nap or having a coffee?",
                literal: "If tired, how about doing taking a nap or drinking coffee?",
              },
            ],
          },
          {
            type: "scene",
            title: "Celebrating Lesson 200 at Kissaten Kohaku",
            location: "Kissaten Kohaku, Friday evening",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、二百回目のレッスン到達おめでとう！ここは香りといい音楽といい、お祝いにぴったりだね。",
                markup:
                  "レオ、{二百回目|にひゃっかいめ}のレッスン{到達|とうたつ}おめでとう！ここは{香|かお}りといい{音楽|おんがく}といい、お{祝|いわ}いにぴったりだね。",
                en: "Leo, congrats on reaching Lesson 200! Both the aroma and the music here are perfect for celebrating.",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！思えば昼といわず夜といわず、よくここまで続けてきたなあ。",
                markup:
                  "ありがとう！{思|おも}えば{昼|ひる}といわず{夜|よる}といわず、よくここまで{続|つづ}けてきたなあ。",
                en: "Thanks! Come to think of it, day and night alike, I really stuck with it all the way here.",
              },
              {
                speaker: "Kenji-san",
                jp: "継続は力なり、だね。今日はケーキなりプリンなり、好きなものを一つおごるよ！",
                markup:
                  "{継続|けいぞく}は{力|ちから}なり、だね。{今日|きょう}はケーキなりプリンなり、{好|す}きなものを{一|ひと}つおごるよ！",
                en: "Persistence is power, indeed. Today, cake or pudding—pick whichever one you like, it's on me!",
              },
              {
                speaker: "Leo",
                jp: "やったー！じゃあ遅かれ早かれ全部制覇するつもりなので、今日はプリンにします！",
                markup:
                  "やったー！じゃあ{遅|おそ}かれ{早|はや}かれ{全部制覇|ぜんぶせいは}するつもりなので、{今日|きょう}はプリンにします！",
                en: "Woohoo! Well, sooner or later I plan to conquer the whole menu anyway, so I'll go with pudding today!",
              },
            ],
            punchline: "200 lessons in, and Kenji-san's pudding is still the ultimate JLPT reward.",
          },
        ],
      },
      {
        id: "n1-200-tsutsu-karekare",
        heading: "3. 〜つ〜つ & 〜かれ〜かれ — Push-and-Pull Rhythm & Paired Extremes",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To finish Lesson 200 with pure classical rhythm, meet two beloved paired idioms that every native speaker uses effortlessly:",
              "**`Verb A ます-stem + つ + Verb B ます-stem + つ`** (`〜つ〜つ`) pairs two **opposing actions alternating back and forth**: **`抜きつ抜かれつ`** (`ぬきつぬかれつ`, 'passing and being passed—a neck-and-neck race!'), **`持ちつ持たれつ`** (`もちつもたれつ`, 'give-and-take / helping each other out'), and **`押しつ押されつ`** ('pushing and shoving in a crowd').",
              "**`Adj A stem + かれ + Adj B stem + かれ`** (`〜かれ〜かれ`) pairs two **opposite extremes** to mean 'whether A or B / to some degree or other'. The two immortal N1 champions are **`遅かれ早かれ`** (`おそかれはやかれ`, 'sooner or later') and **`多かれ少なかれ`** (`おおかれすくなかれ`, 'more or less / to some extent').",
            ],
          },
          {
            type: "examples",
            title: "Classical rhythm in modern Japanese",
            items: [
              {
                jp: "二人のランナーは最後まで抜きつ抜かれつの激しいデッドヒートを繰り広げた。",
                markup:
                  "{二人|ふたり}のランナーは{最後|さいご}まで{抜|ぬ}きつ{抜|ぬ}かれつの{激|はげ}しいデッドヒートを{繰|く}り{広|ひろ}げた。",
                en: "The two runners fought a fierce neck-and-neck race, trading the lead right up to the finish.",
                literal: "The two runners unfolded a fierce dead heat of passing-and-being-passed until the end.",
              },
              {
                jp: "新しい技術には、多かれ少なかれリスクが伴うものだ。",
                markup: "{新|あたら}しい{技術|ぎじゅつ}には、{多|おお}かれ{少|すく}なかれリスクが{伴|ともな}うものだ。",
                en: "New technology more or less always comes with some degree of risk.",
                literal: "With new technology, whether much or little, risk accompanies it.",
              },
              {
                jp: "人間関係は持ちつ持たれつだから、困ったときはお互い様だよ。",
                markup:
                  "{人間関係|にんげんかんけい}は{持|も}ちつ{持|も}たれつだから、{困|こま}ったときはお{互|たが}い{様|さま}だよ。",
                en: "Human relationships are all about give-and-take, so we help each other out when times are tough.",
                literal: "Human relations are holding-and-being-held, so when troubled it's mutual.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜といい〜といい with Contradictory Evaluations!",
            wrong: {
              jp: "この店は料理の味といい、店員の態度の悪さといい、とても美味しい。",
              markup:
                "この{店|みせ}は{料理|りょうり}の{味|あじ}といい、{店員|てんいん}の{態度|たいど}の{悪|わる}さといい、とても{美味|おい}しい。",
              literal: "Both the good taste and the bad service are very delicious (mismatched polarity!).",
            },
            right: {
              jp: "この店は料理の味といい、店員の丁寧な接客といい、本当に素晴らしい。",
              markup:
                "この{店|みせ}は{料理|りょうり}の{味|あじ}といい、{店員|てんいん}の{丁寧|ていねい}な{接客|せっきゃく}といい、{本当|ほんとう}に{素晴|すば}らしい。",
              en: "At this restaurant, both the taste of the food and the staff's polite service are truly wonderful.",
            },
            explanation:
              "**`A といい B といい`** requires **A and B to point in the same direction** (both supporting the same positive or negative overall judgment)!",
          },
          {
            type: "scene",
            title: "Neck-and-Neck to N1",
            location: "Walking home from Kissaten Kohaku, Friday night",
            lines: [
              {
                speaker: "Leo",
                jp: "それにしても、ミカと模試の点数を競い始めてから、毎回抜きつ抜かれつだね。",
                markup:
                  "それにしても、ミカと{模試|もし}の{点数|てんすう}を{競|きそ}い{始|はじ}めてから、{毎回|まいかい}{抜|ぬ}きつ{抜|ぬ}かれつだね。",
                en: "Even so, ever since we started competing on mock test scores, we've been neck-and-neck every single time.",
              },
              {
                speaker: "Mika",
                jp: "ほんと！お互いに苦手なところを教え合って、まさに持ちつ持たれつだよね。",
                markup:
                  "ほんと！お{互|たが}いに{苦手|にがて}なところを{教|おし}え{合|あ}って、まさに{持|も}ちつ{持|も}たれつだよね。",
                en: "Seriously! Teaching each other our weak spots—it's truly give-and-take.",
              },
              {
                speaker: "Leo",
                jp: "本番まであと十レッスン分だ。多かれ少なかれ緊張はあるけど、最後まで駆け抜けよう！",
                markup:
                  "{本番|ほんばん}まであと{十|じゅう}レッスン{分|ぶん}だ。{多|おお}かれ{少|すく}なかれ{緊張|きんちょう}はあるけど、{最後|さいご}まで{駆|か}け{抜|ぬ}けよう！",
                en: "Just ten more lessons to the finish line. I'm more or less nervous, of course, but let's sprint all the way to the end!",
              },
            ],
            punchline: "200 lessons down, 10 to go—遅かれ早かれ, JLPT N1 mastery is yours!",
          },
        ],
      },
      {
        id: "n1-200-comparison",
        heading: "4. Five Symmetrical N1 Patterns at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Symmetry makes Japanese prose sing. Use **`A といい B といい`** to praise (or critique) two angles that support one overall verdict. Use **`A といわず B といわず`** to sweep across opposite places or times without exception. Use **`A なり B なり`** to offer flexible example options ('pick A or B').",
              "And keep the classical paired idioms **`〜つ〜つ`** (`抜きつ抜かれつ`, `持ちつ持たれつ`) and **`〜かれ〜かれ`** (`遅かれ早かれ`, `多かれ少なかれ`) ready at your fingertips—they add instant native rhythm to conversations, speeches, and JLPT N1 essays alike. Notice how each paired structure carries its own built-in logic: `といい〜といい` aligns two matching qualities toward one verdict, `といわず〜といわず` erases boundaries to emphasize total coverage, `なり〜なり` hands the listener flexible choices, `〜つ〜つ` captures dynamic back-and-forth motion, and `〜かれ〜かれ` embraces both ends of a spectrum. Reaching Lesson 200 with these symmetrical patterns in your toolkit means you can now read and craft Japanese prose with genuine literary balance and effortless rhetorical poise. Only ten lessons remain in the entire Kōza curriculum—keep that momentum rolling straight through the finish line! As you review these five symmetrical patterns, try building one sentence of your own for each: praise a favorite neighborhood spot with `といい〜といい`, describe a busy season with `といわず〜といわず`, offer a friend two weekend plans with `なり〜なり`, and weave `持ちつ持たれつ` and `遅かれ早かれ` into your natural Japanese. Mastering these balanced, symmetrical structures is one of the surest signs that your Japanese has crossed from textbook fluency into genuine, expressive N1 artistry—congratulations again on reaching the 200-lesson milestone! Remember too that `といい〜といい` and `といわず〜といわず` differ in one crisp way on the JLPT N1: `といい〜といい` always leads into an **evaluation** (praising or critiquing two qualities), whereas `といわず〜といわず` always leads into an **action or state happening everywhere without exception** (`昼といわず夜といわず働く`). Keep that clean distinction in mind, and paired patterns will feel effortless—whether you are praising a cozy neighborhood café, narrating a thrilling neck-and-neck finish, or reading dense, rhythmic JLPT N1 essays from start to finish.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Symmetry Cheat Sheet (Lesson 200 Milestone!)",
            body: "• **Both A and B (same verdict)** → `A といい B といい`\n• **Everywhere / all the time** → `A といわず B といわず`\n• **Pick option A or B** → `A なり B なり`\n• **Alternating back-and-forth** → `〜つ〜つ` (`抜きつ抜かれつ・持ちつ持たれつ`)\n• **Paired extremes** → `〜かれ〜かれ` (`遅かれ早かれ・多かれ少なかれ`)",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "といい〜といい",
        reading: "といい〜といい",
        meaning: "both A and B (supporting one overall judgment)",
        note: "A and B must share the same positive or negative polarity.",
      },
      {
        word: "といわず〜といわず",
        reading: "といわず〜といわず",
        meaning: "not just A or B / everywhere / all the time",
        note: "昼といわず夜といわず ('day and night alike').",
      },
      {
        word: "なり〜なり",
        reading: "なり〜なり",
        meaning: "A or B (giving flexible example options)",
        note: "電話なりメールなり ('by phone or email').",
      },
      {
        word: "抜きつ抜かれつ",
        reading: "ぬきつぬかれつ",
        meaning: "neck-and-neck / trading the lead back and forth",
        note: "Classic 〜つ〜つ idiom.",
      },
      {
        word: "持ちつ持たれつ",
        reading: "もちつもたれつ",
        meaning: "give-and-take / mutual support",
        note: "Beloved everyday 〜つ〜つ idiom.",
      },
      {
        word: "遅かれ早かれ",
        reading: "おそかれはやかれ",
        meaning: "sooner or later",
        note: "Classic 〜かれ〜かれ paired extreme.",
      },
      {
        word: "多かれ少なかれ",
        reading: "おおかれすくなかれ",
        meaning: "more or less / to some degree",
        note: "High-frequency N1 essay adverbial.",
      },
      {
        word: "継続は力なり",
        reading: "けいぞくはちからなり",
        meaning: "persistence is power / continuity is strength",
        note: "Classic Japanese proverb celebrating steady progress.",
      },
    ],
    miniChecks: [
      {
        id: "n1-200-check-1",
        prompt: "Fill in the blank: この公園は春の桜（　）秋の紅葉（　）、一年中美しい。",
        choices: ["といい / といい", "といわず / といわず", "なり / なり", "つ / つ"],
        answerIndex: 0,
        explanation:
          "**`A といい B といい`** praises **two representative qualities** supporting one overall judgment (`一年中美しい`).",
      },
      {
        id: "n1-200-check-2",
        prompt: "Fill in the blank: 連絡が遅れるときは、電話（　）メッセージ（　）で一報ください。",
        choices: ["といい / といい", "なり / なり", "といわず / といわず", "かれ / かれ"],
        answerIndex: 1,
        explanation: "**`A なり B なり`** offers **flexible example options** ('by phone or message—whichever works').",
      },
      {
        id: "n1-200-check-3",
        prompt: "What does 「持ちつ持たれつ」 mean?",
        choices: [
          "Carrying heavy luggage alone",
          "Mutual support / give-and-take in relationships",
          "Sooner or later",
          "Day and night alike",
        ],
        answerIndex: 1,
        explanation:
          "**`持ちつ持たれつ`** is the classic `〜つ〜つ` idiom meaning **'give-and-take / helping each other out'**.",
      },
      {
        id: "n1-200-check-4",
        prompt: "Fill in the blank: どんな秘密も、（　）いつかは明らかになるものだ。",
        choices: ["多かれ少なかれ", "遅かれ早かれ", "抜きつ抜かれつ", "昼といわず夜といわず"],
        answerIndex: 1,
        explanation: "**`遅かれ早かれ`** means **'sooner or later'**.",
      },
    ],
    takeaway:
      "Celebrate Lesson 200 with N1's sharpest symmetrical rhetoric: **`といい〜といい`** (both A and B), **`といわず〜といわず`** (everywhere/always), **`なり〜なり`** (flexible options), **`〜つ〜つ`** (alternating rhythm), and **`〜かれ〜かれ`** (sooner or later / more or less).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare といい〜といい, といわず〜といわず, and なり〜なり",
        reason: "Spot how paired structures create balance and emphasis in N1 reading.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice classic paired idioms (持ちつ持たれつ・遅かれ早かれ)",
        reason: "Add effortless native rhythm to both spoken and written Japanese.",
      },
    ],
  },
};
