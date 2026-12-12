# Contributing

Use Node.js 20.19+, 22.13+, or 24+, then run:

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

Keep platform APIs out of domain logic. Use DOM creation and `textContent` for content; do not inject remote playlist/EPG data through `innerHTML`.

Diagnostics must use fixed diagnostic codes/messages. Never pass raw exception objects, stack traces, provider URLs, credentials, tokens, or response payloads to the logger.

Remote-key mappings must be based on observed target-device events. Do not add assumed vendor key codes to the defaults.

Never commit provider credentials, private playlist URLs, tokens, or personal data. M0 device feasibility and IPTV/provider/playback milestones remain separately gated in `ROADMAP.md`.
