# MarenTV — Development Roadmap

**Target platform:** TiVo OS  
**Application model:** Standalone TypeScript / HTML5 web application  
**Reference project:** https://github.com/bugrakoc/PopTV  
**Roadmap basis:** PopTV TiVo OS Technical Feasibility Report, 12 December 2026  
**Status:** M0 IN PROGRESS (target model and remote layout documented; firmware, actual runtime and authorized launch route pending); M1 IN PROGRESS. Owner-requested pause on 12 December 2026; resume from [HANDOFF.md](./docs/HANDOFF.md).

---

## 1. Product direction

MarenTV will be developed as an independent TypeScript/HTML5 application for TiVo OS. PopTV remains a behavioral and domain reference. Its Android/Kotlin implementation will not be copied or ported line by line; relevant algorithms, behavior contracts, test cases, and UX principles will be reimplemented where appropriate.

The first target is TiVo OS. Keeping the codebase adaptable to other web-based TV platforms may be considered later, but Samsung Tizen, LG webOS, desktop browsers, and other platforms are not part of the initial release commitment.

### Core engineering principles

- **Device-first validation:** A desktop browser build is not proof of TiVo OS compatibility. Verify the actual target TV, firmware, and runtime.
- **Small decision gates:** Complete M0 feasibility before starting full IPTV feature development.
- **Layer separation:** Keep domain logic independent of DOM, browser storage, network APIs, and TiVo-specific APIs.
- **Explicit platform boundaries:** Isolate browser and TiVo behavior behind adapters.
- **No assumed media support:** Validate containers, codecs, audio tracks, subtitles, seeking, and channel switching on target hardware.
- **Constrained storage:** Treat browser storage as limited and potentially evictable. Separate user-owned data from rebuildable catalog and EPG caches.
- **Security by design:** Do not expose provider credentials in logs, diagnostics, telemetry, URLs shared with third parties, or committed test data.
- **Reference, not dependency:** Keep PopTV as a separate project with its own release lifecycle.
- **Evidence-based status:** A test that could not be run is NOT TESTED, never PASS.

## 2. Current repository baseline

The repository contains a TypeScript/Vite application shell. M1 implementation is now in progress on `main`, building on the scaffold. M0 device feasibility is in progress and has not passed.

The following are not implemented or verified yet:

- Physical-device launch, runtime compatibility, and deployment permissions (owner's physical access to the target TV is confirmed).
- IPTV provider access, M3U/Xtream, XMLTV/EPG, or TMDB.
- Video playback, codec support, and player recovery; physical TiVo remote event mapping and on-device navigation remain NOT TESTED.
- Persistent credential handling, production storage policy, or security validation.
- Performance, memory, scale, and real-device acceptance measurements.

## 3. Milestones at a glance

| Milestone | Scope | Exit condition |
|---|---|---|
| **M0** | TiVo feasibility prototype and decision gate | Documented GO, Conditional GO, or NO-GO decision based on target-device evidence |
| **M1** | Core web app, test foundation, focus, and navigation | Stable TV-first application shell and verified navigation foundation |
| **M2** | M3U/Xtream, classification, and error handling | Supported playlist/API flows parse and report failures predictably |
| **M3** | Live TV, player adapter, channel switching, and reconnect | Verified live playback and recovery behavior on target TV |
| **M4** | Movie/series catalog, season/episode grouping, virtualized lists | Large catalogs can be browsed and searched within measured device limits |
| **M5** | XMLTV, EPG matching, and program guide | EPG data is parsed, matched, displayed, and refreshed reliably |
| **M6** | Favorites, history, resume, continue watching, and recovery | User state survives expected restarts and recoverable cache loss |
| **M7** | TMDB, audio/subtitle preferences, and supported advanced features | Optional metadata and media preferences work within confirmed platform capabilities |
| **M8** | Performance, reliability, real-device compatibility, and security | Release-candidate acceptance evidence is complete |
| **M9** | Stable release and permitted distribution | Release package and distribution path are approved and documented |

**Sequencing rule:** M0 is the first mandatory gate. M1–M9 are planned development milestones, not authorization to bypass M0. M0 results may change the scope, architecture, ordering, or viability of later milestones.

---

## 4. M0 — Feasibility prototype and decision gate

**Status:** IN PROGRESS — owner confirms access to a personally owned Hi-Level 40HRT900, a TiVo-powered model. Remote layout inspected from an owner-provided photo; actual firmware/runtime and authorized developer launch route are pending. No M0 execution test has passed on hardware.

**Initial target-device record (12 December 2026):**

| Field | Current evidence | Status |
|---|---|---|
| Ownership/access | Owner has their own Hi-Level TV and can physically test it | CONFIRMED |
| Exact model / product code | Hi-Level 40HRT900 (owner-confirmed from product label) | CONFIRMED |
| Operating system | Model-specific 40HRT900 manual identifies the product as “Smart TV Powered by TiVo”; retail listing independently says “Powered by TiVo” | MODEL CONFIRMED; on-device runtime token pending |
| Firmware / software build | Not supplied; check Settings > About / System Information | PENDING |
| URL Loader availability | Not checked on device | NOT TESTED |
| Developer PIN / authorized access | Not confirmed; do not share PIN in chat or repository | NOT TESTED |
| Remote layout / key events | Owner-provided Hi-Level remote photo inspected; D-pad, OK, BACK, EXIT, numeric, channel, media and colored keys are visible. Exact remote model code unknown; event values unobserved. | LAYOUT CONFIRMED; F10 NOT TESTED |

The owner-confirmed 40HRT900 matches the model-specific manual titled “40HRT900 40” FHD Smart TV Powered by TiVo” and the product listing. TiVo OS is therefore confirmed for the model identity; the actual unit's running firmware/runtime still needs on-device confirmation (User-Agent should contain `TiVoOS/`). See [M0 device test plan](./docs/M0-DEVICE-TEST-PLAN.md).

**Purpose:** Determine whether the intended IPTV use case can be supported on the actual TiVo device and through an allowed development and distribution path. This is a small technical prototype, not the production application.

Use only authorized test streams and provider endpoints that the tester is permitted to access. Do not use personal or production credentials in shared fixtures, logs, screenshots, or repository history.

### M0 test matrix

| ID | Test area | Required evidence / pass condition |
|---|---|---|
| **F01** | Target device and developer access | Record TV make/model and firmware. Open a test page on the TV using URL Loader or an officially available developer route. |
| **F02** | Runtime capabilities | Record User-Agent and verify required JavaScript/CSS features, Fetch, storage, MSE, and worker availability. |
| **F03** | M3U access | Test permitted HTTP/HTTPS and redirect cases. Obtain readable playlist data or a clear, documented failure. |
| **F04** | Xtream API | With an authorized test account, verify JSON API access, HTTPS/CORS behavior, redirects, and credential handling. |
| **F05** | XMLTV | Retrieve and parse plain XML and gzip samples. Record CORS, parsing, and memory limitations. |
| **F06** | Native video | Test authorized HLS, raw live TS, and VOD samples. Record audio/video output and failure behavior. |
| **F07** | Alternative player | If native playback is insufficient, compare an MSE-based player against the same authorized samples. |
| **F08** | Media capabilities | Test H.264/HEVC, AAC/AC-3/E-AC-3, seeking, audio tracks, and subtitles using known fixtures. |
| **F09** | Channel switching and reconnect | Repeatedly change channels, observe resource release, and test recovery after connection loss. |
| **F10** | Remote control | Test D-pad, OK, Back, media keys, available numeric/channel keys, and focus behavior. |
| **F11** | Storage | Measure quota and test writes, normal close/reopen, and behavior after cache eviction or data loss. |
| **F12** | Scale | Use synthetic 10k/50k/100k-record fixtures to measure parsing, search, navigation, and memory behavior. |
| **F13** | Security | Verify that credentials do not appear in logs; test logout and the chosen provider-URL entry flow. |
| **F14** | Distribution | Confirm with TiVo/Xperi the developer-access route and whether personal use and a general-purpose IPTV client are eligible for the intended distribution path. |

### M0 evidence requirements

For every test, record:

- Test ID and date.
- TV make/model, TiVo OS/firmware, and runtime details.
- Build/version of the test page.
- Source format and non-sensitive fixture identifier.
- Steps performed and observed result.
- Console/network errors where available, with secrets redacted.
- Result: PASS, FAIL, BLOCKED, or NOT TESTED.
- Follow-up issue and owner, when applicable.

Performance and memory acceptance thresholds are not set in advance by this roadmap. Establish practical limits from the first target-device measurements and document the rationale. Do not report a test as passed when the required hardware or access was unavailable.

### M0 decision gate

- **GO — Backendless:** Device access is available; required provider/API access and core sample playback work on the TV; resource usage is acceptable for the intended scope.
- **Conditional GO — Helper service required:** The app and core playback work on the device, but provider interoperability or large-data handling requires a helper service. This adds security, operational, and cost implications and must be separately approved before implementation.
- **NO-GO / Deferred:** Developer access cannot be obtained, required stream formats fail, or the necessary distribution route is unavailable. Do not proceed with full application development until the blocking issue is resolved or the product scope is explicitly changed.

**M0 exit artifact:** A feasibility report containing the completed test matrix, device evidence, unresolved risks, and a recorded GO / Conditional GO / NO-GO decision.

---

## 5. M1 — Application foundation and TV navigation

**Entry condition:** M0 has a recorded GO decision, or a specifically approved limited scope. On 12 December 2026, the project owner explicitly authorized limited-scope M1 foundation work on `main`. This authorization does not constitute an M0 GO decision and does not authorize M2 provider integration, M3 playback, or physical-device claims.

**Scope:**

- Establish the application composition root and stable module boundaries.
- Finalize strict TypeScript, build configuration, lint/type-check policy, and automated test conventions.
- Build the TV-first application shell and shared visual tokens.
- Implement focus management and D-pad navigation for the confirmed remote-control event model.
- Define predictable Back/return behavior and focus restoration between views.
- Add platform capability detection without assuming unsupported APIs.
- Establish error boundaries, diagnostics conventions, and non-sensitive logging rules.
- Validate production bundles and basic interaction on the actual TiVo device.

**Exit criteria:**

- The app launches through the approved TiVo development route.
- Primary shell navigation is usable with the TV remote.
- Focus is visible, deterministic, and restored after view changes.
- Type checking, unit tests, and production build run successfully in CI.
- No IPTV provider, playback, or storage capability is claimed without test evidence.

### M1 implementation status

**Status:** IN PROGRESS

The current M1 implementation on `main` includes:
- Application composition root with lifecycle cleanup, runtime-error surface disposal, and retryable error boundary.
- Strict TypeScript checks, ESLint policy, Vitest/jsdom conventions, and CI lint/typecheck/test/build steps.
- TV-first shell with Home, Live TV, and Film & Series navigation placeholders.
- Standard DOM remote-key mapping, configurable legacy-key overrides, directional focus handling, and horizontal focus-group boundaries.
- View history and restoration of the last focused control when returning to a view.
- Runtime/API-presence capability detection without treating API presence as proof of codec, storage-quota, CORS, or device compatibility.
- Fixed-code diagnostics that do not accept raw exception objects, stack traces, URLs, or provider payloads.
- Automated platform, focus, navigation, diagnostics, error-boundary, runtime-recovery lifecycle, and app-bootstrap tests.

**Automated validation evidence (12 December 2026):**
- GitHub Actions run #31: PASS — [workflow run](https://github.com/ColleN1337/MarenTV/actions/runs/48956292497).
- Node.js 22.13.0 and ESLint 10.10 toolchain.
- ESLint: PASS; TypeScript strict typecheck: PASS.
- Vitest: 7 test files and 42 tests passed.
- Vite production build: PASS. Build output is a desktop/browser bundle; TiVo compatibility is not implied.

**Pending / NOT TESTED:**
- Hi-Level 40HRT900 target model is recorded; firmware, actual runtime, and approved developer route remain unverified.
- Actual TiVo remote key event values and vendor-specific mapping are NOT TESTED. Only standard DOM keys are enabled by default; vendor mappings remain injectable.
- Launch, focus behavior, and view navigation on physical TiVo hardware are NOT TESTED.
- Production-bundle compatibility with the target Vewd/Chromium version is NOT TESTED.

M1 must remain IN PROGRESS until its physical-device acceptance criteria are verified. Passing desktop CI does not close those items.

## 6. M2 — M3U/Xtream data access and content classification

**Scope:**

- Reimplement M3U parsing in TypeScript, with incremental/streaming behavior where the target runtime permits it.
- Implement the approved Xtream API data flow and typed response models.
- Recreate content classification, entry mapping, name cleaning, and episode parsing behavior.
- Add clear network, HTTP, CORS, malformed-data, timeout, and authorization error handling.
- Recreate relevant PopTV behavior contracts and tests without copying Android-specific infrastructure.
- Cover Turkish/English text, Unicode normalization, URL handling, natural ordering, and malformed playlist entries.
- Keep real credentials and private playlist URLs out of fixtures and test output.

**Exit criteria:**

- Supported test M3U and Xtream fixtures produce deterministic models.
- Invalid and inaccessible sources fail with actionable, non-sensitive error states.
- Large-input parsing has documented memory and responsiveness measurements.
- Kotlin/TypeScript behavior comparisons are documented for the selected shared cases.

## 7. M3 — Live TV and playback foundation

**Scope:**

- Define a small PlayerAdapter boundary between UI, playback state, and device-specific playback.
- Start with native HTML5 video where M0 evidence supports it.
- Evaluate an MSE-based player only where M0 results demonstrate a concrete need.
- Implement live-channel selection, playback state, buffering/error presentation, and safe teardown.
- Add channel switching and reconnect policies adapted to browser/player lifecycle events.
- Record supported and unsupported media combinations explicitly.
- Do not assume raw MPEG-TS, HEVC, audio passthrough, or Android Media3 parity.

**Exit criteria:**

- Supported authorized live samples play on the target device.
- Repeated channel changes do not leave stale playback resources.
- Recoverable interruptions follow a tested reconnect policy.
- Unsupported formats and playback failures are surfaced clearly.
- Codec, container, audio, subtitle, and seek support claims are backed by device test results.

## 8. M4 — Movie/series catalog and browsing

**Scope:**

- Build movie and series catalog models on top of the approved data layer.
- Recreate name cleanup, episode parsing, and season grouping behavior from PopTV where appropriate.
- Implement TV-oriented category, search, and detail navigation.
- Use virtualized lists/grids so the DOM does not grow with the entire catalog.
- Avoid holding multiple large copies of the same catalog in memory.
- Measure browsing and search performance using large synthetic datasets.

**Exit criteria:**

- Movie and series entries are grouped consistently by the approved rules.
- Search and navigation remain responsive at the measured target scale.
- DOM size and memory behavior remain within limits established from target-device tests.
- Empty, malformed, and partially loaded catalogs have predictable UI states.

## 9. M5 — XMLTV and electronic program guide

**Scope:**

- Implement XMLTV parsing for the supported test inputs.
- Handle date/time conversion, channel identifiers, and relevant timezone behavior explicitly.
- Recreate EPG matching rules using channel ID, normalized name, region, and placeholder handling as appropriate.
- Bound EPG time windows, in-memory schedules, and cache size.
- Support refresh and partial-data/error states without blocking basic navigation.
- Verify gzip and large XML behavior against the actual target runtime.

**Exit criteria:**

- Supported XMLTV fixtures parse with documented memory use.
- Program-to-channel matching is deterministic and covered by tests.
- Timezone and daylight-saving cases are covered by fixtures.
- EPG refresh failures do not corrupt user-owned state or prevent core app navigation.

## 10. M6 — Personal state and continuity

**Scope:**

- Add favorites, watch history, resume positions, and continue-watching policies.
- Recreate stable content identity and resume thresholds where supported by PopTV behavior contracts.
- Separate user-owned state from rebuildable playlist/catalog/EPG caches.
- Design storage around the measured TiVo quota and eviction behavior.
- Handle quota errors, interrupted writes, cache loss, and application restarts.
- Define logout and user-data deletion behavior before persisting provider credentials.

**Exit criteria:**

- User-owned state survives expected app restarts.
- Cache eviction does not silently erase favorites or other separately persisted user state.
- Resume and continue-watching decisions are deterministic and tested.
- Storage failures are recoverable and visible without leaking sensitive data.
- Credential persistence is not enabled without a reviewed threat model and explicit design approval.

## 11. M7 — Metadata and supported advanced media features

**Scope:**

- Add TMDB metadata only after API access, CORS, attribution, and key-management requirements are resolved.
- Add audio-track and subtitle preferences only for capabilities confirmed by the target device/player.
- Implement language preference matching and fallback behavior.
- Add other advanced playback or catalog features only when there is a clear user need and target-platform support.
- Keep unsupported features out of the UI rather than presenting nonfunctional controls.

**Exit criteria:**

- Metadata failures do not break core catalog functions.
- Any third-party API key and user data handling follow the approved security design.
- Audio/subtitle preferences work on tested media fixtures and fail gracefully elsewhere.
- Every advanced capability exposed in the UI has target-device evidence.

## 12. M8 — Performance, reliability, compatibility, and security

**Scope:**

- Run end-to-end test scenarios on each supported target TV/firmware combination.
- Profile startup, playlist parsing, catalog search, EPG loading, navigation, playback, and channel switching.
- Validate 10k/50k/100k synthetic dataset behavior and document realistic supported limits.
- Inspect memory growth, DOM size, storage quota behavior, cache eviction, and resource cleanup.
- Test network loss, server errors, malformed inputs, app background/close/reopen, and repeated playback transitions.
- Review credential handling, URL exposure, safe DOM rendering, external requests, and log redaction.
- Verify CI, production bundle output, and dependency compatibility with the actual TiVo browser.
- Resolve or explicitly accept release-blocking issues.

**Exit criteria:**

- Release acceptance matrix is complete for the declared device/firmware scope.
- No unresolved critical security issue remains.
- Performance and resource limits are documented from repeatable tests.
- Known limitations and unsupported formats are documented.
- Regression tests cover previously fixed high-impact defects.

## 13. M9 — Stable release and distribution

**Scope:**

- Freeze the release scope and supported device/firmware matrix.
- Produce a reproducible production build and release notes.
- Complete application identity, metadata, screenshots, privacy/security disclosures, and support information required by the approved route.
- Confirm that personal use and/or public distribution of this general-purpose IPTV client is permitted under the applicable TiVo/Xperi process.
- Complete the required onboarding, review, and submission steps where applicable.
- Document installation, update, rollback, and support procedures.
- Tag the release only after required checks and approvals are complete.

**Exit criteria:**

- Release artifact is reproducible and tied to a source commit.
- Distribution permissions and submission status are documented.
- User-facing limitations, privacy behavior, and supported capabilities are clear.
- Release checks pass and the release is tagged.

---

## 14. Cross-milestone quality gates

Every milestone must preserve these controls:

1. **Architecture:** Domain logic must not depend directly on DOM, browser storage, or TiVo-specific APIs.
2. **Tests:** Pure business rules receive unit tests; adapters receive contract/integration tests; target-device behavior receives physical-device evidence.
3. **Fixtures:** Use synthetic or authorized, sanitized fixtures. Never commit actual subscriber credentials or private provider URLs.
4. **Errors:** Distinguish unsupported capability, network failure, invalid input, authorization failure, and storage exhaustion.
5. **Security:** Do not log credentials or full sensitive URLs. Render playlist and EPG text safely; do not treat remote text as trusted HTML.
6. **Performance:** Measure on the actual target hardware. Desktop measurements are useful for development but not release acceptance.
7. **Documentation:** Update supported formats, known limitations, test evidence, and relevant decisions as behavior changes.
8. **Scope control:** A helper backend/proxy, multi-platform support, or other major architecture change requires a separate decision and security review.

## 15. Change control and status vocabulary

Milestone status should use only these values:

- **NOT STARTED** — Work has not begun.
- **IN PROGRESS** — Work is underway; exit criteria are not yet met.
- **BLOCKED** — A dependency or external decision prevents progress.
- **READY FOR REVIEW** — Implementation and evidence are available for review.
- **DONE** — All exit criteria are met and reviewed.
- **DEFERRED** — Explicitly postponed with a recorded reason.

Do not mark a milestone DONE solely because files or placeholder directories exist. Keep the roadmap updated when scope, decisions, risks, or acceptance evidence change.

---

## 16. Reference

- [PopTV source repository](https://github.com/bugrakoc/PopTV) — behavioral and test reference; keep it separate from MarenTV.
- [TiVo Smart TV developer documentation](https://developers.tivo.com/smart-tv/intro) — platform, runtime, media, security, storage, debugging, input, and distribution requirements.
- Feasibility baseline: [PopTV_TiVo_OS_Teknik_Fizibilite_Raporu_2026-12-12.md](./docs/PopTV_TiVo_OS_Teknik_Fizibilite_Raporu_2026-12-12.md) (12 December 2026; historical report, not current status).

This roadmap is a planned sequence, not proof that any milestone has passed. M0 evidence and its decision gate take precedence over the later feature schedule.
