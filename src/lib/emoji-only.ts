/** One emoji cluster: keycap, flag pair, or pictograph with optional variation/tonos/ZWJ sequences. */
const MODIFIER = "[\u{1F3FB}-\u{1F3FF}]";
const KEYCAP = "[0-9#*]\\uFE0F?\\u20E3";
const FLAG = "\\p{Regional_Indicator}{2}";
const PICT = `\\p{Extended_Pictographic}(?:\\uFE0F|${MODIFIER})*(?:\\u200D\\p{Extended_Pictographic}(?:\\uFE0F|${MODIFIER})*)*`;
const CLUSTER = new RegExp(`^(?:${KEYCAP}|${FLAG}|${PICT})$`, "u");
const SPACE = /^\s+$/u;
const SEGMENTER = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** How many emojis a message holds when it is emojis only (whitespace allowed), or 0 otherwise. */
export function emojiOnlyCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 200) return 0;
  let count = 0;
  for (const { segment } of SEGMENTER.segment(trimmed)) {
    if (SPACE.test(segment)) continue;
    if (!CLUSTER.test(segment)) return 0;
    count += 1;
  }
  return count;
}
