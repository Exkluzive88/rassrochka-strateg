// ================= НАСТРОЙКИ ПРОЕКТА =================
const CONFIG = {
  // Вставь URL своего Cloudflare Worker для оплаты через ЮKassa
  workerUrl: 'https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev',

  // Реферальные ссылки Пампаду (площадка: калькулятор рассрочка и вклад, siteId=31998)
  links: {
    // Вклады и накопительные счета
    savings: 'https://trk.ppdu.ru/click?uid=375059&oid=2685&erid=2SDnjck9Tog&siteId=31998',       // Яндекс Сейвы
    ozonSavings: 'https://trk.ppdu.ru/click/QAfZ5oBt?erid=2SDnjf2bXCw&siteId=31998',              // Ozon Банк — Вклады
    finuslugiSavings: 'https://trk.ppdu.ru/click/1OJn5ao8?erid=LjN8K926V&siteId=31998',           // Финуслуги — Вклад
    mkbSavings: 'https://trk.ppdu.ru/click/pji06UQu?erid=*&siteId=31998',                         // МКБ — Вклад «Преимущество+»
    gpbSavings: 'https://trk.ppdu.ru/click/L1x122vr?erid=2SDnjcaGMJR&siteId=31998',               // Газпромбанк — Новые деньги

    // Кредитки без % и сплит
    credit: 'https://trk.ppdu.ru/click/kW1XXaDs?erid=2SDnjev9P6c&siteId=31998',                   // Яндекс Пэй — Супер Сплит
    sovcomCredit: 'https://trk.ppdu.ru/click/0acrCX7j?erid=2SDnjcQ4WF2&siteId=31998',            // Совкомбанк — 180 дней без %
    uralsibCredit: 'https://trk.ppdu.ru/click/R70DMyGX?erid=2SDnjbpvGx2&siteId=31998',            // Уралсиб — 120 дней без %
    otpCredit: 'https://trk.ppdu.ru/click/ev8GzSB8?erid=2SDnjee1d3Q&siteId=31998',                // ОТП Банк — 120 дней без %
    renaissanceCredit: 'https://trk.ppdu.ru/click/ItPNZcbx?erid=2SDnjdFo9iJ&siteId=31998',        // Ренессанс — 115 дней без %
    urbanCredit: 'https://trk.ppdu.ru/click/nlPNmva3?erid=2SDnjdLFXE2&siteId=31998',              // Кредит Европа — URBAN CARD

    // Дебетовые карты и кредит на ремонт
    cashback: 'https://trk.ppdu.ru/click/FG8Br3KA?erid=2SDnjepJnux&siteId=31998',                 // Альфа-Банк — Дебетовая / Семейный счёт
    otpPremium: 'https://trk.ppdu.ru/click/sr9LlaNi?erid=2SDnjcSVLt2&siteId=31998',               // ОТП Банк — ОТП Premium
    renovation: 'https://trk.ppdu.ru/click/dqtIRoPb?erid=2SDnjdycyHE&siteId=31998'                // Альфа-Банк — Кредит на ремонт
  },

  storageKey: 'applab_rassrochka_full_unlocked_v1'
};
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
  let currentMode = 'split';
  let isFullUnlocked = localStorage.getItem(CONFIG.storageKey) === '1';

  const modeBtns = document.querySelectorAll('.mode-btn');
  const modeHint = document.getElementById('modeHint');
  const paramsPanelTitle = document.getElementById('paramsPanelTitle');
  const monthsGroup = document.getElementById('monthsGroup');
  const discountGroup = document.getElementById('discountGroup');
  const splitFields = document.getElementById('splitFields');
  const creditFields = document.getElementById('creditFields');
  const paydayFields = document.getElementById('paydayFields');
  const cashOnlyFields = document.getElementById('cashOnlyFields');
  const depositCard = document.getElementById('depositCard');
  const checklistCard = document.getElementById('checklistCard');
  const feeGroup = document.getElementById('feeGroup');

  const priceInput = document.getElementById('priceInput');
  const priceRange = document.getElementById('priceRange');
  const priceFormatted = document.getElementById('priceFormatted');
  const monthsInput = document.getElementById('monthsInput');
  const monthsLabel = document.getElementById('monthsLabel');
  const monthsHint = document.getElementById('monthsHint');
  const cashDiscountInput = document.getElementById('cashDiscountInput');
  const downPaymentInput = document.getElementById('downPaymentInput');
  const markupInput = document.getElementById('markupInput');
  const minPaymentInput = document.getElementById('minPaymentInput');
  const balloonDisplay = document.getElementById('balloonDisplay');
  const salaryBudgetInput = document.getElementById('salaryBudgetInput');
  const useCreditBridgeCheck = document.getElementById('useCreditBridgeCheck');
  const bridgeGraceGroup = document.getElementById('bridgeGraceGroup');
  const bridgeGraceInput = document.getElementById('bridgeGraceInput');
  const paydayMinPayGroup = document.getElementById('paydayMinPayGroup');
  const paydayMinPaymentInput = document.getElementById('paydayMinPaymentInput');
  const cashbackPctInput = document.getElementById('cashbackPctInput');
  const cashbackLimitInput = document.getElementById('cashbackLimitInput');
  const stackDiscountCheck = document.getElementById('stackDiscountCheck');
  const serviceFeeInput = document.getElementById('serviceFeeInput');
  const depositRateInput = document.getElementById('depositRateInput');
  const promoRateInput = document.getElementById('promoRateInput');
  const capitalizationCheck = document.getElementById('capitalizationCheck');

  const verdictLabel = document.getElementById('verdictLabel');
  const winnerBadge = document.getElementById('winnerBadge');
  const netBenefitValue = document.getElementById('netBenefitValue');
  const heroSubtext = document.getElementById('heroSubtext');
  const comparisonWrap = document.getElementById('comparisonWrap');
  const barLeftLabel = document.getElementById('barLeftLabel');
  const barRightLabel = document.getElementById('barRightLabel');
  const greenBar = document.getElementById('greenBar');
  const amberBar = document.getElementById('amberBar');
  const stat1Title = document.getElementById('stat1Title');
  const stat1Value = document.getElementById('stat1Value');
  const stat1Note = document.getElementById('stat1Note');
  const stat2Title = document.getElementById('stat2Title');
  const stat2Value = document.getElementById('stat2Value');
  const stat2Note = document.getElementById('stat2Note');
  const scheduleTitle = document.getElementById('scheduleTitle');
  const scheduleTag = document.getElementById('scheduleTag');
  const formulaDescText = document.getElementById('formulaDescText');
  const scheduleHeadRow = document.getElementById('scheduleHeadRow');
  const scheduleBody = document.getElementById('scheduleBody');
  const proLockBox = document.getElementById('proLockBox');
  const buyFullBtn = document.getElementById('buyFullBtn');
  const paymentStatusMsg = document.getElementById('paymentStatusMsg');
  const formulaDetails = document.getElementById('formulaDetails');

  const ctaTitle = document.getElementById('ctaTitle');
  const ctaDesc = document.getElementById('ctaDesc');
  const ctaBtnPrimary = document.getElementById('ctaBtnPrimary');
  const ctaBtnSecondary = document.getElementById('ctaBtnSecondary');
  const ctaBtnPremium = document.getElementById('ctaBtnPremium');

  const safetyChecks = document.querySelectorAll('.safety-check');
  const checklistCounter = document.getElementById('checklistCounter');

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
        <p>Все расчёты выполняются непосредственно на вашем устройстве. Локальное хранилище браузера используется исключительно для сохранения статуса оплаченного расширенного доступа.</p>
        <p>При переходе по внешним ссылкам на сайты банков и платёжных провайдеров действуют политики конфиденциальности соответствующих сервисов.</p>
      `
    },
    terms: {
      title: 'Пользовательское соглашение',
      html: `
        <p>Калькулятор «Рассрочка Стратег» предоставляется «как есть» в информационно-справочных целях. Результаты расчётов являются ориентировочными и не заменяют индивидуальные условия договора с банком или продавцом.</p>
        <p>Информация на сайте не является публичной офертой (ст. 437 ГК РФ), банковской услугой или индивидуальной инвестиционной рекомендацией.</p>
        <p>Перед оформлением рассрочки, кредитной карты или вклада обязательно проверяйте итоговый график платежей, комиссии и тарифы в официальных документах банка.</p>
      `
    },
    ads: {
      title: 'О партнёрских ссылках и рекламе',
      html: `
        <p>В блоке «Подобранные инструменты» размещены партнёрские (рекламные) ссылки на финансовые продукты банков и витрины вкладов с обязательной маркировкой и идентификатором рекламы в соответствии с требованиями Федерального закона «О рекламе».</p>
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

  const modeDescriptions = {
    split: 'Покупаешь частями без процентов, а деньги лежат на вкладе или накопительном счёте и приносят доход, пока списываются платежи.',
    credit: 'Покупаешь за счёт кредитной карты в льготный период, платишь каждый месяц обязательный минимум, а остаток денег работает на вкладе.',
    payday: 'На вклад класть нечего: есть деньги только на первый взнос. Смотрим нагрузку на зарплату и обязательный платёж по кредитке без %.',
    cash: 'Платишь всю сумму сразу: сравниваем выгоду от скидки магазина (СБП/наличные), кэшбэка по обычной карте и премиальной карты.',
    skip: 'Показывает, сколько денег накопится на вкладе через выбранный срок, если отложить покупку и не тратить эту сумму.'
  };

  const clamp = (val, min, max, fallback = 0) => {
    const n = parseFloat(val);
    return Number.isNaN(n) ? fallback : Math.min(max, Math.max(min, n));
  };

  const formatRub = (num) => `${Math.round(num).toLocaleString('ru-RU')} ₽`;

  safetyChecks.forEach((chk) => {
    chk.addEventListener('change', () => {
      const checkedCount = Array.from(safetyChecks).filter((c) => c.checked).length;
      checklistCounter.textContent = `${checkedCount} / ${safetyChecks.length}`;
    });
  });

  function showPaymentStatus(text) {
    paymentStatusMsg.textContent = text;
    paymentStatusMsg.classList.remove('hidden');
  }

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
        showPaymentStatus('Оплата подтверждена! Полный график по всем месяцам открыт.');
        window.history.replaceState({}, document.title, window.location.pathname);
        calculate();
      } else {
        showPaymentStatus('Оплата пока не завершена. Если вы уже оплатили — обновите страницу через пару секунд.');
      }
    } catch {
      showPaymentStatus('Не удалось проверить статус оплаты. Попробуйте обновить страницу.');
    }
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

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      modeHint.textContent = modeDescriptions[currentMode];

      const isPayday = currentMode === 'payday';
      const isCredit = currentMode === 'credit';
      const isCash = currentMode === 'cash';
      const isSkip = currentMode === 'skip';

      paramsPanelTitle.textContent = isCash ? 'Параметры оплаты сразу' : 'Параметры покупки';
      monthsGroup.classList.toggle('hidden', isCash);
      discountGroup.classList.toggle('hidden', isPayday || isSkip);
      splitFields.classList.toggle('hidden', isCredit || isCash || isSkip);
      creditFields.classList.toggle('hidden', !isCredit);
      paydayFields.classList.toggle('hidden', !isPayday);
      cashOnlyFields.classList.toggle('hidden', !isCash);
      depositCard.classList.toggle('hidden', isPayday || isCash);
      checklistCard.classList.toggle('hidden', !isPayday && !isCredit);
      feeGroup.classList.toggle('hidden', isSkip || isCash);

      if (isCredit) {
        monthsLabel.textContent = 'Сколько месяцев не берут % по кредитке';
        monthsHint.textContent = 'Длина беспроцентного периода — например, 4 мес. (120 дней) или 6 мес.';
      } else if (isSkip) {
        monthsLabel.textContent = 'Срок вклада, мес.';
        monthsHint.textContent = 'На сколько месяцев ты готов отложить покупку и оставить всю сумму под процент.';
      } else {
        monthsLabel.textContent = 'Срок рассрочки / сплита, мес.';
        monthsHint.textContent = 'На сколько месяцев делится покупка — например, 2, 4, 6 или 12.';
      }

      calculate();
    });
  });

  useCreditBridgeCheck.addEventListener('change', () => {
    const enabled = useCreditBridgeCheck.checked;
    bridgeGraceGroup.classList.toggle('hidden', !enabled);
    paydayMinPayGroup.classList.toggle('hidden', !enabled);
    calculate();
  });

  priceInput.addEventListener('input', () => {
    const raw = clamp(priceInput.value, 0, 50000000, 0);
    priceRange.value = Math.min(Number(priceRange.max), raw);
    calculate();
  });

  priceRange.addEventListener('input', () => {
    priceInput.value = priceRange.value;
    calculate();
  });

  [
    monthsInput,
    cashDiscountInput,
    downPaymentInput,
    markupInput,
    minPaymentInput,
    salaryBudgetInput,
    bridgeGraceInput,
    paydayMinPaymentInput,
    cashbackPctInput,
    cashbackLimitInput,
    stackDiscountCheck,
    serviceFeeInput,
    depositRateInput,
    promoRateInput,
    capitalizationCheck
  ].forEach((el) => {
    el.addEventListener('input', calculate);
    el.addEventListener('change', calculate);
  });

  function getMonthlyRate(monthIndex, baseRate, promoRate) {
    const activeAnnual = promoRate > 0 && monthIndex <= 2 ? promoRate : baseRate;
    return activeAnnual / 100 / 12;
  }

  function updateCpaBlock(scenario) {
    if (ctaBtnPremium) {
      const currentPrice = clamp(priceInput.value, 0, 50000000, 0);
      const isBigPurchase = currentPrice >= 100000;
      ctaBtnPremium.href = CONFIG.links.otpPremium;
      ctaBtnPremium.classList.toggle('is-hot', isBigPurchase);
      ctaBtnPremium.textContent = isBigPurchase
        ? '★ ОТП Premium — выгоднее всего от 100 000 ₽'
        : 'ОТП Premium — кэшбэк на покупки';
    }

    if (scenario === 'renovation') {
      ctaTitle.textContent = 'Кредит на ремонт и крупные покупки с комфортным платежом';
      ctaDesc.textContent = 'Если короткая рассрочка сильно давит на бюджет, длинный срок снизит ежемесячный платёж без кассового разрыва.';
      ctaBtnPrimary.textContent = 'Рассчитать на ремонт';
      ctaBtnPrimary.href = CONFIG.links.renovation;
      ctaBtnSecondary.textContent = 'Яндекс Супер Сплит';
      ctaBtnSecondary.href = CONFIG.links.credit;
    } else if (scenario === 'credit') {
      ctaTitle.textContent = 'Кредитки до 180 дней без % для схемы со вкладом';
      ctaDesc.textContent = 'Выбирай карту банка, в котором у тебя ещё нет кредитки — так выше шанс одобрения и бесплатного обслуживания.';
      ctaBtnPrimary.textContent = 'Совкомбанк — 180 дней без %';
      ctaBtnPrimary.href = CONFIG.links.sovcomCredit;
      ctaBtnSecondary.textContent = 'ОТП Банк — 120 дней без %';
      ctaBtnSecondary.href = CONFIG.links.otpCredit;
    } else if (scenario === 'payday') {
      ctaTitle.textContent = 'Супер Сплит или кредитка для растяжки до зарплаты';
      ctaDesc.textContent = 'Снизь ежемесячную нагрузку на бюджет без процентов — главное вовремя вносить обязательный платёж и закрыть долг в льготный срок.';
      ctaBtnPrimary.textContent = 'Яндекс Супер Сплит';
      ctaBtnPrimary.href = CONFIG.links.credit;
      ctaBtnSecondary.textContent = 'Ренессанс — 115 дней без %';
      ctaBtnSecondary.href = CONFIG.links.renaissanceCredit;
    } else if (scenario === 'cash') {
      ctaTitle.textContent = 'Дебетовые карты с максимальным кэшбэком за оплату сразу';
      ctaDesc.textContent = 'При оплате сразу кэшбэк и скидка дают мгновенную экономию. Для крупных покупок от 100 000 ₽ премиальная карта снимает потолок лимита.';
      ctaBtnPrimary.textContent = 'Альфа-Банк — Кэшбэк';
      ctaBtnPrimary.href = CONFIG.links.cashback;
      ctaBtnSecondary.textContent = 'Яндекс Сейвы';
      ctaBtnSecondary.href = CONFIG.links.savings;
    } else if (scenario === 'skip') {
      ctaTitle.textContent = 'Вклады под максимальный процент онлайн';
      ctaDesc.textContent = 'Если отложить покупку, выбери вклад с самой высокой ставкой на Финуслугах или в МКБ.';
      ctaBtnPrimary.textContent = 'Финуслуги — Вклад';
      ctaBtnPrimary.href = CONFIG.links.finuslugiSavings;
      ctaBtnSecondary.textContent = 'МКБ — Вклад';
      ctaBtnSecondary.href = CONFIG.links.mkbSavings;
    } else {
      ctaTitle.textContent = 'Накопительный счёт или вклад с высоким %';
      ctaDesc.textContent = 'Выбирай банк, в котором у тебя ещё нет счёта — так часто дают повышенную приветственную ставку.';
      ctaBtnPrimary.textContent = 'Яндекс Сейвы';
      ctaBtnPrimary.href = CONFIG.links.savings;
      ctaBtnSecondary.textContent = 'Ozon Банк — Вклад';
      ctaBtnSecondary.href = CONFIG.links.ozonSavings;
    }
  }

  function renderSchedule(rows, tableType = 'deposit') {
    const freeLimit = 3;
    const isComparison = tableType === 'cash';
    const visibleRows = isComparison || isFullUnlocked ? rows : rows.slice(0, freeLimit);
    const fragment = document.createDocumentFragment();

    if (tableType === 'cash') {
      scheduleHeadRow.innerHTML = '<th>Способ оплаты сразу</th><th>Выгода</th><th>К оплате итого</th>';
      visibleRows.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.method}</td>
          <td class="interest-cell">+${formatRub(r.benefit)}</td>
          <td>${formatRub(r.finalCost)}</td>
        `;
        fragment.appendChild(tr);
      });
    } else if (tableType === 'payday_bridge') {
      scheduleHeadRow.innerHTML = '<th>Мес.</th><th>Сплит</th><th>С зарплаты</th><th>Мин. платёж КК</th><th>Остаток долга</th>';
      visibleRows.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.month} мес.</td>
          <td>${formatRub(r.splitPay)}</td>
          <td class="interest-cell">${formatRub(r.salaryPay)}</td>
          <td class="debt-cell">${formatRub(r.minCardPay)}</td>
          <td>${formatRub(r.debtLeft)}</td>
        `;
        fragment.appendChild(tr);
      });
    } else if (tableType === 'payday_simple') {
      scheduleHeadRow.innerHTML = '<th>Мес.</th><th>Платёж по сплиту</th><th>С зарплаты</th><th>Остаток долга</th>';
      visibleRows.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.month} мес.</td>
          <td>${formatRub(r.splitPay)}</td>
          <td class="interest-cell">${formatRub(r.salaryPay)}</td>
          <td>${formatRub(r.debtLeft)}</td>
        `;
        fragment.appendChild(tr);
      });
    } else if (tableType === 'credit') {
      scheduleHeadRow.innerHTML = '<th>Мес.</th><th>Остаток на счёте</th><th>Доход %</th><th>Платёж</th><th>Остаток долга КК</th>';
      visibleRows.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.month} мес.</td>
          <td>${formatRub(r.balance)}</td>
          <td class="interest-cell">+${formatRub(r.interest)}</td>
          <td>${formatRub(r.payment)}</td>
          <td class="debt-cell">${formatRub(r.debtLeft)}</td>
        `;
        fragment.appendChild(tr);
      });
    } else {
      scheduleHeadRow.innerHTML = '<th>Мес.</th><th>Остаток на счёте</th><th>Доход %</th><th>Платёж</th>';
      visibleRows.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.month} мес.</td>
          <td>${formatRub(r.balance)}</td>
          <td class="interest-cell">+${formatRub(r.interest)}</td>
          <td>${formatRub(r.payment)}</td>
        `;
        fragment.appendChild(tr);
      });
    }

    scheduleBody.replaceChildren(fragment);
    proLockBox.classList.toggle('hidden', isComparison || isFullUnlocked || rows.length <= freeLimit);
  }

  function calculate() {
    const price = clamp(priceInput.value, 0, 50000000, 0);
    const months = Math.round(clamp(monthsInput.value, 1, 60, 1));
    const cashDiscountPct = clamp(cashDiscountInput.value, 0, 95, 0);
    const downPaymentPct = clamp(downPaymentInput.value, 0, 95, 0);
    const markupPct = clamp(markupInput.value, 0, 100, 0);
    const minPaymentPct = clamp(minPaymentInput.value, 0, 50, 0);
    const salaryBudget = clamp(salaryBudgetInput.value, 0, 5000000, 0);
    const useBridge = useCreditBridgeCheck.checked;
    const bridgeGrace = Math.round(clamp(bridgeGraceInput.value, 1, 12, 4));
    const paydayMinPct = clamp(paydayMinPaymentInput.value, 0, 50, 0);
    const cashbackPct = clamp(cashbackPctInput.value, 0, 50, 0);
    const cashbackLimit = clamp(cashbackLimitInput.value, 0, 500000, 0);
    const stackDiscount = stackDiscountCheck.checked;
    const serviceFee = clamp(serviceFeeInput.value, 0, 500000, 0);
    const baseRate = clamp(depositRateInput.value, 0, 60, 0);
    const promoRate = clamp(promoRateInput.value, 0, 60, 0);
    const capitalize = capitalizationCheck.checked;

    priceFormatted.textContent = formatRub(price);
    netBenefitValue.classList.remove('amber', 'danger');
    winnerBadge.classList.remove('amber', 'danger');
    amberBar.classList.remove('danger');
    scheduleTitle.textContent = 'График по месяцам';
    scheduleTag.textContent = 'Расписание';

    // ========== РЕЖИМ «ОПЛАТА СРАЗУ» (УНИКАЛЬНЫЙ РАСЧЁТ) ==========
    if (currentMode === 'cash') {
      comparisonWrap.classList.remove('hidden');
      const discountRub = price * (cashDiscountPct / 100);
      const baseForCard = stackDiscount ? Math.max(0, price - discountRub) : price;
      const rawCashback = baseForCard * (cashbackPct / 100);
      const actualCashback = cashbackLimit > 0 ? Math.min(rawCashback, cashbackLimit) : rawCashback;

      // Премиум-ориентир (до 5% с высоким лимитом 25 000 ₽)
      const premiumCashback = Math.min(price * (Math.max(cashbackPct, 5) / 100), 25000);

      let totalBenefit = 0;
      let bestMethodLabel = '';

      if (stackDiscount) {
        totalBenefit = discountRub + actualCashback;
        bestMethodLabel = 'Скидка + Кэшбэк картой';
      } else if (discountRub >= actualCashback) {
        totalBenefit = discountRub;
        bestMethodLabel = 'Скидка магазина выгоднее';
      } else {
        totalBenefit = actualCashback;
        bestMethodLabel = 'Карта с кэшбэком выгоднее';
      }

      const netFinalCost = Math.max(0, price - totalBenefit);

      verdictLabel.textContent = 'Мгновенная экономия при оплате сразу';
      winnerBadge.textContent = bestMethodLabel;
      netBenefitValue.textContent = `+${formatRub(totalBenefit)}`;

      if (price >= 100000 && rawCashback > cashbackLimit && cashbackLimit > 0) {
        heroSubtext.textContent = `Внимание: кэшбэк упёрся в лимит ${formatRub(cashbackLimit)} (теряется ${formatRub(rawCashback - actualCashback)}). Для суммы от 100 000 ₽ выгоднее премиальная карта с повышенным лимитом.`;
      } else if (stackDiscount) {
        heroSubtext.textContent = `Реальная цена покупки с учётом скидки и кэшбэка — ${formatRub(netFinalCost)}.`;
      } else {
        heroSubtext.textContent = `Реальная цена покупки — ${formatRub(netFinalCost)}. Если продавец даёт скидку только за СБП/наличные, сравни её с кэшбэком по карте ниже.`;
      }

      barLeftLabel.innerHTML = `Скидка магазина: <strong>+${formatRub(discountRub)}</strong>`;
      barRightLabel.innerHTML = `Кэшбэк картой: <strong>+${formatRub(actualCashback)}</strong>`;

      const scale = discountRub + actualCashback;
      if (scale > 0) {
        const leftPct = Math.max(8, Math.min(92, (discountRub / scale) * 100));
        greenBar.style.width = `${leftPct}%`;
        amberBar.style.width = `${100 - leftPct}%`;
      } else {
        greenBar.style.width = '50%';
        amberBar.style.width = '50%';
      }

      stat1Title.textContent = 'Итоговая цена к оплате';
      stat1Value.textContent = formatRub(netFinalCost);
      stat1Note.textContent = `Вместо базовых ${formatRub(price)}`;

      stat2Title.textContent = 'Кэшбэк по карте (с лимитом)';
      stat2Value.textContent = `+${formatRub(actualCashback)}`;
      stat2Note.textContent = rawCashback > actualCashback
        ? `Срезано лимитом: -${formatRub(rawCashback - actualCashback)}`
        : `При ставке ${cashbackPct}% без среза`;

      scheduleTitle.textContent = 'Сравнение способов оплаты сразу';
      scheduleTag.textContent = 'Выбор карты';
      formulaDescText.innerHTML = 'Сравниваем <strong>оплату со скидкой (СБП/наличные)</strong>, <strong>твою обычную карту с лимитом</strong> и <strong>премиальную карту</strong> (ориентир 5%, лимит до 25 000 ₽).';

      const cashRows = [
        {
          method: `Скидка магазина (${cashDiscountPct}%)`,
          benefit: discountRub,
          finalCost: Math.max(0, price - discountRub)
        },
        {
          method: `Твоя карта (${cashbackPct}%, лимит ${formatRub(cashbackLimit)})`,
          benefit: actualCashback,
          finalCost: Math.max(0, price - actualCashback)
        },
        {
          method: 'Премиум-карта (ориентир 5%, высокий лимит)',
          benefit: premiumCashback,
          finalCost: Math.max(0, price - premiumCashback)
        }
      ];

      if (stackDiscount) {
        cashRows.unshift({
          method: 'Скидка + кэшбэк по твоей карте вместе',
          benefit: discountRub + actualCashback,
          finalCost: Math.max(0, price - discountRub - actualCashback)
        });
      }

      updateCpaBlock('cash');
      renderSchedule(cashRows, 'cash');
      return;
    }

    // ========== РЕЖИМ «ДО ЗАРПЛАТЫ (СПЛИТ + КРЕДИТКА)» ==========
    if (currentMode === 'payday') {
      comparisonWrap.classList.remove('hidden');
      const totalCost = price * (1 + markupPct / 100) + serviceFee;
      const downPaymentRub = totalCost * (downPaymentPct / 100);
      const remainingAfterDown = Math.max(0, totalCost - downPaymentRub);
      const splitMonthly = remainingAfterDown / months;

      const effectiveMonths = useBridge ? months + Math.max(1, bridgeGrace - 1) : months;
      const stretchedMonthly = remainingAfterDown / effectiveMonths;

      const activeMonthlyNeed = useBridge ? stretchedMonthly : splitMonthly;
      const loadPct = salaryBudget > 0 ? Math.min(100, (activeMonthlyNeed / salaryBudget) * 100) : 100;
      const deficit = activeMonthlyNeed - salaryBudget;

      // Помесячный расчёт с учётом долга на кредитке и обязательного платежа %
      const rows = [];
      let totalDebtLeft = remainingAfterDown;
      let cardDebt = 0;
      let maxMinCardPay = 0;

      for (let m = 1; m <= effectiveMonths; m++) {
        const splitPay = m <= months ? splitMonthly : 0;
        const salaryPay = Math.min(totalDebtLeft, activeMonthlyNeed);

        if (useBridge) {
          // Если платёж по сплиту больше платежа с зарплаты — разница ложится на кредитку
          if (splitPay > salaryPay) {
            cardDebt += (splitPay - salaryPay);
          } else {
            cardDebt = Math.max(0, cardDebt - (salaryPay - splitPay));
          }
        }

        const minCardPay = useBridge && m < effectiveMonths ? cardDebt * (paydayMinPct / 100) : 0;
        if (minCardPay > maxMinCardPay) maxMinCardPay = minCardPay;

        totalDebtLeft = Math.max(0, totalDebtLeft - salaryPay);
        rows.push({ month: m, splitPay, salaryPay, minCardPay, debtLeft: totalDebtLeft });
      }

      verdictLabel.textContent = useBridge
        ? `Нагрузка с кредиткой (растяжка до ${effectiveMonths} мес.)`
        : `Ежемесячный платёж по сплиту (${months} мес.)`;

      netBenefitValue.textContent = `${formatRub(activeMonthlyNeed)} / мес`;

      if (deficit <= 0) {
        winnerBadge.textContent = 'Бюджет выдерживает';
        heroSubtext.textContent = useBridge
          ? `Связка «Сплит + Кредитка» снижает платёж с ${formatRub(splitMonthly)} до ${formatRub(stretchedMonthly)}/мес. Пиковый обязательный платёж по кредитке (${paydayMinPct}%): ${formatRub(maxMinCardPay)}/мес (входит в общую сумму).`
          : `Платёж укладывается в твою свободную сумму с зарплаты (${formatRub(salaryBudget)}). Кредитка не обязательна.`;
      } else {
        winnerBadge.textContent = 'Риск кассового разрыва';
        winnerBadge.classList.add('danger');
        netBenefitValue.classList.add('danger');
        amberBar.classList.add('danger');
        heroSubtext.textContent = `Не хватает ${formatRub(deficit)} в месяц с зарплаты. Увеличь срок, первый взнос или подключи кредитку с более длинным льготным периодом.`;
      }

      barLeftLabel.innerHTML = `Свободно с зарплаты: <strong>${formatRub(salaryBudget)}</strong>`;
      barRightLabel.innerHTML = `Нужно в месяц: <strong>${formatRub(activeMonthlyNeed)}</strong>`;

      const safePct = salaryBudget > 0 ? Math.max(10, Math.min(90, 100 - loadPct)) : 10;
      greenBar.style.width = `${deficit > 0 ? 15 : safePct}%`;
      amberBar.style.width = `${deficit > 0 ? 85 : 100 - safePct}%`;

      stat1Title.textContent = 'Нужно сегодня (1-й взнос)';
      stat1Value.textContent = formatRub(downPaymentRub);
      stat1Note.textContent = `Останется закрыть: ${formatRub(remainingAfterDown)}`;

      stat2Title.textContent = useBridge ? `Мин. платёж по КК (${paydayMinPct}%)` : 'С кредиткой было бы';
      stat2Value.textContent = useBridge
        ? `до ${formatRub(maxMinCardPay)}`
        : formatRub(remainingAfterDown / (months + Math.max(1, bridgeGrace - 1)));
      stat2Note.textContent = useBridge
        ? `Без кредитки платёж был бы ${formatRub(splitMonthly)}/мес`
        : 'Включи галочку слева для расчёта';

      formulaDescText.innerHTML = useBridge
        ? `<strong>Логика «До зарплаты»:</strong> сегодня 1-й взнос <code>${formatRub(downPaymentRub)}</code>. Пока сплит списывает по <code>${formatRub(splitMonthly)}</code>, ты платишь с зарплаты <code>${formatRub(activeMonthlyNeed)}</code>, а разницу временно покрывает кредитка (обязательный платёж ${paydayMinPct}% указан в таблице).`
        : `<strong>Логика «До зарплаты»:</strong> сегодня 1-й взнос <code>${formatRub(downPaymentRub)}</code>, остаток <code>${formatRub(remainingAfterDown)}</code> закрывается равными платежами за ${months} мес.`;

      updateCpaBlock(deficit > 0 || price >= 300000 ? 'renovation' : 'payday');
      renderSchedule(rows, useBridge ? 'payday_bridge' : 'payday_simple');
      return;
    }

    // ========== ОСТАЛЬНЫЕ РЕЖИМЫ ==========
    const cashDiscountRub = price * (cashDiscountPct / 100);
    const netCashOutflow = price - cashDiscountRub;

    if (currentMode === 'skip') {
      let balance = price;
      let totalInterest = 0;
      const rows = [];

      for (let m = 1; m <= months; m++) {
        const startBal = balance;
        const interest = startBal * getMonthlyRate(m, baseRate, promoRate);
        totalInterest += interest;
        if (capitalize) balance += interest;
        rows.push({ month: m, balance: startBal, interest, payment: 0 });
      }

      comparisonWrap.classList.add('hidden');
      verdictLabel.textContent = 'Капитал, если не покупать';
      winnerBadge.textContent = `За ${months} мес.`;
      netBenefitValue.textContent = formatRub(price + totalInterest);
      heroSubtext.textContent = 'Сколько будет на счёте через выбранное число месяцев, если положить всю сумму под процент.';

      stat1Title.textContent = 'Чистый доход процентами';
      stat1Value.textContent = `+${formatRub(totalInterest)}`;
      stat1Note.textContent = 'Прибыль сверх стартовой суммы';

      stat2Title.textContent = 'Стартовая сумма';
      stat2Value.textContent = formatRub(price);
      stat2Note.textContent = 'Остаётся полностью у тебя';

      formulaDescText.innerHTML = 'Каждый месяц на всю сумму начисляется доход <code>Остаток × (Ставка / 12)</code> с учётом повышенной ставки в первые 2 месяца.';
      updateCpaBlock('skip');
      renderSchedule(rows, 'deposit');
      return;
    }

    comparisonWrap.classList.remove('hidden');
    let totalInterestEarned = 0;
    let totalStrategyOutflow = 0;
    let totalExtraCosts = serviceFee;
    const rows = [];

    if (currentMode === 'credit') {
      let balance = price;
      let debt = price;
      let lastBalloon = 0;

      for (let m = 1; m <= months; m++) {
        const startBal = balance;
        const interest = startBal * getMonthlyRate(m, baseRate, promoRate);
        totalInterestEarned += interest;

        let payment = 0;
        if (m < months) {
          payment = debt * (minPaymentPct / 100);
          debt = Math.max(0, debt - payment);
        } else {
          payment = debt;
          lastBalloon = payment;
          debt = 0;
        }

        const beforePay = capitalize ? startBal + interest : startBal;
        balance = Math.max(0, beforePay - payment);
        rows.push({ month: m, balance: startBal, interest, payment, debtLeft: debt });
      }

      balloonDisplay.value = formatRub(lastBalloon);
      totalStrategyOutflow = price + serviceFee - totalInterestEarned;
      stat1Title.textContent = 'Кредитка без % + Вклад';
      stat1Note.textContent = `В конце срока погасить: ${formatRub(lastBalloon)}`;
    } else {
      const totalInstallmentCost = price * (1 + markupPct / 100);
      totalExtraCosts += totalInstallmentCost - price;

      const downPaymentRub = totalInstallmentCost * (downPaymentPct / 100);
      const monthlyPayment = Math.max(0, totalInstallmentCost - downPaymentRub) / months;
      let balance = Math.max(0, price - downPaymentRub);

      for (let m = 1; m <= months; m++) {
        const startBal = balance;
        const interest = startBal * getMonthlyRate(m, baseRate, promoRate);
        totalInterestEarned += interest;

        const beforePay = capitalize ? startBal + interest : startBal;
        balance = Math.max(0, beforePay - monthlyPayment);
        rows.push({ month: m, balance: startBal, interest, payment: monthlyPayment });
      }

      totalStrategyOutflow = totalInstallmentCost + serviceFee - totalInterestEarned;
      stat1Title.textContent = 'Рассрочка / частями + Вклад';
      stat1Note.textContent = `Проценты по вкладу: +${formatRub(totalInterestEarned)}`;
    }

    const advantage = netCashOutflow - totalStrategyOutflow;
    const totalNegative = totalExtraCosts + cashDiscountRub;

    stat1Value.textContent = formatRub(totalStrategyOutflow);
    stat2Title.textContent = 'Оплата сразу (со скидкой)';
    stat2Value.textContent = formatRub(netCashOutflow);
    stat2Note.textContent =
      cashDiscountRub > 0
        ? `Скидка в день покупки: ${formatRub(cashDiscountRub)}`
        : 'Без скидки за оплату сразу';

    barLeftLabel.innerHTML = `Доход от вклада: <strong>+${formatRub(totalInterestEarned)}</strong>`;
    barRightLabel.innerHTML = `Сборы и упущ. скидка: <strong>-${formatRub(totalNegative)}</strong>`;

    const scale = totalInterestEarned + totalNegative;
    if (scale > 0) {
      const greenPct = Math.max(8, Math.min(92, (totalInterestEarned / scale) * 100));
      greenBar.style.width = `${greenPct}%`;
      amberBar.style.width = `${100 - greenPct}%`;
    } else {
      greenBar.style.width = '50%';
      amberBar.style.width = '50%';
    }

    if (advantage > 50) {
      verdictLabel.textContent = 'Итоговая выгода к выбранному месяцу';
      winnerBadge.textContent = currentMode === 'credit' ? 'Кредитка + Вклад лучше' : 'Рассрочка + Вклад лучше';
      netBenefitValue.textContent = `+${formatRub(advantage)}`;
      heroSubtext.textContent = 'Доход по вкладу перекрывает скидку за оплату сразу, наценку и сборы.';
      updateCpaBlock(currentMode === 'credit' ? 'credit' : 'split');
    } else if (advantage < -50) {
      verdictLabel.textContent = 'Выгоднее оплатить сразу за свои деньги';
      winnerBadge.textContent = 'Оплата сразу побеждает';
      winnerBadge.classList.add('amber');
      netBenefitValue.classList.add('amber');
      netBenefitValue.textContent = `+${formatRub(Math.abs(advantage))}`;
      heroSubtext.textContent = 'Скидка за оплату сразу или сборы делают рассрочку невыгодной.';
      updateCpaBlock('cash');
    } else {
      verdictLabel.textContent = 'Оба варианта практически равны по деньгам';
      winnerBadge.textContent = 'Паритет';
      netBenefitValue.textContent = '0 ₽';
      heroSubtext.textContent = 'Разница минимальна — выбирай тот способ оплаты, который удобнее.';
      updateCpaBlock('split');
    }

    formulaDescText.innerHTML = 'Каждый месяц на остаток начисляется доход <code>Остаток × (Ставка / 12)</code> с учётом повышенной ставки в первые 2 месяца, после чего списывается платёж.';
    renderSchedule(rows, currentMode === 'credit' ? 'credit' : 'deposit');
  }

  calculate();
  checkPaymentReturn();
});
