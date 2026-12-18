# Spanish and Portuguese localization completion plan

## Purpose and translation boundary

This plan covers the user-facing interface and learning content that is not
covered by the existing dictionary-translation workstream, including the full
Kōza curriculum. The goal is a complete, reviewable Spanish and Portuguese
experience across the site without duplicating translations that already exist
in the shared dictionary system.

The existing database workflow in `backend/scripts/translations.js` handles
only `kanji`, `sense`, and `sentence` rows in `content_translations`. Its
machine-translation source is English: English kanji meanings, vocabulary
senses, or example translations are translated into Spanish or Portuguese.
This plan must reuse those rows wherever content has the same stable identity
and source hash. It must not count reused dictionary translations as new
tool-specific work.

The interface already has Spanish and Brazilian Portuguese strings in
`frontend/src/interface-messages.js`, dynamic localization in
`frontend/src/interface-i18n.js`, and translated help steps in
`frontend/src/help-steps.js`. Their coverage is not assumed complete. Audit
them and fill gaps rather than creating duplicate catalogs. Language selection
is feature-gated by `VITE_LANGUAGE_SELECTION`; keep it gated until the rollout
criteria below are met.

For all remaining content:

- Translate English learner-facing content into Spanish and Brazilian
  Portuguese, preserving any established terminology. Decide and document the
  Spanish regional style before the pilot.
- Keep Japanese examples, prompts, answer text, readings, and furigana intact
  when they are the study material. Where a target-language explanation or
  translation is needed, use an authored English gloss when one exists. If
  there is no English source, translation from Japanese requires a
  Japanese-proficient human reviewer; do not infer it from readings or generate
  it as a success-shaped fallback.
- Distinguish interface copy, learner-facing explanations, Japanese study
  content, and source credits in the inventory. Label any intentional English
  fallback with its language.
- Keep machine output as a draft. AI assessment is not human approval.
  Production eligibility requires current, source-bound human approval.
  Translation sync writes remain disabled unless a separate reviewed repair
  plan and preflight protections authorize them.

## Scope inventory

The counts below describe source records or fields, not unique translation
strings. Phase 1 must measure field-level and deduplicated work before
estimating completion effort.

| Area | Known sources and current scope | Localization boundary |
| --- | --- | --- |
| Shared interface | `frontend/src/interface-i18n.js`, `frontend/src/interface-messages.js`, `frontend/src/help-steps.js`, page HTML and shared UI modules | Audit every page, dynamic state, menu, setting, dialog, help step, error, empty/loading state, accessibility label, and user-facing metadata. Translate only missing or stale copy. |
| Kōza | 210 lessons and 92 kana mnemonic cards; see the complete inventory below | Authored curriculum content, not dictionary rows. Localize every published lesson and its dependent study material. |
| Kanji Anaume | 1,208 puzzles; 3,624 compound-meaning fields in `backend/scripts/study-decks/crossroads.js` and generated data | Translate learner-facing themes and meanings. Preserve Japanese spellings, readings, answer keys, and choice identity. |
| Joshi Renshu | 5,150 prompts in the particle deck and its context/expansion modules | Translate task contexts, English sentence translations, explanations, role labels, and authored guidance. Keep Japanese sentences and particle choices unchanged. |
| Josushi Renshu | 10,082 prompts in the counter deck and its contexts | Translate referents, descriptions, and learner-facing explanations. Preserve Japanese counters, written forms, readings, accepted answers, and number mappings. |
| Kikitori Karuta | 5,298 clues in the Karuta deck and its expansion data | Translate picture descriptions and learner-facing clue translations. Preserve the Japanese clue, reading, audio, answer identity, and attribution. |
| Shuden | 1,645 route records in the train deck | Localize interface text and generated route instructions. Preserve Japanese station names/readings where they are study content; provide a reviewed learner-facing gloss where useful. |
| Onomatope Jiten | 1,344 guide cards (1,331 dictionary-status and 13 draft); 490 cards have English example translations | Reuse dictionary senses and sentence translations when IDs and source hashes match. Inventory guide metadata, comparisons, examples, captions, and drafts separately. |
| Kanji Kaki | 6,712 drawing records, 6,670 linked to kanji | Reuse shared kanji translations. Localize instructions, feedback, accessible labels, and self-study guidance; do not change stroke data, drawing models, or answer identity. |
| Other tools and site content | All remaining top-level tools, dashboards, embedded experiences, support/install flows, credits, and API-backed or code-generated content discovered in Phase 1 | Include content not represented by the seven editorial tools above. Reuse shared dictionary rows where possible and record any deliberate exclusion. |

### Complete Kōza scope

Translate all 210 published lessons and all 92 kana cards, not just lesson
titles or visible interface controls. The lesson inventory includes:

- Stage and curriculum metadata: lesson titles, subtitles, summaries, focus
  points, reading time labels, availability copy, checkpoint prompts, memory
  cues, and practice-tool labels/actions.
- Lesson teaching blocks: hooks, prose, section headings, scenes and speaker
  labels, English and literal example glosses, notes, pitfalls, callouts,
  vocabulary meanings/notes, quick-check prompts and feedback, takeaways, and
  the separate authored instructional wrap-ups.
- Navigation and related content: checkpoint study and quiz entries, reading
  practice dialogues and per-line translations, help, status/error messages,
  and accessible image captions and alt text.
- Kana mnemonics and their dependencies: each card's sound association, visual
  cue, explanation, artwork label, and every lesson/example/quiz reference to
  that cue. A mnemonic is pedagogical content, not a string to translate
  literally.

Kōza source modules include `frontend/src/lessons/curriculum.js`,
`frontend/src/lessons/lessons-*.js`,
`frontend/src/lessons/checkpoint-content.js`,
`frontend/src/lessons/checkpoint.js`,
`frontend/src/lessons/reading-practice.js`,
`frontend/src/lessons/wrap-ups.js`,
`frontend/src/lessons/kana-art-hiragana.js`,
`frontend/src/lessons/kana-art-katakana.js`, and
`frontend/src/lessons/kana-mnemonics.js`. Include all related rendered strings
and authored data, not only these representative modules.

The kana pilot covers lessons 2–5 and all 92 cards. For example, English
“key”/“ki”, “apple”/“あ”, “she”/“し”, and “axe”/“ア” depend on English
pronunciation or wordplay; Spanish “llave” and Portuguese “chave” do not
preserve the same sound cue. For each target language, review the sound,
visual association, proposed mnemonic, surrounding explanations, illustration,
and accessible label together. Use a language-neutral image only when
independent reviewers confirm that the shape and all localized cues remain
clear. Otherwise create reviewed localized variants. Preserve the no-duplicate
illustration invariant.

Japanese lesson dialogue can remain shared when it teaches the same point,
with separately authored target-language translations and glosses. Rewrite
Japanese and update furigana/audio only when a pedagogical change requires it;
that change needs Japanese-language review. Shared scenes and banners may be
reused only when their subjects still match the localized lesson. Do not put
instructional text into artwork; localize captions and alt text.

## Phase 1: complete inventory and baseline

Before bulk translation, create a field-level inventory for every page and
content source in the table above and every additional source found by census.
For each entry record:

- Stable page/tool, record, and field IDs; source file/table/API; and runtime
  rendering path.
- Source language and source text, target locales, Japanese study text that
  must remain unchanged, and whether a shared dictionary translation can be
  reused.
- Counts of records, translatable fields, unique source strings, duplicates,
  missing/stale values per locale, and intentional English fallbacks. Do not
  report record counts as exact translation counts.
- Dependencies such as quiz choice indices, answer keys, examples reused in
  lessons, API response fields, audio, illustrations, citations, and current
  progress/storage identifiers.
- Current provenance and review status: untranslated, machine draft, language
  reviewed, subject/pedagogy reviewed, accessibility checked, approved, or
  stale.

Audit both static content and runtime-generated text. Include localized
variants of pluralized/count-based messages, server errors, retries, tool
settings/help, dynamically loaded study material, and content embedded in
images. Record the current English-to-Spanish/Portuguese dictionary pipeline
separately so future reports can distinguish that work from this plan's
backlog.

**Exit condition:** every user-visible source has an owner, source language,
locale status, reuse decision, and a field-level count or an explicit reason
why it cannot be counted yet.

## Phase 2: content model and translation workflow

Choose locale-aware storage that fits each source rather than forcing every
content type into `content_translations`.

- Use stable IDs and field-level locale values. Bind each value to its source
  revision/hash and keep the existing `en`, `es`, and `pt` locale keys
  explicit; document that the Portuguese copy follows Brazilian usage.
- Store provenance and review state separately from translation text. Record
  translator/provider, source language, reviewer, review date, subject-area
  decision, and approval/rejection/uncertainty. A changed source invalidates
  the applicable approval.
- Reuse `content_translations` for its supported dictionary kinds only.
  Extend its schema only through a separately designed and tested migration.
  Give lesson content and other structured decks suitable locale-aware
  records, preserving current IDs, URLs, API shapes, ordering, and progress
  storage.
- Preserve English behavior and direct navigation. When a locale field is
  missing, use an explicitly labeled fallback rather than silently presenting
  English as translated.
- Keep machine output isolated from human translations. Do not auto-publish,
  sync, or overwrite human content.

**Exit condition:** an approved design can express all inventoried content
types, partial locale coverage, stale-source detection, and fallback
provenance without changing Japanese study data or existing progress records.

## Phase 3: finish shared interface localization

Audit existing Spanish and Brazilian Portuguese coverage before editing.
Complete only missing or stale shared UI and page copy, including:

- Navigation, dashboard groups, introductions, tool names/descriptions,
  appearance/language controls, support and sign-in flows.
- Settings names/help, study controls, mode labels, help descriptions and
  ordered help steps for each tool.
- Loading, empty, unavailable, retryable error, confirmation, result, and
  progress/cloud-sync states, including dynamically generated messages.
- Accessible names, descriptions, focus/help text, image text alternatives,
  document titles, descriptions, and other user-visible page metadata.

Use the existing interface message, dynamic localization, and help-step
mechanisms where appropriate. Keep Japanese content and Japanese voice output
intact. Keep the selector gated until interface parity and the content
readiness criteria are met.

**Exit condition:** each page's interface and support flows work in both
locales, and any remaining English is Japanese study content or a clearly
identified fallback.

## Phase 4: localize non-Kōza tool content

After the inventory and locale data model are approved, implement tool content
in dependency order:

1. Reuse current kanji, vocabulary-sense, and sentence translations wherever
   source IDs and hashes match. This covers Kanji Kaki meanings and eligible
   Onomato dictionary/example content without creating duplicate work.
2. Prototype structured decks with one small, representative set from Anaume,
   Joshi Renshu, Josushi Renshu, Karuta, and Shuden. Localize every
   learner-facing field while keeping Japanese prompts, answer identity,
   choice order/indices, accepted answers, audio IDs, and game logic stable.
3. Review complete decks by field, including generated/expanded records and
   their source modules. Test the actual exercises in both locales, not just
   static page rendering.
4. Localize Onomato guide metadata, comparisons, examples, captions, and
   reviewed draft cards. Resolve overlap against the dictionary and sentence
   translation IDs before counting or creating separate records.
5. Localize Kanji Kaki instructions, feedback, accessibility labels, and
   self-study help, reusing kanji meanings while preserving stroke order and
   drawing behavior.
6. Incorporate all other tools and API/code-generated content found in Phase 1.
   Do not assume that a tool is complete because its interface is translated.

Tool-specific review must cover domain accuracy: particle nuance, counter
readings and classifiers, kanji compounds, listening clues, and railway
directions. Use qualified language reviewers and Japanese-learning subject
reviewers for these fields.

**Exit condition:** every inventoried tool field is translated, deliberately
Japanese, or explicitly labeled as fallback; representative and edge-case
exercises pass in both locales.

## Phase 5: pilot and complete all Kōza content

1. Prototype lessons 2–5 in Spanish and Brazilian Portuguese, including all
   dependent scenes, examples, quiz feedback, and kana cards. Review the
   translations and mnemonics with native-speaking educators and
   Japanese-language educators before choosing shared or localized artwork.
2. Correct the locale record/rendering model using pilot findings. Verify that
   Japanese, furigana, answer indices, identifiers, completion records,
   audio, and direct lesson URLs remain stable.
3. Translate complete Kōza groups stage by stage until all 210 published
   lessons, all 92 cards, curriculum/checkpoint entries, reading practice,
   wrap-ups, help, captions, alt text, and related references are covered.
4. Run lesson-specific checks for every lesson, including published coverage,
   inline formatting, authored lists, examples, quick-check answer mapping,
   next-step links, and review/study/quiz navigation.
5. Keep existing selector gating until both locales pass the release criteria.

**Exit condition:** 100% of published Kōza fields are accounted for in each
locale, with no untranslated dependencies hidden behind a translated lesson
body; all required linguistic, pedagogical, accessibility, and art reviews
are recorded.

## Phase 6: review, validation, and rollout

For Spanish and Brazilian Portuguese independently:

- Require bilingual language review for every learner-facing translation.
  Require Japanese-proficient review for Japanese-source translation and
  subject/pedagogical review for lesson explanations, answers, and mnemonics.
  Track accessibility and illustration decisions where relevant.
- Test coverage, source hashes, stale/missing values, fallback labels,
  plurals, long text, punctuation, accents, and language tags. Do not rely on
  a successful build as evidence of translated content.
- Exercise direct routes, tool navigation, settings/help, keyboard and screen
  reader operation, mobile/desktop layouts, theme/palette modes, loading,
  failures, retry, and relevant session start/stop/results/replay flows.
- Verify that dictionary values are reused rather than duplicated, Japanese
  study material and answer behavior are preserved, and all credits/licenses
  remain correct.
- Keep selection disabled until the per-page content and review gates pass.
  Enable it behind the existing feature flag in a staged rollout, monitor
  locale errors/fallbacks, and provide a rollback path without changing
  saved progress or legacy URLs.

## Completion and reporting criteria

Report the work in separate totals for:

1. Dictionary rows already covered by the active `kanji`/`sense`/`sentence`
   workflow.
2. Remaining shared interface strings.
3. Tool-specific structured/API content, with reused dictionary values
   excluded from new-work counts.
4. Kōza lesson fields and kana mnemonic fields.
5. Other authored/static content discovered in the census.

For each locale show source-field counts, unique values after deduplication,
translated values, approved values, machine drafts awaiting review, rejected
or uncertain values, stale values, and explicit English fallbacks. Never
combine overlapping source-record counts into a single translation total.
