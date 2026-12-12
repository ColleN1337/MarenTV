import type {
  DiagnosticCode,
  Diagnostics
} from "../core/diagnostics";

export interface AppErrorBoundaryOptions {
  root: HTMLElement;
  diagnostics: Diagnostics;
  onRetry: () => void;
  onCapture?: () => void;
  targetWindow: Window;
}

export class AppErrorBoundary {
  private readonly root: HTMLElement;
  private readonly diagnostics: Diagnostics;
  private readonly onRetry: () => void;
  private readonly onCapture?: () => void;
  private readonly targetWindow: Window;
  private installed = false;
  private captured = false;

  constructor(options: AppErrorBoundaryOptions) {
    this.root = options.root;
    this.diagnostics = options.diagnostics;
    this.onRetry = options.onRetry;
    this.onCapture = options.onCapture;
    this.targetWindow = options.targetWindow;
  }

  install(): void {
    if (this.installed) {
      return;
    }

    this.targetWindow.addEventListener("error", this.handleWindowError);
    this.targetWindow.addEventListener(
      "unhandledrejection",
      this.handleUnhandledRejection
    );
    this.installed = true;
  }

  capture(code: DiagnosticCode): void {
    if (this.captured) {
      return;
    }

    this.captured = true;
    this.onCapture?.();
    this.diagnostics.report("error", code);

    const panel = this.root.ownerDocument.createElement("main");
    panel.className = "app-error";
    panel.setAttribute("role", "alert");
    panel.setAttribute("aria-live", "assertive");

    const eyebrow = this.root.ownerDocument.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "MAREN TV / RECOVERY";

    const title = this.root.ownerDocument.createElement("h1");
    title.textContent = "Bir sorun oluştu.";

    const description = this.root.ownerDocument.createElement("p");
    description.textContent =
      "Uygulama güvenli şekilde durduruldu. Yeniden başlatmayı deneyebilirsin.";

    const retry = this.root.ownerDocument.createElement("button");
    retry.type = "button";
    retry.className = "action-button action-button-primary";
    retry.textContent = "Yeniden dene";
    retry.addEventListener("click", this.handleRetry);

    panel.append(eyebrow, title, description, retry);
    this.root.replaceChildren(panel);
    retry.focus();
  }

  destroy(): void {
    if (!this.installed) {
      return;
    }

    this.targetWindow.removeEventListener("error", this.handleWindowError);
    this.targetWindow.removeEventListener(
      "unhandledrejection",
      this.handleUnhandledRejection
    );
    this.installed = false;
  }

  private readonly handleRetry = (): void => {
    this.captured = false;
    this.onRetry();
  };

  private readonly handleWindowError = (event: Event): void => {
    event.preventDefault();
    this.capture("APP_RUNTIME_ERROR");
  };

  private readonly handleUnhandledRejection = (event: Event): void => {
    event.preventDefault();
    // The rejection reason is deliberately not inspected or logged. It may
    // contain a private URL, provider response, or credential.
    this.capture("UNHANDLED_REJECTION");
  };
}
