// =======================================================
// НАСТРОЙКИ ПРОДАВЦА — ПОМЕНЯЙ ЭТИ 3 СТРОЧКИ НА СВОИ
// =======================================================
const SELLER_CONFIG = {
  telegramUsername: 'domestic_crab', // БЕЗ знака @ (например: 'slava_kuzov')
  emailAddress: 'contran934@gmail.com',     // Твоя почта для отображения и резервной отправки
  web3formsKey: '628aa089-5fa1-4eb3-b858-a19f19e5f97b' // Бесплатный ключ с сайта https://web3forms.com
};

// Автоматически подставляем твои контакты в блок «Прямая связь»
const tgDirectLink = document.getElementById('tgDirectLink');
const tgDisplay = document.getElementById('tgDisplay');
const emailDirectLink = document.getElementById('emailDirectLink');
const emailDisplay = document.getElementById('emailDisplay');

if (tgDirectLink && tgDisplay) {
  tgDirectLink.href = `https://t.me/${SELLER_CONFIG.telegramUsername}`;
  tgDisplay.textContent = `@${SELLER_CONFIG.telegramUsername}`;
}
if (emailDirectLink && emailDisplay) {
  emailDirectLink.href = `mailto:${SELLER_CONFIG.emailAddress}`;
  emailDisplay.textContent = SELLER_CONFIG.emailAddress;
}

// 1. Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// 2. Плавное появление блоков при прокрутке
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 3. Свечение карточек за курсором
document.querySelectorAll('.glow-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// 4. Фильтр в разделе «Курсы и услуги»
const tabs = document.querySelectorAll('.tab');
const serviceCards = document.querySelectorAll('.service-card');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;

    serviceCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// 5. Выбор курса/консультации из карточки -> перенос в форму
const productSelect = document.getElementById('buyerProduct');
document.querySelectorAll('.select-product').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (productSelect) productSelect.value = btn.dataset.product;
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('buyerName')?.focus({ preventScroll: true });
  });
});

// 6. Аккуратные заглушки для фото, пока файлы не добавлены в папку images/
document.querySelectorAll('.smart-img').forEach((img) => {
  img.addEventListener('error', () => {
    const label = img.dataset.label || 'Добавь фото в папку images/';
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#171b22"/>
            <stop offset="100%" stop-color="#0f1217"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <rect x="20" y="20" width="760" height="460" rx="16" fill="none" stroke="#ff6b00" stroke-opacity="0.35" stroke-dasharray="8 8"/>
        <text x="50%" y="48%" fill="#ff8c1a" font-family="sans-serif" font-size="22" font-weight="700" text-anchor="middle">МЕСТО ДЛЯ ФОТО</text>
        <text x="50%" y="56%" fill="#9aa3b2" font-family="sans-serif" font-size="16" text-anchor="middle">${label}</text>
      </svg>`;
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
});

// 7. Слайдер ДО / ПОСЛЕ + Lightbox со стрелками
// Сюда вписывай пары своих фотографий из папки images/
const baCases = [
  {
    title: 'Сварка алюминиевого крыла',
    before: 'images/before-1.jpg',
    after: 'images/after-1.jpg'
  },
  {
    title: 'Восстановление геометрии двери',
    before: 'images/before-2.jpg',
    after: 'images/after-2.jpg'
  },
  {
    title: 'Ремонт алюминиевого капота',
    before: 'images/before-3.jpg',
    after: 'images/after-3.jpg'
  }
];

const baSlider = document.getElementById('baSlider');
const baBefore = document.getElementById('baBefore');
const baAfter = document.getElementById('baAfter');
const baTitle = document.getElementById('baTitle');
const baCounter = document.getElementById('baCounter');
const baDots = document.getElementById('baDots');
const baPrevBtn = document.getElementById('baPrevBtn');
const baNextBtn = document.getElementById('baNextBtn');

let currentCase = 0;
let isDragging = false;

function createBaFallback(title, subtitle) {
  const safeTitle = String(title).replace(/[&<>"]/g, '');
  const safeSub = String(subtitle).replace(/[&<>"]/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="960" height="540">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#191d24"/>
          <stop offset="100%" stop-color="#0d0f12"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <rect x="24" y="24" width="912" height="492" rx="18" fill="none" stroke="#ff6b00" stroke-opacity="0.38" stroke-dasharray="10 10"/>
      <text x="50%" y="46%" fill="#ff8c1a" font-family="sans-serif" font-size="28" font-weight="700" text-anchor="middle">${safeTitle}</text>
      <text x="50%" y="55%" fill="#9aa3b2" font-family="sans-serif" font-size="18" text-anchor="middle">${safeSub}</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

[baBefore, baAfter].forEach((imgEl) => {
  if (!imgEl) return;
  imgEl.addEventListener('error', () => {
    if (imgEl.dataset.isFallback === '1') return;
    imgEl.dataset.isFallback = '1';
    imgEl.src = createBaFallback(
      imgEl.dataset.fallbackTitle || 'МЕСТО ДЛЯ ФОТО',
      imgEl.dataset.fallbackLabel || 'Добавь фото в папку images/'
    );
  });
});

function setBaPos(percent) {
  if (!baSlider) return;
  const clamped = Math.max(0, Math.min(100, percent));
  baSlider.style.setProperty('--pos', `${clamped}%`);
  baSlider.setAttribute('aria-valuenow', String(Math.round(clamped)));
}

function renderBaCase(index) {
  if (!baSlider || !baCases.length) return;
  currentCase = (index + baCases.length) % baCases.length;
  const item = baCases[currentCase];

  baSlider.classList.add('is-switching');
  baBefore.dataset.isFallback = '0';
  baBefore.dataset.fallbackTitle = 'ФОТО ДО РЕМОНТА';
  baBefore.dataset.fallbackLabel = item.before;
  baBefore.src = item.before;

  baAfter.dataset.isFallback = '0';
  baAfter.dataset.fallbackTitle = 'ФОТО ПОСЛЕ РЕМОНТА';
  baAfter.dataset.fallbackLabel = item.after;
  baAfter.src = item.after;

  if (baTitle) baTitle.textContent = item.title;
  if (baCounter) baCounter.textContent = `${currentCase + 1} / ${baCases.length}`;
  setBaPos(50);

  if (baDots) {
    baDots.querySelectorAll('.ba-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentCase);
    });
  }

  setTimeout(() => baSlider.classList.remove('is-switching'), 180);
}

if (baDots && baCases.length) {
  baCases.forEach((item, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'ba-dot';
    dot.setAttribute('aria-label', `Открыть пример ${i + 1}: ${item.title}`);
    dot.addEventListener('click', () => renderBaCase(i));
    baDots.appendChild(dot);
  });
}

if (baSlider) {
  const updateFromClientX = (clientX) => {
    const rect = baSlider.getBoundingClientRect();
    if (!rect.width) return;
    setBaPos(((clientX - rect.left) / rect.width) * 100);
  };

  baSlider.addEventListener('pointerdown', (e) => {
    isDragging = true;
    baSlider.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  baSlider.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (e && baSlider.hasPointerCapture(e.pointerId)) {
      baSlider.releasePointerCapture(e.pointerId);
    }
  };

  baSlider.addEventListener('pointerup', endDrag);
  baSlider.addEventListener('pointercancel', endDrag);

  baSlider.addEventListener('keydown', (e) => {
    const raw = parseFloat(baSlider.style.getPropertyValue('--pos'));
    const cur = Number.isNaN(raw) ? 50 : raw;
    if (e.key === 'ArrowLeft') setBaPos(cur - 5);
    if (e.key === 'ArrowRight') setBaPos(cur + 5);
  });

  baPrevBtn?.addEventListener('click', () => renderBaCase(currentCase - 1));
  baNextBtn?.addEventListener('click', () => renderBaCase(currentCase + 1));
  renderBaCase(0);
}

// Полноэкранный просмотр фото (Lightbox) с кнопками Назад / Следующее
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
let currentLightboxIdx = 0;

function showLightbox(idx) {
  if (!galleryItems.length || !lightbox) return;
  currentLightboxIdx = (idx + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentLightboxIdx];
  const img = item.querySelector('img');
  const cap = item.querySelector('figcaption');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = cap ? `${cap.textContent} (${currentLightboxIdx + 1} / ${galleryItems.length})` : '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

const closeLightbox = () => {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
};

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => showLightbox(i));
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => showLightbox(currentLightboxIdx - 1));
lightboxNext?.addEventListener('click', () => showLightbox(currentLightboxIdx + 1));
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showLightbox(currentLightboxIdx - 1);
  if (e.key === 'ArrowRight') showLightbox(currentLightboxIdx + 1);
});

// 8. ОБРАТНАЯ СВЯЗЬ: ПОЧТА И TELEGRAM
const form = document.getElementById('feedbackForm');
const formStatus = document.getElementById('formStatus');
const submitEmailBtn = document.getElementById('submitEmailBtn');
const submitTgBtn = document.getElementById('submitTgBtn');

function getFormData() {
  const name = document.getElementById('buyerName').value.trim();
  const contact = document.getElementById('buyerContact').value.trim();
  const product = document.getElementById('buyerProduct').value;
  const message = document.getElementById('buyerMessage').value.trim() || 'Без комментария';

  if (!name || !contact) {
    formStatus.className = 'form-status err';
    formStatus.textContent = 'Пожалуйста, укажите имя и контакт для ответа.';
    return null;
  }
  return { name, contact, product, message };
}

// Вариант А: Отправка на почту через Web3Forms (бесплатно для статических сайтов)
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = getFormData();
  if (!data) return;

  // Если ключ ещё не вставлен — открываем почтовый клиент как резервный вариант
  if (!SELLER_CONFIG.web3formsKey || SELLER_CONFIG.web3formsKey.includes('ВСТАВЬ_СЮДА')) {
    const subject = encodeURIComponent(`Заявка с сайта: ${data.product}`);
    const body = encodeURIComponent(
      `Имя: ${data.name}\nКонтакт: ${data.contact}\nИнтересует: ${data.product}\nСообщение: ${data.message}`
    );
    formStatus.className = 'form-status info';
    formStatus.textContent = 'Открываю почтовый клиент (чтобы заявки уходили напрямую с сайта без открытия почты, вставь ключ Web3Forms в script.js).';
    window.location.href = `mailto:${SELLER_CONFIG.emailAddress}?subject=${subject}&body=${body}`;
    return;
  }

  submitEmailBtn.disabled = true;
  submitEmailBtn.textContent = 'Отправка...';
  formStatus.className = 'form-status info';
  formStatus.textContent = 'Отправляем заявку...';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: SELLER_CONFIG.web3formsKey,
        subject: `Новая заявка: ${data.product}`,
        from_name: data.name,
        Контакт: data.contact,
        Направление: data.product,
        Сообщение: data.message
      })
    });

    const result = await response.json();
    if (result.success) {
      formStatus.className = 'form-status ok';
      formStatus.textContent = 'Заявка отправлена! Слава скоро свяжется с вами.';
      form.reset();
    } else {
      throw new Error(result.message || 'Ошибка отправки');
    }
  } catch (err) {
    formStatus.className = 'form-status err';
    formStatus.textContent = 'Не удалось отправить на почту. Попробуйте кнопку «Отправить в Telegram».';
  } finally {
    submitEmailBtn.disabled = false;
    submitEmailBtn.textContent = 'Отправить на почту';
  }
});

// Вариант Б: Отправка в Telegram (сразу формирует готовое сообщение продавцу)
submitTgBtn?.addEventListener('click', () => {
  const data = getFormData();
  if (!data) return;

  const text =
    `Здравствуйте, Слава! Заявка с сайта:\n` +
    `• Имя: ${data.name}\n` +
    `• Контакт: ${data.contact}\n` +
    `• Тема: ${data.product}\n` +
    `• Вопрос: ${data.message}`;

  const tgUrl = `https://t.me/${SELLER_CONFIG.telegramUsername}?text=${encodeURIComponent(text)}`;
  formStatus.className = 'form-status ok';
  formStatus.textContent = 'Открываем Telegram с готовым текстом заявки...';
  window.open(tgUrl, '_blank', 'noopener');
});