import { normalizeRemoteKey, type RemoteCommand } from "./remote-key";

export interface FocusManagerOptions {
  onBack?: () => void;
}

const FOCUSABLE_SELECTOR = '[data-focusable="true"]';

function isAvailable(element: HTMLElement): boolean {
  if (element.hasAttribute("disabled")) {
    return false;
  }

  if (element.getAttribute("aria-disabled") === "true" || element.hidden) {
    return false;
  }

  return !element.closest('[hidden], [aria-hidden="true"]');
}

export function getFocusableElements(root: ParentNode): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isAvailable);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.matches("input, textarea, select, [contenteditable='true']")
  );
}

function centerX(rect: DOMRect): number {
  return rect.left + rect.width / 2;
}

function centerY(rect: DOMRect): number {
  return rect.top + rect.height / 2;
}

type Direction = Exclude<RemoteCommand, "select" | "back" | "none">;

export class FocusManager {
  private readonly root: HTMLElement;
  private readonly onBack?: () => void;

  constructor(root: HTMLElement, options: FocusManagerOptions = {}) {
    this.root = root;
    this.onBack = options.onBack;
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
      return false;
    }

    target.focus();
    return true;
  }

  destroy(): void {
    this.root.removeEventListener("keydown", this.handleKeyDown);
  }

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || isEditableTarget(event.target)) {
      return;
    }

    const command = normalizeRemoteKey(event.key, event.keyCode);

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
    const active = this.root.ownerDocument.activeElement;

    if (
      active instanceof HTMLElement &&
      this.root.contains(active) &&
      getFocusableElements(this.root).includes(active)
    ) {
      active.click();
    }
  }

  private moveFocus(direction: Direction): boolean {
    const items = getFocusableElements(this.root);
    const active = this.root.ownerDocument.activeElement;

    if (!(active instanceof HTMLElement) || !items.includes(active)) {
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

    // Layout metrics are zero in DOM-only test environments. In that case,
    // explicit focus rows/groups provide deterministic navigation instead.
    if (currentRect.width === 0 && currentRect.height === 0) {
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

      // Explicit focus groups/rows are horizontal navigation boundaries.
      // This prevents a geometrically nearby control in another row from
      // stealing focus when the user reaches the end of the current group.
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

      if (rect.width === 0 && rect.height === 0) {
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

      if (group) {
        const peers = items.filter(
          (item) => item.dataset.focusGroup === group
        );
        const currentIndex = peers.indexOf(current);
        const nextIndex = currentIndex + (direction === "right" ? 1 : -1);

        // A defined focus group is a hard horizontal boundary; do not jump
        // into a different row when the user reaches its edge.
        return peers[nextIndex] ?? null;
      }

      const row = current.dataset.focusRow;

      if (row) {
        const peers = items.filter((item) => item.dataset.focusRow === row);
        const currentIndex = peers.indexOf(current);
        const nextIndex = currentIndex + (direction === "right" ? 1 : -1);
        return peers[nextIndex] ?? null;
      }
    }

    if (direction === "up" || direction === "down") {
      const currentRow = current.dataset.focusRow;

      if (currentRow) {
        const rows = Array.from(
          new Set(
            items
              .map((item) => item.dataset.focusRow)
              .filter((row): row is string => Boolean(row))
          )
        );
        const rowIndex = rows.indexOf(currentRow);
        const targetRowIndex = rowIndex + (direction === "down" ? 1 : -1);
        const targetRow = rows[targetRowIndex];

        if (!targetRow) {
          return null;
        }

        const candidates = items.filter(
          (item) => item.dataset.focusRow === targetRow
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

    const currentIndex = items.indexOf(current);
    const fallbackIndex =
      currentIndex +
      (direction === "left" || direction === "up" ? -1 : 1);

    return items[fallbackIndex] ?? null;
  }
}
