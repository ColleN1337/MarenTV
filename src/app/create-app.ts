import {
  createDiagnostics,
  type Diagnostics
} from "../core/diagnostics";
import { AppErrorBoundary } from "./error-boundary";
import type { PlatformAdapter } from "../platform/platform";
import { FocusManager } from "../ui/focus/focus-manager";
import { ViewNavigator } from "../ui/navigation/view-navigator";
import { renderShell } from "../ui/render-shell";

export interface AppController {
  destroy(): void;
}

export interface AppDependencies {
  diagnostics?: Diagnostics;
  targetWindow?: Window;
}

const VIEW_STATUS: Record<string, string> = {
  home: "MarenTV M1 ana ekranı.",
  live: "Canlı TV bu geliştirme aşamasında etkin değil. Oynatıcı M3 kapsamındadır.",
  library: "Film ve dizi kataloğu M4 aşamasında geliştirilecek."
};

export function createApp(
  root: HTMLElement,
  platform: PlatformAdapter,
  dependencies: AppDependencies = {}
): AppController {
  const diagnostics = dependencies.diagnostics ?? createDiagnostics();
  const targetWindow =
    dependencies.targetWindow ?? root.ownerDocument.defaultView;

  if (!targetWindow) {
    throw new Error("A browser window is required to start MarenTV.");
  }

  let focusManager: FocusManager | undefined;
  let viewNavigator: ViewNavigator | undefined;
  let shell: HTMLElement | undefined;
  let destroyed = false;

  const cleanupSurface = (): void => {
    if (shell) {
      shell.removeEventListener("click", handleClick);
    }
    focusManager?.destroy();
    viewNavigator?.destroy();
    focusManager = undefined;
    viewNavigator = undefined;
    shell = undefined;
  };

  const boundary = new AppErrorBoundary({
    root,
    diagnostics,
    targetWindow,
    onRetry: () => mount(),
    onCapture: cleanupSurface
  });

  const updateStatus = (message: string): void => {
    const status = shell?.querySelector<HTMLElement>("#app-status");
    if (status) {
      status.textContent = message;
    }
  };

  const handleClick = (event: MouseEvent): void => {
    const target = event.target as HTMLElement | null;

    if (!target || typeof target.closest !== "function") {
      return;
    }

    const viewButton = target.closest<HTMLButtonElement>("[data-view-target]");

    if (viewButton) {
      const targetView = viewButton.dataset.viewTarget;
      if (targetView && viewNavigator?.navigate(targetView)) {
        updateStatus(VIEW_STATUS[targetView] ?? "Görünüm açıldı.");
      }
      return;
    }

    const actionButton = target.closest<HTMLButtonElement>("[data-action]");

    if (!actionButton) {
      return;
    }

    switch (actionButton.dataset.action) {
      case "scope":
        updateStatus(
          "M1: uygulama kabuğu, test altyapısı, platform capability detection, güvenli diagnostics ve kumanda focus navigasyonu. IPTV ve oynatma bu aşamada yok."
        );
        break;
      case "reset-focus":
        focusManager?.focusPrimary();
        updateStatus("Odak ana gezinmeye taşındı.");
        break;
      case "back":
        if (!viewNavigator?.back()) {
          focusManager?.focusPrimary();
          updateStatus("Ana gezinme odağına dönüldü.");
        }
        break;
      default:
        break;
    }
  };

  const mount = (): void => {
    if (destroyed) {
      return;
    }

    cleanupSurface();

    try {
      shell = renderShell(platform);
      root.replaceChildren(shell);

      viewNavigator = new ViewNavigator(shell, {
        diagnostics,
        onViewChange: (viewId) => {
          updateStatus(VIEW_STATUS[viewId] ?? "Görünüm değiştirildi.");
        }
      });

      focusManager = new FocusManager(shell, {
        diagnostics,
        onBack: () => {
          if (!viewNavigator?.back()) {
            focusManager?.focusPrimary();
            updateStatus("Ana gezinme odağına dönüldü.");
          }
        }
      });

      shell.addEventListener("click", handleClick);
      focusManager.focusInitial();
    } catch {
      cleanupSurface();
      boundary.capture("APP_BOOTSTRAP_FAILED");
    }
  };

  boundary.install();
  mount();

  return {
    destroy(): void {
      if (destroyed) {
        return;
      }

      destroyed = true;
      cleanupSurface();
      boundary.destroy();
      root.replaceChildren();
    }
  };
}
