// ================= НАСТРОЙКИ ПРОЕКТА =================
const CONFIG = {
  workerUrl: 'https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev',
  storageKey: 'applab_rassrochka_full_unlocked_v1',
  excludedBanksKey: 'applab_rassrochka_excluded_banks_v3'
};

// ================= ПРЕМИАЛЬНЫЕ БРЕНДОВЫЕ И UI SVG-ЗНАЧКИ =================
const UI_SVGS = {
  warn: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3L2.5 19.5A1.5 1.5 0 003.8 21.7h16.4a1.5 1.5 0 001.3-2.2L12 3z" stroke="#FB7185" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 9.5v4.8M12 17.4h.01" stroke="#FB7185" stroke-width="2.1" stroke-linecap="round"/></svg>',
  check: '<svg class="ui-ico ui-ico-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke="#34D399" stroke-width="1.9"/><path d="M8.2 12.3l2.5 2.5 5.2-5.4" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  spark: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3L12 19.5l-2.3-6.2-6.2-2.3 6.2-2.3L12 2.5z" fill="#34D399"/></svg>',
  scale: '<svg class="ui-ico ui-ico-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16M5 20h14M6 7h12M6 7l-3 6h6l-3-6zm12 0l-3 6h6l-3-6z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrowRight: '<svg class="ui-ico ui-ico-xs" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-5-5l5 5-5 5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrowUpRight: '<svg class="ui-ico ui-ico-xs" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  starGold: '<svg class="ui-ico ui-ico-xs" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" fill="#FDE047"/></svg>',
  spinner: '<svg class="ui-ico ui-ico-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="2.2"/><path d="M21 12a9 9 0 00-9-9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  medal1: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><defs><linearGradient id="m1g" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse"><stop stop-color="#FEF08A"/><stop offset="0.5" stop-color="#F59E0B"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="9" fill="url(#m1g)"/><path d="M16 9l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L16 9z" fill="#FFFBEB"/></svg>',
  medal2: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><defs><linearGradient id="m2g" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse"><stop stop-color="#F8FAFC"/><stop offset="0.55" stop-color="#94A3B8"/><stop offset="1" stop-color="#475569"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="9" fill="url(#m2g)"/><text x="16" y="21" text-anchor="middle" fill="#0F172A" font-family="Unbounded,Manrope,sans-serif" font-size="13" font-weight="800">2</text></svg>',
  medal3: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><defs><linearGradient id="m3g" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse"><stop stop-color="#FED7AA"/><stop offset="0.55" stop-color="#EA580C"/><stop offset="1" stop-color="#7C2D12"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="9" fill="url(#m3g)"/><text x="16" y="21" text-anchor="middle" fill="#FFF7ED" font-family="Unbounded,Manrope,sans-serif" font-size="13" font-weight="800">3</text></svg>'
};

const BRAND_SVGS = {
  // Маркетплейсы (оригинальные фирменные цвета)
  ozon: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#005BFF"/><circle cx="16" cy="16" r="7.2" stroke="#FFFFFF" stroke-width="3.2"/><circle cx="23.5" cy="9" r="2.4" fill="#F91155"/></svg>',
  wb: '<svg viewBox="0 0 32 32" fill="none"><defs><linearGradient id="wbg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#CB11AB"/><stop offset="1" stop-color="#6E11C9"/></linearGradient></defs><rect width="32" height="32" fill="url(#wbg)"/><text x="16" y="20.5" text-anchor="middle" fill="#FFFFFF" font-family="Manrope,sans-serif" font-size="13" font-weight="800" letter-spacing="-0.6">WB</text></svg>',
  ymarket: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#FFCC00"/><path d="M18.6 24h-2.9v-6.3h-1.1L11.5 24H8.4l3.5-6.9c-1.7-.7-2.7-2.1-2.7-4.1 0-2.9 2-4.7 5.5-4.7h3.9V24zm-2.9-13.2h-1.2c-1.7 0-2.6.9-2.6 2.3 0 1.5.9 2.3 2.6 2.3h1.2v-4.6z" fill="#141414"/><circle cx="23.5" cy="22" r="2.6" fill="#FC3F1D"/></svg>',
  dns: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#FF6B00"/><text x="16" y="20" text-anchor="middle" fill="#FFFFFF" font-family="Manrope,sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.2">DNS</text></svg>',
  mvideo: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#E31235"/><path d="M7.5 23V9h3.8l4.7 7.6L20.7 9h3.8v14h-3.4v-8.4l-4.1 6.5h-2L10.9 14.6V23H7.5z" fill="#FFFFFF"/></svg>',
  citilink: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#FF5200"/><path d="M21.2 12.2a6.4 6.4 0 100 7.6" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/></svg>',
  default: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#1E293B"/><path d="M8 12l2-4h12l2 4v11a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 018 23V12z" stroke="#22D3EE" stroke-width="2" stroke-linejoin="round"/><path d="M12.5 15.5a3.5 3.5 0 007 0" stroke="#A78BFA" stroke-width="2" stroke-linecap="round"/></svg>',

  // Банки и витрины (оригинальные фирменные цвета)
  sovcom: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#0046AD"/><path d="M21 10.5A7.5 7.5 0 1021 21.5" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/><circle cx="22.2" cy="16" r="3.4" fill="#FF2E5B"/></svg>',
  otp: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#52AE30"/><circle cx="16" cy="16" r="6.8" stroke="#FFFFFF" stroke-width="3.2"/><circle cx="16" cy="16" r="2.4" fill="#D9F99D"/></svg>',
  otp_premium: '<svg viewBox="0 0 32 32" fill="none"><defs><linearGradient id="otpg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#1E293B"/><stop offset="1" stop-color="#0F172A"/></linearGradient></defs><rect width="32" height="32" fill="url(#otpg)"/><circle cx="16" cy="16" r="7" stroke="#FACC15" stroke-width="2.8"/><circle cx="16" cy="16" r="2.6" fill="#52AE30"/></svg>',
  crediteurope: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#E31E24"/><path d="M16 7.5l2.4 5.2 5.6.7-4.1 3.9 1 5.6L16 20.1l-4.9 2.8 1-5.6-4.1-3.9 5.6-.7L16 7.5z" fill="#FFFFFF"/></svg>',
  alfa: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#EF3124"/><path d="M16 7.5L10.2 21h3.1l1.1-2.8h3.2l1.1 2.8h3.1L16 7.5zm-.8 8.3l.8-2.3.8 2.3h-1.6zM10 23.2h12v2.3H10v-2.3z" fill="#FFFFFF"/></svg>',
  yandex: '<svg viewBox="0 0 32 32" fill="none"><defs><linearGradient id="ypg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#1E1B4B"/><stop offset="1" stop-color="#111827"/></linearGradient></defs><rect width="32" height="32" fill="url(#ypg)"/><circle cx="16" cy="16" r="10.5" stroke="#FFCC00" stroke-width="2.4"/><path d="M18.6 22h-2.4v-5.2h-.9L12.7 22h-2.5l2.9-5.6c-1.4-.6-2.2-1.7-2.2-3.4 0-2.4 1.6-3.9 4.5-3.9h3.2V22zm-2.4-10.8h-1c-1.3 0-2 .7-2 1.9 0 1.2.7 1.9 2 1.9h1v-3.8z" fill="#FFFFFF"/></svg>',
  finuslugi: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#00A896"/><path d="M16 7v18M11 12.5c0-1.9 2.2-3.2 5-3.2s5 1.3 5 3.2-2.2 3.2-5 3.2-5-1.3-5-3.2z" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/><circle cx="22.5" cy="21.5" r="2.5" fill="#A7F3D0"/></svg>',
  uralsib: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#4B2884"/><path d="M10 10.5v7.2a6 6 0 0012 0v-7.2" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="11" r="2.3" fill="#38BDF8"/></svg>',
  renaissance: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#E20074"/><path d="M11 23V9h6.2c2.9 0 4.8 1.6 4.8 4.2 0 1.9-1 3.3-2.7 3.9L22.5 23h-3.4l-2.7-5.3h-2.3V23H11zm3.1-7.8h2.8c1.3 0 2-.7 2-1.8 0-1.1-.7-1.8-2-1.8h-2.8v3.6z" fill="#FFFFFF"/></svg>',
  mkb: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#B41E3A"/><path d="M7.5 23V9.5h3.4l5.1 7.3 5.1-7.3h3.4V23h-3.1v-8.1L16 22.1l-5.4-7.2V23H7.5z" fill="#FFFFFF"/></svg>',
  gpb: '<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" fill="#0057B6"/><path d="M16 6.5l7 9.5-7 9.5-7-9.5 7-9.5z" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/><circle cx="16" cy="16" r="2.6" fill="#38BDF8"/></svg>'
};

function brandIcon(id, size = 'sm') {
  const svg = BRAND_SVGS[id] || BRAND_SVGS.default;
  return `<span class="brand-ico brand-ico-${size}" aria-hidden="true">${svg}</span>`;
}

// Резервная база ставок (автоматически обновляется из rates.json на сайте)
const FALLBACK_RATES = {
  "updatedAt": "2026-12-17",
  "cbKeyRate": 21.0,
  "deposits": [
    {
      "id": "finuslugi",
      "bankId": "finuslugi",
      "bankName": "Финуслуги",
      "productName": "Финуслуги — Вклад",
      "promoRate": 22.0,
      "promoMonths": 3,
      "baseRate": 19.5,
      "minAmount": 10000,
      "note": "Повышенная ставка на первый вклад онлайн",
      "url": "https://trk.ppdu.ru/click/1OJn5ao8?erid=LjN8K926V&siteId=31998"
    },
    {
      "id": "yandex_save",
      "bankId": "yandex",
      "bankName": "Яндекс Банк",
      "productName": "Яндекс Сейвы",
      "promoRate": 21.0,
      "promoMonths": 2,
      "baseRate": 17.0,
      "minAmount": 1000,
      "note": "Ежедневный % и свободное снятие без потери дохода",
      "url": "https://trk.ppdu.ru/click?uid=375059&oid=2685&erid=2SDnjck9Tog&siteId=31998"
    },
    {
      "id": "ozon_deposit",
      "bankId": "ozon",
      "bankName": "Ozon Банк",
      "productName": "Ozon Банк — Вклад",
      "promoRate": 20.5,
      "promoMonths": 2,
      "baseRate": 18.0,
      "minAmount": 10000,
      "note": "Высокая ставка для новых вкладчиков",
      "url": "https://trk.ppdu.ru/click/QAfZ5oBt?erid=2SDnjf2bXCw&siteId=31998"
    },
    {
      "id": "mkb_deposit",
      "bankId": "mkb",
      "bankName": "МКБ",
      "productName": "МКБ — «Преимущество+»",
      "promoRate": 20.0,
      "promoMonths": 3,
      "baseRate": 18.5,
      "minAmount": 10000,
      "note": "Надёжный вклад на 3–6 месяцев",
      "url": "https://trk.ppdu.ru/click/pji06UQu?erid=*&siteId=31998"
    },
    {
      "id": "gpb_deposit",
      "bankId": "gpb",
      "bankName": "Газпромбанк",
      "productName": "Газпромбанк — Новые деньги",
      "promoRate": 20.5,
      "promoMonths": 2,
      "baseRate": 17.5,
      "minAmount": 15000,
      "note": "Повышенный % на новые средства",
      "url": "https://trk.ppdu.ru/click/L1x122vr?erid=2SDnjcaGMJR&siteId=31998"
    }
  ],
  "creditCards": [
    {
      "id": "sovcom_180",
      "bankId": "sovcom",
      "bankName": "Совкомбанк",
      "productName": "Совкомбанк — 180 дней без %",
      "graceMonths": 6,
      "minPaymentPct": 5,
      "note": "До 6 месяцев без процентов на покупки",
      "url": "https://trk.ppdu.ru/click/0acrCX7j?erid=2SDnjcQ4WF2&siteId=31998",
      "firstPurchaseBonusRub": 1500
    },
    {
      "id": "otp_120",
      "bankId": "otp",
      "bankName": "ОТП Банк",
      "productName": "ОТП Банк — 120 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "4 месяца без % и бесплатное обслуживание",
      "url": "https://trk.ppdu.ru/click/ev8GzSB8?erid=2SDnjee1d3Q&siteId=31998",
      "firstPurchaseBonusRub": 1000
    },
    {
      "id": "urban_card",
      "bankId": "crediteurope",
      "bankName": "Кредит Европа Банк",
      "productName": "Кредит Европа — URBAN CARD (120 дн. без %)",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "Участвует в зелёной цене Ozon + 4 месяца без %",
      "url": "https://trk.ppdu.ru/click/nlPNmva3?erid=2SDnjdLFXE2&siteId=31998",
      "firstPurchaseBonusRub": 1000
    },
    {
      "id": "uralsib_120",
      "bankId": "uralsib",
      "bankName": "Уралсиб",
      "productName": "Уралсиб — 120 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 3,
      "note": "Низкий обязательный платёж 3% в месяц",
      "url": "https://trk.ppdu.ru/click/R70DMyGX?erid=2SDnjbpvGx2&siteId=31998",
      "firstPurchaseBonusRub": 0
    },
    {
      "id": "renaissance_115",
      "bankId": "renaissance",
      "bankName": "Ренессанс",
      "productName": "Ренессанс — 115 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "Быстрое онлайн-одобрение без визита",
      "url": "https://trk.ppdu.ru/click/ItPNZcbx?erid=2SDnjdFo9iJ&siteId=31998",
      "firstPurchaseBonusRub": 0
    },
    {
      "id": "yandex_split",
      "bankId": "yandex",
      "bankName": "Яндекс Пэй",
      "productName": "Яндекс Супер Сплит",
      "graceMonths": 12,
      "isSplit": true,
      "downPaymentPct": 0,
      "note": "На Яндекс Маркете даёт 0% до 12 мес. и сохраняет скидку Яндекс Пэй",
      "url": "https://trk.ppdu.ru/click/kW1XXaDs?erid=2SDnjev9P6c&siteId=31998",
      "firstPurchaseBonusRub": 1000
    }
  ],
  "debitCards": [
    {
      "id": "otp_premium",
      "bankId": "otp",
      "bankName": "ОТП Банк",
      "productName": "ОТП Premium — повышенный кэшбэк",
      "cashbackPct": 5.0,
      "monthlyLimit": 25000,
      "hotFromPrice": 100000,
      "note": "Высокий лимит кэшбэка — идеально для крупных покупок от 100 000 ₽",
      "url": "https://trk.ppdu.ru/click/sr9LlaNi?erid=2SDnjcSVLt2&siteId=31998",
      "firstPurchaseBonusRub": 1500
    },
    {
      "id": "alfa_debit",
      "bankId": "alfa",
      "bankName": "Альфа-Банк",
      "productName": "Альфа-Банк — Дебетовая с кэшбэком",
      "cashbackPct": 3.0,
      "monthlyLimit": 5000,
      "hotFromPrice": 0,
      "note": "Кэшбэк рублями сразу после покупки",
      "url": "https://trk.ppdu.ru/click/FG8Br3KA?erid=2SDnjepJnux&siteId=31998",
      "firstPurchaseBonusRub": 1000
    }
  ],
  "renovationLoan": {
    "bankId": "alfa",
    "bankName": "Альфа-Банк",
    "productName": "Альфа-Банк — Кредит на ремонт и крупные покупки",
    "url": "https://trk.ppdu.ru/click/dqtIRoPb?erid=2SDnjdycyHE&siteId=31998"
  },
  "ozonPartnerBanks": [
    "ozon",
    "sovcom",
    "otp",
    "crediteurope"
  ],
  "ozonNonPartnerMarkupPct": 7.5,
  "ymarketPartnerBanks": [
    "yandex"
  ],
  "ymarketNonPartnerMarkupPct": 2.0,
  "wbWalletDiscountPct": 3.1
};

const BANK_FILTER_LIST = [
  { id: 'yandex', label: 'Яндекс' },
  { id: 'sovcom', label: 'Совкомбанк' },
  { id: 'otp', label: 'ОТП Банк' },
  { id: 'crediteurope', label: 'Кредит Европа' },
  { id: 'alfa', label: 'Альфа-Банк' },
  { id: 'ozon', label: 'Ozon Банк' },
  { id: 'finuslugi', label: 'Финуслуги' },
  { id: 'uralsib', label: 'Уралсиб' },
  { id: 'renaissance', label: 'Ренессанс' },
  { id: 'mkb', label: 'МКБ' },
  { id: 'gpb', label: 'Газпромбанк' }
];

const STORE_PROFILES = {
  ozon: {
    name: 'Ozon',
    shortName: 'Ozon',
    defaultMarkupPct: 18,
    cashHint: 'Впиши зелёную цену (действует с Ozon Картой, Совкомбанком, ОТП и Кредит Европа).',
    splitHint: 'Нажми «Поделить» и умножь платёж на 6 мес. (обычно +15–21%) или нажми «Не знаю».',
    steps: [
      '<strong>Проверь зелёную цену:</strong> на Ozon она работает не только с Ozon Картой, но и с кредитками <strong>Совкомбанка, ОТП и Кредит Европа Банка</strong>.',
      '<strong>Не верь кнопке «Поделить»:</strong> умножь платёж в месяц на 6 — там почти всегда зашита доплата <strong>+15–21%</strong>. А по кредитке Ozon вместо «до 140 дней» на деле часто дают <strong>до 78 дней</strong>.',
      '<strong>При оформлении карты банка</strong> сними галочку платных СМС (+149 ₽/мес) в приложении сразу после получения.'
    ]
  },
  wb: {
    name: 'Wildberries',
    shortName: 'WB',
    defaultMarkupPct: 3.1,
    cashHint: 'Цена с WB Кошельком — самая низкая цена в карточке товара.',
    splitHint: 'Цена без WB Кошелька или в рассрочку (обычно на ~3–5% выше).',
    steps: [
      '<strong>Сравни цену с WB Кошельком и без него:</strong> обычно разница всего <strong>~3%</strong>. Кредитка на 180 дней без % + вклад приносят ~9% и перекрывают эту разницу с запасом.',
      '<strong>Не торопись с рассрочкой WB:</strong> проверь итоговую сумму в корзине перед нажатием «Оплатить».',
      '<strong>Настрой напоминание в календарь (.ics)</strong> кнопкой справа — так ты точно не забудешь закрыть льготный период.'
    ]
  },
  ymarket: {
    name: 'Яндекс Маркет',
    shortName: 'Я.Маркет',
    defaultMarkupPct: 0,
    cashHint: 'Цена с картой Яндекс Пэй (обычно на 1–5% ниже цены без карты).',
    splitHint: 'На 2–12 мес. Супер Сплит часто даёт 0% (оставь пустым), а на 24 мес. переплата до +70%!',
    steps: [
      '<strong>Обязательно проверь скидку Яндекс Пэй:</strong> оплата чужой картой без Яндекс Пэй обычно сразу накидывает <strong>+8–10%</strong> к цене.',
      '<strong>Бери Супер Сплит на 2–12 мес. (0%), но избегай 24 мес.:</strong> на 24 месяца Яндекс добавляет огромную комиссию до +70%.',
      '<strong>Сними лишние галочки в корзине:</strong> «Замена на новый» (+240–1500 ₽) и доп. услуги часто предлагают рядом с кнопкой оплаты.'
    ]
  },
  dns: {
    name: 'DNS',
    shortName: 'DNS',
    defaultMarkupPct: 6,
    cashHint: 'Обычная цена на ценнике или со скидкой за онлайн-оплату.',
    splitHint: 'Итоговая сумма при выборе рассрочки 0-0-12 (часто туда зашивают доп. услуги).',
    steps: [
      '<strong>Проверь чек при рассрочке 0-0-12:</strong> часто в договор добавляют «Защиту покупки» или доп. гарантию на 2 500–5 000 ₽.',
      '<strong>Оплата кредиткой без % считается обычной покупкой:</strong> магазин не навяжет банковскую страховку, а твои деньги полежат на вкладе.',
      '<strong>На покупках от 100 000 ₽</strong> обрати внимание на карту <strong>ОТП Premium</strong> — у обычных карт кэшбэк режется лимитом 5 000 ₽.'
    ]
  },
  mvideo: {
    name: 'М.Видео / Эльдорадо',
    shortName: 'М.Видео',
    defaultMarkupPct: 6,
    cashHint: 'Цена при оплате сразу (с учётом скидки за онлайн-оплату).',
    splitHint: 'Итоговая сумма договора рассрочки в корзине или на кассе.',
    steps: [
      '<strong>Проверь, не пропадает ли скидка в рассрочке:</strong> в М.Видео/Эльдорадо рассрочка часто отменяет промокоды и бонусы.',
      '<strong>Убери из корзины страховку и доп. гарантию</strong> — по закону они не обязательны.',
      '<strong>Сравни рассрочку магазина с кредиткой на 180 дней без %:</strong> по кредитке ты забираешь все скидки магазина сразу.'
    ]
  },
  citilink: {
    name: 'Ситилинк',
    shortName: 'Ситилинк',
    defaultMarkupPct: 5,
    cashHint: 'Базовая цена при оплате сразу на сайте.',
    splitHint: 'Сумма при оформлении рассрочки (если отличается от цены сразу).',
    steps: [
      '<strong>Сравни итоговую сумму в корзине</strong> при выборе рассрочки и при оплате картой сразу.',
      '<strong>Проверь галочки страхования и СМС</strong> перед подписанием договора.',
      '<strong>Положи свободные деньги на вклад</strong> на время льготного периода кредитки (4–6 мес.).'
    ]
  },
  default: {
    name: 'Любой магазин',
    shortName: 'магазин',
    defaultMarkupPct: 5,
    cashHint: 'Сколько просит магазин, если оплатить всю сумму сегодня.',
    splitHint: 'Итоговая сумма частями, если она выше. Не знаешь — нажми «Не знаю».',
    steps: [
      '<strong>Умножь ежемесячный платёж на число месяцев:</strong> часто «рассрочка 0%» на деле дороже цены сразу на 5–20%.',
      '<strong>Проверь галочки в корзине перед оплатой:</strong> страховка, подписка за сплит и платные СМС легко съедают всю выгоду.',
      '<strong>Вставь ссылку на товар сверху</strong> — подскажем конкретные фишки именно для Ozon, WB, Яндекс Маркета или DNS.'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let ratesDB = FALLBACK_RATES;
  let isFullUnlocked = localStorage.getItem(CONFIG.storageKey) === '1';
  let excludedBanks = new Set();
  let cashPreset = 'full';
  let currentBestStrategy = null;
  let lastFetchedWbId = null;

  try {
    const savedEx = JSON.parse(localStorage.getItem(CONFIG.excludedBanksKey) || '[]');
    if (Array.isArray(savedEx)) excludedBanks = new Set(savedEx);
  } catch {}

  // DOM элементы
  const productQueryInput = document.getElementById('productQueryInput');
  const clearProductBtn = document.getElementById('clearProductBtn');
  const detectedStoreBadge = document.getElementById('detectedStoreBadge');
  const wbFetchStatus = document.getElementById('wbFetchStatus');
  const marketplaceLinks = document.getElementById('marketplaceLinks');

  const cashPriceInput = document.getElementById('cashPriceInput');
  const cashPriceRange = document.getElementById('cashPriceRange');
  const cashPriceFormatted = document.getElementById('cashPriceFormatted');
  const cashPriceHint = document.getElementById('cashPriceHint');

  const splitPriceInput = document.getElementById('splitPriceInput');
  const autoSplitPriceBtn = document.getElementById('autoSplitPriceBtn');
  const toggleMulHelperBtn = document.getElementById('toggleMulHelperBtn');
  const mulHelperBox = document.getElementById('mulHelperBox');
  const mulMonthlyInput = document.getElementById('mulMonthlyInput');
  const mulMonthsInput = document.getElementById('mulMonthsInput');
  const applyMulBtn = document.getElementById('applyMulBtn');
  const splitPriceHint = document.getElementById('splitPriceHint');
  const swapPricesAlert = document.getElementById('swapPricesAlert');
  const swapPricesBtn = document.getElementById('swapPricesBtn');
  const markupBanner = document.getElementById('markupBanner');

  const presetPills = document.querySelectorAll('.preset-pill');
  const cashOnHandInput = document.getElementById('cashOnHandInput');
  const cashOnHandFormatted = document.getElementById('cashOnHandFormatted');
  const cashShareBadge = document.getElementById('cashShareBadge');

  const guideSubtitle = document.getElementById('guideSubtitle');
  const storeGuideSteps = document.getElementById('storeGuideSteps');
  const trapsTotalBadge = document.getElementById('trapsTotalBadge');
  const trapsSumChip = document.getElementById('trapsSumChip');
  const trapSubCheck = document.getElementById('trapSubCheck');
  const trapInsCheck = document.getElementById('trapInsCheck');
  const trapSmsCheck = document.getElementById('trapSmsCheck');

  const bankFilterChips = document.getElementById('bankFilterChips');
  const excludedCountBadge = document.getElementById('excludedCountBadge');

  const monthsInput = document.getElementById('monthsInput');
  const downPaymentPctInput = document.getElementById('downPaymentPctInput');
  const salaryBudgetInput = document.getElementById('salaryBudgetInput');
  const capitalizationCheck = document.getElementById('capitalizationCheck');

  const verdictKicker = document.getElementById('verdictKicker');
  const winnerBadge = document.getElementById('winnerBadge');
  const verdictBrandLogos = document.getElementById('verdictBrandLogos');
  const verdictStrategyName = document.getElementById('verdictStrategyName');
  const verdictMainValue = document.getElementById('verdictMainValue');
  const verdictSubtext = document.getElementById('verdictSubtext');

  const hcStoreLabel = document.getElementById('hcStoreLabel');
  const hcStoreVal = document.getElementById('hcStoreVal');
  const hcBestLabel = document.getElementById('hcBestLabel');
  const hcBestVal = document.getElementById('hcBestVal');
  const hcDiffText = document.getElementById('hcDiffText');

  const downloadIcsBtn = document.getElementById('downloadIcsBtn');
  const shareCalcBtn = document.getElementById('shareCalcBtn');
  const shareTgBtn = document.getElementById('shareTgBtn');
  const actionToast = document.getElementById('actionToast');

  const rankingList = document.getElementById('rankingList');
  const ratesUpdatedDate = document.getElementById('ratesUpdatedDate');

  const scheduleHeadRow = document.getElementById('scheduleHeadRow');
  const scheduleBody = document.getElementById('scheduleBody');
  const proLockBox = document.getElementById('proLockBox');
  const buyFullBtn = document.getElementById('buyFullBtn');
  const paymentStatusMsg = document.getElementById('paymentStatusMsg');
  const formulaDetails = document.getElementById('formulaDetails');

  // Правовое модальное окно
  const legalModal = document.getElementById('legalModal');
  const legalModalTitle = document.getElementById('legalModalTitle');
  const legalModalBody = document.getElementById('legalModalBody');
  const legalModalClose = document.getElementById('legalModalClose');
  const footerLinkBtns = document.querySelectorAll('.footer-link-btn');

  const legalDocs = {
    privacy: {
      title: 'Политика конфиденциальности',
      html: `
        <p>Сервис «Рассрочка Стратег» (AppLab) не собирает и не передаёт третьим лицам персональные данные, введённые в поля калькулятора.</p>
        <p>Все расчёты выполняются непосредственно на вашем устройстве. Локальное хранилище браузера используется исключительно для сохранения выбранных настроек и статуса оплаченного расширенного доступа.</p>
        <p>При переходе по внешним ссылкам на сайты банков, маркетплейсов и платёжных провайдеров действуют политики конфиденциальности соответствующих сервисов.</p>
      `
    },
    terms: {
      title: 'Пользовательское соглашение',
      html: `
        <p>Калькулятор «Рассрочка Стратег» предоставляется в информационно-справочных целях. Результаты расчётов являются ориентировочными и не заменяют индивидуальные условия договора с банком или продавцом.</p>
        <p>Информация на сайте не является публичной офертой (ст. 437 ГК РФ), банковской услугой или индивидуальной инвестиционной рекомендацией.</p>
        <p>Перед оформлением рассрочки, кредитной карты или вклада обязательно проверяйте итоговый график платежей, комиссии и тарифы в официальных документах банка.</p>
      `
    },
    ads: {
      title: 'О партнёрских ссылках и рекламе',
      html: `
        <p>В рейтинге связок размещены партнёрские (рекламные) ссылки на финансовые продукты банков и витрины вкладов с обязательной маркировкой и идентификатором рекламы в соответствии с требованиями Федерального закона «О рекламе».</p>
        <p>Переход и оформление продукта по этим ссылкам для вас абсолютно бесплатны и не ухудшают условия банка — при этом сервис получает партнёрское вознаграждение, что позволяет развивать калькулятор бесплатно.</p>
      `
    }
  };

  footerLinkBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = legalDocs[btn.dataset.modal];
      if (!doc) return;
      legalModalTitle.textContent = doc.title;
      legalModalBody.innerHTML = doc.html;
      legalModal.classList.remove('hidden');
    });
  });

  legalModalClose.addEventListener('click', () => legalModal.classList.add('hidden'));
  legalModal.addEventListener('click', (e) => {
    if (e.target === legalModal) legalModal.classList.add('hidden');
  });

  const clamp = (val, min, max, fallback = 0) => {
    const n = parseFloat(val);
    return Number.isNaN(n) ? fallback : Math.min(max, Math.max(min, n));
  };

  const formatRub = (num) => `${Math.round(num).toLocaleString('ru-RU')} ₽`;

  function showToast(text) {
    actionToast.textContent = text;
    actionToast.classList.remove('hidden');
    clearTimeout(window._rsToastTimer);
    window._rsToastTimer = setTimeout(() => actionToast.classList.add('hidden'), 3400);
  }

  function pulsePriceInput() {
    cashPriceInput.classList.add('input-pulse');
    setTimeout(() => cashPriceInput.classList.remove('input-pulse'), 1800);
  }

  // Попытка автоматически подгрузить цену и название с Wildberries по артикулу
  async function tryFetchWildberriesPrice(nmId) {
    if (!nmId || nmId === lastFetchedWbId) return;
    lastFetchedWbId = nmId;
    wbFetchStatus.innerHTML = `${UI_SVGS.spinner} Пробуем подтянуть цену с Wildberries...`;
    wbFetchStatus.classList.remove('hidden');

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3000);
      const url = `https://card.wb.ru/cards/v2/detail?appType=1&curr=rub&dest=-1257786&nm=${encodeURIComponent(nmId)}`;
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('WB status');
      const data = await res.json();
      const prod = data?.data?.products?.[0];
      if (!prod) throw new Error('No product');

      const priceObj = prod.sizes?.find((s) => s.price)?.price;
      const totalKop = priceObj?.total || priceObj?.product || 0;
      if (totalKop > 0) {
        const rub = Math.round(totalKop / 100);
        const walletRub = Math.round(rub * (1 - (ratesDB.wbWalletDiscountPct || 3.1) / 100));
        cashPriceInput.value = walletRub;
        cashPriceRange.value = Math.min(Number(cashPriceRange.max), walletRub);
        splitPriceInput.value = rub;
        wbFetchStatus.innerHTML = `${UI_SVGS.check} Подтянуто с WB: ${prod.name || 'товар'} (~${formatRub(walletRub)} с кошельком / ${formatRub(rub)} без)`;
        pulsePriceInput();
        calculate();
        return;
      }
      throw new Error('Zero price');
    } catch {
      wbFetchStatus.textContent = 'Впиши цену с экрана Wildberries в поле ниже — остальное посчитаем сами.';
      pulsePriceInput();
    }
  }

  // Определение магазина и названия товара из ссылки или текста
  function parseProductInput(raw) {
    const text = String(raw || '').trim();
    const low = text.toLowerCase();
    let storeKey = 'default';
    let wbArticle = null;

    if (low.includes('ozon.ru')) storeKey = 'ozon';
    else if (low.includes('wildberries.ru') || low.includes('wb.ru')) {
      storeKey = 'wb';
      const m = text.match(/catalog\/(\d+)/i);
      if (m) wbArticle = m[1];
    } else if (low.includes('market.yandex.ru')) storeKey = 'ymarket';
    else if (low.includes('dns-shop.ru')) storeKey = 'dns';
    else if (low.includes('mvideo.ru') || low.includes('eldorado.ru')) storeKey = 'mvideo';
    else if (low.includes('citilink.ru')) storeKey = 'citilink';

    let searchQuery = '';
    if (/^https?:\/\//i.test(text)) {
      try {
        const u = new URL(text);
        const parts = u.pathname.split('/').filter(Boolean);
        const slug = parts.find((p) => p.includes('-') && p.length > 5 && !/^\d+$/.test(p)) || '';
        if (slug) {
          searchQuery = decodeURIComponent(slug)
            .replace(/-\d{6,}$/g, '')
            .replace(/[-_]+/g, ' ')
            .trim();
        }
      } catch {}
    } else if (text.length > 1) {
      searchQuery = text;
    }

    return { storeKey, profile: STORE_PROFILES[storeKey], searchQuery, wbArticle };
  }

  function renderMarketplaceLinks(parsed, cashPrice) {
    const q = parsed.searchQuery || 'товар';
    const enc = encodeURIComponent(q);
    const maxP = Math.round(cashPrice * 1.05);
    const items = [
      { id: 'wb', label: 'Wildberries', url: `https://www.wildberries.ru/catalog/0/search.aspx?search=${enc}` },
      { id: 'ozon', label: 'Ozon', url: `https://www.ozon.ru/search/?text=${enc}&from_global=true` },
      { id: 'ymarket', label: 'Яндекс Маркет', url: `https://market.yandex.ru/search?text=${enc}&priceto=${maxP}` },
      { id: 'dns', label: 'DNS', url: `https://www.dns-shop.ru/search/?q=${enc}` },
      { id: 'mvideo', label: 'М.Видео', url: `https://www.mvideo.ru/product-list-page?q=${enc}` }
    ];

    marketplaceLinks.innerHTML = items
      .filter((it) => it.id !== parsed.storeKey)
      .map((it) => `<a class="mp-link" data-mp="${it.id}" href="${it.url}" target="_blank" rel="noopener noreferrer">${brandIcon(it.id, 'xs')}<span>${it.label}</span>${UI_SVGS.arrowUpRight}</a>`)
      .join('');
  }

  function renderBankFilterChips() {
    bankFilterChips.innerHTML = BANK_FILTER_LIST.map((b) => {
      const isEx = excludedBanks.has(b.id);
      return `<button type="button" class="bank-chip ${isEx ? 'excluded' : ''}" data-bank-id="${b.id}">${brandIcon(b.id, 'xs')}<span>${b.label}</span></button>`;
    }).join('');

    const cnt = excludedBanks.size;
    excludedCountBadge.textContent = cnt > 0 ? `Исключено: ${cnt}` : 'Ни одного';

    bankFilterChips.querySelectorAll('.bank-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bankId;
        if (excludedBanks.has(id)) excludedBanks.delete(id);
        else excludedBanks.add(id);
        try {
          localStorage.setItem(CONFIG.excludedBanksKey, JSON.stringify([...excludedBanks]));
        } catch {}
        renderBankFilterChips();
        calculate();
      });
    });
  }

  function simulateCreditCardDeposit(price, cashOnHand, card, deposit, capitalize) {
    const months = card.graceMonths;
    const minPct = card.minPaymentPct || 5;
    let balance = Math.min(price, cashOnHand);
    let debt = price;
    let totalInterest = 0;
    const rows = [];

    for (let m = 1; m <= months; m++) {
      const startBal = balance;
      const annualRate = m <= (deposit.promoMonths || 2) ? deposit.promoRate : deposit.baseRate;
      const interest = startBal * (annualRate / 100 / 12);
      totalInterest += interest;

      const payment = m < months ? debt * (minPct / 100) : debt;
      debt = Math.max(0, debt - payment);

      const beforePay = capitalize ? startBal + interest : startBal;
      balance = Math.max(0, beforePay - payment);
      rows.push({ month: m, balance: startBal, interest, payment, debtLeft: debt });
    }

    return { totalInterest, rows, months };
  }

  function simulateSplitDeposit(splitTotal, cashOnHand, downPct, months, deposit, capitalize) {
    const downRub = splitTotal * (downPct / 100);
    const monthlyPay = Math.max(0, splitTotal - downRub) / months;
    let balance = Math.max(0, cashOnHand - downRub);
    let totalInterest = 0;
    const rows = [];

    for (let m = 1; m <= months; m++) {
      const startBal = balance;
      const annualRate = m <= (deposit.promoMonths || 2) ? deposit.promoRate : deposit.baseRate;
      const interest = startBal * (annualRate / 100 / 12);
      totalInterest += interest;

      const beforePay = capitalize ? startBal + interest : startBal;
      balance = Math.max(0, beforePay - monthlyPay);
      rows.push({ month: m, balance: startBal, interest, payment: monthlyPay, debtLeft: Math.max(0, splitTotal - downRub - monthlyPay * m) });
    }

    return { totalInterest, rows, monthlyPay, downRub };
  }

  function renderSchedule(rows) {
    const freeLimit = 3;
    const visible = isFullUnlocked ? rows : rows.slice(0, freeLimit);
    scheduleHeadRow.innerHTML = '<th>Мес.</th><th>На вкладе</th><th>Доход %</th><th>Платёж</th><th>Остаток долга</th>';

    const frag = document.createDocumentFragment();
    visible.forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${r.month} мес.</td>
        <td>${formatRub(r.balance)}</td>
        <td class="interest-cell">+${formatRub(r.interest)}</td>
        <td>${formatRub(r.payment)}</td>
        <td class="debt-cell">${formatRub(r.debtLeft || 0)}</td>
      `;
      frag.appendChild(tr);
    });

    scheduleBody.replaceChildren(frag);
    proLockBox.classList.toggle('hidden', isFullUnlocked || rows.length <= freeLimit);
  }

  function buildShareUrl() {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('price', Math.round(clamp(cashPriceInput.value, 1000, 50000000, 60000)));
    const sp = clamp(splitPriceInput.value, 0, 50000000, 0);
    if (sp > 0) url.searchParams.set('split', Math.round(sp));
    url.searchParams.set('cash', Math.round(clamp(cashOnHandInput.value, 0, 50000000, 0)));
    url.searchParams.set('m', Math.round(clamp(monthsInput.value, 2, 36, 6)));
    const q = productQueryInput.value.trim();
    if (q) url.searchParams.set('q', q.slice(0, 120));
    return url.toString();
  }

  function buildShareMessage() {
    const price = clamp(cashPriceInput.value, 1000, 50000000, 60000);
    const parsed = parseProductInput(productQueryInput.value);
    const title = parsed.searchQuery ? `«${parsed.searchQuery}»` : 'покупки';
    const best = currentBestStrategy;
    const url = buildShareUrl();
    if (!best) return `Посмотри расчёт выгодной оплаты ${title} за ${formatRub(price)}: ${url}`;
    return `Посчитал, как выгоднее купить ${title} за ${formatRub(price)}:\nЛучший вариант — ${best.title} (${best.termLabel}): итого ${formatRub(best.finalCost)} (экономия ${formatRub(best.savingsVsStore)} против рассрочки ${parsed.profile.shortName}).\nОткрой готовый расчёт: ${url}`;
  }

  function downloadIcsReminders() {
    const best = currentBestStrategy;
    const months = best && best.months ? best.months : Math.round(clamp(monthsInput.value, 2, 36, 6));
    const title = best ? best.title : 'Рассрочка / Кредитка';
    const now = new Date();
    const dtFmt = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

    const events = [];
    for (let m = 1; m <= months; m++) {
      const payDate = new Date(now.getFullYear(), now.getMonth() + m, now.getDate());
      const remDate = new Date(payDate.getTime() - (m === months ? 5 : 3) * 86400000);
      const summary = m === months
        ? `ФИНАЛЬНЫЙ платёж (закрыть льготный период): ${title}`
        : `Платёж №${m} из ${months}: ${title}`;
      events.push(
        'BEGIN:VEVENT',
        `DTSTART;VALUE=DATE:${dtFmt(remDate)}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:Напоминание из Рассрочка Стратег (AppLab). Внесите платёж вовремя, чтобы сохранить 0%.`,
        'END:VEVENT'
      );
    }

    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AppLab//RassrochkaStrateg//RU', ...events, 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'rassrochka_napominaniya.ics';
    a.click();
    showToast('Напоминания (.ics) скачаны — открой файл, чтобы добавить в календарь');
  }

  function calculate() {
    const parsed = parseProductInput(productQueryInput.value);
    detectedStoreBadge.innerHTML = `${brandIcon(parsed.storeKey, 'xs')}<span>${parsed.profile.name}</span>`;
    cashPriceHint.textContent = parsed.profile.cashHint;
    splitPriceHint.textContent = parsed.profile.splitHint;
    clearProductBtn.classList.toggle('hidden', !productQueryInput.value.trim());

    // Пошаговый гид под конкретный магазин
    guideSubtitle.textContent = `Где прячут переплату в «${parsed.profile.name}»`;
    storeGuideSteps.innerHTML = parsed.profile.steps.map((s) => `<li>${s}</li>`).join('');

    const cashPrice = clamp(cashPriceInput.value, 1000, 50000000, 60000);
    cashPriceFormatted.textContent = formatRub(cashPrice);

    if (cashPreset === 'full') cashOnHandInput.value = Math.round(cashPrice);
    else if (cashPreset === 'half') cashOnHandInput.value = Math.round(cashPrice * 0.5);
    else if (cashPreset === 'none') cashOnHandInput.value = 0;

    const cashOnHand = clamp(cashOnHandInput.value, 0, 50000000, 0);
    cashOnHandFormatted.textContent = formatRub(cashOnHand);
    const cashPct = cashPrice > 0 ? Math.min(100, Math.round((cashOnHand / cashPrice) * 100)) : 0;
    cashShareBadge.textContent = cashPct >= 100 ? 'Вся сумма' : (cashPct === 0 ? 'До зарплаты' : `На руках ${cashPct}%`);

    renderMarketplaceLinks(parsed, cashPrice);

    const months = Math.round(clamp(monthsInput.value, 2, 36, 6));
    const downPct = clamp(downPaymentPctInput.value, 0, 80, 0);
    const salaryBudget = clamp(salaryBudgetInput.value, 1000, 5000000, 20000);
    const capitalize = capitalizationCheck.checked;

    // Цена в сплит / рассрочку и проверка перепутанных полей
    const rawSplitVal = splitPriceInput.value.trim();
    const rawSplitNum = rawSplitVal ? clamp(rawSplitVal, 0, 50000000, 0) : 0;
    const isSwapped = rawSplitNum > 0 && rawSplitNum < cashPrice;
    swapPricesAlert.classList.toggle('hidden', !isSwapped);

    autoSplitPriceBtn.textContent = rawSplitVal ? 'Сбросить' : 'Не знаю (подставить)';

    let effectiveSplitPrice = cashPrice;
    let isEstimatedMarkup = false;
    if (rawSplitNum >= cashPrice) {
      effectiveSplitPrice = rawSplitNum;
    } else if (!rawSplitVal && parsed.profile.defaultMarkupPct > 0) {
      effectiveSplitPrice = Math.round(cashPrice * (1 + parsed.profile.defaultMarkupPct / 100));
      isEstimatedMarkup = true;
    }

    // Скрытые подвохи из корзины (если пользователь добавил вручную)
    const trapSubRub = trapSubCheck.checked ? 299 * months : 0;
    const trapInsRub = trapInsCheck.checked ? 2500 : 0;
    const trapSmsRub = trapSmsCheck.checked ? 149 * months : 0;
    const totalTrapsRub = trapSubRub + trapInsRub + trapSmsRub;
    trapsSumChip.textContent = totalTrapsRub > 0 ? `+${formatRub(totalTrapsRub)}` : '0 ₽';
    trapsTotalBadge.textContent = totalTrapsRub > 0 ? `+${formatRub(totalTrapsRub)}` : 'Чек-лист';

    const storeTotalOutlay = effectiveSplitPrice + totalTrapsRub;
    const storeMarkupRub = Math.max(0, effectiveSplitPrice - cashPrice);
    const totalStoreExtraRub = storeMarkupRub + totalTrapsRub;
    const totalStoreExtraPct = cashPrice > 0 ? (totalStoreExtraRub / cashPrice) * 100 : 0;
    const storeMonthlyPay = storeTotalOutlay / months;

    if (parsed.storeKey === 'ymarket' && totalStoreExtraRub === 0) {
      markupBanner.classList.remove('hidden');
      markupBanner.classList.add('is-clean');
      markupBanner.innerHTML = `${UI_SVGS.check}<div><strong>Яндекс Маркет:</strong> Супер Сплит на 2–12 мес. даёт <strong>0% переплаты</strong> и сохраняет цену Пэй. Но <strong>избегай 24 мес.</strong> — там комиссия до +70%!</div>`;
    } else if (totalStoreExtraRub > 0) {
      markupBanner.classList.remove('hidden', 'is-clean');
      if (parsed.storeKey === 'ozon') {
        markupBanner.innerHTML = isEstimatedMarkup
          ? `${UI_SVGS.warn}<div><strong>Осторожно с рассрочкой Ozon («Поделить»):</strong> на 6–24 мес. туда часто зашивают доплату <strong>~15–21% (+${formatRub(totalStoreExtraRub)})</strong>, а по кредитке Ozon вместо «до 140 дней» часто дают <strong>до 78 дней</strong>. Ниже — честное сравнение с зелёной ценой.</div>`
          : `${UI_SVGS.warn}<div><strong>Скрытая переплата в рассрочке Ozon:</strong> +${formatRub(totalStoreExtraRub)} (+${totalStoreExtraPct.toFixed(1)}% к зелёной цене). Кредитки банков-партнёров ниже сохраняют зелёную цену и дают до 120–180 дней без %.</div>`;
      } else {
        markupBanner.innerHTML = isEstimatedMarkup
          ? `${UI_SVGS.scale}<div><strong>Ориентир для ${parsed.profile.name}:</strong> в рассрочке/без кошелька цена обычно выше на <strong>+${totalStoreExtraPct.toFixed(1)}% (+${formatRub(totalStoreExtraRub)})</strong>. Можешь вписать точную сумму выше.</div>`
          : `${UI_SVGS.warn}<div><strong>Обнаружена переплата рассрочки:</strong> +${formatRub(totalStoreExtraRub)} (+${totalStoreExtraPct.toFixed(1)}% к цене сразу)${totalTrapsRub > 0 ? `, включая ${formatRub(totalTrapsRub)} допов` : ''}.</div>`;
      }
    } else {
      markupBanner.classList.remove('hidden');
      markupBanner.classList.add('is-clean');
      markupBanner.innerHTML = `${UI_SVGS.check}<div><strong>Цена в рассрочку равна цене сразу (0% переплаты)</strong> — сравним, сколько принесут вклад и кэшбэк.</div>`;
    }

    // Подбор доступных банков (с учётом фильтра «Какие банки у тебя уже есть»)
    const availDeposits = (ratesDB.deposits || []).filter((d) => !excludedBanks.has(d.bankId));
    const availCredits = (ratesDB.creditCards || []).filter((c) => !excludedBanks.has(c.bankId));
    const availDebits = (ratesDB.debitCards || []).filter((c) => !excludedBanks.has(c.bankId));

    const pickBestDeposit = (forMonths) => {
      const list = availDeposits.length ? availDeposits : ratesDB.deposits;
      let best = list[0];
      let bestScore = -1;
      list.forEach((d) => {
        const pM = Math.min(forMonths, d.promoMonths || 2);
        const avgRate = (d.promoRate * pM + d.baseRate * Math.max(0, forMonths - pM)) / Math.max(1, forMonths);
        if (avgRate > bestScore) {
          bestScore = avgRate;
          best = d;
        }
      });
      return best;
    };

    // Реальная итоговая стоимость покупки через магазин (цена сплита/рассрочки + отмеченные допы)
    const storeDep = pickBestDeposit(months);
    const storeSim = simulateSplitDeposit(storeTotalOutlay, cashOnHand, downPct, months, storeDep, capitalize);
    const storeNetRub = -totalStoreExtraRub;
    const storeFinalCost = storeTotalOutlay;

    const strategies = [];
    const hasFullCash = cashOnHand >= cashPrice;
    const isPartialCash = cashOnHand > 0 && cashOnHand < cashPrice;

    const isOzonStore = parsed.storeKey === 'ozon';
    const isYMarketStore = parsed.storeKey === 'ymarket';
    const isWbStore = parsed.storeKey === 'wb';

    const ozonPartners = new Set(ratesDB.ozonPartnerBanks || ['ozon', 'sovcom', 'otp', 'crediteurope']);
    const ozonNonPartnerPct = ratesDB.ozonNonPartnerMarkupPct || 7.5;
    const ymarketPartners = new Set(ratesDB.ymarketPartnerBanks || ['yandex']);
    const ymarketNonPartnerPct = ratesDB.ymarketNonPartnerMarkupPct ?? 2.0;
    const wbWalletPct = ratesDB.wbWalletDiscountPct || 3.1;

    function getStoreAdjustment(bankId, isSplitCard) {
      if (isOzonStore) {
        const ok = ozonPartners.has(bankId);
        return {
          penaltyRub: ok ? 0 : Math.round(cashPrice * (ozonNonPartnerPct / 100)),
          badgeHtml: ok
            ? `<span class="ozon-badge ozon-badge-green">${UI_SVGS.check}<span>Зелёная цена Ozon</span></span>`
            : `<span class="ozon-badge ozon-badge-warn">Без скидки Ozon (+${ozonNonPartnerPct}%)</span>`,
          partnerOk: ok
        };
      }
      if (isYMarketStore) {
        const ok = ymarketPartners.has(bankId);
        return {
          penaltyRub: ok ? 0 : Math.round(cashPrice * (ymarketNonPartnerPct / 100)),
          badgeHtml: ok
            ? `<span class="ozon-badge ozon-badge-green">${UI_SVGS.check}<span>Скидка Яндекс Пэй + 0%</span></span>`
            : `<span class="ozon-badge ozon-badge-warn">Без скидки Я.Пэй (+${ymarketNonPartnerPct}%)</span>`,
          partnerOk: ok
        };
      }
      if (isWbStore) {
        const pen = Math.round(cashPrice * (wbWalletPct / 100));
        return {
          penaltyRub: pen,
          badgeHtml: '<span class="ozon-badge ozon-badge-warn">Цена без WB Кошелька (+3.1%)</span>',
          partnerOk: false
        };
      }
      return { penaltyRub: 0, badgeHtml: '', partnerOk: true };
    }

    function buildTermDiffNote(cardMonths) {
      if (isOzonStore && cardMonths >= 4) {
        const ratio = (cardMonths / 2.6).toFixed(1);
        return `срок ${cardMonths} мес. (дольше кредитки Ozon 78 дн. в ${ratio}×)`;
      }
      if (cardMonths > months) {
        return `срок ${cardMonths} мес. вместо ${months} мес. в ${parsed.profile.shortName} (платёж ниже)`;
      }
      if (cardMonths < months) {
        return `срок ${cardMonths} мес. (короче рассрочки ${parsed.profile.shortName} ${months} мес.)`;
      }
      return `срок ${cardMonths} мес. без переплаты`;
    }

    // 1. Связки «Кредитная карта без % / Сплит + Лучший вклад»
    availCredits.forEach((card) => {
      const adj = getStoreAdjustment(card.bankId, Boolean(card.isSplit));
      const effPrice = cashPrice + adj.penaltyRub;
      const cardMonths = card.isSplit
        ? (isYMarketStore ? Math.min(12, Math.max(months, 6)) : months)
        : card.graceMonths;

      if (card.isSplit) {
        const dep = pickBestDeposit(cardMonths);
        const sim = simulateSplitDeposit(effPrice, cashOnHand, card.downPaymentPct || 0, cardMonths, dep, capitalize);
        const bonusRub = card.firstPurchaseBonusRub || 0;
        const benefitRub = sim.totalInterest + bonusRub - adj.penaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const finalCost = cashPrice - benefitRub;
        const savingsVsStore = storeFinalCost - finalCost;
        const missing = Math.max(0, effPrice - cashOnHand);
        const needMonthly = missing > 0 ? missing / cardMonths : 0;
        const bonusBadge = bonusRub > 0 ? `<span class="bonus-pill">+${formatRub(bonusRub)} бонус</span>` : '';

        strategies.push({
          id: `${card.id}_${dep.id}`,
          type: 'split_combo',
          brandIds: cashOnHand > 0 ? [card.bankId, dep.bankId] : [card.bankId],
          title: cashOnHand > 0 ? `${card.productName} + ${dep.productName}` : card.productName,
          badgeHtml: adj.badgeHtml + bonusBadge,
          termLabel: `${cardMonths} мес. без %`,
          termDiffNote: buildTermDiffNote(cardMonths),
          months: cardMonths,
          benefitRub,
          benefitPct,
          finalCost,
          savingsVsStore,
          monthlyNeed: needMonthly,
          desc: cashOnHand > 0
            ? `Оплачиваешь частями за ${cardMonths} мес., а ${formatRub(cashOnHand)} работают на «${dep.productName}» (${dep.promoRate}%) и приносят +${formatRub(sim.totalInterest)}.`
            : `Делит покупку на ${cardMonths} мес. по ${formatRub(effPrice / cardMonths)}/мес без первого взноса.`,
          rows: sim.rows,
          buttons: cashOnHand > 0
            ? [
                { label: card.bankName + ' — Сплит', url: card.url, primary: true, bankId: card.bankId },
                { label: dep.bankName + ' — Вклад', url: dep.url, primary: false, bankId: dep.bankId }
              ]
            : [{ label: card.productName, url: card.url, primary: true, bankId: card.bankId }]
        });
      } else {
        const dep = pickBestDeposit(cardMonths);
        const sim = simulateCreditCardDeposit(effPrice, cashOnHand, card, dep, capitalize);
        const bonusRub = card.firstPurchaseBonusRub || 0;
        const benefitRub = sim.totalInterest + bonusRub - adj.penaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const finalCost = cashPrice - benefitRub;
        const savingsVsStore = storeFinalCost - finalCost;
        const missing = Math.max(0, effPrice - cashOnHand);
        const needMonthly = missing > 0 ? missing / cardMonths : 0;
        const bonusBadge = bonusRub > 0 ? `<span class="bonus-pill">+${formatRub(bonusRub)} бонус</span>` : '';

        let desc = '';
        if (hasFullCash) {
          desc = adj.penaltyRub > 0
            ? `Вклад «${dep.productName}» (${dep.promoRate}%) принесёт +${formatRub(sim.totalInterest)}${bonusRub > 0 ? ` + бонус ${formatRub(bonusRub)}` : ''}, но разница цены магазина (−${formatRub(adj.penaltyRub)}) влияет на итог.`
            : `Покупаешь кредиткой по лучшей цене, ${formatRub(cashOnHand)} лежат на «${dep.productName}» (${dep.promoRate}%, +${formatRub(sim.totalInterest)})${bonusRub > 0 ? ` + приветственный бонус ${formatRub(bonusRub)}` : ''}.`;
        } else if (isPartialCash) {
          desc = `Кладёшь свои ${formatRub(cashOnHand)} на вклад (+${formatRub(sim.totalInterest)})${bonusRub > 0 ? ` + бонус ${formatRub(bonusRub)}` : ''}, а остаток ${formatRub(missing)} гасишь по ${formatRub(needMonthly)}/мес за ${cardMonths} мес.`;
        } else {
          desc = `Откладывай по ${formatRub(needMonthly)}/мес, чтобы закрыть всю сумму за ${cardMonths} мес. без процентов${bonusRub > 0 ? ` + бонус ${formatRub(bonusRub)} за первую покупку` : ''}.`;
        }

        strategies.push({
          id: `${card.id}_${dep.id}`,
          type: 'credit_combo',
          brandIds: cashOnHand > 0 ? [card.bankId, dep.bankId] : [card.bankId],
          title: cashOnHand > 0 ? `${card.productName} + ${dep.productName}` : card.productName,
          badgeHtml: adj.badgeHtml + bonusBadge,
          termLabel: `${cardMonths} мес. без %`,
          termDiffNote: buildTermDiffNote(cardMonths),
          months: cardMonths,
          benefitRub,
          benefitPct,
          finalCost,
          savingsVsStore,
          monthlyNeed: needMonthly,
          desc,
          rows: sim.rows,
          buttons: cashOnHand > 0
            ? [
                { label: card.bankName + ' — Карта', url: card.url, primary: true, bankId: card.bankId },
                { label: dep.bankName + ' — Вклад', url: dep.url, primary: false, bankId: dep.bankId }
              ]
            : [{ label: card.productName, url: card.url, primary: true, bankId: card.bankId }]
        });
      }
    });

    // 2. Дебетовые карты с кэшбэком (если есть вся сумма)
    if (hasFullCash) {
      availDebits.forEach((card) => {
        const adj = getStoreAdjustment(card.bankId, false);
        const effPrice = cashPrice + adj.penaltyRub;
        const rawCb = effPrice * (card.cashbackPct / 100);
        const actualCb = Math.min(rawCb, card.monthlyLimit);
        const bonusRub = card.firstPurchaseBonusRub || 0;
        const benefitRub = actualCb + bonusRub - adj.penaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const finalCost = cashPrice - benefitRub;
        const savingsVsStore = storeFinalCost - finalCost;
        const isHot = card.hotFromPrice > 0 && cashPrice >= card.hotFromPrice;
        const limitHit = rawCb > card.monthlyLimit;
        const bonusBadge = bonusRub > 0 ? `<span class="bonus-pill">+${formatRub(bonusRub)} бонус</span>` : '';

        strategies.push({
          id: card.id,
          type: 'debit',
          brandIds: [card.id === 'otp_premium' ? 'otp_premium' : card.bankId],
          title: card.productName,
          badgeHtml: adj.badgeHtml + bonusBadge,
          termLabel: 'Оплата сразу (0 мес.)',
          termDiffNote: 'без долгов и графиков платежей',
          months: 1,
          benefitRub,
          benefitPct,
          finalCost,
          savingsVsStore,
          monthlyNeed: 0,
          isHotPremium: isHot,
          desc: limitHit
            ? `Кэшбэк ${card.cashbackPct}%, но упирается в лимит ${formatRub(card.monthlyLimit)}/мес. Никаких долгов.`
            : `Мгновенный кэшбэк ${card.cashbackPct}% (+${formatRub(actualCb)}) сразу после покупки — без долгов и графиков.`,
          rows: [{ month: 1, balance: effPrice, interest: actualCb, payment: effPrice, debtLeft: 0 }],
          buttons: [{ label: card.bankName + ' — Оформить', url: card.url, primary: true, bankId: card.id === 'otp_premium' ? 'otp_premium' : card.bankId, isHot }]
        });
      });
    }

    // 3. Рассрочка / сплит самого магазина
    const storeNetPct = (storeNetRub / cashPrice) * 100;
    strategies.push({
      id: 'store_installment',
      type: 'store',
      brandIds: [parsed.storeKey],
      title: `Рассрочка / сплит магазина (${parsed.profile.name})`,
      badgeHtml: '',
      termLabel: `${months} мес.`,
      termDiffNote: `базовый вариант магазина (${months} мес.)`,
      months,
      benefitRub: storeNetRub,
      benefitPct: storeNetPct,
      finalCost: storeFinalCost,
      savingsVsStore: 0,
      monthlyNeed: Math.max(0, storeTotalOutlay - cashOnHand) / months,
      desc: storeNetRub < 0
        ? `Переплата магазина и допы (${formatRub(totalStoreExtraRub)}) съедают доход по вкладу (+${formatRub(storeSim.totalInterest)}). Невыгодно.`
        : `Без скрытой наценки остаток на вкладе принесёт +${formatRub(storeNetRub)}.`,
      rows: storeSim.rows,
      buttons: []
    });

    // Сортировка: если 0 ₽ на руках, сортируем по наименьшей итоговой цене, а при равенстве — по наименьшему платежу в месяц (большему сроку)
    if (cashOnHand === 0) {
      strategies.sort((a, b) => (a.finalCost - b.finalCost) || (a.monthlyNeed - b.monthlyNeed));
    } else {
      strategies.sort((a, b) => b.benefitPct - a.benefitPct);
    }

    const best = strategies[0];
    currentBestStrategy = best;
    verdictBrandLogos.innerHTML = (best.brandIds || []).map((id) => brandIcon(id, 'md')).join('');

    // Обновление главного вердикта + визуального блока сравнения
    verdictMainValue.classList.remove('amber', 'danger');
    winnerBadge.classList.remove('amber', 'danger');

    const totalSavedVsStore = Math.round(storeFinalCost - best.finalCost);

    if (cashOnHand === 0) {
      const monthlyNeed = best.monthlyNeed || (best.finalCost / best.months);
      const isOverload = monthlyNeed > salaryBudget;
      verdictKicker.textContent = `Режим «До зарплаты» • лучшая замена рассрочке ${parsed.profile.shortName}`;
      verdictStrategyName.textContent = best.title;
      verdictMainValue.textContent = `${formatRub(monthlyNeed)} / мес`;
      if (isOverload) {
        winnerBadge.textContent = 'Платёж выше лимита';
        winnerBadge.classList.add('danger');
        verdictMainValue.classList.add('danger');
        verdictSubtext.textContent = `Выше твоего лимита (${formatRub(salaryBudget)}/мес). Рассмотри более длинный срок или накопи часть суммы заранее.`;
      } else {
        winnerBadge.textContent = totalSavedVsStore > 0 ? `Дешевле на ${formatRub(totalSavedVsStore)}` : `Комфортно (${best.termLabel})`;
        verdictSubtext.textContent = `Укладывается в твой лимит ${formatRub(salaryBudget)}/мес • ${best.termDiffNote}.`;
      }

      hcStoreLabel.textContent = `Если брать просто в рассрочку ${parsed.profile.shortName} (${months} мес.):`;
      hcStoreVal.textContent = `${formatRub(storeFinalCost)} (${formatRub(storeMonthlyPay)}/мес)`;
      hcBestLabel.textContent = `Через ${best.title.split('—')[0].trim()} (${best.termLabel}):`;
      hcBestVal.textContent = `${formatRub(best.finalCost)} (${formatRub(monthlyNeed)}/мес)`;
      hcDiffText.innerHTML = totalSavedVsStore > 0
        ? `${UI_SVGS.spark}<span>Ты экономишь <strong>${formatRub(totalSavedVsStore)}</strong> по сравнению с рассрочкой ${parsed.profile.shortName}!</span>`
        : `${UI_SVGS.check}<span>Платёж ниже на <strong>${formatRub(Math.max(0, storeMonthlyPay - monthlyNeed))}/мес</strong> без переплаты банку.</span>`;
    } else {
      verdictKicker.textContent = isPartialCash
        ? `Частичная оплата (${formatRub(cashOnHand)} на руках) • лучший вариант`
        : 'Самый выгодный вариант прямо сейчас';
      verdictStrategyName.textContent = best.title;
      const sign = best.benefitRub >= 0 ? '+' : '';
      verdictMainValue.textContent = `${sign}${formatRub(best.benefitRub)}`;
      winnerBadge.textContent = `Выгода ${sign}${best.benefitPct.toFixed(1)}%`;
      if (best.benefitRub < 0) {
        winnerBadge.classList.add('danger');
        verdictMainValue.classList.add('danger');
      }
      verdictSubtext.textContent = best.desc;

      hcStoreLabel.textContent = `Если брать просто в рассрочку ${parsed.profile.shortName} (${months} мес.):`;
      hcStoreVal.textContent = formatRub(storeFinalCost);
      hcBestLabel.textContent = `Твоя реальная цена по лучшему варианту:`;
      hcBestVal.textContent = formatRub(best.finalCost);
      const yearlyEst = Math.round(Math.max(0, best.benefitRub) * 4);
      hcDiffText.innerHTML = totalSavedVsStore > 0
        ? `${UI_SVGS.spark}<span>Полная разница: <strong>+${formatRub(totalSavedVsStore)}</strong> против ${parsed.profile.shortName}${yearlyEst > 0 ? ` • при 4 таких покупках в год ≈ <strong>+${formatRub(yearlyEst)}</strong>` : ''}.</span>`
        : `${UI_SVGS.check}<span>Итоговая выгода: <strong>+${formatRub(Math.max(0, best.benefitRub))}</strong> к цене товара${yearlyEst > 0 ? ` • за 4 покупки в год ≈ <strong>+${formatRub(yearlyEst)}</strong>` : ''}.</span>`;
    }

    // Обновление ссылки Telegram-шеринга
    shareTgBtn.href = `https://t.me/share/url?url=${encodeURIComponent(buildShareUrl())}&text=${encodeURIComponent(buildShareMessage())}`;

    // Отрисовка рейтинга с премиальными SVG-медалями и фирменными значками банков
    const medals = [UI_SVGS.medal1, UI_SVGS.medal2, UI_SVGS.medal3];
    rankingList.innerHTML = strategies.map((s, idx) => {
      const isTop = idx === 0 && (cashOnHand === 0 ? s.savingsVsStore >= 0 : s.benefitRub >= 0);
      const isNeg = cashOnHand === 0 ? (s.savingsVsStore < -10) : (s.benefitRub < -10);
      const isMedal = idx < 3;
      const placeTxt = isMedal ? medals[idx] : `#${idx + 1}`;
      const brandStackHtml = `<div class="rank-brand-stack">${(s.brandIds || []).map((id) => brandIcon(id, 'sm')).join('')}</div>`;

      // Правый блок цифр в карточке (без бессмысленных +0.0% / +0 ₽ в режиме «До зарплаты»)
      let rightBlockHtml = '';
      if (cashOnHand === 0) {
        const mPay = s.monthlyNeed || (s.finalCost / s.months);
        const diffStore = Math.round(s.savingsVsStore);
        const badgeCls = diffStore > 50 ? 'pos' : (diffStore < -50 ? 'neg' : 'neu');
        const badgeText = s.type === 'store'
          ? 'База магазина'
          : (diffStore > 50 ? `−${formatRub(diffStore)} к ${parsed.profile.shortName}` : (diffStore < -50 ? `+${formatRub(Math.abs(diffStore))} дороже` : `0% переплаты`));
        rightBlockHtml = `
          <span class="rank-pct ${badgeCls}">${badgeText}</span>
          <span class="rank-rub ${diffStore < -50 ? 'neg' : 'pos'}">${formatRub(mPay)}/мес</span>
        `;
      } else {
        const pctCls = s.benefitRub < -10 ? 'neg' : (s.benefitPct > 0.2 ? 'pos' : 'neu');
        const rubCls = s.benefitRub < -10 ? 'neg' : 'pos';
        const sign = s.benefitRub >= 0 ? '+' : '';
        rightBlockHtml = `
          <span class="rank-pct ${pctCls}">${sign}${s.benefitPct.toFixed(1)}%</span>
          <span class="rank-rub ${rubCls}">${sign}${formatRub(s.benefitRub)}</span>
        `;
      }

      // Строка явного сравнения внутри карточки (цена + срок против магазина)
      let compareHtml = '';
      if (s.type !== 'store') {
        const diffStore = Math.round(s.savingsVsStore);
        const cmpCls = diffStore > 50 ? 'is-win' : (diffStore < -50 ? 'is-loss' : '');
        const priceCmp = diffStore > 50
          ? `<strong>${formatRub(s.finalCost)}</strong> вместо <strong>${formatRub(storeFinalCost)}</strong> через ${parsed.profile.shortName} (выгода <strong>+${formatRub(diffStore)}</strong>)`
          : diffStore < -50
            ? `<strong>${formatRub(s.finalCost)}</strong> против <strong>${formatRub(storeFinalCost)}</strong> через ${parsed.profile.shortName} (дороже на <strong>${formatRub(Math.abs(diffStore))}</strong>)`
            : `<strong>${formatRub(s.finalCost)}</strong> (та же цена, что через ${parsed.profile.shortName})`;
        compareHtml = `<div class="rank-compare ${cmpCls}">${UI_SVGS.scale}<div>${priceCmp} • ${s.termDiffNote}</div></div>`;
      }

      const btnsHtml = s.buttons.length
        ? `<div class="rank-actions">${s.buttons.map((b) => `<a class="${b.primary ? 'btn-offer-primary' : 'btn-offer-secondary'}" href="${b.url}" target="_blank" rel="noopener noreferrer nofollow">${b.bankId ? brandIcon(b.bankId, 'xs') : ''}${b.isHot ? UI_SVGS.starGold : ''}<span>${b.label}</span>${UI_SVGS.arrowRight}</a>`).join('')}</div>`
        : '';

      return `
        <article class="rank-card ${isTop ? 'is-top' : ''} ${s.isHotPremium ? 'is-hot-premium' : ''} ${isNeg ? 'is-negative' : ''}">
          <div class="rank-head">
            <div class="rank-left">
              <span class="rank-place ${isMedal ? 'is-medal' : ''}">${placeTxt}</span>
              <div>
                <div class="rank-title-row">${brandStackHtml}<div class="rank-title">${s.title}${s.badgeHtml || ''}</div></div>
                <div class="rank-meta">Срок: <strong>${s.termLabel}</strong> • Итоговая цена: <strong>${formatRub(s.finalCost)}</strong></div>
              </div>
            </div>
            <div class="rank-right">
              ${rightBlockHtml}
            </div>
          </div>
          ${compareHtml}
          <p class="rank-desc">${s.desc}</p>
          ${btnsHtml}
        </article>
      `;
    }).join('');

    renderSchedule(best.rows || []);
  }

  // Обработчики событий
  productQueryInput.addEventListener('input', () => {
    const parsed = parseProductInput(productQueryInput.value);
    if (parsed.wbArticle) {
      tryFetchWildberriesPrice(parsed.wbArticle);
    } else {
      lastFetchedWbId = null;
      wbFetchStatus.classList.add('hidden');
      if (/^https?:\/\//i.test(productQueryInput.value.trim())) {
        pulsePriceInput();
      }
    }
    calculate();
  });

  clearProductBtn.addEventListener('click', () => {
    productQueryInput.value = '';
    lastFetchedWbId = null;
    wbFetchStatus.classList.add('hidden');
    calculate();
  });

  cashPriceInput.addEventListener('input', () => {
    const raw = clamp(cashPriceInput.value, 1000, 50000000, 60000);
    cashPriceRange.value = Math.min(Number(cashPriceRange.max), raw);
    calculate();
  });

  cashPriceRange.addEventListener('input', () => {
    cashPriceInput.value = cashPriceRange.value;
    calculate();
  });

  splitPriceInput.addEventListener('input', calculate);

  // Починенная кнопка «Не знаю (подставить)»
  autoSplitPriceBtn.addEventListener('click', () => {
    if (splitPriceInput.value.trim()) {
      splitPriceInput.value = '';
      showToast('Поле очищено — используется ориентир по выбранному магазину');
    } else {
      const parsed = parseProductInput(productQueryInput.value);
      const cashPrice = clamp(cashPriceInput.value, 1000, 50000000, 60000);
      const pct = parsed.profile.defaultMarkupPct > 0 ? parsed.profile.defaultMarkupPct : 10;
      const est = Math.round(cashPrice * (1 + pct / 100));
      splitPriceInput.value = est;
      showToast(`Подставлена средняя цена рассрочки ${parsed.profile.shortName} (+${pct}% = ${formatRub(est)})`);
    }
    calculate();
  });

  // Помощник умножения платежа в месяц на срок
  toggleMulHelperBtn.addEventListener('click', () => {
    mulHelperBox.classList.toggle('hidden');
    if (!mulHelperBox.classList.contains('hidden')) {
      mulMonthsInput.value = monthsInput.value || 6;
      mulMonthlyInput.focus();
    }
  });

  function applyMultiplication() {
    const mPay = clamp(mulMonthlyInput.value, 0, 10000000, 0);
    const mCnt = Math.round(clamp(mulMonthsInput.value, 2, 36, 6));
    if (mPay > 0) {
      const total = Math.round(mPay * mCnt);
      splitPriceInput.value = total;
      monthsInput.value = mCnt;
      mulHelperBox.classList.add('hidden');
      showToast(`Посчитано: ${formatRub(mPay)} × ${mCnt} мес. = ${formatRub(total)}`);
      calculate();
    }
  }

  applyMulBtn.addEventListener('click', applyMultiplication);
  mulMonthlyInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyMultiplication(); });
  mulMonthsInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyMultiplication(); });

  swapPricesBtn.addEventListener('click', () => {
    const a = cashPriceInput.value;
    const b = splitPriceInput.value;
    cashPriceInput.value = b;
    splitPriceInput.value = a;
    cashPriceRange.value = Math.min(Number(cashPriceRange.max), clamp(b, 5000, 1000000, 60000));
    calculate();
  });

  presetPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      presetPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      cashPreset = pill.dataset.cashPreset;
      calculate();
    });
  });

  cashOnHandInput.addEventListener('input', () => {
    cashPreset = 'custom';
    presetPills.forEach((p) => p.classList.remove('active'));
    calculate();
  });

  [trapSubCheck, trapInsCheck, trapSmsCheck, monthsInput, downPaymentPctInput, salaryBudgetInput, capitalizationCheck].forEach((el) => {
    el.addEventListener('input', calculate);
    el.addEventListener('change', calculate);
  });

  downloadIcsBtn.addEventListener('click', downloadIcsReminders);

  shareCalcBtn.addEventListener('click', async () => {
    const text = buildShareMessage();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Расчёт и ссылка скопированы — отправь мужу, жене или другу');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Расчёт и ссылка скопированы');
    }
  });

  // Оплата PRO-графика через Cloudflare Worker + ЮKassa
  function showPaymentStatus(text) {
    paymentStatusMsg.textContent = text;
    paymentStatusMsg.classList.remove('hidden');
  }

  buyFullBtn.addEventListener('click', async () => {
    if (CONFIG.workerUrl.includes('YOUR-WORKER-NAME')) {
      showPaymentStatus('Оплата скоро подключится — идёт настройка платёжного шлюза.');
      return;
    }
    buyFullBtn.disabled = true;
    buyFullBtn.textContent = 'Переход к оплате...';
    try {
      const res = await fetch(`${CONFIG.workerUrl}/create-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ returnUrl: window.location.origin + window.location.pathname })
      });
      const data = await res.json();
      if (data.confirmationUrl && data.paymentId) {
        sessionStorage.setItem('pending_payment_id', data.paymentId);
        window.location.href = data.confirmationUrl;
      } else {
        throw new Error('Invalid response');
      }
    } catch {
      showPaymentStatus('Ошибка создания платежа. Попробуйте ещё раз чуть позже.');
      buyFullBtn.disabled = false;
      buyFullBtn.textContent = 'Открыть за 249 ₽';
    }
  });

  async function checkPaymentReturn() {
    const params = new URLSearchParams(window.location.search);
    const paymentId = params.get('payment_id') || sessionStorage.getItem('pending_payment_id');
    if (!paymentId || isFullUnlocked) return;
    formulaDetails.open = true;
    showPaymentStatus('Проверяем оплату...');
    try {
      const res = await fetch(`${CONFIG.workerUrl}/check-payment?id=${encodeURIComponent(paymentId)}`);
      const data = await res.json();
      if (data.paid) {
        isFullUnlocked = true;
        localStorage.setItem(CONFIG.storageKey, '1');
        sessionStorage.removeItem('pending_payment_id');
        showPaymentStatus('Оплата подтверждена! Полный график открыт.');
        window.history.replaceState({}, document.title, window.location.pathname);
        calculate();
      }
    } catch {}
  }

  function hydrateFromUrl() {
    const p = new URLSearchParams(window.location.search);
    if (p.has('q')) productQueryInput.value = p.get('q');
    if (p.has('price')) {
      const pr = clamp(p.get('price'), 1000, 50000000, 60000);
      cashPriceInput.value = pr;
      cashPriceRange.value = Math.min(Number(cashPriceRange.max), pr);
    }
    if (p.has('split')) splitPriceInput.value = clamp(p.get('split'), 0, 50000000, 0);
    if (p.has('cash')) {
      cashPreset = 'custom';
      presetPills.forEach((pill) => pill.classList.remove('active'));
      cashOnHandInput.value = clamp(p.get('cash'), 0, 50000000, 0);
    }
    if (p.has('m')) monthsInput.value = clamp(p.get('m'), 2, 36, 6);
  }

  async function loadExternalRates() {
    try {
      const res = await fetch('rates.json?v=' + Date.now());
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.deposits)) {
          ratesDB = json;
          if (json.updatedAt) {
            const [y, m, d] = json.updatedAt.split('-');
            if (y && m && d) ratesUpdatedDate.textContent = `${d}.${m}.${y}`;
          }
          calculate();
        }
      }
    } catch {}
  }

  hydrateFromUrl();
  renderBankFilterChips();
  calculate();
  loadExternalRates();
  checkPaymentReturn();
});
