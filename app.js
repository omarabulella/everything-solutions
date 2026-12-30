/**
 * EVERYTHING SOLUTIONS — Configuration
 * Replace WHATSAPP_BUSINESS_NUMBER with your WhatsApp Business number:
 * Use country code + number, digits only (no "+", spaces, or dashes).
 * Example: '201001234567' (Egypt) or '14155552671' (US)
 */
const WHATSAPP_BUSINESS_NUMBER = 'YOUR_WHATSAPP_NUMBER';
const LANG_KEY = 'everything_main_lang';
let currentLang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';

const form = document.getElementById('whatsappForm');
const clientNameInput = document.getElementById('clientName');
const companyNameInput = document.getElementById('companyName');
const serviceTypeSelect = document.getElementById('serviceType');
const projectScopeSelect = document.getElementById('projectScope');
const timelineSelect = document.getElementById('timeline');
const projectDetailsInput = document.getElementById('projectDetails');
const messagePreview = document.getElementById('messagePreview');
const copyMessageBtn = document.getElementById('copyMessageBtn');
const toastEl = document.getElementById('toast');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const langToggle = document.getElementById('langToggle');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const I18N = {
  en: {
    nextLang: 'العربية',
    navServices: 'Services',
    navBlueprints: 'What We Build',
    navProcess: 'Process',
    navDemo: 'Free Demo',
    navCta: 'Request Free Demo',
    heroBadge: 'Anything & Everything • أي حاجة وكل حاجة',
    heroTitle: 'We Build <span class="gradient-text">Anything &amp; Everything</span> Your Business Needs to Scale.',
    heroSub: 'From custom <strong>website systems</strong> and <strong>mobile apps</strong> to high-converting <strong>digital portfolios</strong> and <strong>AI-powered automation</strong> — try our live demos and request your <strong>free custom demo</strong> before you commit.',
    heroPrimaryCta: 'Request a Free Demo',
    heroSecondaryCta: 'Explore Services',
    demosKicker: 'Interactive Showcase',
    demosTitle: 'Try Our Live Demos Right Now',
    demosSub: 'Click any live product below to test both the Customer & Admin experience.',
    showcaseFooter: 'Click any pillar above to request a free demo on WhatsApp',
    servicesKicker: 'Our Services',
    servicesTitle: 'One Partner for <span class="gradient-text">Everything</span> Digital',
    servicesSub: 'Whether you need a complete business platform, a mobile app for your customers, a standout portfolio, or intelligent AI workflows — we handle design, development, and launch.',
    blueprintsKicker: 'What We Can Build',
    blueprintsTitle: 'Solution Blueprints',
    blueprintsSub: 'Explore examples of systems we can design and ship for your business. Pick any blueprint to customize it for your needs.',
    processKicker: 'How We Work',
    processTitle: 'From Idea to Live Product in 3 Steps',
    processSub: 'Simple, transparent, and fast — with direct communication on WhatsApp from day one.',
    reqKicker: '100% Free Demo',
    reqTitle: 'Request a <span class="wa-accent">Free Demo</span> on WhatsApp Business',
    reqSub: 'Fill in the quick details on the right and click <strong>Request Free Demo on WhatsApp</strong>. Your request is formatted automatically — we\'ll prepare a free custom demo for your business with zero obligation.',
    lblName: 'Your Name *',
    phName: 'e.g. Sarah Ahmed',
    lblCompany: 'Company / Brand (Optional)',
    phCompany: 'e.g. Horizon Studio',
    lblService: 'What do you want to build? *',
    lblStage: 'Project Stage',
    lblTimeline: 'Target Timeline',
    lblDetails: 'Tell us about your project *',
    phDetails: 'Briefly describe what you need, key features, or any reference links...',
    previewLabel: 'WhatsApp Message Preview',
    submitBtn: 'Request Free Demo on WhatsApp',
    copyBtn: 'Copy Message',
    toastMissingPhone: 'Set your WhatsApp Business number in app.js first (currently placeholder).',
    toastOpeningWa: 'Opening WhatsApp with your free demo request...',
    toastCopied: 'Free demo request copied to clipboard!',
  },
  ar: {
    nextLang: 'English',
    navServices: 'خدماتنا',
    navBlueprints: 'ما نبنيه',
    navProcess: 'آلية العمل',
    navDemo: 'ديمو مجاني',
    navCta: 'اطلب ديمو مجاني',
    heroBadge: 'أي حاجة وكل حاجة • Anything & Everything',
    heroTitle: 'نبني <span class="gradient-text">أي حاجة وكل حاجة</span> يحتاجها عملك للانطلاق والنمو.',
    heroSub: 'من <strong>أنظمة المواقع</strong> و<strong>تطبيقات الموبايل</strong> إلى <strong>البورتفوليو الرقمي</strong> و<strong>حلول الذكاء الاصطناعي</strong> — جرّب نماذجنا الحية واطلب <strong>ديمو مجاني مخصص</strong> قبل أي التزام.',
    heroPrimaryCta: 'اطلب ديمو مجاني الآن',
    heroSecondaryCta: 'استكشف الخدمات',
    demosKicker: 'نماذج تفاعلية حية',
    demosTitle: 'جرّب أنظمتنا الحية الآن',
    demosSub: 'اضغط على أي نموذج بالأسفل لتجربة واجهة العميل ولوحة تحكم الإدارة معاً.',
    showcaseFooter: 'اضغط على أي خدمة أعلاه لطلب ديمو مجاني عبر واتساب',
    servicesKicker: 'خدماتنا',
    servicesTitle: 'شريك واحد لـ <span class="gradient-text">كل ما هو</span> رقمي',
    servicesSub: 'سواء كنت تحتاج منصة عمل متكاملة، تطبيق موبايل لعملائك، بورتفوليو احترافي، أو أتمتة بالذكاء الاصطناعي — نتولى التصميم والتطوير والإطلاق.',
    blueprintsKicker: 'نماذج الحلول',
    blueprintsTitle: 'أمثلة حية لما يمكننا بناؤه',
    blueprintsSub: 'استعرض أمثلة للأنظمة التي نصممها ونطلقها لعملك. اختر أي نموذج لتخصيصه حسب احتياجك.',
    processKicker: 'كيف نعمل',
    processTitle: 'من الفكرة إلى منتج حي في 3 خطوات',
    processSub: 'بساطة ووضوح وسرعة — مع تواصل مباشر عبر واتساب من اليوم الأول.',
    reqKicker: 'ديمو مجاني 100%',
    reqTitle: 'اطلب <span class="wa-accent">ديمو مجاني</span> عبر واتساب للأعمال',
    reqSub: 'املأ البيانات السريعة واضغط <strong>اطلب ديمو مجاني عبر واتساب</strong>. سيتم تنسيق رسالتك تلقائياً لنجهز لك نموذجاً مجانياً مخصصاً بدون أي التزام.',
    lblName: 'اسمك *',
    phName: 'مثال: سارة أحمد',
    lblCompany: 'اسم الشركة / البراند (اختياري)',
    phCompany: 'مثال: هورايزون ستوديو',
    lblService: 'ماذا تريد أن تبني؟ *',
    lblStage: 'مرحلة المشروع',
    lblTimeline: 'المدة المستهدفة',
    lblDetails: 'احكِ لنا عن مشروعك *',
    phDetails: 'اشرح باختصار ما تحتاجه أو أهم المميزات المطلوبة...',
    previewLabel: 'معاينة رسالة واتساب',
    submitBtn: 'اطلب ديمو مجاني عبر واتساب',
    copyBtn: 'نسخ الرسالة',
    toastMissingPhone: 'أضف رقم واتساب للأعمال في app.js أولاً (حالياً رقم افتراضي).',
    toastOpeningWa: 'جارٍ فتح واتساب مع طلب الديمو المجاني...',
    toastCopied: 'تم نسخ رسالة طلب الديمو بنجاح!',
  },
};

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  if (langToggle) langToggle.textContent = t.nextLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  const setHtml = (sel, html) => {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = html;
  };
  const setText = (sel, text) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = text;
  };

  setText('.pill-badge span:last-child', t.heroBadge);
  setHtml('.hero-title', t.heroTitle);
  setHtml('.hero-subtitle', t.heroSub);
  setText('.hero-cta .btn-primary span', t.heroPrimaryCta);
  setText('.hero-cta .btn-ghost', t.heroSecondaryCta);
  setText('.showcase-footer span', t.showcaseFooter);

  setText('#services .section-kicker', t.servicesKicker);
  setHtml('#services .section-header h2', t.servicesTitle);
  setText('#services .section-header p', t.servicesSub);

  setText('#blueprints .section-kicker', t.blueprintsKicker);
  setText('#blueprints .section-header h2', t.blueprintsTitle);
  setText('#blueprints .section-header p', t.blueprintsSub);

  setText('#process .section-kicker', t.processKicker);
  setText('#process .section-header h2', t.processTitle);
  setText('#process .section-header p', t.processSub);

  setText('#request .section-kicker', t.reqKicker);
  setHtml('#request .request-info h2', t.reqTitle);
  setHtml('#request .request-info > p', t.reqSub);

  setText('label[for="clientName"]', t.lblName);
  if (clientNameInput) clientNameInput.placeholder = t.phName;
  setText('label[for="companyName"]', t.lblCompany);
  if (companyNameInput) companyNameInput.placeholder = t.phCompany;
  setText('label[for="serviceType"]', t.lblService);
  setText('label[for="projectScope"]', t.lblStage);
  setText('label[for="timeline"]', t.lblTimeline);
  setText('label[for="projectDetails"]', t.lblDetails);
  if (projectDetailsInput) projectDetailsInput.placeholder = t.phDetails;
  setText('.preview-label', t.previewLabel);
  setText('#whatsappForm button[type="submit"] span', t.submitBtn);
  if (copyMessageBtn) copyMessageBtn.textContent = t.copyBtn;

  // Translate hero capability cards, services, blueprints, process steps
  const capTitles = currentLang === 'ar'
    ? [
        ['أنظمة المواقع', 'SaaS، لوحات تحكم، متاجر وبوابات'],
        ['تطبيقات الموبايل', 'تطبيقات iOS و Android والحجوزات'],
        ['البورتفوليو الرقمي', 'هويات شخصية، استوديوهات وملفات شركات'],
        ['حلول الذكاء الاصطناعي', 'شات بوت، أتمتة ووكلاء ذكاء اصطناعي'],
      ]
    : [
        ['Website Systems', 'SaaS, Dashboards, E-Commerce & Portals'],
        ['Mobile Applications', 'iOS & Android Apps, Booking & Delivery'],
        ['Digital Portfolios', 'Personal Brands, Studios & Company Profiles'],
        ['AI Solutions & Agents', 'Chatbots, Automation, RAG & Custom AI'],
      ];
  document.querySelectorAll('.cap-item').forEach((item, i) => {
    if (capTitles[i]) {
      item.querySelector('.cap-info strong').textContent = capTitles[i][0];
      item.querySelector('.cap-info span').textContent = capTitles[i][1];
    }
  });

  const filterLabels = currentLang === 'ar'
    ? ['الكل', 'أنظمة المواقع', 'تطبيقات الموبايل', 'البورتفوليو', 'الذكاء الاصطناعي']
    : ['All Solutions', 'Website Systems', 'Mobile Apps', 'Digital Portfolios', 'AI Solutions'];
  document.querySelectorAll('.filter-btn').forEach((btn, i) => {
    if (filterLabels[i]) btn.textContent = filterLabels[i];
  });

  const demoTilesCopy = currentLang === 'ar'
    ? [
        ['نظام الحجوزات والعمليات الذكي', 'نماذج عيادة وصالون واستشارات مع مواعيد لحظية ولوحة تحكم المالك.'],
        ['المتجر الإلكتروني وإدارة المخزون', 'واجهة متجر، أكواد خصم، خصم تلقائي للمخزون، وإدارة كاملة للمنتجات.'],
        ['موظف استقبال ذكي 24/7 وصائد عملاء', 'علّم الذكاء الاصطناعي أسئلة نشاطك وشاهده يسجل العملاء المهتمين تلقائياً.'],
      ]
    : [
        ['Smart Booking & Operations', 'Clinic, Salon & Consulting presets with live slots and Owner Dashboard.'],
        ['E-Commerce & Inventory Hub', 'Storefront, cart promos, live stock deduction, and full product management.'],
        ['24/7 AI Receptionist & Leads', 'Train the AI live with custom FAQs and watch it qualify leads automatically.'],
      ];
  document.querySelectorAll('.demo-tile').forEach((tile, i) => {
    if (demoTilesCopy[i]) {
      tile.querySelector('h3').textContent = demoTilesCopy[i][0];
      tile.querySelector('p').textContent = demoTilesCopy[i][1];
    }
  });

  const svcBtnLabels = currentLang === 'ar'
    ? ['اطلب ديمو نظام موقع', 'اطلب ديمو تطبيق موبايل', 'اطلب ديمو بورتفوليو', 'اطلب ديمو ذكاء اصطناعي']
    : ['Request Free Web Demo', 'Request Free App Demo', 'Request Free Portfolio Demo', 'Request Free AI Demo'];
  document.querySelectorAll('.service-card button').forEach((btn, i) => {
    if (svcBtnLabels[i]) btn.textContent = svcBtnLabels[i];
  });

  const processCopy = currentLang === 'ar'
    ? [
        ['تواصل سريع عبر واتساب', 'أرسل فكرتك بالأسفل، ونرد عليك مباشرة عبر واتساب لتحديد أهدافك وأفضل حل تقني.'],
        ['ديمو مجاني وخطة واضحة', 'تحصل على نموذج تفاعلي مجاني 100% وخطة عمل واضحة قبل أي التزام أو تطوير.'],
        ['تطوير وإطلاق ودعم مستمر', 'نطور نظامك أو تطبيقك أو حل الذكاء الاصطناعي ونطلقه حياً مع دعم فني مستمر.'],
      ]
    : [
        ['WhatsApp Discovery', 'Send us your idea below. We reply directly on WhatsApp to clarify your goals, timeline, and the best technical approach.'],
        ['Free Demo & Plan', 'You get a 100% free interactive demo or visual preview plus a clear scope and timeline before any commitment begins.'],
        ['Build, Launch & Support', 'We engineer your website system, mobile app, portfolio, or AI solution, deploy it live, and support you as you grow.'],
      ];
  document.querySelectorAll('.process-step').forEach((step, i) => {
    if (processCopy[i]) {
      step.querySelector('h3').textContent = processCopy[i][0];
      step.querySelector('p').textContent = processCopy[i][1];
    }
  });

  updatePreview();
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, currentLang);
    applyLanguage();
  });
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3200);
}

function buildWhatsAppMessage() {
  const isAr = currentLang === 'ar';
  const name = clientNameInput.value.trim() || (isAr ? '[اسمك]' : '[Your Name]');
  const company = companyNameInput.value.trim();
  const service = serviceTypeSelect.value;
  const scope = projectScopeSelect.value;
  const timeline = timelineSelect.value;
  const details = projectDetailsInput.value.trim() || (isAr ? '[تفاصيل المشروع]' : '[Project details]');

  const lines = isAr
    ? [
        'أهلاً فريق everything.! أرغب في طلب ديمو مجاني:',
        '',
        `• الاسم: ${name}`,
        ...(company ? [`• الشركة/البراند: ${company}`] : []),
        `• الخدمة: ${service}`,
        `• المرحلة: ${scope}`,
        `• المدة المستهدفة: ${timeline}`,
        `• تفاصيل المشروع: ${details}`,
      ]
    : [
        'Hello everything. team! I would like to request a FREE demo:',
        '',
        `• Name: ${name}`,
        ...(company ? [`• Company/Brand: ${company}`] : []),
        `• Service: ${service}`,
        `• Stage: ${scope}`,
        `• Timeline: ${timeline}`,
        `• Project Details: ${details}`,
      ];

  return lines.join('\n');
}

function updatePreview() {
  if (messagePreview) {
    messagePreview.textContent = buildWhatsAppMessage();
  }
}

function sanitizePhone(raw) {
  return String(raw || '').replace(/\D/g, '');
}

[
  clientNameInput,
  companyNameInput,
  serviceTypeSelect,
  projectScopeSelect,
  timelineSelect,
  projectDetailsInput,
].forEach((el) => {
  if (el) {
    el.addEventListener('input', updatePreview);
    el.addEventListener('change', updatePreview);
  }
});

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleanPhone = sanitizePhone(WHATSAPP_BUSINESS_NUMBER);
    const message = buildWhatsAppMessage();

    if (!cleanPhone) {
      showToast(I18N[currentLang].toastMissingPhone);
      return;
    }

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(I18N[currentLang].toastOpeningWa);
  });
}

if (copyMessageBtn) {
  copyMessageBtn.addEventListener('click', async () => {
    const text = buildWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(text);
      showToast(I18N[currentLang].toastCopied);
    } catch {
      showToast('Could not copy automatically — please copy from the preview box.');
    }
  });
}

document.querySelectorAll('[data-select-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const service = btn.getAttribute('data-select-service');
    const prefillNote = btn.getAttribute('data-prefill-note');

    if (service && serviceTypeSelect) {
      serviceTypeSelect.value = service;
    }

    if (prefillNote && projectDetailsInput && !projectDetailsInput.value.trim()) {
      projectDetailsInput.value = prefillNote;
    }

    updatePreview();

    const requestSection = document.getElementById('request');
    if (requestSection) {
      requestSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const filterButtons = document.querySelectorAll('.filter-btn');
const blueprintCards = document.querySelectorAll('.blueprint-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    blueprintCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

applyLanguage();
