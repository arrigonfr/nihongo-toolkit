// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "asking-favors-te-hoshii": {
    slug: "asking-favors-te-hoshii",
    hook: {
      setting:
        "9:30 a.m. · Leo's tiny Kichijōji apartment, surrounded by seventeen taped cardboard boxes and one suspiciously heavy bookshelf",
      text: "Leo is moving three blocks closer to Inokashira Park, and moving day is the ultimate crash course in Japanese politeness and emotion. Asking Mika to hold the elevator door (`ちょっと押さえてくれる？`) sounds completely different from asking the building manager to unlock the service entrance (`開けていただけませんか`). Telling a friend 'I want *you* to carry the light box' cannot use `たい`—it needs **`〜てほしい`**! And apologizing for making everyone carry books up three flights (`遅れてすみません`) before collapsing with relief (`手伝ってもらってよかった！`) unlocks **emotional `て`-clauses**. Let's pack all three into your N4 toolkit today.",
    },
    sections: [
      {
        id: "polite-favor-requests",
        heading: "Asking Favors Along the Politeness Ladder: てくれる？ → ていただけませんか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 27, you mastered **`〜てください`** ('Please do ~'). It's polite and super clear—yet in real Japanese, `〜てください` is actually an *instruction* ('Please write your name here', 'Please wait'). When you are genuinely **asking someone for a personal favor**, turning Lesson 48's **`てくれる` / `てもらう`** into a gentle negative question sounds ten times warmer and more respectful!",
              "Climb the four-step Japanese favor ladder from cozy friend to VIP boss:\n1. **Close friends / family**: **`Vて + くれる？`** (or **`Vて + くれない？`** — 'Will you ~ for me? / Won't you ~ for me?') → `ちょっとこれ持ってくれる？` ('Can you hold this for a sec?')\n2. **Polite peers / coworkers**: **`Vて + くれませんか`** or **`Vて + もらえませんか`** ('Could you ~ for me?') → `この資料を見てもらえませんか` ('Could you take a look at this handout for me?')\n3. **Bosses, strangers, staff, elders (THE gold standard!)**: **`Vて + いただけませんか`** (humble potential of `もらう` — literally 'Couldn't I humbly receive the favor of you doing V?') → **`すみません、写真を撮っていただけませんか`** ('Excuse me, could you possibly take a photo for us?'), **`もう少しゆっくり話していただけませんか`** ('Could you please speak a little more slowly?').",
              "Notice why **`〜ていただけませんか`** works miracles everywhere in Japan! Because it frames the favor as a question ('Couldn't I receive...?') rather than an order, it gives the listener graceful room to say yes—and immediately marks you as a thoughtful, polite speaker!",
            ],
          },
          {
            type: "examples",
            title: "Climbing the Favor Request Ladder",
            items: [
              {
                jp: "ねえ、そこのテープを取ってくれる？",
                markup: "ねえ、そこのテープを{取|と}ってくれる？",
                en: "Hey, can you pass me that tape over there?",
                literal: "Hey, there's tape pass-for-me?",
                note: "Warm casual favor between close friends.",
              },
              {
                jp: "すみません、この箱を一緒に運んでもらえませんか。",
                markup: "すみません、この{箱|はこ}を{一緒|いっしょ}に{運|はこ}んでもらえませんか。",
                en: "Excuse me, could you help me carry this box together?",
                literal: "Excuse-me, this box together carry-could-I-receive?",
                note: "Polite everyday request with coworkers or acquaintances.",
              },
              {
                jp: "恐れ入りますが、エレベーターのドアを開けていただけませんか。",
                markup: "{恐|おそ}れ{入|い}りますが、エレベーターのドアを{開|あ}けていただけませんか。",
                en: "Pardon me, could you possibly hold the elevator door open?",
                literal: "Pardon-me-but, elevator's door open-could-I-humbly-receive?",
                note: "Top-tier polite request for strangers, managers, and staff!",
              },
              {
                jp: "明日までにメールを送っていただけませんか。",
                markup: "{明日|あした}までにメールを{送|おく}っていただけませんか。",
                en: "Could you please send the email by tomorrow?",
                literal: "Tomorrow-by email send-could-I-humbly-receive?",
              },
            ],
          },
        ],
      },
      {
        id: "wanting-others-te-hoshii",
        heading: "Wanting Someone Else to Act: 〜てほしい & 〜ないでほしい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember Lesson 31? When YOU want to do something, you use **`〜たい`** (`早く帰りたい`). When YOU want an object, you use **`がほしい`** (`新しい机がほしい`). Now what if **you want SOMEONE ELSE to do (or NOT do) something**—'I want Mika to come,' 'I want you to be careful,' 'I don't want it to rain tomorrow'?",
              "Snap **`ほしい`** directly onto the **`て`-form** (for positive) or **`ない`-form + `で`** (for negative), and mark the person you want to act with **`に`**:\n• **Want someone to DO X**: **`[Person] に [Vて] + ほしい`** → `ミカさんに手伝ってほしいです` ('I want Mika to help me'), `もっと早く来てほしかったのに` ('I wanted you to come earlier!').\n• **Want someone NOT to do X**: **`[Person] に [Vないで] + ほしい`** → `無理をしないでほしいです` ('I want you not to overdo it'), `他の人には言わないでほしいんだ` ('I'd like you not to tell anyone else').\n• **Events / weather (with `が`)**: `明日は晴れてほしいなあ` ('Man, I hope it clears up tomorrow!').",
              "Just like bare `ほしい`, **`〜てほしい`** conjugates as a regular い-adjective (`てほしかった`, `てほしくない`). And one crucial politeness note: **`〜てほしい`** is direct and personal—great with close friends, family, or expressing wishes to yourself (`晴れてほしい`). Never tell your boss `部長にチェックしてほしいです`! With superiors, always use the polite question **`チェックしていただけませんか`** instead!",
            ],
          },
          {
            type: "pitfall",
            title: "Never Use 〜たい When You Want SOMEONE ELSE to Do Something!",
            wrong: {
              jp: "友達に早く来たいです。",
              markup: "{友達|ともだち}に{早|はや}く{来|き}たいです。",
              literal: "Using たい (speaker's own desire to act) for another person's action.",
            },
            right: {
              jp: "友達に早く来てほしいです。",
              markup: "{友達|ともだち}に{早|はや}く{来|き}てほしいです。",
              en: "I want my friend to come early.",
            },
            explanation:
              "〜たい is ONLY for actions YOU want to do yourself. Whenever you want another person (or the weather!) to do something, use [Person] に + Vて + ほしい.",
          },
        ],
      },
      {
        id: "emotional-te-clauses",
        heading: "Emotional Cause Clauses: 〜てすみません & 〜てよかった",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is one of the warmest, most human patterns in all of N4: using the **`て`-form** to state the **exact reason behind an apology, relief, joy, or surprise**!",
              "1. **Apologizing specifically (`Vて + すみません / ごめんなさい`)**:\n   • `遅れてすみません！` ('I'm sorry for being late!')\n   • `お待たせしてすみません` ('Sorry for keeping you waiting!')\n   • `連絡が遅くなってすみませんでした` ('I'm sorry for getting back to you late!')\n2. **Expressing heartfelt relief (`Vて + よかったです`)**:\n   • `手伝ってもらって本当によかったです！` ('I'm so glad I had you help me!')\n   • `傘を持ってきてよかった！` ('Thank goodness I brought an umbrella!')\n   • `日本へ来てよかったです` ('I'm so glad I came to Japan!')\n3. **Other feelings (`うれしい`, `安心する`, `びっくりする`)**:\n   • `みんなに会えてうれしいです！` ('I'm so happy to be able to see everyone!')\n   • `無事で聞いて安心しました` ('I was relieved to hear you were safe!')",
              "Notice that **negative emotions/apologies** use **`〜なくて`** (from `ない` → `なくて`): `約束を守れなくてごめんね` ('Sorry for not being able to keep my promise'), `雨が降らなくてよかった！` ('Thank goodness it didn't rain!'). Once you start pairing `て / なくて` with `すみません`, `よかった`, and `うれしい`, your emotional Japanese instantly sounds warm, specific, and heartfelt.",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt Apologies, Relief & Joy With Emotional て-Clauses",
            items: [
              {
                jp: "今日は雨が降らなくて本当によかったです。",
                markup: "{今日|きょう}は{雨|あめ}が{降|ふ}らなくて{本当|ほんとう}によかったです。",
                en: "I'm truly glad it didn't rain today!",
                literal: "Today rain not-falling, truly was-good.",
                note: "Negative て-form for cause is 〜なくて (降らない → 降らなくて).",
              },
              {
                jp: "急に連絡してすみませんでした。",
                markup: "{急|きゅう}に{連絡|れんらく}してすみませんでした。",
                en: "I'm sorry for contacting you out of the blue.",
                literal: "Suddenly contacting, sorry-was.",
              },
              {
                jp: "無事に引っ越しが終わって安心しました。",
                markup: "{無事|ぶじ}に{引|ひ}っ{越|こ}しが{終|お}わって{安心|あんしん}しました。",
                en: "I'm relieved that the move finished safely.",
                literal: "Safely move finishing, felt-relieved.",
              },
              {
                jp: "新しい部屋が明るくて、ここに決めてよかったです！",
                markup: "{新|あたら}しい{部屋|へや}が{明|あか}るくて、ここに{決|き}めてよかったです！",
                en: "My new room is bright—I'm so glad I decided on this place!",
                literal: "New room bright-and, here deciding was-good!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Moving-Day Cheat Sheet",
            body: "• **Polite favor**: `〜ていただけませんか` (VIP/strangers) / `〜てもらえませんか` (coworkers) / `〜てくれる？` (friends)\n• **Want someone to act**: `[Person] に 〜てほしい` / `〜ないでほしい`\n• **Apology & relief**: `〜てすみません` / `〜てよかった` / negative `〜なくてよかった`",
          },
        ],
      },
      {
        id: "apartment-moving-day",
        heading: "Operation: Moving Leo Three Blocks Closer to the Park",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Lift a cardboard box (with your knees!) alongside Leo, Mika, and Sato-san as they haul Leo's books, coffee gear, and one stubborn bookshelf into his brand-new Kichijōji apartment—using `ていただけませんか`, `てほしい`, `てすみません`, and `てよかった` in full stride.",
              "Notice one subtle, super-kind detail when Leo apologizes to his helpers: **`休みの日に手伝ってもらって本当にすみません！`** ('I'm so sorry for having you help me on your day off!'). In Japanese culture, pairing a light apology (`すみません`) with warm gratitude (`てくれてありがとう` / `手伝ってもらってよかった`) acknowledges the trouble your friends took—which is why `すみません` and `ありがとう` sit side by side on every moving day in Tokyo!",
            ],
          },
          {
            type: "scene",
            title: "The Great Bookshelf Expedition",
            location: "Leo's New Apartment Building · 1st Floor Entrance",
            lines: [
              {
                speaker: "Leo",
                jp: "管理人さん、すみません！荷物を運びたいんですが、こちらの入り口を開けていただけませんか。",
                markup:
                  "{管理人|かんりにん}さん、すみません！{荷物|にもつ}を{運|はこ}びたいんですが、こちらの{入|い}り{口|ぐち}を{開|あ}けていただけませんか。",
                en: "Excuse me, building manager! We'd like to carry in some boxes—could you possibly unlock this entrance for us?",
              },
              {
                speaker: "Manager",
                jp: "はい、もちろんですよ！今すぐ開けますね。",
                markup: "はい、もちろんですよ！{今|いま}すぐ{開|あ}けますね。",
                en: "Yes, of course! I'll open it right away.",
              },
              {
                speaker: "Leo",
                jp: "ミカ、佐藤さん、休みの日に手伝ってもらって本当にすみません！あ、この段ボールは割れ物だから、気をつけて運んでほしいんだ。",
                markup:
                  "ミカ、{佐藤|さとう}さん、{休|やす}みの{日|ひ}に{手伝|てつだ}ってもらって{本当|ほんとう}にすみません！あ、この{段|だん}ボールは{割|わ}れ{物|もの}だから、{気|き}をつけて{運|はこ}んでほしいんだ。",
                en: "Mika, Sato-san, I'm so sorry for making you help on your day off! Oh, this cardboard box has fragile items, so I want you to carry it carefully.",
              },
              {
                speaker: "Sato-san",
                jp: "任せてください！それに、今日は雨が降らなくて本当によかったですね。",
                markup:
                  "{任|まか}せてください！それに、{今日|きょう}は{雨|あめ}が{降|ふ}らなくて{本当|ほんとう}によかったですね。",
                en: "Leave it to me! Plus, thank goodness it didn't rain today!",
              },
            ],
            punchline:
              "Zero mugs cracked, the bookshelf cleared the stairwell with two millimeters to spare, and Leo immediately ordered pizza for his moving crew.",
          },
          {
            type: "scene",
            title: "Pizza on Cardboard Boxes",
            location: "Leo's New Apartment · Sunlit Tatami Corner",
            lines: [
              {
                speaker: "Mika",
                jp: "ふぅ、全部運び終わってよかった！窓から公園の木が見えるなんて最高だね。",
                markup:
                  "ふぅ、{全部|ぜんぶ}{運|はこ}び{終|お}わってよかった！{窓|まど}から{公園|こうえん}の{木|き}が{見|み}えるなんて{最高|さいこう}だね。",
                en: "Phew, I'm so glad we finished carrying everything! Being able to see the park trees from the window is the best.",
              },
              {
                speaker: "Leo",
                jp: "二人が来てくれて本当にうれしかったよ！落ち着いたら、ぜひまた遊びに来てほしいな。",
                markup:
                  "{二人|ふたり}が{来|き}てくれて{本当|ほんとう}にうれしかったよ！{落|お}ち{着|つ}いたら、ぜひまた{遊|あそ}びに{来|き}てほしいな。",
                en: "I was so happy you two came! Once I settle in, I really want you to come hang out again.",
              },
              {
                speaker: "Sato-san",
                jp: "もちろんです！あ、今度引っ越し祝いに何か持ってきますね。遠慮しないでほしいですよ！",
                markup:
                  "もちろんです！あ、{今度|こんど}{引|ひ}っ{越|こ}し{祝|いわ}いに{何|なに}か{持|も}ってきますね。{遠慮|えんりょ}しないでほしいですよ！",
                en: "Of course! Oh, next time I'll bring a housewarming gift. I don't want you to hold back!",
              },
            ],
            punchline:
              "Eating hot pizza off a cardboard box has never tasted better—especially with three brand-new N4 politeness tools in Leo's pocket.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ていただけませんか",
        reading: "〜ていただけませんか",
        meaning: "Could you possibly ~ for me? (very polite)",
        note: "Top-tier polite request for strangers, bosses & staff",
      },
      {
        word: "〜てもらえませんか / てくれませんか",
        reading: "〜てもらえませんか",
        meaning: "Could you ~ for me? (polite)",
        note: "Great for coworkers and polite acquaintances",
      },
      {
        word: "〜てほしい / 〜ないでほしい",
        reading: "〜てほしい / 〜ないでほしい",
        meaning: "want someone to do ~ / not do ~",
        note: "Mark the other person with に; avoid toward bosses",
      },
      {
        word: "〜てすみません",
        reading: "〜てすみません",
        meaning: "I'm sorry for [doing] ~",
        note: "遅れてすみません = Sorry for being late",
      },
      {
        word: "〜てよかった",
        reading: "〜てよかった",
        meaning: "I'm glad that ~ / thank goodness ~",
        note: "Negative: 〜なくてよかった (降らなくてよかった)",
      },
      {
        word: "管理人",
        reading: "かんりにん",
        meaning: "building manager, caretaker",
        note: "Common in Japanese apartment buildings",
      },
      { word: "段ボール", reading: "だんボール", meaning: "cardboard box", note: "Essential moving-day word" },
      {
        word: "割れ物",
        reading: "われもの",
        meaning: "fragile item(s)",
        note: "Seen on shipping stickers: 割れ物注意!",
      },
      {
        word: "任せる",
        reading: "まかせる",
        meaning: "to leave it to someone",
        note: "任せてください！ = Leave it to me!",
      },
      {
        word: "遠慮する",
        reading: "えんりょする",
        meaning: "to hold back, hesitate out of politeness",
        note: "遠慮しないで = Don't hold back!",
      },
    ],
    miniChecks: [
      {
        id: "l49-check-itadakemasenka",
        prompt: "You want to politely ask a stranger at Kyoto Station to take a photo of you and Mika. Which is BEST?",
        choices: [
          "写真を撮ってほしいです。",
          "写真を撮っていただけませんか。",
          "写真を撮ってあげませんか。",
          "写真を撮りたいですか。",
        ],
        answerIndex: 1,
        explanation:
          "〜ていただけませんか is the gold-standard polite favor request for strangers, staff, and superiors.",
      },
      {
        id: "l49-check-tehoshii-neg",
        prompt: "How do you tell a close friend 'I don't want you to forget (忘れる) tomorrow's promise'?",
        choices: [
          "明日の約束を忘れてほしくないで。",
          "明日の約束を忘れないでほしいよ。",
          "明日の約束を忘れたくないほしいよ。",
          "明日の約束を忘れなくほしいよ。",
        ],
        answerIndex: 1,
        explanation: "'Want someone NOT to do X' uses V(ない-form) + でほしい: 忘れないでほしい.",
      },
      {
        id: "l49-check-nakuteyokatta",
        prompt: "How do you say 'Thank goodness I wasn't late (遅れる) for the train'?",
        choices: [
          "電車に遅れてよかったです。",
          "電車に遅れないでよかったです。",
          "電車に遅れなくてよかったです。",
          "電車に遅れませんでしたよかったです。",
        ],
        answerIndex: 2,
        explanation:
          "Emotional relief for something NOT happening uses 〜なくてよかった (遅れない → 遅れなくてよかった).",
      },
      {
        id: "l49-check-apology",
        prompt: "You arrive five minutes late to meet a coworker. Which apology is most natural?",
        choices: [
          "遅れてすみませんでした！",
          "遅れるすみませんでした！",
          "遅れたすみませんでした！",
          "遅れてほしいすみません！",
        ],
        answerIndex: 0,
        explanation: "Specific apologies use the て-form + すみません / すみませんでした: 遅れてすみませんでした！",
      },
    ],
    takeaway:
      "Ask favors smoothly along the politeness ladder (てくれる？ → てもらえませんか → ていただけませんか), express what you want someone else to do or not do with [Person] に 〜てほしい / 〜ないでほしい, and ground apologies, joy, and relief in real everyday context with 〜てすみません, 〜てよかった, and negative 〜なくてよかった whenever friends, coworkers, or neighbors lend you a hand.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect polite requests & emotional て-clauses",
        reason: "See how ていただけませんか and てよかった connect smoothly in natural Japanese.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill て-form & ない-form speed",
        reason: "Fast stem switching powers てほしい, ないでほしい, and なくてよかった.",
      },
    ],
  },

  "conditionals-to-and-ba": {
    slug: "conditionals-to-and-ba",
    hook: {
      setting:
        "1:10 p.m. · Standing in front of a glowing Kichijōji train-station vending machine and an emergency evacuation map",
      text: "In English, one tiny word—'if'—handles almost everything. Japanese refuses to be vague! Instead, it gives you **four specialized 'if / when' lenses**, and we're going to split them cleanly across two lessons so you never feel crammed. Today in Part 1, Leo presses a glowing button on a hot-corn-soup vending machine and reads a station sign: **`このボタンを押すと、お釣りが出ます`** (automatic consequence **`と`**), **`もっと練習すれば、上手になります`** (general hypothetical **`ば`**), and **`地震が起きた場合は、外へ出てください`** (official 'in the event that' **`場合は`**). Once you see each lens's exact personality, Japanese conditionals become surprisingly intuitive!",
    },
    sections: [
      {
        id: "automatic-to",
        heading: "Lens 1: Automatic Cause & Effect, Nature & Directions — 〜と",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **`[Plain Non-Past] + と`** as a **vending machine or domino chain**: *whenever A happens, B ALWAYS happens automatically!* No human decision, no 'maybe'—just pure cause and effect, machines, seasons, habits, and street directions!",
              "• **Machines & buttons**: `このボタンを押すと、切符が出ます` ('When you press this button, a ticket comes out.')\n• **Nature & laws of physics**: `春になると、桜が咲きます` ('When spring comes, cherry blossoms bloom.'); `水を冷やすと、氷になります` ('When you chill water, it turns into ice.')\n• **Street directions**: `まっすぐ行くと、右に駅があります` ('If you go straight, the station is on your right.')\n• **Surprising past discovery**: `ドアを開けると、もちが座っていた` ('When I opened the door, Mochi was sitting there!')",
              "Catch the **TWO strict guardrails of `と`**:\n1. **Before `と`**: ALWAYS use the **plain non-past form** (`押すと`, `行くと`, `寒いと`, `雨だと` — never `押したと`!).\n2. **After `と`**: **NEVER put a command, request, invitation, or personal willpower (`てください`, `ましょう`, `たい`, `つもり`) after `と`!** Why? Because `と` only describes *automatic* results—a human choosing 'let's go!' or 'please call me!' isn't a law of physics! (For requests and invitations, use `たら` in Lesson 51!)",
            ],
          },
          {
            type: "examples",
            title: "Automatic Results & Directions With 〜と",
            items: [
              {
                jp: "このボタンを押すと、温かいスープが出ます。",
                markup: "このボタンを{押|お}すと、{温|あたた}かいスープが{出|で}ます。",
                en: "When you press this button, hot soup comes out.",
                literal: "This button press-to, warm soup comes-out.",
                note: "Pure machine cause-and-effect → と!",
              },
              {
                jp: "この道をまっすぐ行くと、左に郵便局が見えます。",
                markup: "この{道|みち}をまっすぐ{行|い}くと、{左|ひだり}に{郵便局|ゆうびんきょく}が{見|み}えます。",
                en: "If you go straight down this street, you'll see the post office on the left.",
                literal: "This street straight go-to, left-on post-office is-visible.",
                note: "Giving directions is one of と's #1 daily jobs!",
              },
              {
                jp: "冬になると、日が短くなります。",
                markup: "{冬|ふゆ}になると、{日|ひ}が{短|みじか}くなります。",
                en: "When winter comes, the days get shorter.",
                literal: "Winter becomes-to, days short-become.",
              },
              {
                jp: "夜遅くコーヒーを飲むと、眠れません。",
                markup: "{夜遅|よるおそ}くコーヒーを{飲|の}むと、{眠|ねむ}れません。",
                en: "Whenever I drink coffee late at night, I can't sleep.",
                literal: "Night-late coffee drink-to, cannot-sleep.",
                note: "Predictable personal habits also love と!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Put a Request (〜てください) or Invitation (〜ましょう) After と!",
            wrong: {
              jp: "駅に着くと、電話してください。",
              markup: "{駅|えき}に{着|つ}くと、{電話|でんわ}してください。",
              literal: "Command/request てください cannot follow automatic conditional と.",
            },
            right: {
              jp: "駅に着いたら、電話してください。",
              markup: "{駅|えき}に{着|つ}いたら、{電話|でんわ}してください。",
              en: "When you arrive at the station, please call me.",
            },
            explanation:
              "と is strictly for automatic or natural results. Whenever the second half is a request, command, invitation, or personal intention, switch to 〜たら (Lesson 51) or 〜場合は!",
          },
        ],
      },
      {
        id: "hypothetical-ba",
        heading: "Lens 2: General Hypotheticals & 'If Only' — 〜ば",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`〜ば`**—the crisp, logical **'if [condition] is met, then [result] follows'** lens (`If you practice every day, you'll get good`; `If it's cheap, I'll buy it`; `If we leave now, we'll make it in time`).",
              "Building the **`ば`-form** is remarkably regular across every word type:\n• **Godan verbs**: shift final `-u` to **`-e`** + **`ば`** (exact same `-e` column as potential verbs!) → `行く` → **`行けば`**, `飲む` → **`飲めば`**, `話す` → **`話せば`**, `買う` → **`買えば`**.\n• **Ichidan verbs**: drop `る`, add **`れば`** → `食べる` → **`食べれば`**, `見る` → **`見れば`**.\n• **Irregular verbs**: `する` → **`すれば`**, `来る (くる)` → **`来れば (くれば)`**.\n• **Negative verbs (`〜ない`) & い-adjectives**: drop final `い`, add **`ければ`**! → `行かない` → **`行かなければ`**, `安い` → **`安ければ`**, `寒い` → **`寒ければ`**, irregular `いい` → **`よければ`** ('if you don't mind / if it's good'!).\n• **な-adjectives & Nouns**: add **`なら(ば)`** (`暇なら`, `雨なら` — we'll explore `なら` even deeper in Lesson 51!).",
              "Notice two cool features of **`ば`**: first, it shines in general truths, advice, and proverbs (`練習すれば、きっと上手になります` — 'If you practice, you'll surely get good'; **`安ければ買います`** — 'If it's cheap, I'll buy it'). Second, **`〜ばいいですか`** is an awesome everyday way to ask for instructions (`どうやって行けばいいですか` — 'How should I go?'; `何時に来ればいいですか` — 'What time should I come?'). *(Quick rule: when the first verb is an active action like `行けば` and both halves share the SAME subject, avoid ending with a request/will like `行けば買いたい`—use `たら` instead!)*",
            ],
          },
          {
            type: "examples",
            title: "Crisp Hypothetical Conditions With 〜ば",
            items: [
              {
                jp: "毎日少しずつ練習すれば、日本語が上手になりますよ。",
                markup:
                  "{毎日|まいにち}{少|すこ}しずつ{練習|れんしゅう}すれば、{日本語|にほんご}が{上手|じょうず}になりますよ。",
                en: "If you practice little by little every day, your Japanese will improve!",
                literal: "Every-day little-by-little practice-if, Japanese skillful becomes.",
              },
              {
                jp: "安ければ、そのジャケットを買います。",
                markup: "{安|やす}ければ、そのジャケットを{買|か}います。",
                en: "If it's cheap, I'll buy that jacket.",
                literal: "Cheap-if, that jacket buy.",
                note: "い-adjective 安い → 安ければ.",
              },
              {
                jp: "よければ、一緒にコーヒーを飲みませんか。",
                markup: "よければ、{一緒|いっしょ}にコーヒーを{飲|の}みませんか。",
                en: "If you'd like, won't you grab coffee together?",
                literal: "Good-if, together coffee drink-won't-you?",
                note: "Irregular いい → よければ ('if it's okay with you')—super polite everyday opener!",
              },
              {
                jp: "すみません、どこで乗り換えればいいですか。",
                markup: "すみません、どこで{乗|の}り{換|か}えればいいですか。",
                en: "Excuse me, where should I transfer trains?",
                literal: "Excuse-me, where-at transfer-if good is-?",
                note: "Vば + いいですか = 'What/where/how should I do?'",
              },
            ],
          },
        ],
      },
      {
        id: "formal-baai-wa",
        heading: "Lens 3: Official & Specific Scenarios — 〜場合は ('In the Event That')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, look up at any train-station emergency sign, user manual, or office email in Japan and you will immediately spot **`〜場合は (ばあいは)`**—literally **'in the case / event that ~'**!",
              "Because **`場合 (ばあい)`** is a noun ('case / occasion'), connecting words in front of it uses the **exact same noun-modifier rules** from Lesson 45:\n• **Verb**: plain dictionary, `た`, or `ない` + **`場合は`** (`雨が降った場合は` — in the event that it rains; `わからない場合は` — in case you don't understand)\n• **い-adjective**: keeps `い` (`気分が悪い場合は` — in case you feel unwell)\n• **な-adjective**: takes **`な`** (`必要な場合は` — in case it is necessary)\n• **Noun**: takes **`の`** (`雨の場合は` — in the case of rain; `火事の場合は` — in the event of a fire!).",
              "Unlike `と`, **`〜場合は` happily pairs with polite commands and instructions (`〜てください`)**—which is why manuals, schools, and offices love it (`遅れる場合は、必ず連絡してください` — 'In the event that you'll be late, please be sure to contact us').",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Conditionals Part 1 — Three Clean Lenses",
            body: "• **`〜と`**: Automatic cause & effect, machines, nature, directions (NO requests/will after `と`!)\n• **`〜ば`**: Logical hypotheticals (`安ければ`, `よければ`, `練習すれば`), plus `〜ばいいですか` ('how should I...?')\n• **`〜場合は`**: Formal / official 'in the event that ~' (`雨の場合は`, `遅れる場合は〜てください`)",
          },
        ],
      },
      {
        id: "vending-machine-and-office-manual",
        heading: "Hot Corn Soup & Reading Station Signs Like a Pro",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo from a chilly Kichijōji station platform vending machine to a quick office emergency drill—hearing `と`, `ば`, and `場合は` handle completely different jobs.",
              "Pay special attention to how cleanly **`と`**, **`ば`**, and **`場合は`** stay in their own lanes throughout both scenes: the vending machine button triggers an automatic result (`ボタンを押すとスープが出る`), Leo checks a logical condition (`スイカを使えば買えるかな` — 'If I use Suica, can I buy it?'), Mika offers half her soup with polite **`よければ`**, and the office bulletin board lays down clear safety instructions with **`地震が起きた場合は`** and **`雨の場合は`**. Even better, notice that **`もし`** ('if') can sit at the front of `ば` or `場合は` (`もし雨の場合は`) to signal right away that a hypothetical scenario is coming—and in Lesson 51 we'll complete your four-conditional toolkit with `たら` and `なら`!",
              "Remember too that **`〜と`** even handles vivid past-tense surprises when narrating a story (`ドアを開けると、もちが座っていた` — 'When I opened the door, Mochi was sitting there!'). Keeping `と` for automatic results, `ば` for logical conditions, and `場合は` for official scenarios gives you crystal-clear precision every time.",
            ],
          },
          {
            type: "scene",
            title: "The Mystery of the Corn Soup Vending Machine",
            location: "Kichijōji Station · Platform 3 Vending Machine",
            lines: [
              {
                speaker: "Leo",
                jp: "わあ、寒いね！あ、ここの自販機、赤いボタンを押すと温かいコーンスープが出るんだよ。",
                markup:
                  "わあ、{寒|さむ}いね！あ、ここの{自販機|じはんき}、{赤|あか}いボタンを{押|お}すと{温|あたた}かいコーンスープが{出|で}るんだよ。",
                en: "Whoa, it's cold! Oh, on this vending machine, when you press a red button, hot corn soup comes out.",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！あ、でも小銭が足りないや。スイカを使えば買えるかな？",
                markup: "ほんとだ！あ、でも{小銭|こぜに}が{足|た}りないや。スイカを{使|つか}えば{買|か}えるかな？",
                en: "You're right! Oh, I'm short on coins though. I wonder if I can buy it if I use my Suica card?",
              },
              {
                speaker: "Leo",
                jp: "うん！ここにタッチすればすぐ買えるよ。あ、缶が熱いから気をつけてね。",
                markup: "うん！ここにタッチすればすぐ{買|か}えるよ。あ、{缶|かん}が{熱|あつ}いから{気|き}をつけてね。",
                en: "Yep! If you tap right here you can buy it immediately. Oh, the can is hot so watch out.",
              },
              {
                speaker: "Mika",
                jp: "あつっ！でもおいしい〜！よければ、半分飲む？",
                markup: "あつっ！でもおいしい〜！よければ、{半分|はんぶん}{飲|の}む？",
                en: "Hot! So good though~! If you'd like, want half?",
              },
            ],
            punchline:
              "Nothing warms up a January commute faster than hot vending-machine corn soup and spotless と / ば grammar.",
          },
          {
            type: "scene",
            title: "Reading the Office Emergency Notice",
            location: "Leo's Office · Hallway Bulletin Board",
            lines: [
              {
                speaker: "Sato-san",
                jp: "レオさん、来週の防災訓練の案内、もう読みましたか。",
                markup:
                  "レオさん、{来週|らいしゅう}の{防災訓練|ぼうさいくんれん}の{案内|あんない}、もう{読|よ}みましたか。",
                en: "Leo, have you already read the notice for next week's disaster drill?",
              },
              {
                speaker: "Leo",
                jp: "はい！「地震が起きた場合は、エレベーターを使わず、階段で外へ出てください」と書いてありました。",
                markup:
                  "はい！「{地震|じしん}が{起|お}きた{場合|ばあい}は、エレベーターを{使|つか}わず、{階段|かいだん}で{外|そと}へ{出|で}てください」と{書|か}いてありました。",
                en: "Yes! It said, 'In the event an earthquake occurs, without using the elevator, please exit outside via the stairs.'",
              },
              {
                speaker: "Sato-san",
                jp: "バッチリです！あ、もし雨の場合は、一階のロビーに集まればいいそうですよ。",
                markup:
                  "バッチリです！あ、もし{雨|あめ}の{場合|ばあい}は、{一階|いっかい}のロビーに{集|あつ}まればいいそうですよ。",
                en: "Spot on! Oh, I heard that in the event of rain, we should just gather in the 1st-floor lobby.",
              },
            ],
            punchline:
              "Now every vending machine, direction map, and emergency sign in Tokyo reads like crystal-clear English to Leo.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜と",
        reading: "〜と",
        meaning: "when / whenever / if (automatic result)",
        note: "Plain non-past + と; no commands or requests after と",
      },
      {
        word: "〜ば",
        reading: "〜ば",
        meaning: "if ~ (hypothetical condition)",
        note: "Godan -えば; Ichidan -れば; い-adj -ければ; いい → よければ",
      },
      {
        word: "〜場合は",
        reading: "〜ばあいは",
        meaning: "in the case / event that ~",
        note: "Nの / な-adjな / V-plain + 場合は",
      },
      {
        word: "よければ",
        reading: "よければ",
        meaning: "if you'd like, if it's okay with you",
        note: "Polite ば-form of irregular いい",
      },
      {
        word: "〜ばいいですか",
        reading: "〜ばいいですか",
        meaning: "what/how/where should I ~?",
        note: "どこで降りればいいですか = Where should I get off?",
      },
      {
        word: "自販機",
        reading: "じはんき",
        meaning: "vending machine",
        note: "Short for 自動販売機 (じどうはんばいき)",
      },
      { word: "小銭", reading: "こぜに", meaning: "small change, coins", note: "小銭が足りない = short on coins" },
      {
        word: "乗り換える",
        reading: "のりかえる",
        meaning: "to transfer (trains/buses)",
        note: "Ichidan verb → 乗り換えれば",
      },
      { word: "地震", reading: "じしん", meaning: "earthquake", note: "地震が起きる = an earthquake occurs" },
      {
        word: "防災訓練",
        reading: "ぼうさいくんれん",
        meaning: "disaster-prevention drill",
        note: "Common at Japanese schools and workplaces",
      },
    ],
    miniChecks: [
      {
        id: "l50-check-to-ban",
        prompt: "Which sentence uses the automatic conditional と CORRECTLY?",
        choices: [
          "家に帰ると、すぐ電話してください。",
          "この角を右に曲がると、駅が見えます。",
          "雨が降ると、映画を見ましょう。",
          "安かったと、買いました。",
        ],
        answerIndex: 1,
        explanation:
          "Directions and automatic visibility (駅が見えます) are classic と territory; commands, invitations, and past tense cannot pair with と.",
      },
      {
        id: "l50-check-ba-form",
        prompt: "What is the ば-form of the い-adjective 高い ('expensive') and irregular いい ('good')?",
        choices: ["高えば / いけば", "高ければ / よければ", "高いれば / いいば", "高くれば / よくば"],
        answerIndex: 1,
        explanation: "い-adjectives drop い and add ければ (高ければ); irregular いい uses the よ- stem (よければ).",
      },
      {
        id: "l50-check-baai",
        prompt: "How do you say 'In the event of rain (雨), the match is canceled' using 場合は?",
        choices: [
          "雨だ場合は、試合は中止です。",
          "雨の場合は、試合は中止です。",
          "雨な場合は、試合は中止です。",
          "雨と場合は、試合は中止です。",
        ],
        answerIndex: 1,
        explanation: "場合 is a noun, so another noun connects to it with の: 雨の場合は.",
      },
      {
        id: "l50-check-baiidesuka",
        prompt: "You want to ask a clerk 'What time should I come?' Which phrase uses 〜ばいいですか cleanly?",
        choices: [
          "何時に来ればいいですか。",
          "何時に来るばいいですか。",
          "何時に来てばいいですか。",
          "何時に来ますばいいですか。",
        ],
        answerIndex: 0,
        explanation: "Irregular 来る (くる) becomes 来れば (くれば) in ば-form → 何時に来ればいいですか.",
      },
    ],
    takeaway:
      "Match your Part-1 conditional to the exact job: use 〜と for automatic cause-and-effect, machines, nature, and street directions (never followed by requests, commands, or invitations); use 〜ば for crisp hypothetical conditions (安ければ, 練習すれば, よければ) and asking 'how should I?' (〜ばいいですか); and use 〜場合は for formal 'in the event that' rules, emergency notices, and polite office instructions whenever a specific scenario calls for clear action steps.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill ば-form across verbs & adjectives",
        reason: "Lock in Godan -えば, Ichidan -れば, and い-adjective -ければ.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare と, ば, and 場合は in real text",
        reason: "Inspect how each conditional connects clauses inside instructions and signs.",
      },
    ],
  },

  "conditionals-tara-and-nara": {
    slug: "conditionals-tara-and-nara",
    hook: {
      setting: "6:05 p.m. · Waiting at Kichijōji Station with Mika, deciding dinner and weekend travel plans",
      text: "If Lesson 50's `と` and `ば` are specialized precision wrenches, today's **`〜たら`** is the **all-purpose Swiss Army knife of Japanese conditionals**! Want to say 'If it rains, let's stay home'? `たら`! 'When you get to the station, call me'? `たら`! 'When I opened the fridge, the pudding was gone!'? `たら`! And right beside it sits **`〜なら`**, the slick conversational pivot that reacts directly to what your friend *just* said ('Oh, if you're going to Kyoto, you should visit this café!'). Plus, you'll unlock two instant advice tools: **`〜たらどう`** ('Why don't you...?') and **`〜たらいいですか`** ('What should I do?').",
    },
    sections: [
      {
        id: "all-purpose-tara",
        heading: "The All-Purpose Champion: 〜たら ('If / When / Once')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Building **`〜たら`** takes literally one second—because you ALREADY know the plain past **`た`-form**! Simply tack **`ら`** onto ANY plain past form (verbs, い-adjectives, な-adjectives, AND nouns!):\n• **Verbs**: `行った` → **`行ったら`**, `食べた` → **`食べたら`**, `飲んだ` → **`飲んだら`**, `行かなかった` → **`行かなかったら`**\n• **い-adjectives**: `安かった` → **`安かったら`**, `寒かった` → **`寒かったら`**, `よかった` → **`よかったら`** ('if you'd like!')\n• **な-adjectives & Nouns**: `暇だった` → **`暇だったら`**, `雨だった` → **`雨だったら`**.",
              "Why do learners adore **`〜たら`**? Because **it has ZERO restrictions on what comes in the second half!** Commands (`駅に着いたら電話してください`), invitations (`仕事が終わったら飲みに行きましょう`), wishes (`お金があったら旅行したいです`), and past surprises (`ドアを開けたら雪が降っていた`) ALL work cleanly with `たら`!",
              "Notice that **`〜たら`** covers BOTH **'if'** (uncertain future: `明日雨だったら、家にいます` — 'If it rains tomorrow, I'll stay home') AND **'when / once'** (certain future sequence: `春になったら、京都へ行きたいです` — 'Once spring comes, I want to go to Kyoto'; `家に着いたら連絡してね` — 'Message me once you get home!'). Whenever you are stuck mid-sentence wondering which 'if/when' to grab, **`〜たら`** will almost never steer you wrong!",
            ],
          },
          {
            type: "examples",
            title: "All-Purpose 〜たら in Real Daily Speech",
            items: [
              {
                jp: "仕事が終わったら、一緒に晩ご飯を食べに行きませんか。",
                markup:
                  "{仕事|しごと}が{終|お}わったら、{一緒|いっしょ}に{晩|ばん}ご{飯|はん}を{食|た}べに{行|い}きませんか。",
                en: "Once work finishes, won't you go eat dinner together?",
                literal: "Work finishes-once, together dinner eat-to go-won't-you?",
                note: "Invitations (ませんか / ましょう) pair effortlessly with たら!",
              },
              {
                jp: "もし明日雨だったら、ピクニックは中止にしましょう。",
                markup: "もし{明日|あした}{雨|あめ}だったら、ピクニックは{中止|ちゅうし}にしましょう。",
                en: "If it rains tomorrow, let's cancel the picnic.",
                literal: "If tomorrow rain-is-tara, picnic cancel-let's.",
                note: "Adding もし ('if') at the start spotlights a hypothetical condition.",
              },
              {
                jp: "駅に着いたら、メッセージを送ってくださいね。",
                markup: "{駅|えき}に{着|つ}いたら、メッセージを{送|おく}ってくださいね。",
                en: "Once you arrive at the station, please send me a message.",
                literal: "Station-at arrive-once, message send-please.",
              },
              {
                jp: "よかったら、このお菓子もどうぞ食べてください。",
                markup: "よかったら、このお{菓子|かし}もどうぞ{食|た}べてください。",
                en: "If you'd like, please go ahead and eat these sweets too.",
                literal: "Good-was-if, these sweets-also please eat-please.",
                note: "よかったら (casual twin of よければ) is Japan's friendliest 'if you'd like!'",
              },
            ],
          },
        ],
      },
      {
        id: "contextual-nara",
        heading: "Reacting to Context: 〜なら ('If That's the Case / Speaking of...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`〜なら`**—the ultimate conversational listener's conditional! While `たら` waits for Action A to happen *first* before Action B (`京都に着いたら、お寺を見ます` — 'Once we arrive in Kyoto, we'll see temples'), **`なら`** picks up a topic or plan that **someone just mentioned** and says, *'Oh, if THAT'S true / if you're doing X, then here's my recommendation (even BEFORE you go)!'*",
              "Compare these two sentences—this is the single clearest contrast in all of JLPT N4:\n• **`京都へ行くなら、新幹線が便利ですよ`** (`なら` = 'If you're going to Kyoto [as you just mentioned], the Shinkansen is convenient' — advice BEFORE the trip!).\n• **`京都へ行ったら、清水寺を見てください`** (`たら` = 'Once you get to Kyoto, please visit Kiyomizu-dera' — action AFTER arriving!).\nNotice you would NEVER say `京都へ行ったら、新幹線が便利です`—because once you've already arrived in Kyoto, you don't need a train to get there anymore!",
              "Attaching **`なら`** is super clean: attach straight to **nouns** (`ラーメンなら` — 'If it's ramen...'), **な-adjectives** (`暇なら` — 'If you're free...'), **い-adjectives** (`寒いなら` — 'If it's cold...'), and **plain verbs** (`行くなら` / `行ったなら` — never put `だ` before `なら`!). You'll hear **`[Noun] なら`** constantly for recommendations: **`おいしいコーヒーなら、喫茶店こはくが一番ですよ！`** ('If it's great coffee you're after, Kissaten Kohaku is #1!').",
            ],
          },
          {
            type: "pitfall",
            title: "Use なら (Not たら!) for Advice About Something BEFORE It Happens!",
            wrong: {
              jp: "京都へ行ったら、ホテルを早く予約したほうがいいよ。",
              markup: "{京都|きょうと}へ{行|い}ったら、ホテルを{早|はや}く{予約|よやく}したほうがいいよ。",
              literal: "Once you arrive in Kyoto, you'd better reserve a hotel early (too late!).",
            },
            right: {
              jp: "京都へ行くなら、ホテルを早く予約したほうがいいよ。",
              markup: "{京都|きょうと}へ{行|い}くなら、ホテルを{早|はや}く{予約|よやく}したほうがいいよ。",
              en: "If you're going to Kyoto, you'd better reserve a hotel early!",
            },
            explanation:
              "たら requires the first event to happen BEFORE the second. When giving advice or reacting to a plan BEFORE it happens, always use なら (行くなら).",
          },
        ],
      },
      {
        id: "advice-tara-dou-and-tara-ii",
        heading: "Giving Suggestions (〜たらどう) & Asking Advice (〜たらいいですか)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap two tiny question endings onto **`〜たら`** and you immediately unlock two of Tokyo's most useful everyday phrases:",
              "1. **`〜たらどうですか`** (casual: **`〜たらどう？`** — **'Why don't you ~? / How about trying ~?'**): Literally 'If you did V, how would that be?'—a relaxed, friendly suggestion! `疲れているなら、少し休んだらどうですか` ('If you're tired, why don't you rest a bit?'), `わからないなら、先生に聞いたらどう？` ('If you don't know, why don't you ask the teacher?'). *(Note: save it for friends and peers—like `〜たほうがいい`, avoid giving uninvited suggestions to your boss!)*\n2. **`〜たらいいですか`** (**'What / where / how should I ~?'**): The exact friendly twin of Lesson 50's `〜ばいいですか`! `どの電車に乗ったらいいですか` ('Which train should I take?'), `部長へのお土産、何を買ったらいいですか` ('What should I buy as a souvenir for Buchō?'), `どうしたらいいかわかりません` ('I don't know what I should do!').",
            ],
          },
          {
            type: "examples",
            title: "Everyday Suggestions & Seeking Advice With 〜たら",
            items: [
              {
                jp: "頭が痛いなら、薬を飲んで早く寝たらどう？",
                markup: "{頭|あたま}が{痛|いた}いなら、{薬|くすり}を{飲|の}んで{早|はや}く{寝|ね}たらどう？",
                en: "If your head hurts, why don't you take medicine and go to bed early?",
                literal: "Head hurts-if-so, medicine drinking early sleep-if-how?",
                note: "Notice how なら (reacting to their symptom) pairs naturally with たらどう!",
              },
              {
                jp: "すみません、吉祥寺へ行くには、何番線から乗ったらいいですか。",
                markup:
                  "すみません、{吉祥寺|きちじょうじ}へ{行|い}くには、{何番線|なんばんせん}から{乗|の}ったらいいですか。",
                en: "Excuse me, to go to Kichijōji, which platform should I board from?",
                literal: "Excuse-me, Kichijōji go-for, what-track-from board-if-good-?",
              },
              {
                jp: "おいしいパン屋なら、サンロードの角の店がおすすめですよ。",
                markup: "おいしいパン{屋|や}なら、サンロードの{角|かど}の{店|みせ}がおすすめですよ。",
                en: "If it's a delicious bakery you want, the shop on the Sunroad corner is my recommendation!",
                literal: "Delicious bakery-if-speaking-of, Sunroad corner's shop recommendation is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "All Four Japanese Conditionals — Master Summary",
            body: "• **`〜と`**: Automatic results, nature, machines, directions\n• **`〜ば`**: Logical hypotheticals (`安ければ`, `よければ`)\n• **`〜たら`**: All-purpose 'if / once' (works with requests, invitations, past surprises, `たらどう`, `たらいいですか`)\n• **`〜なら`**: Reacting to context / topic ('If that's the case / If it's X you want...')",
          },
        ],
      },
      {
        id: "weekend-trip-planning-scene",
        heading: "Planning Dinner & a Hakone Day Trip With Mika",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika at Kichijōji Station as they plan both tonight's dinner and a weekend hot-spring escape to Hakone—hearing `たら`, `なら`, `たらどう`, and `たらいいですか` bounce back and forth seamlessly.",
              "Notice one extra everyday gem hiding inside **`〜たら`**: when you combine **`たら`** with a **past-tense surprise**, it narrates a vivid moment of discovery—like **`ドアを開けたら、雪が降っていた！`** ('When I opened the door, it was snowing!') or **`お店に行ったら、もう閉まっていた！`** ('When I got to the shop, it had already closed!'). That works identically to `と` for sudden discoveries, yet `たら` feels even warmer and more conversational in personal stories. Between `と`, `ば`, `場合は`, `たら`, and `なら`, you now own the entire Japanese conditional map—zero guesswork, maximum clarity!",
              "In fact, **`〜たら`** and **`〜なら`** make a dream team inside the exact same conversation: you can react to a friend's topic with **`なら`** ('If you're heading to Hakone, take the Romancecar!') and immediately sequence what happens once they arrive with **`たら`** ('Once you get there, try the black eggs!'). Master that clean before-vs.-after rhythm and every travel, dinner, and daily-advice chat in Japan will flow effortlessly.",
            ],
          },
          {
            type: "scene",
            title: "Choosing Tonight's Dinner & Weekend Trains",
            location: "Kichijōji Station · Ticket Gate",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカ、今度の日曜日、箱根へ日帰り旅行に行きたいんだ。何で行ったらいいかな。",
                markup:
                  "ミカ、{今度|こんど}の{日曜日|にちようび}、{箱根|はこね}へ{日帰|ひがえ}り{旅行|りょこう}に{行|い}きたいんだ。{何|なに}で{行|い}ったらいいかな。",
                en: "Mika, this coming Sunday I want to go on a day trip to Hakone. How should I get there, do you think?",
              },
              {
                speaker: "Mika",
                jp: "箱根へ行くなら、新宿からロマンスカーに乗るのが一番楽だよ！景色もすごくいいし。",
                markup:
                  "{箱根|はこね}へ{行|い}くなら、{新宿|しんじゅく}からロマンスカーに{乗|の}るのが{一番|いちばん}{楽|らく}だよ！{景色|けしき}もすごくいいし。",
                en: "If you're going to Hakone, riding the Romancecar from Shinjuku is the easiest! The scenery is super nice too.",
              },
              {
                speaker: "Leo",
                jp: "なるほど！じゃあ、箱根に着いたら、まずどこへ行ったらいいですか。",
                markup: "なるほど！じゃあ、{箱根|はこね}に{着|つ}いたら、まずどこへ{行|い}ったらいいですか。",
                en: "Got it! Then once I arrive in Hakone, where should I go first?",
              },
              {
                speaker: "Mika",
                jp: "天気がよかったら、ロープウェイに乗って大涌谷へ行ってみたらどう？黒たまごがおいしいよ！",
                markup:
                  "{天気|てんき}がよかったら、ロープウェイに{乗|の}って{大涌谷|おおわくだに}へ{行|い}ってみたらどう？{黒|くろ}たまごがおいしいよ！",
                en: "If the weather is nice, why don't you ride the ropeway and try going to Owakudani? The black eggs are delicious!",
              },
            ],
            punchline:
              "Notice Mika's textbook-perfect split: 箱根へ行くなら (before going!) vs. 箱根に着いたら (after arriving!).",
          },
          {
            type: "scene",
            title: "Quick Dinner Decision",
            location: "Sunroad Entrance · 6:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、そろそろお腹がすいたね。よかったら、これから晩ご飯食べに行かない？",
                markup:
                  "あ、そろそろお{腹|なか}がすいたね。よかったら、これから{晩|ばん}ご{飯|はん}{食|た}べに{行|い}かない？",
                en: "Oh, I'm getting hungry. If you'd like, want to go grab dinner right now?",
              },
              {
                speaker: "Mika",
                jp: "行く行く！温かいものなら、何でもいいよ。",
                markup: "{行|い}く{行|い}く！{温|あたた}かいものなら、{何|なん}でもいいよ。",
                en: "Yes, yes! If it's something warm, anything is fine!",
              },
              {
                speaker: "Leo",
                jp: "じゃあ、こないだ見つけたおでん屋へ行ってみよう！混んでいたら、隣のうどん屋にしようね。",
                markup:
                  "じゃあ、こないだ{見|み}つけたおでん{屋|や}へ{行|い}ってみよう！{混|こ}んでいたら、{隣|となり}のうどん{屋|や}にしようね。",
                en: "Then let's try that oden shop I found the other day! If it's crowded, let's go with the udon shop next door.",
              },
            ],
            punchline:
              "The oden shop had two open counter seats—and all four Japanese conditionals finally felt like old friends.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たら",
        reading: "〜たら",
        meaning: "if ~ / when ~ / once ~",
        note: "Plain past た-form + ら; works with all second-clause types",
      },
      {
        word: "〜なら",
        reading: "〜なら",
        meaning: "if that's the case / speaking of ~",
        note: "Reacts to context; attaches directly to nouns/adjectives/verbs (no だ)",
      },
      {
        word: "〜たらどうですか",
        reading: "〜たらどうですか",
        meaning: "Why don't you ~? / How about ~?",
        note: "Friendly suggestion for peers & friends",
      },
      {
        word: "〜たらいいですか",
        reading: "〜たらいいですか",
        meaning: "What/where/how should I ~?",
        note: "Everyday advice-seeking question",
      },
      {
        word: "よかったら",
        reading: "よかったら",
        meaning: "if you'd like, if it's okay",
        note: "Friendly everyday invitation opener",
      },
      {
        word: "もし",
        reading: "もし",
        meaning: "if (emphasizes hypothetical)",
        note: "Pairs with たら / ば: もし雨だったら",
      },
      {
        word: "日帰り旅行",
        reading: "ひがえりりょこう",
        meaning: "day trip",
        note: "日帰り (return same day) + 旅行 (trip)",
      },
      { word: "景色", reading: "けしき", meaning: "scenery, view", note: "景色がきれい = the scenery is gorgeous" },
      {
        word: "楽 (な)",
        reading: "らく",
        meaning: "easy, comfortable, effortless",
        note: "一番楽だよ = It's the easiest/most comfortable",
      },
      {
        word: "おでん",
        reading: "おでん",
        meaning: "oden (Japanese winter hotpot)",
        note: "Daikon, eggs, and fish cakes simmered in light dashi broth",
      },
    ],
    miniChecks: [
      {
        id: "l51-check-nara-vs-tara",
        prompt:
          "Your friend says 'I'm thinking of going to Hokkaido next month.' You want to recommend booking flights early (BEFORE they go). Which fits?",
        choices: [
          "北海道へ行ったら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くなら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くと、飛行機を早く予約したほうがいいよ。",
          "北海道へ行かなかったら、飛行機を早く予約したほうがいいよ。",
        ],
        answerIndex: 1,
        explanation: "Reacting to someone's plan with advice for BEFORE the trip takes なら (行くなら), never たら.",
      },
      {
        id: "l51-check-tara-sequence",
        prompt: "How do you say 'Once you finish reading this book, please lend it to me' (読み終わる)?",
        choices: [
          "この本を読み終わったら、貸してください。",
          "この本を読み終わるなら、貸してください。",
          "この本を読み終わると、貸してください。",
          "この本を読み終わらたら、貸してください。",
        ],
        answerIndex: 0,
        explanation: "Sequential 'once A happens, please do B' always uses 〜たら: 読み終わったら、貸してください.",
      },
      {
        id: "l51-check-taradou",
        prompt:
          "Your friend says they feel sleepy while studying. How do you casually suggest 'Why don't you drink coffee?'",
        choices: [
          "コーヒーを飲んだらどう？",
          "コーヒーを飲むたらどう？",
          "コーヒーを飲んでらどう？",
          "コーヒーを飲まないたらどう？",
        ],
        answerIndex: 0,
        explanation: "Plain past た-form (飲んだ) + らどう = 飲んだらどう？ ('Why don't you drink coffee?').",
      },
      {
        id: "l51-check-taraiidesuka",
        prompt: "You want to ask a friend 'What should I bring (持っていく) to the party?'",
        choices: [
          "パーティーに何を持っていくたらいいですか。",
          "パーティーに何を持っていったらいいですか。",
          "パーティーに何を持っていくならいいですか。",
          "パーティーに何を持っていくといいですか。",
        ],
        answerIndex: 1,
        explanation: "Use V(た-form) + らいいですか: 持っていった + らいいですか → 持っていったらいいですか.",
      },
    ],
    takeaway:
      "Make 〜たら (plain past + ら) your all-purpose 'if / once' workhorse for requests, invitations, and advice (〜たらどう / 〜たらいいですか), and reach for 〜なら whenever you react to what someone just said or recommend something before a trip or event happens (京都へ行くなら / おいしいコーヒーなら).",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill plain past た-form for instant 〜たら",
        reason: "Fast た-form recall makes building 〜たら effortless across every verb and adjective.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare たら and なら in real conversations",
        reason: "See how both conditionals frame everyday advice and plans.",
      },
    ],
  },

  "even-if-temo-noni": {
    slug: "even-if-temo-noni",
    hook: {
      setting:
        "2:05 p.m. · Standing in a light rain outside a famous Kichijōji patisserie, staring at a tiny 'SOLD OUT' sign",
      text: "Leo waited forty minutes in the drizzle for a limited-edition chestnut tart—only for the last tart to vanish right in front of his nose! Feel the three distinct emotional gears that moment sparks in Japanese: **'Even if** I wait an hour, I want to try it!' (**`〜ても`**), **'Even though** I waited forty minutes in the rain, it sold out!!' (**`〜のに`** — pure frustrated disbelief!), and **'Even so**, I'm coming back next Saturday!' (**`それでも`** — resilient determination!). Master **`ても`**, **`のに`**, **`それでも`**, and parallel contrast **`は〜が、…は〜`** today, and your Japanese will carry real emotional punch.",
    },
    sections: [
      {
        id: "concession-temo",
        heading: "Even If / Even Though (Cool Concession): 〜ても (〜でも)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You already met `〜ても` inside permission (`入ってもいいですか` — 'even if I enter, is it good?'). Take **`〜ても`** out on its own and it becomes Japanese's clean, versatile **'even if ~ / even though ~'**!",
              "Build it effortlessly across every word type:\n• **Verbs**: `て`-form + **`も`** (voiced `で`-verbs take **`でも`**) → `雨が降っても行きます` ('Even if it rains, I'll go'), `いくら食べても太りません` ('No matter how much I eat, I don't gain weight!'), negative `寝なくても大丈夫` ('Even if I don't sleep, I'm fine').\n• **い-adjectives**: drop `い` + **`くても`** → `高くても買います` ('Even if it's expensive, I'll buy it'), `寒くても公園を走ります` ('Even if it's cold, I jog in the park').\n• **な-adjectives & Nouns**: add **`でも`** → `雨でも試合はあります` ('Even if it's rain, the match is on'), `日曜日でも働きます` ('Even on Sundays I work'), `不便でもこの町が好きです` ('Even though it's inconvenient, I love this town').",
              "Notice a super-useful bonus: pair **`いくら`** ('no matter how much') or **`どんなに`** ('no matter how') at the front with **`〜ても`** at the end to say **'no matter how much ~'**: **`いくら練習しても、まだ難しいです`** ('No matter how much I practice, it's still hard!').",
            ],
          },
          {
            type: "examples",
            title: "Resilient 'Even If / No Matter How' With 〜ても",
            items: [
              {
                jp: "明日、雨が降ってもサッカーの試合はあります。",
                markup: "{明日|あした}、{雨|あめ}が{降|ふ}ってもサッカーの{試合|しあい}はあります。",
                en: "Even if it rains tomorrow, the soccer match will still happen.",
                literal: "Tomorrow, rain falls-even-if soccer match exists.",
              },
              {
                jp: "少し高くても、おいしいコーヒーが飲みたいです。",
                markup: "{少|すこ}し{高|たか}くても、おいしいコーヒーが{飲|の}みたいです。",
                en: "Even if it's a little expensive, I want to drink delicious coffee.",
                literal: "A-bit expensive-even-if, delicious coffee drink-want.",
                note: "い-adjective 高い → 高くても.",
              },
              {
                jp: "いくら調べても、その漢字の読み方がわかりませんでした。",
                markup: "いくら{調|しら}べても、その{漢字|かんじ}の{読|よ}み{方|かた}がわかりませんでした。",
                en: "No matter how much I looked it up, I couldn't figure out how to read that kanji.",
                literal: "However-much look-up-even-if, that kanji's reading didn't-understand.",
              },
              {
                jp: "週末でも、この喫茶店は静かで落ち着きます。",
                markup: "{週末|しゅうまつ}でも、この{喫茶店|きっさてん}は{静|しず}かで{落|お}ち{着|つ}きます。",
                en: "Even on weekends, this café is quiet and relaxing.",
                literal: "Weekend-even, this café quiet-and calms-down.",
              },
            ],
          },
        ],
      },
      {
        id: "frustrated-contrast-noni",
        heading: "Even Though! (Surprise, Regret & Frustration): 〜のに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now crank up the emotional volume! While **`〜ても`** can be hypothetical ('even *if* it rains tomorrow') and cool-headed, **`〜のに`** is ALWAYS about a **REAL FACT that clashed with your expectations**—carrying unmistakable **frustration, disappointment, or surprised disbelief**!",
              "Feel the difference:\n• `薬を飲んでも治らない` ('Even if I take medicine, it doesn't cure it' — calm observation).\n• **`薬を飲んだのに、まだ熱が下がらない！`** ('**Even though** I took medicine, my fever STILL hasn't gone down!!' — frustrated disbelief!).\n• **`四十分も並んだのに、売り切れてしまった！`** ('**Even though** I waited in line for forty whole minutes, it sold out!!')",
              "Check the clean attachment rule—exact same **`な`** rule as `ので` and `んです`:\n• **Verb / い-adjective**: plain form + **`のに`** (`並んだのに`, `高いのに`, `勉強したのに`)\n• **な-adjective / Noun**: **`な` + `のに`** (`日曜日なのに` — 'Even though it's Sunday!', `静かなのに` — 'Even though it's quiet!').",
              "And catch ONE big rule for **`〜のに`**: because `のに` reacts emotionally to an *unexpected reality*, **never put a request, command, or invitation (`てください`, `ましょう`) after `のに`**—and in casual speech, friends even end a sentence right on **`のに！`** with a sigh (`せっかく作ったのに！` — 'And after I went to all the trouble of making it!!').",
            ],
          },
          {
            type: "pitfall",
            title: "Use なのに (Never だのに!) After Nouns & な-Adjectives — And No Commands After のに!",
            wrong: {
              jp: "今日は休みだのに、仕事がある。雨が降っているのに、傘を持っていってください。",
              markup:
                "{今日|きょう}は{休|やす}みだのに、{仕事|しごと}がある。{雨|あめ}が{降|ふ}っているのに、{傘|かさ}を{持|も}っていってください。",
              literal: "Wrong だ before のに, and てください cannot follow のに.",
            },
            right: {
              jp: "今日は休みなのに、仕事がある。雨が降っているから、傘を持っていってください。",
              markup:
                "{今日|きょう}は{休|やす}みなのに、{仕事|しごと}がある。{雨|あめ}が{降|ふ}っているから、{傘|かさ}を{持|も}っていってください。",
              en: "Even though today is a day off, I have work. Because it's raining, please take an umbrella.",
            },
            explanation:
              "Nouns and な-adjectives take なのに (休みなのに, 便利なのに), and のに expresses unexpected contrast—never a cause for commands.",
          },
        ],
      },
      {
        id: "soredemo-and-parallel-wa-ga",
        heading: "Resilient 'Even So' (それでも) & Parallel Contrast (〜は〜が、〜は〜)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you finish one sentence describing a setback or tough reality (`。`), how do you start the next sentence with gritty resilience—**'Even so / Nevertheless / Still…'**? Meet **`それでも`**! `日本語の漢字は本当に難しいです。それでも、毎日少しずつ勉強しています` ('Japanese kanji are really hard. Even so, I study a little every day!'). Notice how much stronger and more resilient **`それでも`** feels than mild `でも` ('but')—it acknowledges the obstacle head-on and pushes right past it!",
              "Finally, meet a super-clean N4 contrast frame you'll use every time you compare two sides of a picture: **`A は〜が、B は〜`** (using two contrastive **`は`** particles separated by `が / けど`!).\n• `コーヒーは飲みますが、紅茶はあまり飲みません` ('I drink coffee, *whereas* I don't drink black tea much.')\n• `平日は忙しいですが、週末は暇です` ('Weekdays are busy, *whereas* weekends are free.')\n• `夏は暑いですが、冬は寒いです` ('Summer is hot, *whereas* winter is cold.').",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Concession & Contrast Toolkit",
            body: "• **`〜ても / 〜でも`**: 'Even if / no matter how' (hypothetical or calm concession)\n• **`〜のに`** (`なのに` for nouns/な-adj): 'Even though!' (real fact + frustration/surprise)\n• **`それでも`**: 'Even so / nevertheless' (starts a new resilient sentence)\n• **`A は〜が、B は〜`**: Balanced side-by-side contrast",
          },
        ],
      },
      {
        id: "sold-out-chestnut-tart",
        heading: "The Great Chestnut Tart Heartbreak (And Comeback)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stand under Leo's umbrella outside Kichijōji's most famous patisserie—where a 'SOLD OUT' sign sparks peak `のに` drama, followed swiftly by `ても` and `それでも` resilience.",
              "Before you step into the rain with Leo and Mika, catch one super-helpful contrast between **`〜のに`** and Lesson 36's **`〜が / 〜けど`**! Both can translate into English as 'although / even though,' yet their emotional temperature is completely different. **`高いですが、おいしいです`** (`が`) is calm, balanced, and polite ('It's expensive, *but* it's delicious'). **`高いのに、あまりおいしくなかった！`** (`のに`) practically waves its hands in frustrated disbelief ('*Even though* it was expensive, it wasn't even very good!!'). Save **`のに`** for genuine surprise, regret, or frustration—and keep **`が / けど`** for calm, polite everyday contrasts.",
              "Also notice how **`せっかく`** ('with special effort / going out of one's way') loves teaming up with **`〜のに`**: **`せっかく早く来たのに！`** ('And after we went to all the trouble of coming early!!'). That single pair is one of the most expressive, authentic reactions you will ever hear in Japan!",
              "Keep all four concession and contrast tools in your pocket—calm **`〜ても`**, frustrated **`〜のに`**, resilient **`それでも`**, and balanced **`A は〜が、B は〜`**—and notice how effortlessly you can now express disappointment, grit, and nuanced comparisons without ever flattening your feelings into a single generic 'but'—whether you are waiting for pastries in the rain or keeping your Japanese study streak alive every single week!",
            ],
          },
          {
            type: "scene",
            title: "Forty Minutes in the Rain for a Sold-Out Tart",
            location: "Kichijōji Patisserie · Outside the Glass Door",
            lines: [
              {
                speaker: "Leo",
                jp: "うそでしょ！？雨の中、四十分も並んだのに、栗のタルトが売り切れてしまった！！",
                markup:
                  "うそでしょ！？{雨|あめ}の{中|なか}、{四十分|よんじゅっぷん}も{並|なら}んだのに、{栗|くり}のタルトが{売|う}り{切|き}れてしまった！！",
                en: "No way!! Even though we stood in line for forty whole minutes in the rain, the chestnut tart sold out!!",
              },
              {
                speaker: "Mika",
                jp: "うわあ、せっかく早く来たのに！しかも平日の午後なのに、こんなに混んでいるなんてびっくりだね。",
                markup:
                  "うわあ、せっかく{早|はや}く{来|き}たのに！しかも{平日|へいじつ}の{午後|ごご}なのに、こんなに{混|こ}んでいるなんてびっくりだね。",
                en: "Whoa, and after we went to the trouble of coming early! Plus, even though it's a weekday afternoon, I'm shocked it's this crowded.",
              },
              {
                speaker: "Leo",
                jp: "でも、ここのケーキは本当に人気なんだね。高いけど、それでも毎週買いに来る人がいるんだろうなあ。",
                markup:
                  "でも、ここのケーキは{本当|ほんとう}に{人気|にんき}なんだね。{高|たか}いけど、それでも{毎週|まいしゅう}{買|か}いに{来|く}る{人|ひと}がいるんだろうなあ。",
                en: "Still, this place's cakes really are popular. They're pricey, yet even so, there are probably people who come buy them every week.",
              },
              {
                speaker: "Mika",
                jp: "よし！来週は雨でも、朝十時に来て絶対リベンジしよう！一時間待っても食べる価値があるよ！",
                markup:
                  "よし！{来週|らいしゅう}は{雨|あめ}でも、{朝十時|あさじゅうじ}に{来|き}て{絶対|ぜったい}リベンジしよう！{一時間|いちじかん}{待|ま}っても{食|た}べる{価値|かち}があるよ！",
                en: "Alright! Next week, even if it's raining, let's come at 10 a.m. and definitely get our rematch! Even if we wait an hour, it's worth eating!",
              },
            ],
            punchline:
              "On the walk back, Mika noticed a cozy crêpe stand with zero line—and both agreed chocolate-banana crêpes softened the tart tragedy considerably.",
          },
          {
            type: "scene",
            title: "Balancing Study & Work at Kissaten Kohaku",
            location: "Kissaten Kohaku · Quiet Evening Booth",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おお、残念だったね。でも、レオくんは最近日本語の勉強もすごく頑張ってるじゃないか。",
                markup:
                  "おお、{残念|ざんねん}だったね。でも、レオくんは{最近|さいきん}{日本語|にほんご}の{勉強|べんきょう}もすごく{頑張|がんば}ってるじゃないか。",
                en: "Oh, what a shame. Still, you've been working super hard on your Japanese studies lately too, Leo.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！平日は仕事が忙しいですが、週末は時間があるので、喫茶店で復習しています。",
                markup:
                  "ありがとうございます！{平日|へいじつ}は{仕事|しごと}が{忙|いそが}しいですが、{週末|しゅうまつ}は{時間|じかん}があるので、{喫茶店|きっさてん}で{復習|ふくしゅう}しています。",
                en: "Thank you! Weekdays are busy with work, whereas weekends I have time, so I review at the café.",
              },
              {
                speaker: "Kenji-san",
                jp: "いいねえ。文法はときどき難しく感じるけど、それでも毎日続ければ必ず身につくよ。",
                markup:
                  "いいねえ。{文法|ぶんぽう}はときどき{難|むずか}しく{感|かん}じるけど、それでも{毎日|まいにち}{続|つづ}ければ{必|かなら}ず{身|み}につくよ。",
                en: "Love that. Grammar feels tough sometimes, yet even so, if you keep at it every day it'll surely stick!",
              },
            ],
            punchline:
              "The very next Saturday at 9:58 a.m., Leo finally secured two warm chestnut tarts—proving それでも resilience always wins.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ても / 〜でも",
        reading: "〜ても / 〜でも",
        meaning: "even if ~, even though ~",
        note: "Vて + も; い-adj くても; な-adj/N でも",
      },
      {
        word: "〜のに",
        reading: "〜のに",
        meaning: "even though ~, despite ~ (frustration / surprise)",
        note: "Nouns & な-adj take なのに; never followed by commands",
      },
      {
        word: "それでも",
        reading: "それでも",
        meaning: "even so, nevertheless, still",
        note: "Starts a new sentence with resilient determination",
      },
      {
        word: "いくら〜ても",
        reading: "いくら〜ても",
        meaning: "no matter how much ~",
        note: "いくら食べても = no matter how much I eat",
      },
      {
        word: "せっかく",
        reading: "せっかく",
        meaning: "with great trouble / specially (often with のに!)",
        note: "せっかく来たのに！ = And after I came all this way!",
      },
      { word: "平日", reading: "へいじつ", meaning: "weekday", note: "Contrast with 週末 (weekend)" },
      { word: "価値", reading: "かち", meaning: "worth, value", note: "待つ価値がある = worth waiting for" },
      {
        word: "身につく",
        reading: "みにつく",
        meaning: "to be mastered, stick (a skill/knowledge)",
        note: "毎日続ければ必ず身につく",
      },
      {
        word: "栗",
        reading: "くり",
        meaning: "chestnut",
        note: "Iconic Japanese autumn pastry flavor (モンブラン / 栗のタルト)",
      },
      {
        word: "残念 (な)",
        reading: "ざんねん",
        meaning: "regrettable, too bad, a shame",
        note: "それは残念でしたね = That's too bad!",
      },
    ],
    miniChecks: [
      {
        id: "l52-check-noni-noun",
        prompt: "How do you say 'Even though today is Sunday (日曜日), I have to work!' with frustrated surprise?",
        choices: [
          "今日は日曜日だのに、働かないといけません！",
          "今日は日曜日なのに、働かないといけません！",
          "今日は日曜日ので、働かないといけません！",
          "今日は日曜日ても、働かないといけません！",
        ],
        answerIndex: 1,
        explanation: "Nouns and な-adjectives take なのに for frustrated/surprised 'even though!': 日曜日なのに.",
      },
      {
        id: "l52-check-temo-adj",
        prompt: "How do you say 'Even if it is cold (寒い), I will go to the park'?",
        choices: [
          "寒いでも、公園へ行きます。",
          "寒くても、公園へ行きます。",
          "寒いのに、公園へ行きます。",
          "寒かったも、公園へ行きます。",
        ],
        answerIndex: 1,
        explanation: "い-adjectives drop い and add くても: 寒い → 寒くても.",
      },
      {
        id: "l52-check-ikura",
        prompt:
          "Fill in the blank: ___ 説明しても、彼はわかってくれませんでした ('No matter how much I explained, he wouldn't understand').",
        choices: ["もし", "いくら", "せっかく", "それでも"],
        answerIndex: 1,
        explanation: "いくら〜ても is the set pattern for 'no matter how much ~.'",
      },
      {
        id: "l52-check-soredemo",
        prompt:
          "Choose the best sentence-starter: 何度も失敗しました。___、諦めませんでした ('I failed many times. Even so, I didn't give up').",
        choices: ["のに", "ても", "それでも", "ながら"],
        answerIndex: 2,
        explanation:
          "それでも ('Even so / Nevertheless') starts a fresh sentence expressing resilience despite the obstacle.",
      },
    ],
    takeaway:
      "Distinguish your concessions cleanly: use 〜ても / 〜でも for hypothetical or calm 'even if / no matter how' (いくら〜ても), use 〜のに (なのに for nouns & な-adjectives) when reality clashes frustratingly with expectations (せっかく並んだのに！), use それでも to start a resilient 'Even so...' sentence, and pair contrastive は〜が、…は〜 for balanced side-by-side comparisons.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ても, のに & それでも clauses",
        reason: "See how each concession marker shifts the emotional tone of a sentence.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N4 adverbs & contrast words",
        reason: "Drill high-value N4 words like せっかく, それでも, 平日, and 価値.",
      },
    ],
  },
};
