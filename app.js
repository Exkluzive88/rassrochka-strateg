// ================= НАСТРОЙКИ ПРОЕКТА =================
const CONFIG = {
  workerUrl: 'https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev',
  storageKey: 'applab_rassrochka_full_unlocked_v1',
  excludedBanksKey: 'applab_rassrochka_excluded_banks_v3'
};

// Резервная база ставок (подгружается автоматически из rates.json, если сайт открыт по HTTP/HTTPS)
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
      "url": "https://trk.ppdu.ru/click/0acrCX7j?erid=2SDnjcQ4WF2&siteId=31998"
    },
    {
      "id": "otp_120",
      "bankId": "otp",
      "bankName": "ОТП Банк",
      "productName": "ОТП Банк — 120 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "4 месяца без % и бесплатное обслуживание",
      "url": "https://trk.ppdu.ru/click/ev8GzSB8?erid=2SDnjee1d3Q&siteId=31998"
    },
    {
      "id": "urban_card",
      "bankId": "crediteurope",
      "bankName": "Кредит Европа Банк",
      "productName": "Кредит Европа — URBAN CARD (120 дн. без %)",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "Участвует в зелёной цене Ozon + 4 месяца без %",
      "url": "https://trk.ppdu.ru/click/nlPNmva3?erid=2SDnjdLFXE2&siteId=31998"
    },
    {
      "id": "uralsib_120",
      "bankId": "uralsib",
      "bankName": "Уралсиб",
      "productName": "Уралсиб — 120 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 3,
      "note": "Низкий обязательный платёж 3% в месяц",
      "url": "https://trk.ppdu.ru/click/R70DMyGX?erid=2SDnjbpvGx2&siteId=31998"
    },
    {
      "id": "renaissance_115",
      "bankId": "renaissance",
      "bankName": "Ренессанс",
      "productName": "Ренессанс — 115 дней без %",
      "graceMonths": 4,
      "minPaymentPct": 5,
      "note": "Быстрое онлайн-одобрение без визита",
      "url": "https://trk.ppdu.ru/click/ItPNZcbx?erid=2SDnjdFo9iJ&siteId=31998"
    },
    {
      "id": "yandex_split",
      "bankId": "yandex",
      "bankName": "Яндекс Пэй",
      "productName": "Яндекс Супер Сплит",
      "graceMonths": 6,
      "isSplit": true,
      "downPaymentPct": 0,
      "note": "Оплата частями без первого взноса",
      "url": "https://trk.ppdu.ru/click/kW1XXaDs?erid=2SDnjev9P6c&siteId=31998"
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
      "url": "https://trk.ppdu.ru/click/sr9LlaNi?erid=2SDnjcSVLt2&siteId=31998"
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
      "url": "https://trk.ppdu.ru/click/FG8Br3KA?erid=2SDnjepJnux&siteId=31998"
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
  "ozonNonPartnerMarkupPct": 7.5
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
    defaultMarkupPct: 18,
    cashHint: 'Посмотри зелёную цену (действует с Ozon Картой, Совкомбанком, ОТП и Кредит Европа).',
    splitHint: 'Нажми «Поделить» и умножь платёж на 6 мес. (обычно +15–21% к зелёной цене) или оставь пустым.'
  },
  wb: {
    name: 'Wildberries',
    defaultMarkupPct: 4,
    cashHint: 'Цена с WB Кошельком — самая низкая цена в карточке товара.',
    splitHint: 'Цена без WB Кошелька или в рассрочку, если она выше (или оставь пустым).'
  },
  ymarket: {
    name: 'Яндекс Маркет',
    defaultMarkupPct: 4,
    cashHint: 'Цена с картой Яндекс Пэй или при оплате всей суммы сразу.',
    splitHint: 'Нажми на «Сплит» и посмотри итоговую сумму с доплатой (для 2 мес. обычно равна цене сразу).'
  },
  dns: {
    name: 'DNS',
    defaultMarkupPct: 6,
    cashHint: 'Обычная цена на ценнике или со скидкой за онлайн-оплату.',
    splitHint: 'Итоговая сумма при выборе рассрочки 0-0-12 (туда часто зашивают страховку или наценку).'
  },
  mvideo: {
    name: 'М.Видео / Эльдорадо',
    defaultMarkupPct: 6,
    cashHint: 'Цена при оплате сразу (с учётом скидки по промокоду или онлайн-оплате).',
    splitHint: 'Итоговая сумма договора рассрочки на кассе или в корзине.'
  },
  citilink: {
    name: 'Ситилинк',
    defaultMarkupPct: 5,
    cashHint: 'Базовая цена при оплате сразу на сайте.',
    splitHint: 'Сумма при оформлении рассрочки (если отличается от цены сразу).'
  },
  default: {
    name: 'Любой магазин',
    defaultMarkupPct: 0,
    cashHint: 'Сколько просит магазин, если оплатить всю сумму сегодня.',
    splitHint: 'Итоговая сумма частями, если она выше. Не знаешь — оставь пустым.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  let ratesDB = FALLBACK_RATES;
  let isFullUnlocked = localStorage.getItem(CONFIG.storageKey) === '1';
  let excludedBanks = new Set();
  let cashPreset = 'full';
  let currentBestStrategy = null;

  try {
    const savedEx = JSON.parse(localStorage.getItem(CONFIG.excludedBanksKey) || '[]');
    if (Array.isArray(savedEx)) excludedBanks = new Set(savedEx);
  } catch {}

  // DOM элементы
  const productQueryInput = document.getElementById('productQueryInput');
  const clearProductBtn = document.getElementById('clearProductBtn');
  const detectedStoreBadge = document.getElementById('detectedStoreBadge');
  const marketplaceLinks = document.getElementById('marketplaceLinks');

  const cashPriceInput = document.getElementById('cashPriceInput');
  const cashPriceRange = document.getElementById('cashPriceRange');
  const cashPriceFormatted = document.getElementById('cashPriceFormatted');
  const cashPriceHint = document.getElementById('cashPriceHint');

  const splitPriceInput = document.getElementById('splitPriceInput');
  const clearSplitPriceBtn = document.getElementById('clearSplitPriceBtn');
  const splitPriceHint = document.getElementById('splitPriceHint');
  const swapPricesAlert = document.getElementById('swapPricesAlert');
  const swapPricesBtn = document.getElementById('swapPricesBtn');
  const markupBanner = document.getElementById('markupBanner');

  const presetPills = document.querySelectorAll('.preset-pill');
  const cashOnHandInput = document.getElementById('cashOnHandInput');
  const cashOnHandFormatted = document.getElementById('cashOnHandFormatted');
  const cashShareBadge = document.getElementById('cashShareBadge');

  const trapSubCheck = document.getElementById('trapSubCheck');
  const trapInsCheck = document.getElementById('trapInsCheck');
  const trapSmsCheck = document.getElementById('trapSmsCheck');
  const trapsTotalBadge = document.getElementById('trapsTotalBadge');

  const bankFilterChips = document.getElementById('bankFilterChips');
  const excludedCountBadge = document.getElementById('excludedCountBadge');

  const monthsInput = document.getElementById('monthsInput');
  const downPaymentPctInput = document.getElementById('downPaymentPctInput');
  const salaryBudgetInput = document.getElementById('salaryBudgetInput');
  const capitalizationCheck = document.getElementById('capitalizationCheck');

  const verdictKicker = document.getElementById('verdictKicker');
  const winnerBadge = document.getElementById('winnerBadge');
  const verdictStrategyName = document.getElementById('verdictStrategyName');
  const verdictMainValue = document.getElementById('verdictMainValue');
  const verdictSubtext = document.getElementById('verdictSubtext');
  const stat1Title = document.getElementById('stat1Title');
  const stat1Value = document.getElementById('stat1Value');
  const stat1Note = document.getElementById('stat1Note');
  const stat2Title = document.getElementById('stat2Title');
  const stat2Value = document.getElementById('stat2Value');
  const stat2Note = document.getElementById('stat2Note');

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
    window._rsToastTimer = setTimeout(() => actionToast.classList.add('hidden'), 3200);
  }

  // Определение магазина и названия товара из ссылки или текста
  function parseProductInput(raw) {
    const text = String(raw || '').trim();
    const low = text.toLowerCase();
    let storeKey = 'default';

    if (low.includes('ozon.ru')) storeKey = 'ozon';
    else if (low.includes('wildberries.ru') || low.includes('wb.ru')) storeKey = 'wb';
    else if (low.includes('market.yandex.ru')) storeKey = 'ymarket';
    else if (low.includes('dns-shop.ru')) storeKey = 'dns';
    else if (low.includes('mvideo.ru') || low.includes('eldorado.ru')) storeKey = 'mvideo';
    else if (low.includes('citilink.ru')) storeKey = 'citilink';

    let searchQuery = '';
    if (/^https?:\/\//i.test(text)) {
      try {
        const u = new URL(text);
        const parts = u.pathname.split('/').filter(Boolean);
        // Вытаскиваем читаемый фрагмент из URL (например, Ozon /product/televizor-haier-55-12345/)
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

    return { storeKey, profile: STORE_PROFILES[storeKey], searchQuery };
  }

  function renderMarketplaceLinks(parsed, cashPrice) {
    const q = parsed.searchQuery || 'товар';
    const enc = encodeURIComponent(q);
    const maxP = Math.round(cashPrice * 1.05);
    const items = [
      { id: 'wb', label: 'Wildberries ↗', url: `https://www.wildberries.ru/catalog/0/search.aspx?search=${enc}` },
      { id: 'ozon', label: 'Ozon ↗', url: `https://www.ozon.ru/search/?text=${enc}&from_global=true` },
      { id: 'ymarket', label: 'Яндекс Маркет ↗', url: `https://market.yandex.ru/search?text=${enc}&priceto=${maxP}` },
      { id: 'dns', label: 'DNS ↗', url: `https://www.dns-shop.ru/search/?q=${enc}` },
      { id: 'mvideo', label: 'М.Видео ↗', url: `https://www.mvideo.ru/product-list-page?q=${enc}` }
    ];

    marketplaceLinks.innerHTML = items
      .filter((it) => it.id !== parsed.storeKey)
      .map((it) => `<a class="mp-link" href="${it.url}" target="_blank" rel="noopener noreferrer">${it.label}</a>`)
      .join('');
  }

  function renderBankFilterChips() {
    bankFilterChips.innerHTML = BANK_FILTER_LIST.map((b) => {
      const isEx = excludedBanks.has(b.id);
      return `<button type="button" class="bank-chip ${isEx ? 'excluded' : ''}" data-bank-id="${b.id}">${isEx ? '✕ ' : ''}${b.label}</button>`;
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

  // Симуляция вклада при кредитной карте без % (ежемесячный минимальный платёж + закрытие в конце срока)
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

  // Симуляция вклада при оплате частями (сплит / рассрочка)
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
    const sign = best.benefitRub >= 0 ? '+' : '';
    return `Посчитал, как выгоднее купить ${title} за ${formatRub(price)}:\nЛучший вариант — ${best.title} (${best.termLabel}): выгода ${sign}${formatRub(best.benefitRub)} (${sign}${best.benefitPct.toFixed(1)}%).\nОткрой готовый расчёт: ${url}`;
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
    detectedStoreBadge.textContent = parsed.profile.name;
    cashPriceHint.textContent = parsed.profile.cashHint;
    splitPriceHint.textContent = parsed.profile.splitHint;
    clearProductBtn.classList.toggle('hidden', !productQueryInput.value.trim());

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

    let effectiveSplitPrice = cashPrice;
    let isEstimatedMarkup = false;
    if (rawSplitNum >= cashPrice) {
      effectiveSplitPrice = rawSplitNum;
    } else if (!rawSplitVal && parsed.profile.defaultMarkupPct > 0) {
      effectiveSplitPrice = Math.round(cashPrice * (1 + parsed.profile.defaultMarkupPct / 100));
      isEstimatedMarkup = true;
    }

    // Скрытые подвохи рассрочки
    const trapSubRub = trapSubCheck.checked ? 299 * months : 0;
    const trapInsRub = trapInsCheck.checked ? 2500 : 0;
    const trapSmsRub = trapSmsCheck.checked ? 149 * months : 0;
    const totalTrapsRub = trapSubRub + trapInsRub + trapSmsRub;
    trapsTotalBadge.textContent = totalTrapsRub > 0 ? `+${formatRub(totalTrapsRub)}` : '0 ₽';

    const storeMarkupRub = Math.max(0, effectiveSplitPrice - cashPrice);
    const totalStoreExtraRub = storeMarkupRub + totalTrapsRub;
    const totalStoreExtraPct = cashPrice > 0 ? (totalStoreExtraRub / cashPrice) * 100 : 0;

    if (totalStoreExtraRub > 0) {
      markupBanner.classList.remove('hidden', 'is-clean');
      if (parsed.storeKey === 'ozon') {
        markupBanner.innerHTML = isEstimatedMarkup
          ? `<strong>⚠ Осторожно с рассрочкой Ozon («Поделить»):</strong> на 6–24 мес. туда часто зашивают фиксированную доплату <strong>~15–21% (+${formatRub(totalStoreExtraRub)})</strong>, а по кредитке Ozon вместо «до 140 дней» на деле часто дают <strong>до 78 дней</strong>. Ниже — честный расчёт, как забрать <strong>зелёную цену</strong> без переплаты.`
          : `<strong>⚠ Скрытая переплата в рассрочке Ozon:</strong> +${formatRub(totalStoreExtraRub)} (+${totalStoreExtraPct.toFixed(1)}% к зелёной цене)${totalTrapsRub > 0 ? `, из них ${formatRub(totalTrapsRub)} — отмеченные подвохи` : ''}. Кредитки банков-партнёров ниже сохраняют зелёную цену и дают до 120–180 дней без %.`;
      } else {
        markupBanner.innerHTML = isEstimatedMarkup
          ? `<strong>Ориентир для ${parsed.profile.name}:</strong> в рассрочке часто зашита скрытая наценка <strong>+${totalStoreExtraPct.toFixed(1)}% (+${formatRub(totalStoreExtraRub)})</strong>. Можешь вписать точную цену с экрана магазина выше.`
          : `<strong>Обнаружена скрытая переплата рассрочки:</strong> +${formatRub(totalStoreExtraRub)} (+${totalStoreExtraPct.toFixed(1)}% к цене сразу)${totalTrapsRub > 0 ? `, из них ${formatRub(totalTrapsRub)} — отмеченные подвохи` : ''}.`;
      }
    } else {
      markupBanner.classList.remove('hidden');
      markupBanner.classList.add('is-clean');
      markupBanner.innerHTML = '<strong>Цена в рассрочку равна цене сразу (0% переплаты)</strong> — сравним, сколько можно заработать на вкладе или кэшбэке.';
    }

    // Подбор доступных банков (с учётом фильтра «Какие банки у тебя уже есть»)
    const availDeposits = (ratesDB.deposits || []).filter((d) => !excludedBanks.has(d.bankId));
    const availCredits = (ratesDB.creditCards || []).filter((c) => !excludedBanks.has(c.bankId));
    const availDebits = (ratesDB.debitCards || []).filter((c) => !excludedBanks.has(c.bankId));

    // Находим лучший доступный вклад для каждого срока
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

    const strategies = [];
    const hasFullCash = cashOnHand >= cashPrice;
    const isPartialCash = cashOnHand > 0 && cashOnHand < cashPrice;

    const isOzonStore = parsed.storeKey === 'ozon';
    const ozonPartners = new Set(ratesDB.ozonPartnerBanks || ['ozon', 'sovcom', 'otp', 'crediteurope']);
    const ozonNonPartnerPct = ratesDB.ozonNonPartnerMarkupPct || 7.5;

    // 1. Связки «Кредитная карта без % + Лучший вклад»
    availCredits.forEach((card) => {
      const isOzonGreen = isOzonStore && ozonPartners.has(card.bankId);
      const ozonPenaltyRub = (isOzonStore && !isOzonGreen) ? Math.round(cashPrice * (ozonNonPartnerPct / 100)) : 0;
      const effPrice = cashPrice + ozonPenaltyRub;
      const badgeHtml = isOzonStore
        ? (isOzonGreen
            ? '<span class="ozon-badge ozon-badge-green">✓ Зелёная цена Ozon</span>'
            : `<span class="ozon-badge ozon-badge-warn">Без скидки Ozon (+${ozonNonPartnerPct}%)</span>`)
        : '';

      if (card.isSplit) {
        const dep = pickBestDeposit(months);
        const sim = simulateSplitDeposit(effPrice, cashOnHand, card.downPaymentPct || 0, months, dep, capitalize);
        const benefitRub = sim.totalInterest - ozonPenaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const missing = Math.max(0, effPrice - cashOnHand);
        const needMonthly = missing > 0 ? missing / months : 0;

        let desc = cashOnHand > 0
          ? `Покупаешь частями по цене сразу, а ${formatRub(cashOnHand)} лежат на вкладе под ${dep.promoRate}% (первые ${dep.promoMonths} мес.) и приносят +${formatRub(sim.totalInterest)}.`
          : `Делит покупку на ${months} мес. по ${formatRub(effPrice / months)}/мес без первого взноса.`;
        if (ozonPenaltyRub > 0) {
          desc = `На Ozon спишется обычная цена без зелёной скидки (+${formatRub(ozonPenaltyRub)}), что уменьшает итоговую выгоду (доход по вкладу +${formatRub(sim.totalInterest)}).`;
        }

        strategies.push({
          id: `${card.id}_${dep.id}`,
          type: 'split_combo',
          title: cashOnHand > 0 ? `${card.productName} + ${dep.productName}` : card.productName,
          badgeHtml,
          termLabel: `${months} мес.`,
          months,
          benefitRub,
          benefitPct,
          finalCost: cashPrice - benefitRub,
          monthlyNeed: needMonthly,
          desc,
          rows: sim.rows,
          buttons: cashOnHand > 0
            ? [
                { label: card.bankName + ' — Сплит →', url: card.url, primary: true },
                { label: dep.bankName + ' — Вклад →', url: dep.url, primary: false }
              ]
            : [{ label: card.productName + ' →', url: card.url, primary: true }]
        });
      } else {
        const dep = pickBestDeposit(card.graceMonths);
        const sim = simulateCreditCardDeposit(effPrice, cashOnHand, card, dep, capitalize);
        const benefitRub = sim.totalInterest - ozonPenaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const missing = Math.max(0, effPrice - cashOnHand);
        const needMonthly = missing > 0 ? missing / card.graceMonths : 0;

        let desc = hasFullCash
          ? `Оплачиваешь товар кредиткой по ${isOzonGreen ? 'зелёной цене Ozon' : 'цене сразу'}, а ${formatRub(cashOnHand)} работают на «${dep.productName}» под ${dep.promoRate}% и приносят +${formatRub(sim.totalInterest)}.`
          : isPartialCash
            ? `Кладёшь свои ${formatRub(cashOnHand)} на вклад (+${formatRub(sim.totalInterest)}), а недостающие ${formatRub(missing)} довносишь с зарплаты по ${formatRub(needMonthly)}/мес за ${card.graceMonths} мес.`
            : `Растягивает оплату на ${card.graceMonths} мес. без %: нужно откладывать по ${formatRub(needMonthly)}/мес, чтобы закрыть долг в срок.`;
        if (ozonPenaltyRub > 0) {
          desc = `Этот банк не участвует в зелёной цене Ozon — магазин спишет на ~${formatRub(ozonPenaltyRub)} больше, что съедает доход вклада (+${formatRub(sim.totalInterest)}).`;
        }

        strategies.push({
          id: `${card.id}_${dep.id}`,
          type: 'credit_combo',
          title: cashOnHand > 0 ? `${card.productName} + ${dep.productName}` : card.productName,
          badgeHtml,
          termLabel: `${card.graceMonths} мес. без %`,
          months: card.graceMonths,
          benefitRub,
          benefitPct,
          finalCost: cashPrice - benefitRub,
          monthlyNeed: needMonthly,
          desc,
          rows: sim.rows,
          buttons: cashOnHand > 0
            ? [
                { label: card.bankName + ' — Карта →', url: card.url, primary: true },
                { label: dep.bankName + ' — Вклад →', url: dep.url, primary: false }
              ]
            : [{ label: card.productName + ' →', url: card.url, primary: true }]
        });
      }
    });

    // 2. Дебетовые карты с кэшбэком (оплата сразу, если есть вся сумма)
    if (hasFullCash) {
      availDebits.forEach((card) => {
        const isOzonGreen = isOzonStore && ozonPartners.has(card.bankId);
        const ozonPenaltyRub = (isOzonStore && !isOzonGreen) ? Math.round(cashPrice * (ozonNonPartnerPct / 100)) : 0;
        const effPrice = cashPrice + ozonPenaltyRub;
        const rawCb = effPrice * (card.cashbackPct / 100);
        const actualCb = Math.min(rawCb, card.monthlyLimit);
        const benefitRub = actualCb - ozonPenaltyRub;
        const benefitPct = (benefitRub / cashPrice) * 100;
        const isHot = card.hotFromPrice > 0 && cashPrice >= card.hotFromPrice;
        const limitHit = rawCb > card.monthlyLimit;
        const badgeHtml = isOzonStore
          ? (isOzonGreen
              ? '<span class="ozon-badge ozon-badge-green">✓ Зелёная цена Ozon</span>'
              : `<span class="ozon-badge ozon-badge-warn">Без скидки Ozon (+${ozonNonPartnerPct}%)</span>`)
          : '';

        let desc = limitHit
          ? `Мгновенный кэшбэк ${card.cashbackPct}%, но упирается в лимит ${formatRub(card.monthlyLimit)}/мес. Никаких долгов и платежей.`
          : `Мгновенный кэшбэк ${card.cashbackPct}% (+${formatRub(actualCb)})${isOzonGreen ? ' поверх зелёной цены Ozon' : ''} без долгов и графиков платежей.`;
        if (ozonPenaltyRub > 0) {
          desc = `Без зелёной цены Ozon покупка обойдётся дороже на ~${formatRub(ozonPenaltyRub)} — кэшбэк ${formatRub(actualCb)} не перекрывает разницу.`;
        }

        strategies.push({
          id: card.id,
          type: 'debit',
          title: card.productName,
          badgeHtml,
          termLabel: 'Оплата сразу (0 мес.)',
          months: 1,
          benefitRub,
          benefitPct,
          finalCost: cashPrice - benefitRub,
          monthlyNeed: 0,
          isHotPremium: isHot,
          desc,
          rows: [{ month: 1, balance: effPrice, interest: actualCb, payment: effPrice, debtLeft: 0 }],
          buttons: [{ label: (isHot ? '★ ' : '') + card.bankName + ' — Оформить →', url: card.url, primary: true }]
        });
      });
    }

    // 3. Рассрочка / сплит самого магазина (с учётом скрытой наценки и подвохов)
    const storeDep = pickBestDeposit(months);
    const storeSim = simulateSplitDeposit(effectiveSplitPrice + totalTrapsRub, cashOnHand, downPct, months, storeDep, capitalize);
    const storeNetRub = storeSim.totalInterest - totalStoreExtraRub;
    const storeNetPct = (storeNetRub / cashPrice) * 100;

    strategies.push({
      id: 'store_installment',
      type: 'store',
      title: `Рассрочка / сплит магазина (${parsed.profile.name})`,
      termLabel: `${months} мес.`,
      months,
      benefitRub: storeNetRub,
      benefitPct: storeNetPct,
      finalCost: cashPrice - storeNetRub,
      monthlyNeed: Math.max(0, (effectiveSplitPrice + totalTrapsRub) - cashOnHand) / months,
      desc: storeNetRub < 0
        ? `Переплата магазина и подвохи (${formatRub(totalStoreExtraRub)}) съедают доход по вкладу (+${formatRub(storeSim.totalInterest)}). Невыгодно.`
        : `Без скрытой наценки и подвохов остаток на вкладе принесёт +${formatRub(storeNetRub)}.`,
      rows: storeSim.rows,
      buttons: []
    });

    // Сортировка строго от самого выгодного процента к наименее выгодному
    strategies.sort((a, b) => b.benefitPct - a.benefitPct);

    const best = strategies[0];
    const storeItem = strategies.find((s) => s.id === 'store_installment');
    currentBestStrategy = best;

    // Обновление главного вердикта
    verdictMainValue.classList.remove('amber', 'danger');
    winnerBadge.classList.remove('amber', 'danger');

    if (cashOnHand === 0) {
      const monthlyNeed = best.monthlyNeed || (cashPrice / best.months);
      const isOverload = monthlyNeed > salaryBudget;
      verdictKicker.textContent = 'Режим «До зарплаты» • лучшая растяжка без %';
      verdictStrategyName.textContent = best.title;
      verdictMainValue.textContent = `${formatRub(monthlyNeed)} / мес`;
      if (isOverload) {
        winnerBadge.textContent = 'Нагрузка выше лимита';
        winnerBadge.classList.add('danger');
        verdictMainValue.classList.add('danger');
        verdictSubtext.textContent = `Платёж превышает твой комфортный лимит (${formatRub(salaryBudget)}/мес). Рассмотри более длинный срок или накопи часть суммы заранее.`;
      } else {
        winnerBadge.textContent = `Комфортно (${best.termLabel})`;
        verdictSubtext.textContent = `Укладывается в твой лимит ${formatRub(salaryBudget)}/мес. Главное — вносить платёж вовремя и закрыть долг до конца льготного периода.`;
      }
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
    }

    stat1Title.textContent = 'Реальная цена по лучшему варианту';
    stat1Value.textContent = formatRub(best.finalCost);
    stat1Note.textContent = `Вместо базовых ${formatRub(cashPrice)}`;

    stat2Title.textContent = 'Итог в рассрочке магазина';
    stat2Value.textContent = formatRub(storeItem.finalCost);
    stat2Note.textContent = storeItem.benefitRub < 0
      ? `Переплата: ${formatRub(Math.abs(storeItem.benefitRub))}`
      : `Выгода: +${formatRub(storeItem.benefitRub)}`;

    // Обновление ссылки Telegram-шеринга
    shareTgBtn.href = `https://t.me/share/url?url=${encodeURIComponent(buildShareUrl())}&text=${encodeURIComponent(buildShareMessage())}`;

    // Отрисовка рейтинга
    const medals = ['🥇', '🥈', '🥉'];
    rankingList.innerHTML = strategies.map((s, idx) => {
      const isTop = idx === 0 && s.benefitRub >= 0;
      const isNeg = s.benefitRub < -10;
      const pctCls = isNeg ? 'neg' : (s.benefitPct > 0.2 ? 'pos' : 'neu');
      const rubCls = isNeg ? 'neg' : 'pos';
      const sign = s.benefitRub >= 0 ? '+' : '';
      const placeTxt = idx < 3 ? medals[idx] : `#${idx + 1}`;

      const btnsHtml = s.buttons.length
        ? `<div class="rank-actions">${s.buttons.map((b) => `<a class="${b.primary ? 'btn-offer-primary' : 'btn-offer-secondary'}" href="${b.url}" target="_blank" rel="noopener noreferrer nofollow">${b.label}</a>`).join('')}</div>`
        : '';

      return `
        <article class="rank-card ${isTop ? 'is-top' : ''} ${s.isHotPremium ? 'is-hot-premium' : ''} ${isNeg ? 'is-negative' : ''}">
          <div class="rank-head">
            <div class="rank-left">
              <span class="rank-place">${placeTxt}</span>
              <div>
                <div class="rank-title">${s.title}${s.badgeHtml || ''}</div>
                <div class="rank-meta">Срок: <strong>${s.termLabel}</strong> • Итоговая цена: <strong>${formatRub(s.finalCost)}</strong></div>
              </div>
            </div>
            <div class="rank-right">
              <span class="rank-pct ${pctCls}">${sign}${s.benefitPct.toFixed(1)}%</span>
              <span class="rank-rub ${rubCls}">${sign}${formatRub(s.benefitRub)}</span>
            </div>
          </div>
          <p class="rank-desc">${s.desc}</p>
          ${btnsHtml}
        </article>
      `;
    }).join('');

    renderSchedule(best.rows || []);
  }

  // Обработчики событий
  productQueryInput.addEventListener('input', calculate);
  clearProductBtn.addEventListener('click', () => {
    productQueryInput.value = '';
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
  clearSplitPriceBtn.addEventListener('click', () => {
    splitPriceInput.value = '';
    calculate();
  });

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

  // Загрузка параметров из URL (если друг открыл расшаренную ссылку)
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

  // Подгрузка актуального rates.json (если хостится на GitHub Pages / HTTP)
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
