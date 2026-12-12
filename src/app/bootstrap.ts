import { FocusManager } from "../ui/focus/focus-manager";
import { renderShell } from "../ui/shell/render-shell";

export interface AppController {
  destroy(): void;
}

export function bootstrapApp(root: HTMLElement): AppController {
  const shell = renderShell();
  root.replaceChildren(shell);

  const status = shell.querySelector<HTMLElement>("#app-status");

  const updateStatus = (message: string): void => {
    if (status) {
      status.textContent = message;
    }
  };

  let focusManager: FocusManager;

  focusManager = new FocusManager(shell, {
    onBack: () => {
      focusManager.focusPrimary();
      updateStatus("Geri: ana gezinme odağına dönüldü.");
    }
  });

  const handleClick = (event: MouseEvent): void => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const moduleButton = event.target.closest<HTMLButtonElement>("[data-module]");

    if (moduleButton) {
      shell.querySelectorAll<HTMLButtonElement>("[data-module]").forEach((button) => {
        if (button === moduleButton) {
          button.setAttribute("aria-current", "page");
        } else {
          button.removeAttribute("aria-current");
        }
      });

      updateStatus(moduleButton.dataset.message ?? "Bölüm seçildi.");
      return;
    }

    const actionButton = event.target.closest<HTMLButtonElement>("[data-action]");

    if (!actionButton) {
      return;
    }

    switch (actionButton.dataset.action) {
      case "scope":
        updateStatus(
          "M1 kapsamı: uygulama kabuğu, test altyapısı, kumanda tuşları ve odak navigasyonu. IPTV kaynakları ve oynatma bu aşamada yok."
        );
        break;
      case "reset-focus":
        focusManager.focusInitial();
        updateStatus("Başlangıç odağı ana gezinmeye alındı.");
        break;
      default:
        break;
    }
  };

  shell.addEventListener("click", handleClick);
  focusManager.focusInitial();

  return {
    destroy: () => {
      shell.removeEventListener("click", handleClick);
      focusManager.destroy();
      root.replaceChildren();
    }
  };
}
