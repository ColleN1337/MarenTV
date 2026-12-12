import { afterEach, describe, expect, it } from "vitest";

import { bootstrapApp } from "../src/app/bootstrap";

describe("bootstrapApp", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders the M1 shell and sets the initial remote focus", () => {
    const root = document.createElement("div");
    document.body.append(root);

    const app = bootstrapApp(root);
    const primary = root.querySelector<HTMLElement>("[data-focus-primary]");

    expect(root.querySelector(".app-shell")).not.toBeNull();
    expect(primary).not.toBeNull();
    expect(document.activeElement).toBe(primary);

    app.destroy();
    expect(root.childElementCount).toBe(0);
  });

  it("announces when a planned navigation item is selected", () => {
    const root = document.createElement("div");
    document.body.append(root);

    const app = bootstrapApp(root);
    const liveButton = root.querySelector<HTMLButtonElement>('[data-module="live"]');
    const status = root.querySelector<HTMLElement>("#app-status");

    liveButton?.click();

    expect(status?.textContent).toContain("sonraki geliştirme aşamalarında");
    expect(liveButton?.getAttribute("aria-current")).toBe("page");

    app.destroy();
  });

  it("returns focus to primary navigation on Back", () => {
    const root = document.createElement("div");
    document.body.append(root);

    const app = bootstrapApp(root);
    const primary = root.querySelector<HTMLElement>("[data-focus-primary]");
    const action = root.querySelector<HTMLElement>('[data-action="scope"]');
    const status = root.querySelector<HTMLElement>("#app-status");

    action?.focus();
    action?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true
      })
    );

    expect(document.activeElement).toBe(primary);
    expect(status?.textContent).toContain("ana gezinme odağına dönüldü");

    app.destroy();
  });
});
