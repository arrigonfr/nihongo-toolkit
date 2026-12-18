// @ts-check

// Each passage is an original dialogue; each line pairs furigana markup with
// an English translation. Entries are published only when both passages exist.
/** @type {Record<string, Array<{title: string, lines: Array<{markup: string, en: string}>}>>} */
export const READING_PRACTICES = {
  "10-12": [
    {
      title: "はじめまして",
      lines: [
        { markup: "レオ：はじめまして。レオです。", en: "Leo: Nice to meet you. I'm Leo." },
        { markup: "みか：はじめまして。みかです。", en: "Mika: Nice to meet you. I'm Mika." },
        { markup: "レオ：みかさんは{学生|がくせい}ですか。", en: "Leo: Are you a student, Mika?" },
        { markup: "みか：いいえ、{学生|がくせい}ではありません。", en: "Mika: No, I'm not a student." },
      ],
    },
    {
      title: "コーヒー",
      lines: [
        { markup: "けんじ：コーヒーです。", en: "Kenji: Here's your coffee." },
        { markup: "レオ：ありがとうございます。", en: "Leo: Thank you." },
        { markup: "みか：レオさんのコーヒーです。", en: "Mika: It's your coffee, Leo." },
        { markup: "レオ：ありがとうございます！", en: "Leo: Thank you!" },
      ],
    },
  ],
  "13-14": [
    {
      title: "あさごはん",
      lines: [
        { markup: "みか：{朝|あさ}、{何|なに}を{食|た}べましたか。", en: "Mika: What did you eat in the morning?" },
        {
          markup: "レオ：パンを{食|た}べました。コーヒーは{飲|の}みませんでした。",
          en: "Leo: I ate bread. I didn't drink coffee.",
        },
        { markup: "みか：{今日|きょう}はお{茶|ちゃ}ですか。", en: "Mika: Is it tea today?" },
        { markup: "レオ：はい、お{茶|ちゃ}を{飲|の}みます。", en: "Leo: Yes, I'll drink tea." },
      ],
    },
    {
      title: "だれがきますか",
      lines: [
        { markup: "レオ：{今日|きょう}、だれが{来|き}ますか。", en: "Leo: Who is coming today?" },
        { markup: "みか：けんじさんが{来|き}ます。", en: "Mika: Kenji is coming." },
        { markup: "レオ：みかさんも{来|き}ますか。", en: "Leo: Are you coming too, Mika?" },
        { markup: "みか：はい、{行|い}きます。", en: "Mika: Yes, I'll come." },
      ],
    },
  ],
  "15-17": [
    {
      title: "おみせで",
      lines: [
        { markup: "レオ：すみません。それは{何|なん}ですか。", en: "Leo: Excuse me. What is that?" },
        { markup: "{店員|てんいん}：これはお{茶|ちゃ}です。", en: "Shop assistant: This is tea." },
        { markup: "レオ：どれがおいしいですか。", en: "Leo: Which one is good?" },
        { markup: "{店員|てんいん}：これがおすすめです。", en: "Shop assistant: I recommend this one." },
      ],
    },
    {
      title: "きょうのよてい",
      lines: [
        { markup: "みか：{今日|きょう}、どこかへ{行|い}きますか。", en: "Mika: Are you going somewhere today?" },
        { markup: "レオ：いいえ、どこにも{行|い}きません。", en: "Leo: No, I'm not going anywhere." },
        { markup: "みか：{何|なに}か{飲|の}みますか。", en: "Mika: Would you like something to drink?" },
        { markup: "レオ：はい、お{茶|ちゃ}をください。", en: "Leo: Yes, tea please." },
      ],
    },
  ],
  "18-19": [
    {
      title: "まちあわせ",
      lines: [
        { markup: "レオ：{何時|なんじ}に{会|あ}いますか。", en: "Leo: What time shall we meet?" },
        { markup: "みか：{四時|よじ}{半|はん}はどうですか。", en: "Mika: How about half past four?" },
        { markup: "レオ：はい、{駅|えき}で{会|あ}います。", en: "Leo: Yes, I'll meet you at the station." },
      ],
    },
    {
      title: "まいにち",
      lines: [
        { markup: "みか：いつ{日本語|にほんご}を{勉強|べんきょう}しますか。", en: "Mika: When do you study Japanese?" },
        {
          markup: "レオ：たいてい{夜|よる}、{三十分|さんじゅっぷん}{勉強|べんきょう}します。",
          en: "Leo: I usually study for thirty minutes at night.",
        },
        { markup: "みか：{毎日|まいにち}ですか。", en: "Mika: Every day?" },
        {
          markup: "レオ：はい、ときどき{朝|あさ}も{勉強|べんきょう}します。",
          en: "Leo: Yes, and sometimes I study in the morning too.",
        },
      ],
    },
  ],
  "20-21": [
    {
      title: "ねことへや",
      lines: [
        { markup: "みか：この{部屋|へや}は{静|しず}かですね。", en: "Mika: This room is quiet, isn't it?" },
        { markup: "レオ：はい。あの{猫|ねこ}も{静|しず}かです。", en: "Leo: Yes. That cat is quiet too." },
        { markup: "みか：でも、その{箱|はこ}は{小|ちい}さすぎます。", en: "Mika: But that box is too small." },
        {
          markup: "レオ：そうですね。{大|おお}きい{箱|はこ}にします。",
          en: "Leo: You're right. I'll choose a big box.",
        },
      ],
    },
    {
      title: "あついおちゃ",
      lines: [
        { markup: "レオ：このお{茶|ちゃ}は{熱|あつ}いです。", en: "Leo: This tea is hot." },
        { markup: "レオ：ゆっくり{飲|の}みます。", en: "Leo: I'll drink it slowly." },
        { markup: "レオ：あ、もう{冷|つめ}たくなりました。", en: "Leo: Oh, it's cold already." },
        { markup: "けんじ：ゆっくりすぎましたね。", en: "Kenji: That was too slow, wasn't it?" },
      ],
    },
  ],
  "22-25": [
    {
      title: "つくえのうえ",
      lines: [
        { markup: "レオ：{机|つくえ}の{上|うえ}に{何|なに}がありますか。", en: "Leo: What is on the desk?" },
        {
          markup: "みか：{本|ほん}やペンがあります。{猫|ねこ}もいますよ。",
          en: "Mika: There are books, pens and other things. There's a cat too.",
        },
        { markup: "レオ：ペンは{何本|なんぼん}ありますか。", en: "Leo: How many pens are there?" },
        { markup: "みか：{二本|にほん}あります。", en: "Mika: There are two." },
      ],
    },
    {
      title: "おちゃのちゅうもん",
      lines: [
        {
          markup: "レオ：お{茶|ちゃ}とコーヒーがありますか。",
          en: "Leo: Do you have tea and coffee?",
        },
        {
          markup: "けんじ：はい、お{茶|ちゃ}とコーヒーがあります。",
          en: "Kenji: Yes, we have tea and coffee.",
        },
        { markup: "レオ：お{茶|ちゃ}を{一|ひと}つください。", en: "Leo: One tea, please." },
        { markup: "けんじ：はい、お{茶|ちゃ}ですね。", en: "Kenji: Certainly, tea." },
      ],
    },
  ],
  "26-29": [
    {
      title: "あめのひ",
      lines: [
        { markup: "みか：{雨|あめ}が{降|ふ}っていますね。", en: "Mika: It's raining, isn't it?" },
        { markup: "レオ：はい。{傘|かさ}を{持|も}ってきましたか。", en: "Leo: Yes. Did you bring an umbrella?" },
        { markup: "みか：いいえ、{持|も}ってきませんでした。", en: "Mika: No, I didn't bring one." },
        { markup: "レオ：この{傘|かさ}を{使|つか}ってください。", en: "Leo: Please use this umbrella." },
      ],
    },
    {
      title: "じゅんび",
      lines: [
        {
          markup: "けんじ：テーブルの{上|うえ}にメニューが{置|お}いてあります。",
          en: "Kenji: A menu has been placed on the table.",
        },
        { markup: "レオ：もう{注文|ちゅうもん}してもいいですか。", en: "Leo: May I order now?" },
        {
          markup: "けんじ：はい。あわてないで{選|えら}んでください。",
          en: "Kenji: Yes. Please choose without rushing.",
        },
      ],
    },
  ],
  "30-32": [
    {
      title: "しゅうまつ",
      lines: [
        {
          markup: "みか：{週末|しゅうまつ}は{何|なに}をしたいですか。",
          en: "Mika: What would you like to do this weekend?",
        },
        {
          markup: "レオ：{公園|こうえん}へ{写真|しゃしん}を{撮|と}りに{行|い}きたいです。",
          en: "Leo: I'd like to go to the park to take photos.",
        },
        { markup: "みか：{写真|しゃしん}を{撮|と}るのが{好|す}きですか。", en: "Mika: Do you like taking photos?" },
        {
          markup: "レオ：はい。でも、まだ{上手|じょうず}ではありません。",
          en: "Leo: Yes, but I'm not good at it yet.",
        },
      ],
    },
    {
      title: "おんがく",
      lines: [
        {
          markup: "レオ：{音楽|おんがく}を{聞|き}きながら{料理|りょうり}します。",
          en: "Leo: I cook while listening to music.",
        },
        {
          markup: "みか：{今日|きょう}は{何|なに}を{作|つく}るつもりですか。",
          en: "Mika: What are you planning to make today?",
        },
        { markup: "レオ：カレーを{作|つく}るつもりです。", en: "Leo: I'm planning to make curry." },
      ],
    },
  ],
  "33-34": [
    {
      title: "ふたつのみせ",
      lines: [
        {
          markup: "みか：この{店|みせ}とあの{店|みせ}と、どちらが{安|やす}いですか。",
          en: "Mika: Which is cheaper, this shop or that one?",
        },
        { markup: "レオ：この{店|みせ}のほうが{安|やす}いです。", en: "Leo: This shop is cheaper." },
        { markup: "みか：じゃあ、ここでパンを{買|か}いましょう。", en: "Mika: Then let's buy bread here." },
      ],
    },
    {
      title: "はじめてのやま",
      lines: [
        {
          markup: "レオ：{高尾山|たかおさん}に{行|い}ったことがありますか。",
          en: "Leo: Have you ever been to Mount Takao?",
        },
        {
          markup: "みか：はい。{山|やま}を{歩|ある}いたり、{写真|しゃしん}を{撮|と}ったりしました。",
          en: "Mika: Yes. I walked in the mountains and took photos, among other things.",
        },
        { markup: "レオ：わたしも{行|い}きたいです。", en: "Leo: I'd like to go too." },
      ],
    },
  ],
  "35-37": [
    {
      title: "あめのよてい",
      lines: [
        {
          markup: "みか：{雨|あめ}が{降|ふ}っていますから、{傘|かさ}を{持|も}っていきます。",
          en: "Mika: It's raining, so I'll take an umbrella.",
        },
        {
          markup: "レオ：{出|で}かける{前|まえ}に、お{茶|ちゃ}を{飲|の}みませんか。",
          en: "Leo: Before we go out, would you like some tea?",
        },
        {
          markup: "みか：いいですね。でも、{早|はや}く{出|で}なければなりません。",
          en: "Mika: That sounds nice. But we have to leave early.",
        },
      ],
    },
    {
      title: "しけんのあと",
      lines: [
        {
          markup: "レオ：{試験|しけん}のあとで、{映画|えいが}を{見|み}ますか。",
          en: "Leo: Shall we see a movie after the exam?",
        },
        {
          markup: "みか：はい。でも、{今|いま}は{勉強|べんきょう}したほうがいいですよ。",
          en: "Mika: Yes. But for now, you'd better study.",
        },
        { markup: "レオ：そうですね。がんばります。", en: "Leo: You're right. I'll do my best." },
      ],
    },
  ],
  "38-40": [
    {
      title: "おみやげ",
      lines: [
        {
          markup: "みか：{京都|きょうと}のお{土産|みやげ}をレオさんにあげました。",
          en: "Mika: I gave Leo a souvenir from Kyoto.",
        },
        { markup: "レオ：ありがとうございます。きれいな{箱|はこ}ですね。", en: "Leo: Thank you. What a pretty box." },
        { markup: "みか：お{茶|ちゃ}なんです。", en: "Mika: It's tea, you see." },
      ],
    },
    {
      title: "かさ",
      lines: [
        { markup: "けんじ：その{傘|かさ}、すてきですね。", en: "Kenji: That's a lovely umbrella." },
        { markup: "レオ：みかさんがくれたんです。", en: "Leo: Mika gave it to me." },
        {
          markup: "けんじ：{明日|あした}は{雨|あめ}でしょうから、{使|つか}えますね。",
          en: "Kenji: It'll probably rain tomorrow, so you can use it.",
        },
      ],
    },
  ],
  "41-44": [
    {
      title: "まちあわせのこえ",
      lines: [
        { markup: "みか：レオ、{明日|あした}は{来|く}る？", en: "Mika: Leo, are you coming tomorrow?" },
        {
          markup: "レオ：うん、{行|い}くよ。けんじさんも{来|く}るって。",
          en: "Leo: Yes, I'll go. Kenji says he's coming too.",
        },
        { markup: "みか：じゃあ、{駅|えき}で{会|あ}うね。", en: "Mika: Then I'll see you at the station." },
      ],
    },
    {
      title: "なまえ",
      lines: [
        { markup: "レオ：この{店|みせ}は{何|なん}ていうの？", en: "Leo: What is this shop called?" },
        { markup: "みか：こはくっていう{喫茶店|きっさてん}だよ。", en: "Mika: It's a coffee shop called Kohaku." },
        { markup: "レオ：いい{名前|なまえ}だね。", en: "Leo: That's a nice name." },
      ],
    },
  ],
  "45-47": [
    {
      title: "わすれもの",
      lines: [
        {
          markup: "レオ：これは{駅|えき}で{見|み}つけた{傘|かさ}です。",
          en: "Leo: This is the umbrella I found at the station.",
        },
        {
          markup: "みか：{名前|なまえ}が{書|か}いてありますね。{読|よ}めますか。",
          en: "Mika: There's a name written on it. Can you read it?",
        },
        {
          markup: "レオ：{字|じ}が{小|ちい}さくて{読|よ}みにくいです。",
          en: "Leo: The writing is small and hard to read.",
        },
      ],
    },
    {
      title: "べんとう",
      lines: [
        {
          markup: "みか：{自分|じぶん}で{作|つく}ったお{弁当|べんとう}ですか。",
          en: "Mika: Is that a lunch you made yourself?",
        },
        {
          markup: "レオ：はい。このおにぎりは{簡単|かんたん}に{作|つく}れます。",
          en: "Leo: Yes. This rice ball is easy to make.",
        },
        { markup: "みか：{食|た}べやすそうですね。", en: "Mika: It looks easy to eat." },
      ],
    },
  ],
  "48-49": [
    {
      title: "にもつ",
      lines: [
        {
          markup: "レオ：{荷物|にもつ}が{重|おも}いですね。{持|も}ちましょうか。",
          en: "Leo: Your luggage is heavy. Shall I carry it?",
        },
        {
          markup: "みか：ありがとう。ドアを{開|あ}けてほしいです。",
          en: "Mika: Thank you. I'd like you to open the door.",
        },
        { markup: "レオ：はい、{開|あ}けます。", en: "Leo: Sure, I'll open it." },
      ],
    },
    {
      title: "けいこ",
      lines: [
        {
          markup: "みか：けんじさんにお{茶|ちゃ}の{入|い}れ{方|かた}を{教|おし}えてもらいました。",
          en: "Mika: Kenji taught me how to make tea.",
        },
        { markup: "レオ：いいですね。ぼくにも{教|おし}えてください。", en: "Leo: That's great. Please teach me too." },
        {
          markup: "みか：もちろん。いっしょに{練習|れんしゅう}しましょう。",
          en: "Mika: Of course. Let's practice together.",
        },
      ],
    },
  ],
  "50-52": [
    {
      title: "こうえん",
      lines: [
        {
          markup: "レオ：{明日|あした}、{晴|は}れたら{公園|こうえん}に{行|い}きませんか。",
          en: "Leo: If it's sunny tomorrow, shall we go to the park?",
        },
        {
          markup: "みか：いいですね。{雨|あめ}なら{喫茶店|きっさてん}にしましょう。",
          en: "Mika: Sounds good. If it rains, let's go to the coffee shop.",
        },
        { markup: "レオ：どちらでも{楽|たの}しみです。", en: "Leo: I'm looking forward to either one." },
      ],
    },
    {
      title: "タルト",
      lines: [
        {
          markup: "レオ：{早|はや}く{来|き}たのに、タルトがありません。",
          en: "Leo: Even though I came early, there are no tarts.",
        },
        {
          markup: "けんじ：すみません。{午後|ごご}になれば、また{焼|や}けます。",
          en: "Kenji: Sorry. There will be another batch in the afternoon.",
        },
        { markup: "レオ：じゃあ、{午後|ごご}にまた{来|き}ます。", en: "Leo: Then I'll come back this afternoon." },
      ],
    },
  ],
  "53-54": [
    {
      title: "しゅうまつのじゅんび",
      lines: [
        {
          markup: "みか：{週末|しゅうまつ}、{山|やま}に{登|のぼ}ろうと{思|おも}っています。",
          en: "Mika: I'm thinking of climbing a mountain this weekend.",
        },
        {
          markup: "レオ：じゃあ、{天気|てんき}を{調|しら}べておきます。",
          en: "Leo: Then I'll check the weather in advance.",
        },
        {
          markup: "みか：ありがとう。{早|はや}く{寝|ね}ておきましょう。",
          en: "Mika: Thanks. Let's get to bed early beforehand.",
        },
      ],
    },
    {
      title: "トースト",
      lines: [
        { markup: "レオ：パンを{焼|や}いてみました。", en: "Leo: I tried toasting the bread." },
        { markup: "けんじ：あれ、{焦|こ}がしてしまいましたね。", en: "Kenji: Oh, you've burned it." },
        { markup: "レオ：もう{一度|いちど}やってみます。", en: "Leo: I'll try again." },
      ],
    },
  ],
  "55-56": [
    {
      title: "まど",
      lines: [
        { markup: "みか：{窓|まど}が{開|あ}いていますね。", en: "Mika: The window is open." },
        { markup: "レオ：{暑|あつ}かったので、ぼくが{開|あ}けました。", en: "Leo: I opened it because it was hot." },
        { markup: "みか：じゃあ、そのままにしましょう。", en: "Mika: Then let's leave it as it is." },
      ],
    },
    {
      title: "ランプ",
      lines: [
        { markup: "レオ：ランプがついたままです。", en: "Leo: The lamp has been left on." },
        {
          markup: "けんじ：ありがとう。{帰|かえ}る{前|まえ}に{消|け}します。",
          en: "Kenji: Thank you. I'll turn it off before I leave.",
        },
        { markup: "レオ：{部屋|へや}が{暗|くら}くなりますね。", en: "Leo: The room will get dark, won't it?" },
      ],
    },
  ],
  "57-59": [
    {
      title: "あさのしゅうかん",
      lines: [
        { markup: "レオ：{毎朝|まいあさ}{走|はし}ることにしました。", en: "Leo: I've decided to run every morning." },
        { markup: "みか：もう{始|はじ}めましたか。", en: "Mika: Have you started yet?" },
        {
          markup: "レオ：はい。{少|すこ}しずつ{長|なが}く{走|はし}れるようになってきました。",
          en: "Leo: Yes. Little by little, I've begun to be able to run farther.",
        },
      ],
    },
    {
      title: "ひっこし",
      lines: [
        {
          markup: "みか：{来月|らいげつ}、{新|あたら}しい{部屋|へや}に{引|ひ}っ{越|こ}すことになりました。",
          en: "Mika: It's been decided that I'll move to a new room next month.",
        },
        { markup: "レオ：もう{荷物|にもつ}をまとめ{始|はじ}めましたか。", en: "Leo: Have you started packing yet?" },
        {
          markup: "みか：はい。{本|ほん}は{全部|ぜんぶ}まとめ{終|お}わりました。",
          en: "Mika: Yes. I've finished packing all the books.",
        },
      ],
    },
  ],
  "60-61": [
    {
      title: "ゆうびんきょく",
      lines: [
        {
          markup: "レオ：これから{郵便局|ゆうびんきょく}に{行|い}くところです。",
          en: "Leo: I'm just about to go to the post office.",
        },
        {
          markup: "みか：{五時|ごじ}までに{出|だ}さないといけませんね。",
          en: "Mika: You have to send it by five, don't you?",
        },
        {
          markup: "レオ：はい。{今|いま}{手紙|てがみ}を{書|か}き{終|お}えたばかりです。",
          en: "Leo: Yes. I've just finished writing the letter.",
        },
      ],
    },
    {
      title: "でんしゃをまつ",
      lines: [
        {
          markup: "みか：{電車|でんしゃ}は{十分|じゅっぷん}おきに{来|き}ます。",
          en: "Mika: The train comes every ten minutes.",
        },
        {
          markup: "レオ：{待|ま}っている{間|あいだ}に、{切符|きっぷ}を{買|か}いましょう。",
          en: "Leo: Let's buy tickets while we're waiting.",
        },
        { markup: "みか：そうしましょう。", en: "Mika: Let's do that." },
      ],
    },
  ],
  "62-64": [
    {
      title: "としょかん",
      lines: [
        {
          markup: "レオ：この{本|ほん}を{借|か}りるのにカードが{必要|ひつよう}ですか。",
          en: "Leo: Do I need a card to borrow this book?",
        },
        {
          markup: "みか：はい。{受付|うけつけ}で{作|つく}る{必要|ひつよう}があります。",
          en: "Mika: Yes. You need to get one at the desk.",
        },
        {
          markup: "レオ：{今日|きょう}は{受付|うけつけ}が{開|あ}いているはずです。",
          en: "Leo: The desk should be open today.",
        },
      ],
    },
    {
      title: "てすと",
      lines: [
        {
          markup: "みか：{明日|あした}のテストは{難|むずか}しいかもしれません。",
          en: "Mika: Tomorrow's test might be difficult.",
        },
        {
          markup: "レオ：じゃあ、{今夜|こんや}{復習|ふくしゅう}しなければなりませんね。",
          en: "Leo: Then we have to review tonight.",
        },
        {
          markup: "みか：そうですね。{早|はや}めに{寝|ね}ることも{大切|たいせつ}ですよ。",
          en: "Mika: Yes. It's also important to go to bed early.",
        },
      ],
    },
  ],
  "65-67": [
    {
      title: "そら",
      lines: [
        {
          markup: "レオ：{空|そら}が{暗|くら}いですね。{雨|あめ}が{降|ふ}りそうです。",
          en: "Leo: The sky is dark. It looks like it's going to rain.",
        },
        {
          markup: "みか：{天気予報|てんきよほう}でも{午後|ごご}は{雨|あめ}だそうです。",
          en: "Mika: According to the forecast, it'll rain this afternoon too.",
        },
        { markup: "レオ：{傘|かさ}を{持|も}っていきます。", en: "Leo: I'll take an umbrella." },
      ],
    },
    {
      title: "コーヒーのかおり",
      lines: [
        { markup: "みか：いいにおいがしますね。", en: "Mika: That smells good." },
        {
          markup: "けんじ：{新|あたら}しいコーヒーを{入|い}れたところです。",
          en: "Kenji: I've just made some new coffee.",
        },
        { markup: "レオ：みかさんも{飲|の}みたがっているみたいです。", en: "Leo: Mika seems to want some too." },
      ],
    },
  ],
  "68-70": [
    {
      title: "ほんや",
      lines: [
        {
          markup: "レオ：この{本屋|ほんや}は{静|しず}かだし、コーヒーもおいしいですね。",
          en: "Leo: This bookshop is quiet, and the coffee is good too.",
        },
        {
          markup: "みか：ええ。{小説|しょうせつ}とか{旅行|りょこう}の{本|ほん}とか、いろいろあります。",
          en: "Mika: Yes. They have all sorts of things, like novels and travel books.",
        },
        { markup: "レオ：また{来|き}たいです。", en: "Leo: I'd like to come again." },
      ],
    },
    {
      title: "さがしもの",
      lines: [
        {
          markup: "みか：{探|さが}していた{本|ほん}は{見|み}つかりましたか。",
          en: "Mika: Did you find the book you were looking for?",
        },
        {
          markup: "レオ：なかなか{見|み}つからなかったけど、やっとありました。",
          en: "Leo: I couldn't find it for a while, but I finally did.",
        },
        { markup: "みか：よかったですね。ぜひ{読|よ}んでください。", en: "Mika: That's great. Do read it." },
      ],
    },
  ],
  "71-72": [
    {
      title: "あめ",
      lines: [
        {
          markup: "レオ：{帰|かえ}りに{雨|あめ}に{降|ふ}られました。",
          en: "Leo: I got caught in the rain on my way home.",
        },
        { markup: "みか：それは{大変|たいへん}でしたね。", en: "Mika: That sounds rough." },
        { markup: "レオ：ええ。{傘|かさ}を{忘|わす}れてしまいました。", en: "Leo: Yes. I'd forgotten my umbrella." },
      ],
    },
    {
      title: "コーヒー",
      lines: [
        {
          markup: "レオ：けんじさん、コーヒーを{入|い}れさせてください。",
          en: "Leo: Kenji, please let me make the coffee.",
        },
        {
          markup: "けんじ：いいですよ。{豆|まめ}はもう{準備|じゅんび}されています。",
          en: "Kenji: Certainly. The beans have already been prepared.",
        },
        { markup: "レオ：ありがとうございます。", en: "Leo: Thank you." },
      ],
    },
  ],
  "73-74": [
    {
      title: "おきゃくさま",
      lines: [
        {
          markup: "{店員|てんいん}：いらっしゃいませ。お{待|ま}ちしておりました。",
          en: "Staff member: Welcome. We have been expecting you.",
        },
        {
          markup: "{客|きゃく}：ありがとうございます。{予約|よやく}した{田中|たなか}です。",
          en: "Guest: Thank you. I'm Tanaka; I made a reservation.",
        },
        {
          markup: "{店員|てんいん}：{田中|たなか}{様|さま}ですね。こちらへどうぞ。",
          en: "Staff member: Tanaka, yes? Please come this way.",
        },
      ],
    },
    {
      title: "でんわ",
      lines: [
        { markup: "みか：{先生|せんせい}はもういらっしゃいましたか。", en: "Mika: Has the teacher arrived yet?" },
        {
          markup: "{受付|うけつけ}：はい、{先|さき}ほどお{見|み}えになりました。",
          en: "Receptionist: Yes, they arrived a little while ago.",
        },
        {
          markup: "みか：ありがとうございます。{後|あと}でご{挨拶|あいさつ}いたします。",
          en: "Mika: Thank you. I'll greet them later.",
        },
      ],
    },
  ],
  "75-76": [
    {
      title: "あきのあじ",
      lines: [
        {
          markup: "みか：{秋|あき}といえば、{栗|くり}ですね。",
          en: "Mika: Speaking of autumn, chestnuts come to mind.",
        },
        {
          markup: "けんじ：ええ。{例|たと}えば、{栗|くり}のお{菓子|かし}はいかがですか。",
          en: "Kenji: Yes. For example, how about a chestnut sweet?",
        },
        { markup: "みか：ぜひいただきます。", en: "Mika: I'd love one." },
      ],
    },
    {
      title: "あしたのよてい",
      lines: [
        {
          markup: "レオ：{明日|あした}は{店|みせ}が{休|やす}みなんですね。",
          en: "Leo: So the shop is closed tomorrow.",
        },
        {
          markup: "けんじ：はい。つまり、{今日|きょう}が{今週|こんしゅう}{最後|さいご}の{営業日|えいぎょうび}です。",
          en: "Kenji: Yes. In other words, today is the last business day this week.",
        },
        { markup: "レオ：じゃあ、{今日|きょう}{来|き}てよかったです。", en: "Leo: Then I'm glad I came today." },
      ],
    },
  ],
  "77-78": [
    {
      title: "かさ",
      lines: [
        { markup: "レオ：{傘|かさ}を{持|も}ってくればよかったです。", en: "Leo: I wish I'd brought an umbrella." },
        {
          markup: "みか：{天気予報|てんきよほう}を{見|み}るべきでしたね。",
          en: "Mika: We should have checked the forecast.",
        },
        { markup: "レオ：すぐにやむといいですね。", en: "Leo: I hope it stops soon." },
      ],
    },
    {
      title: "れんしゅう",
      lines: [
        {
          markup: "みか：{新|あたら}しい{曲|きょく}を{弾|ひ}いてみようとしました。",
          en: "Mika: I tried to play a new piece.",
        },
        { markup: "レオ：どうでしたか。", en: "Leo: How did it go?" },
        {
          markup: "みか：{難|むずか}しかったけど、もっと{練習|れんしゅう}するつもりです。",
          en: "Mika: It was difficult, but I intend to practice more.",
        },
      ],
    },
  ],
  "79-81": [
    {
      title: "としょかんのきまり",
      lines: [
        {
          markup: "みか：この{図書館|としょかん}では、{飲|の}み{物|もの}を{持|も}ち{込|こ}まないことになっています。",
          en: "Mika: The rule in this library is not to bring in drinks.",
        },
        {
          markup: "レオ：じゃあ、{外|そと}で{飲|の}んでから{入|はい}りましょう。",
          en: "Leo: Then let's drink outside before going in.",
        },
        { markup: "みか：そうしましょう。", en: "Mika: Let's do that." },
      ],
    },
    {
      title: "わすれたさいふ",
      lines: [
        { markup: "レオ：{財布|さいふ}を{家|いえ}に{忘|わす}れました。", en: "Leo: I left my wallet at home." },
        { markup: "みか：ここで{待|ま}っていても{構|かま}いませんよ。", en: "Mika: It's fine for you to wait here." },
        {
          markup: "レオ：ありがとう。でも{取|と}りに{戻|もど}るしかありません。",
          en: "Leo: Thanks. But I have no choice but to go back for it.",
        },
      ],
    },
  ],
  "82-84": [
    {
      title: "おいしそうなパン",
      lines: [
        {
          markup: "レオ：いい{香|かお}りですね。{買|か}わずにはいられません。",
          en: "Leo: That smells wonderful. I can't resist buying some.",
        },
        {
          markup: "みか：{全部|ぜんぶ}{食|た}べるわけではありませんよね。",
          en: "Mika: You're not going to eat all of it, are you?",
        },
        { markup: "レオ：もちろん、みんなで{分|わ}けます。", en: "Leo: Of course not; we'll share it." },
      ],
    },
    {
      title: "あたらしいみせ",
      lines: [
        { markup: "みか：この{店|みせ}、いつも{混|こ}んでいますね。", en: "Mika: This shop is always crowded." },
        { markup: "レオ：{人気|にんき}があるわけですね。", en: "Leo: So it must be popular." },
        {
          markup: "みか：でも、{高|たか}い{店|みせ}が{必|かなら}ずおいしいとは{限|かぎ}りませんよ。",
          en: "Mika: But expensive shops aren't necessarily good.",
        },
      ],
    },
  ],
  "85-86": [
    {
      title: "わすれもの",
      lines: [
        { markup: "レオ：{鍵|かぎ}が{見|み}つかりません。", en: "Leo: I can't find my keys." },
        {
          markup: "みか：{机|つくえ}の{上|うえ}に{置|お}いたような{気|き}がします。",
          en: "Mika: I have a feeling you put them on the desk.",
        },
        { markup: "レオ：あ、ありました！", en: "Leo: Oh, there they are!" },
      ],
    },
    {
      title: "しずかなみち",
      lines: [
        {
          markup: "みか：この{道|みち}はめったに{車|くるま}が{通|とお}りませんね。",
          en: "Mika: Cars rarely come down this road.",
        },
        { markup: "レオ：{確|たし}かに{静|しず}かです。", en: "Leo: It certainly is quiet." },
        { markup: "みか：{散歩|さんぽ}にぴったりですね。", en: "Mika: It's perfect for a walk." },
      ],
    },
  ],
  "87-89": [
    {
      title: "しけんのひ",
      lines: [
        {
          markup: "レオ：みかさんのおかげで、{試験|しけん}に{合格|ごうかく}できました。",
          en: "Leo: Thanks to you, I passed the exam.",
        },
        {
          markup: "みか：レオさんが{毎日|まいにち}{練習|れんしゅう}したからですよ。",
          en: "Mika: That's because you practiced every day.",
        },
        {
          markup: "レオ：うれしくて、つい{友達|ともだち}に{電話|でんわ}しました。",
          en: "Leo: I was so happy that I found myself calling my friend.",
        },
      ],
    },
    {
      title: "はやおき",
      lines: [
        {
          markup: "みか：{遅|おく}れないように、{早|はや}めに{出|で}ましょう。",
          en: "Mika: Let's leave early so we won't be late.",
        },
        {
          markup: "レオ：はい。{道|みち}が{混|こ}んでいて、{結局|けっきょく}{一時間|いちじかん}かかるかもしれません。",
          en: "Leo: Yes. With the traffic, it might end up taking an hour.",
        },
        {
          markup: "みか：それなら、{今|いま}{出|で}たほうがいいですね。",
          en: "Mika: In that case, we'd better leave now.",
        },
      ],
    },
  ],
  "90-92": [
    {
      title: "あたたかいスープ",
      lines: [
        {
          markup: "けんじ：スープが{冷|さ}めないうちにどうぞ。",
          en: "Kenji: Please have the soup before it gets cold.",
        },
        {
          markup: "レオ：ありがとうございます。{焼|や}きたてのパンもいい{香|かお}りですね。",
          en: "Leo: Thank you. The freshly baked bread smells good too.",
        },
        { markup: "けんじ：{今朝|けさ}{作|つく}りました。", en: "Kenji: I made it this morning." },
      ],
    },
    {
      title: "かえりみち",
      lines: [
        {
          markup: "みか：{駅|えき}に{行|い}くついでに、{手紙|てがみ}を{出|だ}します。",
          en: "Mika: While I'm going to the station, I'll mail a letter.",
        },
        {
          markup: "レオ：ぼくも{途中|とちゅう}までいっしょに{行|い}きます。",
          en: "Leo: I'll come with you part of the way.",
        },
        {
          markup: "みか：じゃあ、{郵便局|ゆうびんきょく}の{前|まえ}で{会|あ}いましょう。",
          en: "Mika: Then let's meet in front of the post office.",
        },
      ],
    },
  ],
  "93-95": [
    {
      title: "にほんご",
      lines: [
        {
          markup: "レオ：{日本語|にほんご}を{勉強|べんきょう}すればするほど、{質問|しつもん}が{増|ふ}えます。",
          en: "Leo: The more I study Japanese, the more questions I have.",
        },
        { markup: "みか：それはいいことですよ。", en: "Mika: That's a good thing." },
        {
          markup: "レオ：{毎日|まいにち}{少|すこ}しずつ{続|つづ}けます。",
          en: "Leo: I'll keep at it a little every day.",
        },
      ],
    },
    {
      title: "もしも",
      lines: [
        {
          markup: "みか：もし{休|やす}みが{長|なが}かったら、どこへ{行|い}きたいですか。",
          en: "Mika: If you had a long holiday, where would you like to go?",
        },
        { markup: "レオ：{北海道|ほっかいどう}に{行|い}きたいです。", en: "Leo: I'd like to go to Hokkaido." },
        {
          markup: "みか：{冬|ふゆ}なら、どんなに{寒|さむ}くても{景色|けしき}がきれいでしょうね。",
          en: "Mika: In winter, however cold it is, the scenery must be beautiful.",
        },
      ],
    },
  ],
  "96-98": [
    {
      title: "よほう",
      lines: [
        {
          markup: "レオ：{天気予報|てんきよほう}に{反|はん}して、{晴|は}れましたね。",
          en: "Leo: Contrary to the forecast, it turned sunny.",
        },
        {
          markup: "みか：ええ。{雨|あめ}の{代|か}わりに{青空|あおぞら}が{見|み}えます。",
          en: "Mika: Yes. Instead of rain, we can see blue sky.",
        },
        { markup: "レオ：{散歩|さんぽ}に{行|い}きましょう。", en: "Leo: Let's go for a walk." },
      ],
    },
    {
      title: "はじめてのパン",
      lines: [
        {
          markup: "みか：このパン、{初|はじ}めて{作|つく}ったわりにおいしいですね。",
          en: "Mika: This bread is good considering it's your first attempt.",
        },
        { markup: "レオ：ありがとう。でも{少|すこ}し{硬|かた}いです。", en: "Leo: Thanks. But it's a little hard." },
        {
          markup: "みか：むしろ、{歯|は}ごたえがあっていいですよ。",
          en: "Mika: On the contrary, the texture is nice.",
        },
      ],
    },
  ],
  "99-101": [
    {
      title: "きっさてん",
      lines: [
        {
          markup: "レオ：この{店|みせ}はコーヒーだけでなく、ケーキもおいしいです。",
          en: "Leo: Not only the coffee but also the cake is good here.",
        },
        {
          markup: "みか：{駅|えき}から{近|ちか}い{上|うえ}に、{静|しず}かですね。",
          en: "Mika: And on top of being close to the station, it's quiet.",
        },
        { markup: "レオ：また{来|き}ましょう。", en: "Leo: Let's come again." },
      ],
    },
    {
      title: "ほん",
      lines: [
        {
          markup: "みか：この{小説|しょうせつ}は{前|まえ}の{本|ほん}ほど{長|なが}くありません。",
          en: "Mika: This novel isn't as long as the previous book.",
        },
        {
          markup: "レオ：じゃあ、{週末|しゅうまつ}に{読|よ}めそうです。",
          en: "Leo: Then it looks like I can read it over the weekend.",
        },
        { markup: "みか：ぜひ{感想|かんそう}を{聞|き}かせてください。", en: "Mika: Please tell me what you think." },
      ],
    },
  ],
  "102-104": [
    {
      title: "しらべもの",
      lines: [
        {
          markup: "レオ：{日本|にほん}の{祭|まつ}りについて{調|しら}べています。",
          en: "Leo: I'm researching Japanese festivals.",
        },
        {
          markup: "みか：この{本|ほん}によると、{地域|ちいき}によって{習慣|しゅうかん}が{違|ちが}います。",
          en: "Mika: According to this book, customs differ by region.",
        },
        { markup: "レオ：それぞれの{町|まち}を{訪|たず}ねてみたいです。", en: "Leo: I'd like to visit each town." },
      ],
    },
    {
      title: "はたらきかた",
      lines: [
        {
          markup: "みか：{働|はたら}き{方|かた}に{関|かん}して、{会議|かいぎ}がありました。",
          en: "Mika: There was a meeting about working arrangements.",
        },
        {
          markup: "レオ：みかさんにとって、{何|なに}が{大切|たいせつ}ですか。",
          en: "Leo: What is important to you, Mika?",
        },
        { markup: "みか：{家族|かぞく}と{過|す}ごす{時間|じかん}です。", en: "Mika: Time spent with my family." },
      ],
    },
  ],
  "105-107": [
    {
      title: "てづくり",
      lines: [
        {
          markup: "レオ：{説明書|せつめいしょ}のとおりに{折|お}りました。",
          en: "Leo: I folded it according to the instructions.",
        },
        { markup: "みか：きれいな{鶴|つる}ですね。", en: "Mika: That's a beautiful crane." },
        {
          markup: "レオ：{感謝|かんしゃ}の{気持|きも}ちを{込|こ}めて、けんじさんにあげます。",
          en: "Leo: I'll give it to Kenji with my thanks.",
        },
      ],
    },
    {
      title: "あめのあと",
      lines: [
        { markup: "みか：{靴|くつ}が{泥|どろ}だらけですね。", en: "Mika: Your shoes are covered in mud." },
        {
          markup: "レオ：{雨|あめ}の{後|あと}、{公園|こうえん}を{歩|ある}いたんです。",
          en: "Leo: I walked through the park after the rain.",
        },
        {
          markup: "みか：{玄関|げんかん}に{置|お}きっぱなしにしないでくださいね。",
          en: "Mika: Please don't leave them in the entrance.",
        },
      ],
    },
  ],
  "108-109": [
    {
      title: "ながいほん",
      lines: [
        {
          markup: "レオ：やっとこの{小説|しょうせつ}を{読|よ}み{切|き}りました。",
          en: "Leo: I finally finished reading this novel.",
        },
        { markup: "みか：{最後|さいご}はどうでしたか。", en: "Mika: How was the ending?" },
        {
          markup: "レオ：おもしろかったので、もう{一度|いちど}{読|よ}み{直|なお}します。",
          en: "Leo: It was interesting, so I'll reread it.",
        },
      ],
    },
    {
      title: "しごとのあと",
      lines: [
        {
          markup: "みか：{企画書|きかくしょ}は{書|か}き{上|あ}がりましたか。",
          en: "Mika: Have you finished writing the proposal?",
        },
        {
          markup: "レオ：まだです。{最後|さいご}の{部分|ぶぶん}を{考|かんが}え{込|こ}んでいました。",
          en: "Leo: Not yet. I was deep in thought about the last part.",
        },
        { markup: "みか：いっしょに{確認|かくにん}しましょうか。", en: "Mika: Shall we check it together?" },
      ],
    },
  ],
  "110-112": [
    {
      title: "なつかしいみせ",
      lines: [
        {
          markup: "みか：{子|こ}どものころ、この{店|みせ}によく{来|き}たものです。",
          en: "Mika: I used to come to this shop often as a child.",
        },
        {
          markup: "レオ：{昔|むかし}からコーヒーがおいしかったんですか。",
          en: "Leo: Has the coffee always been good?",
        },
        { markup: "みか：ええ。パンも{大好|だいす}きでした。", en: "Mika: Yes. I loved the bread too." },
      ],
    },
    {
      title: "ちょっとよりみち",
      lines: [
        {
          markup: "レオ：わざわざ{駅|えき}まで{迎|むか}えに{来|き}てくれたんですか。",
          en: "Leo: Did you come all the way to the station to meet me?",
        },
        {
          markup: "みか：いいえ、{買|か}い{物|もの}のついでですよ。",
          en: "Mika: No, I was just doing some shopping nearby.",
        },
        { markup: "レオ：それでも、ありがとう。", en: "Leo: Even so, thank you." },
      ],
    },
  ],
  "113-115": [
    {
      title: "かいぎのまえ",
      lines: [
        {
          markup: "みか：{資料|しりょう}をお{送|おく}りいただけますでしょうか。",
          en: "Mika: Could you please send me the materials?",
        },
        {
          markup: "{担当者|たんとうしゃ}：かしこまりました。すぐにお{送|おく}りいたします。",
          en: "Staff member: Certainly. I'll send them right away.",
        },
        { markup: "みか：ありがとうございます。", en: "Mika: Thank you." },
      ],
    },
    {
      title: "よやくのへんこう",
      lines: [
        {
          markup: "{客|きゃく}：{予約|よやく}を{明日|あした}に{変更|へんこう}できますか。",
          en: "Guest: Can I change my reservation to tomorrow?",
        },
        {
          markup:
            "{店員|てんいん}：{申|もう}し{訳|わけ}ございません。{明日|あした}は{満席|まんせき}のため、{変更|へんこう}いたしかねます。",
          en: "Staff member: I'm very sorry. We're fully booked tomorrow, so we can't make that change.",
        },
        {
          markup: "{客|きゃく}：では、{別|べつ}の{日|ひ}を{考|かんが}えます。",
          en: "Guest: In that case, I'll consider another day.",
        },
      ],
    },
  ],
  "116-119": [
    {
      title: "でんしゃのちえん",
      lines: [
        {
          markup: "レオ：{電車|でんしゃ}が{止|と}まったので、タクシーを{使|つか}わざるを{得|え}ませんでした。",
          en: "Leo: The train stopped, so I had no choice but to take a taxi.",
        },
        { markup: "みか：{間|ま}に{合|あ}ってよかったですね。", en: "Mika: I'm glad you made it in time." },
        {
          markup: "レオ：はい。{会議|かいぎ}を{欠席|けっせき}せずに{済|す}みました。",
          en: "Leo: Yes. I managed to avoid missing the meeting.",
        },
      ],
    },
    {
      title: "たのしみなひ",
      lines: [
        { markup: "みか：{旅行|りょこう}が{楽|たの}しみでたまりません。", en: "Mika: I can hardly wait for the trip." },
        {
          markup: "レオ：ぼくもです。でも、その{前|まえ}に{仕事|しごと}を{終|お}えねばなりません。",
          en: "Leo: Me too. But before that, we must finish our work.",
        },
        { markup: "みか：そうですね。がんばりましょう。", en: "Mika: Yes. Let's do our best." },
      ],
    },
  ],
  "120-122": [
    {
      title: "てんき",
      lines: [
        {
          markup: "レオ：{午後|ごご}は{晴|は}れると{思|おも}いますか。",
          en: "Leo: Do you think it'll clear up this afternoon?",
        },
        {
          markup: "みか：{可能性|かのうせい}はありますが、{急|きゅう}に{変|か}わることもあり{得|え}ます。",
          en: "Mika: It's possible, but the weather can also change suddenly.",
        },
        { markup: "レオ：それなら、{傘|かさ}を{持|も}っていきます。", en: "Leo: In that case, I'll take an umbrella." },
      ],
    },
    {
      title: "しゅくだい",
      lines: [
        {
          markup: "みか：{昨日|きのう}は{忙|いそが}しくて、ちっとも{勉強|べんきょう}できませんでした。",
          en: "Mika: I was busy yesterday and couldn't study at all.",
        },
        {
          markup:
            "レオ：ぼくもです。{復習|ふくしゅう}どころか、{本|ほん}を{開|ひら}く{時間|じかん}もありませんでした。",
          en: "Leo: Me too. Far from reviewing, I didn't even have time to open a book.",
        },
        { markup: "みか：{今日|きょう}は{少|すこ}しやりましょう。", en: "Mika: Let's do a little today." },
      ],
    },
  ],
  "123-125": [
    {
      title: "あさのしゅうかん",
      lines: [
        {
          markup: "けんじ：{朝|あさ}のコーヒーは{落|お}ち{着|つ}くものですね。",
          en: "Kenji: Morning coffee is a comforting thing, isn't it?",
        },
        {
          markup: "みか：ええ。この{香|かお}りを{楽|たの}しむと、{一日|いちにち}が{始|はじ}まる{気|き}がします。",
          en: "Mika: Yes. Enjoying the aroma makes me feel the day is beginning.",
        },
        { markup: "けんじ：どうぞ、もう{一杯|いっぱい}。", en: "Kenji: Please, have another cup." },
      ],
    },
    {
      title: "しあい",
      lines: [
        {
          markup: "レオ：{負|ま}けたけれど、{練習|れんしゅう}が{無駄|むだ}だったということではありません。",
          en: "Leo: We lost, but that doesn't mean the practice was wasted.",
        },
        {
          markup: "みか：そうですね。{次|つぎ}のために{学|まな}べたことがあります。",
          en: "Mika: Right. There are things we learned for next time.",
        },
        { markup: "レオ：また{挑戦|ちょうせん}しましょう。", en: "Leo: Let's try again." },
      ],
    },
  ],
  "126-129": [
    {
      title: "まちのくも",
      lines: [
        {
          markup: "みか：{雲|くも}の{様子|ようす}からすると、{雨|あめ}になりそうですね。",
          en: "Mika: Judging by the clouds, it looks like rain.",
        },
        { markup: "レオ：{風|かぜ}も{強|つよ}くなってきました。", en: "Leo: The wind is getting stronger too." },
        { markup: "みか：{早|はや}めに{帰|かえ}りましょう。", en: "Mika: Let's head home early." },
      ],
    },
    {
      title: "きゅうじつ",
      lines: [
        {
          markup: "レオ：{店|みせ}の{立場|たちば}から{見|み}ると、{休日|きゅうじつ}は{忙|いそが}しいでしょうね。",
          en: "Leo: From the shop's perspective, holidays must be busy.",
        },
        {
          markup: "けんじ：ええ。でも、{多|おお}くのお{客様|きゃくさま}に{会|あ}えるのはうれしいです。",
          en: "Kenji: Yes. But I'm happy to see so many customers.",
        },
        { markup: "レオ：{今日|きょう}もにぎやかですね。", en: "Leo: It's lively today too." },
      ],
    },
  ],
  "130-132": [
    {
      title: "れんしゅうのせいか",
      lines: [
        {
          markup: "みか：{毎日|まいにち}{練習|れんしゅう}した{甲斐|かい}がありましたね。",
          en: "Mika: Your daily practice paid off.",
        },
        {
          markup: "レオ：ええ。{続|つづ}けたからこそ、{少|すこ}し{自信|じしん}がつきました。",
          en: "Leo: Yes. It was precisely because I kept going that I gained some confidence.",
        },
        { markup: "みか：これからも{楽|たの}しみですね。", en: "Mika: I'm looking forward to seeing what comes next." },
      ],
    },
    {
      title: "やまへ",
      lines: [
        {
          markup: "レオ：{山|やま}に{行|い}くと{決|き}めたからには、{準備|じゅんび}をしっかりしましょう。",
          en: "Leo: Now that we've decided to go to the mountain, let's prepare properly.",
        },
        {
          markup: "みか：はい。せっかく{行|い}くのですから、{景色|けしき}も{楽|たの}しみたいですね。",
          en: "Mika: Yes. Since we're making the trip, I'd like to enjoy the scenery too.",
        },
        { markup: "レオ：{天気|てんき}も{確認|かくにん}します。", en: "Leo: I'll check the weather too." },
      ],
    },
  ],
  "133-136": [
    {
      title: "さんか",
      lines: [
        {
          markup: "みか：この{会|かい}には{年齢|ねんれい}に{関|かか}わらず{参加|さんか}できます。",
          en: "Mika: People can join this gathering regardless of age.",
        },
        { markup: "レオ：{初|はじ}めてでもいいですか。", en: "Leo: Is it all right if it's my first time?" },
        { markup: "みか：もちろんです。", en: "Mika: Of course." },
      ],
    },
    {
      title: "あめのひ",
      lines: [
        {
          markup: "レオ：こんな{雨|あめ}の{日|ひ}は、{家|いえ}で{本|ほん}を{読|よ}むに{限|かぎ}ります。",
          en: "Leo: On a rainy day like this, nothing beats reading at home.",
        },
        {
          markup: "みか：でも、{食|た}べ{物|もの}を{買|か}わないことには、{料理|りょうり}ができませんね。",
          en: "Mika: But we can't cook unless we buy some food.",
        },
        {
          markup: "レオ：じゃあ、{先|さき}に{買|か}い{物|もの}に{行|い}きましょう。",
          en: "Leo: Then let's shop first.",
        },
      ],
    },
  ],
  "137-140": [
    {
      title: "あたらしいみせ",
      lines: [
        {
          markup: "みか：この{店|みせ}は{駅|えき}に{近|ちか}い{一方|いっぽう}で、とても{静|しず}かです。",
          en: "Mika: This shop is close to the station, yet it's very quiet.",
        },
        {
          markup: "レオ：コーヒーに{加|くわ}えて、お{菓子|かし}もおいしいですね。",
          en: "Leo: Besides the coffee, the sweets are good too.",
        },
        { markup: "みか：また{来|き}ましょう。", en: "Mika: Let's come again." },
      ],
    },
    {
      title: "ほんのえらびかた",
      lines: [
        {
          markup: "レオ：{有名|ゆうめい}だからといって、{誰|だれ}にとっても{読|よ}みやすいとは{限|かぎ}りませんね。",
          en: "Leo: Just because a book is famous doesn't mean it's easy for everyone to read.",
        },
        {
          markup: "みか：そうですね。{好|す}きな{本|ほん}を{選|えら}ぶのが{一番|いちばん}です。",
          en: "Mika: Right. It's best to choose a book you like.",
        },
        { markup: "レオ：この{短|みじか}い{小説|しょうせつ}にします。", en: "Leo: I'll choose this short novel." },
      ],
    },
  ],
  "141-144": [
    {
      title: "まちのこうえん",
      lines: [
        {
          markup: "みか：{公園|こうえん}の{計画|けいかく}をめぐって、{話|はな}し{合|あ}いがありました。",
          en: "Mika: There was a discussion about plans for the park.",
        },
        {
          markup: "レオ：{住民|じゅうみん}の{意見|いけん}に{基|もと}づいて{進|すす}めるそうです。",
          en: "Leo: I hear they'll proceed based on residents' opinions.",
        },
        { markup: "みか：それはいいですね。", en: "Mika: That's good." },
      ],
    },
    {
      title: "あたらしいしゅみ",
      lines: [
        {
          markup: "レオ：{友人|ゆうじん}の{紹介|しょうかい}をきっかけに、{写真|しゃしん}を{始|はじ}めました。",
          en: "Leo: A friend's introduction prompted me to take up photography.",
        },
        { markup: "みか：どんな{写真|しゃしん}を{撮|と}りますか。", en: "Mika: What kind of photos do you take?" },
        {
          markup: "レオ：{季節|きせつ}に{応|おう}じて、{花|はな}や{風景|ふうけい}を{撮|と}ります。",
          en: "Leo: Depending on the season, I photograph flowers and landscapes.",
        },
      ],
    },
  ],
  "145-148": [
    {
      title: "えきのまえ",
      lines: [
        {
          markup: "レオ：{駅|えき}に{着|つ}くか{着|つ}かないかのうちに、{雨|あめ}が{降|ふ}り{出|だ}しました。",
          en: "Leo: No sooner had I arrived at the station than it started raining.",
        },
        { markup: "みか：{傘|かさ}はありましたか。", en: "Mika: Did you have an umbrella?" },
        { markup: "レオ：はい。でも、もう{少|すこ}しでぬれるところでした。", en: "Leo: Yes. But I nearly got wet." },
      ],
    },
    {
      title: "かわるまち",
      lines: [
        {
          markup: "みか：この{町|まち}は{少|すこ}しずつ{変|か}わりつつありますね。",
          en: "Mika: This town is gradually changing.",
        },
        {
          markup: "けんじ：ええ。{駅|えき}ができて{以来|いらい}、{人|ひと}が{増|ふ}えました。",
          en: "Kenji: Yes. The population has grown since the station was built.",
        },
        {
          markup: "みか：{古|ふる}い{店|みせ}も{大切|たいせつ}にしたいです。",
          en: "Mika: I'd also like to treasure the old shops.",
        },
      ],
    },
  ],
  "149-151": [
    {
      title: "しゅっぱつ",
      lines: [
        {
          markup: "みか：{電車|でんしゃ}はとっくに{出|で}たと{思|おも}っていました。",
          en: "Mika: I thought the train had left long ago.",
        },
        {
          markup: "レオ：{遅|おく}れていて、もうすぐ{来|く}るそうです。",
          en: "Leo: It's delayed, and I hear it'll be here soon.",
        },
        { markup: "みか：{間|ま}に{合|あ}ってよかったです。", en: "Mika: I'm glad we made it." },
      ],
    },
    {
      title: "よそう",
      lines: [
        {
          markup: "レオ：{週末|しゅうまつ}の{店|みせ}は{予想|よそう}{以上|いじょう}に{混|こ}んでいました。",
          en: "Leo: The shop was more crowded than I expected over the weekend.",
        },
        {
          markup: "みか：{一応|いちおう}{予約|よやく}しておいてよかったですね。",
          en: "Mika: It's a good thing we made a reservation just in case.",
        },
        { markup: "レオ：ええ、{安心|あんしん}しました。", en: "Leo: Yes, what a relief." },
      ],
    },
  ],
  "152-154": [
    {
      title: "かいぎのまとめ",
      lines: [
        {
          markup: "みか：{要|よう}するに、{来月|らいげつ}から{新|あたら}しい{予定|よてい}で{進|すす}めるのですね。",
          en: "Mika: In short, we'll proceed with the new schedule starting next month.",
        },
        {
          markup: "レオ：はい。ちなみに、{詳|くわ}しい{資料|しりょう}は{明日|あした}{届|とど}きます。",
          en: "Leo: Yes. Incidentally, the detailed materials will arrive tomorrow.",
        },
        { markup: "みか：わかりました。", en: "Mika: Understood." },
      ],
    },
    {
      title: "おしらせ",
      lines: [
        {
          markup: "レオ：{案内|あんない}には、{名前|なまえ}および{連絡先|れんらくさき}を{書|か}くとあります。",
          en: "Leo: The notice says to write your name and contact details.",
        },
        {
          markup: "みか：{申込|もうしこ}みは{紙|かみ}、あるいはメールでもできますね。",
          en: "Mika: You can apply on paper or by email.",
        },
        { markup: "レオ：メールで{送|おく}ります。", en: "Leo: I'll send it by email." },
      ],
    },
  ],
  "155-156": [
    {
      title: "あめのおと",
      lines: [
        {
          markup: "レオ：{朝|あさ}から{雨|あめ}がしとしと{降|ふ}っていますね。",
          en: "Leo: A gentle rain has been falling since morning.",
        },
        {
          markup: "みか：ええ。{窓|まど}の{外|そと}を{見|み}ると、{葉|は}がきらきらしています。",
          en: "Mika: Yes. Looking outside, the leaves are sparkling.",
        },
        { markup: "レオ：こんな{日|ひ}もいいですね。", en: "Leo: A day like this is nice too." },
      ],
    },
    {
      title: "やわらかいへんじ",
      lines: [
        {
          markup: "レオ：{明日|あした}、もう{一度|いちど}ここに{来|き}ませんか。",
          en: "Leo: Would you like to come here again tomorrow?",
        },
        {
          markup: "みか：{明日|あした}はちょっと……。{金曜日|きんようび}なら{空|あ}いています。",
          en: "Mika: Tomorrow is a little difficult... I'm free on Friday, though.",
        },
        { markup: "レオ：じゃあ、{金曜日|きんようび}にしましょう。", en: "Leo: Then let's make it Friday." },
      ],
    },
  ],
  "157-158": [
    {
      title: "こうえんのたてふだ",
      lines: [
        {
          markup: "レオ：この{立|た}て{札|ふだ}に「{入|はい}るべからず」とあります。",
          en: "Leo: This sign says, 'Do not enter.'",
        },
        {
          markup: "みか：{工事|こうじ}{中|ちゅう}のようですね。{別|べつ}の{道|みち}を{行|い}きましょう。",
          en: "Mika: It looks like construction is underway. Let's take another path.",
        },
        { markup: "レオ：そうしましょう。", en: "Leo: Let's do that." },
      ],
    },
    {
      title: "あたらしいはじまり",
      lines: [
        {
          markup: "みか：{彼女|かのじょ}は{夢|ゆめ}をかなえるべく、{毎日|まいにち}{練習|れんしゅう}しています。",
          en: "Mika: She practices every day in order to achieve her dream.",
        },
        { markup: "レオ：その{努力|どりょく}が{実|みの}るといいですね。", en: "Leo: I hope her efforts bear fruit." },
        { markup: "みか：ええ、{応援|おうえん}しています。", en: "Mika: Yes, I'm rooting for her." },
      ],
    },
  ],
  "159-162": [
    {
      title: "わすれもの",
      lines: [
        {
          markup: "レオ：{財布|さいふ}を{忘|わす}れて、{家|いえ}に{戻|もど}る{羽目|はめ}になりました。",
          en: "Leo: I forgot my wallet and ended up having to go home.",
        },
        { markup: "みか：{間|ま}に{合|あ}いましたか。", en: "Mika: Did you make it in time?" },
        {
          markup: "レオ：はい。でも{朝|あさ}ごはんを{食|た}べずじまいでした。",
          en: "Leo: Yes. But I ended up not eating breakfast.",
        },
      ],
    },
    {
      title: "めでたいひ",
      lines: [
        {
          markup: "みか：{友人|ゆうじん}の{受賞|じゅしょう}に、{喜|よろこ}びを{禁|きん}じ{得|え}ません。",
          en: "Mika: I can't help feeling delighted about my friend's award.",
        },
        {
          markup: "レオ：{長年|ながねん}の{努力|どりょく}が{認|みと}められたんですね。",
          en: "Leo: Her years of effort have been recognized.",
        },
        {
          markup: "みか：ええ。これからの{活躍|かつやく}も{期待|きたい}してやみません。",
          en: "Mika: Yes. I sincerely look forward to her future work too.",
        },
      ],
    },
  ],
  "163-165": [
    {
      title: "ちいさなみせ",
      lines: [
        {
          markup: "けんじ：この{店|みせ}は、お{客様|きゃくさま}の{支|ささ}えなくしては{続|つづ}けられません。",
          en: "Kenji: This shop couldn't continue without our customers' support.",
        },
        {
          markup: "レオ：こちらこそ、いつもおいしいコーヒーをありがとうございます。",
          en: "Leo: Thank you for the wonderful coffee, as always.",
        },
        { markup: "けんじ：これからもよろしくお{願|ねが}いします。", en: "Kenji: I hope to see you again." },
      ],
    },
    {
      title: "おちあわせ",
      lines: [
        {
          markup: "レオ：{携帯|けいたい}の{電池|でんち}がなく、{連絡|れんらく}しようにもできませんでした。",
          en: "Leo: My phone battery died, so even though I wanted to contact you, I couldn't.",
        },
        {
          markup: "みか：{会|あ}えたのですから、{心配|しんぱい}するには{及|およ}びませんよ。",
          en: "Mika: We've found each other, so there's no need to worry.",
        },
        { markup: "レオ：ありがとうございます。", en: "Leo: Thank you." },
      ],
    },
  ],
  "166-169": [
    {
      title: "ほんのかんそう",
      lines: [
        {
          markup: "みか：この{本|ほん}は{何度|なんど}も{読|よ}むに{値|あたい}します。",
          en: "Mika: This book is worth reading many times.",
        },
        { markup: "レオ：そんなにおもしろいんですか。", en: "Leo: Is it that interesting?" },
        {
          markup: "みか：ええ、{読|よ}むたびに{新|あたら}しい{発見|はっけん}があります。",
          en: "Mika: Yes, I discover something new each time.",
        },
      ],
    },
    {
      title: "おそいかえり",
      lines: [
        {
          markup: "レオ：みかさんがまだ{帰|かえ}っていないなんて、{心配|しんぱい}ではありませんか。",
          en: "Leo: Aren't you worried that Mika isn't home yet?",
        },
        {
          markup:
            "けんじ：みかさんは{連絡|れんらく}なしに{帰|かえ}りが{遅|おそ}くなったためしがありません。さっき{電話|でんわ}がありました。",
          en: "Kenji: Mika has never come home late without getting in touch. She called a little while ago.",
        },
        { markup: "レオ：それなら{安心|あんしん}です。", en: "Leo: That's a relief, then." },
      ],
    },
  ],
  "170-172": [
    {
      title: "しょうたい",
      lines: [
        {
          markup: "みか：この{会|かい}にお{招|まね}きいただき、{光栄|こうえい}の{至|いた}りです。",
          en: "Mika: It's a great honor to be invited to this gathering.",
        },
        {
          markup: "{主催者|しゅさいしゃ}：お{越|こ}しいただき、ありがとうございます。",
          en: "Host: Thank you for coming.",
        },
        { markup: "みか：{皆|みな}さんにお{会|あ}いできてうれしいです。", en: "Mika: I'm delighted to meet everyone." },
      ],
    },
    {
      title: "まちのあじ",
      lines: [
        {
          markup: "レオ：このお{菓子|かし}は、この{町|まち}ならではの{味|あじ}ですね。",
          en: "Leo: This sweet has a flavor unique to this town.",
        },
        {
          markup: "けんじ：{地元|じもと}の{果物|くだもの}を{使|つか}っているんです。",
          en: "Kenji: It uses local fruit.",
        },
        { markup: "レオ：おいしいですね。", en: "Leo: It's delicious." },
      ],
    },
  ],
  "173-176": [
    {
      title: "はっぴょう",
      lines: [
        {
          markup: "みか：{結果|けっか}がどうであれ、{準備|じゅんび}したことは{無駄|むだ}になりません。",
          en: "Mika: Whatever the result, your preparation won't have been wasted.",
        },
        {
          markup: "レオ：そうですね。{緊張|きんちょう}はしていますが、やってみます。",
          en: "Leo: You're right. I'm nervous, but I'll try.",
        },
        { markup: "みか：{応援|おうえん}しています。", en: "Mika: I'm rooting for you." },
      ],
    },
    {
      title: "てんきとさんぽ",
      lines: [
        {
          markup: "レオ：{雨|あめ}とはいえ、{少|すこ}し{歩|ある}きたいですね。",
          en: "Leo: Even though it's raining, I'd like to walk a little.",
        },
        {
          markup: "みか：{近|ちか}くまでならいいですが、{無理|むり}はしないでください。",
          en: "Mika: Nearby is fine, but please don't overdo it.",
        },
        { markup: "レオ：はい、{傘|かさ}を{持|も}っていきます。", en: "Leo: All right, I'll take an umbrella." },
      ],
    },
  ],
  "177-179": [
    {
      title: "はれたあさ",
      lines: [
        {
          markup: "みか：{昨日|きのう}の{雨|あめ}とは{打|う}って{変|か}わって、{今日|きょう}は{快晴|かいせい}ですね。",
          en: "Mika: In complete contrast to yesterday's rain, today is beautifully clear.",
        },
        { markup: "レオ：{山|やま}までよく{見|み}えます。", en: "Leo: We can see the mountains clearly." },
        { markup: "みか：{散歩|さんぽ}に{行|い}きましょうか。", en: "Mika: Shall we go for a walk?" },
      ],
    },
    {
      title: "いそがしいひ",
      lines: [
        {
          markup: "レオ：{片付|かたづ}けはさておき、まず{昼|ひる}ごはんにしませんか。",
          en: "Leo: Putting the tidying aside, shall we have lunch first?",
        },
        {
          markup: "みか：そうですね。{午後|ごご}から{一緒|いっしょ}に{片付|かたづ}けましょう。",
          en: "Mika: Good idea. Let's tidy up together this afternoon.",
        },
        { markup: "レオ：ありがとうございます。", en: "Leo: Thank you." },
      ],
    },
  ],
  "180-183": [
    {
      title: "まつり",
      lines: [
        {
          markup: "みか：{音楽|おんがく}が{始|はじ}まるや{否|いな}や、{子|こ}どもたちは{踊|おど}り{出|だ}しました。",
          en: "Mika: As soon as the music began, the children started dancing.",
        },
        { markup: "レオ：みんな{楽|たの}しそうですね。", en: "Leo: Everyone looks like they're having fun." },
        {
          markup: "みか：ええ、{毎年|まいとし}の{楽|たの}しみです。",
          en: "Mika: Yes, it's something we look forward to every year.",
        },
      ],
    },
    {
      title: "あたらしいしごと",
      lines: [
        {
          markup: "レオ：この{研修|けんしゅう}を{機|き}に、{新|あたら}しい{仕事|しごと}を{始|はじ}めました。",
          en: "Leo: I used this training as an opportunity to start a new job.",
        },
        { markup: "みか：いよいよですね。", en: "Mika: The time has finally come." },
        { markup: "レオ：{緊張|きんちょう}しますが、{楽|たの}しみです。", en: "Leo: I'm nervous, but excited." },
      ],
    },
  ],
  "184-187": [
    {
      title: "さんぽがてら",
      lines: [
        {
          markup: "みか：{散歩|さんぽ}がてら、{本屋|ほんや}に{寄|よ}りませんか。",
          en: "Mika: Shall we stop by the bookshop while taking a walk?",
        },
        {
          markup: "レオ：いいですね。{探|さが}している{本|ほん}があります。",
          en: "Leo: Sounds good. There's a book I'm looking for.",
        },
        { markup: "みか：では、いっしょに{行|い}きましょう。", en: "Mika: Then let's go together." },
      ],
    },
    {
      title: "てんきしだい",
      lines: [
        {
          markup: "レオ：{明日|あした}の{予定|よてい}は{天気|てんき}いかんですね。",
          en: "Leo: Tomorrow's plans depend on the weather.",
        },
        {
          markup: "みか：ええ、{晴|は}れたら{公園|こうえん}にしましょう。",
          en: "Mika: Yes. If it's clear, let's go to the park.",
        },
        {
          markup: "レオ：{雨|あめ}なら{本屋|ほんや}で{会|あ}いましょう。",
          en: "Leo: If it rains, let's meet at the bookshop.",
        },
      ],
    },
  ],
  "188-190": [
    {
      title: "まつりのひ",
      lines: [
        {
          markup: "みか：{祭|まつ}りとあって、{駅前|えきまえ}はにぎやかですね。",
          en: "Mika: With the festival on, it's lively in front of the station.",
        },
        {
          markup: "レオ：いい{天気|てんき}も{相|あい}まって、{人|ひと}がたくさんいます。",
          en: "Leo: Combined with the good weather, it's brought out a lot of people.",
        },
        { markup: "みか：あちらの{屋台|やたい}に{行|い}ってみましょう。", en: "Mika: Let's go over to that stall." },
      ],
    },
    {
      title: "やくそく",
      lines: [
        {
          markup: "レオ：みんなに{手伝|てつだ}うと{言|い}った{手前|てまえ}、{途中|とちゅう}では{帰|かえ}れません。",
          en: "Leo: Having told everyone I'd help, I can't leave halfway through.",
        },
        { markup: "みか：じゃあ、わたしも{手伝|てつだ}います。", en: "Mika: Then I'll help too." },
        { markup: "レオ：ありがとう、{助|たす}かります。", en: "Leo: Thanks, that's a great help." },
      ],
    },
  ],
  "191-194": [
    {
      title: "けいかく",
      lines: [
        {
          markup: "みか：{前回|ぜんかい}の{意見|いけん}を{踏|ふ}まえて、{計画|けいかく}を{見直|みなお}しました。",
          en: "Mika: I revised the plan in light of the feedback from last time.",
        },
        {
          markup: "レオ：{参加者|さんかしゃ}の{希望|きぼう}にも{沿|そ}っていますね。",
          en: "Leo: It also reflects what the participants wanted.",
        },
        {
          markup: "みか：はい。{来週|らいしゅう}、もう{一度|いちど}{確認|かくにん}します。",
          en: "Mika: Yes. We'll check it again next week.",
        },
      ],
    },
    {
      title: "あたらしいきまり",
      lines: [
        {
          markup: "レオ：この{規則|きそく}は{来月|らいげつ}から{適用|てきよう}されるものとします。",
          en: "Leo: This rule shall apply from next month.",
        },
        {
          markup: "みか：{全員|ぜんいん}に{知|し}らせる{必要|ひつよう}がありますね。",
          en: "Mika: We need to let everyone know.",
        },
        {
          markup: "レオ：はい、{今日|きょう}{案内|あんない}を{送|おく}ります。",
          en: "Leo: Yes, I'll send a notice today.",
        },
      ],
    },
  ],
  "195-198": [
    {
      title: "まちぐるみ",
      lines: [
        {
          markup: "みか：この{祭|まつ}りは{子|こ}どもはおろか、{大人|おとな}にも{人気|にんき}があります。",
          en: "Mika: This festival is popular not just with children, but with adults too.",
        },
        {
          markup: "レオ：{町|まち}ぐるみで{準備|じゅんび}しているそうですね。",
          en: "Leo: I hear the whole town prepares for it.",
        },
        { markup: "みか：ええ、みんなで{楽|たの}しんでいます。", en: "Mika: Yes, everyone enjoys it together." },
      ],
    },
    {
      title: "えがお",
      lines: [
        {
          markup:
            "レオ：{試験|しけん}に{受|う}かったと{聞|き}いて、みかさんは{飛|と}び{上|あ}がらんばかりに{喜|よろこ}びました。",
          en: "Leo: When she heard she'd passed the exam, Mika was so happy she nearly jumped for joy.",
        },
        {
          markup: "けんじ：ずっと{頑張|がんば}っていましたからね。",
          en: "Kenji: She had worked hard for a long time.",
        },
        { markup: "レオ：{私|わたし}もうれしいです。", en: "Leo: I'm happy too." },
      ],
    },
  ],
  "199-201": [
    {
      title: "じゅんび",
      lines: [
        {
          markup: "みか：{相談|そうだん}に{相談|そうだん}を{重|かさ}ねて、やっと{予定|よてい}が{決|き}まりました。",
          en: "Mika: After discussion upon discussion, the schedule was finally decided.",
        },
        {
          markup: "レオ：{場所|ばしょ}といい{時間|じかん}といい、ちょうどいいですね。",
          en: "Leo: Both the place and the time are just right.",
        },
        { markup: "みか：{当日|とうじつ}が{楽|たの}しみです。", en: "Mika: I'm looking forward to the day." },
      ],
    },
    {
      title: "いそがしいあさ",
      lines: [
        {
          markup: "レオ：{朝|あさ}から{電話|でんわ}が{鳴|な}るわ、メールが{来|く}るわで{大変|たいへん}でした。",
          en: "Leo: The phone kept ringing and emails kept arriving all morning; it was hectic.",
        },
        { markup: "みか：もう{落|お}ち{着|つ}きましたか。", en: "Mika: Have things settled down now?" },
        { markup: "レオ：はい、やっと{一息|ひといき}つけます。", en: "Leo: Yes, I can finally catch my breath." },
      ],
    },
  ],
  "202-205": [
    {
      title: "しあい",
      lines: [
        {
          markup: "みか：{試合|しあい}に{勝|か}てるか{否|いな}かは、まだわかりません。",
          en: "Mika: We don't yet know whether we'll win the match.",
        },
        {
          markup: "レオ：{結果|けっか}がどうであれ、あくまでも{全力|ぜんりょく}で{挑|いど}みます。",
          en: "Leo: Whatever the result, we'll give it everything we've got.",
        },
        { markup: "みか：{応援|おうえん}しています。", en: "Mika: I'm rooting for you." },
      ],
    },
    {
      title: "あめのよほう",
      lines: [
        {
          markup: "レオ：{傘|かさ}を{持|も}って{出|で}たら、{案|あん}の{定|じょう}{雨|あめ}が{降|ふ}りました。",
          en: "Leo: I took an umbrella, and sure enough it rained.",
        },
        { markup: "みか：{用意|ようい}しておいてよかったですね。", en: "Mika: It's good you came prepared." },
        {
          markup: "レオ：ええ、{今日|きょう}はぬれずに{済|す}みました。",
          en: "Leo: Yes, I managed to stay dry today.",
        },
      ],
    },
  ],
  "206-210": [
    {
      title: "さいごのいっぱい",
      lines: [
        {
          markup: "けんじ：この{店|みせ}で{過|す}ごした{時間|じかん}は、まさに{一期一会|いちごいちえ}ですね。",
          en: "Kenji: The time we've spent in this shop really has been a once-in-a-lifetime encounter.",
        },
        {
          markup: "レオ：こんなにたくさんの{人|ひと}と{出会|であ}えるとは{思|おも}いませんでした。",
          en: "Leo: I never thought I'd meet so many people.",
        },
        { markup: "みか：これからも{学|まな}び{続|つづ}けましょう。", en: "Mika: Let's keep learning from here on." },
      ],
    },
    {
      title: "あたらしいほん",
      lines: [
        {
          markup: "レオ：{難|むずか}しい{本|ほん}も{少|すこ}しずつ{読|よ}めるようになりました。",
          en: "Leo: Little by little, I've become able to read difficult books too.",
        },
        {
          markup: "みか：{毎日|まいにち}{続|つづ}けた{成果|せいか}というわけですね。",
          en: "Mika: So that's the result of keeping at it every day.",
        },
        {
          markup: "レオ：ええ。でも、まだ{知|し}らない{言葉|ことば}はたくさんあります。",
          en: "Leo: Yes. But there are still many words I don't know.",
        },
      ],
    },
  ],
};

/** @param {string} groupId */
export function readingPracticeFor(groupId) {
  return READING_PRACTICES[groupId] || null;
}
