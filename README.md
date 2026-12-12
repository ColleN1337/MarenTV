# MarenTV

A TiVo OS–targeted IPTV application built with TypeScript and HTML5.

> The repository is currently implementing the M1 application foundation. IPTV provider integrations and playback are intentionally not part of M1.

## Status

- **Current milestone:** M1 — web application foundation, test infrastructure, focus and navigation.
- **M0 device feasibility:** physical-device verification remains open. The feasibility report is an architecture assessment, not proof of runtime compatibility.
- **Target platform:** TiVo OS (Vewd/Chromium-based runtime; target-device compatibility must be verified).
- **Stack:** TypeScript, Vite, Vitest and jsdom.
- **Architecture direction:** platform-independent application code with a narrow boundary for future browser/TiVo-specific behavior.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Development

~~~bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
~~~

The development server is available on the host's network interface. Use a browser first for iteration; a desktop browser run does **not** establish TiVo OS compatibility.

## M1 foundation

- TV-first application shell with responsive layout and visible focus styling.
- D-pad/arrow navigation, Enter/OK activation and Back/Esc handling.
- Geometric focus movement with explicit row/group fallback for deterministic navigation.
- Unit and DOM integration tests using Vitest and jsdom.
- GitHub Actions checks for typecheck, test and production build.

## Project structure

~~~text
src/
  app/          Application composition and bootstrap
  core/         Platform-independent primitives (added as needed)
  domain/       Domain contracts and models (future milestones)
  data/         Data-source and storage adapters (future milestones)
  player/       Playback abstraction (future milestones)
  platform/     Browser and TiVo capability boundaries (future milestones)
  ui/
    focus/      Remote-key normalization and focus navigation
    shell/      TV-first application shell
  styles/       Global styles and design tokens
tests/          Unit and DOM contract tests
~~~

## Scope and guardrails

- PopTV is a behavioral and domain reference; Android/Kotlin code is not copied or ported verbatim.
- M1 does not include IPTV playlists, provider credentials, streams, proxy, EPG, TMDB integration, persistent account storage or video playback.
- M0 physical-device feasibility remains a separate validation gate. Do not claim TiVo compatibility from desktop-browser tests.
- Never commit real provider URLs, credentials, tokens or personal playlist data.
- License to be determined before public distribution.

See [ROADMAP.md](./ROADMAP.md) for milestone scope and acceptance criteria.
