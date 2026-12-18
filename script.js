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

// 7. Просмотр фото на весь экран (Lightbox)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    lightboxImg.src = img.src;
    lightboxCaption.textContent = cap ? cap.textContent : '';
    lightbox.classList.add('open');
  });
});

const closeLightbox = () => lightbox.classList.remove('open');
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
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