// @ts-check

/**
 * Kōza locale content model, source-hash binding, provenance tracking,
 * and explicitly labeled English fallback resolution.
 *
 * Regional style decisions (per KOZA_TRANSLATION_PLAN.md):
 * - es: Neutral Latin American Spanish (tú / ustedes)
 * - pt: Brazilian Portuguese (pt-BR)
 *
 * Machine/AI-assisted translations are stored with status: "draft" and
 * remain distinct from human-approved records (status: "approved").
 */

export const SUPPORTED_KOZA_LOCALES = ["es", "pt"];

export const KOZA_LOCALE_STYLES = {
  es: {
    locale: "es",
    regionalStyle: "Neutral Latin American Spanish (tú / ustedes)",
  },
  pt: {
    locale: "pt",
    regionalStyle: "Brazilian Portuguese (pt-BR)",
  },
};

/**
 * Deterministic 64-bit (16-hex) FNV-1a dual-lane hash that runs identically
 * in Node.js and browsers with zero dependencies.
 * @param {string | string[]} value
 * @returns {string}
 */
export function hashSource(value) {
  const input = Array.isArray(value) ? JSON.stringify(value) : String(value ?? "");
  let h1 = 0x811c9dc5;
  let h2 = 0x050c5d1f;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= ch ^ ((i + 1) & 0xff);
    h2 = Math.imul(h2, 0x01000193) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
}

/**
 * @typedef {"draft" | "approved" | "rejected" | "uncertain"} TranslationStatus
 *
 * @typedef {{
 *   text: string,
 *   sourceHash?: string,
 *   status?: TranslationStatus,
 *   translator?: string,
 *   reviewedBy?: string | null,
 *   reviewedAt?: string | null,
 *   notes?: string,
 * }} LocalizedTextEntry
 *
 * @typedef {{
 *   items: string[],
 *   sourceHash?: string,
 *   status?: TranslationStatus,
 * }} LocalizedListEntry
 *
 * @typedef {{
 *   locale: string,
 *   regionalStyle: string,
 *   defaultStatus: TranslationStatus,
 *   stages: Record<string, Record<string, string | LocalizedTextEntry>>,
 *   cast: Record<string, Record<string, string | LocalizedTextEntry>>,
 *   conjugationTables: { titles: Record<string, string>, notes: Record<string, string>, columns: Record<string, string>, rowTokens: Record<string, string> } | null,
 *   checkpointKanjiCues: Record<string, string>,
 *   pilotQuestions: Record<string, { category: string, prompt: string, explanation: string }>,
 *   readingPractices: Record<string, Array<{ lines: string[] }>>,
 *   curriculum: Record<string, Record<string, string | string[] | LocalizedTextEntry | LocalizedListEntry>>,
 *   kana: Record<string, { cue: string, story: string, sourceHash?: string, status?: TranslationStatus, artNote?: string }>,
 *   wrapUps: Record<string, string | LocalizedTextEntry>,
 *   media: Record<string, { alt?: string, caption?: string, sourceHash?: string, status?: TranslationStatus }>,
 *   lessons: Record<string, Record<string, any>>,
 * }} KozaLocaleBundle
 */

/** @type {Map<string, Promise<KozaLocaleBundle | null>>} */
const bundleCache = new Map();

/**
 * Lazy-load a Kōza locale bundle. Returns null for "en" or unsupported locales.
 * @param {string} locale
 * @returns {Promise<KozaLocaleBundle | null>}
 */
export function loadKozaLocale(locale) {
  if (!locale || locale === "en" || !SUPPORTED_KOZA_LOCALES.includes(locale)) {
    return Promise.resolve(null);
  }
  if (!bundleCache.has(locale)) {
    /** @type {Promise<KozaLocaleBundle>} */
    const promise = (async () => {
      const [
        metaMod,
        kanaMod,
        lessons1to6Mod,
        lessons7to9Mod,
        lessons10to12Mod,
        mediaStage1Mod,
        lessons13to15Mod,
        lessons16to18Mod,
        lessons19to21Mod,
        lessons22to24Mod,
        lessons25to27Mod,
        lessons28to30Mod,
        lessons31to33Mod,
        lessons34to36Mod,
        lessons37to38Mod,
        lessons39to40Mod,
        checkpointsStage12Mod,
        lessons41to43Mod,
        lessons44to46Mod,
        lessons47to49Mod,
        lessons50to52Mod,
        lessons53to55Mod,
        lessons56to58Mod,
        lessons59to61Mod,
        lessons62to64Mod,
        lessons65to67Mod,
        lessons68to70Mod,
        lessons71to72Mod,
        lessons73to74Mod,
        checkpointsStage3Mod,
        lessons75to80Mod,
        lessons81to86Mod,
        lessons87to92Mod,
        lessons93to98Mod,
        lessons99to105Mod,
        lessons106to112Mod,
        checkpointsStage4Mod,
        conjugationTablesMod,
        lessons113to119Mod,
        lessons120to126Mod,
        lessons127to133Mod,
        lessons134to141Mod,
        lessons142to148Mod,
        lessons149to156Mod,
        checkpointsStage5Mod,
        lessons157to163Mod,
        lessons164to170Mod,
        lessons171to177Mod,
        lessons178to184Mod,
        lessons185to190Mod,
        lessons191to197Mod,
        lessons198to204Mod,
        lessons205to210Mod,
        checkpointsStage6Mod,
      ] = await Promise.all([
        locale === "es" ? import("./es/meta.js") : import("./pt/meta.js"),
        locale === "es" ? import("./es/kana.js") : import("./pt/kana.js"),
        locale === "es" ? import("./es/lessons-1-6.js") : import("./pt/lessons-1-6.js"),
        locale === "es" ? import("./es/lessons-7-9.js") : import("./pt/lessons-7-9.js"),
        locale === "es" ? import("./es/lessons-10-12.js") : import("./pt/lessons-10-12.js"),
        locale === "es" ? import("./es/media-stage-1.js") : import("./pt/media-stage-1.js"),
        locale === "es" ? import("./es/lessons-13-15.js") : import("./pt/lessons-13-15.js"),
        locale === "es" ? import("./es/lessons-16-18.js") : import("./pt/lessons-16-18.js"),
        locale === "es" ? import("./es/lessons-19-21.js") : import("./pt/lessons-19-21.js"),
        locale === "es" ? import("./es/lessons-22-24.js") : import("./pt/lessons-22-24.js"),
        locale === "es" ? import("./es/lessons-25-27.js") : import("./pt/lessons-25-27.js"),
        locale === "es" ? import("./es/lessons-28-30.js") : import("./pt/lessons-28-30.js"),
        locale === "es" ? import("./es/lessons-31-33.js") : import("./pt/lessons-31-33.js"),
        locale === "es" ? import("./es/lessons-34-36.js") : import("./pt/lessons-34-36.js"),
        locale === "es" ? import("./es/lessons-37-38.js") : import("./pt/lessons-37-38.js"),
        locale === "es" ? import("./es/lessons-39-40.js") : import("./pt/lessons-39-40.js"),
        locale === "es" ? import("./es/checkpoints-stage-1-2.js") : import("./pt/checkpoints-stage-1-2.js"),
        locale === "es" ? import("./es/lessons-41-43.js") : import("./pt/lessons-41-43.js"),
        locale === "es" ? import("./es/lessons-44-46.js") : import("./pt/lessons-44-46.js"),
        locale === "es" ? import("./es/lessons-47-49.js") : import("./pt/lessons-47-49.js"),
        locale === "es" ? import("./es/lessons-50-52.js") : import("./pt/lessons-50-52.js"),
        locale === "es" ? import("./es/lessons-53-55.js") : import("./pt/lessons-53-55.js"),
        locale === "es" ? import("./es/lessons-56-58.js") : import("./pt/lessons-56-58.js"),
        locale === "es" ? import("./es/lessons-59-61.js") : import("./pt/lessons-59-61.js"),
        locale === "es" ? import("./es/lessons-62-64.js") : import("./pt/lessons-62-64.js"),
        locale === "es" ? import("./es/lessons-65-67.js") : import("./pt/lessons-65-67.js"),
        locale === "es" ? import("./es/lessons-68-70.js") : import("./pt/lessons-68-70.js"),
        locale === "es" ? import("./es/lessons-71-72.js") : import("./pt/lessons-71-72.js"),
        locale === "es" ? import("./es/lessons-73-74.js") : import("./pt/lessons-73-74.js"),
        locale === "es" ? import("./es/checkpoints-stage-3.js") : import("./pt/checkpoints-stage-3.js"),
        locale === "es" ? import("./es/lessons-75-80.js") : import("./pt/lessons-75-80.js"),
        locale === "es" ? import("./es/lessons-81-86.js") : import("./pt/lessons-81-86.js"),
        locale === "es" ? import("./es/lessons-87-92.js") : import("./pt/lessons-87-92.js"),
        locale === "es" ? import("./es/lessons-93-98.js") : import("./pt/lessons-93-98.js"),
        locale === "es" ? import("./es/lessons-99-105.js") : import("./pt/lessons-99-105.js"),
        locale === "es" ? import("./es/lessons-106-112.js") : import("./pt/lessons-106-112.js"),
        locale === "es" ? import("./es/checkpoints-stage-4.js") : import("./pt/checkpoints-stage-4.js"),
        locale === "es" ? import("./es/conjugation-tables.js") : import("./pt/conjugation-tables.js"),
        locale === "es" ? import("./es/lessons-113-119.js") : import("./pt/lessons-113-119.js"),
        locale === "es" ? import("./es/lessons-120-126.js") : import("./pt/lessons-120-126.js"),
        locale === "es" ? import("./es/lessons-127-133.js") : import("./pt/lessons-127-133.js"),
        locale === "es" ? import("./es/lessons-134-141.js") : import("./pt/lessons-134-141.js"),
        locale === "es" ? import("./es/lessons-142-148.js") : import("./pt/lessons-142-148.js"),
        locale === "es" ? import("./es/lessons-149-156.js") : import("./pt/lessons-149-156.js"),
        locale === "es" ? import("./es/checkpoints-stage-5.js") : import("./pt/checkpoints-stage-5.js"),
        locale === "es" ? import("./es/lessons-157-163.js") : import("./pt/lessons-157-163.js"),
        locale === "es" ? import("./es/lessons-164-170.js") : import("./pt/lessons-164-170.js"),
        locale === "es" ? import("./es/lessons-171-177.js") : import("./pt/lessons-171-177.js"),
        locale === "es" ? import("./es/lessons-178-184.js") : import("./pt/lessons-178-184.js"),
        locale === "es" ? import("./es/lessons-185-190.js") : import("./pt/lessons-185-190.js"),
        locale === "es" ? import("./es/lessons-191-197.js") : import("./pt/lessons-191-197.js"),
        locale === "es" ? import("./es/lessons-198-204.js") : import("./pt/lessons-198-204.js"),
        locale === "es" ? import("./es/lessons-205-210.js") : import("./pt/lessons-205-210.js"),
        locale === "es" ? import("./es/checkpoints-stage-6.js") : import("./pt/checkpoints-stage-6.js"),
      ]);
      return {
        locale,
        regionalStyle: KOZA_LOCALE_STYLES[locale].regionalStyle,
        defaultStatus: "draft",
        stages: metaMod.STAGES || {},
        cast: metaMod.CAST || {},
        conjugationTables: conjugationTablesMod.CONJUGATION_TABLE_STRINGS || null,
        checkpointKanjiCues: {
          ...(checkpointsStage12Mod.CHECKPOINT_KANJI_CUES || {}),
          ...(checkpointsStage3Mod.CHECKPOINT_KANJI_CUES_STAGE_3 || {}),
          ...(checkpointsStage4Mod.CHECKPOINT_KANJI_CUES_STAGE_4 || {}),
          ...(checkpointsStage5Mod.CHECKPOINT_KANJI_CUES_STAGE_5 || {}),
          ...(checkpointsStage6Mod.CHECKPOINT_KANJI_CUES_STAGE_6 || {}),
        },
        pilotQuestions: checkpointsStage12Mod.PILOT_QUESTIONS || {},
        readingPractices: {
          ...(checkpointsStage12Mod.READING_PRACTICES_STAGE_1_2 || {}),
          ...(checkpointsStage3Mod.READING_PRACTICES_STAGE_3 || {}),
          ...(checkpointsStage4Mod.READING_PRACTICES_STAGE_4 || {}),
          ...(checkpointsStage5Mod.READING_PRACTICES_STAGE_5 || {}),
          ...(checkpointsStage6Mod.READING_PRACTICES_STAGE_6 || {}),
        },
        curriculum: {
          ...(metaMod.CURRICULUM_META || {}),
          ...(lessons13to15Mod.META_13_15 || {}),
          ...(lessons16to18Mod.META_16_18 || {}),
          ...(lessons19to21Mod.META_19_21 || {}),
          ...(lessons22to24Mod.META_22_24 || {}),
          ...(lessons25to27Mod.META_25_27 || {}),
          ...(lessons28to30Mod.META_28_30 || {}),
          ...(lessons31to33Mod.META_31_33 || {}),
          ...(lessons34to36Mod.META_34_36 || {}),
          ...(lessons37to38Mod.META_37_38 || {}),
          ...(lessons39to40Mod.META_39_40 || {}),
          ...(lessons41to43Mod.META_41_43 || {}),
          ...(lessons44to46Mod.META_44_46 || {}),
          ...(lessons47to49Mod.META_47_49 || {}),
          ...(lessons50to52Mod.META_50_52 || {}),
          ...(lessons53to55Mod.META_53_55 || {}),
          ...(lessons56to58Mod.META_56_58 || {}),
          ...(lessons59to61Mod.META_59_61 || {}),
          ...(lessons62to64Mod.META_62_64 || {}),
          ...(lessons65to67Mod.META_65_67 || {}),
          ...(lessons68to70Mod.META_68_70 || {}),
          ...(lessons71to72Mod.META_71_72 || {}),
          ...(lessons73to74Mod.META_73_74 || {}),
          ...(lessons75to80Mod.META_75_80 || {}),
          ...(lessons81to86Mod.META_81_86 || {}),
          ...(lessons87to92Mod.META_87_92 || {}),
          ...(lessons93to98Mod.META_93_98 || {}),
          ...(lessons99to105Mod.META_99_105 || {}),
          ...(lessons106to112Mod.META_106_112 || {}),
          ...(lessons113to119Mod.META_113_119 || {}),
          ...(lessons120to126Mod.META_120_126 || {}),
          ...(lessons127to133Mod.META_127_133 || {}),
          ...(lessons134to141Mod.META_134_141 || {}),
          ...(lessons142to148Mod.META_142_148 || {}),
          ...(lessons149to156Mod.META_149_156 || {}),
          ...(lessons157to163Mod.META_157_163 || {}),
          ...(lessons164to170Mod.META_164_170 || {}),
          ...(lessons171to177Mod.META_171_177 || {}),
          ...(lessons178to184Mod.META_178_184 || {}),
          ...(lessons185to190Mod.META_185_190 || {}),
          ...(lessons191to197Mod.META_191_197 || {}),
          ...(lessons198to204Mod.META_198_204 || {}),
          ...(lessons205to210Mod.META_205_210 || {}),
        },
        kana: kanaMod.KANA_LOCALIZATION || {},
        wrapUps: {
          ...(lessons1to6Mod.WRAP_UPS || {}),
          ...(lessons7to9Mod.WRAP_UPS_7_9 || {}),
          ...(lessons10to12Mod.WRAP_UPS_10_12 || {}),
          ...(lessons13to15Mod.WRAP_UPS_13_15 || {}),
          ...(lessons16to18Mod.WRAP_UPS_16_18 || {}),
          ...(lessons19to21Mod.WRAP_UPS_19_21 || {}),
          ...(lessons22to24Mod.WRAP_UPS_22_24 || {}),
          ...(lessons25to27Mod.WRAP_UPS_25_27 || {}),
          ...(lessons28to30Mod.WRAP_UPS_28_30 || {}),
          ...(lessons31to33Mod.WRAP_UPS_31_33 || {}),
          ...(lessons34to36Mod.WRAP_UPS_34_36 || {}),
          ...(lessons37to38Mod.WRAP_UPS_37_38 || {}),
          ...(lessons39to40Mod.WRAP_UPS_39_40 || {}),
          ...(lessons41to43Mod.WRAP_UPS_41_43 || {}),
          ...(lessons44to46Mod.WRAP_UPS_44_46 || {}),
          ...(lessons47to49Mod.WRAP_UPS_47_49 || {}),
          ...(lessons50to52Mod.WRAP_UPS_50_52 || {}),
          ...(lessons53to55Mod.WRAP_UPS_53_55 || {}),
          ...(lessons56to58Mod.WRAP_UPS_56_58 || {}),
          ...(lessons59to61Mod.WRAP_UPS_59_61 || {}),
          ...(lessons62to64Mod.WRAP_UPS_62_64 || {}),
          ...(lessons65to67Mod.WRAP_UPS_65_67 || {}),
          ...(lessons68to70Mod.WRAP_UPS_68_70 || {}),
          ...(lessons71to72Mod.WRAP_UPS_71_72 || {}),
          ...(lessons73to74Mod.WRAP_UPS_73_74 || {}),
          ...(lessons75to80Mod.WRAP_UPS_75_80 || {}),
          ...(lessons81to86Mod.WRAP_UPS_81_86 || {}),
          ...(lessons87to92Mod.WRAP_UPS_87_92 || {}),
          ...(lessons93to98Mod.WRAP_UPS_93_98 || {}),
          ...(lessons99to105Mod.WRAP_UPS_99_105 || {}),
          ...(lessons106to112Mod.WRAP_UPS_106_112 || {}),
          ...(lessons113to119Mod.WRAP_UPS_113_119 || {}),
          ...(lessons120to126Mod.WRAP_UPS_120_126 || {}),
          ...(lessons127to133Mod.WRAP_UPS_127_133 || {}),
          ...(lessons134to141Mod.WRAP_UPS_134_141 || {}),
          ...(lessons142to148Mod.WRAP_UPS_142_148 || {}),
          ...(lessons149to156Mod.WRAP_UPS_149_156 || {}),
          ...(lessons157to163Mod.WRAP_UPS_157_163 || {}),
          ...(lessons164to170Mod.WRAP_UPS_164_170 || {}),
          ...(lessons171to177Mod.WRAP_UPS_171_177 || {}),
          ...(lessons178to184Mod.WRAP_UPS_178_184 || {}),
          ...(lessons185to190Mod.WRAP_UPS_185_190 || {}),
          ...(lessons191to197Mod.WRAP_UPS_191_197 || {}),
          ...(lessons198to204Mod.WRAP_UPS_198_204 || {}),
          ...(lessons205to210Mod.WRAP_UPS_205_210 || {}),
        },
        media: {
          ...(lessons1to6Mod.MEDIA || {}),
          ...(mediaStage1Mod.MEDIA_STAGE_1 || {}),
          ...(lessons13to15Mod.MEDIA_13_15 || {}),
          ...(lessons16to18Mod.MEDIA_16_18 || {}),
          ...(lessons19to21Mod.MEDIA_19_21 || {}),
          ...(lessons22to24Mod.MEDIA_22_24 || {}),
          ...(lessons25to27Mod.MEDIA_25_27 || {}),
          ...(lessons28to30Mod.MEDIA_28_30 || {}),
          ...(lessons31to33Mod.MEDIA_31_33 || {}),
          ...(lessons34to36Mod.MEDIA_34_36 || {}),
          ...(lessons37to38Mod.MEDIA_37_38 || {}),
          ...(lessons39to40Mod.MEDIA_39_40 || {}),
          ...(lessons41to43Mod.MEDIA_41_43 || {}),
          ...(lessons44to46Mod.MEDIA_44_46 || {}),
          ...(lessons47to49Mod.MEDIA_47_49 || {}),
          ...(lessons50to52Mod.MEDIA_50_52 || {}),
          ...(lessons53to55Mod.MEDIA_53_55 || {}),
          ...(lessons56to58Mod.MEDIA_56_58 || {}),
          ...(lessons59to61Mod.MEDIA_59_61 || {}),
          ...(lessons62to64Mod.MEDIA_62_64 || {}),
          ...(lessons65to67Mod.MEDIA_65_67 || {}),
          ...(lessons68to70Mod.MEDIA_68_70 || {}),
          ...(lessons71to72Mod.MEDIA_71_72 || {}),
          ...(lessons73to74Mod.MEDIA_73_74 || {}),
          ...(lessons75to80Mod.MEDIA_75_80 || {}),
          ...(lessons81to86Mod.MEDIA_81_86 || {}),
          ...(lessons87to92Mod.MEDIA_87_92 || {}),
          ...(lessons93to98Mod.MEDIA_93_98 || {}),
          ...(lessons99to105Mod.MEDIA_99_105 || {}),
          ...(lessons106to112Mod.MEDIA_106_112 || {}),
          ...(lessons113to119Mod.MEDIA_113_119 || {}),
          ...(lessons120to126Mod.MEDIA_120_126 || {}),
          ...(lessons127to133Mod.MEDIA_127_133 || {}),
          ...(lessons134to141Mod.MEDIA_134_141 || {}),
          ...(lessons142to148Mod.MEDIA_142_148 || {}),
          ...(lessons149to156Mod.MEDIA_149_156 || {}),
          ...(lessons157to163Mod.MEDIA_157_163 || {}),
          ...(lessons164to170Mod.MEDIA_164_170 || {}),
          ...(lessons171to177Mod.MEDIA_171_177 || {}),
          ...(lessons178to184Mod.MEDIA_178_184 || {}),
          ...(lessons185to190Mod.MEDIA_185_190 || {}),
          ...(lessons191to197Mod.MEDIA_191_197 || {}),
          ...(lessons198to204Mod.MEDIA_198_204 || {}),
          ...(lessons205to210Mod.MEDIA_205_210 || {}),
        },
        lessons: {
          ...(lessons1to6Mod.LESSONS || {}),
          ...(lessons7to9Mod.LESSONS_7_9 || {}),
          ...(lessons10to12Mod.LESSONS_10_12 || {}),
          ...(lessons13to15Mod.LESSONS_13_15 || {}),
          ...(lessons16to18Mod.LESSONS_16_18 || {}),
          ...(lessons19to21Mod.LESSONS_19_21 || {}),
          ...(lessons22to24Mod.LESSONS_22_24 || {}),
          ...(lessons25to27Mod.LESSONS_25_27 || {}),
          ...(lessons28to30Mod.LESSONS_28_30 || {}),
          ...(lessons31to33Mod.LESSONS_31_33 || {}),
          ...(lessons34to36Mod.LESSONS_34_36 || {}),
          ...(lessons37to38Mod.LESSONS_37_38 || {}),
          ...(lessons39to40Mod.LESSONS_39_40 || {}),
          ...(lessons41to43Mod.LESSONS_41_43 || {}),
          ...(lessons44to46Mod.LESSONS_44_46 || {}),
          ...(lessons47to49Mod.LESSONS_47_49 || {}),
          ...(lessons50to52Mod.LESSONS_50_52 || {}),
          ...(lessons53to55Mod.LESSONS_53_55 || {}),
          ...(lessons56to58Mod.LESSONS_56_58 || {}),
          ...(lessons59to61Mod.LESSONS_59_61 || {}),
          ...(lessons62to64Mod.LESSONS_62_64 || {}),
          ...(lessons65to67Mod.LESSONS_65_67 || {}),
          ...(lessons68to70Mod.LESSONS_68_70 || {}),
          ...(lessons71to72Mod.LESSONS_71_72 || {}),
          ...(lessons73to74Mod.LESSONS_73_74 || {}),
          ...(lessons75to80Mod.LESSONS_75_80 || {}),
          ...(lessons81to86Mod.LESSONS_81_86 || {}),
          ...(lessons87to92Mod.LESSONS_87_92 || {}),
          ...(lessons93to98Mod.LESSONS_93_98 || {}),
          ...(lessons99to105Mod.LESSONS_99_105 || {}),
          ...(lessons106to112Mod.LESSONS_106_112 || {}),
          ...(lessons113to119Mod.LESSONS_113_119 || {}),
          ...(lessons120to126Mod.LESSONS_120_126 || {}),
          ...(lessons127to133Mod.LESSONS_127_133 || {}),
          ...(lessons134to141Mod.LESSONS_134_141 || {}),
          ...(lessons142to148Mod.LESSONS_142_148 || {}),
          ...(lessons149to156Mod.LESSONS_149_156 || {}),
          ...(lessons157to163Mod.LESSONS_157_163 || {}),
          ...(lessons164to170Mod.LESSONS_164_170 || {}),
          ...(lessons171to177Mod.LESSONS_171_177 || {}),
          ...(lessons178to184Mod.LESSONS_178_184 || {}),
          ...(lessons185to190Mod.LESSONS_185_190 || {}),
          ...(lessons191to197Mod.LESSONS_191_197 || {}),
          ...(lessons198to204Mod.LESSONS_198_204 || {}),
          ...(lessons205to210Mod.LESSONS_205_210 || {}),
        },
      };
    })();
    bundleCache.set(locale, promise);
  }
  return /** @type {Promise<KozaLocaleBundle | null>} */ (bundleCache.get(locale));
}

/**
 * Resolve a single localized text field with source-hash validation and fallback metadata.
 * @param {string} enText
 * @param {string | LocalizedTextEntry | undefined | null} entry
 * @param {string} locale
 * @param {TranslationStatus} [defaultStatus="draft"]
 */
export function resolveText(enText, entry, locale, defaultStatus = "draft") {
  if (!locale || locale === "en") {
    return { text: enText, lang: "en", fallback: false, draft: false, stale: false };
  }
  if (entry == null) {
    return { text: enText, lang: "en", fallback: true, draft: false, stale: false };
  }
  const normalized = typeof entry === "string" ? { text: entry, status: defaultStatus } : entry;
  if (!normalized.text) {
    return { text: enText, lang: "en", fallback: true, draft: false, stale: false };
  }
  if (normalized.sourceHash && normalized.sourceHash !== hashSource(enText)) {
    return { text: enText, lang: "en", fallback: true, draft: false, stale: true };
  }
  const status = normalized.status || defaultStatus;
  if (status === "rejected") {
    return { text: enText, lang: "en", fallback: true, draft: false, stale: false };
  }
  return {
    text: normalized.text,
    lang: locale,
    fallback: false,
    draft: status !== "approved",
    stale: false,
  };
}

/**
 * Resolve a localized string array (e.g. focusPoints, paragraphs, choices).
 * @param {string[]} enList
 * @param {string[] | LocalizedListEntry | undefined | null} entry
 * @param {string} locale
 * @param {TranslationStatus} [defaultStatus="draft"]
 */
export function resolveList(enList, entry, locale, defaultStatus = "draft") {
  if (!locale || locale === "en") {
    return { items: enList, lang: "en", fallback: false, draft: false, stale: false };
  }
  if (entry == null) {
    return { items: enList, lang: "en", fallback: true, draft: false, stale: false };
  }
  const normalized = Array.isArray(entry) ? { items: entry, status: defaultStatus } : entry;
  if (!Array.isArray(normalized.items) || normalized.items.length !== enList.length) {
    return { items: enList, lang: "en", fallback: true, draft: false, stale: Boolean(normalized.items) };
  }
  if (normalized.sourceHash && normalized.sourceHash !== hashSource(enList)) {
    return { items: enList, lang: "en", fallback: true, draft: false, stale: true };
  }
  const status = normalized.status || defaultStatus;
  if (status === "rejected") {
    return { items: enList, lang: "en", fallback: true, draft: false, stale: false };
  }
  return {
    items: normalized.items,
    lang: locale,
    fallback: false,
    draft: status !== "approved",
    stale: false,
  };
}

/**
 * @param {any} stage
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeStage(stage, bundle, locale) {
  if (!bundle || locale === "en") return stage;
  const entry = bundle.stages[stage.id];
  if (!entry) return stage;
  return {
    ...stage,
    shortLabel: resolveText(stage.shortLabel, entry.shortLabel, locale, bundle.defaultStatus).text,
    label: resolveText(stage.label, entry.label, locale, bundle.defaultStatus).text,
    badge: resolveText(stage.badge, entry.badge, locale, bundle.defaultStatus).text,
    description: resolveText(stage.description, entry.description, locale, bundle.defaultStatus).text,
  };
}

/**
 * @param {any} member
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeCastMember(member, bundle, locale) {
  if (!bundle || locale === "en") return member;
  const entry = bundle.cast[member.id];
  if (!entry) return member;
  return {
    ...member,
    role: resolveText(member.role, entry.role, locale, bundle.defaultStatus).text,
    bio: resolveText(member.bio, entry.bio, locale, bundle.defaultStatus).text,
  };
}

/**
 * @param {any} meta
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeLessonMeta(meta, bundle, locale) {
  if (!bundle || locale === "en") {
    return { ...meta, _lang: "en", _fallback: false, _draft: false };
  }
  const entry = bundle.curriculum[meta.slug];
  if (!entry) {
    return { ...meta, _lang: "en", _fallback: true, _draft: false };
  }
  const title = resolveText(meta.title, /** @type {any} */ (entry.title), locale, bundle.defaultStatus);
  const subtitle = resolveText(meta.subtitle, /** @type {any} */ (entry.subtitle), locale, bundle.defaultStatus);
  const summary = resolveText(meta.summary, /** @type {any} */ (entry.summary), locale, bundle.defaultStatus);
  const focusPoints = resolveList(
    meta.focusPoints,
    /** @type {any} */ (entry.focusPoints),
    locale,
    bundle.defaultStatus,
  );
  const levelBadge = resolveText(meta.levelBadge, /** @type {any} */ (entry.levelBadge), locale, bundle.defaultStatus);
  return {
    ...meta,
    title: title.text,
    subtitle: subtitle.text,
    summary: summary.text,
    focusPoints: focusPoints.items,
    levelBadge: levelBadge.text,
    _lang: title.lang,
    _fallback: title.fallback || subtitle.fallback || summary.fallback,
    _draft: title.draft || subtitle.draft || summary.draft,
  };
}

/**
 * @param {any} mnemonic
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeKanaMnemonic(mnemonic, bundle, locale) {
  if (!mnemonic || !bundle || locale === "en") {
    return mnemonic ? { ...mnemonic, _lang: "en", _fallback: false, _draft: false } : null;
  }
  const entry = bundle.kana[mnemonic.kana];
  if (!entry) {
    return { ...mnemonic, _lang: "en", _fallback: true, _draft: false };
  }
  const expectedHash = hashSource(`${mnemonic.cue}\n${mnemonic.story}`);
  if (entry.sourceHash && entry.sourceHash !== expectedHash) {
    return { ...mnemonic, _lang: "en", _fallback: true, _draft: false, _stale: true };
  }
  const status = entry.status || bundle.defaultStatus;
  if (status === "rejected") {
    return { ...mnemonic, _lang: "en", _fallback: true, _draft: false };
  }
  return {
    ...mnemonic,
    cue: entry.cue || mnemonic.cue,
    story: entry.story || mnemonic.story,
    _lang: locale,
    _fallback: false,
    _draft: status !== "approved",
  };
}

/**
 * @param {string} slug
 * @param {string} enText
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeWrapUp(slug, enText, bundle, locale) {
  if (!bundle || locale === "en") {
    return { text: enText, lang: "en", fallback: false, draft: false, stale: false };
  }
  return resolveText(enText, bundle.wrapUps[slug], locale, bundle.defaultStatus);
}

/**
 * @param {any} media
 * @param {string} key
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeMedia(media, key, bundle, locale) {
  if (!media || !bundle || locale === "en") return media;
  const entry = bundle.media[key] || (key.endsWith(":0") ? bundle.media[key.slice(0, -2)] : bundle.media[`${key}:0`]);
  if (!entry) return media;
  const alt = media.alt ? resolveText(media.alt, entry.alt, locale, bundle.defaultStatus).text : media.alt;
  const caption = media.caption
    ? resolveText(media.caption, entry.caption, locale, bundle.defaultStatus).text
    : media.caption;
  return { ...media, alt, caption };
}

/**
 * Localize a conjugation table's title, note, column headers, and row labels.
 * @param {any} table
 * @param {any} bundle
 * @param {string} locale
 */
export function localizeConjugationTable(table, bundle, locale) {
  if (!table || !bundle?.conjugationTables || locale === "en") return table;
  const { titles = {}, notes = {}, columns = {}, rowTokens = {} } = bundle.conjugationTables;
  return {
    ...table,
    title: titles[table.title] || table.title,
    note: notes[table.note] || table.note,
    columns: table.columns.map((col) => columns[col] || col),
    rows: table.rows.map((row) => ({
      ...row,
      label: row.label
        .split(" · ")
        .map((part) => rowTokens[part] || part)
        .join(" · "),
    })),
  };
}

/**
 * Localize a full LessonContent object while strictly preserving Japanese text,
 * furigana markup, answer indices, IDs, slugs, and kana character arrays.
 * @param {any} content
 * @param {KozaLocaleBundle | null} bundle
 * @param {string} locale
 */
export function localizeLessonContent(content, bundle, locale) {
  if (!bundle || locale === "en") {
    return {
      content,
      lang: "en",
      fallback: false,
      draft: false,
      stale: false,
    };
  }
  const entry = bundle.lessons[content.slug];
  if (!entry) {
    return {
      content,
      lang: "en",
      fallback: true,
      draft: false,
      stale: false,
    };
  }

  let hasFallback = false;
  let hasDraft = false;
  let hasStale = false;
  const defaultStatus = entry.status || bundle.defaultStatus;

  /** @param {string} en @param {any} loc */
  const t = (en, loc) => {
    const res = resolveText(en, loc, locale, defaultStatus);
    if (res.fallback) hasFallback = true;
    if (res.draft) hasDraft = true;
    if (res.stale) hasStale = true;
    return res.text;
  };

  /** @param {string[]} en @param {any} loc */
  const list = (en, loc) => {
    const res = resolveList(en, loc, locale, defaultStatus);
    if (res.fallback) hasFallback = true;
    if (res.draft) hasDraft = true;
    if (res.stale) hasStale = true;
    return res.items;
  };

  const localized = {
    ...content,
    hook: {
      setting: t(content.hook.setting, entry.hook?.setting),
      text: t(content.hook.text, entry.hook?.text),
    },
    sections: content.sections.map((section, sIdx) => {
      const sLoc = entry.sections?.[section.id] || entry.sections?.[sIdx];
      return {
        ...section,
        heading: t(section.heading, sLoc?.heading),
        blocks: section.blocks.map((block, bIdx) => {
          const bLoc = sLoc?.blocks?.[bIdx];
          if (!bLoc) {
            hasFallback = true;
            return block;
          }
          if (block.type === "prose") {
            return { ...block, paragraphs: list(block.paragraphs, bLoc.paragraphs) };
          }
          if (block.type === "examples") {
            return {
              ...block,
              title: block.title ? t(block.title, bLoc.title) : block.title,
              items: block.items.map((item, iIdx) => {
                const iLoc = bLoc.items?.[iIdx];
                return {
                  ...item,
                  en: t(item.en, iLoc?.en),
                  literal: item.literal ? t(item.literal, iLoc?.literal) : item.literal,
                  note: item.note ? t(item.note, iLoc?.note) : item.note,
                };
              }),
            };
          }
          if (block.type === "scene") {
            return {
              ...block,
              title: t(block.title, bLoc.title),
              location: t(block.location, bLoc.location),
              lines: block.lines.map((line, lIdx) => {
                const lLoc = bLoc.lines?.[lIdx];
                return {
                  ...line,
                  role: line.role ? t(line.role, lLoc?.role) : line.role,
                  en: t(line.en, lLoc?.en),
                  literal: line.literal ? t(line.literal, lLoc?.literal) : line.literal,
                };
              }),
              punchline: block.punchline ? t(block.punchline, bLoc.punchline) : block.punchline,
            };
          }
          if (block.type === "pitfall") {
            return {
              ...block,
              title: t(block.title, bLoc.title),
              wrong: { ...block.wrong, literal: t(block.wrong.literal, bLoc.wrong?.literal) },
              right: { ...block.right, en: t(block.right.en, bLoc.right?.en) },
              explanation: t(block.explanation, bLoc.explanation),
            };
          }
          if (block.type === "callout") {
            return {
              ...block,
              title: t(block.title, bLoc.title),
              body: t(block.body, bLoc.body),
            };
          }
          if (block.type === "kanaGrid") {
            return {
              ...block,
              title: t(block.title, bLoc.title),
              subtitle: block.subtitle ? t(block.subtitle, bLoc.subtitle) : block.subtitle,
            };
          }
          return block;
        }),
      };
    }),
    vocabulary: content.vocabulary.map((item, vIdx) => {
      const vLoc = entry.vocabulary?.[vIdx];
      return {
        ...item,
        meaning: t(item.meaning, vLoc?.meaning),
        note: item.note ? t(item.note, vLoc?.note) : item.note,
      };
    }),
    miniChecks: content.miniChecks.map((check, cIdx) => {
      const cLoc = entry.miniChecks?.[check.id] || entry.miniChecks?.[cIdx];
      return {
        ...check,
        prompt: t(check.prompt, cLoc?.prompt),
        choices: list(check.choices, cLoc?.choices),
        explanation: t(check.explanation, cLoc?.explanation),
      };
    }),
    takeaway: t(content.takeaway, entry.takeaway),
    practiceTools: content.practiceTools.map((tool, pIdx) => {
      const pLoc = entry.practiceTools?.[pIdx];
      return {
        ...tool,
        action: t(tool.action, pLoc?.action),
        reason: t(tool.reason, pLoc?.reason),
      };
    }),
  };

  return {
    content: localized,
    lang: hasFallback ? "en" : locale,
    fallback: hasFallback,
    draft: hasDraft,
    stale: hasStale,
  };
}
