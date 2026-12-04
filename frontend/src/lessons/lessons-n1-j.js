/**
 * JLPT N1 — Batch 10 (Lessons 193–196)
 *
 * 193. status-and-means-omotte       — をもって・をもちまして・にして・ときたら・ともあろうものが・としたことが
 * 194. formal-assumptions-monotosuru — ものとする・ものとして・ものと思われる・ものと見られる・とされる・に言わせれば
 * 195. escalation-waoroka-todomarazu — はおろか・にとどまらず・に限ったことではない・もさることながら・でもあり〜でもある
 * 196. totality-kotogotoku-mamire    — [N]という[N]・ことごとく・ぐるみ・ずくめ・まみれ
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "status-and-means-omotte": {
    slug: "status-and-means-omotte",
    hook: {
      setting:
        "Friday evening at the annual company awards ceremony; Buchō Takahashi steps up to the microphone with a solemn bow",
      text: "Listen closely to any Japanese ceremony, graduation, or formal closing speech, and you will hear the velvet authority of **`以上をもちまして`** ('with this, we conclude'). Ten minutes later, backstage, Buchō laughs at himself for forgetting his reading glasses: 'Me, of all people!' (**`私としたことが`** / **`ともあろうものが`**). Between ceremonial polish (**`をもって`**), remarkable thresholds (**`にして`**), and exasperated disbelief (**`ときたら`**), this lesson gives you N1's sharpest tools for status, means, and human fallibility.",
    },
    sections: [
      {
        id: "n1-193-omotte",
        heading: "1. 〜をもって / 〜をもちまして — Ceremonial Means & Formal Time Cutoffs",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `で` handles both means ('by email') and cutoffs ('ending today'). When the occasion puts on a tuxedo—an awards ceremony, an official press release, a legal notice, or a formal speech—`で` transforms into **`Noun + をもって`** (`をもって`) or its ultra-polite spoken twin **`〜をもちまして`**.",
              "It has two classic N1 uses. First, **formal means or method**: `書面をもってご回答いたします` ('We will reply in writing'), `誠意をもって対応する` ('respond with sincerity'). Second, **formal time or event cutoff**: `本日をもちまして、当店は閉店いたします` ('As of today, our store will close') and the immortal ceremony closer **`以上をもちまして、閉会いたします`** ('With that, we hereby close the ceremony'). Notice how `をもって` elevates an ordinary announcement into something official, dignified, and final.",
            ],
          },
          {
            type: "examples",
            title: "Ceremonial polish: 〜をもって & 〜をもちまして",
            items: [
              {
                jp: "以上をもちまして、本日の表彰式を終了いたします。",
                markup:
                  "{以上|いじょう}をもちまして、{本日|ほんじつ}の{表彰式|ひょうしょうしき}を{終了|しゅうりょう}いたします。",
                en: "With that, we conclude today's awards ceremony.",
                literal: "Holding the above, we humbly conclude today's awards ceremony.",
              },
              {
                jp: "合否の結果は、後日メールをもってご連絡いたします。",
                markup: "{合否|ごうひ}の{結果|けっか}は、{後日|ごじつ}メールをもってご{連絡|れんらく}いたします。",
                en: "The pass/fail results will be communicated by email at a later date.",
                literal: "Pass/fail results, at a later date by means of email, we humbly contact you.",
              },
              {
                jp: "三月末をもって、現行のサービスは終了となります。",
                markup: "{三月末|さんがつまつ}をもって、{現行|げんこう}のサービスは{終了|しゅうりょう}となります。",
                en: "As of the end of March, the current service will come to an end.",
                literal: "With the end of March as the cutoff, the current service becomes ended.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-193-nishite",
        heading: "2. 〜にして — 'Even for a Pro' & 'Only at That Remarkable Point'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Compact, literary, and packed with admiration, **`Noun + にして`** (`にして`) does three distinct jobs on the JLPT N1, all revolving around **remarkable thresholds**:",
              "First, **'even for someone of X's caliber'**: `あのベテランの職人にして、この修理は難しかったらしい` ('Even for that veteran craftsman, this repair was apparently difficult'). Notice how it highlights how extraordinary a challenge is by showing that even a top expert struggled!",
              "Second, **'only at that exact point / not until X'**, especially with ages, times, or rare milestones: `彼は二十歳にして世界大会で優勝した` ('At the tender age of just twenty, he won the world championship!') or `五十歳にして初めて自分の店を持った` ('Only at age fifty did he finally open his own shop'). Third, **dual identity** (`A にして B`): `彼女は小説家にして医者でもある` ('She is both a novelist and a doctor').",
            ],
          },
          {
            type: "examples",
            title: "Remarkable thresholds: 〜にして",
            items: [
              {
                jp: "あの名探偵にして、この事件の真相を見抜くのに三日もかかった。",
                markup:
                  "あの{名探偵|めいたんてい}にして、この{事件|じけん}の{真相|しんそう}を{見抜|みぬ}くのに{三日|みっか}もかかった。",
                en: "Even for that famous detective, it took three whole days to uncover the truth of this case.",
                literal: "Even being that famed detective, it took three days to see through the truth.",
              },
              {
                jp: "彼女は弱冠十八歳にして、国際コンクールで最優秀賞に輝いた。",
                markup:
                  "{彼女|かのじょ}は{弱冠十八歳|じゃっかんじゅうはっさい}にして、{国際|こくさい}コンクールで{最優秀賞|さいゆうしゅうしょう}に{輝|かがや}いた。",
                en: "At the young age of just eighteen, she won the grand prize at the international competition.",
                literal: "She, at merely eighteen years old, shone with the top prize at the international contest.",
              },
            ],
          },
          {
            type: "scene",
            title: "Backstage After the Ceremony",
            location: "Hotel banquet hall backstage, Friday 8:15 PM",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "「以上をもちまして閉会いたします」——ふぅ、なんとか噛まずに言えたよ！",
                markup:
                  "「{以上|いじょう}をもちまして{閉会|へいかい}いたします」——ふぅ、なんとか{噛|か}まずに{言|い}えたよ！",
                en: "'With that, we close the ceremony'—phew, I managed to say it without stumbling!",
              },
              {
                speaker: "Leo",
                jp: "部長、めちゃくちゃ格好良かったですよ！あ、あれ、メモ用紙を見てませんでしたね？",
                markup:
                  "{部長|ぶちょう}、めちゃくちゃ{格好良|かっこうよ}かったですよ！あ、あれ、メモ{用紙|ようし}を{見|み}てませんでしたね？",
                en: "Buchō, you looked super cool! Oh, wait—you didn't even look at your note card?",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "ははは……実は老眼鏡を控え室に忘れてね。私としたことが、本番直前に気づくなんて！",
                markup:
                  "ははは……{実|じつ}は{老眼鏡|ろうがんきょう}を{控|ひか}え{室|しつ}に{忘|わす}れてね。{私|わたし}としたことが、{本番直前|ほんばんちょくぜん}に{気|き}づくなんて！",
                en: "Hahaha... Actually, I left my reading glasses in the green room. Me, of all people, only noticing right before going on stage!",
              },
              {
                speaker: "Sato-san",
                jp: "それでも一字一句間違えずにスピーチするなんて、さすが部長ですね！",
                markup:
                  "それでも{一字一句|いちじいっく}{間違|まちが}えずにスピーチするなんて、さすが{部長|ぶちょう}ですね！",
                en: "Even so, delivering the whole speech without missing a single word—that's our Buchō for you!",
              },
            ],
            punchline:
              "Forgetting your glasses (`私としたことが`) looks like pure genius when you memorized the speech.",
          },
        ],
      },
      {
        id: "n1-193-exasperation",
        heading: "3. 〜ときたら・〜ともあろうものが・〜としたことが — Exasperation & Disbelief",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone—either yourself or another person—does something shockingly foolish, disappointing, or beneath their status, N1 gives you three expressive ways to react:",
              "**`Noun + ときたら`** (`ときたら`) is colloquial, lively exasperation toward **someone (or something) you know well**: **'honestly, as for X...!'** (`うちの弟ときたら、毎日ゲームばかりしている`, 'Honestly, my little brother—all he does is play video games every day!'). It is almost always followed by a complaint or sigh.",
              "**`Noun + ともあろうものが`** (`ともあろうものが`, or `ともあろう人が`) expresses **shocked criticism of a respected person or professional** who commits a blunder beneath their dignity: **'someone of X's stature, of all people...!'** (`プロの料理人ともあろうものが、塩と砂糖を間違えるとは`, 'For someone who is a professional chef to mix up salt and sugar!').",
              "**`Pronoun + としたことが`** (`としたことが`, almost always with **`私`** / **`僕`** / **`俺`**) is **self-directed dismay** at your own uncharacteristic blunder: **'me, of all people, making such a silly mistake!'** (`私としたことが、大事な鍵を忘れてしまった`, 'How could I, of all people, forget the important key!').",
            ],
          },
          {
            type: "examples",
            title: "Three flavors of disbelief",
            items: [
              {
                jp: "最近の天気ときたら、朝は晴れていたのに昼には土砂降りだ。",
                markup:
                  "{最近|さいきん}の{天気|てんき}ときたら、{朝|あさ}は{晴|は}れていたのに{昼|ひる}には{土砂降|どしゃぶ}りだ。",
                en: "Honestly, the weather lately—sunny in the morning, pouring rain by noon!",
                literal: "When it comes to recent weather, though sunny in morning, pouring at noon.",
              },
              {
                jp: "大学教授ともあろうものが、基本的なデータを誤って引用するとは信じられない。",
                markup:
                  "{大学教授|だいがくきょうじゅ}ともあろうものが、{基本的|きほんてき}なデータを{誤|あやま}って{引用|いんよう}するとは{信|しん}じられない。",
                en: "I can't believe that someone of the stature of a university professor would misquote basic data.",
                literal: "One who is even a university professor misquoting basic data is unbelievable.",
              },
              {
                jp: "僕としたことが、約束の時間を一時間も勘違いしていたなんて。",
                markup:
                  "{僕|ぼく}としたことが、{約束|やくそく}の{時間|じかん}を{一時間|いちじかん}も{勘違|かんちが}いしていたなんて。",
                en: "I can't believe I, of all people, got the meeting time wrong by a whole hour!",
                literal: "That I of all people had misunderstood the appointment time by an hour!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜としたことが to Criticize Someone Else's Status!",
            wrong: {
              jp: "あの大企業の社長としたことが、こんな初歩的なミスをするとは。",
              markup:
                "あの{大企業|だいきぎょう}の{社長|しゃちょう}としたことが、こんな{初歩的|しょほてき}なミスをするとは。",
              literal: "That CEO of a big company (self-dismay form) making such a basic mistake!",
            },
            right: {
              jp: "あの大企業の社長ともあろうものが、こんな初歩的なミスをするとは。",
              markup:
                "あの{大企業|だいきぎょう}の{社長|しゃちょう}ともあろうものが、こんな{初歩的|しょほてき}なミスをするとは。",
              en: "That someone of the stature of a major company's CEO would make such a basic mistake!",
            },
            explanation:
              "**`〜としたことが`** is mainly for **regretting your own blunder** (`私としたことが`). To criticize **someone else's respected status**, use **`〜ともあろうものが`**!",
          },
          {
            type: "scene",
            title: "Mochi's Uncharacteristic Slip",
            location: "Leo's apartment, Saturday morning",
            lines: [
              {
                speaker: "Leo",
                jp: "あはは、見てミカ！もちがテーブルに飛び乗ろうとして滑ったよ！",
                markup: "あはは、{見|み}てミカ！もちがテーブルに{飛|と}び{乗|の}ろうとして{滑|すべ}ったよ！",
                en: "Haha, look Mika! Mochi tried to jump onto the table and slipped!",
              },
              {
                speaker: "Mika",
                jp: "うちの猫ときたら、失敗したのに何事もなかった顔で毛づくろいしてるよ。",
                markup:
                  "うちの{猫|ねこ}ときたら、{失敗|しっぱい}したのに{何事|なにごと}もなかった{顔|かお}で{毛|け}づくろいしてるよ。",
                en: "Honestly, our cat—he missed the jump and now he's grooming himself like nothing happened!",
              },
              {
                speaker: "Leo",
                jp: "「誇り高き猫ともあろうものが、滑るなんてありえない」って顔してるね。",
                markup:
                  "「{誇|ほこ}り{高|たか}き{猫|ねこ}ともあろうものが、{滑|すべ}るなんてありえない」って{顔|かお}してるね。",
                en: "He's got that 'How could a proud cat like me possibly slip?' look on his face.",
              },
            ],
            punchline: "Cat dignity never admits a mistake—it just grooms faster.",
          },
        ],
      },
      {
        id: "n1-193-comparison",
        heading: "4. Ceremony, Caliber & Disbelief Side by Side",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how cleanly this lesson maps out **status and register** in N1 Japanese. At the most formal end, **`〜をもって / をもちまして`** delivers ceremonial announcements and official deadlines, while **`〜にして`** honors remarkable milestones or elite skill ('even for a master', 'at just age eighteen').",
              "At the human, emotional end, **`〜ときたら`** vents lively everyday exasperation, **`〜ともあろうものが`** criticizes a high-status person's unworthy blunder, and **`〜としたことが`** expresses dismay at your own silly slip. Knowing who is speaking—and whose dignity is on the line—makes every JLPT N1 question in this group effortless. Notice also how `をもって` and `にして` anchor formal public discourse: you will hear `以上をもちまして` at every Japanese graduation, wedding reception, and corporate assembly, while `弱冠〜歳にして` and `あの名手にして` appear constantly in sports journalism, biographies, and museum placards. Meanwhile, `ときたら`, `ともあろうものが`, and `としたことが` bring dialogue to life in novels and TV dramas, letting you feel the exact gap between who someone is supposed to be and the hilariously human mistake they just made. Paying attention to that contrast between ceremonial dignity and everyday fallibility is one of the fastest ways to sharpen your ear for natural N1 Japanese. Try listening for `をもちまして` at the end of Japanese train announcements or award shows, and listen for `私としたことが` whenever a character in a drama pats their pockets in panic after forgetting their wallet—both patterns anchor the exact emotional register of the scene in a single phrase. And remember the quick pronoun check: if you are scolding yourself, reach for `としたことが`; if you are criticizing a respected expert or public figure, reach for `ともあろうものが`; and if you are simply venting about a familiar friend, pet, or unpredictable weather, reach for `ときたら` to sound completely natural, expressive, and genuinely native in conversation.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: Status & Exasperation",
            body: "• **Formal means / official cutoff** → `Noun + をもって / をもちまして`\n• **Even for X / only at age X** → `Noun + にして`\n• **Everyday exasperated complaint** → `Noun + ときたら`\n• **Someone of X's stature (criticism)** → `Noun + ともあろうものが`\n• **Me, of all people (self-dismay)** → `私 / 僕 + としたことが`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "をもって",
        reading: "をもって",
        meaning: "by means of / as of (formal cutoff)",
        note: "Polite spoken form: をもちまして (以上をもちまして).",
      },
      {
        word: "にして",
        reading: "にして",
        meaning: "even for X / at the remarkable point of X",
        note: "Also expresses dual identity (小説家にして医者).",
      },
      {
        word: "ときたら",
        reading: "ときたら",
        meaning: "honestly, as for X... (exasperated complaint)",
        note: "Colloquial; almost always followed by a negative remark.",
      },
      {
        word: "ともあろうものが",
        reading: "ともあろうものが",
        meaning: "someone of X's stature, of all people...",
        note: "Criticizes a respected person's unworthy blunder.",
      },
      {
        word: "としたことが",
        reading: "としたことが",
        meaning: "I, of all people... (self-directed dismay)",
        note: "Typically paired with 私, 僕, or 俺.",
      },
      {
        word: "閉会",
        reading: "へいかい",
        meaning: "closing of a meeting or ceremony",
        note: "Classic partner of 以上をもちまして.",
      },
      {
        word: "弱冠",
        reading: "じゃっかん",
        meaning: "at the young age of only...",
        note: "Formal literary modifier often paired with 〜歳にして.",
      },
      {
        word: "勘違い",
        reading: "かんちがい",
        meaning: "misunderstanding / getting something wrong",
        note: "Frequent partner of 私としたことが.",
      },
    ],
    miniChecks: [
      {
        id: "n1-193-check-1",
        prompt: "Fill in the blank: 以上（　）、本日の卒業式を終了いたします。",
        choices: ["をもちまして", "ときたら", "としたことが", "にして"],
        answerIndex: 0,
        explanation:
          "**`以上をもちまして`** is the classic ceremonial phrase meaning **'with that, we hereby conclude...'**.",
      },
      {
        id: "n1-193-check-2",
        prompt: "Fill in the blank: 彼は弱冠二十歳（　）、国際的な賞を受賞した。",
        choices: ["ときたら", "にして", "ともあろうものが", "をもって"],
        answerIndex: 1,
        explanation:
          "**`〜にして`** highlights a **remarkable milestone or young age** (`弱冠二十歳にして`, 'at the tender age of just 20').",
      },
      {
        id: "n1-193-check-3",
        prompt: "Fill in the blank: 弁護士（　）、法律を破るなど言語道断だ。",
        choices: ["としたことが", "ともあろうものが", "ときたら", "をもちまして"],
        answerIndex: 1,
        explanation:
          "**`〜ともあろうものが`** expresses **shocked criticism of someone of respected status** (`弁護士ともあろうものが`).",
      },
      {
        id: "n1-193-check-4",
        prompt: "Which sentence uses 〜としたことが most naturally?",
        choices: [
          "私としたことが、大事な取引先の名前を間違えてしまった。",
          "私としたことが、宝くじに当たって嬉しい。",
          "天気としたことが、今日は晴れだ。",
          "電車としたことが、時間通りに着いた。",
        ],
        answerIndex: 0,
        explanation:
          "**`私としたことが`** expresses **dismay at one's own uncharacteristic mistake** (`名前を間違えてしまった`).",
      },
    ],
    takeaway:
      "Match Japanese register to status and emotion: **`をもって / をもちまして`** for ceremonial announcements, **`にして`** for remarkable thresholds, **`ときたら`** for everyday exasperation, **`ともあろうものが`** for criticizing elite blunders, and **`としたことが`** for self-directed dismay.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare をもって, にして, and ともあろうものが",
        reason: "See how ceremonial and emotional registers sit side by side in N1 passages.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review ceremonial & formal nouns (閉会・弱冠・表彰式)",
        reason: "Lock in the vocabulary that pairs naturally with をもちまして and にして.",
      },
    ],
  },

  "formal-assumptions-monotosuru": {
    slug: "formal-assumptions-monotosuru",
    hook: {
      setting:
        "Tuesday afternoon; Leo is reading a rental contract in one hand while an NHK evening news broadcast plays on the TV",
      text: "Open a Japanese contract and every clause ends with **`ものとする`** ('it shall be stipulated that...'). Turn on the evening news and every analyst says **`ものと思われる`** ('it is believed that...') or **`とされる`** ('is regarded as...'). Then Mika walks in and drops a blunt **`私に言わせれば`** ('if you ask me...'). Welcome to N1's grammar of official rules, media consensus, and sharp personal opinion.",
    },
    sections: [
      {
        id: "n1-194-monotosuru",
        heading: "1. 〜ものとする & 〜ものとして — Official Stipulations & Legal Presumptions",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you have ever read Japanese terms of service, university exam rules, or apartment leases, you have met **`Verb plain form + ものとする`** (`ものとする`). It is the crisp, authoritative voice of rules and contracts: **'it shall be / it is hereby stipulated that / it will be assumed that...'**. For example: `試験中のスマートフォン使用は不正行為とみなし、失格とする` or `本規約は四月一日から適用するものとする` ('These regulations shall take effect from April 1').",
              "Notice that **`ものとする`** never appears in casual chat—telling your friend `明日は七時に起きるものとする` sounds like you are issuing a Supreme Court ruling on your own alarm clock! Its companion **`〜ものとして`** means **'assuming that / on the understanding that'** (`すでに合意が得られたものとして話を進める`, 'proceed on the assumption that agreement has already been reached').",
            ],
          },
          {
            type: "examples",
            title: "The voice of contracts & official rules",
            items: [
              {
                jp: "期限までに回答がない場合は、提案に同意したものとする。",
                markup:
                  "{期限|きげん}までに{回答|かいとう}がない{場合|ばあい}は、{提案|ていあん}に{同意|どうい}したものとする。",
                en: "If no reply is received by the deadline, it shall be deemed that you have agreed to the proposal.",
                literal: "In the case of no reply by deadline, it is stipulated as having agreed to the proposal.",
              },
              {
                jp: "万が一事故が起きたものとして、避難訓練を実施した。",
                markup:
                  "{万が一|まんがいち}{事故|じこ}が{起|お}きたものとして、{避難訓練|ひなんくんれん}を{実施|じっし}した。",
                en: "We conducted an evacuation drill on the assumption that an accident had occurred.",
                literal: "Treating it as an accident having occurred in a 1-in-10,000 chance, we held a drill.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-194-monotoomowareru-tosareru",
        heading: "2. 〜ものと思われる / ものと見られる & 〜とされる — News Consensus & General Belief",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Journalists and researchers rarely make reckless absolute claims—they hedge with authority using **`〜ものと思われる`** (`ものとおもわれる`, 'it is thought / believed that...') and **`〜ものと見られる`** (`ものとみられる`, 'it is viewed / seen as likely that...'). Both attach to **plain form** and express **objective, evidence-based consensus** rather than a single person's hunch: `今回のシステム障害は、設定ミスが原因であるものと見られる` ('This system outage is believed to have been caused by a configuration error').",
              "Right beside them sits **`Noun / Plain form + とされる`** (also **`とされている`**): **'is considered / is regarded as / is said to be'**. It is everywhere in encyclopedias, history books, and N1 essays: `この寺は八世紀に建てられたとされている` ('This temple is said to have been built in the 8th century') and `適度な運動は健康に良いとされる` ('Moderate exercise is generally regarded as good for health').",
            ],
          },
          {
            type: "examples",
            title: "NHK newsroom & encyclopedia style",
            items: [
              {
                jp: "新路線の開通により、地域の観光客はさらに増加するものと思われる。",
                markup:
                  "{新路線|しんろせん}の{開通|かいつう}により、{地域|ちいき}の{観光客|かんこうきゃく}はさらに{増加|ぞうか}するものと{思|おも}われる。",
                en: "With the opening of the new rail line, it is expected that local tourists will increase even further.",
                literal: "Due to new line opening, local tourists are thought to increase further.",
              },
              {
                jp: "この地域の伝統工芸は、約三百年前に始まったとされている。",
                markup:
                  "この{地域|ちいき}の{伝統工芸|でんとうこうげい}は、{約三百年前|やくさんびゃくねんまえ}に{始|はじ}まったとされている。",
                en: "The traditional crafts of this region are said to have begun about three hundred years ago.",
                literal: "This region's traditional craft is regarded as having begun about 300 years ago.",
              },
            ],
          },
          {
            type: "scene",
            title: "Contract Clauses & Evening News",
            location: "Leo's living room, Tuesday 7:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわ、新しいアパートの更新契約書、「退去時は一か月前までに通知するものとする」だって。",
                markup:
                  "うわ、{新|あたら}しいアパートの{更新契約書|こうしんけいやくしょ}、「{退去時|たいきょじ}は{一|いっ}か{月前|げつまえ}までに{通知|つうち}するものとする」だって。",
                en: "Whoa, my apartment renewal contract says, 'Upon moving out, notice shall be given at least one month in advance.'",
              },
              {
                speaker: "Mika",
                jp: "ちゃんとした契約書だね。あ、テレビのニュース見て！今度の大型台風、明日夜に上陸するものと見られるって。",
                markup:
                  "ちゃんとした{契約書|けいやくしょ}だね。あ、テレビのニュース{見|み}て！{今度|こんど}の{大型台風|おおがたたいふう}、{明日夜|あすよる}に{上陸|じょうりく}するものと{見|み}られるって。",
                en: "That's a proper contract. Oh, look at the TV news! They say the big typhoon is expected to make landfall tomorrow night.",
              },
              {
                speaker: "Leo",
                jp: "えっ、じゃあ明日の夕方までに買い物済ませないとね。",
                markup: "えっ、じゃあ{明日|あした}の{夕方|ゆうがた}までに{買|か}い{物|もの}{済|す}ませないとね。",
                en: "Whoa, then we'd better finish our grocery shopping by tomorrow evening.",
              },
              {
                speaker: "Mika",
                jp: "私に言わせれば、今すぐコンビニで非常食を買っておくのが一番安心だよ。",
                markup:
                  "{私|わたし}に{言|い}わせれば、{今|いま}すぐコンビニで{非常食|ひじょうしょく}を{買|か}っておくのが{一番安心|いちばんあんしん}だよ。",
                en: "If you ask me, buying emergency snacks at the convenience store right now is the safest move.",
              },
            ],
            punchline: "Mika's emergency snack list somehow always includes matcha ice cream.",
          },
        ],
      },
      {
        id: "n1-194-niiwasereba",
        heading: "3. 〜に言わせれば — 'If You Ask X / From X's Point of View'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "After all that cool, objective legal and newsroom language, **`Person + に言わせれば`** (`にいわせれば`, also **`に言わせると`**) brings back a sharp, unmistakable **human voice**: **'if you ask X / from X's perspective (contrary to what others might think)'**.",
              "You can use it for yourself (**`私に言わせれば`**, 'if you ask me...') or for an expert, critic, or third party (**`プロに言わせれば`**, 'if you ask a pro...'). Notice the subtle N1 flavor: **`〜に言わせれば`** almost always introduces a **candid, slightly critical, or contrarian opinion** that cuts through the polite consensus: `私に言わせれば、それはただの言い訳にすぎない` ('If you ask me, that's nothing more than an excuse!').",
            ],
          },
          {
            type: "examples",
            title: "Cutting through the noise: 〜に言わせれば",
            items: [
              {
                jp: "私に言わせれば、あの映画は宣伝ほど面白くなかった。",
                markup:
                  "{私|わたし}に{言|い}わせれば、あの{映画|えいが}は{宣伝|せんでん}ほど{面白|おもしろ}くなかった。",
                en: "If you ask me, that movie wasn't nearly as good as the hype.",
                literal: "If you let me say it, that movie was not as interesting as the advertising.",
              },
              {
                jp: "専門家 に言わせれば、この計画にはまだ多くの課題が残っているそうだ。",
                markup:
                  "{専門家|せんもんか} に{言|い}わせれば、この{計画|けいかく}にはまだ{多|おお}くの{課題|かだい}が{残|のこ}っているそうだ。",
                en: "According to the experts, many challenges still remain in this plan.",
                literal: "If you let experts say it, many issues still remain in this plan.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ものと思われる for Casual Personal Guesses!",
            wrong: {
              jp: "あ、鍵はカバンの中にあるものと思われるよ。",
              markup: "あ、{鍵|かぎ}はカバンの{中|なか}にあるものと{思|おも}われるよ。",
              literal: "Oh, it is formally deemed by consensus that the key is in my bag.",
            },
            right: {
              jp: "あ、鍵はカバンの中にあると思うよ。",
              markup: "あ、{鍵|かぎ}はカバンの{中|なか}にあると{思|おも}うよ。",
              en: "Oh, I think the key is in my bag.",
            },
            explanation:
              "**`〜ものと思われる / ものと見られる`** is strictly for **formal, objective analysis, journalism, and academic writing**—never casual personal hunches!",
          },
          {
            type: "scene",
            title: "Kenji-san's Coffee Verdict",
            location: "Kenji-san's café, Wednesday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、ネットでは「深煎りのほうがカフェインが多い」とされる記事を見ましたよ。",
                markup:
                  "{健司|けんじ}さん、ネットでは「{深煎|ふかい}りのほうがカフェインが{多|おお}い」とされる{記事|きじ}を{見|み}ましたよ。",
                en: "Kenji-san, I saw an article online where dark roasts are said to have more caffeine.",
              },
              {
                speaker: "Kenji-san",
                jp: "ふふ、焙煎士に言わせれば、実は重さあたりだと浅煎りとほとんど変わらないんだよ。",
                markup:
                  "ふふ、{焙煎士|ばいせんし}に{言|い}わせれば、{実|じつ}は{重|おも}さあたりだと{浅煎|あさい}りとほとんど{変|か}わらないんだよ。",
                en: "Heh, if you ask a roaster, by weight it's actually almost no different from a light roast.",
              },
              {
                speaker: "Leo",
                jp: "ええっ、そうなんですか！やっぱりプロに聞くと勉強になりますね。",
                markup: "ええっ、そうなんですか！やっぱりプロに{聞|き}くと{勉強|べんきょう}になりますね。",
                en: "Whoa, really?! Asking a pro really teaches you something new every time.",
              },
            ],
            punchline: "Internet consensus (`とされる`) meets roaster reality (`焙煎士に言わせれば`).",
          },
        ],
      },
      {
        id: "n1-194-comparison",
        heading: "4. Rules, Consensus & Opinion at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of this lesson as a **three-voice broadcast**. Voice 1 is the **Law / Contract** (`〜ものとする` for official stipulations, `〜ものとして` for working assumptions). Voice 2 is the **Newsroom / Encyclopedia** (`〜ものと思われる / ものと見られる` for objective forecasts and analysis, `〜とされる` for established belief or general consensus).",
              "Voice 3 is the **Sharp Individual** (`〜に言わせれば` for 'if you ask me / according to an expert'). Knowing which voice is speaking lets you glide through Japanese contracts, NHK articles, and JLPT N1 reading comprehension without ever losing track of who is making the claim. On exam day, this distinction is pure gold: when a reading passage uses `とされる` or `ものと見られる`, the author is reporting general consensus or media analysis—not necessarily their own personal stance! When the author wants to push back or introduce a sharper, more opinionated viewpoint, they pivot with `私に言わせれば` or `専門家に言わせれば`. And whenever you see `ものとする` at the end of a bullet point in a workplace handbook, apartment lease, or university syllabus, you immediately know you are reading an official binding rule rather than a casual suggestion. Mastering these three voices gives you instant clarity across every formal register of modern Japanese. Next time you skim a Japanese news article, notice how the headline often states a fact, the first paragraph hedges with `ものと見られる` to reflect investigative consensus, and a quoted analyst at the bottom cuts straight to the point with `専門家に言わせれば`. Being able to separate binding rules (`ものとする`), objective consensus (`とされる`), and personal critique (`に言わせれば`) is one of the single highest-value reading skills on the JLPT N1. Notice also how `ものとして` acts as a practical planning tool in workplace meetings and emergency drills: by treating a scenario as already true (`すでに承認されたものとして`, 'assuming it has already been approved'), teams can prepare concrete next steps without waiting for every signature. Meanwhile, `ものと思われる` and `ものと見られる` let reporters and researchers project trends responsibly—weather forecasts, economic shifts, and technical investigations—without overstating certainty. Once you hear these three voices clearly, contracts, broadcasts, and opinion columns all open up at once—and you will never again confuse a binding legal rule (`ものとする`) with a cautious journalistic forecast (`ものと見られる`) or a candid personal critique (`私に言わせれば`), even in the densest JLPT N1 reading passages and real-world contracts.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three Voices of N1 Japanese",
            body: "• **Contract / Rule** → `〜ものとする` ('shall be') & `〜ものとして` ('assuming that')\n• **News / Encyclopedia** → `〜ものと思われる / ものと見られる` & `〜とされる`\n• **Blunt / Expert Opinion** → `Person + に言わせれば` ('if you ask X')",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "ものとする",
        reading: "ものとする",
        meaning: "shall be / is hereby stipulated that (legal/formal)",
        note: "Verb plain + ものとする; used in rules, contracts, and bylaws.",
      },
      {
        word: "ものとして",
        reading: "ものとして",
        meaning: "assuming that / on the understanding that",
        note: "Sets a hypothetical or official working assumption.",
      },
      {
        word: "ものと思われる",
        reading: "ものとおもわれる",
        meaning: "it is believed / expected that (formal, objective)",
        note: "Newsroom sibling: ものと見られる.",
      },
      {
        word: "とされる",
        reading: "とされる",
        meaning: "is regarded as / is said to be / is considered",
        note: "Also とされている; staple of encyclopedias and essays.",
      },
      {
        word: "に言わせれば",
        reading: "にいわせれば",
        meaning: "if you ask X / from X's point of view",
        note: "Introduces a candid, critical, or expert opinion.",
      },
      {
        word: "規約",
        reading: "きやく",
        meaning: "regulations / terms / bylaws",
        note: "Classic subject of 〜ものとする.",
      },
      {
        word: "上陸",
        reading: "じょうりく",
        meaning: "making landfall / landing",
        note: "Frequent weather-news partner of ものと見られる.",
      },
      {
        word: "非常食",
        reading: "ひじょうしょく",
        meaning: "emergency food / rations",
        note: "Useful everyday disaster-prep vocabulary.",
      },
    ],
    miniChecks: [
      {
        id: "n1-194-check-1",
        prompt: "Fill in the blank: 本規則は来月一日から施行する（　）。",
        choices: ["ものとする", "に言わせれば", "ときたら", "としたことが"],
        answerIndex: 0,
        explanation:
          "**`ものとする`** is the formal legal/policy ending meaning **'shall be / is hereby stipulated'**.",
      },
      {
        id: "n1-194-check-2",
        prompt: "Fill in the blank: 事故の原因は運転手の不注意による（　）。",
        choices: ["ものと見られる", "に言わせれば", "ものとして", "ときたら"],
        answerIndex: 0,
        explanation: "**`ものと見られる`** expresses **objective newsroom analysis** ('is believed to be due to...').",
      },
      {
        id: "n1-194-check-3",
        prompt: "Fill in the blank: この城は戦国時代に築かれた（　）。",
        choices: ["とされている", "ものとする", "に言わせれば", "をもちまして"],
        answerIndex: 0,
        explanation: "**`とされている`** (or `とされる`) means **'is said to be / is historically regarded as'**.",
      },
      {
        id: "n1-194-check-4",
        prompt: "What nuance does 「私に言わせれば、その計画は甘すぎる」 carry?",
        choices: [
          "An official contract clause",
          "A candid, critical personal opinion ('if you ask me, that plan is too naive')",
          "A historical consensus from an encyclopedia",
          "A polite ceremonial closing",
        ],
        answerIndex: 1,
        explanation: "**`私に言わせれば`** introduces a **blunt, personal, often critical viewpoint**.",
      },
    ],
    takeaway:
      "Read contracts, news, and sharp opinions like a native: **`ものとする / ものとして`** for official rules and assumptions, **`ものと思われる / ものと見られる / とされる`** for objective consensus, and **`に言わせれば`** for candid personal or expert takes.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ものとする, ものと見られる, and とされる",
        reason: "Spot the difference between legal stipulations and journalistic consensus at a glance.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N1 legal & news vocabulary (規約・施行・上陸)",
        reason: "Reinforce the formal nouns that appear in contracts and broadcasts.",
      },
    ],
  },

  "escalation-waoroka-todomarazu": {
    slug: "escalation-waoroka-todomarazu",
    hook: {
      setting:
        "Thursday evening; Leo is surviving the busiest week of the year with zero free time and three deadlines",
      text: "When a week gets truly hectic, Leo doesn't have time for hobbies, **let alone** a full night's sleep (`趣味はおろか`). And that kind of crunch isn't limited to Tokyo (`東京に限ったことではない`)—it stretches **beyond** Japan to offices worldwide (`日本にとどまらず`). Add **`もさることながら`** ('not only A, even more B') and **`でもあり〜でもある`** ('both A and B'), and you have N1's sharpest escalation toolkit.",
    },
    sections: [
      {
        id: "n1-195-waoroka",
        heading: "1. 〜はおろか — 'Let Alone / Needless to Say'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to dramatize how extreme a situation is by saying **'forget about A—not even basic B is possible!'**, N1 gives you **`Noun + はおろか`** (`はおろか`, also **`どころか`**'s more formal, written cousin). The structure is always **`A はおろか B も〜ない / さえ〜ない`**: `今週は忙しすぎて、趣味はおろか睡眠時間さえ確保できない` ('This week is so busy that I can't secure sleep, let alone hobbies!').",
              "Watch the direction of escalation carefully! **A** is the higher, harder, or more luxurious thing (`海外旅行`, `漢字`, `趣味`), and **B** is the basic, minimum thing (`国内旅行`, `ひらがな`, `睡眠`) that you *also* cannot do. Saying `ひらがなはおろか漢字も書けない` would be backwards—always put the bigger/harder item *before* `はおろか`, and the shockingly basic item *after* it!",
            ],
          },
          {
            type: "examples",
            title: "Dramatic 'let alone': 〜はおろか",
            items: [
              {
                jp: "あまりの忙しさに、昼食はおろか水を飲む時間さえなかった。",
                markup:
                  "あまりの{忙|いそが}しさに、{昼食|ちゅうしょく}はおろか{水|みず}を{飲|の}む{時間|じかん}さえなかった。",
                en: "I was so insanely busy that I didn't even have time to drink water, let alone eat lunch.",
                literal: "Due to excessive busyness, lunch needless-to-say, even time to drink water was not.",
              },
              {
                jp: "その地域では、携帯電話はおろか電気も通っていない場所がある。",
                markup:
                  "その{地域|ちいき}では、{携帯電話|けいたいでんわ}はおろか{電気|でんき}も{通|とお}っていない{場所|ばしょ}がある。",
                en: "In that region, there are places without even electricity, let alone cell phone service.",
                literal:
                  "In that region, mobile phones needless-to-say, there are places where even electricity doesn't pass.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-195-todomarazu-kagitta",
        heading: "2. 〜にとどまらず & 〜に限ったことではない — 'Not Limited To'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next, meet two formal ways to widen the camera lens from a small scope to a huge one:",
              "**`Noun + にとどまらず`** (`にとどまらず`, literally 'not stopping at X') means **'not limited to X (expanding even further to Y)'**: `そのアニメの人気は日本にとどまらず、世界中に広がっている` ('That anime's popularity is not limited to Japan—it is spreading worldwide'). It is sleek, upbeat, and a staple of business reports and journalism.",
              "**`Noun + に限ったことではない`** (`にかぎったことではない`) means **'is not limited to X / is not unique to X alone'**. It is the classic essay phrase for showing that a problem or trend is universal: `少子高齢化は日本に限ったことではない` ('An aging population with a low birthrate is not unique to Japan'). Notice that `にとどまらず` sits mid-sentence to expand *forward* to Y, whereas `に限ったことではない` usually closes a sentence to broaden perspective.",
            ],
          },
          {
            type: "examples",
            title: "Widening the lens: 〜にとどまらず & 〜に限ったことではない",
            items: [
              {
                jp: "彼の活躍は音楽の分野にとどまらず、映画や執筆活動にも及んでいる。",
                markup:
                  "{彼|かれ}の{活躍|かつやく}は{音楽|おんがく}の{分野|ぶんや}にとどまらず、{映画|えいが}や{執筆活動|しっぴつかつどう}にも{及|およ}んでいる。",
                en: "His work is not limited to the field of music; it extends to film and writing as well.",
                literal: "His activity, not stopping at the field of music, extends to film and writing too.",
              },
              {
                jp: "働き方を見直す動きは、大企業に限ったことではない。",
                markup:
                  "{働|はたら}き{方|かた}を{見直|みなお}す{動|うご}きは、{大企業|だいきぎょう}に{限|かぎ}ったことではない。",
                en: "The movement to rethink work styles is not limited to large corporations.",
                literal: "The movement to review work styles is not a thing limited to big companies.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Crunch-Week Pep Talk",
            location: "Kenji-san's café, Thursday 8:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、今週は残業続きで、趣味はおろかゆっくりお風呂に入る時間もないですよ……",
                markup:
                  "{健司|けんじ}さん、{今週|こんしゅう}は{残業続|ざんぎょうつづ}きで、{趣味|しゅみ}はおろかゆっくりお{風呂|ふろ}に{入|はい}る{時間|じかん}もないですよ……",
                en: "Kenji-san, with all the overtime this week, I haven't even had time for a relaxing bath, let alone hobbies...",
              },
              {
                speaker: "Kenji-san",
                jp: "お疲れさまだね。年度末の忙しさはレオ君の会社に限ったことではないけど、体は大事にしないと。",
                markup:
                  "お{疲|つか}れさまだね。{年度末|ねんどまつ}の{忙|いそが}しさはレオ{君|くん}の{会社|かいしゃ}に{限|かぎ}ったことではないけど、{体|からだ}は{大事|だいじ}にしないと。",
                en: "You've worked hard. Year-end crunch isn't unique to your company, of course, yet you still have to take care of your health.",
              },
              {
                speaker: "Mika",
                jp: "そうだよ！健司さんのコーヒーは味もさることながら、この落ち着いた空間が最高の癒やしだよね。",
                markup:
                  "そうだよ！{健司|けんじ}さんのコーヒーは{味|あじ}もさることながら、この{落|お}ち{着|つ}いた{空間|くうかん}が{最高|さいこう}の{癒|い}やしだよね。",
                en: "Exactly! Not only is Kenji-san's coffee delicious, this calm space is even more of an ultimate sanctuary.",
              },
              {
                speaker: "Leo",
                jp: "本当に。ここはカフェでもあり、僕たちの秘密基地でもありますね。",
                markup: "{本当|ほんとう}に。ここはカフェでもあり、{僕|ぼく}たちの{秘密基地|ひみつきち}でもありますね。",
                en: "Truly. This place is both a café and our secret hideout.",
              },
            ],
            punchline: "A hot cup of coffee cures overtime faster than any productivity app.",
          },
        ],
      },
      {
        id: "n1-195-mosarukotonagara-demoari",
        heading: "3. 〜もさることながら & 〜でもあり〜でもある — 'Not Only A, Even More B' & Dual Identity",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to praise or acknowledge point A **while elevating point B as even more impressive or important**, N1 gives you the wonderfully polished **`Noun + もさることながら`**: **'not only A (which goes without saying), but even more so B!'**. For example: `この旅館は料理もさることながら、スタッフの細やかな気配りが素晴らしい` ('Not only is the food at this ryokan great, the staff's attentive hospitality is even more wonderful!').",
              "Finally, **`A でもあり B でもある`** (literally 'is A and is also B') expresses **paired dual identity or two equal roles** in crisp, balanced prose: `彼女は優れた研究者でもあり、熱心な教育者でもある` ('She is both an outstanding researcher and a passionate educator'). Notice how clean and rhythmic it sounds in biographies, introductions, and essays.",
            ],
          },
          {
            type: "examples",
            title: "Elevating B (もさることながら) & paired roles (でもあり〜でもある)",
            items: [
              {
                jp: "あの選手は技術もさることながら、どんな逆境にも負けない精神力が魅力だ。",
                markup:
                  "あの{選手|せんしゅ}は{技術|ぎじゅつ}もさることながら、どんな{逆境|ぎゃっきょう}にも{負|ま}けない{精神力|せいしんりょく}が{魅力|みりょく}だ。",
                en: "Not only is that athlete's technique impressive, their mental toughness against any adversity is even more captivating.",
                literal:
                  "That athlete, technique also needless-to-say, mental strength not losing to any adversity is charming.",
              },
              {
                jp: "この図書館は地域の学びの場でもあり、世代を超えた交流の拠点でもある。",
                markup:
                  "この{図書館|としょかん}は{地域|ちいき}の{学|まな}びの{場|ば}でもあり、{世代|せだい}を{超|こ}えた{交流|こうりゅう}の{拠点|きょてん}でもある。",
                en: "This library is both a local place of learning and a hub for cross-generational exchange.",
                literal: "This library is a local learning place too, and is a cross-generational exchange hub too.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Reverse the Order of 〜はおろか!",
            wrong: {
              jp: "忙しくて、水を飲む時間はおろか昼食も食べられなかった。",
              markup:
                "{忙|いそが}しくて、{水|みず}を{飲|の}む{時間|じかん}はおろか{昼食|ちゅうしょく}も{食|た}べられなかった。",
              literal: "I couldn't even eat lunch, let alone drink water (backwards scale!).",
            },
            right: {
              jp: "忙しくて、昼食はおろか水を飲む時間さえなかった。",
              markup: "{忙|いそが}しくて、{昼食|ちゅうしょく}はおろか{水|みず}を{飲|の}む{時間|じかん}さえなかった。",
              en: "I was so busy I didn't even have time to drink water, let alone eat lunch.",
            },
            explanation:
              "With **`A はおろか B も〜ない`**, always put the **bigger/harder item (A)** *before* `はおろか`, and the **smaller/more basic item (B)** *after* it!",
          },
          {
            type: "scene",
            title: "Mochi's Dual Identity",
            location: "Kenji-san's café, closing time",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "それにしても、もちの人気はうちの商店街にとどまらず、SNSで海外まで広がってるらしいよ。",
                markup:
                  "それにしても、もちの{人気|にんき}はうちの{商店街|しょうてんがい}にとどまらず、SNSで{海外|かいがい}まで{広|ひろ}がってるらしいよ。",
                en: "Even so, I heard Mochi's popularity isn't limited to our shopping street—it's spreading overseas on social media!",
              },
              {
                speaker: "Leo",
                jp: "ええっ、本当ですか！？かわいさもさることながら、あの堂々とした貫禄がウケてるんでしょうね。",
                markup:
                  "ええっ、{本当|ほんとう}ですか！？かわいさもさることながら、あの{堂々|どうどう}とした{貫禄|かんろく}がウケてるんでしょうね。",
                en: "Whoa, really?! Not only is he cute, that dignified boss-like presence is probably what's winning everyone over.",
              },
              {
                speaker: "Mika",
                jp: "もちはレオの相棒でもあり、この店の広報部長でもあるからね！",
                markup:
                  "もちはレオの{相棒|あいぼう}でもあり、この{店|みせ}の{広報部長|こうほうぶちょう}でもあるからね！",
                en: "After all, Mochi is both Leo's partner and this café's head of PR!",
              },
            ],
            punchline: "Mochi's job title just outranked Leo's.",
          },
        ],
      },
      {
        id: "n1-195-comparison",
        heading: "4. Escalation & Scope Expansion at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every expression in this lesson helps you **scale up an argument** with N1 elegance. **`〜はおろか`** scales *downward* to a shockingly basic missing item ('not even B, let alone A'). **`〜にとどまらず`** and **`〜に限ったことではない`** scale *outward* beyond a narrow boundary ('not stopping at X', 'not unique to X').",
              "Meanwhile, **`〜もさることながら`** scales *upward* from a good point A to an even stronger point B, and **`〜でもあり〜でもある`** balances two equal roles side by side. Keep those five directional arrows in mind, and you will write and read N1 essays with effortless flow. Watch especially for how JLPT N1 test writers pair `はおろか` with negative endings (`〜さえ〜ない`, `〜もできない`) to create dramatic contrast, whereas `にとどまらず` almost always leads into a broader positive or neutral expansion (`国内にとどまらず世界中で`, `若者にとどまらず幅広い世代に`). Likewise, `もさることながら` is a favorite in book reviews, travel essays, and restaurant critiques because it lets the writer compliment one obvious strength while saving their highest praise for the second half of the sentence. Once you recognize these five escalation patterns on sight, long N1 sentences stop feeling dense and start reading with crystal-clear rhetorical rhythm. A fun way to internalize them is to describe your own week using all five: what you had no time for (`はおろか`), how far a favorite hobby reaches (`にとどまらず`), what isn't unique to your city (`に限ったことではない`), what you admire most about a favorite café (`もさることながら`), and the two roles your favorite spot plays (`でもあり〜でもある`). You will also notice how `にとどまらず` and `に限ったことではない` often work as a one-two punch in N1 essays: the first paragraph broadens a local trend outward (`東京にとどまらず全国へ`), and the concluding paragraph reminds the reader that the challenge is universal (`日本に限ったことではない`). Meanwhile, `はおろか` remains your sharpest tool for dramatic emphasis whenever reality falls far below even the most basic expectations, turning an ordinary complaint into vivid, memorable Japanese. Pair that with `でもあり〜でもある` whenever you want to present two complementary sides of a person, place, or institution with balanced N1 poise—and you will have all five escalation patterns working effortlessly together.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Directional Map for N1 Escalation",
            body: "• **Not even basic B, let alone A** → `A はおろか B さえ〜ない`\n• **Expanding beyond A to B** → `A にとどまらず B も`\n• **Not unique to A alone** → `A に限ったことではない`\n• **Not only A, even more B** → `A もさることながら B`\n• **Balanced dual identity** → `A でもあり B でもある`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "はおろか",
        reading: "はおろか",
        meaning: "let alone / needless to say",
        note: "A はおろか B さえ〜ない; A is the larger/harder item, B is basic.",
      },
      {
        word: "にとどまらず",
        reading: "にとどまらず",
        meaning: "not limited to / going beyond",
        note: "Noun + にとどまらず; expands scope outward to a larger group.",
      },
      {
        word: "に限ったことではない",
        reading: "にかぎったことではない",
        meaning: "is not limited to / is not unique to",
        note: "Sentence-ending pattern broadening an issue beyond one example.",
      },
      {
        word: "もさることながら",
        reading: "もさることながら",
        meaning: "not only A, but even more so B",
        note: "Formal praise or analysis elevating point B above A.",
      },
      {
        word: "でもあり〜でもある",
        reading: "でもあり〜でもある",
        meaning: "is both A and B",
        note: "Balanced formal way to express dual identity or roles.",
      },
      {
        word: "逆境",
        reading: "ぎゃっきょう",
        meaning: "adversity / hardship",
        note: "High-frequency N1 essay noun.",
      },
      {
        word: "執筆",
        reading: "しっぴつ",
        meaning: "writing (an article, book, or manuscript)",
        note: "Formal counterpart of 書く (執筆活動).",
      },
      {
        word: "貫禄",
        reading: "かんろく",
        meaning: "dignity / commanding presence",
        note: "Great expressive noun for leaders—and dignified cats.",
      },
    ],
    miniChecks: [
      {
        id: "n1-195-check-1",
        prompt: "Fill in the blank: 彼は漢字（　）、ひらがなさえまだ読めない。",
        choices: ["はおろか", "にとどまらず", "もさることながら", "に限ったことではない"],
        answerIndex: 0,
        explanation:
          "**`はおろか`** means **'let alone'** (`漢字はおろか、ひらがなさえ読めない`, 'can't even read hiragana, let alone kanji').",
      },
      {
        id: "n1-195-check-2",
        prompt: "Fill in the blank: この作品は国内（　）、海外でも高い評価を受けている。",
        choices: ["はおろか", "にとどまらず", "に限ったことではない", "としたことが"],
        answerIndex: 1,
        explanation: "**`国内にとどまらず`** means **'not limited to domestically (extending overseas too)'**.",
      },
      {
        id: "n1-195-check-3",
        prompt: "Fill in the blank: このレストランは味（　）、窓から見える夜景が絶品だ。",
        choices: ["はおろか", "もさることながら", "に限ったことではない", "にとどまらず"],
        answerIndex: 1,
        explanation:
          "**`味もさることながら`** means **'not only is the taste great, the night view is even more amazing'**.",
      },
      {
        id: "n1-195-check-4",
        prompt: "Which sentence uses 〜に限ったことではない naturally?",
        choices: [
          "スマホ依存の問題は、若者に限ったことではない。",
          "スマホ依存の問題は、若者に限ったことではないので海外にもある。",
          "彼は日本語に限ったことではない、英語も話せる。",
          "昼食に限ったことではない、水さえ飲めない。",
        ],
        answerIndex: 0,
        explanation:
          "**`若者に限ったことではない`** naturally closes a sentence to state that an issue is **not unique to one group**.",
      },
    ],
    takeaway:
      "Scale your Japanese arguments with N1 precision: **`はおろか`** for 'let alone', **`にとどまらず`** and **`に限ったことではない`** for widening scope, **`もさることながら`** for 'not only A, even more B', and **`でもあり〜でもある`** for balanced dual identity.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast はおろか, にとどまらず, and もさることながら",
        reason: "Practice spotting escalation direction in N1 reading passages.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review N1 essay nouns (逆境・執筆・貫禄)",
        reason: "Pair these formal nouns with escalation grammar for natural prose.",
      },
    ],
  },

  "totality-kotogotoku-mamire": {
    slug: "totality-kotogotoku-mamire",
    hook: {
      setting:
        "A glowing summer festival evening; every single lantern in town is lit, and Leo is covered head-to-toe in takoyaki flour",
      text: "Sometimes 'some' or 'many' just isn't enough—you need **100% totality**. A whole town uniting for the summer festival (`町ぐるみ`), where **every single lantern** glows (`提灯という提灯`), and a day of **nothing but good luck** (`いいことずくめ`)—right after Leo gets **completely covered in flour** (`粉まみれ`) at the takoyaki stall, while every single plan (`ことごとく`) takes a hilarious turn. Let's master N1's five totality and saturation patterns.",
    },
    sections: [
      {
        id: "n1-196-toiu-kotogotoku",
        heading: "1. [N] という [N] & ことごとく — 'Every Single One Without Exception'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to paint a vivid, sweeping image of **every single X without a single exception**, N1 repeats the noun around `という`: **`[Noun] という [Noun]`**. Picture a summer night: `商店街の提灯という提灯に明かりが灯った` ('Every single lantern along the shopping street lit up!'). Or a rainy rush hour: `駅という駅が人で溢れかえっていた` ('Every single station was overflowing with people!'). Compared to plain `すべての`, **`[N] という [N]`** feels visual, dramatic, and cinematic.",
              "Right beside it sits the formal adverb **`ことごとく`** (`悉く`), meaning **'completely / every single one / without exception'**. It is especially dramatic when describing a **clean sweep**—whether of failures (`計画がことごとく失敗した`, 'every single plan failed') or rejections (`提案がことごとく却下された`, 'every single proposal was rejected').",
            ],
          },
          {
            type: "examples",
            title: "Sweeping totality: [N] という [N] & ことごとく",
            items: [
              {
                jp: "祭りの夜、通りの提灯という提灯が一斉にともされた。",
                markup:
                  "{祭|まつ}りの{夜|よる}、{通|とお}りの{提灯|ちょうちん}という{提灯|ちょうちん}が{一斉|いっせい}にともされた。",
                en: "On festival night, every single lantern along the street was lit all at once.",
                literal: "On festival night, lantern-called-lantern of the street were lit simultaneously.",
              },
              {
                jp: "せっかく立てた予想は、ことごとく外れてしまった。",
                markup: "せっかく{立|た}てた{予想|よそう}は、ことごとく{外|はず}れてしまった。",
                en: "Every single prediction I had painstakingly made turned out completely wrong.",
                literal: "The predictions I took trouble to make missed completely without exception.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-196-gurumi",
        heading: "2. 〜ぐるみ — 'Whole Group Together' (Family, Town, Company)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an **entire organization, family, or community acts together as one unit**, attach **`〜ぐるみ`** (`ぐるみ`) directly to the group noun: **`家族ぐるみ`** ('the whole family together'), **`町ぐるみ`** ('town-wide / the whole town together'), **`会社ぐるみ`** ('company-wide / the whole company involved').",
              "Notice that **`〜ぐるみ`** works for both **heartwarming community unity** (`町ぐるみで祭りを盛り上げる`, 'the whole town unites to liven up the festival'; `家族ぐるみの付き合い`, 'a friendship between entire families') and **serious institutional scandals** (`会社ぐるみの不正`, 'company-wide fraud'). Either way, it means **nobody in the group was left out**—everyone was in it together!",
            ],
          },
          {
            type: "examples",
            title: "All together as one: 〜ぐるみ",
            items: [
              {
                jp: "この地域では、毎年夏に町ぐるみで伝統的な盆踊りを開催している。",
                markup:
                  "この{地域|ちいき}では、{毎年夏|まいとしなつ}に{町|まち}ぐるみで{伝統的|でんとうてき}な{盆踊|ぼんおど}りを{開催|かいさい}している。",
                en: "In this area, the whole town comes together every summer to hold a traditional Bon Odori dance.",
                literal: "In this area, every summer with the whole town together, they hold traditional Bon Odori.",
              },
              {
                jp: "佐藤さんとは、もう十年以上も家族ぐるみの付き合いをしている。",
                markup:
                  "{佐藤|さとう}さんとは、もう{十年以上|じゅうねんいじょう}も{家族|かぞく}ぐるみの{付|つ}き{合|あ}いをしている。",
                en: "Our whole family has been close friends with Sato-san's family for over ten years now.",
                literal: "With Sato-san, for over ten years we have whole-family-together socializing.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Takoyaki Flour Incident",
            location: "Summer festival shopping street, Saturday 6:30 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、すごいね！商店街の提灯という提灯が全部ついてて、めちゃくちゃ綺麗！",
                markup:
                  "わあ、すごいね！{商店街|しょうてんがい}の{提灯|ちょうちん}という{提灯|ちょうちん}が{全部|ぜんぶ}ついてて、めちゃくちゃ{綺麗|きれい}！",
                en: "Whoa, amazing! Every single lantern on the shopping street is lit up—it's so gorgeous!",
              },
              {
                speaker: "Kenji-san",
                jp: "今年は町ぐるみで準備したからね。おっ、レオ君、たこ焼き屋の手伝いお疲れさま……って、すごい姿だね！？",
                markup:
                  "{今年|ことし}は{町|まち}ぐるみで{準備|じゅんび}したからね。おっ、レオ{君|くん}、たこ{焼|や}き{屋|や}の{手伝|てつだ}いお{疲|つか}れさま……って、すごい{姿|すがた}だね！？",
                en: "The whole town prepared for it together this year. Oh, Leo, nice job helping at the takoyaki stall... wait, look at the state of you?!",
              },
              {
                speaker: "Leo",
                jp: "あはは、粉の袋を開けた拍子に、頭からつま先まで粉まみれになっちゃいました！",
                markup:
                  "あはは、{粉|こな}の{袋|ふくろ}を{開|あ}けた{拍子|ひょうし}に、{頭|あたま}からつま{先|さき}まで{粉|こな}まみれになっちゃいました！",
                en: "Haha, the moment I opened the flour bag, I ended up covered in flour from head to toe!",
              },
              {
                speaker: "Mika",
                jp: "でもお礼にたこ焼き三パックももらえたんでしょ？今日はいいことずくめだね！",
                markup:
                  "でもお{礼|れい}にたこ{焼|や}き{三|さん}パックももらえたんでしょ？{今日|きょう}はいいことずくめだね！",
                en: "Still, you got three packs of takoyaki as a thank-you, right? Today is nothing but good luck!",
              },
            ],
            punchline: "Being 粉まみれ is a small price to pay for three free packs of takoyaki.",
          },
        ],
      },
      {
        id: "n1-196-zukume-mamire",
        heading: "3. 〜ずくめ & 〜まみれ — 'Nothing But' vs. 'Physically Smeared / Covered In'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Wrap up with a classic JLPT N1 suffix pair that learners love to mix up: **`〜ずくめ`** (`ずくめ`) and **`〜まみれ`** (`まみれ`). Both attach directly to a **Noun** and mean 'completely full of X', yet their imagery is worlds apart!",
              "**`Noun + ずくめ`** means **'nothing but X / completely X from top to bottom'**. It is used for **colors/outfits** (`黒ずくめの男`, 'a man dressed entirely in black'), **abstract good/bad streaks** (`いいことずくめ`, 'nothing but good things'; `結構ずくめ`, 'all wonderful'), and **menus/themes** (`カニずくめのコース`, 'an all-crab course meal').",
              "**`Noun + まみれ`** means **'physically smeared, coated, or covered all over in X'**—and it is strictly for **messy, physical substances** (or vivid metaphors of mess): **`泥まみれ`** ('covered in mud'), **`汗まみれ`** ('drenched in sweat'), **`血まみれ`** ('covered in blood'), **`粉まみれ`** ('covered in flour'), **`ほこりまみれ`** ('covered in dust'), and **`借金まみれ`** ('buried in debt'). You can never say `いいことまみれ` or `黒まみれ`—if it doesn't stick to your skin or clothes like mud, flour, or sweat, use `ずくめ` or `だらけ` instead!",
            ],
          },
          {
            type: "examples",
            title: "Nothing but (ずくめ) vs. covered in (まみれ)",
            items: [
              {
                jp: "昇進も決まり、新しい家も見つかって、今年は本当にいいことずくめだ。",
                markup:
                  "{昇進|しょうしん}も{決|き}まり、{新|あたら}しい{家|いえ}も{見|み}つかって、{今年|ことし}は{本当|ほんとう}にいいことずくめだ。",
                en: "My promotion came through and I found a new house—this year has truly been nothing but good things!",
                literal: "Promotion decided and new house found, this year is truly good-things-only.",
              },
              {
                jp: "雨の中でサッカーをして、子どもたちは全員泥まみれになって帰ってきた。",
                markup:
                  "{雨|あめ}の{中|なか}でサッカーをして、{子|こ}どもたちは{全員|ぜんいん}{泥|どろ}まみれになって{帰|かえ}ってきた。",
                en: "Having played soccer in the rain, all the kids came home covered in mud.",
                literal: "Playing soccer in the rain, all the children returned becoming smeared in mud.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜まみれ for Clean, Abstract, or Happy Things!",
            wrong: {
              jp: "今日はプレゼントをもらって、幸せまみれの一日だった。",
              markup: "{今日|きょう}はプレゼントをもらって、{幸|しあわ}せまみれの{一日|いちにち}だった。",
              literal: "Today I got presents and had a day smeared in happiness (ungrammatical!).",
            },
            right: {
              jp: "今日はプレゼントをもらって、いいことずくめの一日だった。",
              markup: "{今日|きょう}はプレゼントをもらって、いいことずくめの{一日|いちにち}だった。",
              en: "Today I got presents and had a day full of nothing but good things.",
            },
            explanation:
              "**`〜まみれ`** is strictly for **messy physical coatings** (`泥`, `汗`, `粉`, `ほこり`, `油`) or burying burdens (`借金まみれ`). For happy streaks, outfits, or themed menus, use **`〜ずくめ`**!",
          },
          {
            type: "scene",
            title: "All-Black Ninja Cat",
            location: "Walking home from the festival, Saturday 8:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわ、今日の祭り、射的もくじ引きもことごとく外れたけど、すごく楽しかったね！",
                markup:
                  "うわ、{今日|きょう}の{祭|まつ}り、{射的|しゃてき}もくじ{引|び}きもことごとく{外|はず}れたけど、すごく{楽|たの}しかったね！",
                en: "Whoa, I missed every single shot at the shooting gallery and lottery today, yet it was so much fun!",
              },
              {
                speaker: "Mika",
                jp: "あ、見て！あそこに黒ずくめの服を着た人が——あ、違った、ただの大きな黒猫だった！",
                markup:
                  "あ、{見|み}て！あそこに{黒|くろ}ずくめの{服|ふく}を{着|き}た{人|ひと}が——あ、{違|ちが}った、ただの{大|おお}きな{黒猫|くろねこ}だった！",
                en: "Oh, look! Over there, a person dressed all in black—oh, never mind, it's just a huge black cat!",
              },
              {
                speaker: "Leo",
                jp: "あはは、汗まみれで歩いたから、帰ったらすぐシャワー浴びてたこ焼き食べよう！",
                markup:
                  "あはは、{汗|あせ}まみれで{歩|ある}いたから、{帰|かえ}ったらすぐシャワー{浴|あ}びてたこ{焼|や}き{食|た}べよう！",
                en: "Haha, we walked around drenched in sweat, so let's shower as soon as we get home and eat that takoyaki!",
              },
            ],
            punchline: "Nothing caps off a summer festival like 町ぐるみ energy and free takoyaki.",
          },
        ],
      },
      {
        id: "n1-196-comparison",
        heading: "4. Five Ways to Express 100% Totality",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Each of these five N1 patterns expresses **completeness**, yet each attaches to a completely different kind of noun. **`[N] という [N]`** sweeps across **every single individual item** (`家という家`, `提灯という提灯`). **`ことごとく`** is an **adverb** meaning 'every single one without exception' (often for failures or clean sweeps).",
              "**`〜ぐるみ`** wraps an **entire social group** together (`町ぐるみ`, `家族ぐるみ`, `会社ぐるみ`). **`〜ずくめ`** means **'nothing but X'** (outfits, streaks, themed menus), and **`〜まみれ`** means **'physically smeared/covered in messy X'** (`泥まみれ`, `汗まみれ`, `粉まみれ`). Match the noun type, and every JLPT N1 totality question is an instant point. Notice also how `まみれ` differs from N2's `だらけ`: while `だらけ` works for both physical clutter (`ごみだらけ`) and abstract mistakes (`間違いだらけ`), **`まみれ`** is strictly reserved for sticky, powdery, or liquid coatings that cover a surface completely—mud, sweat, blood, flour, dust, or oil—plus the vivid idiom `借金まみれ` ('buried in debt'). Meanwhile, `[N] という [N]` and `ことごとく` give your storytelling cinematic sweep, turning an ordinary 'all' into an unforgettable image of total unity, total triumph, or total disaster. Whenever you see a JLPT N1 question testing totality suffixes, run a quick two-second filter: is it a **group** (`ぐるみ`), a **theme/color/streak** (`ずくめ`), or a **messy coating** (`まみれ`)? That single check makes every totality item on the exam feel effortless. In real Japanese media, you will spot `町ぐるみ` and `家族ぐるみ` in heartwarming local features, `会社ぐるみ` in investigative journalism, `黒ずくめ` in mystery novels, `いいことずくめ` in New Year's greetings, and `泥まみれ` or `汗まみれ` in sports manga and summer festival stories—five vivid suffixes that pack an entire scene into just a few syllables. Keep listening and reading for them across Japanese festivals, news reports, and novels, and your sense of natural N1 imagery will sharpen immediately. Notice too how `ことごとく` pairs almost instinctively with verbs of failure, destruction, or total reversal (`ことごとく失敗した`, `ことごとく覆された`), giving formal writing a dramatic cadence that plain `全部` can never match. Meanwhile, `[N] という [N]` works best when you want the reader to visually scan an entire landscape—every single lantern, every single rooftop, every single station—in one sweeping camera pan. Mastering these five totality patterns lets you paint vivid, 100%-saturated scenes in both spoken stories and formal Japanese essays without ever repeating generic words like `全部` or `すべて` in your everyday writing and speech.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: 100% Totality",
            body: "• **Every single item** → `[N] という [N]`\n• **Completely / without exception (adverb)** → `ことごとく`\n• **Whole group together** → `Group Noun + ぐるみ` (町ぐるみ・家族ぐるみ)\n• **Nothing but X (outfits/streaks/menus)** → `Noun + ずくめ` (黒ずくめ・いいことずくめ)\n• **Physically smeared/covered in messy X** → `Substance Noun + まみれ` (泥まみれ・汗まみれ)",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "という",
        reading: "という",
        meaning: "every single... without exception ([N] という [N])",
        note: "Repeats the same noun: 提灯という提灯, 駅という駅.",
      },
      {
        word: "ことごとく",
        reading: "ことごとく",
        meaning: "completely / every single one / without exception",
        note: "Formal adverb; often paired with 失敗する, 外れる, 却下される.",
      },
      {
        word: "ぐるみ",
        reading: "ぐるみ",
        meaning: "whole group together (family/town/company-wide)",
        note: "町ぐるみ, 家族ぐるみ, 会社ぐるみ.",
      },
      {
        word: "ずくめ",
        reading: "ずくめ",
        meaning: "nothing but / entirely X",
        note: "黒ずくめ, いいことずくめ, カニずくめ.",
      },
      {
        word: "まみれ",
        reading: "まみれ",
        meaning: "physically smeared / covered all over in",
        note: "泥まみれ, 汗まみれ, 粉まみれ, ほこりまみれ.",
      },
      {
        word: "提灯",
        reading: "ちょうちん",
        meaning: "traditional paper lantern",
        note: "Iconic sight at Japanese summer festivals.",
      },
      {
        word: "一斉に",
        reading: "いっせいに",
        meaning: "all at once / simultaneously",
        note: "Great adverb to pair with [N] という [N].",
      },
      {
        word: "昇進",
        reading: "しょうしん",
        meaning: "promotion (at work)",
        note: "Common N1 workplace vocabulary.",
      },
    ],
    miniChecks: [
      {
        id: "n1-196-check-1",
        prompt: "Fill in the blank: 大雪の朝、街の（　）が真っ白に染まっていた。",
        choices: ["屋根という屋根", "屋根ぐるみ", "屋根ずくめ", "屋根まみれ"],
        answerIndex: 0,
        explanation: "**`屋根という屋根`** means **'every single roof without exception'**.",
      },
      {
        id: "n1-196-check-2",
        prompt: "Fill in the blank: あの村は（　）で観光振興に取り組んでいる。",
        choices: ["村まみれ", "村ずくめ", "村ぐるみ", "ことごとく"],
        answerIndex: 2,
        explanation: "**`村ぐるみ`** means **'the whole village together as one unit'**.",
      },
      {
        id: "n1-196-check-3",
        prompt: "Fill in the blank: 倉庫の奥から（　）になった古いアルバムが出てきた。",
        choices: ["ほこりずくめ", "ほこりまみれ", "ほこりぐるみ", "ほこりというほこり"],
        answerIndex: 1,
        explanation: "**`ほこりまみれ`** means **'physically covered all over in dust'**—classic `〜まみれ` usage.",
      },
      {
        id: "n1-196-check-4",
        prompt: "Which phrase means 'dressed completely in black'?",
        choices: ["黒まみれ", "黒ぐるみ", "黒ずくめ", "黒ことごとく"],
        answerIndex: 2,
        explanation:
          "**`黒ずくめ`** (`〜ずくめ`, 'nothing but') is the standard expression for being **dressed entirely in black**.",
      },
    ],
    takeaway:
      "Express 100% totality with N1 precision: **`[N] という [N]`** for every single item, **`ことごとく`** for 'without exception', **`〜ぐるみ`** for whole-group unity, **`〜ずくめ`** for 'nothing but', and **`〜まみれ`** for messy physical coatings.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast ぐるみ, ずくめ, and まみれ in context",
        reason: "Lock in which noun types pair with each N1 totality suffix.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice classic まみれ & ずくめ collocations",
        reason: "Drill 泥まみれ, 汗まみれ, 黒ずくめ, and いいことずくめ.",
      },
    ],
  },
};
