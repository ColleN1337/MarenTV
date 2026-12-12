export type RemoteCommand =
  | "up"
  | "down"
  | "left"
  | "right"
  | "select"
  | "back"
  | "none";

const KEY_COMMANDS = new Map<string, RemoteCommand>([
  ["ArrowUp", "up"],
  ["ArrowDown", "down"],
  ["ArrowLeft", "left"],
  ["ArrowRight", "right"],
  ["Enter", "select"],
  ["Return", "select"],
  [" ", "select"],
  ["Spacebar", "select"],
  ["Escape", "back"],
  ["Backspace", "back"],
  ["Back", "back"],
  ["BrowserBack", "back"],
  ["GoBack", "back"]
]);

const KEY_CODE_COMMANDS = new Map<number, RemoteCommand>([
  [13, "select"],
  [32, "select"],
  [27, "back"],
  [37, "left"],
  [38, "up"],
  [39, "right"],
  [40, "down"],
  // Common legacy TV remote Back key codes.
  [461, "back"],
  [10009, "back"]
]);

export function normalizeRemoteKey(
  key: string,
  keyCode?: number
): RemoteCommand {
  const keyCommand = KEY_COMMANDS.get(key);

  if (keyCommand) {
    return keyCommand;
  }

  if (typeof keyCode === "number") {
    return KEY_CODE_COMMANDS.get(keyCode) ?? "none";
  }

  return "none";
}
