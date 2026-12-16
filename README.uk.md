# TMA Portfolio Suite

[English](README.md) · [Українська](README.uk.md)

[![Telegram WebApp](https://img.shields.io/badge/Telegram-WebApp_SDK_v7+-24A1DE?style=flat-square&logo=telegram&logoColor=white)](https://core.telegram.org/bots/webapps)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)

Набір із 7 Telegram Mini Apps на базі чистих ES-модулів, Web Audio API, Telegram Haptic Feedback, світлої монохромної теми за замовчуванням із перемикачем на темну та двомовного інтерфейсу англійською (`en`) й українською (`uk`).

Портфоліо: [prosefy.me](https://prosefy.me/)

---

## Демо можливостей

<p align="center">
  <img src="assets/demo.gif" alt="Демо TMA Portfolio Suite" width="840" />
</p>
<p align="center">
  <sub><a href="assets/demo.mp4">Завантажити 1080p60 MP4</a></sub>
</p>

---

## 7 мінізастосунків у складі

| # | Застосунок | Маршрут | Основні можливості |
|---|---|---|---|
| **01** | **MindFlow (Медитація)** | `/?app=meditation` | Круговий таймер дихання (`4-7-8`, `Box`, `Relax`), синтез фонових звуків через Web Audio API (дощ, багаття, ліс, нічний океан), звукові сигнали та статистика сесій у `localStorage`. |
| **02** | **SkyPulse (Погода)** | `/?app=weather` | Живий пошук міст і прогноз через Open-Meteo API з офлайн-резервом, погодинна стрічка на 24 години, прогноз на 7 днів і швидкі пресети міст. |
| **03** | **Crypto Pulse (Крипто)** | `/?app=crypto` | Живі котирування Binance 24h (BTC, ETH, TON, SOL, BNB) із SVG-спарклайнами, двосторонній конвертер Crypto ↔ Fiat (`USD`/`EUR`/`UAH`/`GBP`) і діаграма портфеля. |
| **04** | **LexiFlow (Слова)** | `/?app=language` | Свайп-картки слів з озвученням через Web Speech API, кільце щоденної цілі та двомовний мінітест із миттєвим відгуком. |
| **05** | **Apex Living (Нерухомість)** | `/?app=real-estate` | Каталог об’єктів із галереєю фото, фільтрами (купівля/оренда, спальні, ціна), інтерактивним іпотечним калькулятором та записом через `Telegram.WebApp.sendData()`. |
| **06** | **MindSprint (Квіз)** | `/?app=quiz` | 15-секундна вікторина про Telegram Mini Apps англійською та українською, підрахунок точності й конфеті-анімація результату. |
| **07** | **NexusSwap (P2P)** | `/?app=p2p` | Книга ордерів купівлі/продажу з фільтрами методів оплати (`Monobank`, `Privat24`, `Revolut`, `Wise`), демо-гаманцем із краном і 3-кроковою модалкою escrow-угоди. |

---

## Дизайн-система та архітектура

- **Світла тема за замовчуванням + темний режим**: Базова висококонтрастна світла палітра (`#fafafa` / `#ffffff`) з перемиканням у темну тему Obsidian (`#09090b`), збереженням у `localStorage` (`tma-theme`) та синхронізацією кольорів Telegram (`setHeaderColor`, `setBackgroundColor`).
- **Екран привітання (Welcome / Вітаю)**: Показується при першому запуску (`tma-welcomed` у `localStorage`) і миттєво пропускається кліком, дотиком або клавішею `Escape`.
- **Мобільний Telegram UX та безпечні відступи**: Підтримка `env(safe-area-inset-*)` для верхньої панелі, нижнього доку, модальних вікон і основного контейнера, `Telegram.WebApp.expand()`, `BackButton`, `HapticFeedback` і `@media (prefers-reduced-motion: reduce)`.
- **Двомовна локалізація**: Англійська (`en`, за замовчуванням) та українська (`uk`) зі збереженням у `localStorage` (`tma-lang`) і резервним переходом на `en` (включно з нормалізацією старого коду `ua` у `uk`).
- **Універсальний роутинг**: Підтримка шляхів (`/meditation`), query-параметрів (`/?app=meditation`), hash-маршрутів (`/#/meditation`) і SPA-фолбеку GitHub Pages (`404.html`).

---

## Локальний запуск і перевірка

### Статичний сервер або Vite

```bash
python3 -m http.server 8000
# або через Vite:
npm install
npm run dev
```

### Перевірка синтаксису й тести

```bash
node --check app.js
node --test
```

CI автоматично виконує `node --check app.js` і `node --test` при кожному `push` та `pull_request` через [ci.yml](.github/workflows/ci.yml).

---

## Деплой та підключення до бота

### GitHub Pages (Static)

Увімкніть GitHub Pages у **Settings → Pages → Source: Deploy from branch `main` / `root`**. Файли `index.html` і `404.html` ідентичні, щоб SPA-маршрути коректно відкривалися після перезавантаження.

### Vercel

```bash
npm install
npx vercel --prod
```

### Підключення до Telegram-бота (@BotFather)

1. Відкрийте `@BotFather` у Telegram.
2. Надішліть `/mybots` → оберіть бота → **Bot Settings** → **Menu Button** → **Configure menu button**.
3. Вкажіть HTTPS-адресу вашого Mini App (наприклад, `https://txltedxgod.github.io/tma-portfolio-suite/`).
4. Задайте текст кнопки (наприклад, `Open App`).

---

## Ліцензія

[MIT](LICENSE)
