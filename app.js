const SUPPORTED_LANGS = ['en', 'uk'];
const SUPPORTED_THEMES = ['light', 'dark'];

export const I18N = {
  en: {
    live: 'LIVE',
    liveApi: '● LIVE API',
    splashWord: 'Welcome',
    splashHint: 'Tap or press Esc to continue',
    themeDark: 'Dark',
    themeLight: 'Light',
    navMeditation: 'Breathe',
    navWeather: 'Weather',
    navCrypto: 'Crypto',
    navLanguage: 'Words',
    navEstate: 'Property',
    navQuiz: 'Quiz',
    navP2p: 'P2P',
    suite: 'PORTFOLIO SUITE',
    homeTitle: '7 mini apps. One system.',
    homeSub: 'A mobile Telegram product collection with a unified monochrome design system.',
    explore: 'Open app',
    premium: 'PREMIUM',
    curated: 'CURATED',
    meditationEyebrow: '01 · MINDFULNESS',
    weatherEyebrow: '02 · ATMOSPHERE',
    cryptoEyebrow: '03 · DIGITAL ASSETS',
    languageEyebrow: '04 · DAILY PRACTICE',
    estateEyebrow: '05 · PRIME COLLECTION',
    quizEyebrow: '06 · KNOWLEDGE SPRINT',
    p2pEyebrow: '07 · SECURE EXCHANGE',
    meditation: 'Meditation',
    meditationSub: 'Breathe deeper. Return to yourself.',
    weather: 'Weather',
    weatherSub: 'A clear forecast without visual noise.',
    crypto: 'Crypto Tracker',
    cryptoSub: 'Market, converter and portfolio in one view.',
    language: 'Language Teacher',
    languageSub: 'Learn words in short daily sessions.',
    estate: 'Real Estate',
    estateSub: 'Premium properties and instant viewing requests.',
    quiz: 'Interactive Quiz',
    quizSub: '15 seconds. Four choices. One answer.',
    p2p: 'P2P Swap',
    p2pSub: 'Fast trades with a transparent escrow flow.',
    techniques: 'Techniques',
    sounds: 'Ambient sounds',
    ambientLoop: 'Ambient loop',
    sessions: 'Sessions',
    minutes: 'Minutes',
    streak: 'Streak',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    breatheIn: 'Inhale',
    hold: 'Hold',
    breatheOut: 'Exhale',
    ready: 'Ready?',
    volume: 'Volume',
    rain: 'Rain',
    fire: 'Fire',
    forest: 'Forest',
    ocean: 'Night ocean',
    cityPlaceholder: 'Search city...',
    loadingApi: 'Loading live API...',
    weekOutlook: '7-day outlook',
    feels: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    windUnit: 'km/h',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    hourly: '24 hours',
    week: '7 days',
    demoData: 'Offline forecast',
    markets: 'Market',
    updated: 'Live real-time updates',
    converter: 'Converter',
    swapDirection: 'Swap direction',
    portfolio: 'Portfolio',
    otherAsset: 'Other',
    amount: 'Amount',
    total: 'Total',
    flashcards: 'Flashcards',
    learn: 'Learning',
    know: 'Know it',
    dailyGoal: 'Daily goal',
    learned: 'Learned',
    test: 'Daily mini test',
    choose: 'Choose the correct meaning',
    pronounce: 'Pronounce',
    speechUnsupported: 'Speech synthesis unsupported in this browser',
    swipeHint: 'SWIPE / AUDIO',
    goalReached: 'Daily goal reached! Outstanding progress.',
    filters: 'Filters',
    rent: 'Rent',
    buy: 'Buy',
    all: 'All',
    bedrooms: 'Bedrooms',
    anyPrice: 'Any price',
    noProperties: 'No matching properties',
    viewing: 'Book a viewing',
    perMonth: '/ month',
    perMonthShort: '/ mo',
    sent: 'Request sent to Telegram',
    mortgageCalc: 'Mortgage Calculator',
    downPayment: 'Down payment',
    interestRate: 'Interest rate',
    loanTerm: 'Term',
    monthlyPay: 'Monthly payment',
    estYield: 'Rental yield',
    years: 'yrs',
    question: 'Question',
    score: 'Score',
    again: 'Try again',
    next: 'Next',
    accuracy: 'Accuracy',
    timeUp: 'Time is up',
    resultLabel: 'RESULT',
    quizHigh: 'Mastery! Excellent Telegram Mini Apps knowledge.',
    quizMid: 'Solid performance. One more round to reach 100%?',
    quizLow: 'Keep exploring the suite and try again.',
    buyCrypto: 'Buy',
    sellCrypto: 'Sell',
    payment: 'Payment',
    merchant: 'Merchant',
    available: 'Available',
    limits: 'Limits',
    price: 'Price',
    trade: 'Trade',
    escrow: 'Secure trade',
    escrowEyebrow: 'ESCROW SECURE CONTRACT',
    escrowOnline: 'ESCROW ONLINE',
    noOffers: 'No matching offers',
    order: 'Order',
    pay: 'Payment',
    release: 'Release',
    continue: 'Continue',
    confirm: 'Confirm trade',
    protected: 'Assets stay in escrow until payment is confirmed.',
    requisitesLabel: 'IBAN / Requisites:',
    confirmTransferPrefix: 'Please confirm you transferred',
    confirmTransferTo: 'to',
    confirmSellPrefix: 'Please confirm releasing',
    confirmSellTo: 'to buyer',
    walletBalance: 'Wallet balance',
    faucet: '+ Faucet (+200 USDT)',
    faucetAdded: '+200 USDT credited to your balance!',
    insufficientUsdt: 'Insufficient USDT balance. Use the faucet to top up.',
    escrowReleasedBuy: 'Trade complete! 1,000 USDT credited to wallet.',
    escrowReleasedSell: 'Trade complete! 1,000 USDT released from wallet.',
    verifyingTx: 'Verifying on-chain transaction...',
    copyIban: 'Copy payment info',
    copied: 'Payment details copied!'
  },
  uk: {
    live: 'LIVE',
    liveApi: '● LIVE API',
    splashWord: 'Вітаю',
    splashHint: 'Торкніться або натисніть Esc, щоб продовжити',
    themeDark: 'Темна',
    themeLight: 'Світла',
    navMeditation: 'Дихання',
    navWeather: 'Погода',
    navCrypto: 'Крипто',
    navLanguage: 'Слова',
    navEstate: 'Нерухомість',
    navQuiz: 'Квіз',
    navP2p: 'P2P',
    suite: 'PORTFOLIO SUITE',
    homeTitle: '7 мініапів. Одна система.',
    homeSub: 'Колекція мобільних Telegram-продуктів із єдиною монохромною дизайн-системою.',
    explore: 'Відкрити застосунок',
    premium: 'PREMIUM',
    curated: 'ДОБІРКА',
    meditationEyebrow: '01 · УСВІДОМЛЕНІСТЬ',
    weatherEyebrow: '02 · АТМОСФЕРА',
    cryptoEyebrow: '03 · ЦИФРОВІ АКТИВИ',
    languageEyebrow: '04 · ЩОДЕННА ПРАКТИКА',
    estateEyebrow: '05 · ПРЕМІУМ-КОЛЕКЦІЯ',
    quizEyebrow: '06 · СПРИНТ ЗНАНЬ',
    p2pEyebrow: '07 · БЕЗПЕЧНИЙ ОБМІН',
    meditation: 'Медитація',
    meditationSub: 'Дихайте глибше. Повертайтеся до себе.',
    weather: 'Погода',
    weatherSub: 'Чистий прогноз без візуального шуму.',
    crypto: 'Crypto Tracker',
    cryptoSub: 'Ринок, конвертер і портфель на одному екрані.',
    language: 'Language Teacher',
    languageSub: 'Вивчайте слова короткими щоденними сесіями.',
    estate: 'Нерухомість',
    estateSub: 'Преміальні об’єкти та запис на перегляд.',
    quiz: 'Інтерактивний квіз',
    quizSub: '15 секунд. Чотири варіанти. Одна відповідь.',
    p2p: 'P2P Swap',
    p2pSub: 'Швидкі угоди зі зрозумілим escrow-сценарієм.',
    techniques: 'Техніки',
    sounds: 'Фонові звуки',
    ambientLoop: 'Фоновий цикл',
    sessions: 'Сесії',
    minutes: 'Хвилини',
    streak: 'Серія',
    start: 'Почати',
    pause: 'Пауза',
    reset: 'Скинути',
    breatheIn: 'Вдих',
    hold: 'Затримка',
    breatheOut: 'Видих',
    ready: 'Готові?',
    volume: 'Гучність',
    rain: 'Дощ',
    fire: 'Багаття',
    forest: 'Ліс',
    ocean: 'Нічний океан',
    cityPlaceholder: 'Знайти місто...',
    loadingApi: 'Завантаження прогнозу...',
    weekOutlook: 'Прогноз на 7 днів',
    feels: 'Відчувається',
    humidity: 'Вологість',
    wind: 'Вітер',
    windUnit: 'км/год',
    sunrise: 'Світанок',
    sunset: 'Захід',
    hourly: '24 години',
    week: '7 днів',
    demoData: 'Офлайн-прогноз',
    markets: 'Ринок',
    updated: 'Оновлення в реальному часі',
    converter: 'Конвертер',
    swapDirection: 'Змінити напрямок',
    portfolio: 'Портфель',
    otherAsset: 'Інше',
    amount: 'Сума',
    total: 'Усього',
    flashcards: 'Картки',
    learn: 'Вчу',
    know: 'Знаю',
    dailyGoal: 'Ціль дня',
    learned: 'Вивчено',
    test: 'Мінітест дня',
    choose: 'Оберіть правильне значення',
    pronounce: 'Вимова',
    speechUnsupported: 'Синтез мовлення не підтримується у цьому браузері',
    swipeHint: 'СВАЙП / АУДІО',
    goalReached: 'Денну ціль досягнуто! Чудовий результат.',
    filters: 'Фільтри',
    rent: 'Оренда',
    buy: 'Купівля',
    all: 'Усі',
    bedrooms: 'Спальні',
    anyPrice: 'Будь-яка ціна',
    noProperties: 'Відповідних об’єктів не знайдено',
    viewing: 'Записатися на перегляд',
    perMonth: '/ місяць',
    perMonthShort: '/ міс.',
    sent: 'Заявку надіслано в Telegram',
    mortgageCalc: 'Іпотечний калькулятор',
    downPayment: 'Перший внесок',
    interestRate: 'Ставка',
    loanTerm: 'Термін',
    monthlyPay: 'Щомісячний платіж',
    estYield: 'Дохідність оренди',
    years: 'р.',
    question: 'Питання',
    score: 'Рахунок',
    again: 'Пройти ще раз',
    next: 'Далі',
    accuracy: 'Точність',
    timeUp: 'Час вийшов',
    resultLabel: 'РЕЗУЛЬТАТ',
    quizHigh: 'Чудово! Відмінне знання Telegram Mini Apps.',
    quizMid: 'Гідний результат. Спробуєте дійти до 100%?',
    quizLow: 'Дослідіть застосунки далі та спробуйте ще раз.',
    buyCrypto: 'Купити',
    sellCrypto: 'Продати',
    payment: 'Оплата',
    merchant: 'Мерчант',
    available: 'Доступно',
    limits: 'Ліміти',
    price: 'Ціна',
    trade: 'Угода',
    escrow: 'Безпечна угода',
    escrowEyebrow: 'ЗАХИЩЕНИЙ ESCROW-КОНТРАКТ',
    escrowOnline: 'ESCROW ОНЛАЙН',
    noOffers: 'Немає відповідних ордерів',
    order: 'Ордер',
    pay: 'Оплата',
    release: 'Отримання',
    continue: 'Продовжити',
    confirm: 'Підтвердити угоду',
    protected: 'Активи захищені escrow до підтвердження оплати.',
    requisitesLabel: 'IBAN / Реквізити:',
    confirmTransferPrefix: 'Підтвердьте переказ',
    confirmTransferTo: 'для',
    confirmSellPrefix: 'Підтвердьте випуск',
    confirmSellTo: 'покупцеві',
    walletBalance: 'Баланс гаманця',
    faucet: '+ Кран (+200 USDT)',
    faucetAdded: '+200 USDT зараховано на ваш баланс!',
    insufficientUsdt: 'Недостатньо USDT на балансі. Поповніть через кран.',
    escrowReleasedBuy: 'Угоду завершено! 1,000 USDT зараховано на гаманець.',
    escrowReleasedSell: 'Угоду завершено! 1,000 USDT списано з гаманця.',
    verifyingTx: 'Перевірка транзакції в блокчейні...',
    copyIban: 'Скопіювати реквізити',
    copied: 'Реквізити скопійовано!'
  }
};

export function resolveLang(storedLang, tgLangCode) {
  let candidate = storedLang || (tgLangCode ? String(tgLangCode).slice(0, 2).toLowerCase() : '') || 'en';
  if (candidate === 'ua') candidate = 'uk';
  return SUPPORTED_LANGS.includes(candidate) ? candidate : 'en';
}

export function resolveTheme(storedTheme) {
  return SUPPORTED_THEMES.includes(storedTheme) ? storedTheme : 'light';
}

export function translate(language, key) {
  return I18N[language]?.[key] ?? I18N.en[key] ?? key;
}

export const words = [
  ['Serendipity', 'Щасливий випадок', 'A fortunate discovery by chance'],
  ['Resilient', 'Стійкий / Незламний', 'Able to withstand and recover quickly'],
  ['Vivid', 'Яскравий / Чіткий', 'Producing powerful, detailed feelings or images'],
  ['Curious', 'Допитливий', 'Eager to know or learn new things'],
  ['Thrive', 'Процвітати / Розвиватися', 'To grow, develop, and flourish vigorously'],
  ['Insight', 'Прозріння / Розуміння', 'A deep and clear understanding of a complex issue'],
  ['Luminous', 'Сяючий / Променистий', 'Emitting light or clearly understandable']
];

export const miniTestQs = [
  {
    word: 'Resilient',
    a: {
      en: ['Fragile', 'Able to recover quickly', 'Slow', 'Silent'],
      uk: ['Хиткий', 'Стійкий', 'Повільний', 'Спокійний']
    },
    ok: 1
  },
  {
    word: 'Serendipity',
    a: {
      en: ['Careful plan', 'Fortunate discovery by chance', 'Loud argument', 'Heavy burden'],
      uk: ['Чіткий план', 'Щасливий випадок', 'Гучна суперечка', 'Важкий тягар']
    },
    ok: 1
  },
  {
    word: 'Thrive',
    a: {
      en: ['Shrink quickly', 'Postpone indefinitely', 'Grow and flourish vigorously', 'Hesitate'],
      uk: ['Швидко зникати', 'Відкладати на потім', 'Процвітати й розвиватися', 'Вагатися']
    },
    ok: 2
  }
];

export const quizQs = [
  {
    q: {
      en: 'Which language stack is primarily used to build Telegram Mini Apps?',
      uk: 'Який стек найчастіше використовується для створення Telegram Mini Apps?'
    },
    a: {
      en: ['Swift & Obj-C', 'JavaScript / TypeScript', 'Flutter / Dart', 'Kotlin / Java'],
      uk: ['Swift & Obj-C', 'JavaScript / TypeScript', 'Flutter / Dart', 'Kotlin / Java']
    },
    ok: 1
  },
  {
    q: {
      en: 'Which WebApp SDK method smoothly expands a Mini App to full height?',
      uk: 'Який метод WebApp SDK розкриває Mini App на повну висоту?'
    },
    a: {
      en: ['openFullscreen()', 'maximize()', 'expand()', 'requestWindow()'],
      uk: ['openFullscreen()', 'maximize()', 'expand()', 'requestWindow()']
    },
    ok: 2
  },
  {
    q: {
      en: 'How does a Mini App send payload data back to the Telegram bot?',
      uk: 'Як Mini App надсилає дані назад у чат Telegram-бота?'
    },
    a: {
      en: ['postWebhook()', 'sendData()', 'emitMessage()', 'botReply()'],
      uk: ['postWebhook()', 'sendData()', 'emitMessage()', 'botReply()']
    },
    ok: 1
  },
  {
    q: {
      en: 'Which transport protocol is strictly required for production Mini Apps?',
      uk: 'Який транспортний протокол обов’язковий для продакшн Mini Apps?'
    },
    a: {
      en: ['HTTP/1.1', 'HTTPS (SSL/TLS)', 'WebRTC Direct', 'FTP'],
      uk: ['HTTP/1.1', 'HTTPS (SSL/TLS)', 'WebRTC Direct', 'FTP']
    },
    ok: 1
  },
  {
    q: {
      en: 'Which WebApp SDK controller manages the native Telegram back button?',
      uk: 'Який контролер у WebApp SDK відповідає за нативну кнопку «Назад»?'
    },
    a: {
      en: ['BackButton', 'NavReturn', 'HistoryBack', 'DismissPill'],
      uk: ['BackButton', 'NavReturn', 'HistoryBack', 'DismissPill']
    },
    ok: 0
  }
];

export const coins = [
  { s: 'BTC', n: 'Bitcoin', p: 68420.12, c: 2.84, color: '#ffffff', pts: [7, 9, 8, 12, 11, 15, 14, 19, 18, 22] },
  { s: 'ETH', n: 'Ethereum', p: 3891.44, c: 1.43, color: '#d4d4d8', pts: [18, 15, 16, 14, 17, 13, 14, 11, 13, 10] },
  { s: 'TON', n: 'Toncoin', p: 7.12, c: 4.78, color: '#a1a1aa', pts: [16, 14, 15, 12, 11, 13, 9, 8, 5, 4] },
  { s: 'SOL', n: 'Solana', p: 172.83, c: -1.26, color: '#71717a', pts: [7, 6, 9, 8, 12, 11, 14, 13, 17, 19] },
  { s: 'BNB', n: 'BNB', p: 604.21, c: 0.64, color: '#52525b', pts: [18, 17, 14, 16, 12, 13, 10, 8, 9, 6] }
];

export const fiatRates = { USD: 1, EUR: 0.92, UAH: 41.2, GBP: 0.79 };

export const orders = [
  { name: 'Alex M.', rating: '99.8% · 1,248', asset: 'USDT', price: 1.001, amount: '18,420 USDT', limit: '$100–5,000', pay: ['Revolut', 'Wise'], side: 'buy', iban: 'LT89 3250 0123 4567 8901' },
  { name: 'CryptoFox', rating: '99.5% · 864', asset: 'USDT', price: 1.004, amount: '9,870 USDT', limit: '$50–2,500', pay: ['Monobank', 'Privat24'], side: 'buy', iban: 'UA44 3220 0100 0002 6007' },
  { name: 'North Star', rating: '98.9% · 2,104', asset: 'USDT', price: 1.007, amount: '31,200 USDT', limit: '$500–10K', pay: ['Wise', 'Revolut'], side: 'buy', iban: 'BE68 5390 0754 7034' },
  { name: 'Liquid Pro', rating: '99.9% · 516', asset: 'USDT', price: 0.998, amount: '12,750 USDT', limit: '$100–4,000', pay: ['Monobank', 'Revolut'], side: 'sell', iban: 'UA90 3052 9900 0002 6001' },
  { name: 'Volt Desk', rating: '99.2% · 733', asset: 'USDT', price: 0.996, amount: '7,330 USDT', limit: '$50–1,500', pay: ['Monobank', 'Wise'], side: 'sell', iban: 'GB29 NWBK 6016 1331 9268 19' }
];

export const properties = [
  { id: 1, type: 'buy', beds: 3, price: 1280000, title: 'Skyline Residence', place: 'Budapest · District V', area: 186, rentEst: 5400, imgs: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82'] },
  { id: 2, type: 'rent', beds: 2, price: 4800, title: 'Riverside Loft', place: 'Kyiv · Podil', area: 128, rentEst: 4800, imgs: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=82'] },
  { id: 3, type: 'buy', beds: 4, price: 2460000, title: 'Skyline Azure Villa', place: 'Dubai · Palm Jumeirah', area: 412, rentEst: 14500, imgs: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82', 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1000&q=82'] },
  { id: 4, type: 'rent', beds: 1, price: 2600, title: 'Gallery Apartment', place: 'Warsaw · Śródmieście', area: 78, rentEst: 2600, imgs: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82', 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=82'] }
];

export const ROUTE_KEYS = ['/', '/meditation', '/weather', '/crypto', '/language', '/real-estate', '/quiz', '/p2p'];

export function resolveRoute({ search = '', hash = '', pathname = '/' } = {}) {
  const params = new URLSearchParams(search);
  const appParam = params.get('app');
  if (appParam && ROUTE_KEYS.includes('/' + appParam)) return '/' + appParam;
  if (hash) {
    const cleanHash = '/' + hash.replace(/^#\/?/, '');
    if (ROUTE_KEYS.includes(cleanHash)) return cleanHash;
  }
  let path = pathname.replace(/\/tma-portfolio-suite\/?/, '/');
  if (!path.startsWith('/')) path = '/' + path;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return ROUTE_KEYS.includes(path) ? path : '/';
}

export function calculateMortgage({ price, downPct, ratePct, termYears, rentEst = 0 }) {
  const downAmount = price * (downPct / 100);
  const loanAmount = price - downAmount;
  const monthlyRate = (ratePct / 100) / 12;
  const totalMonths = termYears * 12;
  let monthlyPay = 0;
  if (totalMonths > 0) {
    if (monthlyRate > 0) {
      monthlyPay = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else {
      monthlyPay = loanAmount / totalMonths;
    }
  }
  const grossYield = price > 0 ? ((rentEst * 12) / price) * 100 : 0;
  return { downAmount, loanAmount, monthlyPay, grossYield };
}

export function getFallbackWeather(cityName, language = 'en') {
  const seed = [...cityName].reduce((a, c) => a + c.charCodeAt(0), 0);
  const temp = 14 + (seed % 17);
  const feels = temp - 2;
  const humidity = 50 + (seed % 35);
  const wind = 8 + (seed % 14);
  const icons = ['☼', '◒', '☁', '☂'];
  const desc = language === 'uk'
    ? (temp > 22 ? 'Ясно' : temp > 16 ? 'Мінлива хмарність' : 'Хмарно')
    : (temp > 22 ? 'Clear sky' : temp > 16 ? 'Partly cloudy' : 'Overcast');
  const icon = icons[seed % icons.length];
  const curHour = new Date().getHours();

  const hourly = Array.from({ length: 24 }, (_, i) => ({
    time: `${String((curHour + i) % 24).padStart(2, '0')}:00`,
    temp: Math.round(temp + Math.sin(i / 3.8) * 4),
    sym: icons[(seed + i) % icons.length]
  }));

  const days = language === 'uk'
    ? ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const week = days.map((d, i) => ({
    day: d,
    max: temp + (i % 3),
    min: temp - 6 - (i % 2),
    sym: icons[(seed + i * 2) % icons.length]
  }));

  return {
    live: false,
    city: cityName,
    temp,
    feels,
    humidity,
    wind,
    desc,
    icon,
    sunrise: '06:20',
    sunset: '19:45',
    hourly,
    week
  };
}

function initApp() {
  const tg = window.Telegram?.WebApp;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const app = $('#app');
  const modalRoot = $('#modal-root');

  let cleanup = () => {};
  let lang = resolveLang(localStorage.getItem('tma-lang'), tg?.initDataUnsafe?.user?.language_code);
  localStorage.setItem('tma-lang', lang);
  let theme = resolveTheme(localStorage.getItem('tma-theme'));
  localStorage.setItem('tma-theme', theme);

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const t = key => translate(lang, key);
  const haptic = (type = 'light') => { try { tg?.HapticFeedback?.impactOccurred?.(type); } catch {} };
  const notify = (type = 'success') => { try { tg?.HapticFeedback?.notificationOccurred?.(type); } catch {} };
  const fmt = n => new Intl.NumberFormat(lang === 'uk' ? 'uk-UA' : 'en-US', { maximumFractionDigits: 2 }).format(n);

  function applyTheme(nextTheme) {
    theme = resolveTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tma-theme', theme);
    const metaTheme = $('meta[name="theme-color"]');
    const bgHex = theme === 'dark' ? '#09090b' : '#fafafa';
    if (metaTheme) metaTheme.setAttribute('content', bgHex);
    try {
      tg?.setHeaderColor?.(bgHex);
      tg?.setBackgroundColor?.(bgHex);
    } catch {}
    const btn = $('#theme-toggle');
    if (btn) btn.textContent = theme === 'dark' ? t('themeLight') : t('themeDark');
  }

  if (tg) {
    tg.ready?.();
    tg.expand?.();
    tg.BackButton?.onClick?.(() => {
      haptic('light');
      navigate('/');
    });
  }

  function initSplash() {
    const splash = $('#splash');
    const wordEl = $('#splash-word');
    const hintEl = $('#splash-hint');
    if (!splash || !wordEl) return;
    if (localStorage.getItem('tma-welcomed')) {
      splash.classList.add('hidden');
      return;
    }
    const word = t('splashWord');
    if (hintEl) hintEl.textContent = t('splashHint');
    splash.setAttribute('aria-label', word);
    wordEl.innerHTML = word
      .split('')
      .map((c, i) => `<span style="animation-delay:${i * 85}ms">${c}</span>`)
      .join('');
    splash.classList.remove('hidden');

    let timer = null;
    const dismiss = () => {
      if (timer) clearTimeout(timer);
      localStorage.setItem('tma-welcomed', '1');
      splash.classList.add('hidden');
      document.removeEventListener('keydown', onKey);
    };
    const onKey = e => {
      if (e.key === 'Escape') dismiss();
    };
    splash.addEventListener('click', dismiss, { once: true });
    splash.addEventListener('touchstart', dismiss, { once: true, passive: true });
    document.addEventListener('keydown', onKey);
    timer = setTimeout(dismiss, prefersReducedMotion() ? 400 : 2500);
  }

  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ─── Web Audio API Sound Synthesizer ─── */
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSingingBowl() {
    try {
      const ctx = getAudioCtx();
      const t0 = ctx.currentTime;
      [432, 864, 1296].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0);
        const vol = i === 0 ? 0.32 : 0.12 / (i + 1);
        gain.gain.setValueAtTime(vol, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 2.6);
      });
    } catch {}
  }

  function playChime(success = true) {
    try {
      const ctx = getAudioCtx();
      const t0 = ctx.currentTime;
      if (success) {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, t0 + i * 0.07);
          gain.gain.setValueAtTime(0, t0 + i * 0.07);
          gain.gain.linearRampToValueAtTime(0.18, t0 + i * 0.07 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.07 + 0.45);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t0 + i * 0.07);
          osc.stop(t0 + i * 0.07 + 0.5);
        });
      } else {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(145, t0);
        osc.frequency.linearRampToValueAtTime(95, t0 + 0.28);
        gain.gain.setValueAtTime(0.18, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.32);
      }
    } catch {}
  }

  function playUiTick() {
    try {
      const ctx = getAudioCtx();
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1350, t0);
      osc.frequency.exponentialRampToValueAtTime(450, t0 + 0.018);
      gain.gain.setValueAtTime(0.04, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.018);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.02);
    } catch {}
  }

  /* ─── Ambient Particle Canvas ─── */
  function initAmbientCanvas() {
    const canvas = $('#ambient-canvas');
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 1.8,
      a: 0.14 + Math.random() * 0.26
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    let mx = -1000, my = -1000;
    window.addEventListener('pointermove', e => {
      mx = e.clientX;
      my = e.clientY;
    });

    function loop() {
      if (document.hidden || prefersReducedMotion()) {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const fill = theme === 'dark' ? '#e4e4e7' : '#52525b';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const dx = mx - p.x;
        const dy = my - p.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 0 && d < 110) {
          p.x -= (dx / d) * 1.5;
          p.y -= (dy / d) * 1.5;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.globalAlpha = p.a;
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function speakWord(text, speechLang = 'en-US') {
    try {
      if (!('speechSynthesis' in window)) {
        toast(t('speechUnsupported'));
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = speechLang;
      utt.rate = 0.92;
      window.speechSynthesis.speak(utt);
    } catch {}
  }

  /* ─── Canvas Confetti ─── */
  let confettiCanvas, confettiCtx, confettiParticles = [], confettiAnimId = null;
  function getConfetti() {
    if (!confettiCanvas) {
      confettiCanvas = $('#confetti-canvas');
      if (!confettiCanvas) {
        confettiCanvas = document.createElement('canvas');
        confettiCanvas.id = 'confetti-canvas';
        document.body.appendChild(confettiCanvas);
      }
      confettiCtx = confettiCanvas.getContext('2d');
      const resize = () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
      };
      window.addEventListener('resize', resize);
      resize();
    }
    return { canvas: confettiCanvas, ctx: confettiCtx };
  }

  function fireConfetti(count = 70) {
    if (prefersReducedMotion()) return;
    const { canvas, ctx } = getConfetti();
    const colors = theme === 'dark'
      ? ['#ffffff', '#e4e4e7', '#d4d4d8', '#a1a1aa', '#71717a']
      : ['#141416', '#3f3f46', '#52525b', '#71717a', '#a1a1aa'];
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: canvas.width * (0.35 + Math.random() * 0.3),
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.82) * 18,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        born: now,
        life: 1800 + Math.random() * 800
      });
    }
    if (!confettiAnimId) {
      const loop = time => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = confettiParticles.filter(p => time - p.born < p.life);
        confettiParticles.forEach(p => {
          p.vy += 0.38;
          p.vx *= 0.985;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          const alpha = Math.max(0, 1 - (time - p.born) / p.life);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        });
        if (confettiParticles.length > 0) {
          confettiAnimId = requestAnimationFrame(loop);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          confettiAnimId = null;
        }
      };
      confettiAnimId = requestAnimationFrame(loop);
    }
  }

  function pageHero(eyebrow, title, subtitle) {
    return `<section class="hero"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${subtitle}</p></div></section>`;
  }

  /* ─── Home Screen ─── */
  const appCards = [
    ['meditation', '◌', 'meditation', 'meditationSub'],
    ['weather', '☼', 'weather', 'weatherSub'],
    ['crypto', '◇', 'crypto', 'cryptoSub'],
    ['language', '文', 'language', 'languageSub'],
    ['real-estate', '⌂', 'estate', 'estateSub'],
    ['quiz', '◎', 'quiz', 'quizSub'],
    ['p2p', '⇄', 'p2p', 'p2pSub']
  ];

  function renderHome() {
    app.innerHTML = `<div class="page">${pageHero(t('suite'), t('homeTitle'), t('homeSub'))}
      <section class="grid app-grid">${appCards.map((c, i) => `
        <a class="glass app-card ${i > 4 ? 'wide' : ''}" href="/${c[0]}" data-link>
          <div class="app-icon">${c[1]}</div>
          <div>
            <h2>${t(c[2])}</h2>
            <p>${t(c[3])}</p>
            <span class="card-link">${t('explore')} <b>↗</b></span>
          </div>
        </a>`).join('')}
      </section>
    </div>`;
  }

  /* ─── 1. Meditation & Breathwork ─── */
  const techniques = { '4-7-8': [4, 7, 8], Box: [4, 4, 4, 4], Relax: [5, 2, 6] };
  let ambientNode;
  function stopAmbient() {
    if (ambientNode) {
      try { ambientNode.stop(); } catch {}
      ambientNode.disconnect?.();
      ambientNode = null;
    }
  }
  function startAmbient(type, volume = 0.35) {
    stopAmbient();
    const ctx = getAudioCtx();
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (type === 'fire' && Math.random() > 0.985 ? 2.8 : 1);
    }
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    filter.type = type === 'ocean' ? 'lowpass' : type === 'forest' ? 'bandpass' : 'highpass';
    filter.frequency.value = type === 'ocean' ? 420 : type === 'forest' ? 1200 : 2600;
    gain.gain.value = volume * 0.25;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    src.gainNode = gain;
    ambientNode = src;
  }

  function renderMeditation() {
    const stats = JSON.parse(localStorage.getItem('meditation-stats') || '{"sessions":14,"minutes":92,"streak":5}');
    app.innerHTML = `<div class="page">${pageHero(t('meditationEyebrow'), t('meditation'), t('meditationSub'))}
      <div class="grid grid-3">
        <div class="glass stat"><span class="icon">◌</span><div><strong>${stats.sessions}</strong><small>${t('sessions')}</small></div></div>
        <div class="glass stat"><span class="icon">⌁</span><div><strong>${stats.minutes}</strong><small>${t('minutes')}</small></div></div>
        <div class="glass stat"><span class="icon">↗</span><div><strong>${stats.streak}</strong><small>${t('streak')}</small></div></div>
      </div>
      <div class="grid meditation-layout">
        <section class="glass panel breathe-panel">
          <div>
            <div class="chips" id="techniques">${Object.keys(techniques).map((x, i) => `<button type="button" class="chip ${!i ? 'active' : ''}" data-tech="${x}">${x}</button>`).join('')}</div>
            <div class="breath-ring" id="breath-ring">
              <div class="breath-core">
                <div><strong id="breath-time">04:00</strong><span id="breath-label">${t('ready')}</span></div>
              </div>
            </div>
            <div class="timer-actions">
              <button type="button" class="btn btn-primary" id="timer-start">▶ ${t('start')}</button>
              <button type="button" class="btn icon-btn" id="timer-reset" aria-label="${t('reset')}">↺</button>
            </div>
          </div>
        </section>
        <aside class="glass panel">
          <div class="section-title"><h2>${t('sounds')}</h2><small>${t('volume')}</small></div>
          <input class="range" id="sound-volume" type="range" min="0" max="100" value="35" aria-label="${t('volume')}">
          ${[['rain', '╱', t('rain')], ['fire', '✦', t('fire')], ['forest', '♧', t('forest')], ['ocean', '≈', t('ocean')]].map(x => `
            <div class="sound-row">
              <span class="sound-icon">${x[1]}</span>
              <div><b>${x[2]}</b><small>${t('ambientLoop')}</small></div>
              <button type="button" class="sound-toggle" data-sound="${x[0]}" aria-label="${x[2]}"></button>
            </div>`).join('')}
        </aside>
      </div>
    </div>`;

    const total = 240;
    let remain = 240, running = false, timer = null, tech = '4-7-8', phase = 0, phaseLeft = techniques[tech][0];
    const ring = $('#breath-ring'), label = $('#breath-label'), time = $('#breath-time'), start = $('#timer-start');
    const phaseNames = () => [t('breatheIn'), t('hold'), t('breatheOut'), t('hold')];

    function paint() {
      time.textContent = `${String(Math.floor(remain / 60)).padStart(2, '0')}:${String(remain % 60).padStart(2, '0')}`;
      ring.style.setProperty('--progress', `${(1 - remain / total) * 360}deg`);
      label.textContent = running ? `${phaseNames()[phase]} · ${phaseLeft}` : `${t('ready')} (${tech})`;
      ring.classList.toggle('inhale', running && phase === 0);
      ring.classList.toggle('exhale', running && phase === 2);
      start.textContent = running ? `Ⅱ ${t('pause')}` : `▶ ${t('start')}`;
    }

    function tick() {
      if (remain <= 0) {
        clearInterval(timer);
        running = false;
        stats.sessions++;
        stats.minutes += 4;
        localStorage.setItem('meditation-stats', JSON.stringify(stats));
        playSingingBowl();
        fireConfetti(50);
        notify();
        toast(`${t('sessions')} +1`);
        paint();
        return;
      }
      remain--;
      phaseLeft--;
      if (phaseLeft <= 0) {
        phase = (phase + 1) % techniques[tech].length;
        phaseLeft = techniques[tech][phase];
        haptic();
        playSingingBowl();
      }
      paint();
    }

    start.onclick = () => {
      running = !running;
      if (running) {
        getAudioCtx();
        timer = setInterval(tick, 1000);
        playSingingBowl();
      } else {
        clearInterval(timer);
      }
      paint();
    };

    $('#timer-reset').onclick = () => {
      clearInterval(timer);
      running = false;
      remain = total;
      phase = 0;
      phaseLeft = techniques[tech][0];
      paint();
    };

    $$('#techniques .chip').forEach(b => b.onclick = () => {
      $$('#techniques .chip').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      tech = b.dataset.tech;
      phase = 0;
      phaseLeft = techniques[tech][0];
      paint();
      haptic();
    });

    $$('.sound-toggle').forEach(b => b.onclick = () => {
      const was = b.classList.contains('active');
      $$('.sound-toggle').forEach(x => x.classList.remove('active'));
      stopAmbient();
      if (!was) {
        b.classList.add('active');
        startAmbient(b.dataset.sound, +$('#sound-volume').value / 100);
      }
      haptic();
    });

    $('#sound-volume').oninput = e => {
      if (ambientNode?.gainNode) ambientNode.gainNode.gain.value = (+e.target.value / 100) * 0.25;
    };

    cleanup = () => { clearInterval(timer); stopAmbient(); };
    paint();
  }

  /* ─── 2. Live Weather API (Open-Meteo) ─── */
  const weatherPresets = ['Kyiv', 'Prague', 'Warsaw', 'London', 'Dubai', 'Tokyo', 'Budapest', 'Lviv'];
  const weatherCodeMap = {
    0: [{ en: 'Clear sky', uk: 'Ясне небо' }, '☼'],
    1: [{ en: 'Mainly clear', uk: 'Переважно ясно' }, '☼'],
    2: [{ en: 'Partly cloudy', uk: 'Мінлива хмарність' }, '◒'],
    3: [{ en: 'Overcast', uk: 'Хмарно' }, '☁'],
    45: [{ en: 'Fog', uk: 'Туман' }, '☁'],
    48: [{ en: 'Rime fog', uk: 'Паморозь' }, '☁'],
    51: [{ en: 'Light drizzle', uk: 'Легка мряка' }, '☂'],
    53: [{ en: 'Moderate drizzle', uk: 'Помірна мряка' }, '☂'],
    55: [{ en: 'Dense drizzle', uk: 'Густа мряка' }, '☂'],
    61: [{ en: 'Slight rain', uk: 'Невеликий дощ' }, '☂'],
    63: [{ en: 'Moderate rain', uk: 'Помірний дощ' }, '☂'],
    65: [{ en: 'Heavy rain', uk: 'Сильний дощ' }, '☂'],
    71: [{ en: 'Slight snow', uk: 'Невеликий сніг' }, '❄'],
    73: [{ en: 'Moderate snow', uk: 'Помірний сніг' }, '❄'],
    75: [{ en: 'Heavy snow', uk: 'Сильний сніг' }, '❄'],
    80: [{ en: 'Rain showers', uk: 'Злива' }, '☂'],
    81: [{ en: 'Heavy rain showers', uk: 'Сильна злива' }, '☂'],
    82: [{ en: 'Violent rain showers', uk: 'Потужна злива' }, '☂'],
    95: [{ en: 'Thunderstorm', uk: 'Гроза' }, '⚡'],
    96: [{ en: 'Thunderstorm with hail', uk: 'Гроза з градом' }, '⚡']
  };

  async function fetchLiveWeather(cityName) {
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=${lang}&format=json`);
      const geoData = await geoRes.json();
      if (!geoData.results || !geoData.results.length) return null;
      const { latitude, longitude, name, country } = geoData.results[0];

      const wxRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`);
      const wxData = await wxRes.json();

      const cur = wxData.current;
      const entry = weatherCodeMap[cur.weather_code] || [{ en: 'Clear intervals', uk: 'Прояснення' }, '☼'];
      const desc = entry[0][lang] || entry[0].en;
      const icon = entry[1];
      const curHour = new Date().getHours();

      const hourly = [];
      for (let i = 0; i < 24; i++) {
        const idx = curHour + i;
        const tempVal = wxData.hourly.temperature_2m[idx] ?? Math.round(cur.temperature_2m);
        const code = wxData.hourly.weather_code[idx] ?? cur.weather_code;
        const sym = (weatherCodeMap[code] || [null, '☼'])[1];
        hourly.push({ time: `${String(idx % 24).padStart(2, '0')}:00`, temp: Math.round(tempVal), sym });
      }

      const week = [];
      const days = lang === 'uk'
        ? ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
        : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      for (let i = 0; i < Math.min(7, wxData.daily.time.length); i++) {
        const dObj = new Date(wxData.daily.time[i]);
        const dayName = days[dObj.getDay()];
        const max = Math.round(wxData.daily.temperature_2m_max[i]);
        const min = Math.round(wxData.daily.temperature_2m_min[i]);
        const sym = (weatherCodeMap[wxData.daily.weather_code[i]] || [null, '☼'])[1];
        week.push({ day: dayName, max, min, sym });
      }

      const sunrise = wxData.daily.sunrise[0]?.split('T')[1]?.slice(0, 5) || '06:15';
      const sunset = wxData.daily.sunset[0]?.split('T')[1]?.slice(0, 5) || '19:40';

      return {
        live: true,
        city: `${name}${country ? ', ' + country : ''}`,
        temp: Math.round(cur.temperature_2m),
        feels: Math.round(cur.apparent_temperature),
        humidity: Math.round(cur.relative_humidity_2m),
        wind: Math.round(cur.wind_speed_10m),
        desc,
        icon,
        sunrise,
        sunset,
        hourly,
        week
      };
    } catch {
      return null;
    }
  }

  async function renderWeather(cityName = 'Kyiv') {
    app.innerHTML = `<div class="page">${pageHero(t('weatherEyebrow'), t('weather'), t('weatherSub'))}
      <section class="glass weather-hero">
        <form class="weather-search" id="weather-form">
          <input class="input" id="city-input" value="${cityName}" placeholder="${t('cityPlaceholder')}" aria-label="${t('cityPlaceholder')}">
          <button class="btn icon-btn" type="submit" aria-label="${t('cityPlaceholder')}">⌕</button>
        </form>
        <div class="city-presets" id="city-presets">
          ${weatherPresets.map(c => `<button type="button" class="chip ${c.toLowerCase() === cityName.toLowerCase() ? 'active' : ''}" data-city="${c}">${c}</button>`).join('')}
        </div>
        <div class="weather-main">
          <div>
            <div class="weather-city" id="wx-city">${cityName} <small id="wx-desc">${t('loadingApi')}</small></div>
            <div class="temperature" id="wx-temp">--<sup>°</sup></div>
          </div>
          <div class="weather-symbol" id="wx-symbol">☼</div>
        </div>
      </section>
      <div id="wx-details" style="opacity:0.4;pointer-events:none">
        <section class="grid grid-4">
          <div class="glass stat"><span class="icon">◔</span><div><strong id="wx-feels">--°</strong><small>${t('feels')}</small></div></div>
          <div class="glass stat"><span class="icon">⌁</span><div><strong id="wx-humidity">--%</strong><small>${t('humidity')}</small></div></div>
          <div class="glass stat"><span class="icon">→</span><div><strong id="wx-wind">--</strong><small>${t('wind')} · ${t('windUnit')}</small></div></div>
          <div class="glass stat"><span class="icon">☼</span><div><strong id="wx-sun">06:14</strong><small>${t('sunrise')} / ${t('sunset')}</small></div></div>
        </section>
        <section class="glass panel"><div class="section-title"><h2>${t('hourly')}</h2><small id="wx-hour-label">${cityName}</small></div><div class="hourly" id="wx-hourly"></div></section>
        <section class="glass panel"><div class="section-title"><h2>${t('week')}</h2><small id="wx-week-label">${t('weekOutlook')}</small></div><div id="wx-week"></div></section>
      </div>
    </div>`;

    $('#weather-form').onsubmit = e => {
      e.preventDefault();
      const c = $('#city-input').value.trim();
      if (c) { haptic(); renderWeather(c); }
    };
    $$('#city-presets .chip').forEach(btn => {
      btn.onclick = () => {
        haptic();
        renderWeather(btn.dataset.city);
      };
    });

    let data = await fetchLiveWeather(cityName);
    if (!data) data = getFallbackWeather(cityName, lang);

    const cityEl = $('#wx-city');
    if (!cityEl) return;

    cityEl.innerHTML = `${data.city} <small>${data.desc} · <span>${data.live ? t('liveApi') : t('demoData')}</span></small>`;
    $('#wx-temp').innerHTML = `${data.temp}<sup>°</sup>`;
    $('#wx-symbol').textContent = data.icon;
    $('#wx-feels').textContent = `${data.feels}°`;
    $('#wx-humidity').textContent = `${data.humidity}%`;
    $('#wx-wind').textContent = `${data.wind}`;
    $('#wx-sun').textContent = `${data.sunrise} · ${data.sunset}`;
    $('#wx-hour-label').textContent = data.city;

    $('#wx-hourly').innerHTML = data.hourly.map(h => `
      <div class="glass hour">
        <small>${h.time}</small>
        <i>${h.sym}</i>
        <b>${h.temp}°</b>
      </div>`).join('');

    $('#wx-week').innerHTML = data.week.map((w, i) => `
      <div class="forecast-row">
        <b>${w.day}</b>
        <span>${w.sym}</span>
        <span>${w.max}° / ${w.min}°</span>
        <div class="temp-bar" style="opacity:${0.45 + i * 0.08}"></div>
      </div>`).join('');

    const details = $('#wx-details');
    if (details) {
      details.style.opacity = '1';
      details.style.pointerEvents = 'auto';
    }
  }

  /* ─── 3. Live Crypto Tracker ─── */
  function spark(points, up) {
    const max = Math.max(...points), min = Math.min(...points);
    const pts = points.map((v, i) => `${i * 12.4},${34 - ((v - min) / (max - min || 1)) * 28}`).join(' ');
    const stroke = up ? 'var(--accent)' : 'var(--muted)';
    return `<svg class="spark" viewBox="0 0 112 38" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  async function fetchBinancePrices() {
    try {
      const res = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbols=["BTCUSDT","ETHUSDT","TONUSDT","SOLUSDT","BNBUSDT"]');
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  function renderCrypto() {
    let reversed = false;
    app.innerHTML = `<div class="page">${pageHero(t('cryptoEyebrow'), t('crypto'), t('cryptoSub'))}
      <section class="glass panel">
        <div class="section-title">
          <h2>${t('markets')}</h2>
          <small id="crypto-live-badge">● ${t('updated')}</small>
        </div>
        <div id="markets"></div>
      </section>
      <div class="grid grid-2">
        <section class="glass panel">
          <h2>${t('converter')}</h2>
          <div class="converter">
            <div class="field">
              <label id="from-label">${t('amount')}</label>
              <div class="input-group">
                <input class="input" id="crypto-amount" type="number" value="1" min="0" step="any" aria-label="${t('amount')}">
                <select class="select" id="crypto-from" aria-label="Asset">${coins.map(c => `<option>${c.s}</option>`).join('')}</select>
              </div>
            </div>
            <button type="button" class="swap-arrow" id="crypto-swap" title="${t('swapDirection')}" aria-label="${t('swapDirection')}">⇄</button>
            <div class="field">
              <label id="to-label">${t('total')}</label>
              <div class="input-group">
                <input class="input" id="crypto-result" readonly aria-label="${t('total')}">
                <select class="select" id="crypto-to" aria-label="Currency">
                  ${Object.keys(fiatRates).map(f => `<option>${f}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="glass panel">
          <h2>${t('portfolio')}</h2>
          <div class="portfolio">
            <div class="donut"><span>${t('total')}<b>$24,860</b></span></div>
            <div class="legend">${[['BTC', 'var(--accent)', '48%'], ['ETH', 'var(--accent-silver)', '30%'], ['TON', 'var(--accent-muted)', '13%'], [t('otherAsset'), 'var(--border-hover)', '9%']].map(x => `
              <div class="legend-row"><span><i style="background:${x[1]}"></i>${x[0]}</span><b>${x[2]}</b></div>`).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>`;

    const convert = () => {
      const fromEl = $('#crypto-from');
      const toEl = $('#crypto-to');
      if (!fromEl || !toEl) return;
      const coin = coins.find(x => x.s === fromEl.value) || coins[0];
      const rate = fiatRates[toEl.value] || 1;
      const amount = +$('#crypto-amount').value || 0;
      if (!reversed) {
        $('#crypto-result').value = fmt(amount * coin.p * rate);
      } else {
        const usd = amount / rate;
        $('#crypto-result').value = new Intl.NumberFormat(lang === 'uk' ? 'uk-UA' : 'en-US', { maximumFractionDigits: 6 }).format(usd / coin.p);
      }
    };

    const renderMarket = (animCoin = null, isUp = true) => {
      const el = $('#markets');
      if (!el) return;
      el.innerHTML = coins.map(c => `
        <button type="button" class="market-row ${animCoin === c.s ? (isUp ? 'flash-up' : 'flash-down') : ''}" data-coin="${c.s}">
          <div class="coin"><span class="coin-icon">${c.s[0]}</span><div><b>${c.n}</b><small>${c.s}</small></div></div>
          <div class="price">$${fmt(c.p)}</div>
          ${spark(c.pts, c.c >= 0)}
          <div class="change ${c.c >= 0 ? 'up' : 'down'}">${c.c >= 0 ? '+' : ''}${c.c.toFixed(2)}%</div>
        </button>`).join('');

      $$('.market-row', el).forEach(row => {
        row.onclick = () => {
          const fromEl = $('#crypto-from');
          if (fromEl) {
            fromEl.value = row.dataset.coin;
            convert();
            haptic('light');
          }
        };
      });
    };

    $('#crypto-swap').onclick = () => {
      reversed = !reversed;
      $('#from-label').textContent = reversed ? `${t('amount')} (${$('#crypto-to').value})` : t('amount');
      $('#to-label').textContent = reversed ? `${t('total')} (${$('#crypto-from').value})` : t('total');
      convert();
      haptic('light');
    };

    ['crypto-amount', 'crypto-from', 'crypto-to'].forEach(id => {
      const el = $('#' + id);
      if (el) {
        el.addEventListener('input', () => {
          if (reversed) {
            $('#from-label').textContent = `${t('amount')} (${$('#crypto-to').value})`;
            $('#to-label').textContent = `${t('total')} (${$('#crypto-from').value})`;
          }
          convert();
        });
      }
    });

    renderMarket();
    convert();

    const updateCryptoData = async () => {
      const liveTickers = await fetchBinancePrices();
      if (liveTickers && liveTickers.length) {
        const badge = $('#crypto-live-badge');
        if (badge) badge.textContent = `${t('liveApi')} · Binance 24h`;
        let changed = null, isUp = true;
        liveTickers.forEach(item => {
          const sym = item.symbol.replace('USDT', '');
          const target = coins.find(x => x.s === sym);
          if (target) {
            const newPrice = parseFloat(item.lastPrice);
            isUp = newPrice >= target.p;
            changed = sym;
            target.p = newPrice;
            target.c = parseFloat(item.priceChangePercent);
            target.pts = [...target.pts.slice(1), target.p];
          }
        });
        renderMarket(changed, isUp);
        convert();
      } else {
        const randomCoin = coins[Math.floor(Math.random() * coins.length)];
        const delta = (Math.random() - 0.49) * 0.003;
        const oldPrice = randomCoin.p;
        randomCoin.p *= (1 + delta);
        randomCoin.c += (Math.random() - 0.5) * 0.08;
        randomCoin.pts = [...randomCoin.pts.slice(1), randomCoin.pts.at(-1) + (Math.random() - 0.48) * 3];
        renderMarket(randomCoin.s, randomCoin.p >= oldPrice);
        convert();
      }
    };

    updateCryptoData();
    const timer = setInterval(updateCryptoData, 3500);
    cleanup = () => clearInterval(timer);
  }

  /* ─── 4. Language Teacher & Pronunciation ─── */
  function renderLanguage() {
    let index = 0, miniIdx = 0, learned = +(localStorage.getItem('words-learned') || 4), startX = 0, dx = 0;
    app.innerHTML = `<div class="page">${pageHero(t('languageEyebrow'), t('language'), t('languageSub'))}
      <div class="grid grid-3">
        <div class="glass stat"><div class="goal-ring" id="goal-ring" style="--goal:${Math.min(100, learned * 10)}%"><b id="goal-num">${learned}/10</b><small>${t('dailyGoal')}</small></div></div>
        <div class="glass stat"><span class="icon">↗</span><div><strong>14</strong><small>${t('streak')}</small></div></div>
        <div class="glass stat"><span class="icon">✓</span><div><strong id="learned-count">${learned}</strong><small>${t('learned')}</small></div></div>
      </div>
      <div class="grid language-layout">
        <section class="glass panel flash-zone">
          <div>
            <div class="flashcard" id="flashcard"></div>
            <div class="swipe-actions">
              <button type="button" class="btn btn-danger" id="learn-btn">← ${t('learn')}</button>
              <button type="button" class="speaker-btn" id="word-speech" title="${t('pronounce')}" aria-label="${t('pronounce')}">🔊</button>
              <button type="button" class="btn btn-green" id="know-btn">${t('know')} →</button>
            </div>
          </div>
        </section>
        <aside class="glass panel">
          <div class="section-title">
            <div><p class="eyebrow">${t('test')}</p><h2 style="margin:0">${t('choose')}</h2></div>
            <button type="button" class="chip" id="mini-next">${t('next')} →</button>
          </div>
          <div id="mini-word" style="font-size:32px;font-weight:700;margin:20px 0 12px;letter-spacing:-.02em"></div>
          <div id="mini-answers"></div>
        </aside>
      </div>
    </div>`;

    const card = $('#flashcard');
    const paint = () => {
      const w = words[index % words.length];
      const tr = lang === 'uk' ? w[1] : w[2];
      card.innerHTML = `
        <div class="flash-meta"><span>EN → ${lang.toUpperCase()}</span><span>${(index % words.length) + 1}/${words.length}</span></div>
        <div>
          <div class="word">${w[0]}</div>
          <div class="translation">${tr}</div>
        </div>
        <div class="flash-meta"><span>↔ ${t('swipeHint')}</span><span>SEOCRY WORDS</span></div>`;
      card.style.transform = '';
      card.style.opacity = '1';
    };

    const paintMiniTest = () => {
      const q = miniTestQs[miniIdx % miniTestQs.length];
      const choices = q.a[lang] || q.a.en;
      $('#mini-word').textContent = q.word;
      $('#mini-answers').innerHTML = choices
        .map((x, i) => `<button type="button" class="answer" data-correct="${i === q.ok}">${x}</button>`)
        .join('');

      $$('#mini-answers .answer').forEach(b => b.onclick = () => {
        if ($$('#mini-answers .correct, #mini-answers .wrong').length) return;
        const isOk = b.dataset.correct === 'true';
        b.classList.add(isOk ? 'correct' : 'wrong');
        playChime(isOk);
        notify(isOk ? 'success' : 'error');
        if (isOk) fireConfetti(45);
        if (!isOk) {
          const correctBtn = $$('#mini-answers .answer').find(x => x.dataset.correct === 'true');
          if (correctBtn) correctBtn.classList.add('correct');
        }
      });
    };

    const next = known => {
      card.style.transform = `translateX(${known ? 120 : -120}px) rotate(${known ? 6 : -6}deg)`;
      card.style.opacity = '0';
      if (known) {
        learned++;
        localStorage.setItem('words-learned', String(learned));
        $('#learned-count').textContent = learned;
        $('#goal-num').textContent = `${learned}/10`;
        $('#goal-ring').style.setProperty('--goal', `${Math.min(100, learned * 10)}%`);
        if (learned === 10) {
          fireConfetti(80);
          playChime(true);
          toast(t('goalReached'));
        }
      }
      haptic();
      setTimeout(() => {
        index = (index + 1) % words.length;
        paint();
      }, prefersReducedMotion() ? 20 : 220);
    };

    $('#know-btn').onclick = () => next(true);
    $('#learn-btn').onclick = () => next(false);
    $('#mini-next').onclick = () => {
      miniIdx = (miniIdx + 1) % miniTestQs.length;
      paintMiniTest();
      haptic('light');
    };

    $('#word-speech').onclick = () => {
      const w = words[index % words.length];
      speakWord(w[0]);
      haptic('light');
    };

    card.onpointerdown = e => {
      startX = e.clientX;
      dx = 0;
      card.setPointerCapture?.(e.pointerId);
      card.classList.add('dragging');
    };
    card.onpointermove = e => {
      if (!startX) return;
      dx = e.clientX - startX;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
    };
    card.onpointerup = () => {
      card.classList.remove('dragging');
      startX = 0;
      if (Math.abs(dx) > 75) {
        next(dx > 0);
      } else {
        card.style.transform = '';
      }
    };

    paint();
    paintMiniTest();
  }

  /* ─── 5. Real Estate & Mortgage Yield Calculator ─── */
  function renderEstate() {
    app.innerHTML = `<div class="page">${pageHero(t('estateEyebrow'), t('estate'), t('estateSub'))}
      <section class="glass panel">
        <div class="section-title"><h2>${t('filters')}</h2><small>${t('curated')}</small></div>
        <div class="filter-row">
          <select class="select" id="estate-type" aria-label="${t('filters')}"><option value="all">${t('all')}</option><option value="rent">${t('rent')}</option><option value="buy">${t('buy')}</option></select>
          <select class="select" id="estate-beds" aria-label="${t('bedrooms')}"><option value="0">${t('bedrooms')}: ${t('all')}</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option></select>
          <select class="select" id="estate-price" aria-label="${t('anyPrice')}"><option value="9999999">${t('anyPrice')}</option><option value="5000">≤ $5K</option><option value="1500000">≤ $1.5M</option><option value="3000000">≤ $3M</option></select>
        </div>
      </section>

      <section class="glass mortgage-box">
        <div class="section-title">
          <h2>${t('mortgageCalc')}</h2>
          <small id="calc-prop-label">Skyline Azure Villa ($2,460,000)</small>
        </div>
        <div class="grid grid-3" style="gap:14px;margin:16px 0">
          <div>
            <div class="calc-row"><span>${t('downPayment')}</span><b id="down-val">20% ($492,000)</b></div>
            <input class="range" id="slider-down" type="range" min="10" max="50" step="5" value="20" aria-label="${t('downPayment')}">
          </div>
          <div>
            <div class="calc-row"><span>${t('interestRate')}</span><b id="rate-val">5.5%</b></div>
            <input class="range" id="slider-rate" type="range" min="30" max="95" step="5" value="55" aria-label="${t('interestRate')}">
          </div>
          <div>
            <div class="calc-row"><span>${t('loanTerm')}</span><b id="term-val">20 ${t('years')}</b></div>
            <input class="range" id="slider-term" type="range" min="5" max="30" step="5" value="20" aria-label="${t('loanTerm')}">
          </div>
        </div>
        <div class="grid grid-2" style="border-top:1px solid var(--border);padding-top:12px">
          <div class="calc-row"><span>${t('monthlyPay')}:</span><b id="calc-monthly">$13,540 ${t('perMonthShort')}</b></div>
          <div class="calc-row"><span>${t('estYield')}:</span><b id="calc-yield">7.07% ROI</b></div>
        </div>
      </section>

      <section class="grid properties" id="properties"></section>
    </div>`;

    let selectedProp = properties[2];

    const updateCalculator = () => {
      const downPct = +$('#slider-down').value;
      const ratePct = +$('#slider-rate').value / 10;
      const termYears = +$('#slider-term').value;
      const { downAmount, monthlyPay, grossYield } = calculateMortgage({
        price: selectedProp.price,
        downPct,
        ratePct,
        termYears,
        rentEst: selectedProp.rentEst
      });

      $('#calc-prop-label').textContent = `${selectedProp.title} ($${fmt(selectedProp.price)})`;
      $('#down-val').textContent = `${downPct}% ($${fmt(downAmount)})`;
      $('#rate-val').textContent = `${ratePct.toFixed(1)}%`;
      $('#term-val').textContent = `${termYears} ${t('years')}`;
      $('#calc-monthly').textContent = `$${fmt(monthlyPay)} ${t('perMonthShort')}`;
      $('#calc-yield').textContent = `${grossYield.toFixed(2)}% ROI`;
    };

    ['slider-down', 'slider-rate', 'slider-term'].forEach(id => {
      $('#' + id).oninput = updateCalculator;
    });

    const draw = () => {
      const type = $('#estate-type').value;
      const beds = +$('#estate-beds').value;
      const price = +$('#estate-price').value;
      const list = properties.filter(p => (type === 'all' || p.type === type) && p.beds >= beds && p.price <= price);

      $('#properties').innerHTML = list.length ? list.map(p => `
        <article class="glass property" data-id="${p.id}" data-img="0">
          <div class="property-images">
            <img src="${p.imgs[0]}" alt="${p.title}" loading="lazy">
            <span class="property-tag">${p.type === 'rent' ? t('rent') : t('buy')} · ${t('premium')}</span>
            <div class="image-control">
              <button type="button" class="prev-img" aria-label="Previous">←</button>
              <button type="button" class="next-img" aria-label="Next">→</button>
            </div>
          </div>
          <div class="property-body">
            <h3>${p.title}</h3>
            <p>${p.place}</p>
            <div class="property-info">
              <span>⌂ ${p.beds} ${t('bedrooms')}</span>
              <span>□ ${p.area} m²</span>
            </div>
            <div class="property-price">$${fmt(p.price)} <small>${p.type === 'rent' ? t('perMonth') : ''}</small></div>
            <button type="button" class="btn btn-primary book" style="width:100%">${t('viewing')}</button>
          </div>
        </article>`).join('') : `<div class="glass empty">${t('noProperties')}</div>`;

      attachCards();
    };

    function attachCards() {
      $$('.property').forEach(card => {
        const p = properties.find(x => x.id === +card.dataset.id);
        $('.prev-img', card).onclick = () => slide(card, p, -1);
        $('.next-img', card).onclick = () => slide(card, p, 1);
        $('.book', card).onclick = () => book(p);
        card.onclick = e => {
          if (!e.target.closest('button')) {
            selectedProp = p;
            updateCalculator();
            haptic('light');
          }
        };
      });
    }

    function slide(card, p, dir) {
      const i = (+card.dataset.img + dir + p.imgs.length) % p.imgs.length;
      card.dataset.img = i;
      $('.property-images img', card).src = p.imgs[i];
      haptic();
    }

    function book(p) {
      const payload = JSON.stringify({ action: 'book_viewing', property_id: p.id, property: p.title });
      if (tg?.initData) {
        tg.sendData(payload);
        toast(t('sent'));
      } else {
        toast(`${t('sent')}: ${p.title}`);
      }
      playChime(true);
      notify();
    }

    ['estate-type', 'estate-beds', 'estate-price'].forEach(id => $('#' + id).onchange = draw);
    draw();
    updateCalculator();
  }

  /* ─── 6. Quiz Sprint ─── */
  function renderQuiz() {
    let qi = 0, score = 0, left = 15, timer, locked = false;
    app.innerHTML = `<div class="page">${pageHero(t('quizEyebrow'), t('quiz'), t('quizSub'))}<section class="quiz-wrap" id="quiz-stage"></section></div>`;

    function draw() {
      clearInterval(timer);
      locked = false;
      left = 15;
      const item = quizQs[qi];
      const questionText = item.q[lang] || item.q.en;
      const answers = item.a[lang] || item.a.en;
      $('#quiz-stage').innerHTML = `
        <div class="glass quiz-card">
          <div class="quiz-top">
            <div><p class="eyebrow">${t('question')} ${qi + 1} / ${quizQs.length}</p><b>${t('score')}: ${score}</b></div>
            <div class="countdown" id="countdown">15</div>
          </div>
          <div class="quiz-progress"><i style="--value:${(qi / quizQs.length) * 100}%"></i></div>
          <div class="quiz-question">${questionText}</div>
          <div class="quiz-answers">
            ${answers.map((a, i) => `<button type="button" class="quiz-answer" data-i="${i}"><b>${String.fromCharCode(65 + i)}</b><span>${a}</span></button>`).join('')}
          </div>
        </div>`;

      $$('.quiz-answer').forEach(b => b.onclick = () => answer(+b.dataset.i));
      timer = setInterval(() => {
        left--;
        const cd = $('#countdown');
        if (cd) {
          cd.textContent = left;
          if (left <= 4) cd.style.borderColor = 'var(--accent)';
        }
        if (left <= 0) {
          toast(t('timeUp'));
          answer(-1);
        }
      }, 1000);
    }

    function answer(i) {
      if (locked) return;
      locked = true;
      clearInterval(timer);
      const ok = quizQs[qi].ok;
      const isCorrect = i === ok;

      playChime(isCorrect);
      if (isCorrect) {
        score++;
        notify('success');
      } else {
        notify('error');
      }

      $$('.quiz-answer').forEach((b, n) => {
        if (n === ok) b.classList.add('correct');
        else if (n === i) b.classList.add('wrong');
        b.disabled = true;
      });

      setTimeout(() => {
        qi++;
        qi < quizQs.length ? draw() : result();
      }, prefersReducedMotion() ? 250 : 900);
    }

    function result() {
      const pct = Math.round((score / quizQs.length) * 100);
      if (pct >= 80) {
        fireConfetti(90);
        playChime(true);
      }
      const feedback = pct >= 80 ? t('quizHigh') : pct >= 50 ? t('quizMid') : t('quizLow');
      $('#quiz-stage').innerHTML = `
        <div class="glass quiz-card" style="text-align:center">
          <p class="eyebrow">${t('resultLabel')}</p>
          <div class="result-orb"><div><b>${pct}%</b><small>${t('accuracy')}</small></div></div>
          <h2>${t('score')}: ${score} / ${quizQs.length}</h2>
          <p class="muted">${feedback}</p>
          <button type="button" class="btn btn-primary" id="quiz-again">↺ ${t('again')}</button>
        </div>`;

      $('#quiz-again').onclick = () => {
        qi = 0;
        score = 0;
        draw();
      };
    }

    draw();
    cleanup = () => clearInterval(timer);
  }

  /* ─── 7. P2P Escrow Simulator ─── */
  let wallet = JSON.parse(localStorage.getItem('p2p-wallet') || '{"usdt":1250,"ton":48.5}');
  const saveWallet = () => localStorage.setItem('p2p-wallet', JSON.stringify(wallet));

  function renderP2P() {
    let side = 'buy', method = 'all';
    app.innerHTML = `<div class="page">${pageHero(t('p2pEyebrow'), t('p2p'), t('p2pSub'))}
      <div class="wallet-bar">
        <div class="wallet-balance">
          <span>${t('walletBalance')}:</span>
          <b id="wb-usdt">${fmt(wallet.usdt)} USDT</b>
          <span style="margin:0 6px;opacity:.35">|</span>
          <b id="wb-ton">${fmt(wallet.ton)} TON</b>
        </div>
        <button type="button" class="chip" id="wallet-faucet">${t('faucet')}</button>
      </div>
      <section class="glass panel">
        <div class="section-title">
          <div class="market-tabs">
            <button type="button" class="chip active" data-side="buy">${t('buyCrypto')}</button>
            <button type="button" class="chip" data-side="sell">${t('sellCrypto')}</button>
          </div>
          <small>● ${t('escrowOnline')}</small>
        </div>
        <div class="chips" id="pay-filter">
          <button type="button" class="chip active" data-method="all">${t('all')}</button>
          ${['Monobank', 'Privat24', 'Revolut', 'Wise'].map(x => `<button type="button" class="chip" data-method="${x}">${x}</button>`).join('')}
        </div>
      </section>
      <section class="glass panel">
        <div class="order-head">
          <span>${t('merchant')}</span><span>${t('price')}</span><span>${t('available')} / ${t('limits')}</span><span>${t('payment')}</span><span>${t('trade')}</span>
        </div>
        <div id="order-book"></div>
      </section>
    </div>`;

    $('#wallet-faucet').onclick = () => {
      wallet.usdt += 200;
      saveWallet();
      $('#wb-usdt').textContent = `${fmt(wallet.usdt)} USDT`;
      playChime(true);
      notify();
      toast(t('faucetAdded'));
    };

    function draw() {
      const list = orders.filter(o => o.side === side && (method === 'all' || o.pay.includes(method)));
      $('#order-book').innerHTML = list.map(o => `
        <div class="order-row" data-name="${o.name}">
          <div class="merchant">
            <span class="avatar">${o.name[0]}</span>
            <div><b>${o.name}</b><small>✓ ${o.rating}</small></div>
          </div>
          <div class="order-cell"><b>$${o.price.toFixed(3)}</b><small>USD</small></div>
          <div class="order-cell"><span>${o.amount}</span><small>${o.limit}</small></div>
          <div class="payment-badges">${o.pay.map(x => `<i>${x}</i>`).join('')}</div>
          <button type="button" class="btn ${side === 'buy' ? 'btn-green' : 'btn-danger'} trade-btn" data-name="${o.name}">${t(side === 'buy' ? 'buyCrypto' : 'sellCrypto')}</button>
        </div>`).join('') || `<div class="empty">${t('noOffers')}</div>`;

      $$('.trade-btn').forEach(b => b.onclick = () => openTrade(b.dataset.name, side));
      $$('.order-row').forEach(row => {
        row.onclick = e => {
          if (!e.target.closest('button')) openTrade(row.dataset.name, side);
        };
      });
    }

    $$('.market-tabs .chip').forEach(b => b.onclick = () => {
      side = b.dataset.side;
      $$('.market-tabs .chip').forEach(x => x.classList.toggle('active', x === b));
      draw();
      haptic();
    });

    $$('#pay-filter .chip').forEach(b => b.onclick = () => {
      method = b.dataset.method;
      $$('#pay-filter .chip').forEach(x => x.classList.toggle('active', x === b));
      draw();
      haptic();
    });

    draw();
  }

  function openTrade(name, side = 'buy') {
    const orderAmount = 1000;
    if (side === 'sell' && wallet.usdt < orderAmount) {
      toast(t('insufficientUsdt'));
      notify('error');
      return;
    }

    let step = 1;
    const target = orders.find(x => x.name === name) || orders[0];
    const fiatTotal = (orderAmount * target.price).toFixed(2);

    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="trade-modal">
        <div class="modal" role="dialog" aria-modal="true" aria-label="${t('escrow')}">
          <div class="modal-handle"></div>
          <div class="section-title">
            <div><p class="eyebrow">${t('escrowEyebrow')}</p><h2>${t('escrow')}</h2></div>
            <button type="button" class="btn icon-btn" id="modal-close" aria-label="Close">×</button>
          </div>
          <p class="muted">${t('protected')}</p>
          <div class="steps">
            ${[t('order'), t('pay'), t('release')].map((x, i) => `
              <div class="step ${i === 0 ? 'active' : ''}" data-step="${i + 1}"><b>${i + 1}</b>${x}</div>`).join('')}
          </div>
          <div id="modal-step-body">
            <div class="summary-line"><span>${t('merchant')}</span><b>${name} (${target.rating})</b></div>
            <div class="summary-line"><span>${t('amount')}</span><b>${orderAmount} USDT</b></div>
            <div class="summary-line"><span>${t('total')}</span><b>$${fiatTotal} USD</b></div>
            <div class="summary-line" style="margin-top:12px;background:var(--surface-2);padding:10px 14px;border-radius:10px">
              <span style="font-size:12px;color:var(--muted)">${t('requisitesLabel')}</span>
              <b style="font-size:12px;font-family:monospace" id="iban-val">${target.iban}</b>
            </div>
            <button type="button" class="btn" id="copy-iban" style="width:100%;margin-top:8px;font-size:12px">${t('copyIban')}</button>
          </div>
          <button type="button" class="btn btn-primary" id="trade-next" style="width:100%;margin-top:20px">${t('continue')}</button>
        </div>
      </div>`;

    const onEsc = e => { if (e.key === 'Escape') close(); };
    const close = () => {
      document.removeEventListener('keydown', onEsc);
      modalRoot.innerHTML = '';
    };
    document.addEventListener('keydown', onEsc);
    $('#modal-close').onclick = close;
    $('#trade-modal').onclick = e => { if (e.target.id === 'trade-modal') close(); };

    $('#copy-iban').onclick = () => {
      try { navigator.clipboard.writeText(target.iban); } catch {}
      toast(t('copied'));
      haptic('light');
    };

    $('#trade-next').onclick = () => {
      step++;
      $$('.step').forEach(x => x.classList.toggle('active', +x.dataset.step <= step));
      haptic('medium');

      if (step === 2) {
        const promptLine = side === 'buy'
          ? `${t('confirmTransferPrefix')} <b>$${fiatTotal} USD</b> ${t('confirmTransferTo')} <b>${target.name}</b>`
          : `${t('confirmSellPrefix')} <b>${orderAmount} USDT</b> ${t('confirmSellTo')} <b>${target.name}</b>`;
        $('#modal-step-body').innerHTML = `
          <div style="text-align:center;padding:16px 0">
            <p style="margin-bottom:8px">${promptLine}</p>
            <div style="font-size:12px;color:var(--muted)">TX ID: #TMA-${Math.floor(100000 + Math.random() * 900000)}</div>
          </div>`;
        $('#trade-next').textContent = t('confirm');
      } else if (step >= 3) {
        $('#trade-next').disabled = true;
        $('#modal-step-body').innerHTML = `
          <div style="text-align:center;padding:24px 0">
            <div style="font-size:24px;margin-bottom:12px">⏳</div>
            <p>${t('verifyingTx')}</p>
          </div>`;

        setTimeout(() => {
          wallet.usdt = side === 'buy' ? wallet.usdt + orderAmount : Math.max(0, wallet.usdt - orderAmount);
          saveWallet();
          playChime(true);
          fireConfetti(75);
          notify('success');
          toast(side === 'buy' ? t('escrowReleasedBuy') : t('escrowReleasedSell'));
          close();
          renderP2P();
        }, prefersReducedMotion() ? 250 : 1200);
      }
    };
  }

  /* ─── Router & Navigation ─── */
  const routes = {
    '/': renderHome,
    '/meditation': renderMeditation,
    '/weather': renderWeather,
    '/crypto': renderCrypto,
    '/language': renderLanguage,
    '/real-estate': renderEstate,
    '/quiz': renderQuiz,
    '/p2p': renderP2P
  };

  function getCurrentRoute() {
    return resolveRoute({
      search: window.location.search,
      hash: window.location.hash,
      pathname: window.location.pathname
    });
  }

  function navigate(path, push = true) {
    cleanup();
    cleanup = () => {};
    modalRoot.innerHTML = '';
    let cleanPath = path;
    if (cleanPath.startsWith('/tma-portfolio-suite')) cleanPath = cleanPath.replace('/tma-portfolio-suite', '') || '/';
    if (!routes[cleanPath]) cleanPath = '/';

    if (cleanPath === '/') {
      tg?.BackButton?.hide?.();
    } else {
      tg?.BackButton?.show?.();
    }

    if (push) {
      if (location.pathname.includes('tma-portfolio-suite')) {
        history.pushState({}, '', '#' + cleanPath);
      } else if (location.pathname !== cleanPath) {
        history.pushState({}, '', cleanPath);
      }
    }

    routes[cleanPath]();

    $$('.dock a').forEach(a => {
      const target = a.getAttribute('href');
      a.classList.toggle('active', target === cleanPath);
    });

    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function applyStaticI18n() {
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.documentElement.lang = lang;
    const themeBtn = $('#theme-toggle');
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? t('themeLight') : t('themeDark');
  }

  document.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a, .chip, .quiz-answer, .answer, .property, .market-row, .sound-toggle')) {
      playUiTick();
    }
  });

  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-link]');
    if (link) {
      e.preventDefault();
      const href = link.getAttribute('href') || link.pathname;
      navigate(href);
    }
    const btn = e.target.closest('button');
    if (btn && !btn.disabled) haptic();
  });

  $('#theme-toggle')?.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });

  $$('[data-lang]').forEach(b => b.onclick = () => {
    lang = resolveLang(b.dataset.lang);
    localStorage.setItem('tma-lang', lang);
    applyStaticI18n();
    navigate(getCurrentRoute(), false);
  });

  window.addEventListener('popstate', () => navigate(getCurrentRoute(), false));
  window.addEventListener('hashchange', () => navigate(getCurrentRoute(), false));

  applyTheme(theme);
  applyStaticI18n();
  initSplash();
  initAmbientCanvas();
  navigate(getCurrentRoute(), false);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  initApp();
}
