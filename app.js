// ================= НАСТРОЙКИ ПРОЕКТА =================
const CONFIG = {
  // Вставь URL своего Cloudflare Worker для оплаты через ЮKassa
  workerUrl: 'https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev',

  // Вставь свои реферальные ссылки из Пампаду после добавления площадки
  links: {
    savings: 'https://exkluzive88.github.io/rassrochka-strateg/#savings',
    credit: 'https://exkluzive88.github.io/rassrochka-strateg/#credit',
    cashback: 'https://exkluzive88.github.io/rassrochka-strateg/#cashback'
  },

  storageKey: 'applab_rassrochka_full_unlocked_v1'
};
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
  let currentMode = 'split';
  let isFullUnlocked = localStorage.getItem(CONFIG.storageKey) === '1';

  const modeBtns = document.querySelectorAll('.mode-btn');
  const modeHint = document.getElementById('modeHint');
  const splitFields = document.getElementById('splitFields');
  const creditFields = document.getElementById('creditFields');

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
  const serviceFeeInput = document.getElementById('serviceFeeInput');
  const depositRateInput = document.getElementById('depositRateInput');
  const promoRateInput = document.getElementById('promoRateInput');
  const capitalizationCheck = document.getElementById('capitalizationCheck');

  const verdictLabel = document.getElementById('verdictLabel');
  const winnerBadge = document.getElementById('winnerBadge');
  const netBenefitValue = document.getElementById('netBenefitValue');
  const heroSubtext = document.getElementById('heroSubtext');
  const comparisonWrap = document.getElementById('comparisonWrap');
  const depositIncomeText = document.getElementById('depositIncomeText');
  const costLossText = document.getElementById('costLossText');
  const greenBar = document.getElementById('greenBar');
  const amberBar = document.getElementById('amberBar');
  const stat1Title = document.getElementById('stat1Title');
  const stat1Value = document.getElementById('stat1Value');
  const stat1Note = document.getElementById('stat1Note');
  const stat2Title = document.getElementById('stat2Title');
  const stat2Value = document.getElementById('stat2Value');
  const stat2Note = document.getElementById('stat2Note');
  const scheduleBody = document.getElementById('scheduleBody');
  const proLockBox = document.getElementById('proLockBox');
  const buyFullBtn = document.getElementById('buyFullBtn');
  const paymentStatusMsg = document.getElementById('paymentStatusMsg');
  const formulaDetails = document.getElementById('formulaDetails');

  const ctaTitle = document.getElementById('ctaTitle');
  const ctaDesc = document.getElementById('ctaDesc');
  const ctaBtnPrimary = document.getElementById('ctaBtnPrimary');
  const ctaBtnSecondary = document.getElementById('ctaBtnSecondary');

  const modeDescriptions = {
    split: 'Покупаешь частями без процентов, а деньги лежат на вкладе или накопительном счёте и приносят доход, пока списываются платежи.',
    credit: 'Покупаешь за счёт кредитной карты в льготный период, платишь каждый месяц обязательный минимум (обычно от 2%), а остаток денег работает на вкладе.',
    cash: 'Платишь всю сумму в день покупки — часто магазин делает скидку за наличные или оплату сразу, но деньги уходят со счёта в первый же день.',
    skip: 'Показывает, сколько денег накопится на вкладе или счёте через выбранный срок, если отложить покупку и не тратить эту сумму.'
  };

  const clamp = (val, min, max, fallback = 0) => {
    const n = parseFloat(val);
    return Number.isNaN(n) ? fallback : Math.min(max, Math.max(min, n));
  };

  const formatRub = (num) => `${Math.round(num).toLocaleString('ru-RU')} ₽`;

  function showPaymentStatus(text) {
    paymentStatusMsg.textContent = text;
    paymentStatusMsg.classList.remove('hidden');
  }

  // Проверка возврата после оплаты в ЮKassa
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

      splitFields.classList.toggle('hidden', currentMode !== 'split' && currentMode !== 'cash');
      creditFields.classList.toggle('hidden', currentMode !== 'credit');

      if (currentMode === 'credit') {
        monthsLabel.textContent = 'Сколько месяцев не берут проценты по кредитке';
        monthsHint.textContent = 'Длина беспроцентного периода по карте — например, 4 месяца (около 120 дней) или полгода.';
      } else if (currentMode === 'skip') {
        monthsLabel.textContent = 'Срок вклада, мес.';
        monthsHint.textContent = 'На сколько месяцев ты готов отложить покупку и оставить всю сумму под процент.';
      } else {
        monthsLabel.textContent = 'Срок рассрочки или оплаты частями, мес.';
        monthsHint.textContent = 'На сколько месяцев делится покупка — например, 2, 4, 6 или 12 месяцев.';
      }

      calculate();
    });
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

  function updateCpaBlock(winner) {
    if (winner === 'cash') {
      ctaTitle.textContent = 'Карты с повышенным кэшбэком за оплату сразу';
      ctaDesc.textContent = 'При оплате сразу выгода выше — усиль её дебетовой картой с кэшбэком или скидкой по СБП.';
      ctaBtnPrimary.textContent = 'Карты с кэшбэком';
      ctaBtnPrimary.href = CONFIG.links.cashback;
      ctaBtnSecondary.textContent = 'Накопительные счета';
      ctaBtnSecondary.href = CONFIG.links.savings;
    } else if (winner === 'credit') {
      ctaTitle.textContent = 'Кредитка с долгим льготным периодом + Счёт';
      ctaDesc.textContent = 'Оформи карту без переплат и положи свои деньги на накопительный счёт под высокий процент.';
      ctaBtnPrimary.textContent = 'Подобрать кредитку без %';
      ctaBtnPrimary.href = CONFIG.links.credit;
      ctaBtnSecondary.textContent = 'Подобрать вклад / счёт';
      ctaBtnSecondary.href = CONFIG.links.savings;
    } else {
      ctaTitle.textContent = 'Накопительный счёт с процентами на остаток';
      ctaDesc.textContent = 'Чтобы схема с вкладом сработала без потерь, выбирай счёт с удобным снятием на ежемесячные платежи.';
      ctaBtnPrimary.textContent = 'Подобрать вклад / счёт';
      ctaBtnPrimary.href = CONFIG.links.savings;
      ctaBtnSecondary.textContent = 'Кредитки без %';
      ctaBtnSecondary.href = CONFIG.links.credit;
    }
  }

  function renderSchedule(rows) {
    const freeLimit = 3;
    const visibleRows = isFullUnlocked ? rows : rows.slice(0, freeLimit);
    const fragment = document.createDocumentFragment();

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

    scheduleBody.replaceChildren(fragment);
    proLockBox.classList.toggle('hidden', isFullUnlocked || rows.length <= freeLimit);
  }

  function calculate() {
    const price = clamp(priceInput.value, 0, 50000000, 0);
    const months = Math.round(clamp(monthsInput.value, 1, 60, 1));
    const cashDiscountPct = clamp(cashDiscountInput.value, 0, 95, 0);
    const downPaymentPct = clamp(downPaymentInput.value, 0, 95, 0);
    const markupPct = clamp(markupInput.value, 0, 100, 0);
    const minPaymentPct = clamp(minPaymentInput.value, 0, 50, 0);
    const serviceFee = clamp(serviceFeeInput.value, 0, 500000, 0);
    const baseRate = clamp(depositRateInput.value, 0, 60, 0);
    const promoRate = clamp(promoRateInput.value, 0, 60, 0);
    const capitalize = capitalizationCheck.checked;

    priceFormatted.textContent = formatRub(price);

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

      const finalCapital = price + totalInterest;
      comparisonWrap.classList.add('hidden');
      verdictLabel.textContent = 'Капитал, если не покупать';
      winnerBadge.textContent = `За ${months} мес.`;
      winnerBadge.classList.remove('amber');
      netBenefitValue.textContent = formatRub(finalCapital);
      heroSubtext.textContent = 'Сколько будет на счёте через выбранное число месяцев, если всю сумму положить под процент и не тратить.';

      stat1Title.textContent = 'Чистый доход процентами';
      stat1Value.textContent = `+${formatRub(totalInterest)}`;
      stat1Note.textContent = 'Прибыль сверх стартовой суммы';

      stat2Title.textContent = 'Стартовая сумма';
      stat2Value.textContent = formatRub(price);
      stat2Note.textContent = 'Остаётся полностью у вас';

      updateCpaBlock('split');
      renderSchedule(rows);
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
        rows.push({ month: m, balance: startBal, interest, payment });
      }

      balloonDisplay.value = formatRub(lastBalloon);
      totalStrategyOutflow = price + serviceFee - totalInterestEarned;
      stat1Title.textContent = 'Кредитка без % + Вклад';
      stat1Note.textContent = `В конце срока погасить: ${formatRub(lastBalloon)}`;
    } else {
      const totalInstallmentCost = price * (1 + markupPct / 100);
      const markupRub = totalInstallmentCost - price;
      totalExtraCosts += markupRub;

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

    depositIncomeText.textContent = `+${formatRub(totalInterestEarned)}`;
    costLossText.textContent = `-${formatRub(totalNegative)}`;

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
      winnerBadge.classList.remove('amber');
      netBenefitValue.textContent = `+${formatRub(advantage)}`;
      heroSubtext.textContent = 'Доход по вкладу перекрывает скидку за оплату сразу, наценку и сборы.';
      updateCpaBlock(currentMode === 'credit' ? 'credit' : 'split');
    } else if (advantage < -50) {
      verdictLabel.textContent = 'Выгоднее оплатить сразу за свои деньги';
      winnerBadge.textContent = 'Оплата сразу побеждает';
      winnerBadge.classList.add('amber');
      netBenefitValue.textContent = `+${formatRub(Math.abs(advantage))}`;
      heroSubtext.textContent = 'Скидка за оплату сразу или сборы делают рассрочку невыгодной.';
      updateCpaBlock('cash');
    } else {
      verdictLabel.textContent = 'Оба варианта практически равны по деньгам';
      winnerBadge.textContent = 'Паритет';
      winnerBadge.classList.remove('amber');
      netBenefitValue.textContent = '0 ₽';
      heroSubtext.textContent = 'Разница минимальна — выбирай тот способ оплаты, который удобнее.';
      updateCpaBlock('split');
    }

    renderSchedule(rows);
  }

  calculate();
  checkPaymentReturn();
});
