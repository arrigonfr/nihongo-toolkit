# Kōza Spanish and Portuguese translation plan

## Scope and safeguards

Kōza has 210 lessons, including prose, hooks, scene dialogue, examples,
pitfalls, vocabulary, quick checks, takeaways, and separate wrap-ups. Translate
curriculum metadata, checkpoint prompts and memory cues, reading-practice
translations, image captions and alt text, kana cards, and help alongside the
lessons. Keep Japanese, furigana markup, identifiers, answers, and progress
records stable. The language selector remains gated; label any English fallback
and its language rather than presenting it as translated content.

The existing dictionary translation system is separate. Its sync writes remain
disabled and machine output is not production approval. Each Kōza translation
needs bilingual human and Japanese-language review, source version/hash,
approval status, and a way to flag it stale when the English source changes.
Do not silently overwrite human work.

## Kana pilot: lessons 2–5

Inventory each of the 92 cards in `frontend/src/lessons/kana-art-hiragana.js`
and `kana-art-katakana.js`, plus references in lesson headings, prose,
examples, scenes, checks, and wrap-ups. For each language record the sound,
visual association, proposed cue, artwork, and reviewer decision. Do not assume
the English cue translates phonetically.

For example, hiragana き uses a key because English “key” sounds like “ki”;
Spanish “llave” and Portuguese “chave” do not. The key illustration might be
kept as a shape-only cue with a separately authored sound association, or
replaced with a reviewed image and mnemonic. Hiragana あ uses “apple”, but
“manzana” and “maçã” do not preserve that initial sound. Hiragana し uses “she”
and a fishing hook; a literal translation loses the pun. Katakana ア similarly
uses “axe”, and キ repeats the key cue. These are candidates, not approved
replacement mnemonics. Check sound accuracy for both Spanish and Portuguese
varieties with native-speaking educators.

Prefer one language-neutral image only where its shape is genuinely clear and
three independently reviewed cues remain memorable. Otherwise retain localized
variants; do not force a weak shared mnemonic just to reuse an SVG. Keep each
variant's accessible label localized. Review side-by-side and overlay modes
against the actual kana silhouette and avoid introducing visual confusion.

## Stories and illustrations

Translate meaning and character voice, not English wordplay literally. The
lesson 2 story explicitly contrasts English vowel sounds and its prose repeats
the key, fishhook and other cues, so cards alone cannot be localized. Trace
each changed mnemonic through surrounding explanations, headings, examples,
dialogue and quiz feedback. Japanese dialogue can remain shared when it teaches
the same point, with independently authored translations and glosses; rewrite
Japanese and update audio/furigana only when a pedagogical change requires it.
Existing `koza-scenes` and teaching banners can be shared if their subjects
still match the localized scene. Review captions and in-image text; create
language-specific art only where shared art would mislead. Track the existing
no-duplicate-artwork invariant when adding or replacing assets.

## Delivery

1. Define stable locale-aware content records keyed by lesson slug and block,
   with explicit fallback provenance, locale `lang`, and source-revision
   tracking. Keep English behavior and direct URLs unchanged.
2. Prototype lessons 2–5 in both languages, including all kana cards and
   dependent scenes; get linguistic, pedagogy and accessibility review before
   selecting shared versus localized imagery.
3. Translate complete lesson groups, including review entries and reading
   practice, then expand stage by stage. Keep the existing selector gated until
   rollout is approved.
4. Validate coverage, markup, answer indices, stale/missing translations,
   reading controls, audio, language switching, long text and mobile layout.
   Have human reviewers test the actual localized lessons and mnemonic recall;
   track review and approval independently from any automated assessment.
