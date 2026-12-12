import { afterEach, describe, expect, it, vi } from "vitest";

import { createDiagnostics } from "../src/core/diagnostics";
import { ViewNavigator } from "../src/ui/navigation/view-navigator";

function createView(id: string, label: string): {
  view: HTMLElement;
  button: HTMLButtonElement;
} {
  const view = document.createElement("section");
  view.dataset.view = id;

  const button = document.createElement("button");
  button.type = "button";
  button.dataset.focusable = "true";
  button.dataset.focusViewPrimary = "";
  button.textContent = label;

  view.append(button);
  return { view, button };
}

function createNavigation(): {
  root: HTMLDivElement;
  homeButton: HTMLButtonElement;
  liveButton: HTMLButtonElement;
  libraryButton: HTMLButtonElement;
  homeAction: HTMLButtonElement;
  livePrimary: HTMLButtonElement;
  liveAction: HTMLButtonElement;
} {
  const root = document.createElement("div");
  const nav = document.createElement("nav");

  const homeButton = document.createElement("button");
  homeButton.dataset.viewTarget = "home";
  homeButton.dataset.focusable = "true";
  homeButton.dataset.focusPrimary = "";
  homeButton.textContent = "Home";

  const liveButton = document.createElement("button");
  liveButton.dataset.viewTarget = "live";
  liveButton.dataset.focusable = "true";
  liveButton.textContent = "Live";

  const libraryButton = document.createElement("button");
  libraryButton.dataset.viewTarget = "library";
  libraryButton.dataset.focusable = "true";
  libraryButton.textContent = "Library";

  nav.append(homeButton, liveButton, libraryButton);

  const home = createView("home", "Home primary");
  const homeAction = document.createElement("button");
  homeAction.dataset.focusable = "true";
  homeAction.textContent = "Home action";
  home.view.append(homeAction);

  const live = createView("live", "Live primary");
  const liveAction = document.createElement("button");
  liveAction.dataset.focusable = "true";
  liveAction.textContent = "Live action";
  live.view.append(liveAction);

  const library = createView("library", "Library primary");

  root.append(nav, home.view, live.view, library.view);
  document.body.append(root);

  return {
    root,
    homeButton,
    liveButton,
    libraryButton,
    homeAction,
    livePrimary: live.button,
    liveAction
  };
}

describe("ViewNavigator", () => {
  let navigator: ViewNavigator | undefined;
  let root: HTMLElement | undefined;

  afterEach(() => {
    navigator?.destroy();
    navigator = undefined;
    root?.remove();
    root = undefined;
  });

  it("switches views and updates the active navigation item", () => {
    const fixture = createNavigation();
    root = fixture.root;
    navigator = new ViewNavigator(root);

    expect(navigator.currentView).toBe("home");
    expect(navigator.navigate("live")).toBe(true);
    expect(navigator.currentView).toBe("live");
    expect(fixture.liveButton.getAttribute("aria-current")).toBe("page");
    expect(root.querySelector('[data-view="home"]')?.hasAttribute("hidden")).toBe(true);
    expect(root.querySelector('[data-view="live"]')?.hasAttribute("hidden")).toBe(false);
  });

  it("restores the last focused control when navigating back", () => {
    const fixture = createNavigation();
    root = fixture.root;
    navigator = new ViewNavigator(root);

    fixture.homeAction.focus();
    navigator.navigate("live");

    expect(document.activeElement).toBe(fixture.livePrimary);
    fixture.liveAction.focus();
    navigator.back();

    expect(navigator.currentView).toBe("home");
    expect(document.activeElement).toBe(fixture.homeAction);
  });

  it("restores a previously visited view's focus when opening it again", () => {
    const fixture = createNavigation();
    root = fixture.root;
    navigator = new ViewNavigator(root);

    fixture.liveButton.focus();
    navigator.navigate("live");
    fixture.liveAction.focus();
    navigator.navigate("library");
    navigator.navigate("live");

    expect(document.activeElement).toBe(fixture.liveAction);
  });

  it("reports an unknown view without changing the active view", () => {
    const write = vi.fn();
    const diagnostics = createDiagnostics({ write });
    const fixture = createNavigation();
    root = fixture.root;
    navigator = new ViewNavigator(root, { diagnostics });

    expect(navigator.navigate("missing")).toBe(false);
    expect(navigator.currentView).toBe("home");
    expect(write).toHaveBeenCalledWith(
      expect.objectContaining({ code: "VIEW_NOT_FOUND", level: "warning" })
    );
  });

  it("returns false when there is no previous view", () => {
    const fixture = createNavigation();
    root = fixture.root;
    navigator = new ViewNavigator(root);

    expect(navigator.back()).toBe(false);
  });
});
