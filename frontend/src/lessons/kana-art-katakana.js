// @ts-check

/**
 * Wrap SVG illustration primitives in a clean 100x100 storybook icon.
 * @param {string} inner
 * @param {string} label
 */
const pic = (inner, label) =>
  `<svg class="koza-kana-svg" viewBox="0 0 100 100" role="img" aria-label="${label}">${inner}</svg>`;

/** @type {Record<string, import("./kana-mnemonics.js").KanaMnemonic>} */
export const KATAKANA_MNEMONICS = {
  ア: {
    kana: "ア",
    romaji: "a",
    cue: "Sharp steel axe",
    story: "A gleaming steel axe head on a wooden handle angled to the right—'A' is for axe!",
    svg: pic(
      '<path d="M52 24 C48 50 40 70 28 84" stroke="#9e6b3b" stroke-width="8" stroke-linecap="round"/><path d="M22 20 H78 C78 36 68 48 50 48 L48 30 H22 Z" fill="#b8c4d0" stroke="#475569" stroke-width="2.8"/><path d="M68 24 C70 34 64 42 56 44" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none"/>',
      "Illustrated steel axe with wooden handle for katakana ア",
    ),
  },
  イ: {
    kana: "イ",
    romaji: "i",
    cue: "Artist's wooden easel",
    story: "A slanted wooden easel holding a tilted painting canvas—'ee' for easel!",
    svg: pic(
      '<path d="M54 38 V84 M36 82 L56 38 L74 82" stroke="#9e6b3b" stroke-width="5.5" stroke-linecap="round" fill="none"/><polygon points="22,42 74,18 82,34 30,58" fill="#f5f0e1" stroke="#6e4720" stroke-width="2.8"/><circle cx="52" cy="36" r="6" fill="#e05a47"/>',
      "Illustrated artist easel with painted canvas for katakana イ",
    ),
  },
  ウ: {
    kana: "ウ",
    romaji: "u",
    cue: "Knight's angular helmet",
    story: "A sleek medieval knight's helmet with a crest plume on top—the angular twin of う!",
    svg: pic(
      '<path d="M50 12 V28" stroke="#e05a47" stroke-width="7" stroke-linecap="round"/><path d="M24 28 H76 V48 C76 68 58 80 40 84 C36 68 24 62 24 48 Z" fill="#9fb0c2" stroke="#3b4754" stroke-width="2.8"/><path d="M36 46 H66" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>',
      "Illustrated knight helmet with red plume for katakana ウ",
    ),
  },
  エ: {
    kana: "エ",
    romaji: "e",
    cue: "Elevator doors & steel I-beam",
    story: "Closed silver elevator doors framed by top and bottom tracks—'e' for elevator!",
    svg: pic(
      '<rect x="22" y="24" width="56" height="54" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><path d="M50 24 V78" stroke="#334155" stroke-width="3.5"/><path d="M16 24 H84 M16 78 H84" stroke="#475569" stroke-width="6" stroke-linecap="round"/><polygon points="44,16 50,10 56,16" fill="#5ca87c"/>',
      "Illustrated silver elevator doors for katakana エ",
    ),
  },
  オ: {
    kana: "オ",
    romaji: "o",
    cue: "Opera singer striking a pose",
    story: "A tuxedoed opera singer on stage with arms flung wide and leg sweeping out singing 'Oooooh!'",
    svg: pic(
      '<circle cx="54" cy="18" r="8" fill="#f2c49b" stroke="#7d4e2a" stroke-width="2.4"/><path d="M20 36 H82" stroke="#3b4754" stroke-width="6" stroke-linecap="round"/><path d="M54 26 V80 L44 74" stroke="#3b4754" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M54 40 L24 72" stroke="#c94a38" stroke-width="6" stroke-linecap="round"/><circle cx="76" cy="22" r="3" fill="#e8b954"/>',
      "Illustrated opera singer striking a pose for katakana オ",
    ),
  },
  カ: {
    kana: "カ",
    romaji: "ka",
    cue: "Katana blade cutting clean",
    story: "A gleaming samurai katana curving sharply—the crisp twin of hiragana か without the dot!",
    svg: pic(
      '<path d="M22 36 H74 C72 58 66 76 54 80 L46 72 C56 66 60 52 60 44 H22 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.8"/><path d="M46 16 C42 46 34 68 20 84" stroke="#8c5828" stroke-width="6" stroke-linecap="round"/><rect x="38" y="32" width="16" height="6" rx="2" fill="#d4a03a"/>',
      "Illustrated curved katana blade for katakana カ",
    ),
  },
  キ: {
    kana: "キ",
    romaji: "ki",
    cue: "Brass key teeth (top half of き)",
    story: "The crisp upper shaft and double teeth of a golden skeleton key—'ki' = key!",
    svg: pic(
      '<path d="M44 14 L58 84" stroke="#d4a03a" stroke-width="8" stroke-linecap="round"/><path d="M22 34 L74 26 M18 56 L82 46" stroke="#d4a03a" stroke-width="7" stroke-linecap="round"/><path d="M44 14 L58 84" stroke="#8a6016" stroke-width="2" stroke-linecap="round"/>',
      "Illustrated golden key teeth for katakana キ",
    ),
  },
  ク: {
    kana: "ク",
    romaji: "ku",
    cue: "Cook's white chef hat",
    story: "A puffy white chef's toque tilted stylishly to the right—'ku' for cook!",
    svg: pic(
      '<path d="M28 46 C20 34 32 18 46 22 C54 14 74 20 74 36 C74 44 68 50 62 52 L42 82 L24 72 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.8"/><path d="M36 50 L64 46" stroke="#cbd5e1" stroke-width="3"/>',
      "Illustrated white chef hat for katakana ク",
    ),
  },
  ケ: {
    kana: "ケ",
    romaji: "ke",
    cue: "Leaning wooden 'K' signpost",
    story: "A trail signpost built like a slightly leaning capital 'K' pointing down the path!",
    svg: pic(
      '<path d="M38 18 L22 54" stroke="#9e6b3b" stroke-width="7" stroke-linecap="round"/><rect x="32" y="30" width="50" height="14" rx="4" fill="#d9a566" stroke="#6e4720" stroke-width="2.6"/><path d="M58 44 C56 62 48 76 34 84" stroke="#9e6b3b" stroke-width="7" stroke-linecap="round" fill="none"/>',
      "Illustrated leaning K signpost for katakana ケ",
    ),
  },
  コ: {
    kana: "コ",
    romaji: "ko",
    cue: "Golden picture-frame corner",
    story: "Two crisp 90-degree corners forming the right half of a gold picture frame—'ko' for corner!",
    svg: pic(
      '<path d="M22 26 H76 V76 H22" stroke="#d4a03a" stroke-width="11" stroke-linecap="square" stroke-linejoin="miter" fill="none"/><path d="M22 26 H76 V76 H22" stroke="#8a6016" stroke-width="2.5" fill="none"/><rect x="34" y="38" width="28" height="26" fill="#d9eef7" stroke="#6d8ea6" stroke-width="2"/>',
      "Illustrated golden picture frame corner for katakana コ",
    ),
  },
  サ: {
    kana: "サ",
    romaji: "sa",
    cue: "Desert cactus & wooden fence",
    story: "Two green desert cacti standing beside a horizontal wooden ranch rail—'sa' for saddle/cactus!",
    svg: pic(
      '<path d="M16 38 H84" stroke="#a87443" stroke-width="7" stroke-linecap="round"/><path d="M36 18 V58" stroke="#5ca87c" stroke-width="8" stroke-linecap="round"/><path d="M64 16 V48 C64 66 56 78 40 84" stroke="#5ca87c" stroke-width="8" stroke-linecap="round" fill="none"/>',
      "Illustrated green cacti and fence rail for katakana サ",
    ),
  },
  シ: {
    kana: "シ",
    romaji: "shi",
    cue: "Smiling face looking UP-right",
    story:
      "A cheerful face with two eyes stacked on the left and a big smile sweeping **UP** to the right—'she' smiles UP!",
    svg: pic(
      '<circle cx="50" cy="50" r="36" fill="#f7d58b" stroke="#a67c1e" stroke-width="2.6"/><path d="M26 28 L42 36 M22 46 L38 54" stroke="#3b2c14" stroke-width="5" stroke-linecap="round"/><path d="M30 76 C54 68 70 54 80 34" stroke="#e05a47" stroke-width="6" stroke-linecap="round" fill="none"/><polygon points="82,28 72,34 80,42" fill="#e05a47"/>',
      "Illustrated smiling face sweeping upward for katakana シ",
    ),
  },
  ス: {
    kana: "ス",
    romaji: "su",
    cue: "Super downhill skier",
    story: "A speeding skier tucking down a snowy slope with poles kicking behind—'su' for super skier!",
    svg: pic(
      '<circle cx="58" cy="20" r="8" fill="#f2c49b" stroke="#7d4e2a" stroke-width="2.2"/><path d="M26 30 H68 L42 58" stroke="#4f93ce" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M18 78 L58 50 M54 54 L82 78" stroke="#e05a47" stroke-width="5" stroke-linecap="round"/>',
      "Illustrated downhill skier zooming down a slope for katakana ス",
    ),
  },
  セ: {
    kana: "セ",
    romaji: "se",
    cue: "Angular singing mouth ('Say!')",
    story: "A crisp geometric singer's mouth opening wide—the sharp twin of hiragana せ!",
    svg: pic(
      '<path d="M20 44 L80 32 L68 56 C62 72 48 80 36 74 V20" fill="#f2b8c6" stroke="#9e324d" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 18 V68 C38 78 52 80 76 78" stroke="#9e324d" stroke-width="5" stroke-linecap="round" fill="none"/>',
      "Illustrated angular open mouth for katakana セ",
    ),
  },
  ソ: {
    kana: "ソ",
    romaji: "so",
    cue: "Sewing needle dropping thread DOWN",
    story: "A bright thread loop on top-left and a silver needle diving **DOWN** from top-right—'so' drops DOWN!",
    svg: pic(
      '<path d="M28 20 L38 42" stroke="#e05a47" stroke-width="6" stroke-linecap="round"/><path d="M74 18 C66 48 50 68 28 82" stroke="#64748b" stroke-width="6.5" stroke-linecap="round" fill="none"/><polygon points="22,84 34,82 28,72" fill="#64748b"/><circle cx="74" cy="22" r="2.2" fill="#ffffff"/>',
      "Illustrated sewing needle dropping downward for katakana ソ",
    ),
  },
  タ: {
    kana: "タ",
    romaji: "ta",
    cue: "Store price tag",
    story: "A paper store price tag hanging diagonally with a price line across the middle—'ta' for tag!",
    svg: pic(
      '<polygon points="42,16 78,28 52,82 20,66" fill="#f7e2b8" stroke="#8a5a1e" stroke-width="2.8"/><circle cx="56" cy="28" r="4" fill="#ffffff" stroke="#8a5a1e" stroke-width="2"/><path d="M36 46 L58 56 M32 58 L50 66" stroke="#c94a38" stroke-width="4" stroke-linecap="round"/>',
      "Illustrated hanging store price tag for katakana タ",
    ),
  },
  チ: {
    kana: "チ",
    romaji: "chi",
    cue: "Cheerleader in a pleated skirt",
    story: "A cheerleader wearing a visored cap with arms stretched wide—'chi' for cheerleader!",
    svg: pic(
      '<path d="M26 28 C40 24 56 20 72 18 L66 30 H32 Z" fill="#e05a47" stroke="#962f21" stroke-width="2.2"/><path d="M18 48 H82" stroke="#5b9bd5" stroke-width="6" stroke-linecap="round"/><path d="M52 30 V52 C52 68 44 78 30 84" stroke="#5b9bd5" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="52" cy="36" r="6" fill="#f2c49b"/>',
      "Illustrated cheerleader with visor cap for katakana チ",
    ),
  },
  ツ: {
    kana: "ツ",
    romaji: "tsu",
    cue: "Two raindrops + wave crashing DOWN",
    story: "Two blue raindrops falling from the top ceiling + a tsunami wave crashing **DOWN**—'tsu' drops DOWN!",
    svg: pic(
      '<path d="M26 18 C22 28 22 36 28 38 C34 36 34 28 26 18 Z" fill="#5b9bd5" stroke="#235380" stroke-width="2"/><path d="M50 14 C46 24 46 32 52 34 C58 32 58 24 50 14 Z" fill="#5b9bd5" stroke="#235380" stroke-width="2"/><path d="M80 22 C70 52 54 72 28 82" stroke="#3b7dc4" stroke-width="7.5" stroke-linecap="round" fill="none"/><polygon points="22,84 36,84 28,72" fill="#3b7dc4"/>',
      "Illustrated two raindrops and downward crashing wave for katakana ツ",
    ),
  },
  テ: {
    kana: "テ",
    romaji: "te",
    cue: "Wooden telephone pole",
    story: "A classic neighborhood telephone pole with two power-line crossbars on top—'te' for telephone!",
    svg: pic(
      '<path d="M52 20 C52 54 46 72 34 86" stroke="#8c5828" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M26 26 H76 M16 44 H84" stroke="#64748b" stroke-width="5.5" stroke-linecap="round"/><circle cx="28" cy="22" r="3" fill="#e8b954"/><circle cx="74" cy="22" r="3" fill="#e8b954"/><circle cx="20" cy="40" r="3" fill="#e8b954"/><circle cx="80" cy="40" r="3" fill="#e8b954"/>',
      "Illustrated wooden telephone pole with crossbars for katakana テ",
    ),
  },
  ト: {
    kana: "ト",
    romaji: "to",
    cue: "Carved wooden totem pole",
    story: "A tall painted wooden totem pole with a carved eagle beak jutting right—'to' for totem!",
    svg: pic(
      '<rect x="34" y="14" width="16" height="72" rx="4" fill="#c2874e" stroke="#6e4720" stroke-width="2.6"/><polygon points="50,40 80,54 50,60" fill="#e8b954" stroke="#8a5a1e" stroke-width="2.5"/><circle cx="42" cy="30" r="3.5" fill="#e05a47"/><path d="M36 70 H48" stroke="#5ca87c" stroke-width="4"/>',
      "Illustrated carved wooden totem pole for katakana ト",
    ),
  },
  ナ: {
    kana: "ナ",
    romaji: "na",
    cue: "Narwhal with crossed tusk",
    story: "A friendly blue narwhal curving gracefully with its long tusk crossing a wave—'na' for narwhal!",
    svg: pic(
      '<path d="M18 38 H82" stroke="#f0c451" stroke-width="5" stroke-linecap="round"/><path d="M52 18 V44 C52 64 42 78 24 84" stroke="#5b9bd5" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="52" cy="32" r="2.6" fill="#182220"/>',
      "Illustrated narwhal with golden tusk for katakana ナ",
    ),
  },
  ニ: {
    kana: "ニ",
    romaji: "ni",
    cue: "Two parallel knitting needles (also kanji 二)",
    story: "Two parallel knitting needles (and literally the kanji 二 for 'two,' pronounced ni!).",
    svg: pic(
      '<path d="M24 34 H74" stroke="#5b9bd5" stroke-width="6.5" stroke-linecap="round"/><circle cx="24" cy="34" r="5" fill="#e05a47"/><path d="M16 68 H82" stroke="#5b9bd5" stroke-width="6.5" stroke-linecap="round"/><circle cx="16" cy="68" r="5" fill="#e05a47"/>',
      "Illustrated two parallel knitting needles for katakana ニ",
    ),
  },
  ヌ: {
    kana: "ヌ",
    romaji: "nu",
    cue: "Chopsticks lifting a noodle",
    story: "A pair of chopsticks pinching right across a curved golden ramen noodle—'nu' for noodle!",
    svg: pic(
      '<path d="M24 26 H72 C62 50 44 70 22 82" stroke="#f0c451" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M34 40 L80 74 M42 32 L84 62" stroke="#8c5828" stroke-width="4.5" stroke-linecap="round"/>',
      "Illustrated chopsticks lifting a golden noodle for katakana ヌ",
    ),
  },
  ネ: {
    kana: "ネ",
    romaji: "ne",
    cue: "Bird's nest perched in a tree",
    story: "A cozy woven bird's nest tucked right in the fork of a tall tree trunk—'ne' for nest!",
    svg: pic(
      '<path d="M50 42 V86 M50 56 L78 70 M22 68 L52 44" stroke="#8c5828" stroke-width="6" stroke-linecap="round"/><path d="M28 36 H72 C70 50 30 50 28 36 Z" fill="#c99a54" stroke="#6e4720" stroke-width="2.6"/><circle cx="44" cy="31" r="6" fill="#8fd3e8" stroke="#3b6e85" stroke-width="2"/><circle cx="56" cy="31" r="6" fill="#8fd3e8" stroke="#3b6e85" stroke-width="2"/>',
      "Illustrated bird nest with blue eggs in a tree for katakana ネ",
    ),
  },
  ノ: {
    kana: "ノ",
    romaji: "no",
    cue: "One red diagonal 'NO!' slash",
    story: "Just the bold red diagonal slash from a 'NO' sign—one single stroke top-right to bottom-left!",
    svg: pic(
      '<circle cx="50" cy="50" r="34" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/><path d="M72 18 C60 48 44 68 22 82" stroke="#d94436" stroke-width="10" stroke-linecap="round" fill="none"/>',
      "Illustrated red diagonal No slash for katakana ノ",
    ),
  },
  ハ: {
    kana: "ハ",
    romaji: "ha",
    cue: "Cozy A-frame house roof",
    story: "Two pitched wooden roof slopes forming a snug little cabin hut—'ha' for house!",
    svg: pic(
      '<path d="M16 78 L40 24 H60 L84 78 Z" fill="#f4ead5" stroke="#8c5828" stroke-width="2.5"/><path d="M38 22 C32 46 24 64 14 78 M62 22 C68 46 76 64 86 78" stroke="#c94a38" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="42" y="54" width="16" height="24" rx="2" fill="#8c5828"/>',
      "Illustrated A-frame house roof for katakana ハ",
    ),
  },
  ヒ: {
    kana: "ヒ",
    romaji: "hi",
    cue: "Red high-heeled boot",
    story: "A stylish red high-heeled boot with a buckle strap across the ankle—'hi' for heel!",
    svg: pic(
      '<path d="M28 18 V66 C28 78 44 80 78 78 V68 L50 64 V18 Z" fill="#e05a47" stroke="#8a2318" stroke-width="2.8"/><path d="M28 46 L72 34" stroke="#f0c451" stroke-width="5" stroke-linecap="round"/><rect x="28" y="76" width="12" height="10" fill="#4b3619"/>',
      "Illustrated red high-heeled boot for katakana ヒ",
    ),
  },
  フ: {
    kana: "フ",
    romaji: "fu",
    cue: "Hooded falcon head",
    story: "A sleek falcon's flat crown and curved hooked beak—'fu' for falcon!",
    svg: pic(
      '<path d="M22 26 H76 C68 54 52 72 28 82 C36 62 38 46 22 44 Z" fill="#8c6d53" stroke="#4f3b2b" stroke-width="2.8"/><circle cx="48" cy="40" r="4" fill="#f0c451"/><circle cx="49" cy="40" r="1.8" fill="#182220"/>',
      "Illustrated hooded falcon profile for katakana フ",
    ),
  },
  ヘ: {
    kana: "ヘ",
    romaji: "he",
    cue: "Same green hill as hiragana へ!",
    story: "Katakana ヘ is identical to hiragana へ—one clean mountain peak rising to heaven.",
    svg: pic(
      '<circle cx="72" cy="28" r="9" fill="#f0c451"/><path d="M12 76 L38 36 L88 76 Z" fill="#5ca87c" stroke="#2d6646" stroke-width="3"/>',
      "Illustrated green mountain peak for katakana ヘ",
    ),
  },
  ホ: {
    kana: "ホ",
    romaji: "ho",
    cue: "Golden holy cross with rays",
    story: "A shining golden cross with two bright sparks beaming from the sides—'ho' for holy cross!",
    svg: pic(
      '<path d="M50 14 V84 M20 38 H80" stroke="#d4a03a" stroke-width="9" stroke-linecap="round"/><path d="M50 14 V84 M20 38 H80" stroke="#8a6016" stroke-width="2" stroke-linecap="round"/><path d="M32 54 L18 74 M68 54 L82 74" stroke="#f0c451" stroke-width="6" stroke-linecap="round"/>',
      "Illustrated golden cross with shining rays for katakana ホ",
    ),
  },
  マ: {
    kana: "マ",
    romaji: "ma",
    cue: "Gliding blue manta ray",
    story: "A graceful ocean manta ray dipping its broad triangle wing—'ma' for manta!",
    svg: pic(
      '<polygon points="16,30 84,30 50,64" fill="#4f93ce" stroke="#235380" stroke-width="2.8"/><path d="M40 54 L66 80" stroke="#235380" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="40" r="2.2" fill="#ffffff"/><circle cx="58" cy="40" r="2.2" fill="#ffffff"/>',
      "Illustrated blue manta ray gliding for katakana マ",
    ),
  },
  ミ: {
    kana: "ミ",
    romaji: "mi",
    cue: "Three flying missiles",
    story: "Three colorful little rockets streaking diagonally across the sky—'mi' for three missiles!",
    svg: pic(
      '<path d="M24 24 L72 34 M22 48 L70 58 M20 70 L74 82" stroke="#e05a47" stroke-width="7" stroke-linecap="round"/><circle cx="72" cy="34" r="3.5" fill="#f0c451"/><circle cx="70" cy="58" r="3.5" fill="#f0c451"/><circle cx="74" cy="82" r="3.5" fill="#f0c451"/>',
      "Illustrated three flying missile trails for katakana ミ",
    ),
  },
  ム: {
    kana: "ム",
    romaji: "mu",
    cue: "Flexed bicep muscle!",
    story: "A strong bent arm flexing a proud bicep with a fist on the right—'mu' for muscle!",
    svg: pic(
      '<path d="M48 22 L24 72 C42 74 62 72 74 66" stroke="#f2c49b" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M48 22 L24 72 C42 74 62 72 74 66" stroke="#8a5a36" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="74" cy="64" r="10" fill="#f2c49b" stroke="#8a5a36" stroke-width="2.6"/>',
      "Illustrated flexed bicep arm for katakana ム",
    ),
  },
  メ: {
    kana: "メ",
    romaji: "me",
    cue: "Treasure map with red 'X'",
    story: "A parchment pirate map marked with a bold red X—'me' marks the spot!",
    svg: pic(
      '<rect x="16" y="18" width="68" height="64" rx="6" fill="#f4ead5" stroke="#a68a5b" stroke-width="2.8"/><path d="M68 24 C56 48 40 66 24 78 M32 36 L72 66" stroke="#d94436" stroke-width="7" stroke-linecap="round"/>',
      "Illustrated treasure map with bold red X for katakana メ",
    ),
  },
  モ: {
    kana: "モ",
    romaji: "mo",
    cue: "Angular fishhook + MORE worms",
    story: "Same worm-loaded hook as hiragana も, now with sharp geometric angles!",
    svg: pic(
      '<path d="M48 26 V68 C48 78 58 80 78 78" stroke="#7a8b9c" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M24 28 H74 M18 50 H82" stroke="#e68a98" stroke-width="7" stroke-linecap="round"/>',
      "Illustrated angular fishhook with two worms for katakana モ",
    ),
  },
  ヤ: {
    kana: "ヤ",
    romaji: "ya",
    cue: "Angular yak head",
    story: "Sharp geometric twin of hiragana や—a proud yak horn and snout in two crisp strokes!",
    svg: pic(
      '<polygon points="18,46 82,32 62,56 46,52" fill="#8c6239" stroke="#4f3318" stroke-width="2.6"/><path d="M34 18 L52 84" stroke="#8c6239" stroke-width="7" stroke-linecap="round"/><circle cx="56" cy="44" r="2.4" fill="#ffffff"/>',
      "Illustrated angular yak head for katakana ヤ",
    ),
  },
  ユ: {
    kana: "ユ",
    romaji: "yu",
    cue: "Yellow submarine periscope",
    story: "A yellow U-boat periscope peeking above flat blue ocean water—'yu' for U-boat!",
    svg: pic(
      '<path d="M12 74 H88" stroke="#4f93ce" stroke-width="8" stroke-linecap="round"/><path d="M28 30 H68 L62 74" stroke="#f0c451" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="28" cy="30" r="5" fill="#8fd3e8" stroke="#2c537a" stroke-width="2"/>',
      "Illustrated yellow submarine periscope above blue water for katakana ユ",
    ),
  },
  ヨ: {
    kana: "ヨ",
    romaji: "yo",
    cue: "Three-tier wooden bookshelf",
    story: "Three crisp bookshelves facing left like a backwards 'E'—wave 'yo!'",
    svg: pic(
      '<path d="M24 26 H76 V76 H24 M26 50 H74" stroke="#8c5828" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="34" y="32" width="10" height="14" fill="#e05a47"/><rect x="46" y="34" width="10" height="12" fill="#5b9bd5"/><rect x="38" y="56" width="12" height="15" fill="#5ca87c"/>',
      "Illustrated three-tier bookshelf shaped like backwards E for katakana ヨ",
    ),
  },
  ラ: {
    kana: "ラ",
    romaji: "ra",
    cue: "Steaming ramen bowl with lid",
    story: "A red ramen bowl with a floating lid on top—'ra' is for ramen!",
    svg: pic(
      '<path d="M28 24 H72" stroke="#e05a47" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="18" r="4" fill="#e05a47"/><path d="M20 44 H80 C74 68 58 80 34 82 C26 70 20 58 20 44 Z" fill="#e05a47" stroke="#8a2318" stroke-width="2.8"/><path d="M28 54 H70" stroke="#f0c451" stroke-width="3.5"/>',
      "Illustrated red ramen bowl with lid for katakana ラ",
    ),
  },
  リ: {
    kana: "リ",
    romaji: "ri",
    cue: "Two green river reeds (twin of り)",
    story: "Two crisp vertical green reeds—virtually identical to hiragana り!",
    svg: pic(
      '<path d="M16 82 Q50 76 84 82" stroke="#5b9bd5" stroke-width="3" fill="none"/><path d="M34 20 V58" stroke="#5ca87c" stroke-width="7" stroke-linecap="round"/><path d="M66 18 V52 C66 68 56 78 40 84" stroke="#479167" stroke-width="7" stroke-linecap="round" fill="none"/>',
      "Illustrated two green river reeds for katakana リ",
    ),
  },
  ル: {
    kana: "ル",
    romaji: "ru",
    cue: "Two spreading tree roots",
    story: "Two sturdy brown tree roots spreading left and curving up right—'ru' for roots!",
    svg: pic(
      '<path d="M36 22 C36 52 28 70 16 82 M56 18 V78 C68 72 78 60 84 46" stroke="#8c5828" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M14 84 H86" stroke="#5ca87c" stroke-width="4" stroke-linecap="round"/>',
      "Illustrated spreading tree roots for katakana ル",
    ),
  },
  レ: {
    kana: "レ",
    romaji: "re",
    cue: "Green 'Ready!' checkmark",
    story: "One sleek green checkmark swooping up—'re' for ready!",
    svg: pic(
      '<circle cx="50" cy="50" r="36" fill="#e5f5ec" stroke="#5ca87c" stroke-width="2.6"/><path d="M32 22 V76 C52 68 70 54 80 38" stroke="#2f855a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      "Illustrated green ready checkmark for katakana レ",
    ),
  },
  ロ: {
    kana: "ロ",
    romaji: "ro",
    cue: "Cute robot with square mouth",
    story: "A friendly metal robot head with a big square mouth—'ro' for robot!",
    svg: pic(
      '<rect x="18" y="20" width="64" height="64" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.8"/><path d="M50 20 V10" stroke="#475569" stroke-width="3.5"/><circle cx="50" cy="10" r="4" fill="#e05a47"/><circle cx="36" cy="36" r="4.5" fill="#3b7dc4"/><circle cx="64" cy="36" r="4.5" fill="#3b7dc4"/><rect x="30" y="50" width="40" height="24" rx="3" fill="#ffffff" stroke="#334155" stroke-width="4"/>',
      "Illustrated robot face with square mouth for katakana ロ",
    ),
  },
  ワ: {
    kana: "ワ",
    romaji: "wa",
    cue: "Filled red wine glass",
    story: "An open glass rim curving down with ruby-red wine—like ウ without the top hat ('wa' for wine!).",
    svg: pic(
      '<path d="M24 24 H76 C74 54 60 72 36 80 C28 68 24 48 24 24 Z" fill="#f5f3ec" stroke="#475569" stroke-width="3"/><path d="M28 42 H72 C68 60 56 72 38 76 C32 66 28 54 28 42 Z" fill="#b83b5e"/>',
      "Illustrated red wine glass for katakana ワ",
    ),
  },
  ヲ: {
    kana: "ヲ",
    romaji: "wo (o)",
    cue: "Double-crest ocean wave",
    story: "Two parallel whitecaps riding atop a sweeping blue ocean wave!",
    svg: pic(
      '<path d="M20 28 H76 C68 56 52 74 28 84" stroke="#4f93ce" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M22 48 H68" stroke="#8fd3e8" stroke-width="7" stroke-linecap="round"/>',
      "Illustrated double-crest ocean wave for katakana ヲ",
    ),
  },
  ン: {
    kana: "ン",
    romaji: "n",
    cue: "Winking cyclops sweeping UP!",
    story:
      "One happy eye on the left and a big smile sweeping **UP** from the bottom—saying 'mm-hmm!' (contrast with ソ!).",
    svg: pic(
      '<circle cx="50" cy="50" r="36" fill="#d9eef7" stroke="#3b7dc4" stroke-width="2.6"/><path d="M26 30 L44 40" stroke="#1e3a5f" stroke-width="5.5" stroke-linecap="round"/><path d="M24 76 C50 68 68 54 80 32" stroke="#2f855a" stroke-width="6.5" stroke-linecap="round" fill="none"/><polygon points="82,26 72,32 80,40" fill="#2f855a"/>',
      "Illustrated winking face sweeping upward for katakana ン",
    ),
  },
};
