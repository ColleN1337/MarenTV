# MarenTV architecture

## Principles

- Standalone TypeScript/HTML5 application; Android/Kotlin UI is not ported.
- Domain logic stays independent from DOM, browser storage, network APIs, and TiVo-specific APIs.
- Device-specific behavior is isolated behind platform adapters.
- Runtime API detection does not imply media, codec, CORS, storage-quota, or device compatibility.
- Validate against the actual target TV before making compatibility claims.
- Remote content and exceptions are untrusted; never render remote strings as HTML or write raw exceptions to diagnostics.

## Layers

- `app/`: composition root, lifecycle management, and error boundary.
- `core/`: pure diagnostics contracts and future platform-independent utilities.
- `domain/`: future models and use cases.
- `data/`: future provider and storage adapters.
- `player/`: future playback boundary.
- `platform/`: runtime detection and future browser/TiVo adapters.
- `ui/focus/`: DOM remote-key normalization and D-pad focus management.
- `ui/navigation/`: view history and focus restoration.
- `ui/`: semantic TV-first shell.
- `tests/`: unit, DOM contract, and app integration tests.

## M1 boundaries

- Default remote mapping accepts standard DOM key values only. Vendor key-code and unverified legacy aliases can be injected after the actual remote has been tested.
- Platform capabilities report API presence only. They do not claim HLS/DASH/TS/codec support.
- Diagnostics accept fixed diagnostic codes, not raw exception messages, stack traces, URLs, or provider payloads.
- Runtime failures dispose the active focus/navigation surface before displaying recovery UI; retry mounts a fresh surface.
- The M1 Live TV and Film & Series routes are placeholders; they contain no data integration or playback.

## Current validation

M1 is IN PROGRESS. Automated desktop CI can validate code behavior but is not a substitute for the M0 device-access and physical TiVo acceptance tests.
