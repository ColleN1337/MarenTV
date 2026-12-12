import { describe, expect, it } from "vitest";

import { normalizeRemoteKey } from "../src/ui/focus/remote-key";

describe("normalizeRemoteKey", () => {
  it.each([
    ["ArrowUp", "up"],
    ["ArrowDown", "down"],
    ["ArrowLeft", "left"],
    ["ArrowRight", "right"],
    ["Enter", "select"],
    [" ", "select"],
    ["Escape", "back"],
    ["Backspace", "back"],
    ["BrowserBack", "back"]
  ] as const)("maps %s to %s", (key, expected) => {
    expect(normalizeRemoteKey(key)).toBe(expected);
  });

  it("requires an explicit override for an unverified Back alias", () => {
    expect(normalizeRemoteKey("GoBack")).toBe("none");
    expect(
      normalizeRemoteKey("GoBack", undefined, {
        keys: { GoBack: "back" }
      })
    ).toBe("back");
  });

  it("does not assume an unverified vendor key code", () => {
    expect(normalizeRemoteKey("Unidentified", 461)).toBe("none");
    expect(normalizeRemoteKey("Unidentified", 10009)).toBe("none");
  });

  it("allows a device-confirmed legacy key map to be injected", () => {
    expect(
      normalizeRemoteKey("Unidentified", 1234, {
        legacyKeyCodes: { 1234: "back" }
      })
    ).toBe("back");
  });

  it("allows an explicit key override", () => {
    expect(
      normalizeRemoteKey("Back", undefined, {
        keys: { Back: "back" }
      })
    ).toBe("back");
  });

  it("returns none for an unknown key", () => {
    expect(normalizeRemoteKey("F12")).toBe("none");
  });
});
