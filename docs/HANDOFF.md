# MarenTV — Codex development handoff

**Checkpoint:** 12 December 2026  
**Repository:** https://github.com/ColleN1337/MarenTV  
**Branch:** `main`  
**State:** Owner-requested pause; M0 and M1 IN PROGRESS. Resume only when the owner requests it.

## Read first

1. [AGENTS.md](../AGENTS.md) — repository rules and authorized scope.
2. [README.md](../README.md), [ROADMAP.md](../ROADMAP.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [CONTRIBUTING.md](../CONTRIBUTING.md).
3. [M0 device test plan](./M0-DEVICE-TEST-PLAN.md) — current device evidence, physical remote layout, test procedure.
4. [Original feasibility report](./PopTV_TiVo_OS_Teknik_Fizibilite_Raporu_2026-12-12.md) — historical pre-development research; current roadmap supersedes historical status and provisional names.

## Saved implementation

- Standalone vanilla TypeScript/HTML5 IPTV app for TiVo OS using Vite, ESLint, Vitest and jsdom. PopTV (bugrakoc/PopTV) is a behavioral/test reference only; no Android port or runtime dependency.
- M1 foundation includes TV-first shell (Home, Live TV, Film & Series placeholders), lifecycle/error recovery, safe diagnostics, platform API-presence detection, standard DOM key normalization with injectable overrides, focus management, view history and focus restoration.
- Latest M1 code change: [5449d317](https://github.com/ColleN1337/MarenTV/commit/5449d3173921d0ea5e0956a861f6e62a0cd4b873), runtime-error surface cleanup and tests.
- [CI run #31](https://github.com/ColleN1337/MarenTV/actions/runs/48956292497): lint, strict typecheck, 7 Vitest test files / 42 tests, Vite production build passed for that code revision. Documentation-only updates followed; these results are not new validation of this handoff and not physical TV acceptance.
- [55f8034](https://github.com/ColleN1337/MarenTV/commit/55f8034f505c50fe8bdbe0877ae0acbfcba153ee): M1 validation record.
- [e68c54a](https://github.com/ColleN1337/MarenTV/commit/e68c54a69763d248fb60cafa2948ba488f166ad9): M0 device test plan and access record.
- [fb8e8e5](https://github.com/ColleN1337/MarenTV/commit/fb8e8e5a2a027d65af8f0f6cf043c618137991d0): exact target model and TiVo product identity.

## Evidence at pause

| Item | Status |
|---|---|
| Owner has physical access to TV | CONFIRMED |
| Target model | Hi-Level 40HRT900, owner read rear label |
| TiVo OS model identity | CONFIRMED by model-specific manual and product listing |
| Physical remote layout | CONFIRMED by owner-provided photo; exact remote model code unknown |
| Firmware/software version | PENDING |
| URL Loader availability, authorized developer access | NOT TESTED |
| Actual User-Agent/runtime and JS/CSS compatibility | NOT TESTED |
| Physical remote events, navigation and focus | NOT TESTED |
| App launch, provider, media, storage, scale and distribution tests | NOT TESTED |
| M0 decision gate | No GO / Conditional GO / NO-GO decision recorded |
| M1 acceptance | IN PROGRESS; desktop CI evidence only |
| M2–M9 | NOT STARTED |

## Resume here

1. Inspect the current `main` HEAD, local working tree and roadmap. Do not recreate the scaffold or redo completed M1 work. Respect any newer changes.
2. Ask the owner for the firmware/software version in TV settings and whether URL Loader is available under All Apps. The owner already supplied exact model and remote photo; do not request those again.
3. Confirm an authorized TiVo/Xperi developer route. If unavailable, record F01 BLOCKED once confirmed. Never ask for or store a developer PIN; do not bypass access restrictions, use undocumented service menus or alter firmware.
4. When an authorized route is confirmed, prepare a minimal M0 diagnostic page, separate from production feature development, for actual User-Agent (check `TiVoOS/`), viewport, API-presence checks and remote DOM events. Establish a reachable approved host and record exact build identity. Do not claim results before hardware execution.
5. Test F01/F02/F10 on the 40HRT900 and record observed results in the device evidence template. Use actual key events to justify any vendor mappings. Then validate the existing M1 shell, navigation, focus restoration, error behavior and bundle compatibility on TV.
6. Continue the remaining M0 feasibility tests as authorized, record the decision gate and satisfy M1 exit criteria before proceeding beyond the approved scope.

## Boundaries

M1 limited-scope foundation was explicitly authorized on 12 December 2026; M0 is a mandatory gate and has not passed. Do not begin M2 provider/data integration or M3 production playback, credential persistence, EPG/TMDB, proxy/backend, or additional platform work without required gate and owner approval. M0 diagnostic tests are feasibility work only; use synthetic or authorized non-sensitive fixtures. Never infer device capability from desktop results or API presence. No personal IPTV data, private URLs, credentials or tokens in the repository.

This handoff is a documentation-only checkpoint; no new application code, new validation run, deployment, or milestone completion is claimed. The remote photo observations are transcribed in the test plan rather than uploading the raw image.
