const PRICE_PER_SQM = 55000;
const TELEGRAM_USERNAME = 'Rinat_Khasan';

const PROJECTS = [
  {
    id: 'barnhause',
    name: 'БарнХаус',
    area: 66,
    areaBadge: '66 м² • 6×9 м',
    description: 'БарнХаус с фасадом из лиственницы и открытой террасой.',
    images: [
      'barnhause/barnhause.jpg',
      'barnhause/barnhause2.jpg',
      'barnhause/barnhause3.jpg',
      'barnhause/barnhause4.jpg'
    ],
    specs: [
      'Площадь: 66 м²',
      'Габариты: 6×9 м',
      'Количество комнат: 2 спальни + кухня-гостиная с выходом на террасу',
      'Санузлы: 1'
    ],
    features: ['Открытая терраса', 'Панорамные окна', 'Второй свет']
  },
  {
    id: 'smallhause',
    name: 'Небольшой дом',
    area: 64,
    areaBadge: '64 м² • 6×9 м + терраса',
    description: 'Дом для небольшой семьи или комфортной дачи с террасой.',
    images: [
      'smallhause/smallhause.jpg',
      'smallhause/smallhause2.jpg',
      'smallhause/smallhause3.jpg',
      'smallhause/smallhause4.jpg'
    ],
    specs: [
      'Площадь: 64 м²',
      'Габариты: 6×9 м + терраса 2×9 м',
      'Количество комнат: 2 спальни + кухня-гостиная с выходом на террасу',
      'Санузлы: 1'
    ],
    features: ['Терраса 2×9 м', 'Компактная планировка', 'Для дачи и ПМЖ']
  },
  {
    id: 'standarthouse',
    name: 'Стандартный дом',
    area: 100,
    areaBadge: '100 м² • 8×12,5 м',
    description: 'Дом с 2 спальнями и панорамными окнами в гостиной.',
    images: [
      'Standarthouse/Standarthause.jpg',
      'Standarthouse/Standarthause2.jpg',
      'Standarthouse/Standarthause3.jpg',
      'Standarthouse/5231462478443649340.jpg',
      'Standarthouse/5231462478443649343.jpg'
    ],
    specs: [
      'Площадь: 100 м²',
      'Габариты: 8×12,5 м',
      'Количество комнат: 2 + кухня-гостиная с выходом на террасу',
      'Санузлы: 2'
    ],
    features: ['Крытая терраса', 'Панорамные окна', 'Второй свет']
  },
  {
    id: 'standarthouse2',
    name: 'Стандартный дом 2',
    area: 100,
    areaBadge: '100 м² • 2 или 3 спальни',
    description: 'Немного переосмысленный вариант дома 8×12 м с 2 (или 3, если разделить большую спальню пополам) спальнями и панорамными окнами в гостиной.',
    images: [
      'Standarthouse2/Standarthause2.jpg',
      'Standarthouse2/Standarhause22.jpg',
      'Standarthouse2/Standarthause23.jpg',
      'Standarthouse2/5219701758475572154.jpg',
      'Standarthouse2/5260245386461387257.jpg',
      'Standarthouse2/5260245386461387258.jpg'
    ],
    specs: [
      'Площадь: 100 м²',
      'Габариты: 8×12,5 м',
      'Количество комнат: 2 (3) + кухня-гостиная с выходом на террасу',
      'Санузлы: 2'
    ],
    features: ['Крытая терраса', 'Панорамные окна', 'Второй свет', 'Гибкая планировка']
  },
  {
    id: 'skandimodern',
    name: 'Сканди Модерн',
    area: 103,
    areaBadge: '103 м² • 11×10,8 м',
    description: 'Дом с 2 спальнями, отдельной гардеробной и большой кухней-гостиной.',
    images: [
      'SkandiModern/Skandi.jpg',
      'SkandiModern/Skandi2.jpg',
      'SkandiModern/Skandi3.jpg'
    ],
    specs: [
      'Площадь: 103 м² (теплый контур — 85,2 м², две террасы — 17,5 м²)',
      'Габариты: 11×10,8 м',
      'Количество комнат: 2 + кухня-гостиная (34,7 м²) с выходом на террасу',
      'Санузлы: 1 (просторная ванная 7,67 м²)'
    ],
    features: [
      'Две террасы (12 м² и 5,5 м²)',
      'Отдельная гардеробная (6,37 м²)',
      'Выделенная котельная'
    ]
  }
];

let currentProjectIndex = 0;
let currentImageIndex = 0;
let activeCalcArea = 66;
let activeCalcTitle = 'БарнХаус (66 м²)';

function formatRub(num) {
  return num.toLocaleString('ru-RU') + ' ₽';
}

function initSite() {
  const tabsContainer = document.getElementById('projectTabs');
  const activeImageEl = document.getElementById('activeImage');
  const thumbsContainer = document.getElementById('galleryThumbs');
  const areaBadgeEl = document.getElementById('projectAreaBadge');
  const titleEl = document.getElementById('projectTitle');
  const descEl = document.getElementById('projectDesc');
  const specsListEl = document.getElementById('projectSpecsList');
  const featuresListEl = document.getElementById('projectFeaturesList');
  const projectOrderBtn = document.getElementById('projectOrderBtn');

  function renderTabs() {
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';
    PROJECTS.forEach(function(proj, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'project-tab' + (idx === currentProjectIndex ? ' is-active' : '');
      btn.textContent = proj.name;
      btn.onclick = function() {
        currentProjectIndex = idx;
        currentImageIndex = 0;
        renderTabs();
        renderProject();
        // ==========================================
// ОТСЛЕЖИВАНИЕ КЛИКОВ В ЯНДЕКС.МЕТРИКЕ
// Замените 00000000 на реальный номер вашего счетчика Метрики
// ==========================================
const METRIKA_ID = 00000000;

document.addEventListener('click', function(e) {
  // Проверяем, нажал ли пользователь на любую ссылку в Telegram
  const tgLink = e.target.closest('a[href*="t.me"]');
  if (tgLink && typeof ym === 'function' && METRIKA_ID) {
    ym(METRIKA_ID, 'reachGoal', 'click_tg');
  }

  // Проверяем нажатие на карточку "Показать номер"
  const phoneBtn = e.target.closest('#phoneRevealCard');
  if (phoneBtn && typeof ym === 'function' && METRIKA_ID) {
    ym(METRIKA_ID, 'reachGoal', 'show_phone');
  }
});

      };
      tabsContainer.appendChild(btn);
    });
  }

  function updateGallery(images) {
    if (!activeImageEl || !thumbsContainer) return;
    const firstImg = images.slice(0, 1).join('');
    activeImageEl.src = images[currentImageIndex] || firstImg;

    thumbsContainer.innerHTML = '';
    images.forEach(function(src, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb-btn' + (idx === currentImageIndex ? ' is-active' : '');
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Миниатюра ' + (idx + 1);
      img.onerror = function() { btn.style.display = 'none'; };
      btn.appendChild(img);
      btn.onclick = function() {
        currentImageIndex = idx;
        updateGallery(images);
      };
      thumbsContainer.appendChild(btn);
    });
  }

  function renderProject() {
    const proj = PROJECTS[currentProjectIndex];
    if (areaBadgeEl) areaBadgeEl.textContent = proj.areaBadge;
    if (titleEl) titleEl.textContent = proj.name;
    if (descEl) descEl.textContent = proj.description;

    if (specsListEl) {
      specsListEl.innerHTML = proj.specs.map(function(item) {
        return '<li>' + item + '</li>';
      }).join('');
    }

    if (featuresListEl) {
      featuresListEl.innerHTML = proj.features.map(function(tag) {
        return '<span class="project-tag">' + tag + '</span>';
      }).join('');
    }

    if (projectOrderBtn) {
      projectOrderBtn.textContent = 'Рассчитать стоимость этого проекта';
      projectOrderBtn.onclick = function() {
        openOrderModal('Проект: ' + proj.name + ' (' + proj.area + ' м²)', proj.area);
      };
    }

    updateGallery(proj.images);
  }

  // Лайтбокс
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  function openLightbox() {
    if (!lightbox || !lightboxImg || !activeImageEl) return;
    lightboxImg.src = activeImageEl.src;
    lightbox.classList.add('is-open');
  }
  if (activeImageEl) activeImageEl.onclick = openLightbox;
  const zoomBtn = document.getElementById('zoomBtn');
  if (zoomBtn) zoomBtn.onclick = openLightbox;
  const lightboxClose = document.getElementById('lightboxClose');
  if (lightboxClose) lightboxClose.onclick = function() { lightbox.classList.remove('is-open'); };
  if (lightbox) {
    lightbox.onclick = function(e) { if (e.target === lightbox) lightbox.classList.remove('is-open'); };
  }

  // Калькулятор и формирование ссылки в Telegram
  const orderModal = document.getElementById('orderModal');
  const modalProjectSubtitle = document.getElementById('modalProjectSubtitle');
  const customAreaGroup = document.getElementById('customAreaGroup');
  const customAreaInput = document.getElementById('customAreaInput');
  const basePriceLabel = document.getElementById('basePriceLabel');
  const totalPriceLabel = document.getElementById('totalPriceLabel');
  const sendCalcToTgBtn = document.getElementById('sendCalcToTgBtn');

  function recalculatePrice() {
    const baseCost = activeCalcArea * PRICE_PER_SQM;
    let extraCost = 0;
    const selectedOpts = [];

    document.querySelectorAll('.js-calc-opt:checked').forEach(function(cb) {
      extraCost += Number(cb.value || 0);
      selectedOpts.push(cb.getAttribute('data-name'));
    });

    const totalCost = baseCost + extraCost;
    if (basePriceLabel) basePriceLabel.textContent = formatRub(baseCost);
    if (totalPriceLabel) totalPriceLabel.textContent = formatRub(totalCost);

    if (sendCalcToTgBtn) {
      const optsText = selectedOpts.length ? selectedOpts.join(', ') : 'Только черновая база';
      const message =
        'Здравствуйте! Интересует предварительный расчет сметы:\n' +
        '• Вариант: ' + activeCalcTitle + '\n' +
        '• Площадь: ' + activeCalcArea + ' м²\n' +
        '• Опции: ' + optsText + '\n' +
        '• Ориентировочно по калькулятору: ' + formatRub(totalCost);

      sendCalcToTgBtn.href = 'https://t.me/' + TELEGRAM_USERNAME + '?text=' + encodeURIComponent(message);
    }
  }

  if (customAreaInput) {
    customAreaInput.oninput = function() {
      activeCalcArea = Math.max(10, Number(customAreaInput.value) || 0);
      recalculatePrice();
    };
  }

  document.querySelectorAll('.js-calc-opt').forEach(function(cb) {
    cb.onchange = recalculatePrice;
  });

  function openOrderModal(projectName, area) {
    activeCalcTitle = projectName;
    if (modalProjectSubtitle) modalProjectSubtitle.textContent = 'Выбранный вариант: ' + projectName;

    document.querySelectorAll('.js-calc-opt').forEach(function(cb) {
      cb.checked = false;
    });

    if (area) {
      activeCalcArea = area;
      if (customAreaGroup) customAreaGroup.style.display = 'none';
    } else {
      activeCalcArea = customAreaInput ? (Number(customAreaInput.value) || 80) : 80;
      if (customAreaGroup) customAreaGroup.style.display = 'block';
    }

    recalculatePrice();
    if (orderModal) orderModal.classList.add('is-open');
  }

  document.querySelectorAll('[data-open-modal]').forEach(function(btn) {
    btn.onclick = function() { openOrderModal(btn.getAttribute('data-open-modal'), null); };
  });
document.querySelectorAll('[data-close-modal]').forEach(function(el) {
el.onclick = function() { if (orderModal) orderModal.classList.remove('is-open'); };
});
// Кнопка показа номера телефона
const phoneCard = document.getElementById('phoneRevealCard');
const phoneDisplay = document.getElementById('phoneDisplay');
if (phoneCard && phoneDisplay) {
phoneCard.onclick = function() {
const p1 = '+7 (937)';
const p2 = ' 866-75';
const p3 = '-95';
const fullNumber = p1 + p2 + p3;
const rawDigits = '+79378667595';
phoneDisplay.innerHTML = '' + fullNumber + '';
};
}
renderTabs();
renderProject();
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', initSite);
} else {
initSite();
}