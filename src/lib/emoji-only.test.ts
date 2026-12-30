import { describe, expect, it } from "vitest";
import { emojiOnlyCount } from "./emoji-only";

describe("emojiOnlyCount", () => {
  it.each([
    ["😀", 1],
    ["😀😂🎉", 3],
    [" 🇲🇽 ", 1],
    ["👍🏽", 1],
    ["👨‍👩‍👧‍👦", 1],
    ["1️⃣", 1],
    ["❤️", 1],
    ["😀 \n 😂\t🎉", 3],
  ])("counts %j as %i emoji(s)", (text, expected) => {
    expect(emojiOnlyCount(text)).toBe(expected);
  });

  it.each([
    "",
    "   ",
    "ok 😀",
    "😀!",
    "1",
    "123",
    "😀 1",
    "😀 #",
    "*",
    "http://example.com/😀",
    "😀😀 hola",
  ])("rejects mixed text %j", (text) => {
    expect(emojiOnlyCount(text)).toBe(0);
  });

  it("ignores very long messages", () => {
    expect(emojiOnlyCount("😀".repeat(120))).toBe(0);
  });
});
