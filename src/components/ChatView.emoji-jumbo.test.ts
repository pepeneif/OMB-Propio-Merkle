import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Bot, InstanceInfo } from "@/state/store";

const fixture = vi.hoisted(() => ({ colorMine: false, advanced: false }));

vi.mock("@/state/store", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/state/store")>();
  return { ...original, useStore: () => ({ state: { ...original.initialState, instances: [{ instanceId: "test", driverKind: "codex", displayName: "Test" } as InstanceInfo] }, dispatch: vi.fn() }) };
});
vi.mock("./DesktopCapabilities", () => ({
  useDesktopCapabilities: () => ({ capabilities: { dictation: { available: false }, host: { packaged: true, platform: "other" }, localComputer: { available: false, reasonCode: "x", message: "" } }, ready: true }),
  useCaptionChrome: () => ({}),
}));
vi.mock("@/lib/analytics", () => ({ track: vi.fn() }));
vi.mock("@/lib/thread-preferences", () => ({ useShowThreads: () => false, useShowThreadsChoice: () => false, setShowThreads: vi.fn() }));
vi.mock("@/lib/interface-mode", () => ({ useAdvancedMode: () => fixture.advanced, setAdvancedMode: vi.fn() }));
vi.mock("@/lib/cloud-guest", () => ({ useCanWriteIn: () => true, useReactor: () => "user", useSpeakerViewer: () => null }));
vi.mock("./CitationUI", () => ({ CitationSelectionToolbar: () => null, SentCitations: () => null }));
vi.mock("./ModelPicker", () => ({ ModelPicker: () => null }));
vi.mock("./ApprovalModeSelector", () => ({ ApprovalModeSelector: () => null }));
vi.mock("@/lib/user-bubble-preference", () => ({ useColorUserBubbles: () => fixture.colorMine }));

const { ChatView } = await import("./ChatView");

const one = (text: string, role: "user" | "bot" = "user"): Bot => ({
  id: "bot", threadId: "selected", name: "Sample", title: "", description: "", color: "yellow",
  notifications: true, unread: false, busy: false,
  messages: role === "bot" ? [{ id: "u", role: "user", kind: "text", at: 1, text: "hola" }, { id: "b", role: "bot", kind: "text", at: 2, text }] : [{ id: "u", role: "user", kind: "text", at: 1, text }],
  modelSelection: { instanceId: "test", model: "profile-default" },
  tasks: [{ threadId: "selected", title: "Selected", createdAt: 1, busy: false, activity: "idle", modelSelection: { instanceId: "test", model: "thread-model" }, approvalMode: "ask" }],
});
const bubbleTag = (html: string, look: string) => html.match(new RegExp(`<div[^>]*data-look="${look}"[^>]*>`))?.[0] ?? "";
const rowHtml = (html: string, id: string) => { const i = html.indexOf(`data-mid="${id}"`); if (i < 0) return ""; const j = html.indexOf('data-mid="', i + 1); return html.slice(i, j < 0 ? undefined : j); };

afterEach(() => { fixture.colorMine = false; fixture.advanced = false; vi.unstubAllGlobals(); });
beforeEach(() => { vi.stubGlobal("window", {}); });

describe.each([["Simple", false], ["Advanced", true]] as const)("%s mode", (_name, advanced) => {
  it.each([["user", "user-bubble"], ["bot", "bot-bubble"]] as const)("draws %s emoji-only messages big and without the bubble", (role, look) => {
    fixture.advanced = advanced;
    fixture.colorMine = true;
    const html = renderToStaticMarkup(createElement(ChatView, { bot: one("😀😂", role) }));
    const tag = bubbleTag(html, look);
    expect(tag).toContain('data-emoji-jumbo="large"');
    expect(tag).toContain("emoji-jumbo");
    expect(tag).not.toContain("bg-bubble-user");
    expect(tag).not.toContain("bg-card");
    expect(tag).not.toContain("user-bubble-colored");
    expect(tag).not.toContain("rounded-2xl");
    expect(rowHtml(html, role === "bot" ? "b" : "u")).not.toContain("bbl-handle");
    expect(html).toContain("😀😂");
  });

  it("shrinks groups of more than six emojis", () => {
    fixture.advanced = advanced;
    const html = renderToStaticMarkup(createElement(ChatView, { bot: one("😀😀😀😀😀😀😀", "user") }));
    expect(bubbleTag(html, "user-bubble")).toContain('data-emoji-jumbo="small"');
  });

  it("keeps the bubble when the emoji comes with text", () => {
    fixture.advanced = advanced;
    const html = renderToStaticMarkup(createElement(ChatView, { bot: one("hola 😀", "user") }));
    const tag = bubbleTag(html, "user-bubble");
    expect(tag).not.toContain("data-emoji-jumbo");
    expect(tag).toContain("bg-bubble-user");
  });

  it("aligns my emoji-only messages to the bot bubble edge, not the user bubble edge", () => {
    fixture.advanced = advanced;
    const mine = renderToStaticMarkup(createElement(ChatView, { bot: one("😀😂", "user") }));
    expect(mine).toContain(`data-emoji-user-edge="${advanced ? "advanced" : "simple"}"`);
    const bot = renderToStaticMarkup(createElement(ChatView, { bot: one("😀😂", "bot") }));
    expect(bot).not.toContain("data-emoji-user-edge");
    const text = renderToStaticMarkup(createElement(ChatView, { bot: one("hola 😀", "user") }));
    expect(text).not.toContain("data-emoji-user-edge");
  });
});
