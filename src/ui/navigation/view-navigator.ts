import type { Diagnostics } from "../../core/diagnostics";
import { getFocusableElements } from "../focus/focus-manager";

export interface ViewNavigatorOptions {
  diagnostics?: Diagnostics;
  onViewChange?: (viewId: string) => void;
}

export class ViewNavigator {
  private readonly root: HTMLElement;
  private readonly diagnostics?: Diagnostics;
  private readonly onViewChange?: (viewId: string) => void;
  private readonly views = new Map<string, HTMLElement>();
  private readonly lastFocused = new Map<string, HTMLElement>();
  private readonly history: string[] = [];
  private currentViewId: string;

  constructor(root: HTMLElement, options: ViewNavigatorOptions = {}) {
    this.root = root;
    this.diagnostics = options.diagnostics;
    this.onViewChange = options.onViewChange;

    root.querySelectorAll<HTMLElement>("[data-view]").forEach((view) => {
      const viewId = view.dataset.view;

      if (viewId) {
        this.views.set(viewId, view);
      }
    });

    const initialView = Array.from(this.views.entries()).find(
      ([, view]) => !view.hidden
    );

    this.currentViewId = initialView?.[0] ?? this.views.keys().next().value ?? "";

    if (this.currentViewId) {
      this.activate(this.currentViewId, false);
    }

    this.root.addEventListener("focusin", this.handleFocusIn);
  }

  get currentView(): string {
    return this.currentViewId;
  }

  navigate(viewId: string): boolean {
    const target = this.views.get(viewId);

    if (!target) {
      this.diagnostics?.report("warning", "VIEW_NOT_FOUND");
      return false;
    }

    if (viewId === this.currentViewId) {
      this.focusView(target);
      return true;
    }

    if (this.currentViewId) {
      this.history.push(this.currentViewId);
    }

    this.activate(viewId, true);
    return true;
  }

  back(): boolean {
    const previousView = this.history.pop();

    if (!previousView) {
      return false;
    }

    if (!this.views.has(previousView)) {
      this.diagnostics?.report("warning", "VIEW_NOT_FOUND");
      return false;
    }

    this.activate(previousView, true);
    return true;
  }

  destroy(): void {
    this.root.removeEventListener("focusin", this.handleFocusIn);
  }

  private activate(viewId: string, restoreFocus: boolean): void {
    const nextView = this.views.get(viewId);

    if (!nextView) {
      this.diagnostics?.report("warning", "VIEW_NOT_FOUND");
      return;
    }

    this.views.forEach((view, id) => {
      const active = id === viewId;
      view.hidden = !active;
      view.setAttribute("aria-hidden", String(!active));
    });

    this.root
      .querySelectorAll<HTMLButtonElement>("[data-view-target]")
      .forEach((button) => {
        if (button.dataset.viewTarget === viewId) {
          button.setAttribute("aria-current", "page");
        } else {
          button.removeAttribute("aria-current");
        }
      });

    this.currentViewId = viewId;
    this.onViewChange?.(viewId);

    if (restoreFocus) {
      this.focusView(nextView);
    }
  }

  private focusView(view: HTMLElement): void {
    const saved = this.lastFocused.get(this.currentViewId);

    if (
      saved &&
      view.contains(saved) &&
      getFocusableElements(view).includes(saved)
    ) {
      saved.focus();
      return;
    }

    const focusables = getFocusableElements(view);
    const target =
      focusables.find((element) =>
        element.hasAttribute("data-focus-view-primary")
      ) ?? focusables[0];

    if (target) {
      target.focus();
      return;
    }

    const primary = this.root.querySelector<HTMLElement>(
      '[data-focusable="true"][data-focus-primary]'
    );

    primary?.focus();
  }

  private readonly handleFocusIn = (event: FocusEvent): void => {
    const target = event.target as HTMLElement | null;
    const currentView = this.views.get(this.currentViewId);

    if (
      target &&
      currentView &&
      currentView.contains(target) &&
      getFocusableElements(currentView).includes(target)
    ) {
      this.lastFocused.set(this.currentViewId, target);
    }
  };
}
