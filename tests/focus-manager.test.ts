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

function pressKey(target: HTMLElement, key: string): KeyboardEvent {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true
  });
  target.dispatchEvent(event);
  return event;
}

describe("FocusManager", () => {
  let root: HTMLDivElement | undefined;
  let manager: FocusManager | undefined;

  afterEach(() => {
    manager?.destroy();
    manager = undefined;
    root?.remove();
    root = undefined;
  });

  it("places initial focus on the declared primary item", () => {
    root = document.createElement("div");
    document.body.append(root);

    const secondary = createButton(root, {
      label: "Secondary",
      group: "nav",
      row: "navigation",
      column: 1
    });
    const primary = createButton(root, {
      label: "Primary",
      group: "nav",
      row: "navigation",
      column: 0,
      primary: true
    });

    manager = new FocusManager(root);

    expect(manager.focusInitial()).toBe(true);
    expect(document.activeElement).toBe(primary);
    expect(document.activeElement).not.toBe(secondary);
  });

  it("moves horizontally inside the current focus group", () => {
    root = document.createElement("div");
    document.body.append(root);

    const first = createButton(root, {
      label: "First",
      group: "nav",
      row: "navigation",
      column: 0,
      primary: true
    });
    const second = createButton(root, {
      label: "Second",
      group: "nav",
      row: "navigation",
      column: 1
    });

    manager = new FocusManager(root);
    manager.focusInitial();
    const event = pressKey(first, "ArrowRight");

    expect(document.activeElement).toBe(second);
    expect(event.defaultPrevented).toBe(true);
  });

  it("moves vertically to the closest column in the next focus row", () => {
    root = document.createElement("div");
    document.body.append(root);

    createButton(root, {
      label: "Navigation first",
      group: "nav",
      row: "navigation",
      column: 0,
      primary: true
    });
    const navigationSecond = createButton(root, {
      label: "Navigation second",
      group: "nav",
      row: "navigation",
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
    navigationSecond.focus();
    pressKey(navigationSecond, "ArrowDown");

    expect(document.activeElement).toBe(actionSecond);
  });

  it("does not cross a horizontal focus-group boundary", () => {
    root = document.createElement("div");
    document.body.append(root);

    const lastNavigationItem = createButton(root, {
      label: "Last navigation item",
      group: "nav",
      row: "navigation",
      column: 1
    });
    const firstAction = createButton(root, {
      label: "First action",
      group: "actions",
      row: "actions",
      column: 0
    });

    manager = new FocusManager(root);
    lastNavigationItem.focus();
    pressKey(lastNavigationItem, "ArrowRight");

    expect(document.activeElement).toBe(lastNavigationItem);
    expect(document.activeElement).not.toBe(firstAction);
  });

  it("keeps geometric movement inside the declared horizontal group", () => {
    root = document.createElement("div");
    document.body.append(root);

    const current = createButton(root, {
      label: "Current",
      group: "nav",
      row: "navigation",
      column: 0
    });
    const otherGroup = createButton(root, {
      label: "Other group",
      group: "actions",
      row: "actions",
      column: 0
    });

    vi.spyOn(current, "getBoundingClientRect").mockReturnValue(
      new DOMRect(100, 100, 100, 40)
    );
    vi.spyOn(otherGroup, "getBoundingClientRect").mockReturnValue(
      new DOMRect(220, 100, 100, 40)
    );

    manager = new FocusManager(root);
    current.focus();
    pressKey(current, "ArrowRight");

    expect(document.activeElement).toBe(current);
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
    const button = createButton(root, {
      label: "Secondary",
      group: "nav",
      row: "navigation",
      column: 1
    });

    manager = new FocusManager(root, { onBack });
    button.focus();
    pressKey(button, "Escape");

    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("does not intercept arrow keys while typing in an input", () => {
    root = document.createElement("div");
    document.body.append(root);

    const input = document.createElement("input");
    root.append(input);
    const button = createButton(root, {
      label: "Next",
      group: "actions",
      row: "actions",
      column: 0
    });

    manager = new FocusManager(root);
    input.focus();
    const event = pressKey(input, "ArrowDown");

    expect(document.activeElement).toBe(input);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).not.toBe(button);
  });

  it("skips disabled and hidden controls", () => {
    root = document.createElement("div");
    document.body.append(root);

    const disabled = createButton(root, {
      label: "Disabled",
      group: "nav",
      row: "navigation",
      column: 0,
      primary: true
    });
    disabled.disabled = true;

    const hidden = createButton(root, {
      label: "Hidden",
      group: "nav",
      row: "navigation",
      column: 1
    });
    hidden.hidden = true;

    manager = new FocusManager(root);

    expect(manager.focusInitial()).toBe(false);
  });
});
