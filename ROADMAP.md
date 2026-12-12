# MarenTV Development Roadmap

**Current milestone:** M1 — Foundation  
**Implementation status:** M1 source implementation and automated CI validation passed (GitHub Actions run #8, 12 December 2026). Physical TiVo-device validation remains open.  
**Platform status:** TiVo OS compatibility is not yet established on a physical target device.

This roadmap follows the M0–M9 sequence in the TiVo OS technical feasibility report dated 12 December 2026. The roadmap is an implementation plan, not a claim that the physical-device feasibility gate has passed.

## Guiding decisions

- Build a standalone TypeScript/HTML5 application. Keep the Android PopTV project as a behavioral reference; do not port Android framework code.
- Keep the common application independent of DOM, storage and vendor APIs. Add platform adapters only when a concrete runtime requirement is known.
- Prefer a small, reliable TV-first interface over one-to-one feature parity with Android.
- Treat browser storage as constrained and potentially evictable. Do not persist provider secrets until a threat model and device validation justify a design.
- Do not add a public proxy. Any future helper service requires a separate security and product decision.
- A desktop browser build is a development aid, not evidence of TiVo OS compatibility.

## M0 — Device feasibility and decision gate

**Goal:** Prove that the target TV can load and debug the application and can support the minimum network, media, storage and remote-control behaviors.

**Status:** Open. The written feasibility assessment identified risks; a physical TV/model/firmware and authorized developer access have not yet been verified.

| ID | Validation | Evidence required |
|---|---|---|
| F01 | Target device and developer access | TV model and firmware recorded; URL Loader or approved developer access confirmed |
| F02 | Runtime capabilities | User-Agent, JavaScript/CSS, Fetch, storage, MSE and worker support recorded |
| F03 | M3U access | Authorized HTTP/HTTPS test source returns readable data or a clear browser security error |
| F04 | Xtream API | Authorized test account, JSON response, HTTPS/CORS and credential handling verified |
| F05 | XMLTV | Plain XML and gzip download/parse behavior measured |
| F06 | Native video | Authorized HLS, live TS and VOD samples tested |
| F07 | Alternative player | MSE player tested only if native playback has a demonstrated gap |
| F08 | Media features | Codec, audio, subtitle, seek and track behavior recorded per fixture |
| F09 | Channel changes | Repeated switches and reconnect behavior tested for leaks and recovery |
| F10 | Remote input | D-pad, OK, Back, media and available number keys tested on the actual remote |
| F11 | Storage | Quota, persistence, relaunch and cache-eviction behavior recorded |
| F12 | Scale | 10k/50k/100k synthetic catalogue fixtures measured for parse/search/navigation cost |
| F13 | Security | No credentials in logs; input, logout and session-clearing paths reviewed |
| F14 | Distribution | Personal developer access and app-store eligibility confirmed with TiVo/Xperi |

A test that cannot be performed must be recorded as **NOT TESTED**, never PASS.

**Exit decision**
- **GO:** device access, required test-source access, core media and acceptable resource use are demonstrated.
- **Conditional GO:** the client works but an explicitly approved helper service is required.
- **NO-GO / defer:** developer access, required formats or distribution path are unavailable.

M1 can establish the UI and navigation foundation while M0 is open, but provider and playback milestones remain gated by M0.

## M1 — Web application foundation, tests and navigation

**Goal:** Create a minimal runnable web application with a TV-first shell, predictable remote-control focus behavior and an automated test harness. No IPTV data or playback is included.

### Implementation checklist

- [x] Create the TypeScript/Vite application scaffold and strict compiler configuration.
- [x] Add a semantic TV-first shell and local design tokens; do not depend on remote fonts or assets.
- [x] Normalize arrow, Enter/OK and Back key events, including common legacy TV key codes.
- [x] Implement initial focus, directional focus movement, activation and Back handling.
- [x] Prefer geometric navigation when layout metrics are available; use explicit focus rows/groups as a deterministic fallback.
- [x] Add Vitest + jsdom tests for key mapping, focus movement and application bootstrap.
- [x] Add GitHub Actions validation for typecheck, tests and production build.
- [x] Run dependency installation, typecheck, automated tests and production build; obtain a green CI result.
- [ ] Validate D-pad focus and key delivery on the actual TiVo target. This requires the M0 device-access gate.

### M1 acceptance criteria

1. The app starts through the Vite development server and produces a production build.
2. TypeScript strict typechecking and the automated test suite pass.
3. Arrow keys move focus predictably; Enter/OK activates the focused control; Back/Esc restores primary navigation focus.
4. Focus remains visible and usable at TV-sized resolutions.
5. No provider credentials, playlist parsing, network proxy or media playback code is introduced.

**Current result:** GitHub Actions run #8 on 12 December 2026 passed on Node.js 22.12.0: dependency installation, strict typecheck, 3 test files / 29 tests, the geometric focus-group boundary regression test, and production build all succeeded. Physical TiVo-device acceptance remains pending; desktop CI does not certify the TV runtime.

## M2 — Provider and catalogue ingestion

**Goal:** Implement data ingestion only after M0 confirms viable browser access.

- M3U parsing with bounded-memory processing and malformed-entry handling.
- Xtream API client and typed response models.
- Content classification, name cleanup, episode parsing and stable identity.
- Explicit loading, empty, partial and error states.
- Tests based on sanitized fixtures; no real user playlist or credential committed.

## M3 — Live TV and playback foundation

**Goal:** Introduce a small player adapter and live-channel workflow based on formats verified in M0.

- HTML5 native video first; consider an MSE player only for a demonstrated compatibility need.
- Channel selection, playback state, error classification and resource cleanup.
- Channel switching, retry/reconnect policy and buffering behavior.
- Codec, audio and subtitle behavior limited to confirmed device capabilities.

## M4 — VOD catalogue

**Goal:** Add film/series browsing without compromising TV navigation or memory.

- Film and series catalogue views.
- Season/episode grouping and stable content identifiers.
- Virtualized or windowed lists for large catalogues.
- Search and natural sorting based on reference behavior.

## M5 — EPG

**Goal:** Add XMLTV ingestion and programme-guide matching.

- XMLTV parsing with bounded memory and gzip support only when available.
- Time-zone and date-time normalization.
- Channel matching by source ID, name and region.
- A TV-friendly programme guide with clear missing-data states.

## M6 — Personal library and playback continuity

**Goal:** Add user-controlled state with explicit recovery behavior.

- Favorites and watch history.
- Resume and continue-watching policy.
- Reconnect preferences and user settings.
- Storage quota handling, cache eviction recovery and session deletion.
- Persistence selection only after the security review.

## M7 — Metadata and advanced media preferences

**Goal:** Add optional metadata and only those media controls supported by the target device.

- TMDB integration after key handling and origin/CORS design are approved.
- Audio-track and subtitle preferences.
- Preferred language and playback defaults.
- Graceful fallback when the device or stream lacks a capability.

## M8 — Hardening and device acceptance

**Goal:** Validate reliability, performance, security and usability on supported TiVo devices.

- Large-catalogue and long-session performance measurements.
- Memory, playback cleanup, reconnect and navigation stress tests.
- Remote-control and focus restoration tests across target models/firmware.
- Security review for XSS, URL handling, secrets, storage and any helper service.
- Regression suite and reproducible device test matrix.

## M9 — Release and distribution

**Goal:** Prepare a stable release only after TiVo/Xperi access and distribution requirements are confirmed.

- Versioning, release notes and support documentation.
- Production build and deployment configuration.
- App onboarding/store eligibility and certification where applicable.
- No public release before licensing, privacy, distribution and support obligations are reviewed.

## Milestone order

| Milestone | Main deliverable | Dependency |
|---|---|---|
| M0 | Physical-device feasibility decision | Target device and authorized test access |
| M1 | Web shell, tests and remote navigation | Can proceed as isolated foundation work |
| M2 | M3U/Xtream and catalogue ingestion | M0 GO or approved conditional GO |
| M3 | Live TV and player adapter | M0 media/network validation; M2 |
| M4 | Film/series catalogue | M2 |
| M5 | XMLTV and EPG | M0 network/storage validation; M2 |
| M6 | Favorites, history and resume | Storage/security decision |
| M7 | TMDB and media preferences | CORS/key design; device support |
| M8 | Hardening and acceptance | Feature milestones complete |
| M9 | Stable release | M8 and distribution approval |
