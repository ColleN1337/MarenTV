# M0 — Hi-Level target-device test plan

**Record opened:** 12 December 2026  
**Owner-provided access:** A personally owned Hi-Level 40HRT900 television is available for testing.  
**Current state:** Exact model and TiVo OS product identity confirmed from the owner and model-specific documentation. Physical runtime, firmware, developer access, and all M0 execution tests remain NOT TESTED. No physical-device test has passed.

## 1. Identify the exact television

Do not identify the target only as “Hi-Level”. Record:

- [x] Full model/product code: **Hi-Level 40HRT900** (owner-confirmed from rear product label).
- [ ] Product/serial label photo retained locally by the owner; redact serial number before sharing.
- [ ] Software / firmware version from Settings > About, System Information, or the equivalent menu.
- [x] Model identity is a TiVo OS model: the model-specific manual cover states “Smart TV Powered by TiVo”; retail listing also states “Powered by TiVo”.
- [ ] Confirm the running unit's User-Agent contains `TiVoOS/` when launched in the app/browser context (this verifies runtime, not just model family).
- [ ] TV resolution and region.
- [x] Clear photo of the Hi-Level remote supplied by the owner and inspected on 12 December 2026. Exact remote model code is unknown. Physical key layout is recorded below; F10 event delivery remains NOT TESTED.

The model code is normally printed on the rear product label. Do not open the TV or enter an undocumented service menu to collect this information.

Model-specific reference: [40HRT900 Turkish user manual](https://dosya.epey.com/971928/hi-level-40hrt900-815.pdf) (cover identifies it as “Smart TV Powered by TiVo”); [A101 product listing](https://www.a101.com.tr/kapida/elektronik/hi-level-40hrt900-40-full-hd-uydu-alicili-smart-tv_p-26053293) independently identifies the product as “Powered by TiVo”.

**Important:** Hi-Level models do not all share the same OS. A public listing or another model's manual is not proof about this unit. Record only what the physical TV reports.

## 2. Confirm an authorized development route (F01)

The 40HRT900 model is documented as TiVo-powered. Continue by verifying the actual firmware/runtime and the approved developer route on the unit.

- [ ] Open All Apps and check whether **URL Loader** is installed.
- [ ] If available, determine whether the owner has an authorized developer PIN through the applicable TiVo/Xperi developer contact.
- [ ] Do not post or commit the PIN, credentials, private URLs, or account details.
- [ ] Confirm whether the TV can open a simple test URL through URL Loader.
- [ ] Record the result and any exact on-screen error, with secrets removed.

TiVo's official debugging guide describes URL Loader as a way to open a web app by URL and states that its PIN is obtained through a Technical Account Manager. Chrome DevTools requires a device debug certificate. These access mechanisms must not be assumed to be available on every retail TV:
- https://developers.tivo.com/smart-tv/debugging

If URL Loader is absent or a PIN/certificate is unavailable, mark F01 **BLOCKED** and investigate the authorized route. Do not attempt firmware modification, sideloading, service-menu changes, or bypasses.

## 3. First on-device smoke test

After the authorized launch route is established, use the first successful test-page launch to complete F01 and proceed to runtime/shell checks:

- [ ] Serve the current MarenTV production build from a reachable local development host on the same network.
- [ ] Open the exact build URL on the TV using the authorized route.
- [ ] Record whether the page loads, first-render time (rough measurement), viewport size, and any visible layout defects.
- [ ] Record the User-Agent using the documented URL Loader User Agent Info option or an approved diagnostic page.
- [ ] Verify initial focus visibility.
- [ ] Press Up, Down, Left, Right, OK/Enter, and Back/Return; record observed key values and behavior.
- [ ] Verify focus remains visible after navigation and is restored when returning to a view.
- [ ] Repeat after leaving and reopening the app.

Do not add vendor-specific key aliases to MarenTV until the actual event values have been observed and documented. TiVo's input guide documents standardized TiVo key constants, but the target model and event delivery still need to be verified on this unit:
- https://developers.tivo.com/smart-tv/input-handling

## 4. Runtime and media feasibility

Only after the app can be opened on the TV:

- [ ] Record User-Agent and browser/runtime details.
- [ ] Probe Fetch, localStorage, IndexedDB, Web Worker, MediaSource, and HTMLMediaElement presence.
- [ ] Distinguish API presence from successful behavior.
- [ ] Test storage write/read/clear with synthetic non-sensitive data.
- [ ] Test only authorized, known media fixtures; record container, video/audio codecs, playback result, seek, and teardown behavior.
- [ ] Do not use personal IPTV credentials or private provider URLs in test logs or screenshots.

TiVo's public device specifications describe several hardware tiers and explicitly note that media capabilities can vary by device. Do not apply a generic TiVo specification to this Hi-Level TV:
- https://developers.tivo.com/smart-tv/device-specifications
- https://developers.tivo.com/smart-tv/tivo-os-browser-overview

## 5. Evidence record

Copy this template for each test:

| Field | Value |
|---|---|
| Test ID | F01–F14 |
| Date/time | |
| TV model | |
| Firmware / software | |
| OS confirmed | |
| Test build / commit | |
| Steps performed | |
| Observed result | |
| Console/network errors (redacted) | |
| Result | NOT TESTED / PASS / FAIL / BLOCKED |
| Follow-up | |

A test is PASS only when the listed pass condition is observed on the actual target TV. Desktop CI, screenshots of another model, and API-presence checks are not device evidence.

## 6. Remote photo observation and proposed controls (F10)

The owner supplied a clear Hi-Level-branded remote photo on 12 December 2026. The remote has a TiVo-logo Home key, Settings gear, D-pad and OK, separate BACK and EXIT, numeric keypad 0–9, P+/P−, INFO, transport controls (rewind, stop, fast-forward, record, play, pause), red/green/yellow/blue keys, volume/mute, source and dedicated app shortcuts. The exact remote model code is not visible. This is a visual inventory, not an event capture. The raw photo is not stored in the repository.

| Physical control | Proposed MarenTV behavior (not implemented or verified by this observation) |
|---|---|
| D-pad | Directional navigation |
| OK | Select / confirm |
| BACK | Return to previous view |
| EXIT | Exit only if the authorized runtime supports it |
| P+/P− | Channel switching (later milestone) |
| 0–9 | Channel-number input (later milestone) |
| INFO | Stream information (later milestone) |
| Play / pause / stop; rewind / fast-forward | Media controls where supported (later milestone) |
| Red / green / yellow / blue | Favorites / categories / search / EPG (proposed later UX, not approved implementation) |

System keys and app shortcuts may be intercepted by the TV. Do not assume any key is delivered to JavaScript. Capture actual key, code, legacy keyCode if available, repeat and event type on the approved diagnostic page; document focus and system interception behavior. No new default mappings are authorized by this observation. F10 remains NOT TESTED.

## 7. Immediate next action (resume after pause)

The owner requested a pause on 12 December 2026. On resumption, request the software/firmware version from the TV Settings > About / System Information screen and check All Apps for URL Loader using the TiVo Home key. Do not ask again for the confirmed model or remote photo. Confirm the approved developer route, then prepare the smallest diagnostic page and run F01/F02/F10; record actual evidence before marking results. Never send a developer PIN or provider credentials. See [HANDOFF.md](./HANDOFF.md).
