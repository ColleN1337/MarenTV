import { describe, expect, it } from "vitest";

import { normalizeRemoteKey } from "../src/ui/focus/remote-key";

describe("normalizeRemoteKey", () => {
  it.each([
    ["ArrowUp", undefined, "up"],
    ["ArrowDown", undefined, "down"],
    ["ArrowLeft", undefined, "left"],
    ["ArrowRight", undefined, "right"],
    ["Enter", undefined, "select"],
    ["Return", undefined, "select"],
    [" ", undefined, "select"],
    ["Escape", undefined, "back"],
    ["Backspace", undefined, "back"],
    ["Back", undefined, "back"],
    ["BrowserBack", undefined, "back"]
  ] as const)("maps %s to its remote command", (key, keyCode, expected) => {
    expect(normalizeRemoteKey(key, keyCode)).toBe(expected);
  });

  it.each([
    [13, "select"],
    [37, "left"],
    [38, "up"],
    [39, "right"],
    [40, "down"],
    [461, "back"],
    [10009, "back"]
  ] as const)("supports legacy key code %i", (keyCode, expected) => {
    expect(normalizeRemoteKey("Unidentified", keyCode)).toBe(expected);
  });

  it("returns none for an unknown key", () => {
    expect(normalizeRemoteKey("F12")).toBe("none");
  });
});
