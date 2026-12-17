# TMA Portfolio Suite

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/tma-portfolio-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/tma-portfolio-suite/actions/workflows/ci.yml)

Двомовний набір із семи інтерактивних Telegram Mini Apps (Медитація, Погода, Крипто, Мова, Нерухомість, Квіз, P2P-обмін) з інтеграцією Telegram WebApp SDK.

## Ключові особливості

- **Адаптація під Telegram Mini Apps** — враховує `env(safe-area-inset-*)` та кольори заголовка Telegram.
- **Двомовність EN/UK** — збереження вибору в `localStorage` з автоматичним переходом на `en`.
- **Світла тема за замовчуванням** — перемикач темної теми та підтримка `prefers-reduced-motion`.
- **Тести Node.js** — 10 тестів у `tests/tma.test.mjs` через `node --test`.

---

## Архітектура

```mermaid
flowchart LR
    TG[Telegram WebApp SDK] --> APP[app.js Роутер і i18n]
    APP --> MODS[7 модулів Mini Apps]
    APP --> LS[(localStorage)]
```

## Структура проєкту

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

## Швидкий старт

```bash
npx serve .
```

## Тестування

```bash
node --test tests/*.test.mjs
```

## Ліцензія

[MIT](LICENSE)
