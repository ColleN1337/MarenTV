export type RemoteCommand =
  | "up"
  | "down"
  | "left"
  | "right"
  | "select"
  | "back"
  | "none";

export interface RemoteKeyOverrides {
  readonly keys?: Readonly<Record<string, RemoteCommand>>;
  readonly legacyKeyCodes?: Readonly<Record<number, RemoteCommand>>;
}

const STANDARD_KEYS: Readonly<Record<string, RemoteCommand>> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  Enter: "select",
  " ": "select",
  Spacebar: "select",
  Escape: "back",
  Backspace: "back",
  BrowserBack: "back",
  GoBack: "back"
};

/**
 * Maps standard DOM KeyboardEvent values. Device-specific numeric key codes
 * are intentionally not assumed until the target TiVo remote is verified.
 * They can be injected later through RemoteKeyOverrides.
 */
export function normalizeRemoteKey(
  key: string,
  keyCode?: number,
  overrides: RemoteKeyOverrides = {}
): RemoteCommand {
  const customKey = overrides.keys?.[key];

  if (customKey) {
    return customKey;
  }

  const standardKey = STANDARD_KEYS[key];

  if (standardKey) {
    return standardKey;
  }

  if (typeof keyCode === "number") {
    return overrides.legacyKeyCodes?.[keyCode] ?? "none";
  }

  return "none";
}
