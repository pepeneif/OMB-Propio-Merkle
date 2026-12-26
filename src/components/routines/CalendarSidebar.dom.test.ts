// @vitest-environment happy-dom
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/Avatar", () => ({ BotAvatar: () => createElement("span", { "data-avatar": "" }) }));
const { CalendarSidebar, BOT_CALENDAR_DRAG_TYPE } = await import("./CalendarSidebar");
const { CALENDAR_BOT_ORDER_KEY } = await import("@/lib/calendar-bot-order");

const bot = (id: string) => ({ id, name: id, title: "Bot", description: "" }) as never;
let host: HTMLDivElement;
let root: Root;
const render = (ids: string[]) => flushSync(() => root.render(createElement(CalendarSidebar, {
  bots: ids.map(bot), anchor: Date.UTC(2026, 11, 21), onSelectDate: vi.fn(),
})));

function dataTransfer() {
  const data = new Map<string, string>();
  return {
    data, effectAllowed: "all", dropEffect: "none", get types() { return [...data.keys()]; },
    setData: (type: string, value: string) => { data.set(type, value); }, getData: (type: string) => data.get(type) ?? "",
    setDragImage: () => {}, files: [], items: [],
  };
}
function fire(target: Element, type: string, transfer: ReturnType<typeof dataTransfer>, clientY = 0) {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, "dataTransfer", { value: transfer });
  Object.defineProperty(event, "clientY", { value: clientY });
  flushSync(() => target.dispatchEvent(event));
  return event;
}
const rows = () => [...document.querySelectorAll<HTMLElement>("[data-calendar-bot]")];
const order = () => rows().map((row) => row.dataset.calendarBot);

beforeEach(() => {
  localStorage.clear();
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const all = rows();
    const row = this.matches("[data-calendar-bot]") ? this : this.querySelector("[data-calendar-bot]");
    const index = Math.max(0, all.indexOf(row as HTMLElement));
    return { top: index * 50, bottom: index * 50 + 50, height: 50, left: 0, right: 200, width: 200, x: 0, y: index * 50, toJSON: () => ({}) } as DOMRect;
  });
});
afterEach(() => {
  flushSync(() => root.unmount());
  host.remove();
  vi.restoreAllMocks();
});

describe("the calendar bots list", () => {
  it("reorders a bot dropped above or below another row and remembers the order", () => {
    render(["alpha", "bravo", "charlie", "delta"]);
    const from = rows()[3]!, target = rows()[1]!;
    const transfer = dataTransfer();
    fire(from, "dragstart", transfer);
    expect(transfer.types).toContain(BOT_CALENDAR_DRAG_TYPE);
    expect(transfer.effectAllowed).toBe("copyMove");
    const box = target.getBoundingClientRect();
    fire(target, "dragover", transfer, box.top + 2);
    fire(target, "drop", transfer, box.top + 2);
    fire(from, "dragend", transfer);
    expect(order()).toEqual(["alpha", "delta", "bravo", "charlie"]);
    expect(JSON.parse(localStorage.getItem(CALENDAR_BOT_ORDER_KEY)!)).toEqual(["alpha", "delta", "bravo", "charlie"]);

    const moved = rows()[1]!, last = rows()[2]!;
    const second = dataTransfer();
    fire(moved, "dragstart", second);
    const lastBox = last.getBoundingClientRect();
    fire(last, "dragover", second, lastBox.bottom - 2);
    fire(last, "drop", second, lastBox.bottom - 2);
    expect(order()).toEqual(["alpha", "bravo", "delta", "charlie"]);
  });

  it("keeps the dragged bot in place when dropped on itself and restores the order on reload", () => {
    localStorage.setItem(CALENDAR_BOT_ORDER_KEY, JSON.stringify(["charlie", "alpha"]));
    render(["alpha", "bravo", "charlie"]);
    expect(order()).toEqual(["charlie", "alpha", "bravo"]);
    const from = rows()[0]!;
    const transfer = dataTransfer();
    fire(from, "dragstart", transfer);
    const box = from.getBoundingClientRect();
    fire(from, "dragover", transfer, box.bottom - 2);
    fire(from, "drop", transfer, box.bottom - 2);
    fire(from, "dragend", transfer);
    expect(order()).toEqual(["charlie", "alpha", "bravo"]);
  });

  it("sends a bot dropped on the empty part of the list to the end", () => {
    render(["alpha", "bravo", "charlie"]);
    const from = rows()[0]!, list = rows()[0]!.parentElement!;
    const transfer = dataTransfer();
    fire(from, "dragstart", transfer);
    fire(list, "dragover", transfer);
    fire(list, "drop", transfer);
    fire(from, "dragend", transfer);
    expect(order()).toEqual(["bravo", "charlie", "alpha"]);
  });
});
