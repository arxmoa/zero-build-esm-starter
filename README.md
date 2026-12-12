# Zero-Build ESM Starter

Zero-Build native ES Modules web app starter designed for AI/MCP agent collaboration and automated GitHub Pages deployment.

## Key Design Guardrails
- **300-Line File Budget:** Keeps individual source/style files compact so full-file agent edits stay reliable and reviewable.
- **Pure Core Logic (`src/core/`):** Zero `window`/`document` dependencies so `node --test` can verify rules directly.
- **Automated PWA Assets (`assets/icon.svg` + `pages.yml`):** Stores only vector `icon.svg` in Git; GitHub Actions generates `icon-192.png`, `icon-512.png`, and `icon-maskable-512.png` and injects the commit SHA into `sw.js` at deploy time.
- **Static Integrity Guard (`scripts/verify.mjs` + `ci.yml`):** Checks JS syntax (`node --check`), `node --test` unit tests, `sw.js` precache file existence, HTML/JS DOM ID alignment, and line limits.

## Local Verification
```bash
node --check src/**/*.js sw.js scripts/verify.mjs
node --test tests/*.test.mjs
node scripts/verify.mjs
```

## GitHub Pages Setup
1. Open repository **Settings -> Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` (or merge a PR) to trigger `.github/workflows/pages.yml`.
