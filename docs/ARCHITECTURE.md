# MarenTV architecture

- Standalone TypeScript/HTML5 application; Android/Kotlin UI is not ported.
- Domain logic stays independent from browser and TiVo APIs.
- Device-specific behavior is isolated behind platform adapters.
- Playback remains an unimplemented future abstraction; codec/container support is not assumed.
- Validate against the actual target TV before making compatibility claims.

## Layers

`app/` composition; `core/` pure utilities; `domain/` models and use cases; `data/` future data adapters; `player/` future playback boundary; `platform/browser/` browser adapter; `platform/tivo/` TiVo adapter; `ui/` TV-first UI and focus navigation; `tests/` contracts.

## Scope

Scaffold only. No playlists, Xtream, EPG, TMDB, playback, proxy, credential persistence, or M0 device feasibility work.

The ES2017 Vite target is a starting point, not proof of TiVo compatibility. Confirm the target TiVo OS/Vewd browser version and supported APIs before choosing final media libraries.