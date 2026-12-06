// @ts-check

import { conjugate } from "../conjugation.js";

/** @typedef {{ word: string, reading: string, type: string, tag?: string, label: string }} Example */

/** @type {Example[]} */
const verbs = [
  { label: "Ichidan", word: "食べる", reading: "たべる", type: "ichidan" },
  { label: "Godan", word: "飲む", reading: "のむ", type: "godan" },
  { label: "Godan · 行く exception", word: "行く", reading: "いく", type: "godan", tag: "v5k-s" },
  { label: "Irregular · する", word: "する", reading: "する", type: "suru" },
  { label: "Irregular · 来る", word: "来る", reading: "くる", type: "kuru" },
];

/** @type {Example[]} */
const adjectives = [
  { label: "い-adjective", word: "高い", reading: "たかい", type: "i-adjective" },
  { label: "な-adjective", word: "静か", reading: "しずか", type: "na-adjective" },
  { label: "Irregular · いい", word: "いい", reading: "いい", type: "i-adjective", tag: "adj-ix" },
];

/** @type {Example} */
const noun = { label: "Noun + copula", word: "雨", reading: "あめ", type: "na-adjective" };

/** @type {Example[]} */
const existenceVerbs = [
  { label: "Animate", word: "いる", reading: "いる", type: "ichidan" },
  { label: "Inanimate", word: "ある", reading: "ある", type: "godan" },
];

/** @type {Example[]} */
const phaseVerbs = [
  verbs[0],
  { label: "Godan", word: "読む", reading: "よむ", type: "godan" },
  { label: "する verb", word: "勉強する", reading: "べんきょうする", type: "suru" },
];

/** @type {Example[]} */
const respectfulVerbs = [
  { label: "Respectful · 読む", word: "お読みになる", reading: "およみになる", type: "godan" },
  { label: "Respectful · 帰る", word: "お帰りになる", reading: "おかえりになる", type: "godan" },
];

/** @type {Example[]} */
const humbleVerbs = [
  { label: "Humble · 持つ", word: "お持ちする", reading: "おもちする", type: "suru" },
  { label: "Humble · 案内する", word: "ご案内いたす", reading: "ごあんないいたす", type: "godan" },
];

/** @type {Example[]} */
const teVerbs = [
  { label: "Ichidan", word: "食べる", reading: "たべる", type: "ichidan" },
  { label: "Godan · う", word: "買う", reading: "かう", type: "godan" },
  { label: "Godan · つ", word: "待つ", reading: "まつ", type: "godan" },
  { label: "Godan · る", word: "帰る", reading: "かえる", type: "godan" },
  { label: "Godan · む", word: "飲む", reading: "のむ", type: "godan" },
  { label: "Godan · ぶ", word: "遊ぶ", reading: "あそぶ", type: "godan" },
  { label: "Godan · ぬ", word: "死ぬ", reading: "しぬ", type: "godan" },
  { label: "Godan · く", word: "書く", reading: "かく", type: "godan" },
  { label: "Godan · ぐ", word: "泳ぐ", reading: "およぐ", type: "godan" },
  { label: "Godan · す", word: "話す", reading: "はなす", type: "godan" },
  ...verbs.slice(2),
];

/**
 * @param {Example} example
 * @param {ReturnType<typeof conjugate>} forms
 * @param {string} id
 */
function form(example, forms, id) {
  const found = forms.find((row) => row.id === id);
  if (!found) throw new Error(`Missing conjugation ${id} for ${example.word}`);
  return { word: found.word, reading: found.reading };
}

/**
 * @param {{word: string, reading: string}} base
 * @param {string} suffix
 * @param {string} [readingSuffix]
 */
function append(base, suffix, readingSuffix = suffix) {
  return { word: base.word + suffix, reading: base.reading + readingSuffix };
}

/**
 * @param {Example} example
 * @param {string} id
 * @param {string} suffix
 * @param {string} type
 * @param {string} [readingSuffix]
 * @returns {Example}
 */
function derivedExample(example, id, suffix, type, readingSuffix = suffix) {
  return {
    ...append(form(example, conjugate(example), id), suffix, readingSuffix),
    label: example.label,
    type,
  };
}

/**
 * @param {Example} example
 * @returns {{word: string, reading: string}}
 */
function classicalStem(example) {
  if (example.type === "suru") {
    return { word: `${example.word.slice(0, -2)}せ`, reading: `${example.reading.slice(0, -2)}せ` };
  }
  const negative = form(example, conjugate(example), "nai");
  return { word: negative.word.slice(0, -2), reading: negative.reading.slice(0, -2) };
}

/**
 * @param {string} title
 * @param {string} note
 * @param {Example[]} examples
 * @param {string[]} columns
 * @param {(example: Example) => {word: string, reading: string}[]} cells
 */
function derivedTable(title, note, examples, columns, cells) {
  return {
    title,
    note,
    columns,
    rows: examples.map((example) => ({
      label: example.label,
      example: { word: example.word, reading: example.reading },
      cells: cells(example),
    })),
  };
}

/**
 * @param {string} title
 * @param {Example[]} examples
 * @param {boolean} politeOnly
 * @param {"basic" | "progressive" | "desire" | "potential" | "passive" | "causative" | "causativePassive"} paradigm
 * @param {string} extraNote
 */
function finiteTable(title, examples, politeOnly = false, paradigm = "basic", extraNote = "") {
  const columns = politeOnly
    ? ["Non-past affirmative", "Non-past negative", "Past affirmative", "Past negative"]
    : ["Plain affirmative", "Plain negative", "Polite affirmative", "Polite negative"];
  const rows = examples.flatMap((example) => {
    const forms = conjugate(example);
    const adjective = example.type.includes("adjective") || paradigm === "desire";
    const prefix = paradigm === "basic" && adjective ? "" : `${paradigm}-`;
    const ids = adjective ? ["present", "negative", "past", "pastNegative"] : ["", "negative", "past", "past-negative"];
    const getId = (index, politeness) => `${prefix}${ids[index]}${prefix && !ids[index] ? "" : "-"}${politeness}`;
    if (politeOnly) {
      return [
        {
          label: example.label,
          example: { word: example.word, reading: example.reading },
          cells: ids.map((_, index) => form(example, forms, getId(index, "polite"))),
        },
      ];
    }
    return [0, 2].map((index) => ({
      label: `${example.label} · ${index === 0 ? "non-past" : "past"}`,
      example: { word: example.word, reading: example.reading },
      cells: [
        form(example, forms, getId(index, "plain")),
        form(example, forms, getId(index + 1, "plain")),
        form(example, forms, getId(index, "polite")),
        form(example, forms, getId(index + 1, "polite")),
      ],
    }));
  });
  let note = "Non-past can describe the present or future, depending on context.";
  if (examples.some((example) => example.type === "na-adjective")) {
    note += " じゃない and じゃないです are common alternatives to ではない and ではありません.";
  }
  if (paradigm === "progressive") {
    note += " ている can express an ongoing action, a habit, or a resulting state, depending on the verb.";
  }
  if (paradigm === "causativePassive") {
    note += " These are full forms; many Godan verbs also have a shorter form.";
  }
  if (extraNote) note += ` ${extraNote}`;
  return { title, note, columns, rows };
}

/**
 * @param {string} title
 * @param {string} note
 * @param {Example[]} examples
 * @param {string[]} columns
 * @param {(example: Example) => string[]} ids
 */
function formTable(title, note, examples, columns, ids) {
  return {
    title,
    note,
    columns,
    rows: examples.map((example) => {
      const forms = conjugate(example);
      return {
        label: example.label,
        example: { word: example.word, reading: example.reading },
        cells: ids(example).map((id) => form(example, forms, id)),
      };
    }),
  };
}

function teTable() {
  return formTable(
    "Building the て-form",
    "The て-form connects expressions; the final predicate supplies tense and politeness.",
    teVerbs,
    ["て-form"],
    () => ["te"],
  );
}

function negativeVolitionalTable() {
  return derivedTable(
    "Literary negative volitional: まい",
    "These are dictionary-form variants. Ichidan verbs also allow the stem + まい; する and 来る have shorter すまい and こまい variants.",
    verbs,
    ["Positive volitional", "Negative volitional"],
    (example) => [
      form(example, conjugate(example), "volitional-plain"),
      append({ word: example.word, reading: example.reading }, "まい"),
    ],
  );
}

/**
 * Tables are attached to the section that actually teaches each form.
 * @param {string} slug
 * @param {string} sectionId
 */
export function lessonConjugationTables(slug, sectionId) {
  if (slug === "i-am-not-an-iced-coffee" && sectionId === "polite-negatives-janai-desu") {
    return [
      formTable(
        "Polite noun predicates",
        "じゃないです is a common conversational alternative to ではありません.",
        [
          { label: "Noun + copula", word: "学生", reading: "がくせい", type: "na-adjective" },
          { label: "Noun + copula", word: "コーヒー", reading: "こーひー", type: "na-adjective" },
        ],
        ["Polite affirmative", "Polite negative"],
        () => ["present-polite", "negative-polite"],
      ),
    ];
  }
  if (slug === "polite-verbs-refusing-karaoke" && sectionId === "four-masu-tenses") {
    return [finiteTable("Polite verb forms", verbs, true)];
  }
  if (slug === "two-adjectives-judgmental-cat") {
    if (sectionId === "i-adjectives") return [finiteTable("い-adjective forms", adjectives.slice(0, 1))];
    if (sectionId === "na-adjectives") return [finiteTable("な-adjective forms", adjectives.slice(1, 2))];
    if (sectionId === "impostors-and-ii") return [finiteTable("Irregular いい", adjectives.slice(2))];
  }
  if (slug === "adjectives-adverbs-becoming" && sectionId === "adjectives-to-adverbs") {
    return [
      formTable(
        "Adjective adverbs",
        "These forms modify verbs and are not complete predicates.",
        adjectives,
        ["Adverbial form"],
        () => ["adverb"],
      ),
    ];
  }
  if (slug === "adjectives-adverbs-becoming" && sectionId === "chaining-adjectives") {
    return [
      formTable(
        "Connecting adjectives",
        "These connective forms do not carry the final predicate's tense or politeness.",
        adjectives,
        ["Connective form"],
        () => ["te"],
      ),
    ];
  }
  if (slug === "adjectives-adverbs-becoming" && sectionId === "becoming-naru") {
    const examples = adjectives.map((example) => derivedExample(example, "adverb", "なる", "godan"));
    return [finiteTable("Becoming: くなる / になる", examples)];
  }
  if (slug === "adjectives-adverbs-becoming" && sectionId === "too-much-sugiru") {
    const excess = [
      ...adjectives.map((example) => ({
        ...form(example, conjugate(example), "too"),
        label: example.label,
        type: "ichidan",
      })),
      ...verbs.map((example) => derivedExample(example, "formal", "すぎる", "ichidan")),
    ];
    return [finiteTable("Excessive degree and action: すぎる", excess)];
  }
  if (slug === "polite-prefixes-and-how-to" && sectionId === "verb-stem-plus-kata") {
    return [
      derivedTable(
        "Making 'how to': ます-stem + 方",
        "The result is a noun, not a verb tense; 方 is read かた in these compounds.",
        verbs,
        ["ます-stem", "Way of doing"],
        (example) => {
          const stem = form(example, conjugate(example), "formal");
          return [stem, append(stem, "方", "かた")];
        },
      ),
    ];
  }
  if (slug === "cat-on-the-counter-iru-aru" && sectionId === "iru-vs-aru") {
    return [finiteTable("Existence verbs", existenceVerbs)];
  }
  if (slug === "swiss-army-knife-te-form" && sectionId === "building-te-form") return [teTable()];
  if (slug === "requests-permission-and-rules" && sectionId === "requests-te-and-naide") {
    return [
      formTable(
        "Positive and negative requests",
        "These are polite requests; their appropriateness still depends on context.",
        verbs,
        ["Please do", "Please do not"],
        () => ["request", "negative-request"],
      ),
    ];
  }
  if (slug === "still-eating-or-already-married" && sectionId === "three-jobs-of-teiru") {
    return [finiteTable("ている forms", verbs, false, "progressive")];
  }
  if (slug === "prepared-states-and-without-doing" && sectionId === "without-doing-naide") {
    return [
      formTable(
        "Without doing: ないで",
        "ないで connects to another action; the final predicate supplies tense and politeness.",
        verbs,
        ["Plain negative", "Without doing"],
        () => ["nai", "naide"],
      ),
    ];
  }
  if (slug === "prepared-states-and-without-doing" && sectionId === "prepared-state-te-aru") {
    const examples = [
      { label: "Ichidan · prepared state", word: "並べてある", reading: "ならべてある", type: "godan", tag: "v5r-i" },
      { label: "Godan · prepared state", word: "書いてある", reading: "かいてある", type: "godan", tag: "v5r-i" },
    ];
    return [
      finiteTable(
        "Prepared states: てある",
        examples,
        false,
        "basic",
        "Plain 〜てない can also be a contraction of 〜ていない; context distinguishes the intended state.",
      ),
    ];
  }
  if (slug === "wants-and-intentions" && sectionId === "want-to-do-tai") {
    return [finiteTable("Wanting to do: たい", verbs, false, "desire")];
  }
  if (slug === "wants-and-intentions" && sectionId === "want-a-thing-ga-hoshii") {
    return [
      finiteTable("Wanting a thing: ほしい", [
        { label: "い-adjective", word: "ほしい", reading: "ほしい", type: "i-adjective" },
      ]),
      finiteTable(
        "Showing another person's desire: がる",
        [
          { label: "Wanting a thing", word: "ほしがる", reading: "ほしがる", type: "godan" },
          { label: "Wanting to do", word: "食べたがる", reading: "たべたがる", type: "godan" },
        ],
        false,
        "basic",
        "Often used in 〜がっている for observable feelings or desire.",
      ),
    ];
  }
  if (slug === "experiences-abilities-tari" && sectionId === "ta-form-and-experience") {
    return [
      formTable(
        "Plain past: た-form",
        "The た-form is the plain past affirmative and also builds ことがある.",
        teVerbs,
        ["Plain past"],
        () => ["ta"],
      ),
    ];
  }
  if (slug === "experiences-abilities-tari" && sectionId === "representative-actions-tari") {
    return [
      formTable(
        "Listing actions: たり",
        "たり lists representative actions; the final する carries tense and politeness.",
        teVerbs,
        ["たり-form"],
        () => ["tari"],
      ),
    ];
  }
  if (slug === "must-do-and-friendly-advice" && sectionId === "obligation-must-do") {
    return [
      derivedTable(
        "Obligation and no obligation",
        "Both patterns start with the negative verb. なくてもいい means the action is optional, not prohibited.",
        verbs,
        ["Must do (polite)", "Need not do (polite)"],
        (example) => {
          const negative = form(example, conjugate(example), "nai");
          const stem = { word: negative.word.slice(0, -1), reading: negative.reading.slice(0, -1) };
          return [append(negative, "といけません"), append(stem, "くてもいいです")];
        },
      ),
    ];
  }
  if (slug === "explaining-yourself-ndesu" && sectionId === "how-to-attach-ndesu") {
    return [
      derivedTable(
        "Explanatory んです",
        "Use plain forms before んです; affirmative non-past nouns and な-adjectives use な instead of だ.",
        [...verbs, ...adjectives, noun],
        ["Non-past affirmative", "Non-past negative", "Past affirmative", "Past negative"],
        (example) => {
          const forms = conjugate(example);
          const adjective = example.type.includes("adjective");
          const ids = adjective
            ? ["present-plain", "negative-plain", "past-plain", "pastNegative-plain"]
            : ["basic-plain", "basic-negative-plain", "basic-past-plain", "basic-past-negative-plain"];
          return ids.map((id, index) => {
            const base = form(example, forms, id);
            if (index === 0 && example.type === "na-adjective") {
              return append({ word: example.word, reading: example.reading }, "なんです");
            }
            return append(base, "んです");
          });
        },
      ),
    ];
  }
  if (slug === "casual-speech-without-dueling-boss" && sectionId === "four-plain-forms") {
    return [finiteTable("Verb forms", verbs), finiteTable("Adjective and noun forms", [...adjectives, noun])];
  }
  if (slug === "casual-speech-without-dueling-boss" && sectionId === "past-continuous-te-ita") {
    return [finiteTable("Ongoing and resulting states: ている", verbs, false, "progressive")];
  }
  if (slug === "noun-modifiers-relative-clauses" && sectionId === "adjective-to-noun-sa") {
    return [
      derivedTable(
        "Turning adjectives into nouns: さ",
        "The result names a quality and is a noun, not an inflected predicate.",
        adjectives,
        ["Noun"],
        (example) => {
          if (example.type === "na-adjective") return [append(example, "さ")];
          const adverb = form(example, conjugate(example), "adverb");
          return [append({ word: adverb.word.slice(0, -1), reading: adverb.reading.slice(0, -1) }, "さ")];
        },
      ),
    ];
  }
  if (slug === "easy-hard-yasui-nikui-zurai") {
    const suffixes = {
      "yasui-easy-and-prone": ["Easy or prone: やすい", "やすい"],
      "nikui-objective-difficulty": ["Difficulty or resistance: にくい", "にくい"],
      "zurai-emotional-physical-friction": ["Personal difficulty: づらい", "づらい"],
    };
    const selected = suffixes[sectionId];
    if (selected) {
      const examples = verbs.map((example) => derivedExample(example, "formal", selected[1], "i-adjective"));
      return [finiteTable(selected[0], examples)];
    }
  }
  if (slug === "asking-favors-te-hoshii" && sectionId === "wanting-others-te-hoshii") {
    const examples = verbs.map((example) => derivedExample(example, "te", "ほしい", "i-adjective"));
    return [
      finiteTable(
        "Wanting someone to act: てほしい",
        examples,
        false,
        "basic",
        "てほしくない means not wanting the action; ないでほしい expresses wanting someone not to act.",
      ),
    ];
  }
  if (slug === "potential-verbs-can-do" && sectionId === "potential-conjugation") {
    return [finiteTable("Potential verb forms", verbs, false, "potential")];
  }
  if (slug === "conditionals-to-and-ba" && sectionId === "hypothetical-ba") {
    return [
      formTable(
        "Conditional ば",
        "These forms express a condition; the final predicate supplies politeness.",
        [...verbs, adjectives[0], adjectives[2]],
        ["Affirmative condition", "Negative condition"],
        (example) => (example.type === "i-adjective" ? ["ba", "negativeBa"] : ["ba", "negative-ba"]),
      ),
      formTable(
        "な-adjective and noun conditions",
        "なら responds to a premise; でなければ expresses a negative condition. They are not interchangeable in every context.",
        [adjectives[1], noun],
        ["If it is", "If it is not"],
        () => ["nara", "negativeBa"],
      ),
    ];
  }
  if (slug === "conditionals-tara-and-nara" && sectionId === "all-purpose-tara") {
    return [
      formTable(
        "Conditional たら",
        "The past-shaped ending does not necessarily mean past time; the final predicate supplies politeness.",
        [...verbs, ...adjectives, noun],
        ["Affirmative condition", "Negative condition"],
        (example) =>
          example.type.includes("adjective") ? ["tara", "negativeTara"] : ["tara-plain", "negative-tara-plain"],
      ),
    ];
  }
  if (slug === "conditionals-tara-and-nara" && sectionId === "contextual-nara") {
    return [
      derivedTable(
        "Responding to a premise: なら",
        "なら attaches to the plain predicate; nouns and な-adjectives omit affirmative だ. The result is a condition, not a past tense.",
        [...verbs, ...adjectives, noun],
        ["Affirmative premise", "Negative premise"],
        (example) => {
          const forms = conjugate(example);
          const adjective = example.type.includes("adjective");
          const positive =
            example.type === "na-adjective"
              ? { word: example.word, reading: example.reading }
              : form(example, forms, adjective ? "present-plain" : "basic-plain");
          const negative = form(example, forms, adjective ? "negative-plain" : "basic-negative-plain");
          return [append(positive, "なら"), append(negative, "なら")];
        },
      ),
    ];
  }
  if (slug === "volitional-and-plans" && sectionId === "volitional-conjugation") {
    return [
      formTable(
        "Volitional and polite suggestions",
        "The volitional expresses intention or an invitation; these are not past or negative forms.",
        verbs,
        ["Plain volitional", "Polite suggestion"],
        () => ["volitional-plain", "volitional-polite"],
      ),
    ];
  }
  if (slug === "making-changes-and-mama" && sectionId === "making-changes-ku-suru-ni-suru") {
    const examples = adjectives.map((example) => derivedExample(example, "adverb", "する", "suru"));
    return [finiteTable("Making a change: くする / にする", examples)];
  }
  if (slug === "trying-prepping-regret") {
    const suffixes = {
      "try-and-see-te-miru": ["Trying: てみる", "みる", "ichidan"],
      "prep-ahead-te-oku": ["Preparing: ておく", "おく", "godan"],
      "regret-completion-te-shimau": ["Completion or regret: てしまう", "しまう", "godan"],
    };
    const selected = suffixes[sectionId];
    if (selected) {
      const examples = verbs.map((example) => derivedExample(example, "te", selected[1], selected[2]));
      return [finiteTable(selected[0], examples)];
    }
  }
  if (slug === "starting-continuing-finishing") {
    const suffixes = {
      "hajimeru-vs-dasu": [
        ["Starting gradually: 始める", "始める", "はじめる", "ichidan"],
        ["Starting suddenly: 出す", "出す", "だす", "godan"],
      ],
      "tsuzukeru-continuing": [["Continuing: 続ける", "続ける", "つづける", "ichidan"]],
      "owaru-finishing-completely": [["Finishing: 終わる", "終わる", "おわる", "godan"]],
    };
    const selected = suffixes[sectionId];
    if (selected)
      return selected.map(([title, suffix, reading, type]) =>
        finiteTable(
          title,
          phaseVerbs.map((example) => derivedExample(example, "formal", suffix, type, reading)),
        ),
      );
  }
  if (slug === "purpose-and-necessity" && sectionId === "formal-obligation-nakereba") {
    return [
      derivedTable(
        "Obligation: なければ",
        "The negative conditional combines with いけない or ならない to express obligation; the final expression supplies politeness.",
        verbs,
        ["Plain obligation", "Polite obligation"],
        (example) => {
          const conditional = form(example, conjugate(example), "negative-ba");
          return [append(conditional, "ならない"), append(conditional, "なりません")];
        },
      ),
    ];
  }
  if (slug === "commands-nasai-and-na" && sectionId === "firm-guidance-nasai") {
    return [
      derivedTable(
        "Commands and prohibitions",
        "なさい is firm top-down guidance; dictionary form + な is a blunt prohibition. Neither is a general polite request.",
        verbs,
        ["Firm instruction", "Blunt prohibition"],
        (example) => {
          const forms = conjugate(example);
          return [append(form(example, forms, "formal"), "なさい"), form(example, forms, "prohibitive")];
        },
      ),
    ];
  }
  if (slug === "two-faces-of-souda" && sectionId === "visual-appearance-souda") {
    return [
      finiteTable("Appearance: そうだ", [
        { label: "い-adjective", word: "おいしそう", reading: "おいしそう", type: "na-adjective" },
        { label: "な-adjective", word: "元気そう", reading: "げんきそう", type: "na-adjective" },
        { label: "Irregular · いい", word: "よさそう", reading: "よさそう", type: "na-adjective" },
        { label: "Verb", word: "降りそう", reading: "ふりそう", type: "na-adjective" },
        { label: "Negative · ない", word: "高くなさそう", reading: "たかくなさそう", type: "na-adjective" },
      ]),
    ];
  }
  if (slug === "seems-like-youda-mitai-rashii" && sectionId === "external-hearsay-and-typicality-rashii") {
    return [
      finiteTable(
        "Typicality: らしい",
        [
          { label: "Noun + らしい", word: "春らしい", reading: "はるらしい", type: "i-adjective" },
          { label: "Noun + らしい", word: "彼女らしい", reading: "かのじょらしい", type: "i-adjective" },
        ],
        false,
        "basic",
        "These examples describe typicality; hearsay らしい has a different meaning.",
      ),
    ];
  }
  if (slug === "senses-noticing-and-garu" && sectionId === "third-person-garu-and-gari") {
    return [
      finiteTable("Showing feelings: がる", [
        { label: "い-adjective → Godan verb", word: "寒がる", reading: "さむがる", type: "godan" },
        { label: "い-adjective → Godan verb", word: "怖がる", reading: "こわがる", type: "godan" },
        { label: "Desire → Godan verb", word: "ほしがる", reading: "ほしがる", type: "godan" },
      ]),
    ];
  }
  if (slug === "first-steps-honorific-keigo" && sectionId === "golden-rule-of-keigo") {
    return [
      finiteTable("Irregular honorific verbs", [
        {
          label: "Honorific · いらっしゃる",
          word: "いらっしゃる",
          reading: "いらっしゃる",
          type: "godan",
          tag: "v5aru",
        },
        { label: "Honorific · なさる", word: "なさる", reading: "なさる", type: "godan", tag: "v5aru" },
        { label: "Honorific · おっしゃる", word: "おっしゃる", reading: "おっしゃる", type: "godan", tag: "v5aru" },
      ]),
    ];
  }
  if (slug === "first-steps-honorific-keigo" && sectionId === "productive-o-ni-naru") {
    return [
      finiteTable(
        "Respectful お〜になる",
        respectfulVerbs,
        false,
        "basic",
        "Use these forms for the respected person's actions, not your own.",
      ),
    ];
  }
  if (slug === "first-steps-humble-keigo" && sectionId === "humble-itashimasu") {
    return [
      finiteTable(
        "Humble verbs",
        [
          { label: "Humble · する", word: "いたす", reading: "いたす", type: "godan" },
          { label: "Humble · 行く / 来る", word: "参る", reading: "まいる", type: "godan" },
          { label: "Humble · 言う", word: "申す", reading: "もうす", type: "godan" },
        ],
        false,
        "basic",
        "Humble forms describe the speaker's or in-group's actions in relation to others.",
      ),
    ];
  }
  if (slug === "passive-voice-n4" && sectionId === "passive-conjugation") {
    return [finiteTable("Passive verb forms", verbs, false, "passive")];
  }
  if (slug === "causative-and-causative-passive-n4") {
    if (sectionId === "causative-conjugation") return [finiteTable("Causative verb forms", verbs, false, "causative")];
    if (sectionId === "causative-passive-saserareru") {
      return [
        finiteTable("Causative-passive forms", verbs, false, "causativePassive"),
        formTable(
          "Shortened Godan causative-passive",
          "Most Godan verbs can shorten せられる to される; verbs ending in す retain the full form.",
          verbs.slice(1, 3),
          ["Full form", "Shortened form"],
          () => ["causativePassive-plain", "contracted-causative-passive"],
        ),
      ];
    }
  }
  if (slug === "without-doing-zuni-irarenai" && sectionId === "without-doing-zuni") {
    return [
      derivedTable(
        "Without doing: ずに",
        "A formal connective, not a standalone tense or polite predicate. する uses せずに.",
        verbs,
        ["Everyday connective", "Formal connective"],
        (example) => [form(example, conjugate(example), "naide"), append(classicalStem(example), "ずに")],
      ),
    ];
  }
  if (slug === "tendencies-darake-gachi-ppoi" && sectionId === "ppoi-and-teki") {
    return [
      finiteTable("Tendencies and qualities: っぽい", [
        { label: "Noun + っぽい", word: "子どもっぽい", reading: "こどもっぽい", type: "i-adjective" },
        { label: "Verb stem + っぽい", word: "忘れっぽい", reading: "わすれっぽい", type: "i-adjective" },
        { label: "Adjective stem + っぽい", word: "白っぽい", reading: "しろっぽい", type: "i-adjective" },
      ]),
    ];
  }
  if (slug === "compound-verbs-part-1" && sectionId === "jumbo-ramen-and-proposal-scene") {
    return [
      finiteTable("Compound verbs: conjugate the final verb", [
        { label: "Godan · 切る", word: "食べ切る", reading: "たべきる", type: "godan" },
        { label: "Ichidan · 上げる", word: "書き上げる", reading: "かきあげる", type: "ichidan" },
        { label: "Godan · 直す", word: "やり直す", reading: "やりなおす", type: "godan" },
        { label: "Godan · 合う", word: "話し合う", reading: "はなしあう", type: "godan" },
      ]),
    ];
  }
  if (slug === "compound-verbs-part-1" && sectionId === "kiru-and-kirenai") {
    return [
      finiteTable(
        "Finishing completely: potential 〜切れる",
        [
          { label: "Godan · 食べ切る", word: "食べ切る", reading: "たべきる", type: "godan" },
          { label: "Godan · 読み切る", word: "読み切る", reading: "よみきる", type: "godan" },
        ],
        false,
        "potential",
        "The negative 〜切れない says there is too much to finish.",
      ),
    ];
  }
  if (slug === "compound-verbs-part-2" && sectionId === "mystery-novel-scene") {
    return [
      finiteTable("Compound predicates: conjugate the final part", [
        { label: "Godan · 込む", word: "考え込む", reading: "かんがえこむ", type: "godan" },
        { label: "Ichidan · かける", word: "言いかける", reading: "いいかける", type: "ichidan" },
        { label: "Godan · 通す", word: "やり通す", reading: "やりとおす", type: "godan" },
        { label: "い-adjective · がたい", word: "信じがたい", reading: "しんじがたい", type: "i-adjective" },
      ]),
    ];
  }
  if (slug === "surviving-conference-room-keigo" && sectionId === "tamae-superior-command") {
    return [
      derivedTable(
        "Superior's command: たまえ",
        "A dated, top-down command, not a polite request to a superior.",
        verbs,
        ["ます-stem", "Command"],
        (example) => {
          const stem = form(example, conjugate(example), "formal");
          return [stem, append(stem, "たまえ")];
        },
      ),
    ];
  }
  if (slug === "respectful-humble-baito-keigo" && sectionId === "productive-keigo-templates") {
    return [
      finiteTable("Respectful お〜になる", respectfulVerbs, false, "basic", "Use for another person's actions."),
      finiteTable(
        "Humble お〜する / ご〜いたす",
        humbleVerbs,
        false,
        "basic",
        "Use for your own or your in-group's actions that relate to or benefit the other person.",
      ),
    ];
  }
  if (slug === "cushion-words-business-emails" && sectionId === "kanenai-risk-warning") {
    return [
      finiteTable(
        "Unable versus risk: かねる / かねない",
        [{ label: "Verb stem + かねる", word: "言いかねる", reading: "いいかねる", type: "ichidan" }],
        false,
        "basic",
        "かねる means being unable or unwilling; かねない instead warns that something undesirable might happen.",
      ),
    ];
  }
  if (slug === "classic-negatives-zaru-o-enai" && sectionId === "classical-nu-and-nebanaranai") {
    return [
      derivedTable(
        "Classical negative and obligation",
        "These literary forms use the negative stem; する changes to せ. ねばならない expresses obligation.",
        verbs,
        ["Plain negative", "Classical negative", "Formal obligation"],
        (example) => [
          form(example, conjugate(example), "nai"),
          append(classicalStem(example), "ぬ"),
          append(classicalStem(example), "ねばならない"),
        ],
      ),
    ];
  }
  if (slug === "classic-negatives-zaru-o-enai" && sectionId === "zaru-o-enai-no-choice") {
    return [
      derivedTable(
        "Reluctant necessity: ざるを得ない",
        "This formal expression uses the classical negative stem; する becomes せざるを得ない.",
        verbs,
        ["No choice but to"],
        (example) => [append(classicalStem(example), "ざるを得ない", "ざるをえない")],
      ),
    ];
  }
  if (slug === "will-not-and-cannot-afford-n2" && sectionId === "mai-and-youka-maika") {
    return [negativeVolitionalTable()];
  }
  if (slug === "possible-impossible-eru-kkonai" && sectionId === "eru-uru-and-enai") {
    return [
      finiteTable(
        "Formal possibility: 得る",
        [
          { label: "Godan stem + 得る", word: "あり得る", reading: "ありえる", type: "ichidan" },
          { label: "Godan stem + 得る", word: "起こり得る", reading: "おこりえる", type: "ichidan" },
        ],
        false,
        "basic",
        "The dictionary form can also be read うる; inflected forms use え.",
      ),
    ];
  }
  if (slug === "written-conjunctions-news" && sectionId === "renyoukei-chaining") {
    return [
      formTable(
        "Formal verb connectives",
        "The ます-stem links clauses in writing; it is not a complete polite predicate.",
        verbs,
        ["て-form", "Written connective"],
        () => ["te", "formal"],
      ),
    ];
  }
  if (slug === "beku-and-ngatameni-n1" && sectionId === "beku-ngatameni") {
    return [
      derivedTable(
        "Formal and literary purpose",
        "These are connective purpose expressions, not finite tenses. する also has すべく, and its classical stem is せ.",
        verbs,
        ["Formal purpose", "Literary purpose"],
        (example) => [
          append({ word: example.word, reading: example.reading }, "べく"),
          append(classicalStem(example), "んがために"),
        ],
      ),
    ];
  }
  if (slug === "classical-prohibitions-bekarazu" && sectionId === "bekarazu-bekarazaru") {
    return [
      derivedTable(
        "Classical prohibition: べからず",
        "べからず ends a prohibition; べからざる modifies a following noun. する also allows the shorter すべからず / すべからざる.",
        verbs,
        ["Prohibition", "Before a noun"],
        (example) => {
          const base = { word: example.word, reading: example.reading };
          return [append(base, "べからず"), append(base, "べからざる")];
        },
      ),
    ];
  }
  if (slug === "cannot-leave-undone-okanai" && sectionId === "zuniha-okanai-temiseru") {
    return [
      derivedTable(
        "Unstoppable action: ずにはおかない",
        "This literary expression uses the classical negative stem; する becomes せずにはおかない.",
        verbs,
        ["Cannot leave undone"],
        (example) => [append(classicalStem(example), "ずにはおかない")],
      ),
    ];
  }
  if (slug === "forced-by-fate-yoginaku" && sectionId === "hame-shimatsu-zujimai") {
    return [
      derivedTable(
        "Ending up without doing: ずじまい",
        "Use the classical negative stem; する becomes せずじまい. The following copula carries tense and politeness.",
        verbs,
        ["Never got around to"],
        (example) => [append(classicalStem(example), "ずじまい")],
      ),
    ];
  }
  if (slug === "not-even-dani-sura-taritomo" && sectionId === "zutomo-moshinaide") {
    return [
      derivedTable(
        "Even without doing: ずとも",
        "This literary connective uses the classical negative stem; する becomes せずとも.",
        verbs,
        ["Even without doing"],
        (example) => [append(classicalStem(example), "ずとも")],
      ),
    ];
  }
  if (slug === "no-matter-youga-youto" && sectionId === "paired-extremes-izureni") {
    return [negativeVolitionalTable()];
  }
  if (slug === "vivid-similes-nbakarini" && sectionId === "n1-197-nbakarini-tobakarini") {
    return [
      derivedTable(
        "As if about to: んばかりに",
        "This literary connective uses the classical stem; する becomes せんばかりに. The final predicate carries tense and politeness.",
        verbs,
        ["As if about to"],
        (example) => [append(classicalStem(example), "んばかりに")],
      ),
    ];
  }
  return [];
}
