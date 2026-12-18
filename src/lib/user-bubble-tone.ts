// A bot's colour as a flat fill with ink that clears WCAG AA on it, and as the soft tint of the person's bubble.

import type { CSSProperties } from "react";
import { contrastRatio, fromOklch, mixSrgb, toOklch } from "./color-contrast";
import { MAUS_COLORS, type MausColor } from "./mascot";

const WHITE = "#ffffff";
const INK = "#101410";
/** The reply quote's fixed white surface: its name and excerpt inks, measured on white (6.0:1 and 5.75:1). */
const QUOTE_INK = "#1a1a18";
const QUOTE_INK_SOFT = "#6b6559";
/** A border or focus ring: WCAG 1.4.11. */
const UI_MIN = 3;
/** Body text. 15px is normal text, so the bar is 4.5:1, not the large-text 3:1. */
export const BUBBLE_TEXT_MIN = 4.5;
const LIGHT_END_MIN = 4.6;

const YELLOW_HUES = { from: 65, to: 115 };

export type UserBubbleTone = { background: string; ink: string };

function reach(target: string, hue: string, on: string, min: number): string {
  if (contrastRatio(hue, on) >= min) return hue;
  let lo = 0;
  let hi = 1;
  let best = target;
  for (let step = 0; step < 22; step += 1) {
    const mid = (lo + hi) / 2;
    const candidate = mixSrgb(target, hue, mid);
    if (contrastRatio(candidate, on) >= min) {
      best = candidate;
      lo = mid;
    } else hi = mid;
  }
  return best;
}

/**
 * The 1 px edge of a reply quote: the bot's hue moved toward black only as far as WCAG 1.4.11 needs, so the
 * quote stays the white Jose asked for and a light hue (yellow, orange, cyan) still reads on it.
 */
export function quoteEdge(hue: string): string {
  return contrastRatio(hue, WHITE) >= UI_MIN ? hue : reach(INK, hue, WHITE, UI_MIN);
}

function brightestCarrying(ink: string, c: number, h: number): string {
  let lo = 0.2;
  let hi = 0.95;
  let best = fromOklch({ l: lo, c, h });
  for (let step = 0; step < 24; step += 1) {
    const mid = (lo + hi) / 2;
    const candidate = fromOklch({ l: mid, c, h });
    if (contrastRatio(candidate, ink) >= LIGHT_END_MIN) {
      best = candidate;
      lo = mid;
    } else hi = mid;
  }
  return best;
}

/** The saturated fill a bot's own button wears (bot-button.ts): white ink, or dark ink on a yellow kept bright. */
export function userBubbleTone(color: MausColor): UserBubbleTone {
  const palette = MAUS_COLORS[color];
  const { c, h } = toOklch(palette);
  if (h >= YELLOW_HUES.from && h <= YELLOW_HUES.to) return { background: fromOklch({ l: 0.8, c: c * 1.1, h: h + 2 }), ink: INK };
  const turn = h < 90 ? -8 : h >= 270 ? -12 : 12;
  return { background: contrastRatio(WHITE, palette) >= BUBBLE_TEXT_MIN ? palette : brightestCarrying(WHITE, c * 1.05, h - turn / 2), ink: WHITE };
}

/** The person's bubble in the bot's colour. The stylesheet mixes this hue softly into the thread's surface
 * (`.user-bubble-colored`), since only it knows the skin. */
export function userBubbleStyle(color: MausColor): CSSProperties {
  const palette = MAUS_COLORS[color];
  return {
    "--bubble-hue": palette,
    "--bubble-quote": WHITE,
    "--bubble-quote-edge": quoteEdge(palette),
    "--bubble-quote-ink": QUOTE_INK,
    "--bubble-quote-ink-soft": QUOTE_INK_SOFT,
  } as CSSProperties;
}
