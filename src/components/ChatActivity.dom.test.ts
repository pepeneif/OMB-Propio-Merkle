// @vitest-environment happy-dom
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const dispatch = vi.hoisted(() => vi.fn());
vi.mock("@/state/store-select", () => ({ useStoreDispatch: () => dispatch }));

const { ChatActivityControls, useChatActivity } = await import("./ChatActivity");

const activity = { routines: true, tools: true, toggleRoutines: vi.fn(), toggleTools: vi.fn() };
let host: HTMLDivElement, root: Root;
beforeEach(() => { dispatch.mockClear(); host = document.createElement("div"); document.body.append(host); root = createRoot(host); });
afterEach(() => { flushSync(() => root.unmount()); host.remove(); });

const open = (botId: string) => {
  flushSync(() => root.render(createElement(ChatActivityControls, { activity, botId })));
  flushSync(() => host.querySelector<HTMLButtonElement>("button")!.click());
};

describe("the Chat activity menu", () => {
  it("opens the bot's run history", () => {
    open("pepper");
    flushSync(() => [...host.querySelectorAll("button")].find((button) => button.textContent === "Open run history")!.click());
    expect(dispatch).toHaveBeenCalledWith({ type: "showRoutines", section: "history", botId: "pepper" });
  });

  it("does not offer it for a bot of another place, whose runs are not kept here", () => {
    open("cloud:pepper");
    expect([...host.querySelectorAll("button")].some((button) => button.textContent === "Open run history")).toBe(false);
  });
});

describe("chat activity preferences", () => {
  it("keeps two places that read them in sync when one toggles", () => {
    localStorage.clear();
    const room = document.createElement("div");
    document.body.append(room);
    const view = createRoot(room);
    const Reader = () => {
      const activity = useChatActivity();
      return createElement("div", { "data-activity": `${activity.routines ? "r" : ""}${activity.tools ? "t" : ""}` },
        createElement("button", { onClick: activity.toggleRoutines }, "toggle"));
    };
    flushSync(() => view.render(createElement("div", null, createElement(Reader), createElement(Reader))));
    const values = () => [...room.querySelectorAll("[data-activity]")].map((node) => node.getAttribute("data-activity"));
    expect(values()).toEqual(["rt", "rt"]);
    flushSync(() => room.querySelector<HTMLButtonElement>("button")!.click());
    expect(values()).toEqual(["t", "t"]);
    expect(localStorage.getItem("omb-advanced-chat-automation")).toBe("hide");
    flushSync(() => view.unmount());
    room.remove();
    localStorage.clear();
  });
});
