# TMA Portfolio Suite

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/tma-portfolio-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/tma-portfolio-suite/actions/workflows/ci.yml)

Bilingual Telegram Mini App suite combining seven interactive client-side utilities (Meditation, Weather, Crypto, Language, Real Estate, Quiz, P2P Swap) with Telegram WebApp SDK integration.

## Highlights

- **Mobile & TMA ready** — respects `env(safe-area-inset-*)` and Telegram `setHeaderColor`/`setBackgroundColor`.
- **Bilingual EN/UK** — persisted in `localStorage` with automatic fallback to `en`.
- **Light-first theme** — light default with dark mode toggle and `prefers-reduced-motion` support.
- **Unit tested** — 10 tests in `tests/tma.test.mjs` via `node --test`.

---

## Architecture

```mermaid
flowchart LR
    TG[Telegram WebApp SDK] --> APP[app.js Router & i18n]
    APP --> MODS[7 Mini-App Modules]
    APP --> LS[(localStorage)]
```

## Project layout

```text
404.html
app.js
assets/ (demo.gif, demo.mp4)
index.html
package.json
styles.css
tests/ (tma.test.mjs)
vercel.json
```

## Quick start

```bash
npx serve .
```

## Testing

```bash
node --test tests/*.test.mjs
```

## License

[MIT](LICENSE)
