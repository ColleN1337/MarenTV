import { describe, expect, it, vi } from "vitest";

import { createDiagnostics } from "../src/core/diagnostics";

describe("diagnostics", () => {
  it("writes only fixed diagnostic codes and messages", () => {
    const write = vi.fn();
    const diagnostics = createDiagnostics({ write });

    diagnostics.report("error", "APP_RUNTIME_ERROR");

    expect(write).toHaveBeenCalledTimes(1);
    expect(write).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "error",
        code: "APP_RUNTIME_ERROR",
        message: "An unexpected application error occurred."
      })
    );
  });

  it("does not accept or serialize exception payloads", () => {
    const write = vi.fn();
    const diagnostics = createDiagnostics({ write });

    diagnostics.report("error", "UNHANDLED_REJECTION");

    const serialized = JSON.stringify(write.mock.calls[0]?.[0]);
    expect(serialized).not.toContain("password");
    expect(serialized).not.toContain("token");
    expect(serialized).not.toContain("https://");
  });
});
