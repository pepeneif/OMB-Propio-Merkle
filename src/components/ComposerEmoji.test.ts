// @vitest-environment happy-dom
// The composer's emoji button, ported from NanoBot: the picker opens above the
// button and a chosen emoji goes to the composer through onPick.
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("emoji-picker-react", () => ({
  Theme: { AUTO: "auto", LIGHT: "light", DARK: "dark" },
  SuggestionMode: { RECENT: "recent", FREQUENT: "frequent" },
  default: ({ onEmojiClick }: { onEmojiClick: (data: { emoji: string }) => void }) =>
    createElement("button", { type: "button", "data-testid": "picker", onClick: () => onEmojiClick({ emoji: "🚀" }) }, "picker"),
}));

import { ComposerEmoji } from "./ComposerEmoji";

function fire(target: Element, type: string, init: KeyboardEventInit) {
  flushSync(() => {
    target.dispatchEvent(new KeyboardEvent(type, { bubbles: true, cancelable: true, ...init }));
  });
}

describe("the composer emoji button", () => {
  let root: Root;
  let container: HTMLDivElement;
  const button = () => container.querySelector<HTMLButtonElement>(`button[aria-label="Emoji"]`);

  beforeEach(() => {
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
  });
  afterEach(() => {
    flushSync(() => root.unmount());
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("keeps the picker closed until the button is pressed, then hands the choice to the composer", () => {
    const onPick = vi.fn();
    flushSync(() => root.render(createElement(ComposerEmoji, { onPick })));
    expect(button()).not.toBeNull();
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
    flushSync(() => button()!.click());
    expect(container.querySelector('[data-testid="picker"]')).not.toBeNull();
    flushSync(() => container.querySelector<HTMLButtonElement>('[data-testid="picker"]')!.click());
    expect(onPick).toHaveBeenCalledWith("🚀");
  });

  it("closes on the next key typed in the composer, so the choice needs no extra click", () => {
    flushSync(() => root.render(createElement(ComposerEmoji, { onPick: vi.fn(), returnFocus: () => {} })));
    flushSync(() => button()!.click());
    expect(container.querySelector('[data-testid="picker"]')).not.toBeNull();
    fire(container, "keydown", { key: "a" });
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
    flushSync(() => button()!.click());
    fire(container, "keydown", { key: " " });
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
    flushSync(() => button()!.click());
    fire(container, "keydown", { key: "Enter" });
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
  });

  it("stays open while the caret is inside the picker, so its search box still works", () => {
    flushSync(() => root.render(createElement(ComposerEmoji, { onPick: vi.fn() })));
    flushSync(() => button()!.click());
    const picker = container.querySelector<HTMLButtonElement>('[data-testid="picker"]')!;
    fire(picker, "keydown", { key: "s", bubbles: true });
    expect(container.querySelector('[data-testid="picker"]')).not.toBeNull();
  });

  it("ignores a bare modifier key and keeps Escape closing it", () => {
    flushSync(() => root.render(createElement(ComposerEmoji, { onPick: vi.fn() })));
    flushSync(() => button()!.click());
    fire(container, "keydown", { key: "Shift" });
    expect(container.querySelector('[data-testid="picker"]')).not.toBeNull();
    fire(container, "keydown", { key: "Escape" });
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
  });

  it("opens nothing while the composer is disabled", () => {
    flushSync(() => root.render(createElement(ComposerEmoji, { onPick: vi.fn(), disabled: true })));
    expect(button()!.disabled).toBe(true);
    flushSync(() => button()!.click());
    expect(container.querySelector('[data-testid="picker"]')).toBeNull();
  });
});
