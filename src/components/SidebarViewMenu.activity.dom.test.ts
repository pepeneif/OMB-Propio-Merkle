// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const dispatch = vi.hoisted(() => vi.fn());
vi.mock("@/state/store-select", () => ({ useStoreDispatch: () => dispatch }));

const { DEFAULT_SIDEBAR_VIEW } = await import("@/lib/sidebar-view");
const { SidebarViewMenu } = await import("./SidebarViewMenu");

const viewing = {
  view: DEFAULT_SIDEBAR_VIEW, show: "all", setShow: vi.fn(), filtering: false, narrowed: "",
  bots: <T,>(list: readonly T[]): T[] => [...list], rooms: <T,>(list: readonly T[]): T[] => [...list],
} as never;

const render = async (runHistoryBotId?: string) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(SidebarViewMenu, {
    viewing, density: "comfortable", focus: false, phone: false, canHide: true, forced: false,
    unread: { open: false, toggle: vi.fn() }, sections: { interactive: true, foldAll: vi.fn() },
    sectionIds: [], className: "", iconSize: 16, runHistoryBotId,
  })));
  await act(async () => host.querySelector<HTMLButtonElement>('[aria-label="Sidebar view"]')!.click());
  return { host, root };
};

const row = (label: string) =>
  [...document.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]')].find((item) => item.textContent?.includes(label));

let host: HTMLDivElement | null = null;
let root: ReturnType<typeof createRoot> | null = null;
beforeEach(() => { dispatch.mockClear(); localStorage.clear(); });
afterEach(async () => {
  if (root) await act(async () => root!.unmount());
  host?.remove();
  host = null; root = null;
  document.querySelectorAll('[role="menu"]').forEach((menu) => menu.remove());
});

describe("the Sidebar view chat activity entries", () => {
  it("toggles routine updates and tool activity without closing the menu", async () => {
    ({ host, root } = await render("pepper"));
    const routines = row("Routine updates")!, tools = row("Tool activity")!;
    expect(routines.getAttribute("aria-checked")).toBe("true");
    expect(tools.getAttribute("aria-checked")).toBe("true");
    expect(routines.querySelectorAll("svg")).toHaveLength(2);
    await act(async () => routines.click());
    expect(localStorage.getItem("omb-advanced-chat-automation")).toBe("hide");
    expect(row("Routine updates")!.getAttribute("aria-checked")).toBe("false");
    expect(row("Routine updates")!.querySelectorAll("svg")).toHaveLength(1);
    expect(row("Tool activity")).not.toBeNull();
    await act(async () => tools.click());
    expect(localStorage.getItem("omb-advanced-chat-tools")).toBe("hide");
    expect(row("Tool activity")!.getAttribute("aria-checked")).toBe("false");
    expect(row("Tool activity")!.querySelectorAll("svg")).toHaveLength(1);
  });

  it("opens the current bot's run history, or every bot's when no chat is open", async () => {
    ({ host, root } = await render("pepper"));
    await act(async () => row("Open run history")!.click());
    expect(dispatch).toHaveBeenLastCalledWith({ type: "showRoutines", section: "history", botId: "pepper" });
    dispatch.mockClear();
    await act(async () => root!.unmount());
    root = null; host.remove(); document.querySelectorAll('[role="menu"]').forEach((menu) => menu.remove());
    ({ host, root } = await render());
    await act(async () => row("Open run history")!.click());
    expect(dispatch).toHaveBeenLastCalledWith({ type: "showRoutines", section: "history" });
  });
});
