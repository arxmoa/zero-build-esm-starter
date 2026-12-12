# REPO_MAP

Compact index of files, responsibilities, and coupled files for coding and audit agents.

| Path | Responsibility | Read Together When Changing |
|---|---|---|
| `index.html` | App shell, stylesheet imports, `<script type="module" src="./src/main.js">` | `src/main.js`, `src/ui/hud.js`, `scripts/verify.mjs` |
| `manifest.webmanifest` | PWA metadata and `192x192` / `512x512` / `maskable` icon entries | `assets/icon.svg`, `.github/workflows/pages.yml` |
| `sw.js` | Offline cache lifecycle (`__CACHE_VERSION__` replaced on deploy) | `index.html`, `src/platform/pwa.js`, `scripts/verify.mjs` |
| `assets/icon.svg` | Single source of truth for app icon (`128x128` vector) | `.github/workflows/pages.yml`, `manifest.webmanifest` |
| `styles/tokens.css` | Theme color tokens (`cream` default, `slate` dark) | `styles/layout.css`, `src/platform/storage.js` |
| `styles/layout.css` | Layout, HUD, responsive rules, `360px` guards | `index.html`, `src/ui/hud.js` |
| `src/main.js` | Entry wiring, state lifecycle, theme/reset controls | `src/core/engine.js`, `src/core/state.js`, `src/ui/hud.js`, `src/platform/storage.js` |
| `src/core/engine.js` | Pure deterministic PRNG, seed helpers, and target-sum solver | `tests/engine.test.mjs` |
| `src/core/state.js` | Pure game state transitions (seed init, target pair clear) | `src/core/engine.js`, `tests/engine.test.mjs` |
| `src/ui/hud.js` | DOM rendering and HUD updates | `index.html`, `src/core/state.js` |
| `src/platform/storage.js` | `localStorage` persistence with safe fallback | `src/main.js` |
| `src/platform/pwa.js` | Service worker registration and update notification | `sw.js`, `src/main.js` |
| `scripts/verify.mjs` | CI static guard: JS syntax, line budget, SW assets, DOM IDs | `index.html`, `sw.js`, `src/**` |
| `tests/engine.test.mjs` | Node built-in test suite for `src/core/*` | `src/core/engine.js`, `src/core/state.js` |
| `.github/workflows/ci.yml` | PR/push validation workflow | `scripts/verify.mjs`, `tests/engine.test.mjs` |
| `.github/workflows/pages.yml` | Builds PNG icons + stamps SW version + deploys to Pages | `assets/icon.svg`, `sw.js`, `manifest.webmanifest` |
