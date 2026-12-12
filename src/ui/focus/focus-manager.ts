import type { Diagnostics } from "../../core/diagnostics";
import {
  normalizeRemoteKey,
  type RemoteCommand,
  type RemoteKeyOverrides
} from "./remote-key";

export interface FocusManagerOptions {
  onBack?: () => void;
  remoteKeys?: RemoteKeyOverrides;
  diagnostics?: Diagnostics;
}

const FOCUSABLE_SELECTOR = '[data-focusable="true"]';
type Direction = "up" | "down" | "left" | "right";

function isAvailable(element: HTMLElement): boolean {
  if (element.hasAttribute("disabled")) {
    return false;
  }

  if (
    element.getAttribute("aria-disabled") === "true" ||
    element.hidden
  ) {
    return false;
  }

  return !element.closest('[hidden], [aria-hidden="true"], [inert]');
}

export function getFocusableElements(root: ParentNode): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isAvailable);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof (target as HTMLElement).matches !== "function") {
    return false;
  }

  const element = target as HTMLElement;
  return (
    element.isContentEditable ||
    element.matches("input, textarea, select, [contenteditable='true'], [role='textbox']")
  );
}

function centerX(rect: DOMRect): number {
  return rect.left + rect.width / 2;
}

function centerY(rect: DOMRect): number {
  return rect.top + rect.height / 2;
}

function hasLayout(rect: DOMRect): boolean {
  return rect.width > 0 || rect.height > 0;
}

export class FocusManager {
  private readonly root: HTMLElement;
  private readonly onBack?: () => void;
  private readonly remoteKeys: RemoteKeyOverrides;
  private readonly diagnostics?: Diagnostics;

  constructor(root: HTMLElement, options: FocusManagerOptions = {}) {
    this.root = root;
    this.onBack = options.onBack;
    this.remoteKeys = options.remoteKeys ?? {};
    this.diagnostics = options.diagnostics;
    this.root.addEventListener("keydown", this.handleKeyDown);
  }

  focusInitial(): boolean {
    return this.focusPrimary();
  }

  focusPrimary(): boolean {
    const items = getFocusableElements(this.root);
    const target =
      items.find((element) => element.hasAttribute("data-focus-primary")) ??
      items[0];

    if (!target) {
      this.diagnostics?.report("warning", "FOCUS_TARGET_MISSING");
      return false;
    }

    target.focus();
    return true;
  }

  focusElement(element: HTMLElement): boolean {
    if (!this.root.contains(element) || !isAvailable(element)) {
      return false;
    }

    element.focus();
    return true;
  }

  destroy(): void {
    this.root.removeEventListener("keydown", this.handleKeyDown);
  }

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || isEditableTarget(event.target)) {
      return;
    }

    const command = normalizeRemoteKey(
      event.key,
      event.keyCode,
      this.remoteKeys
    );

    if (command === "none") {
      return;
    }

    event.preventDefault();

    if (command === "back") {
      this.onBack?.();
      return;
    }

    if (command === "select") {
      this.activateCurrent();
      return;
    }

    this.moveFocus(command);
  };

  private activateCurrent(): void {
    const active = this.root.ownerDocument.activeElement as HTMLElement | null;

    if (
      active &&
      this.root.contains(active) &&
      getFocusableElements(this.root).includes(active) &&
      typeof active.click === "function"
    ) {
      active.click();
    }
  }

  private moveFocus(direction: Direction): boolean {
    const items = getFocusableElements(this.root);
    const active = this.root.ownerDocument.activeElement as HTMLElement | null;

    if (!active || !items.includes(active)) {
      return this.focusInitial();
    }

    const next =
      this.findGeometricCandidate(active, items, direction) ??
      this.findStructuralCandidate(active, items, direction);

    if (!next) {
      return false;
    }

    next.focus();
    return true;
  }

  private findGeometricCandidate(
    current: HTMLElement,
    items: HTMLElement[],
    direction: Direction
  ): HTMLElement | null {
    const currentRect = current.getBoundingClientRect();

    // DOM-only test environments return zero-sized rectangles. Structural
    // focus rows/groups below provide deterministic navigation in that case.
    if (!hasLayout(currentRect)) {
      return null;
    }

    const currentX = centerX(currentRect);
    const currentY = centerY(currentRect);
    let best: HTMLElement | null = null;
    let bestScore = Number.POSITIVE_INFINITY;

    for (const candidate of items) {
      if (candidate === current) {
        continue;
      }

      // Horizontal movement must remain inside the current explicit group
      // (or row when no group is declared).
      if (direction === "left" || direction === "right") {
        const group = current.dataset.focusGroup;
        const row = current.dataset.focusRow;

        if (group && candidate.dataset.focusGroup !== group) {
          continue;
        }

        if (!group && row && candidate.dataset.focusRow !== row) {
          continue;
        }
      }

      const rect = candidate.getBoundingClientRect();

      if (!hasLayout(rect)) {
        continue;
      }

      const deltaX = centerX(rect) - currentX;
      const deltaY = centerY(rect) - currentY;
      let primaryDistance = 0;
      let crossDistance = 0;

      switch (direction) {
        case "left":
          primaryDistance = -deltaX;
          crossDistance = Math.abs(deltaY);
          break;
        case "right":
          primaryDistance = deltaX;
          crossDistance = Math.abs(deltaY);
          break;
        case "up":
          primaryDistance = -deltaY;
          crossDistance = Math.abs(deltaX);
          break;
        case "down":
          primaryDistance = deltaY;
          crossDistance = Math.abs(deltaX);
          break;
      }

      if (primaryDistance <= 0) {
        continue;
      }

      const score = primaryDistance + crossDistance * 2;

      if (score < bestScore) {
        best = candidate;
        bestScore = score;
      }
    }

    return best;
  }

  private findStructuralCandidate(
    current: HTMLElement,
    items: HTMLElement[],
    direction: Direction
  ): HTMLElement | null {
    if (direction === "left" || direction === "right") {
      const group = current.dataset.focusGroup;
      const row = current.dataset.focusRow;
      const peers = group
        ? items.filter((item) => item.dataset.focusGroup === group)
        : row
          ? items.filter((item) => item.dataset.focusRow === row)
          : items;
      const currentIndex = peers.indexOf(current);
      const nextIndex = currentIndex + (direction === "right" ? 1 : -1);

      return peers[nextIndex] ?? null;
    }

    const currentRow = current.dataset.focusRow;

    if (!currentRow) {
      return null;
    }

    const rows = Array.from(
      new Set(
        items
          .map((item) => item.dataset.focusRow)
          .filter((row): row is string => Boolean(row))
      )
    );
    const rowIndex = rows.indexOf(currentRow);
    const nextRowIndex = rowIndex + (direction === "down" ? 1 : -1);
    const nextRow = rows[nextRowIndex];

    if (!nextRow) {
      return null;
    }

    const candidates = items.filter(
      (item) => item.dataset.focusRow === nextRow
    );
    const currentColumn = Number(current.dataset.focusColumn ?? 0);

    candidates.sort((first, second) => {
      const firstColumn = Number(first.dataset.focusColumn ?? 0);
      const secondColumn = Number(second.dataset.focusColumn ?? 0);
      return (
        Math.abs(firstColumn - currentColumn) -
        Math.abs(secondColumn - currentColumn)
      );
    });

    return candidates[0] ?? null;
  }
}
