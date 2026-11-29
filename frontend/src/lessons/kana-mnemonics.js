// @ts-check
import { HIRAGANA_MNEMONICS } from "./kana-art-hiragana.js";
import { KATAKANA_MNEMONICS } from "./kana-art-katakana.js";

/**
 * @typedef {{
 *   kana: string,
 *   romaji: string,
 *   cue: string,
 *   story: string,
 *   svg: string,
 * }} KanaMnemonic
 */

/** @type {Record<string, KanaMnemonic>} */
export const KANA_MNEMONICS = {
  ...HIRAGANA_MNEMONICS,
  ...KATAKANA_MNEMONICS,
};

export const HIRAGANA_CHARS = Object.keys(HIRAGANA_MNEMONICS);

export const KATAKANA_CHARS = Object.keys(KATAKANA_MNEMONICS);

/**
 * Look up a mnemonic entry for any basic Hiragana or Katakana character.
 * @param {string} kana
 * @returns {KanaMnemonic | null}
 */
export function getKanaMnemonic(kana) {
  return KANA_MNEMONICS[kana] || null;
}
