import type { PlatformAdapter } from "../platform/platform";
import { renderShell } from "../ui/render-shell";
export function createApp(root: HTMLElement, platform: PlatformAdapter): void { renderShell(root, { platformName: platform.name, isTv: platform.isTv }); }