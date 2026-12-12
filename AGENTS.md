# AGENTS.md — MarenTV repository instructions

These instructions apply to all work in this repository unless a more specific instruction file in a subdirectory adds constraints.

## 1. Read before changing code

Before implementing a task, read the relevant parts of:

- `README.md` for the product, stack, and current repository baseline.
- `ROADMAP.md` for milestone scope, decision gates, status, and outstanding evidence.
- `docs/ARCHITECTURE.md` for module boundaries and platform constraints.
- `CONTRIBUTING.md` for repository conventions and security rules.

Treat these documents as the source of truth. If implementation and documentation disagree, inspect the code and test evidence, then update the inaccurate documentation as part of the change.

## 2. Current project status and scope control

- MarenTV is a standalone TypeScript/HTML5 application targeting TiVo OS.
- The current milestones are **M0 — IN PROGRESS** and **M1 — IN PROGRESS**.
- **M0 feasibility has not passed.** The Hi-Level 40HRT900 target model and physical remote layout are documented; firmware, authorized launch access, runtime and all hardware execution tests remain unverified. Desktop builds and CI results are not evidence of TiVo device compatibility.
- For the paused development session and precise resumption point, read `docs/HANDOFF.md` before continuing. The owner requested a pause on 12 December 2026 and intends to resume with Codex; do not treat this handoff as authorization to expand scope.
- The project owner authorized limited-scope M1 foundation work on 12 December 2026. That authorization is not an M0 GO decision.
- Do not start M2 provider/data integration, M3 playback, credential persistence, helper services, or other work beyond the currently authorized scope without explicit project-owner approval and any required roadmap decision gate.
- Do not mark a milestone DONE, report a capability as supported, or describe a device test as passed unless its documented exit criteria and evidence exist.
- Keep unperformed physical-device checks explicitly marked **NOT TESTED**. Never infer a successful result.

When a request appears to cross a milestone boundary, do not silently expand scope. Explain the dependency and seek explicit approval before implementing it.

## 3. Platform and product constraints

- TiVo OS is the initial target. Desktop browsers are for development and automated testing only.
- The application is a web application, not an Android application. Do not port Android/Kotlin infrastructure from the PopTV reference project.
- PopTV may be used as a behavioral, UX, algorithm, and test-case reference. Keep it a separate project; do not add it as a runtime dependency or copy platform-specific implementation blindly.
- Do not introduce support commitments for Tizen, webOS, or other platforms unless the project owner changes the product scope.
- A successful Vite build, browser test, or API-presence check does not prove compatibility with a physical TiVo TV, its firmware, or its browser runtime.

## 4. Architecture and module boundaries

Preserve the existing separation of concerns:

- `src/app/`: application composition, startup, lifecycle, and error boundary.
- `src/core/`: platform-independent utilities and safe diagnostic contracts.
- `src/domain/`: platform-independent models, rules, and use cases.
- `src/data/`: future external-data and persistence adapters; do not add provider integration before it is authorized.
- `src/player/`: future playback abstraction; do not implement playback before its milestone is authorized.
- `src/platform/`: runtime detection and browser/TiVo-specific adapters.
- `src/ui/`: presentation and interaction.
- `src/ui/focus/`: remote-key normalization and focus management.
- `src/ui/navigation/`: view history and focus restoration.
- `src/styles/`: shared design tokens and application styles.
- `tests/`: automated unit, DOM-contract, and integration tests.

Rules:

1. Keep domain logic independent of the DOM, browser storage, network APIs, and TiVo-specific APIs.
2. Isolate platform-specific behavior behind explicit adapters or boundaries; do not scatter platform checks throughout the UI or domain.
3. Prefer small, typed interfaces and explicit dependencies over hidden global state.
4. Keep application startup and teardown deterministic. Remove event listeners and other resources when their owner is disposed.
5. Keep focus behavior predictable for TV use: visible focus, sensible directional movement, view-to-view focus restoration, and no accidental interception of text-entry controls.
6. Use semantic HTML and accessible names/states where applicable. Preserve the existing TV-first visual language and shared CSS tokens.

## 5. Remote control and device evidence

- The default remote-key mapping must remain limited to known standard DOM key values.
- Do not invent or assume TiVo/vendor-specific numeric key codes, media-key behavior, or Back-key aliases.
- Add vendor-specific mappings only when the actual target remote has been tested and the observed event values are documented.
- Keep unverified key mappings injectable/configurable rather than enabling speculative defaults.
- Record the target TV model, firmware, runtime, test steps, and observed result when device evidence becomes available.
- Until then, physical-device launch, focus, remote navigation, runtime compatibility, and media behavior remain **NOT TESTED**.

## 6. Capability detection and media support

- Platform capability detection reports whether an API is present; it does not establish that the API is usable, performant, permitted, or compatible on the target device.
- Do not infer HLS, DASH, MPEG-TS, container, codec, audio, subtitle, seeking, or DRM support from the presence of `MediaSource`, `HTMLMediaElement`, or another browser API.
- Do not infer storage quota, durability, eviction behavior, CORS behavior, or worker reliability from API presence alone.
- Make capability claims only from reproducible tests on the declared target device/runtime, and document the evidence and limitations.

## 7. Security, untrusted data, and diagnostics

Treat all remote content and external input as untrusted, including playlist names, EPG text, metadata, URLs, and API responses.

- Render remote text through safe DOM APIs such as `textContent`; do not inject remote content using `innerHTML` or equivalent HTML-string execution paths.
- Validate and normalize external input at the boundary. Use typed models for data that crosses module boundaries.
- Never commit real provider credentials, private playlist URLs, access tokens, personal playlist data, or other secrets. Use synthetic or explicitly authorized sanitized fixtures.
- Never log credentials, tokens, full sensitive URLs, provider response bodies, raw exception objects, or stack traces.
- Keep diagnostics on the fixed diagnostic-code/message contract. Do not add arbitrary exception messages or provider payloads to diagnostics.
- Do not introduce telemetry, third-party scripts, a proxy, backend service, or credential persistence without explicit approval and a documented security review.
- Avoid exposing sensitive data in query strings, error UI, screenshots, test snapshots, or CI output.

## 8. TypeScript, implementation, and dependency practices

- Preserve strict TypeScript settings and resolve type errors rather than suppressing them.
- Avoid `any`, non-null assertions, broad type casts, and `@ts-ignore` unless there is a documented, narrowly scoped reason.
- Keep functions and modules focused. Prefer explicit return types for exported APIs and clear names for platform or domain concepts.
- Handle expected failures explicitly; do not swallow errors or expose raw internal errors to users.
- Keep dependencies minimal. Add or update a dependency only when it is justified by the task, compatible with the supported Node/toolchain, and reflected in the appropriate project files.
- Do not make unrelated formatting, refactoring, or dependency changes while implementing a focused task.

## 9. Required validation

Use a supported Node.js version from the repository requirements (20.19+, 22.13+, or 24+) and npm 10+.

Install dependencies when needed:

```bash
npm install
```

Before considering a code change complete, run:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

The build script also runs lint and typecheck. Run the explicit commands above when reporting each validation result separately.

- Add or update tests for changed behavior, edge cases, and regressions.
- Keep tests deterministic and independent of real provider credentials, private endpoints, or physical hardware.
- Do not weaken lint, TypeScript, or test configuration merely to make a change pass.
- Report the actual command results. Do not claim checks passed if they were not run.
- CI success validates the tested code paths only; it does not replace the M0 device feasibility work or physical TiVo acceptance.

## 10. Documentation and roadmap maintenance

- Update `README.md`, `docs/ARCHITECTURE.md`, `CONTRIBUTING.md`, or `ROADMAP.md` when a change materially affects documented behavior, architecture, setup, scope, risks, or evidence.
- Keep roadmap status and validation links accurate. Distinguish automated desktop evidence from target-device evidence.
- Record new constraints and decisions in the roadmap rather than relying on chat history.
- Do not remove open risks or mark NOT TESTED items as complete without corresponding evidence.
- Keep documentation factual, concise, and consistent with the code.

## 11. Git and change hygiene

- Make the smallest coherent change that satisfies the task.
- Inspect the current branch and working tree before making changes. Do not overwrite unrelated work.
- Follow the branch, review, and commit destination explicitly requested by the project owner; do not assume that a task authorizes a direct push to `main`.
- Use clear, imperative commit messages. Conventional-style prefixes such as `feat:`, `fix:`, `test:`, `docs:`, and `chore:` are preferred when appropriate.
- In the final report, summarize the files/behavior changed, the commit reference, validation actually performed, and any remaining limitations.

## 12. Definition of done

A task is complete only when:

1. The requested behavior is implemented within the authorized milestone scope.
2. Relevant tests and required quality checks pass, or any blocker is clearly reported.
3. Security and architecture constraints above are preserved.
4. Documentation and roadmap status reflect the actual implementation and evidence.
5. No unsupported TiVo compatibility, provider, playback, or release claim is made.
