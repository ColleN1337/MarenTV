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
- [ ] Remote-control model or a clear photo of the remote (avoid including personal information).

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

After F01 is confirmed and an authorized route exists:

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

## 6. Immediate next action

Provide the exact model code from the rear label (or a photo of that label with serial number and barcode covered) and the software version shown in Settings > About. Once confirmed, we can select the correct TiVo OS test path and prepare the smallest device diagnostic build. Never send a developer PIN or provider credentials.
