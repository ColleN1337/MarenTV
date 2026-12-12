export type DiagnosticLevel = "info" | "warning" | "error";

export type DiagnosticCode =
  | "APP_BOOTSTRAP_FAILED"
  | "APP_RUNTIME_ERROR"
  | "UNHANDLED_REJECTION"
  | "VIEW_NOT_FOUND"
  | "VIEW_NAVIGATION_FAILED"
  | "FOCUS_TARGET_MISSING";

export interface DiagnosticEntry {
  readonly level: DiagnosticLevel;
  readonly code: DiagnosticCode;
  readonly message: string;
  readonly timestamp: number;
}

export interface DiagnosticSink {
  write(entry: DiagnosticEntry): void;
}

export interface Diagnostics {
  report(level: DiagnosticLevel, code: DiagnosticCode): void;
}

const MESSAGES: Record<DiagnosticCode, string> = {
  APP_BOOTSTRAP_FAILED: "Application initialization failed.",
  APP_RUNTIME_ERROR: "An unexpected application error occurred.",
  UNHANDLED_REJECTION: "An asynchronous application operation failed.",
  VIEW_NOT_FOUND: "A requested application view does not exist.",
  VIEW_NAVIGATION_FAILED: "The application could not change views.",
  FOCUS_TARGET_MISSING: "No available focus target was found."
};

function createConsoleSink(): DiagnosticSink {
  return {
    write(entry): void {
      // Only fixed diagnostic codes and fixed messages are written. Never pass
      // exception objects, stack traces, URLs, credentials, or provider data.
      const safeEntry = {
        level: entry.level,
        code: entry.code,
        message: entry.message,
        timestamp: entry.timestamp
      };

      if (entry.level === "error") {
        console.error("[MarenTV]", safeEntry);
      } else if (entry.level === "warning") {
        console.warn("[MarenTV]", safeEntry);
      } else {
        console.info("[MarenTV]", safeEntry);
      }
    }
  };
}

export function createDiagnostics(
  sink: DiagnosticSink = createConsoleSink()
): Diagnostics {
  return {
    report(level, code): void {
      sink.write({
        level,
        code,
        message: MESSAGES[code],
        timestamp: Date.now()
      });
    }
  };
}
