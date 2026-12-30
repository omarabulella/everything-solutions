const STORE_PRESETS = {
  fashion: {
    accent: '#6366f1',
    accentSoft: '#eef2ff',
    heroImg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
    name: { en: 'Velvet & Co.', ar: 'فيلفيت أند كو' },
    tagline: { en: 'Modern Essentials Store', ar: 'متجر الأزياء العصرية' },
    initial: { en: 'V', ar: 'ف' },
    headline: { en: 'Curated Essentials, Delivered Fast.', ar: 'أزياء مختارة بعناية، تصلك سريعاً.' },
    sub: { en: 'Instant stock sync, promo codes, and seamless order tracking.', ar: 'تحديث فوري للمخزون، أكواد خصم، ومتابعة سهلة للطلبات.' },
    currency: { en: '$', ar: 'ج.م ' },
    products: [
      { id: 'f1', icon: '🧥', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 85, stock: 12, name: { en: 'Minimalist Wool Coat', ar: 'معطف صوف كلاسيكي' }, desc: { en: 'Tailored everyday outerwear with soft lining.', ar: 'تصميم أنيق مبطن ومناسب للاستخدام اليومي.' } },
      { id: 'f2', icon: '👟', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 65, stock: 4, name: { en: 'CloudWalk Sneakers', ar: 'حذاء كلاود ووك الرياضي' }, desc: { en: 'Lightweight breathable knit sneakers.', ar: 'حذاء خفيف ومريح بتهوية ممتازة.' } },
      { id: 'f3', icon: '👜', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 110, stock: 7, name: { en: 'Structured Leather Tote', ar: 'حقيبة جلدية فاخرة' }, desc: { en: 'Fits 15" laptop with magnetic clasp.', ar: 'تتسع للابتوب 15 بوصة مع إغلاق مغناطيسي.' } },
      { id: 'f4', icon: '🕶️', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 40, stock: 15, name: { en: 'Polarized Studio Shades', ar: 'نظارة شمسية مستقطبة' }, desc: { en: 'UV400 protection with matte frame.', ar: 'حماية UV400 بإطار عصري غير لامع.' } },
      { id: 'f5', icon: '⌚', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 145, stock: 3, name: { en: 'Chrono Minimal Watch', ar: 'ساعة كرونو الكلاسيكية' }, desc: { en: 'Sapphire glass & stainless steel mesh.', ar: 'زجاج مقاوم للخدش وسوار ستانلس.' } },
      { id: 'f6', icon: '🧢', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 25, stock: 18, name: { en: 'Organic Cotton Cap', ar: 'كاب قطن عضوي' }, desc: { en: 'Adjustable strap, breathable weave.', ar: 'قطن طبيعي قابل للتعديل.' } },
    ],
  },
  tech: {
    accent: '#0284c7',
    accentSoft: '#f0f9ff',
    heroImg: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=80',
    name: { en: 'PulseTech Hub', ar: 'بالس تك للإلكترونيات' },
    tagline: { en: 'Smart Gadgets & Accessories', ar: 'أجهزة ذكية وإكسسوارات' },
    initial: { en: 'P', ar: 'ب' },
    headline: { en: 'Next-Gen Gear, Ready to Ship.', ar: 'أحدث التقنيات جاهزة للشحن الفوري.' },
    sub: { en: 'Real-time warehouse stock and automated order workflow.', ar: 'مخزون لحظي وإدارة طلبات أوتوماتيكية.' },
    currency: { en: '$', ar: 'ج.م ' },
    products: [
      { id: 't1', icon: '🎧', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 120, stock: 9, name: { en: 'ANC Studio Headphones', ar: 'سماعات عزل الضوضاء' }, desc: { en: '40-hour battery with spatial audio.', ar: 'بطارية 40 ساعة وصوت محيطي نقي.' } },
      { id: 't2', icon: '⌨️', img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 95, stock: 4, name: { en: 'Mechanical Pro Keyboard', ar: 'كيبورد ميكانيكي احترافي' }, desc: { en: 'Wireless hot-swappable RGB switches.', ar: 'لاسلكي مع إضاءة RGB قابلة للتخصيص.' } },
      { id: 't3', icon: '🔋', img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 45, stock: 16, name: { en: 'MagSafe 10K PowerBank', ar: 'باور بانك ماج سيف 10000' }, desc: { en: 'Fast 20W wireless magnetic charging.', ar: 'شحن لاسلكي سريع 20 واط.' } },
      { id: 't4', icon: '🖱️', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 55, stock: 11, name: { en: 'Ergo Precision Mouse', ar: 'ماوس مريح للدقة العالية' }, desc: { en: 'Silent clicks & multi-device Bluetooth.', ar: 'نقرات صامتة واتصال بعدة أجهزة.' } },
      { id: 't5', icon: '📷', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 180, stock: 2, name: { en: '4K Creator Camera', ar: 'كاميرا 4K لصناع المحتوى' }, desc: { en: 'Auto-focus & low-light AI correction.', ar: 'تركيز تلقائي وتحسين إضاءة بالذكاء الاصطناعي.' } },
      { id: 't6', icon: '🔌', img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 35, stock: 20, name: { en: '65W GaN Fast Charger', ar: 'شاحن سريع 65 واط GaN' }, desc: { en: 'Dual USB-C ports for laptop & phone.', ar: 'منفذان USB-C للابتوب والهاتف.' } },
    ],
  },
  cars: {
    accent: '#dc2626',
    accentSoft: '#fef2f2',
    heroImg: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
    name: { en: 'Apex Motors Showroom', ar: 'معرض أبيكس للسيارات' },
    tagline: { en: 'Certified Cars & Auto Care', ar: 'سيارات معتمدة وخدمات ما بعد البيع' },
    initial: { en: 'A', ar: 'أ' },
    headline: { en: 'Drive Your Next Car Today.', ar: 'امتلك سيارتك القادمة اليوم.' },
    sub: { en: 'Live showroom inventory, transparent pricing, and instant booking.', ar: 'مخزون المعرض المباشر، أسعار واضحة، وحجز فوري.' },
    currency: { en: '$', ar: 'ج.م ' },
    products: [
      { id: 'c1', icon: '🚘', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 28500, stock: 3, name: { en: 'Apex Sedan GT 2026', ar: 'سيدان GT موديل 2026' }, desc: { en: 'Turbo 1.6L, panoramic roof & leather interior.', ar: 'تيربو 1.6 لتر، سقف بانوراما وفرش جلد فاخر.' } },
      { id: 'c2', icon: '🚙', img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 36900, stock: 2, name: { en: 'Horizon Family SUV', ar: 'دفع رباعي عائلي Horizon' }, desc: { en: '7-seater, 360° camera & smart cruise control.', ar: '7 مقاعد، كاميرا 360 درجة ومثبت سرعة ذكي.' } },
      { id: 'c3', icon: '⚡', img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 42000, stock: 4, name: { en: 'Volt EV Sport Coupe', ar: 'سيارة كهربائية Volt Coupe' }, desc: { en: '520km range, fast charge & autopilot assist.', ar: 'مدى 520 كم، شحن سريع ومساعد قيادة ذكي.' } },
      { id: 'c4', icon: '🛻', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 33500, stock: 5, name: { en: 'TrailMax 4x4 Pickup', ar: 'بيك أب TrailMax دفع رباعي' }, desc: { en: 'Heavy-duty suspension & off-road package.', ar: 'نظام تعليق قوي وتجهيزات الطرق الوعرة.' } },
      { id: 'c5', icon: '🛡️', img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=80', cat: 'featured', price: 450, stock: 12, name: { en: '9H Ceramic Protection', ar: 'حماية نانو سيراميك 9H' }, desc: { en: '5-year paint gloss & scratch shield.', ar: 'حماية 5 سنوات للطلاء ضد الخدوش.' } },
      { id: 'c6', icon: '🛞', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=80', cat: 'new', price: 890, stock: 8, name: { en: 'Alloy Sport Rims Set', ar: 'طقم جنوط سبور ألمنيوم' }, desc: { en: '19-inch matte black forged alloy wheels.', ar: 'جنوط 19 بوصة أسود مطفي خفيفة الوزن.' } },
    ],
  },
};

const I18N = {
  en: {
    ribbonHtml: '<strong>Live Demo #2</strong> by <strong>everything.</strong> — Smart E-Commerce &amp; Inventory Hub',
    tabStore: 'Storefront',
    tabAdmin: 'Inventory & Orders',
    ribbonCta: 'Get This Store For Your Brand →',
    presetFashion: 'Fashion',
    presetTech: 'Electronics',
    presetCars: 'Car Showroom',
    cartBtn: 'Cart',
    promoPill: 'Use code START10 for 10% off',
    searchPh: 'Search products...',
    catAll: 'All Products',
    catFeatured: 'Featured',
    catNew: 'New Arrivals',
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',
    inStock: 'in stock',
    lowStock: 'Only',
    left: 'left',
    drawerTitle: 'Your Cart',
    emptyCart: 'Your cart is empty. Add items from the store!',
    promoPh: 'Promo code (try START10)',
    applyBtn: 'Apply',
    subtotalLabel: 'Subtotal',
    discountLabel: 'Discount (10%)',
    totalLabel: 'Total',
    namePh: 'Your Name *',
    phonePh: 'WhatsApp / Phone *',
    placeOrderBtn: 'Place Order Now',
    adminKicker: 'Store Operations',
    adminTitle: 'Live Inventory & Orders',
    resetBtn: 'Reset Demo Data',
    backToStoreBtn: '← Back to Store',
    kpiOrdersLabel: 'Total Orders',
    kpiOrdersSub: 'Placed in store',
    kpiRevLabel: 'Store Revenue',
    kpiRevSub: 'After discounts',
    kpiLowStockLabel: 'Low Stock Alerts',
    kpiLowStockSub: 'Items ≤ 4 units',
    kpiUnitsLabel: 'Units in Stock',
    kpiUnitsSub: 'Across all products',
    ordersTitle: 'Recent Orders',
    thCustomer: 'Customer',
    thItems: 'Items',
    thTotal: 'Total',
    thStatus: 'Status',
    thActions: 'Actions',
    inventoryTitle: 'Live Inventory',
    thProduct: 'Product',
    thPrice: 'Price',
    thStock: 'Stock',
    thRestock: 'Controls',
    restockBtn: '+5 Stock',
    addProductBtn: '+ Add Product',
    saveProductBtn: 'Save Product',
    newProdNamePh: 'Product Name *',
    newProdDescPh: 'Short description',
    newProdPricePh: 'Price *',
    newProdStockPh: 'Stock *',
    editPriceBtn: 'Edit Price',
    deleteBtn: 'Delete',
    promptNewPrice: 'Enter new price:',
    orderSuccessTitle: 'Order Confirmed!',
    viewOrdersBtn: 'View in Inventory & Orders',
    closeBtn: 'Close',
    showingWord: 'Showing',
    productsWord: 'products',
    nextLang: 'العربية',
    st1Title: 'Fast Dispatch',
    st1Sub: 'Same-day processing',
    st2Title: '100% Authentic',
    st2Sub: 'Verified quality guarantee',
    st3Title: 'Easy Returns',
    st3Sub: '14-day exchange policy',
    st4Title: 'Flexible Payment',
    st4Sub: 'Card, Cash & Installments',
    statusMap: { Processing: 'Processing', Shipped: 'Shipped', Delivered: 'Delivered' },
    actShip: 'Ship',
    actDeliver: 'Deliver',
  },
  ar: {
    ribbonHtml: '<strong>نموذج حي #2</strong> من <strong>everything.</strong> — متجر إلكتروني وإدارة مخزون ذكية',
    tabStore: 'واجهة المتجر',
    tabAdmin: 'المخزون والطلبات',
    ribbonCta: 'اطلب هذا المتجر لعلامتك ←',
    presetFashion: 'أزياء',
    presetTech: 'إلكترونيات',
    presetCars: 'معرض سيارات',
    cartBtn: 'السلة',
    promoPill: 'استخدم كود START10 لخصم 10%',
    searchPh: 'ابحث عن منتج...',
    catAll: 'كل المنتجات',
    catFeatured: 'المميزة',
    catNew: 'وصل حديثاً',
    addToCart: 'أضف للسلة',
    outOfStock: 'نفذت الكمية',
    inStock: 'متاح',
    lowStock: 'متبقي',
    left: 'فقط',
    drawerTitle: 'سلة التسوق',
    emptyCart: 'سلتك فارغة. أضف منتجات من المتجر!',
    promoPh: 'كود الخصم (جرّب START10)',
    applyBtn: 'تطبيق',
    subtotalLabel: 'المجموع الفرعي',
    discountLabel: 'خصم (10%)',
    totalLabel: 'الإجمالي',
    namePh: 'الاسم الكامل *',
    phonePh: 'واتساب / رقم الهاتف *',
    placeOrderBtn: 'إتمام الطلب الآن',
    adminKicker: 'عمليات المتجر',
    adminTitle: 'المخزون والطلبات المباشرة',
    resetBtn: 'إعادة ضبط البيانات',
    backToStoreBtn: '→ العودة للمتجر',
    kpiOrdersLabel: 'إجمالي الطلبات',
    kpiOrdersSub: 'المسجلة في المتجر',
    kpiRevLabel: 'إيرادات المتجر',
    kpiRevSub: 'بعد الخصومات',
    kpiLowStockLabel: 'تنبيهات نقص المخزون',
    kpiLowStockSub: 'منتجات ≤ 4 قطع',
    kpiUnitsLabel: 'القطع المتوفرة',
    kpiUnitsSub: 'في كل المنتجات',
    ordersTitle: 'أحدث الطلبات',
    thCustomer: 'العميل',
    thItems: 'المنتجات',
    thTotal: 'الإجمالي',
    thStatus: 'الحالة',
    thActions: 'إجراءات',
    inventoryTitle: 'المخزون المباشر',
    thProduct: 'المنتج',
    thPrice: 'السعر',
    thStock: 'المخزون',
    thRestock: 'التحكم',
    restockBtn: '+5 قطع',
    addProductBtn: '+ إضافة منتج',
    saveProductBtn: 'حفظ المنتج',
    newProdNamePh: 'اسم المنتج *',
    newProdDescPh: 'وصف قصير',
    newProdPricePh: 'السعر *',
    newProdStockPh: 'الكمية *',
    editPriceBtn: 'تعديل السعر',
    deleteBtn: 'حذف',
    promptNewPrice: 'أدخل السعر الجديد:',
    orderSuccessTitle: 'تم تأكيد الطلب بنجاح!',
    viewOrdersBtn: 'عرض في المخزون والطلبات',
    closeBtn: 'إغلاق',
    showingWord: 'عرض',
    productsWord: 'منتجات',
    nextLang: 'English',
    st1Title: 'شحن وتجهيز سريع',
    st1Sub: 'تجهيز في نفس اليوم',
    st2Title: 'منتجات أصلية 100%',
    st2Sub: 'ضمان جودة معتمد',
    st3Title: 'استبدال واسترجاع سهل',
    st3Sub: 'خلال 14 يوماً',
    st4Title: 'دفع مرن وتقسيط',
    st4Sub: 'كاش، فيزا وتقسيط',
    statusMap: { Processing: 'قيد التجهيز', Shipped: 'تم الشحن', Delivered: 'تم التسليم' },
    actShip: 'شحن',
    actDeliver: 'تسليم',
  },
};

const LANG_KEY = 'everything_ecom_lang';
const PRESET_KEY = 'everything_ecom_preset';
const STATE_KEY = 'everything_ecom_state_v3';

let currentLang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
let currentPresetKey = localStorage.getItem(PRESET_KEY) || 'fashion';
if (!STORE_PRESETS[currentPresetKey]) currentPresetKey = 'fashion';

let activeCat = 'all';
let searchQuery = '';
let promoApplied = false;
let cart = []; // { id, qty }

function getSeedOrders(preset) {
  return [
    {
      id: 101,
      customer: 'Nourhan Ali',
      phone: '+20 100 321 7654',
      items: [{ id: preset.products[0].id, qty: 1 }],
      total: preset.products[0].price,
      status: 'Delivered',
    },
    {
      id: 102,
      customer: 'Karim Fathy',
      phone: '+20 111 888 2233',
      items: [{ id: preset.products[1].id, qty: 2 }],
      total: preset.products[1].price * 2,
      status: 'Processing',
    },
  ];
}

function loadState(presetKey) {
  const preset = STORE_PRESETS[presetKey];
  try {
    const raw = localStorage.getItem(`${STATE_KEY}_${presetKey}`);
    if (!raw) {
      return {
        products: preset.products.map((p) => ({ ...p })),
        stockMap: Object.fromEntries(preset.products.map((p) => [p.id, p.stock])),
        orders: getSeedOrders(preset),
      };
    }
    const parsed = JSON.parse(raw);
    if (!parsed.products) parsed.products = preset.products.map((p) => ({ ...p }));
    return parsed;
  } catch {
    return {
      products: preset.products.map((p) => ({ ...p })),
      stockMap: Object.fromEntries(preset.products.map((p) => [p.id, p.stock])),
      orders: getSeedOrders(preset),
    };
  }
}

let preset = STORE_PRESETS[currentPresetKey];
let storeState = loadState(currentPresetKey);

function saveState() {
  localStorage.setItem(`${STATE_KEY}_${currentPresetKey}`, JSON.stringify(storeState));
}

// View Switcher
const switchButtons = document.querySelectorAll('.switch-btn');
const storeView = document.getElementById('storeView');
const adminView = document.getElementById('adminView');

function switchView(view) {
  switchButtons.forEach((b) => {
    const active = b.dataset.view === view;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  storeView.classList.toggle('active', view === 'store');
  adminView.classList.toggle('active', view === 'admin');
  if (view === 'admin') renderAdmin();
}

switchButtons.forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

// Cart Drawer
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

function openCart() {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
}

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

// Preset Switcher
function applyPreset(key) {
  currentPresetKey = key;
  localStorage.setItem(PRESET_KEY, key);
  preset = STORE_PRESETS[key];
  storeState = loadState(key);
  cart = [];
  promoApplied = false;
  document.documentElement.style.setProperty('--accent', preset.accent);
  document.documentElement.style.setProperty('--accent-soft', preset.accentSoft);
  document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === key));
  applyLanguage();
}

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
});

// Language
function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('ribbonLabel').innerHTML = t.ribbonHtml;
  document.getElementById('langToggle').textContent = t.nextLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (t[k]) el.textContent = t[k];
  });

  document.getElementById('storeName').textContent = preset.name[currentLang];
  document.getElementById('storeTagline').textContent = preset.tagline[currentLang];
  document.getElementById('storeInitial').textContent = preset.initial[currentLang];
  document.getElementById('heroHeadline').textContent = preset.headline[currentLang];
  document.getElementById('heroSub').textContent = preset.sub[currentLang];
  const heroImg = document.getElementById('storeHeroImg');
  if (heroImg && preset.heroImg) heroImg.src = preset.heroImg;

  document.getElementById('searchInput').placeholder = t.searchPh;
  document.getElementById('promoInput').placeholder = t.promoPh;
  document.getElementById('buyerName').placeholder = t.namePh;
  document.getElementById('buyerPhone').placeholder = t.phonePh;

  const npName = document.getElementById('newProdName');
  const npDesc = document.getElementById('newProdDesc');
  const npPrice = document.getElementById('newProdPrice');
  const npStock = document.getElementById('newProdStock');
  if (npName) npName.placeholder = t.newProdNamePh;
  if (npDesc) npDesc.placeholder = t.newProdDescPh;
  if (npPrice) npPrice.placeholder = t.newProdPricePh;
  if (npStock) npStock.placeholder = t.newProdStockPh;

  renderProducts();
  renderCart();
  if (adminView.classList.contains('active')) renderAdmin();
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguage();
});

// Products Grid
function renderProducts() {
  const t = I18N[currentLang];
  const curr = preset.currency[currentLang];
  const grid = document.getElementById('productsGrid');
  const q = searchQuery.toLowerCase();

  const filtered = storeState.products.filter((p) => {
    const matchCat = activeCat === 'all' || p.cat === activeCat;
    const matchSearch =
      !q ||
      p.name.en.toLowerCase().includes(q) ||
      p.name.ar.toLowerCase().includes(q) ||
      p.desc.en.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  document.getElementById('resultCount').textContent = `${t.showingWord} ${filtered.length} ${t.productsWord}`;
  grid.innerHTML = '';

  filtered.forEach((p) => {
    const stock = storeState.stockMap[p.id] ?? 0;
    const stockClass = stock === 0 ? 'out' : stock <= 4 ? 'low' : '';
    const stockText =
      stock === 0
        ? t.outOfStock
        : stock <= 4
        ? `${t.lowStock} ${stock} ${t.left}`
        : `${stock} ${t.inStock}`;

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-art">
        <span>${p.icon}</span>
        ${p.img ? `<img src="${p.img}" alt="${p.name[currentLang]}" class="product-img" loading="lazy" onerror="this.style.display='none'" />` : ''}
        <span class="stock-badge ${stockClass}">${stockText}</span>
      </div>
      <div class="product-body">
        <h3>${p.name[currentLang]}</h3>
        <p>${p.desc[currentLang]}</p>
        <div class="product-foot">
          <span class="product-price">${curr}${p.price}</span>
          <button type="button" class="add-btn" ${stock === 0 ? 'disabled' : ''} data-add="${p.id}">
            ${stock === 0 ? t.outOfStock : t.addToCart}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.add);
      openCart();
    });
  });
}

document.querySelectorAll('.cat-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts();
  });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Cart Logic
function addToCart(productId) {
  const stock = storeState.stockMap[productId] ?? 0;
  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    if (existing.qty < stock) existing.qty += 1;
  } else if (stock > 0) {
    cart.push({ id: productId, qty: 1 });
  }
  renderCart();
}

function renderCart() {
  const t = I18N[currentLang];
  const curr = preset.currency[currentLang];
  const body = document.getElementById('cartItems');
  const totalCount = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = totalCount;

  if (cart.length === 0) {
    body.innerHTML = `<p style="text-align:center;margin-top:2rem;">${t.emptyCart}</p>`;
  } else {
    body.innerHTML = '';
    cart.forEach((item) => {
      const prod = storeState.products.find((p) => p.id === item.id);
      if (!prod) return;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div>
          <strong>${prod.icon} ${prod.name[currentLang]}</strong><br />
          <small style="color:#64748b">${curr}${prod.price}</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty="-1" data-id="${item.id}">-</button>
          <strong>${item.qty}</strong>
          <button type="button" class="qty-btn" data-qty="1" data-id="${item.id}">+</button>
        </div>
      `;
      body.appendChild(row);
    });

    body.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.qty);
        const id = btn.dataset.id;
        const item = cart.find((c) => c.id === id);
        if (!item) return;
        const maxStock = storeState.stockMap[id] ?? 0;
        item.qty += delta;
        if (item.qty <= 0) {
          cart = cart.filter((c) => c.id !== id);
        } else if (item.qty > maxStock) {
          item.qty = maxStock;
        }
        renderCart();
      });
    });
  }

  const subtotal = cart.reduce((sum, item) => {
    const prod = storeState.products.find((p) => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  document.getElementById('cartSubtotal').textContent = `${curr}${subtotal}`;
  document.getElementById('discountLine').style.display = promoApplied && subtotal > 0 ? 'flex' : 'none';
  document.getElementById('cartDiscount').textContent = `-${curr}${discount}`;
  document.getElementById('cartTotal').textContent = `${curr}${total}`;
}

document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'START10') {
    promoApplied = true;
    renderCart();
  }
});

// Checkout
const orderModal = document.getElementById('orderModal');
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (cart.length === 0) return;

  const customer = document.getElementById('buyerName').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  const curr = preset.currency[currentLang];

  const subtotal = cart.reduce((sum, item) => {
    const prod = storeState.products.find((p) => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);
  const total = subtotal - (promoApplied ? Math.round(subtotal * 0.1) : 0);

  // Deduct stock
  cart.forEach((item) => {
    storeState.stockMap[item.id] = Math.max(0, (storeState.stockMap[item.id] ?? 0) - item.qty);
  });

  storeState.orders.unshift({
    id: Date.now(),
    customer,
    phone,
    items: cart.map((c) => ({ ...c })),
    total,
    status: 'Processing',
  });

  saveState();
  cart = [];
  promoApplied = false;
  e.target.reset();
  closeCart();
  renderProducts();
  renderCart();

  document.getElementById('orderModalText').textContent =
    currentLang === 'ar'
      ? `شكراً ${customer}! تم استلام طلبك بقيمة ${curr}${total} وتم خصم الكميات من المخزون تلقائياً.`
      : `Thanks ${customer}! Your order of ${curr}${total} is confirmed and inventory has been updated automatically.`;

  orderModal.classList.add('open');
  orderModal.setAttribute('aria-hidden', 'false');
});

document.getElementById('closeOrderModalBtn').addEventListener('click', () => {
  orderModal.classList.remove('open');
  orderModal.setAttribute('aria-hidden', 'true');
});
document.getElementById('viewOrdersBtn').addEventListener('click', () => {
  orderModal.classList.remove('open');
  orderModal.setAttribute('aria-hidden', 'true');
  switchView('admin');
});

// Add Product Form Toggle & Submit
const addProductForm = document.getElementById('addProductForm');
document.getElementById('toggleAddProductBtn').addEventListener('click', () => {
  addProductForm.style.display = addProductForm.style.display === 'none' ? 'grid' : 'none';
});

addProductForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameVal = document.getElementById('newProdName').value.trim();
  const descVal = document.getElementById('newProdDesc').value.trim() || 'Custom store item';
  const catVal = document.getElementById('newProdCat').value;
  const priceVal = Math.max(1, Number(document.getElementById('newProdPrice').value));
  const stockVal = Math.max(0, Number(document.getElementById('newProdStock').value));
  const iconVal = document.getElementById('newProdIcon').value;

  const newId = `custom_${Date.now()}`;
  storeState.products.unshift({
    id: newId,
    icon: iconVal,
    cat: catVal,
    price: priceVal,
    stock: stockVal,
    name: { en: nameVal, ar: nameVal },
    desc: { en: descVal, ar: descVal },
  });
  storeState.stockMap[newId] = stockVal;
  saveState();

  e.target.reset();
  addProductForm.style.display = 'none';
  renderAdmin();
  renderProducts();
});

// Admin View
function renderAdmin() {
  const t = I18N[currentLang];
  const curr = preset.currency[currentLang];

  const revenue = storeState.orders.reduce((s, o) => s + o.total, 0);
  const lowStockCount = storeState.products.filter((p) => (storeState.stockMap[p.id] ?? 0) <= 4).length;
  const totalUnits = storeState.products.reduce((s, p) => s + (storeState.stockMap[p.id] ?? 0), 0);

  document.getElementById('kpiOrders').textContent = storeState.orders.length;
  document.getElementById('kpiRevenue').textContent = `${curr}${revenue}`;
  document.getElementById('kpiLowStock').textContent = lowStockCount;
  document.getElementById('kpiUnits').textContent = totalUnits;

  const ordersBody = document.getElementById('ordersTableBody');
  ordersBody.innerHTML = '';
  storeState.orders.forEach((o) => {
    const itemsText = o.items
      .map((i) => {
        const prod = storeState.products.find((p) => p.id === i.id);
        return `${i.qty}× ${prod ? prod.name[currentLang] : i.id}`;
      })
      .join(', ');

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${o.customer}</strong><br /><small class="ltr-num" style="color:#64748b">${o.phone}</small></td>
      <td>${itemsText}</td>
      <td><strong>${curr}${o.total}</strong></td>
      <td><span class="status-badge status-${o.status}">${t.statusMap[o.status] || o.status}</span></td>
      <td>
        ${o.status === 'Processing' ? `<button type="button" class="mini-btn" data-ostatus="Shipped" data-oid="${o.id}">${t.actShip}</button>` : ''}
        ${o.status === 'Shipped' ? `<button type="button" class="mini-btn" data-ostatus="Delivered" data-oid="${o.id}">${t.actDeliver}</button>` : ''}
      </td>
    `;
    ordersBody.appendChild(tr);
  });

  ordersBody.querySelectorAll('[data-ostatus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.oid);
      const next = btn.dataset.ostatus;
      storeState.orders = storeState.orders.map((o) => (o.id === id ? { ...o, status: next } : o));
      saveState();
      renderAdmin();
    });
  });

  const invBody = document.getElementById('inventoryTableBody');
  invBody.innerHTML = '';
  storeState.products.forEach((p) => {
    const stock = storeState.stockMap[p.id] ?? 0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${p.icon} ${p.name[currentLang]}</strong></td>
      <td>${curr}${p.price}</td>
      <td><strong>${stock}</strong></td>
      <td>
        <div class="inv-actions">
          <button type="button" class="mini-btn" data-restock="${p.id}">${t.restockBtn}</button>
          <button type="button" class="mini-btn" data-editprice="${p.id}">${t.editPriceBtn}</button>
          <button type="button" class="mini-btn mini-btn-danger" data-delprod="${p.id}">${t.deleteBtn}</button>
        </div>
      </td>
    `;
    invBody.appendChild(tr);
  });

  invBody.querySelectorAll('[data-restock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.restock;
      storeState.stockMap[id] = (storeState.stockMap[id] ?? 0) + 5;
      saveState();
      renderAdmin();
      renderProducts();
    });
  });

  invBody.querySelectorAll('[data-editprice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.editprice;
      const prod = storeState.products.find((p) => p.id === id);
      if (!prod) return;
      const nextVal = window.prompt(t.promptNewPrice, String(prod.price));
      if (nextVal !== null && !Number.isNaN(Number(nextVal)) && Number(nextVal) > 0) {
        prod.price = Number(nextVal);
        saveState();
        renderAdmin();
        renderProducts();
      }
    });
  });

  invBody.querySelectorAll('[data-delprod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delprod;
      storeState.products = storeState.products.filter((p) => p.id !== id);
      delete storeState.stockMap[id];
      cart = cart.filter((c) => c.id !== id);
      saveState();
      renderAdmin();
      renderProducts();
      renderCart();
    });
  });
}

document.getElementById('resetDemoBtn').addEventListener('click', () => {
  localStorage.removeItem(`${STATE_KEY}_${currentPresetKey}`);
  storeState = loadState(currentPresetKey);
  renderAdmin();
  renderProducts();
});

document.getElementById('goToStoreBtn').addEventListener('click', () => switchView('store'));

// Init
applyPreset(currentPresetKey);
