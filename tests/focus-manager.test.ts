import { afterEach, describe, expect, it, vi } from "vitest";

import { FocusManager } from "../src/ui/focus/focus-manager";

function createButton(
  root: HTMLElement,
  options: {
    label: string;
    group: string;
    row: string;
    column: number;
    primary?: boolean;
  }
): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = options.label;
  button.dataset.focusable = "true";
  button.dataset.focusGroup = options.group;
  button.dataset.focusRow = options.row;
  button.dataset.focusColumn = String(options.column);

  if (options.primary) {
    button.dataset.focusPrimary = "";
  }

  root.append(button);
  return button;
}

function pressKey(target: HTMLElement, key: string): void {
  target.dispatchEvent(
    new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      cancelable: true
    })
  );
}

describe("FocusManager", () => {
  let root: HTMLDivElement;
  let manager: FocusManager | undefined;

  afterEach(() => {
    manager?.destroy();
    manager = undefined;
    document.body.innerHTML = "";
  });

  it("places initial focus on the primary item", () => {
    root = document.createElement("div");
    document.body.append(root);

    const secondary = createButton(root, {
      label: "Secondary",
      group: "nav",
      row: "nav",
      column: 1
    });
    const primary = createButton(root, {
      label: "Primary",
      group: "nav",
      row: "nav",
      column: 0,
      primary: true
    });

    manager = new FocusManager(root);

    expect(manager.focusInitial()).toBe(true);
    expect(document.activeElement).toBe(primary);
    expect(document.activeElement).not.toBe(secondary);
  });

  it("moves horizontally within the same focus group", () => {
    root = document.createElement("div");
    document.body.append(root);

    const first = createButton(root, {
      label: "First",
      group: "nav",
      row: "nav",
      column: 0,
      primary: true
    });
    const second = createButton(root, {
      label: "Second",
      group: "nav",
      row: "nav",
      column: 1
    });

    manager = new FocusManager(root);
    manager.focusInitial();
    pressKey(first, "ArrowRight");

    expect(document.activeElement).toBe(second);
  });

  it("moves vertically to the closest column in the next focus row", () => {
    root = document.createElement("div");
    document.body.append(root);

    createButton(root, {
      label: "Nav first",
      group: "nav",
      row: "nav",
      column: 0,
      primary: true
    });
    const navSecond = createButton(root, {
      label: "Nav second",
      group: "nav",
      row: "nav",
      column: 1
    });
    createButton(root, {
      label: "Action first",
      group: "actions",
      row: "actions",
      column: 0
    });
    const actionSecond = createButton(root, {
      label: "Action second",
      group: "actions",
      row: "actions",
      column: 1
    });

    manager = new FocusManager(root);
    navSecond.focus();
    pressKey(navSecond, "ArrowDown");

    expect(document.activeElement).toBe(actionSecond);
  });

  it("does not jump to another row at a horizontal group boundary", () => {
    root = document.createElement("div");
    document.body.append(root);

    const lastNavItem = createButton(root, {
      label: "Last nav item",
      group: "nav",
      row: "nav",
      column: 1
    });
    const firstAction = createButton(root, {
      label: "First action",
      group: "actions",
      row: "actions",
      column: 0
    });

    // Make a control in another group geometrically reachable to the right.
    // Horizontal navigation must still honor the explicit group boundary.
    vi.spyOn(lastNavItem, "getBoundingClientRect").mockReturnValue(
      new DOMRect(400, 20, 100, 40)
    );
    vi.spyOn(firstAction, "getBoundingClientRect").mockReturnValue(
      new DOMRect(600, 120, 100, 40)
    );

    manager = new FocusManager(root);
    lastNavItem.focus();
    pressKey(lastNavItem, "ArrowRight");

    expect(document.activeElement).toBe(lastNavItem);
    expect(document.activeElement).not.toBe(firstAction);
  });

  it("activates the focused item with Enter", () => {
    root = document.createElement("div");
    document.body.append(root);

    const activate = vi.fn();
    const button = createButton(root, {
      label: "Activate",
      group: "actions",
      row: "actions",
      column: 0,
      primary: true
    });
    button.addEventListener("click", activate);

    manager = new FocusManager(root);
    manager.focusInitial();
    pressKey(button, "Enter");

    expect(activate).toHaveBeenCalledTimes(1);
  });

  it("calls the Back handler", () => {
    root = document.createElement("div");
    document.body.append(root);

    const onBack = vi.fn();
    const primary = createButton(root, {
      label: "Primary",
      group: "nav",
      row: "nav",
      column: 0,
      primary: true
    });
    const secondary = createButton(root, {
      label: "Secondary",
      group: "nav",
      row: "nav",
      column: 1
    });

    manager = new FocusManager(root, { onBack });
    secondary.focus();
    pressKey(secondary, "Escape");

    expect(onBack).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(secondary);
    primary.focus();
    expect(document.activeElement).toBe(primary);
  });

  it("does not hijack arrow keys while typing in an input", () => {
    root = document.createElement("div");
    document.body.append(root);

    const input = document.createElement("input");
    root.append(input);
    const next = createButton(root, {
      label: "Next",
      group: "actions",
      row: "actions",
      column: 0
    });

    manager = new FocusManager(root);
    input.focus();
    pressKey(input, "ArrowDown");

    expect(document.activeElement).toBe(input);
    expect(document.activeElement).not.toBe(next);
  });
});
