# MarenTV

A TiVo OS–targeted IPTV application built with TypeScript and HTML5.

> The repository currently contains the development foundation only. IPTV features and the M0 device-feasibility prototype are intentionally out of scope until explicitly approved.

## Status

- Project scaffold: in progress
- Platform: TiVo OS (Vewd/Chromium-based runtime; target-device compatibility must be verified)
- Stack: TypeScript, Vite, Vitest
- Architecture: platform-independent core with browser and TiVo adapters

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Development

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

## Project structure

```text
src/
  app/          Application composition and bootstrap
  core/         Platform-independent primitives
  domain/       Domain contracts and models
  data/         Data-source and storage adapters (scaffold only)
  player/       Playback abstraction (no implementation yet)
  platform/
    browser/    Browser runtime adapter
    tivo/       TiVo-specific capability boundary
  ui/           TV-first UI shell and focus/navigation foundation
  styles/       Global styles and design tokens
tests/          Unit and contract tests
```

## Scope and guardrails

- PopTV is a behavioral and domain reference; Android/Kotlin code is not copied or ported verbatim.
- No IPTV playlists, provider credentials, streams, proxy, EPG, TMDB integration, or playback implementation are included in this scaffold.
- M0 feasibility work on a physical TiVo device is a separate, approval-gated phase.
- Never commit real provider URLs, credentials, tokens, or personal playlist data.

## License

License to be determined before public distribution.
