// @ts-check
/**
 * Kōza Spanish (Neutral Latin American Spanish — tú / ustedes) catalog for Lessons 1–6.
 * Status: draft (machine/AI-assisted, pending human review).
 */

import { LESSONS_A } from "./lessons-1-6-a.js";
import { LESSONS_KANA } from "./lessons-1-6-kana.js";

export const WRAP_UPS = {
  "three-scripts-convenience-store":
    "El japonés combina **hiragana** para terminaciones gramaticales y palabras nativas, **katakana** para muchos préstamos extranjeros y **kanji** para palabras con carga de significado. La pronunciación se mide en moras: una っ pequeña, ん y la segunda parte de una vocal larga ocupan cada una un pulso.",
  "hiragana-part-1":
    "Las primeras filas del hiragana combinan las cinco vocales あ・い・う・え・お con los sonidos K, S, T y N. En la romanización usada aquí, し, ち y つ se escriben **shi**, **chi** y **tsu** en lugar de si, ti y tu.",
  "hiragana-part-2":
    "El resto del hiragana básico cubre las filas H, M, Y, R y W más ん. La fila Y tiene や・ゆ・よ, mientras que la fila W moderna tiene わ y を; compara con cuidado las formas parecidas como ぬ/め, わ/れ/ね y る/ろ.",
  "katakana-part-1":
    "El katakana representa los mismos sonidos que el hiragana y suele usarse para préstamos extranjeros. Las primeras filas cubren las vocales y los sonidos K, S, T y N; algunos caracteres se parecen a sus pares en hiragana, como カ/か y セ/せ.",
  "katakana-part-2":
    "El resto del katakana básico cubre las filas H, M, Y, R y W más ン. Para distinguir シ de ツ y ソ de ン, presta atención a la dirección y posición de los trazos, no solo a la forma general.",
  "kana-mechanics-and-loanwords":
    "El **dakuten** y el **handakuten** cambian el sonido de ciertos kana, como en か→が y は→ぱ. Las pequeñas ゃ・ゅ・ょ se combinan con el kana anterior para formar diptongos; la marca de vocal larga ー es común en katakana. Las partículas は, へ y を se leen normalmente wa, e y o.",
};

export const MEDIA = {};

export const LESSONS = {
  ...LESSONS_A,
  ...LESSONS_KANA,
};
