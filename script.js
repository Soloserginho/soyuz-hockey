/* =========================================================
   СОЮЗ HOCKEY — interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---------- data ---------- */
  const PRODUCTS = [
    {
      id: 'skate-bbs-sp', name: 'Коньки BBS SP', category: 'skates', cat: 'Коньки', price: 57900,
      image: 'assets/products/skate-bbs-sp.webp', badge: 'PRO', badgeType: 'red', rating: '4.9', popular: 1,
      spec: 'UHMWPEF + карбон · 980 г',
      desc: 'Флагманская модель. Композитный ботинок с карбоном, термоформовка за 3 минуты, съёмный язык и премиальные лезвия SOYUZ BC PRO в комплекте.',
      specs: { 'Уровень': 'PRO / TOP', 'Вес': '~ 980 г', 'Материал': 'UHMWPEF + карбон', 'Лезвия': 'SOYUZ BC PRO' },
      sizes: ['7', '7,5', '8', '8,5', '9', '9,5', '10', '10,5', '11', '11,5'],
      keywords: 'коньки конек skate skates bbs sp про лед'
    },
    {
      id: 'skate-bbs1-sr', name: 'Коньки BBS1 SR', category: 'skates', cat: 'Коньки', price: 46990,
      image: 'assets/products/skate-bbs1-sr.webp', badge: 'NEW', badgeType: 'red', rating: '4.8', popular: 2,
      spec: 'Композит + карбон · жёсткость 195',
      desc: 'Коньки для профессионалов: композитный ботинок с карбоновым волокном, лайнер Polygiene, Memory Foam и полностью термоформуемая посадка.',
      specs: { 'Уровень': 'PRO', 'Жёсткость': '195', 'Подкладка': 'Polygiene', 'Термоформовка': '3 мин / 70–80 °C' },
      sizes: ['7', '7,5', '8', '8,5', '9', '9,5', '10', '10,5'],
      keywords: 'коньки конек skate skates bbs1 sr лед'
    },
    {
      id: 'skate-bbs-sp-int', name: 'Коньки BBS SP INT', category: 'skates', cat: 'Коньки', price: 39900,
      image: 'assets/products/skate-bbs-sp-int.webp', badge: 'INT', badgeType: '', rating: '4.8', popular: 3,
      spec: 'PRO-посадка · Intermediate',
      desc: 'Та же геометрия и характер, что у флагмана, в размерах Intermediate. Быстрый разгон, плотная пятка и стабильность на виражах.',
      specs: { 'Уровень': 'PRO / INT', 'Материал': 'Композит + карбон', 'Посадка': 'Fit 1–3', 'Лезвия': 'SOYUZ BC' },
      sizes: ['5,5', '6', '6,5', '7', '7,5', '8', '8,5'],
      keywords: 'коньки конек skate skates bbs sp int intermediate юниор'
    },
    {
      id: 'stick-hitch-2x', name: 'Клюшка HITCH 2X PRO', category: 'sticks', cat: 'Клюшки', price: 21990,
      image: 'assets/products/stick-hitch-2x.webp', badge: 'ХИТ', badgeType: 'red', rating: '4.9', popular: 4,
      spec: '18K карбон · 75 / 85 / 95 flex',
      desc: 'Универсальная PRO-клюшка с 18K карбоном. Сбалансированный кик, быстрый релиз и контроль шайбы на любом расстоянии.',
      specs: { 'Материал': '18K карбон', 'Flex': '75 / 85 / 95', 'Кик': 'Mid', 'Вес': '~ 395 г' },
      sizes: ['75', '85', '95'],
      keywords: 'клюшка клюшки stick hitch 2x pro карбон'
    },
    {
      id: 'stick-hit-ultra', name: 'Клюшка HIT ULTRA 2 PRO', category: 'sticks', cat: 'Клюшки', price: 21990,
      image: 'assets/products/stick-hit-ultra.webp', badge: 'PRO', badgeType: '', rating: '4.8', popular: 5,
      spec: '18K карбон · низкий кик',
      desc: 'Низкий кик для быстрого броска с кисти. Жёсткая нижняя часть пера отдаёт энергию мгновенно — идеально для игры в касание.',
      specs: { 'Материал': '18K карбон', 'Flex': '75 / 85 / 95', 'Кик': 'Low', 'Вес': '~ 390 г' },
      sizes: ['75', '85', '95'],
      keywords: 'клюшка клюшки stick hit ultra 2 pro низкий кик'
    },
    {
      id: 'stick-ace-2s', name: 'Клюшка ACE 2S PRO', category: 'sticks', cat: 'Клюшки', price: 21990,
      image: 'assets/products/stick-ace-2s.webp', badge: 'NEW', badgeType: 'red', rating: '4.8', popular: 6,
      spec: '18K карбон · высокий кик',
      desc: 'Высокий кик для мощного щелчка. Усиленная зона пера и сбалансированный вес помогают держать бросок под контролем.',
      specs: { 'Материал': '18K карбон', 'Flex': '75 / 85 / 95', 'Кик': 'High', 'Вес': '~ 400 г' },
      sizes: ['75', '85', '95'],
      keywords: 'клюшка клюшки stick ace 2s pro высокий кик'
    },
    {
      id: 'chest-bbs1', name: 'Нагрудник BBS1 PRO', category: 'protection', cat: 'Защита', price: 15990,
      image: 'assets/products/chest-bbs1.webp', badge: 'PRO', badgeType: '', rating: '4.9', popular: 7,
      spec: 'Сегментная защита · SR',
      desc: 'Подвижные защитные сегменты закрывают грудь, плечи и спину, не сковывая движение. Съёмный ворот и регулировка по корпусу.',
      specs: { 'Уровень': 'PRO', 'Защита': 'Сегментная', 'Посадка': 'Регулируемая', 'Ворот': 'Съёмный' },
      sizes: ['S', 'M', 'L', 'XL'],
      keywords: 'нагрудник защита грудь chest bbs1 pro'
    },
    {
      id: 'shin-bbs1', name: 'Щитки BBS1 PRO', category: 'protection', cat: 'Защита', price: 15490,
      image: 'assets/products/shin-bbs1.webp', badge: 'PRO', badgeType: '', rating: '4.8', popular: 8,
      spec: 'Двухсекционные · SR',
      desc: 'Двухсекционная конструкция повторяет движение колена. Жёсткая чашка и мягкие вставки распределяют нагрузку при столкновениях.',
      specs: { 'Уровень': 'PRO', 'Конструкция': 'Двухсекционная', 'Размеры': '13–16"', 'Фиксация': 'Двойная' },
      sizes: ['13"', '14"', '15"', '16"'],
      keywords: 'щитки защита ноги shin bbs1 pro'
    },
    {
      id: 'pants-bbs1', name: 'Шорты BBS1 PRO', category: 'protection', cat: 'Защита', price: 19990,
      image: 'assets/products/pants-bbs1.webp', badge: 'PRO', badgeType: 'red', rating: '4.9', popular: 9,
      spec: 'Компрессионная посадка · SR',
      desc: 'Плотная компрессионная посадка, усиленная защита бедра и поясницы. Дышащие панели не дают перегреваться на длинных сменах.',
      specs: { 'Уровень': 'PRO', 'Посадка': 'Компрессионная', 'Пояс': 'Регулируемый', 'Вентиляция': 'Дышащие панели' },
      sizes: ['S', 'M', 'L', 'XL'],
      keywords: 'шорты защита pants bbs1 pro'
    },
    {
      id: 'gloves-grit', name: 'Перчатки GRIT', category: 'protection', cat: 'Защита', price: 16900,
      image: 'assets/products/gloves-grit.webp', badge: 'PRO', badgeType: '', rating: '4.8', popular: 10,
      spec: 'PRO · 13–15"',
      desc: 'Перчатки с анатомической посадкой и подвижной защитой пальцев. Ладонь из мягкой кожи даёт точный контроль клюшки.',
      specs: { 'Уровень': 'PRO', 'Размеры': '13 / 14 / 15"', 'Ладонь': 'Мягкая кожа', 'Защита': 'Подвижные сегменты' },
      sizes: ['13"', '14"', '15"'],
      keywords: 'перчатки gloves grit защита руки'
    },
    {
      id: 'helmet-bbs-sp', name: 'Шлем BBS SP', category: 'helmets', cat: 'Шлемы', price: 19990,
      image: 'assets/products/helmet-bbs-sp.webp', badge: 'PRO', badgeType: 'red', rating: '4.9', popular: 11,
      spec: 'PRO · регулировка 360°',
      desc: 'Флагманский шлем с системой регулировки 360°, усиленной защитой затылка и съёмной подкладкой. Лёгкий и сбалансированный.',
      specs: { 'Уровень': 'PRO', 'Регулировка': '360°', 'Подкладка': 'Съёмная', 'Защита': 'Усиленный затылок' },
      sizes: ['S', 'M', 'L'],
      keywords: 'шлем helmet bbs sp защита головы'
    },
    {
      id: 'helmet-bbs1', name: 'Шлем BBS1 SR', category: 'helmets', cat: 'Шлемы', price: 21490,
      image: 'assets/products/helmet-bbs1.webp', badge: 'NEW', badgeType: '', rating: '4.8', popular: 12,
      spec: 'SR · двойная защита',
      desc: 'Двойной слой защиты и удобная подкладка на весь сезон. Регулировка по обхвату и вентиляция для интенсивной игры.',
      specs: { 'Уровень': 'SR', 'Защита': 'Двойной слой', 'Вентиляция': 'Да', 'Регулировка': 'По обхвату' },
      sizes: ['S', 'M', 'L', 'XL'],
      keywords: 'шлем helmet bbs1 sr защита головы'
    },
    {
      id: 'elbow-bbs1', name: 'Налокотники BBS1 PRO', category: 'protection', cat: 'Защита', price: 11490,
      image: 'assets/products/elbow-bbs1.webp', badge: '', badgeType: '', rating: '4.8', popular: 13,
      spec: 'Сегментные чашки · SR',
      desc: 'Сегментные чашки закрывают локоть и предплечье при падениях и силовой борьбе. Мягкая внутренняя подкладка исключает натирание.',
      specs: { 'Уровень': 'PRO', 'Конструкция': 'Сегментная', 'Фиксация': 'Двойная', 'Размеры': 'S–XL' },
      sizes: ['S', 'M', 'L', 'XL'],
      keywords: 'налокотники локти защита elbow bbs1 pro'
    },
    {
      id: 'bag-bbs1', name: 'Баул BBS1 PRO', category: 'accessories', cat: 'Аксессуары', price: 16990,
      image: 'assets/products/bag-bbs1.webp', badge: '', badgeType: '', rating: '4.9', popular: 14,
      spec: '90 л · колёса и вентиляция',
      desc: 'Вместительный баул на 90 литров с усиленным дном, колёсами и вентиляционными отсеками. Всё снаряжение — в одном месте.',
      specs: { 'Объём': '90 л', 'Дно': 'Усиленное', 'Колёса': 'Да', 'Вентиляция': 'Да' },
      sizes: ['90 л'],
      keywords: 'баул сумка bag bbs1 pro аксессуары'
    },
    {
      id: 'blades-pro-white', name: 'Лезвия PRO WHITE', category: 'accessories', cat: 'Аксессуары', price: 7390,
      image: 'assets/products/blades.webp', badge: '', badgeType: '', rating: '4.8', popular: 15,
      spec: 'Пара · 280 / 288 / 296',
      desc: 'Высоколегированные лезвия с углеродистым покрытием. Отличное скольжение, устойчивость к коррозии и предсказуемая кромка.',
      specs: { 'Комплект': 'Пара', 'Размеры': '280 / 288 / 296', 'Покрытие': 'Углеродистое', 'Стакан': 'SOYUZ BC' },
      sizes: ['280', '288', '296'],
      keywords: 'лезвия blades коньки аксессуары'
    },
    {
      id: 'puck-soyuz', name: 'Шайба SOYUZ', category: 'accessories', cat: 'Аксессуары', price: 490,
      image: 'assets/products/puck.webp', badge: '', badgeType: '', rating: '4.9', popular: 16,
      spec: '170 г · стандарт',
      desc: 'Стандартная тренировочная шайба 170 г с фирменным логотипом. Плотная резина держит форму на льду и на асфальте.',
      specs: { 'Вес': '170 г', 'Диаметр': '76 мм', 'Материал': 'Резина', 'Назначение': 'Тренировки' },
      sizes: ['170 г'],
      keywords: 'шайба puck аксессуары'
    },
    {
      id: 'board-tactical', name: 'Тактическая доска', category: 'accessories', cat: 'Аксессуары', price: 3990,
      image: 'assets/products/tactical-board.webp', badge: '', badgeType: '', rating: '4.7', popular: 17,
      spec: '60 × 90 см · маркер',
      desc: 'Двусторонняя тактическая доска для разбора игры. Гладкая поверхность, удобная ручка и маркер в комплекте.',
      specs: { 'Размер': '60 × 90 см', 'Стороны': 'Две', 'Маркер': 'В комплекте', 'Материал': 'Ламинированный картон' },
      sizes: ['60×90'],
      keywords: 'доска тактическая тренер board аксессуары'
    },
    {
      id: 'neckguard-pro', name: 'Защита шеи BBS1 PRO', category: 'accessories', cat: 'Аксессуары', price: 4990,
      image: 'assets/products/neckguard-pro.webp', badge: '', badgeType: '', rating: '4.9', popular: 18,
      spec: 'Кевлар · SR / JR',
      desc: 'Защита шеи и ключицы с кевларовой вставкой. Мягкая окантовка не натирает, а регулируемая застёжка держит защиту на месте.',
      specs: { 'Материал': 'Кевлар', 'Размеры': 'SR / JR', 'Застёжка': 'Регулируемая', 'Уход': 'Ручная стирка' },
      sizes: ['SR', 'JR'],
      keywords: 'защита шеи neck guard bbs1 pro кевлар'
    }
  ];

  const SIZE_TABLES = {
    skates: {
      head: ['Размер СОЮЗ', 'Длина стопы', 'EU', 'US'],
      rows: [
        ['7', '25,0 см', '40', '7'], ['7,5', '25,5 см', '40,5', '7,5'],
        ['8', '26,0 см', '41', '8'], ['8,5', '26,5 см', '42', '8,5'],
        ['9', '27,0 см', '43', '9'], ['9,5', '27,5 см', '43,5', '9,5'],
        ['10', '28,0 см', '44', '10'], ['10,5', '28,5 см', '45', '10,5'],
        ['11', '29,0 см', '45,5', '11'], ['11,5', '29,5 см', '46', '11,5']
      ]
    },
    gloves: {
      head: ['Размер', 'Длина кисти', 'Возраст', 'Уровень'],
      rows: [
        ['13"', '18–19 см', '14+', 'PRO'], ['14"', '19–20 см', '16+', 'PRO'], ['15"', '20–21 см', '16+', 'PRO']
      ]
    },
    protection: {
      head: ['Размер', 'Рост', 'Вес', 'Возраст'],
      rows: [
        ['S', '160–170 см', '55–70 кг', '14+'], ['M', '170–178 см', '70–85 кг', '16+'],
        ['L', '178–186 см', '85–100 кг', '16+'], ['XL', '186+ см', '100+ кг', '18+']
      ]
    }
  };

  /* ---------- helpers ---------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const money = (value) => `${Math.round(value).toLocaleString('ru-RU')} ₽`;
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const normalize = (value) => String(value).toLowerCase().replace(/ё/g, 'е').trim();
  const getProduct = (id) => PRODUCTS.find((product) => product.id === id);
  const plural = (n, forms) => {
    const n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
    return forms[2];
  };

  let cart = [];
  let wishlist = [];
  let toastTimer = null;

  try {
    const savedCart = JSON.parse(localStorage.getItem('soyuz-cart') || '[]');
    if (Array.isArray(savedCart)) {
      cart = savedCart
        .filter((item) => item && getProduct(item.id) && Number(item.qty) > 0)
        .map((item) => ({ id: item.id, size: String(item.size || ''), qty: Math.min(99, Number(item.qty) || 1) }));
    }
    const savedWish = JSON.parse(localStorage.getItem('soyuz-wishlist') || '[]');
    if (Array.isArray(savedWish)) wishlist = savedWish.filter((id) => getProduct(id));
  } catch (error) {
    cart = [];
    wishlist = [];
  }

  const saveCart = () => {
    try { localStorage.setItem('soyuz-cart', JSON.stringify(cart)); } catch (error) {}
  };
  const saveWishlist = () => {
    try { localStorage.setItem('soyuz-wishlist', JSON.stringify(wishlist)); } catch (error) {}
  };

  /* ---------- toast ---------- */
  const toast = $('#toast');
  const toastText = $('#toastText');
  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2800);
  }

  /* ---------- theme ---------- */
  const themeBtn = $('#themeBtn');
  const themeMeta = $('meta[name="theme-color"]');
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#07080a' : '#f3f2ef');
    if (persist) {
      try { localStorage.setItem('soyuz-theme', theme); } catch (error) {}
    }
  }
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark', false);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  /* ---------- product cards ---------- */
  const productsGrid = $('#productsGrid');
  const productTabs = $$('#productTabs .tab');
  const productCount = $('#productCount');
  const sortSelect = $('#sortSelect');
  const loadMore = $('#loadMore');
  const state = { filter: 'all', sort: 'popular', visible: 12 };

  function getFiltered() {
    let list = state.filter === 'all' ? PRODUCTS.slice() : PRODUCTS.filter((product) => product.category === state.filter);
    if (state.sort === 'cheap') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'expensive') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => a.popular - b.popular);
    return list;
  }

  function cardSizes(product) {
    const shown = product.sizes.slice(0, 4);
    const rest = product.sizes.length - shown.length;
    return shown.map((size) => (
      `<button class="size-pill" type="button" data-size-choice="${esc(size)}" aria-label="Размер ${esc(size)}">${esc(size)}</button>`
    )).join('') + (rest > 0 ? `<span class="size-pill size-pill--more">+${rest}</span>` : '');
  }

  function cardMarkup(product, index) {
    const badgeClass = product.badgeType === 'red' ? ' product-card__badge--red' : '';
    const badge = product.badge ? `<span class="product-card__badge${badgeClass}">${esc(product.badge)}</span>` : '';
    return `
      <article class="product-card" data-id="${esc(product.id)}" data-category="${esc(product.category)}" data-size="${esc(product.sizes[0] || '')}" style="--d:${Math.min(index % 8, 8) * 0.035}s">
        <div class="product-card__media" data-quick="${esc(product.id)}">
          ${badge}
          <button class="product-card__wish" type="button" data-wish="${esc(product.id)}" aria-label="Добавить ${esc(product.name)} в избранное" aria-pressed="false">
            <svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg>
          </button>
          <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy">
          <button class="product-card__quick" type="button" data-quick="${esc(product.id)}">Быстрый просмотр</button>
        </div>
        <div class="product-card__body">
          <div class="product-card__meta"><span>${esc(product.cat)}</span><span class="rating">★ ${esc(product.rating)}</span></div>
          <h3 class="product-card__title" data-quick="${esc(product.id)}">${esc(product.name)}</h3>
          <p class="product-card__spec">${esc(product.spec)}</p>
          <div class="product-card__sizes">${cardSizes(product)}</div>
          <div class="product-card__bottom">
            <div class="price">${money(product.price)}</div>
            <button class="product-card__add" type="button" data-add="${esc(product.id)}" aria-label="Добавить ${esc(product.name)} в корзину">
              <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderProducts() {
    if (!productsGrid) return;
    const list = getFiltered();
    const visible = list.slice(0, state.visible);
    productsGrid.innerHTML = visible.map(cardMarkup).join('');
    if (productCount) productCount.textContent = `${list.length} ${plural(list.length, ['товар', 'товара', 'товаров'])}`;
    if (loadMore) loadMore.hidden = state.visible >= list.length;
    syncWishButtons();
    updateCartCount();
  }

  function setFilter(filter) {
    state.filter = filter;
    state.visible = 12;
    productTabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderProducts();
  }

  productTabs.forEach((tab) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter || 'all'));
  });
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderProducts();
    });
  }
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      state.visible += 6;
      renderProducts();
    });
  }

  /* ---------- wishlist state ---------- */
  function syncWishButtons() {
    $$('[data-wish]').forEach((button) => {
      const active = wishlist.includes(button.dataset.wish);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const count = $('#wishCount');
    if (count) {
      count.textContent = wishlist.length;
      count.classList.toggle('is-empty', wishlist.length === 0);
    }
    const button = $('#wishBtn');
    if (button) button.setAttribute('aria-label', `Избранное, товаров: ${wishlist.length}`);
  }

  function toggleWish(id) {
    if (!getProduct(id)) return false;
    const index = wishlist.indexOf(id);
    if (index > -1) wishlist.splice(index, 1);
    else wishlist.push(id);
    saveWishlist();
    syncWishButtons();
    return index === -1;
  }

  /* ---------- cart ---------- */
  const cartDrawer = $('#cartDrawer');
  const cartItems = $('#cartItems');
  const cartEmpty = $('#cartEmpty');
  const cartFoot = $('#cartFoot');
  const cartSubtotal = $('#cartSubtotal');
  const cartShipping = $('#cartShipping');
  const cartTotal = $('#cartTotal');
  const cartCount = $('#cartCount');
  const cartDrawerCount = $('#cartDrawerCount');
  const cartProgressBar = $('#cartProgressBar');
  const cartProgressText = $('#cartProgressText');
  const cartProgressValue = $('#cartProgressValue');

  function cartQty() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartSubtotalValue() {
    return cart.reduce((sum, item) => {
      const product = getProduct(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function updateCartCount() {
    const qty = cartQty();
    [cartCount, cartDrawerCount].forEach((node) => {
      if (!node) return;
      node.textContent = qty;
      node.classList.toggle('is-empty', qty === 0);
    });
    const button = $('#cartBtn');
    if (button) button.setAttribute('aria-label', `Корзина, товаров: ${qty}`);
  }

  function cartItemMarkup(item) {
    const product = getProduct(item.id);
    if (!product) return '';
    const key = `${item.id}::${item.size}`;
    return `
      <div class="cart-item" data-key="${esc(key)}">
        <div class="cart-item__media"><img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy"></div>
        <div class="cart-item__body">
          <strong class="cart-item__title">${esc(product.name)}</strong>
          <span class="cart-item__meta">${item.size ? `Размер: ${esc(item.size)} · ` : ''}${esc(product.cat)}</span>
          <div class="cart-item__qty">
            <button type="button" data-cart-dec="${esc(key)}" aria-label="Уменьшить количество"><svg class="icon icon--xs" aria-hidden="true"><use href="#i-minus"></use></svg></button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${esc(key)}" aria-label="Увеличить количество"><svg class="icon icon--xs" aria-hidden="true"><use href="#i-plus"></use></svg></button>
          </div>
        </div>
        <div class="cart-item__side">
          <strong class="cart-item__price">${money(product.price * item.qty)}</strong>
          <button class="cart-item__remove" type="button" data-cart-remove="${esc(key)}" aria-label="Удалить ${esc(product.name)}">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
        </div>
      </div>`;
  }

  function updateCartUI() {
    updateCartCount();
    const empty = cart.length === 0;
    if (cartItems) {
      cartItems.innerHTML = cart.map(cartItemMarkup).join('');
      cartItems.hidden = empty;
    }
    if (cartEmpty) cartEmpty.hidden = !empty;
    if (cartFoot) cartFoot.hidden = empty;

    const subtotal = cartSubtotalValue();
    const shipping = subtotal === 0 ? 0 : subtotal >= 15000 ? 0 : 490;
    const total = subtotal + shipping;
    if (cartSubtotal) cartSubtotal.textContent = money(subtotal);
    if (cartShipping) cartShipping.textContent = subtotal === 0 ? '—' : shipping === 0 ? 'Бесплатно' : money(shipping);
    if (cartTotal) cartTotal.textContent = money(total);

    const progress = Math.min(100, Math.round((subtotal / 15000) * 100));
    if (cartProgressBar) cartProgressBar.style.width = `${progress}%`;
    if (cartProgressValue) cartProgressValue.textContent = `${progress}%`;
    if (cartProgressText) {
      cartProgressText.textContent = subtotal >= 15000
        ? 'Бесплатная доставка активна'
        : `До бесплатной доставки — ${money(Math.max(0, 15000 - subtotal))}`;
    }

    const checkout = $('#checkoutBtn');
    if (checkout) checkout.disabled = empty;
  }

  function bumpCart() {
    [cartCount, cartDrawerCount].forEach((node) => {
      if (!node) return;
      node.classList.remove('bump');
      void node.offsetWidth;
      node.classList.add('bump');
    });
  }

  function addToCart(id, size, qty = 1) {
    const product = getProduct(id);
    if (!product) return;
    const chosen = size || product.sizes[0] || '';
    const key = `${id}::${chosen}`;
    const existing = cart.find((item) => `${item.id}::${item.size}` === key);
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else cart.push({ id, size: chosen, qty });
    saveCart();
    updateCartUI();
    bumpCart();
    showToast(`${product.name}${chosen ? ` · ${chosen}` : ''} — в корзине`);
  }

  function findCartIndex(key) {
    return cart.findIndex((item) => `${item.id}::${item.size}` === key);
  }

  updateCartUI();

  /* ---------- drawer / modal helpers ---------- */
  const overlay = $('#overlay');
  const mobileMenu = $('#mobileMenu');
  const searchModal = $('#searchModal');
  const quickModal = $('#quickModal');
  const quickContent = $('#quickContent');
  const burger = $('#burger');
  const searchInput = $('#searchInput');
  let lastFocused = null;

  const panels = () => [cartDrawer, mobileMenu, searchModal, quickModal].filter(Boolean);

  function refreshOverlay() {
    const anyOpen = panels().some((panel) => panel.classList.contains('is-open'));
    document.body.classList.toggle('is-locked', anyOpen);
    if (overlay) overlay.classList.toggle('is-open', anyOpen);
  }

  function closePanels(returnFocus = true) {
    panels().forEach((panel) => {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
    });
    if (burger) {
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
    refreshOverlay();
    if (returnFocus && lastFocused && typeof lastFocused.focus === 'function' && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  function openPanel(panel, focusTarget) {
    if (!panel) return;
    lastFocused = document.activeElement;
    panels().forEach((item) => {
      if (item !== panel) {
        item.classList.remove('is-open');
        item.setAttribute('aria-hidden', 'true');
      }
    });
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    refreshOverlay();
    if (focusTarget) setTimeout(() => focusTarget.focus({ preventScroll: true }), 120);
  }

  const searchBtn = $('#searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      openPanel(searchModal, searchInput);
      setTimeout(() => searchInput && searchInput.focus(), 150);
    });
  }
  const cartBtn = $('#cartBtn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      updateCartUI();
      openPanel(cartDrawer, $('[data-close]', cartDrawer));
    });
  }
  const wishBtn = $('#wishBtn');
  if (wishBtn) wishBtn.addEventListener('click', () => openWishlist());
  if (burger) {
    burger.addEventListener('click', () => {
      if (mobileMenu && mobileMenu.classList.contains('is-open')) {
        closePanels();
      } else {
        openPanel(mobileMenu, $('[data-close]', mobileMenu));
        burger.classList.add('is-open');
        burger.setAttribute('aria-expanded', 'true');
      }
    });
  }
  if (overlay) overlay.addEventListener('click', () => closePanels());
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanels();
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPanel(searchModal, searchInput);
      setTimeout(() => searchInput && searchInput.focus(), 150);
    }
  });

  /* ---------- search ---------- */
  const searchResults = $('#searchResults');
  const searchPopular = $('#searchPopular');

  function renderSearch(query) {
    if (!searchResults) return;
    const q = normalize(query);
    if (!q) {
      searchResults.innerHTML = '';
      if (searchPopular) searchPopular.hidden = false;
      return;
    }
    if (searchPopular) searchPopular.hidden = true;
    const found = PRODUCTS.filter((product) => normalize(
      `${product.name} ${product.cat} ${product.spec} ${product.keywords}`
    ).includes(q)).slice(0, 8);

    if (!found.length) {
      searchResults.innerHTML = `<div class="search-empty"><strong>Ничего не найдено</strong>Попробуйте «коньки», «клюшка» или «шлем» — или напишите нам, поможем подобрать.</div>`;
      return;
    }

    searchResults.innerHTML = found.map((product) => `
      <button class="search-result" type="button" data-quick="${esc(product.id)}">
        <span class="search-result__media"><img src="${esc(product.image)}" alt="" loading="lazy"></span>
        <span class="search-result__body">
          <strong>${esc(product.name)}</strong>
          <span>${money(product.price)}</span>
        </span>
      </button>`).join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  }
  if (searchPopular) {
    searchPopular.addEventListener('click', (event) => {
      const button = event.target.closest('[data-query]');
      if (!button) return;
      if (searchInput) {
        searchInput.value = button.dataset.query;
        renderSearch(searchInput.value);
        searchInput.focus();
      }
    });
  }

  /* ---------- quick view ---------- */
  function quickMarkup(product) {
    const specs = Object.entries(product.specs).map(([key, value]) => (
      `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`
    )).join('');
    const sizes = product.sizes.map((size, index) => (
      `<button type="button" class="${index === 0 ? 'is-active' : ''}" data-quick-size="${esc(size)}">${esc(size)}</button>`
    )).join('');
    return `
      <div class="quick">
        <div class="quick__media"><img src="${esc(product.image)}" alt="${esc(product.name)}"></div>
        <div class="quick__body">
          <div class="quick__eyebrow">
            <span>${esc(product.cat)}</span>
            ${product.badge ? `<span class="badge">${esc(product.badge)}</span>` : ''}
            <span>★ ${esc(product.rating)}</span>
          </div>
          <h3 class="quick__title">${esc(product.name)}</h3>
          <div class="quick__price">${money(product.price)}</div>
          <p class="quick__desc">${esc(product.desc)}</p>
          <dl class="quick__specs">${specs}</dl>
          <div class="quick__sizes" data-size="${esc(product.sizes[0] || '')}">
            <span>Размер</span>
            <div class="size-chips">${sizes}</div>
          </div>
          <div class="quick__actions">
            <button class="btn btn--primary" type="button" data-add="${esc(product.id)}">В корзину <svg class="icon" aria-hidden="true"><use href="#i-bag"></use></svg></button>
            <button class="quick__wish" type="button" data-wish="${esc(product.id)}" aria-label="Добавить в избранное" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg></button>
          </div>
          <p class="quick__note">Примерка перед покупкой · Возврат 30 дней · Гарантия 3 года</p>
        </div>
      </div>`;
  }

  function openQuick(id) {
    const product = getProduct(id);
    if (!product || !quickModal || !quickContent) return;
    quickContent.innerHTML = quickMarkup(product);
    openPanel(quickModal, $('[data-close]', quickModal));
    syncWishButtons();
  }

  /* ---------- wishlist modal ---------- */
  function openWishlist() {
    if (!quickModal || !quickContent) return;
    renderWishlist();
    openPanel(quickModal, $('[data-close]', quickModal));
  }

  function renderWishlist() {
    if (!quickContent) return;
    const items = PRODUCTS.filter((product) => wishlist.includes(product.id));
    if (!items.length) {
      quickContent.innerHTML = `
        <div class="wishlist wishlist--empty">
          <span class="wishlist__icon"><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg></span>
          <h3>В избранном пока пусто</h3>
          <p>Нажмите на сердечко у товара — сохраним его здесь, чтобы вернуться к выбору позже.</p>
          <a class="btn btn--primary" href="#new" data-close>Перейти в каталог <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
        </div>`;
      return;
    }
    quickContent.innerHTML = `
      <div class="wishlist">
        <div class="wishlist__head">
          <span class="wishlist__eyebrow">Сохранённое</span>
          <h3>Избранное <em>${items.length}</em></h3>
          <p>Товары, к которым стоит вернуться. Размер и наличие уточнит менеджер.</p>
        </div>
        <div class="wishlist__grid">
          ${items.map((product) => `
            <article class="wishlist__item">
              <div class="wishlist__media" data-quick="${esc(product.id)}"><img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy"></div>
              <div class="wishlist__body">
                <strong data-quick="${esc(product.id)}">${esc(product.name)}</strong>
                <span>${esc(product.cat)} · ${esc(product.spec)}</span>
                <em>${money(product.price)}</em>
              </div>
              <div class="wishlist__actions">
                <button class="btn btn--primary" type="button" data-add="${esc(product.id)}">В корзину</button>
                <button class="wishlist__remove" type="button" data-wish="${esc(product.id)}" aria-label="Убрать из избранного"><svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button>
              </div>
            </article>`).join('')}
        </div>
      </div>`;
    syncWishButtons();
  }

  /* ---------- click delegation ---------- */
  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-close]');
    if (close) {
      closePanels();
      return;
    }

    const add = event.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      let size = '';
      const card = add.closest('.product-card');
      if (card) size = card.dataset.size || '';
      if (add.closest('.quick')) {
        const sizes = $('.quick__sizes', quickContent);
        size = sizes ? sizes.dataset.size || '' : '';
      }
      addToCart(id, size);
      if (add.closest('.quick') && quickModal && quickModal.classList.contains('is-open') && !$('.wishlist', quickContent)) {
        closePanels();
      }
      return;
    }

    const wish = event.target.closest('[data-wish]');
    if (wish) {
      const id = wish.dataset.wish;
      const product = getProduct(id);
      const added = toggleWish(id);
      if (product) showToast(added ? `${product.name} — в избранном` : `${product.name} — удалено из избранного`);
      if (quickContent && $('.wishlist', quickContent) && quickModal && quickModal.classList.contains('is-open')) renderWishlist();
      return;
    }

    const quick = event.target.closest('[data-quick]');
    if (quick) {
      openQuick(quick.dataset.quick);
      return;
    }

    const jump = event.target.closest('[data-jump]');
    if (jump) {
      setFilter(jump.dataset.jump);
      return;
    }

    const gallery = event.target.closest('[data-gal]');
    if (gallery) {
      const image = $('#spotlightImage');
      if (image) {
        image.src = gallery.dataset.gal;
        image.style.animation = 'none';
        void image.offsetWidth;
        image.style.animation = 'fadeIn .45s var(--ease) both';
      }
      const thumbs = $$('.spotlight__thumbs button');
      thumbs.forEach((button) => button.classList.toggle('is-active', button === gallery));
      return;
    }

    const spot = event.target.closest('[data-spot]');
    if (spot) {
      const key = spot.dataset.spot;
      $$('.spotlight__tabs button').forEach((button) => {
        const active = button === spot;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
      $$('[data-spot-panel]').forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.spotPanel === key);
      });
      return;
    }

    const sizeTab = event.target.closest('[data-size-tab]');
    if (sizeTab) {
      renderSizeTable(sizeTab.dataset.sizeTab);
      return;
    }

    const sizeChoice = event.target.closest('[data-size-choice]');
    if (sizeChoice) {
      const card = sizeChoice.closest('.product-card');
      if (card) {
        $$('.size-pill[data-size-choice]', card).forEach((button) => button.classList.toggle('is-active', button === sizeChoice));
        card.dataset.size = sizeChoice.dataset.sizeChoice;
      }
      return;
    }

    const quickSize = event.target.closest('[data-quick-size]');
    if (quickSize) {
      const wrap = quickSize.closest('.quick__sizes');
      $$('[data-quick-size]', wrap).forEach((button) => button.classList.toggle('is-active', button === quickSize));
      wrap.dataset.size = quickSize.dataset.quickSize;
      return;
    }

    const query = event.target.closest('[data-query]');
    if (query) {
      if (searchInput) {
        searchInput.value = query.dataset.query;
        renderSearch(searchInput.value);
        searchInput.focus();
      }
      return;
    }

    const inc = event.target.closest('[data-cart-inc]');
    if (inc) {
      const item = cart[findCartIndex(inc.dataset.cartInc)];
      if (item) {
        item.qty = Math.min(99, item.qty + 1);
        saveCart();
        updateCartUI();
      }
      return;
    }

    const dec = event.target.closest('[data-cart-dec]');
    if (dec) {
      const index = findCartIndex(dec.dataset.cartDec);
      if (index > -1) {
        if (cart[index].qty > 1) cart[index].qty -= 1;
        else cart.splice(index, 1);
        saveCart();
        updateCartUI();
      }
      return;
    }

    const remove = event.target.closest('[data-cart-remove]');
    if (remove) {
      const index = findCartIndex(remove.dataset.cartRemove);
      if (index > -1) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
        showToast('Товар удалён из корзины');
      }
    }
  });

  /* ---------- spotlight ---------- */
  const galleryThumbs = $$('.spotlight__thumbs button');
  galleryThumbs.forEach((button) => {
    button.addEventListener('mouseenter', () => {
      const image = $('#spotlightImage');
      if (image && image.getAttribute('src') !== button.dataset.gal) {
        image.src = button.dataset.gal;
        galleryThumbs.forEach((thumb) => thumb.classList.toggle('is-active', thumb === button));
      }
    });
  });

  /* ---------- size table ---------- */
  function renderSizeTable(key) {
    const data = SIZE_TABLES[key] || SIZE_TABLES.skates;
    const head = $('#sizeHead');
    const body = $('#sizeBody');
    if (head) head.innerHTML = `<tr>${data.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr>`;
    if (body) body.innerHTML = data.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
    $$('#sizeTabs button').forEach((button) => {
      const active = button.dataset.sizeTab === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
  }
  renderSizeTable('skates');

  /* ---------- FAQ ---------- */
  $$('.faq__item').forEach((item) => {
    const question = $('.faq__q', item);
    if (!question) return;
    question.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.faq__item').forEach((other) => {
        other.classList.remove('is-open');
        const btn = $('.faq__q', other);
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (open) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- forms ---------- */
  const teamForm = $('#teamForm');
  if (teamForm) {
    teamForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!teamForm.checkValidity()) {
        teamForm.reportValidity();
        return;
      }
      const success = $('.form-success', teamForm);
      teamForm.classList.add('is-sent');
      if (success) success.hidden = false;
      showToast('Заявка принята — менеджер свяжется с вами');
    });
  }

  const subscribeForm = $('#subscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!subscribeForm.checkValidity()) {
        subscribeForm.reportValidity();
        return;
      }
      const success = $('.cta .form-success--inline');
      subscribeForm.hidden = true;
      if (success) success.hidden = false;
      showToast('Готово! Скидка −10% уже на почте');
    });
  }

  /* ---------- checkout ---------- */
  const checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!cart.length) {
        showToast('Корзина пуста — выберите экипировку');
        return;
      }
      const total = money(cartSubtotalValue() + (cartSubtotalValue() >= 15000 ? 0 : 490));
      cart = [];
      saveCart();
      updateCartUI();
      closePanels();
      showToast(`Заказ на ${total} оформлен. Менеджер свяжется с вами`);
    });
  }

  /* ---------- header / scroll ---------- */
  const header = $('#header');
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (progress) {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${height > 0 ? Math.min(100, (y / height) * 100) : 0}%`;
    }
    if (toTop) toTop.classList.toggle('is-on', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- cursor glow + tilt ---------- */
  const glow = $('#cursorGlow');
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  if (glow && finePointer) {
    let glowX = 0, glowY = 0, currentX = 0, currentY = 0;
    window.addEventListener('pointermove', (event) => {
      glowX = event.clientX;
      glowY = event.clientY;
      glow.classList.add('is-on');
    }, { passive: true });
    const loopGlow = () => {
      currentX += (glowX - currentX) * 0.12;
      currentY += (glowY - currentY) * 0.12;
      glow.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
      requestAnimationFrame(loopGlow);
    };
    requestAnimationFrame(loopGlow);
    document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
  }

  const tilt = $('[data-tilt]');
  if (tilt && finePointer) {
    tilt.addEventListener('pointermove', (event) => {
      const rect = tilt.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      tilt.style.transition = 'transform .12s linear';
      tilt.style.transform = `rotate(-4deg) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
    });
    tilt.addEventListener('pointerleave', () => {
      tilt.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
      tilt.style.transform = 'rotate(-4deg)';
    });
  }

  /* ---------- reveal ---------- */
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((item) => {
      const siblings = Array.from(item.parentElement.children).filter((child) => child.classList.contains('reveal'));
      const index = siblings.indexOf(item);
      item.style.setProperty('--delay', `${Math.min(index, 6) * 0.055}s`);
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-in'));
  }

  /* ---------- counters ---------- */
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const target = Number(node.dataset.count) || 0;
        const duration = 1500;
        const start = performance.now();
        const tick = (now) => {
          const progressValue = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progressValue, 3);
          node.textContent = Math.round(target * eased).toLocaleString('ru-RU');
          if (progressValue < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(node);
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ---------- init ---------- */
  renderProducts();
  syncWishButtons();
  updateCartUI();
})();
