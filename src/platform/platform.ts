export type PlatformKind = "tivo" | "browser" | "unknown";

export interface PlatformCapabilities {
  readonly fetch: boolean;
  readonly localStorage: boolean;
  readonly indexedDB: boolean;
  readonly mediaSource: boolean;
  readonly webWorker: boolean;
  readonly pointerEvents: boolean;
}

export interface PlatformAdapter {
  readonly name: string;
  readonly kind: PlatformKind;
  readonly isTv: boolean;
  readonly userAgent: string;
  readonly capabilities: PlatformCapabilities;
}

export interface PlatformEnvironment {
  userAgent: string;
  fetchAvailable: boolean;
  localStorageAvailable: boolean;
  indexedDBAvailable: boolean;
  mediaSourceAvailable: boolean;
  webWorkerAvailable: boolean;
  pointerEventsAvailable: boolean;
}

function safely(test: () => boolean): boolean {
  try {
    return test();
  } catch {
    return false;
  }
}

function readPlatformEnvironment(): PlatformEnvironment {
  const browserWindow = typeof window !== "undefined" ? window : undefined;
  const browserNavigator = typeof navigator !== "undefined" ? navigator : undefined;

  return {
    userAgent: browserNavigator?.userAgent ?? "",
    fetchAvailable: typeof fetch === "function",
    localStorageAvailable: safely(
      () => typeof browserWindow?.localStorage !== "undefined"
    ),
    indexedDBAvailable: typeof indexedDB !== "undefined",
    mediaSourceAvailable: typeof MediaSource !== "undefined",
    webWorkerAvailable: typeof Worker !== "undefined",
    pointerEventsAvailable: typeof PointerEvent !== "undefined"
  };
}

/**
 * Detects runtime API presence only. This does not prove codec, container,
 * network-policy, storage-quota, or physical-device compatibility.
 *
 * The environment argument keeps detection deterministic in automated tests
 * and allows a later TiVo adapter to supply device-confirmed overrides.
 */
export function createPlatformAdapter(
  environment: PlatformEnvironment = readPlatformEnvironment()
): PlatformAdapter {
  const isTiVo = /tivo|vewd/i.test(environment.userAgent);
  const kind: PlatformKind = isTiVo
    ? "tivo"
    : environment.userAgent
      ? "browser"
      : "unknown";

  return {
    name: kind === "tivo" ? "TiVo OS" : kind === "browser" ? "Browser" : "Unknown runtime",
    kind,
    isTv: kind === "tivo",
    userAgent: environment.userAgent,
    capabilities: {
      fetch: environment.fetchAvailable,
      localStorage: environment.localStorageAvailable,
      indexedDB: environment.indexedDBAvailable,
      mediaSource: environment.mediaSourceAvailable,
      webWorker: environment.webWorkerAvailable,
      pointerEvents: environment.pointerEventsAvailable
    }
  };
}
