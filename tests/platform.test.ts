import { describe, expect, it } from "vitest";

import {
  createPlatformAdapter,
  type PlatformEnvironment
} from "../src/platform/platform";

const baseEnvironment: PlatformEnvironment = {
  userAgent: "Test browser",
  fetchAvailable: true,
  localStorageAvailable: true,
  indexedDBAvailable: true,
  mediaSourceAvailable: false,
  webWorkerAvailable: true,
  pointerEventsAvailable: true
};

describe("createPlatformAdapter", () => {
  it("identifies a TiVo/Vewd runtime from its user agent", () => {
    const adapter = createPlatformAdapter({
      ...baseEnvironment,
      userAgent: "Mozilla/5.0 TiVo Vewd"
    });

    expect(adapter.kind).toBe("tivo");
    expect(adapter.isTv).toBe(true);
    expect(adapter.name).toBe("TiVo OS");
  });

  it("does not classify an ordinary browser as a TV", () => {
    const adapter = createPlatformAdapter(baseEnvironment);

    expect(adapter.kind).toBe("browser");
    expect(adapter.isTv).toBe(false);
  });

  it("keeps runtime API detection separate from media compatibility claims", () => {
    const adapter = createPlatformAdapter({
      ...baseEnvironment,
      mediaSourceAvailable: true
    });

    expect(adapter.capabilities.mediaSource).toBe(true);
    expect(adapter).not.toHaveProperty("supportsHls");
    expect(adapter).not.toHaveProperty("supportsHevc");
  });

  it("reports unknown when no user agent is available", () => {
    const adapter = createPlatformAdapter({
      ...baseEnvironment,
      userAgent: ""
    });

    expect(adapter.kind).toBe("unknown");
    expect(adapter.isTv).toBe(false);
  });
});
