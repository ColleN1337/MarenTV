# MarenTV

A standalone TypeScript/HTML5 IPTV application targeting TiVo OS.

## Status

- **Current milestones:** M0 feasibility (**IN PROGRESS**) and M1 foundation (**IN PROGRESS**).
- **Device access:** Owner has a Hi-Level 40HRT900 (TiVo-powered model). A clear remote photo has been inspected; firmware, actual running runtime, authorized launch route and hardware test results are pending. No hardware execution test has passed.
- **Target platform:** TiVo OS. A desktop browser is used for development and automated tests only.
- **Stack:** TypeScript, Vite, ESLint, Vitest, jsdom.
- **Reference project:** [bugrakoc/PopTV](https://github.com/bugrakoc/PopTV), used as a behavioral reference only.

## Requirements

- Node.js 20.19+, 22.13+, or 24+
- npm 10+

## Development

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

The Vite server listens on `0.0.0.0`. A successful desktop build does **not** prove TiVo OS compatibility.

## M1 foundation

- Application composition root and explicit platform boundary.
- Runtime/API-presence detection for Fetch, localStorage, IndexedDB, MediaSource, Web Worker, and Pointer Events.
- TV-first shell with visible focus styling.
- Standard DOM D-pad, OK/Enter, and Back/Esc mapping. Vendor-specific numeric key codes are injectable and remain unconfigured until tested on the target remote.
- Focus groups/rows, directional movement, view history, and focus restoration.
- Retryable error boundary and fixed-code diagnostics that do not log raw exceptions or sensitive URLs.
- ESLint, strict TypeScript, Vitest/jsdom tests, and GitHub Actions checks.

The Live TV and Film & Series sections are navigation placeholders only. They do not load playlists or play media.

## Project structure

```text
src/
  app/          Composition root, error boundary and lifecycle
  core/         Safe diagnostics contracts
  domain/       Future platform-independent domain rules
  data/         Future M3U/Xtream/EPG adapters
  player/       Future playback boundary
  platform/     Runtime detection and future TiVo/browser adapters
  ui/
    focus/      Remote-key normalization and focus management
    navigation/ View history and focus restoration
  styles/       TV-first design tokens and styles
tests/          Platform, focus, navigation, diagnostics and bootstrap tests
docs/           Architecture decisions
```

## Scope and guardrails

- M1 foundation work is explicitly authorized; this does not mean M0 passed.
- No IPTV provider integration, playlists, credentials, proxy, EPG, TMDB, persistent storage policy, or playback is implemented.
- API presence is not proof of media-format or hardware support.
- Physical-device tests that have not been run must remain NOT TESTED.
- Never commit real provider URLs, credentials, tokens, or personal playlist data.
- License to be determined before public distribution.

See [ROADMAP.md](./ROADMAP.md) for milestones, decision gates, and current evidence. The first hardware-validation checklist is [docs/M0-DEVICE-TEST-PLAN.md](./docs/M0-DEVICE-TEST-PLAN.md).

## Resume development

Development was paused at the owner's request on 12 December 2026. Read [AGENTS.md](./AGENTS.md), [the Codex handoff](./docs/HANDOFF.md), and the roadmap before resuming. The original [technical feasibility report](./docs/PopTV_TiVo_OS_Teknik_Fizibilite_Raporu_2026-12-12.md) is retained as a historical baseline.
