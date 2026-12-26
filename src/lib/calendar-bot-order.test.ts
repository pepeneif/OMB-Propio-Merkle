import { describe, expect, it } from "vitest";
import { applyCalendarBotOrder, CALENDAR_BOT_ORDER_KEY, moveCalendarBot, readCalendarBotOrder, writeCalendarBotOrder } from "./calendar-bot-order";

const bots = (...ids: string[]) => ids.map((id) => ({ id }));

describe("calendar bot order", () => {
  it("applies the saved order and appends bots added since", () => {
    expect(applyCalendarBotOrder(bots("a", "b", "c", "d"), ["c", "a", "gone"])).toEqual(bots("c", "a", "b", "d"));
    expect(applyCalendarBotOrder(bots("a", "b"), [])).toEqual(bots("a", "b"));
  });

  it("moves a bot above or below another row and to the end of the list", () => {
    const ids = ["a", "b", "c", "d"];
    expect(moveCalendarBot(ids, "a", { targetId: "c", place: "before" })).toEqual(["b", "a", "c", "d"]);
    expect(moveCalendarBot(ids, "a", { targetId: "c", place: "after" })).toEqual(["b", "c", "a", "d"]);
    expect(moveCalendarBot(ids, "b", { targetId: "c", place: "before" })).toBeNull();
    expect(moveCalendarBot(ids, "b", { targetId: "c", place: "after" })).toEqual(["a", "c", "b", "d"]);
    expect(moveCalendarBot(ids, "b", { targetId: "b", place: "after" })).toBeNull();
    expect(moveCalendarBot(ids, "b", { end: true })).toEqual(["a", "c", "d", "b"]);
    expect(moveCalendarBot(ids, "d", { end: true })).toBeNull();
  });

  it("round-trips through storage and ignores bad data", () => {
    const store = new Map<string, string>();
    const storage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value) };
    writeCalendarBotOrder(["b", "a"], storage);
    expect(store.get(CALENDAR_BOT_ORDER_KEY)).toBe('["b","a"]');
    expect(readCalendarBotOrder(storage)).toEqual(["b", "a"]);
    store.set(CALENDAR_BOT_ORDER_KEY, "{bad");
    expect(readCalendarBotOrder(storage)).toEqual([]);
    expect(readCalendarBotOrder({ getItem: () => '["a",1,"b"]', setItem: () => {} })).toEqual(["a", "b"]);
  });
});
