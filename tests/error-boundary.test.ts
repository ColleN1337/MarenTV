import { afterEach, describe, expect, it, vi } from "vitest";

import { createDiagnostics } from "../src/core/diagnostics";
import { AppErrorBoundary } from "../src/app/error-boundary";

describe("AppErrorBoundary", () => {
  let boundary: AppErrorBoundary | undefined;
  let root: HTMLDivElement | undefined;

  afterEach(() => {
    boundary?.destroy();
    boundary = undefined;
    root?.remove();
    root = undefined;
  });

  it("renders a safe fallback and offers a retry action", () => {
    root = document.createElement("div");
    document.body.append(root);
    const retry = vi.fn();
    const write = vi.fn();

    boundary = new AppErrorBoundary({
      root,
      diagnostics: createDiagnostics({ write }),
      targetWindow: window,
      onRetry: retry
    });

    boundary.capture("APP_RUNTIME_ERROR");

    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).toContain("Bir sorun oluştu");
    expect(write).toHaveBeenCalledWith(
      expect.objectContaining({ code: "APP_RUNTIME_ERROR" })
    );

    root.querySelector("button")?.click();
    expect(retry).toHaveBeenCalledTimes(1);
  });

  it("cleans up once per failure and allows cleanup again after retry", () => {
    root = document.createElement("div");
    document.body.append(root);
    const cleanup = vi.fn();
    const retry = vi.fn();

    boundary = new AppErrorBoundary({
      root,
      diagnostics: createDiagnostics({ write: vi.fn() }),
      targetWindow: window,
      onRetry: retry,
      onCapture: cleanup
    });

    boundary.capture("APP_RUNTIME_ERROR");
    boundary.capture("UNHANDLED_REJECTION");

    expect(cleanup).toHaveBeenCalledTimes(1);

    root.querySelector("button")?.click();
    expect(retry).toHaveBeenCalledTimes(1);

    boundary.capture("APP_RUNTIME_ERROR");
    expect(cleanup).toHaveBeenCalledTimes(2);
  });

  it("captures unhandled runtime errors without exposing their payload", () => {
    root = document.createElement("div");
    document.body.append(root);
    const write = vi.fn();

    boundary = new AppErrorBoundary({
      root,
      diagnostics: createDiagnostics({ write }),
      targetWindow: window,
      onRetry: vi.fn()
    });
    boundary.install();

    const errorEvent = new Event("error", { cancelable: true });
    window.dispatchEvent(errorEvent);

    expect(errorEvent.defaultPrevented).toBe(true);
    expect(write).toHaveBeenCalledWith(
      expect.objectContaining({ code: "APP_RUNTIME_ERROR" })
    );
    expect(root.textContent).not.toContain("https://");
  });
});
