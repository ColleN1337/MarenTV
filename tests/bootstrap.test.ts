import { afterEach, describe, expect, it, vi } from "vitest";

import { createApp } from "../src/app/create-app";
import { createDiagnostics } from "../src/core/diagnostics";
import type { PlatformAdapter } from "../src/platform/platform";

const platform: PlatformAdapter = {
  name: "Test browser",
  kind: "browser",
  isTv: false,
  userAgent: "Test browser",
  capabilities: {
    fetch: true,
    localStorage: true,
    indexedDB: true,
    mediaSource: false,
    webWorker: true,
    pointerEvents: true
  }
};

describe("createApp", () => {
  let app: ReturnType<typeof createApp> | undefined;
  let root: HTMLDivElement | undefined;

  afterEach(() => {
    app?.destroy();
    app = undefined;
    root?.remove();
    root = undefined;
  });

  it("renders the M1 shell and establishes the initial focus", () => {
    root = document.createElement("div");
    document.body.append(root);

    app = createApp(root, platform);

    expect(root.querySelector(".app-shell")).not.toBeNull();
    expect(document.activeElement).toBe(
      root.querySelector('[data-focus-primary=""]')
    );
  });

  it("disposes the active focus surface before showing runtime recovery UI", () => {
    root = document.createElement("div");
    document.body.append(root);
    app = createApp(root, platform);

    const previousShell = root.querySelector<HTMLElement>(".app-shell");
    const previousControl = previousShell?.querySelector<HTMLButtonElement>(
      "[data-focus-primary]"
    );

    expect(previousShell).not.toBeNull();
    expect(previousControl).not.toBeNull();

    window.dispatchEvent(new Event("error", { cancelable: true }));

    expect(root.querySelector('[role="alert"]')).not.toBeNull();

    const keyEvent = new KeyboardEvent("keydown", {
      key: "ArrowRight",
      bubbles: true,
      cancelable: true
    });
    previousControl?.dispatchEvent(keyEvent);

    expect(keyEvent.defaultPrevented).toBe(false);

    root.querySelector<HTMLButtonElement>(".app-error button")?.click();

    expect(root.querySelector(".app-shell")).not.toBeNull();
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it("navigates to a placeholder view and restores the previous view on Back", () => {
    root = document.createElement("div");
    document.body.append(root);
    app = createApp(root, platform);

    const liveNav = root.querySelector<HTMLButtonElement>('[data-view-target="live"]');
    liveNav?.click();

    const liveView = root.querySelector<HTMLElement>('[data-view="live"]');
    const liveBack = liveView?.querySelector<HTMLButtonElement>("button");
    expect(liveView?.hidden).toBe(false);
    expect(document.activeElement).toBe(liveBack);

    liveBack?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true
      })
    );

    expect(liveView?.hidden).toBe(true);
    expect(root.querySelector<HTMLElement>('[data-view="home"]')?.hidden).toBe(false);
  });

  it("returns focus to the primary navigation when Back has no view history", () => {
    root = document.createElement("div");
    document.body.append(root);
    app = createApp(root, platform);

    const primary = root.querySelector<HTMLElement>("[data-focus-primary]");
    const action = root.querySelector<HTMLElement>('[data-action="scope"]');

    action?.focus();
    action?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true
      })
    );

    expect(document.activeElement).toBe(primary);
  });

  it("cleans up event listeners and app markup on destroy", () => {
    root = document.createElement("div");
    document.body.append(root);
    const write = vi.fn();

    app = createApp(root, platform, {
      diagnostics: createDiagnostics({ write }),
      targetWindow: window
    });

    app.destroy();
    app = undefined;

    expect(root.childElementCount).toBe(0);
  });
});
