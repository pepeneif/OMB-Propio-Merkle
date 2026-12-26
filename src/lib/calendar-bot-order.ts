import { planBotDrop } from "./sidebar-bot-drop";

export const CALENDAR_BOT_ORDER_KEY = "omb.automations.calendar.botOrder.v1";

type OrderStorage = Pick<Storage, "getItem" | "setItem">;

function defaultStorage(): OrderStorage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

/** The calendar sidebar\x27s bots in their saved order; bots added since the order was saved keep their place at the end. */
export function applyCalendarBotOrder<T extends { id: string }>(bots: readonly T[], saved: readonly string[]): T[] {
  const byId = new Map(bots.map((bot) => [bot.id, bot]));
  const seen = new Set<string>();
  const ordered: T[] = [];
  for (const id of saved) {
    const bot = byId.get(id);
    if (bot && !seen.has(id)) {
      ordered.push(bot);
      seen.add(id);
    }
  }
  for (const bot of bots) if (!seen.has(bot.id)) ordered.push(bot);
  return ordered;
}

export type CalendarBotDrop = { targetId: string; place: "before" | "after" } | { end: true };

/** The sidebar order after dropping a bot on another row or on the list itself; null when nothing moves. */
export function moveCalendarBot(ids: readonly string[], draggedId: string, drop: CalendarBotDrop): string[] | null {
  const lists = new Map<string, readonly string[]>([["", ids]]);
  const move = "end" in drop
    ? planBotDrop(lists, draggedId, { kind: "end", list: "" })
    : planBotDrop(lists, draggedId, { kind: "row", botId: drop.targetId, place: drop.place });
  return move?.kind === "move" ? move.order : null;
}

export function readCalendarBotOrder(storage: OrderStorage | null = defaultStorage()): string[] {
  try {
    const raw = storage?.getItem(CALENDAR_BOT_ORDER_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === "string") : [];
  } catch {
    return [];
  }
}

export function writeCalendarBotOrder(order: readonly string[], storage: OrderStorage | null = defaultStorage()): void {
  try {
    storage?.setItem(CALENDAR_BOT_ORDER_KEY, JSON.stringify(order));
  } catch {
    // Storage may be unavailable or full; the order still holds for this view.
  }
}
