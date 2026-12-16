# TMA Portfolio Suite

[English](README.md) · [Українська](README.uk.md)

[![Telegram WebApp](https://img.shields.io/badge/Telegram-WebApp_SDK_v7+-24A1DE?style=flat-square&logo=telegram&logoColor=white)](https://core.telegram.org/bots/webapps)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)

A suite of 7 Telegram Mini Apps built with vanilla ES modules, Web Audio API, Telegram Haptic Feedback, light-first monochrome theming with dark mode toggle, and bilingual English (`en`) / Ukrainian (`uk`) localization.

Portfolio: [prosefy.me](https://prosefy.me/)

---

## Feature Demo

<p align="center">
  <img src="assets/demo.gif" alt="TMA Portfolio Suite Feature Demo" width="840" />
</p>
<p align="center">
  <sub><a href="assets/demo.mp4">Download 1080p60 MP4</a></sub>
</p>

---

## The 7 Mini Apps

| # | Application | Route | Key Features |
|---|---|---|---|
| **01** | **MindFlow (Meditation)** | `/?app=meditation` | Circular breathing timer (`4-7-8`, `Box`, `Relax`), Web Audio API ambient noise generator (Rain, Fire, Forest, Night ocean), singing bowl chimes, and `localStorage` session stats. |
| **02** | **SkyPulse (Weather)** | `/?app=weather` | Live Open-Meteo geocoding & forecast API with deterministic offline fallback, 24-hour horizontal strip, 7-day outlook, and city preset chips. |
| **03** | **Crypto Pulse (Markets)** | `/?app=crypto` | Live Binance 24h ticker (BTC, ETH, TON, SOL, BNB) with SVG sparklines, bidirectional Crypto ↔ Fiat (`USD`/`EUR`/`UAH`/`GBP`) converter, and portfolio allocation chart. |
| **04** | **LexiFlow (Language)** | `/?app=language` | Swipeable flashcards with Web Speech API pronunciation, daily goal progress ring, and bilingual mini-test with instant feedback. |
| **05** | **Apex Living (Real Estate)** | `/?app=real-estate` | Curated property gallery with image carousel, Buy/Rent/Bedrooms/Price filters, interactive mortgage & rental yield calculator, and `Telegram.WebApp.sendData()` booking. |
| **06** | **MindSprint (Quiz)** | `/?app=quiz` | 15-second timed Telegram Mini App quiz in English and Ukrainian, score tracker, accuracy orb, and confetti celebration. |
| **07** | **NexusSwap (P2P)** | `/?app=p2p` | Buy/Sell P2P order book with payment method filters (`Monobank`, `Privat24`, `Revolut`, `Wise`), demo wallet with faucet, and 3-step escrow trade modal. |

---

## Design System & Architecture

- **Light-First Monochrome + Dark Toggle**: Defaults to a high-contrast light surface palette (`#fafafa` / `#ffffff`) with instant switching to Obsidian Dark (`#09090b`), persisted in `localStorage` (`tma-theme`) and synchronized with Telegram `setHeaderColor` / `setBackgroundColor`.
- **First-Launch Welcome Splash**: Displays `Welcome` (EN) or `Вітаю` (UK) once (`tma-welcomed` in `localStorage`) and can be dismissed immediately via click, tap, or `Escape`.
- **Telegram Native UX & Safe Areas**: Full `env(safe-area-inset-*)` padding across topbar, shell, modal sheets, and bottom dock, `Telegram.WebApp.expand()`, `BackButton`, `HapticFeedback`, and `@media (prefers-reduced-motion: reduce)` support.
- **Bilingual Localization**: English (`en`, default) and Ukrainian (`uk`) persisted in `localStorage` (`tma-lang`) with automatic fallback to `en` (normalizing legacy `ua` to `uk`).
- **Universal Routing**: Supports pathname routing (`/meditation`), query routing (`/?app=meditation`), hash routing (`/#/meditation`), and GitHub Pages SPA fallback (`404.html`).

---

## Local Development & Verification

### Static preview

```bash
python3 -m http.server 8000
# or using Vite:
npm install
npm run dev
```

### Syntax check & tests

```bash
node --check app.js
node --test
```

CI runs `node --check app.js` and `node --test` automatically on every `push` and `pull_request` via [ci.yml](.github/workflows/ci.yml).

---

## Deployment & Bot Setup

### Deploy to GitHub Pages (Static)

Push this repository to GitHub and enable Pages under **Settings → Pages → Source: Deploy from branch `main` / `root`**. Both `index.html` and `404.html` share the same entry shell for SPA routing.

### Deploy to Vercel

```bash
npm install
npx vercel --prod
```

### Connect to Telegram Bot (@BotFather)

1. Open `@BotFather` in Telegram.
2. Send `/mybots` → select your bot → **Bot Settings** → **Menu Button** → **Configure menu button**.
3. Provide your HTTPS Mini App URL (e.g. `https://txltedxgod.github.io/tma-portfolio-suite/`).
4. Set the button label (e.g. `Open App`).

---

## License

[MIT](LICENSE)
