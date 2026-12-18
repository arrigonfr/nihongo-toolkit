// @ts-check
/**
 * Kōza Brazilian Portuguese (pt-BR) catalog for Lessons 1–6.
 * Status: draft (machine/AI-assisted, pending human review).
 */

import { LESSONS_A } from "./lessons-1-6-a.js";
import { LESSONS_KANA } from "./lessons-1-6-kana.js";

export const WRAP_UPS = {
  "three-scripts-convenience-store":
    "O japonês combina **hiragana** para terminações gramaticais e palavras nativas, **katakana** para muitos empréstimos estrangeiros e **kanji** para palavras com carga de significado. A pronúncia é marcada em moras: um っ pequeno, ん e a segunda parte de uma vogal longa ocupam cada um uma batida.",
  "hiragana-part-1":
    "As primeiras fileiras do hiragana combinam as cinco vogais あ・い・う・え・お com os sons K, S, T e N. Na romanização usada aqui, し, ち e つ são escritos **shi**, **chi** e **tsu** em vez de si, ti e tu.",
  "hiragana-part-2":
    "O restante do hiragana básico cobre as fileiras H, M, Y, R e W mais ん. A fileira Y tem や・ゆ・よ, enquanto a fileira W moderna tem わ e を; compare com cuidado formas parecidas como ぬ/め, わ/れ/ね e る/ろ.",
  "katakana-part-1":
    "O katakana representa os mesmos sons que o hiragana e costuma ser usado para empréstimos estrangeiros. As primeiras fileiras cobrem as vogais e os sons K, S, T e N; alguns caracteres lembram seus pares no hiragana, como カ/か e セ/せ.",
  "katakana-part-2":
    "O restante do katakana básico cobre as fileiras H, M, Y, R e W mais ン. Para diferenciar シ de ツ e ソ de ン, observe a direção e a posição dos traços, e não apenas o formato geral.",
  "kana-mechanics-and-loanwords":
    "**Dakuten** e **handakuten** alteram o som de certos kana, como em か→が e は→ぱ. Os pequenos ゃ・ゅ・ょ combinam-se com o kana anterior para formar glides; a marca de vogal longa ー é comum no katakana. As partículas は, へ e を normalmente são lidas wa, e e o.",
};

export const MEDIA = {};

export const LESSONS = {
  ...LESSONS_A,
  ...LESSONS_KANA,
};
