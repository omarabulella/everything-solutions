/**
 * EVERYTHING SOLUTIONS — Configuration
 * Replace WHATSAPP_BUSINESS_NUMBER with your WhatsApp Business number:
 * Use country code + number, digits only (no "+", spaces, or dashes).
 * Example: '201001234567' (Egypt) or '14155552671' (US)
 */
const WHATSAPP_BUSINESS_NUMBER = '201131350415';
const LANG_KEY = 'everything_main_lang';
let currentLang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';

const form = document.getElementById('whatsappForm');
const clientNameInput = document.getElementById('clientName');
const clientPhoneInput = document.getElementById('clientPhone');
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
    heroBadge: 'Anything & Everything',
    heroTitle: 'We Build <span class="gradient-text">Anything &amp; Everything</span> Your Business Needs to Scale.',
    heroSub: 'From custom <strong>website systems</strong> and <strong>mobile apps</strong> to high-converting <strong>digital portfolios</strong> and <strong>AI-powered automation</strong> — try our live demos and request your <strong>free custom demo</strong> before you commit.',
    heroPrimaryCta: 'Request a Free Demo',
    heroSecondaryCta: 'Explore Live Demos',
    demosKicker: 'Interactive Showcase',
    demosTitle: 'Try Our Live Demos Right Now',
    demosSub: 'Click any live product below to test both the Customer & Admin experience.',
    faqKicker: 'Quick Answers',
    faqTitle: 'Frequently Asked Questions',
    showcaseFooter: 'Click any pillar above to explore live demos & services',
    showcaseTag: 'everything. • explore what we build',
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
    lblPhone: 'Phone / WhatsApp (Optional)',
    phPhone: 'e.g. +20 100 123 4567',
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
    heroBadge: 'أي حاجة وكل حاجة',
    heroTitle: 'نبني <span class="gradient-text">أي حاجة وكل حاجة</span> يحتاجها عملك للانطلاق والنمو.',
    heroSub: 'من <strong>أنظمة المواقع</strong> و<strong>تطبيقات الموبايل</strong> إلى <strong>البورتفوليو الرقمي</strong> و<strong>حلول الذكاء الاصطناعي</strong> — جرّب نماذجنا الحية واطلب <strong>ديمو مجاني مخصص</strong> قبل أي التزام.',
    heroPrimaryCta: 'اطلب ديمو مجاني الآن',
    heroSecondaryCta: 'استكشف النماذج الحية',
    demosKicker: 'نماذج تفاعلية حية',
    demosTitle: 'جرّب أنظمتنا الحية الآن',
    demosSub: 'اضغط على أي نموذج بالأسفل لتجربة واجهة العميل ولوحة تحكم الإدارة معاً.',
    faqKicker: 'إجابات سريعة',
    faqTitle: 'الأسئلة الشائعة',
    showcaseFooter: 'اضغط على أي خدمة أعلاه لاستكشاف النماذج الحية والخدمات',
    showcaseTag: 'everything. • استكشف ما نبنيه',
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
    lblPhone: 'رقم الهاتف / واتساب (اختياري)',
    phPhone: 'مثال: 01001234567',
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
  setText('#footerSlogan', t.heroBadge);
  setHtml('.hero-title', t.heroTitle);
  setHtml('.hero-subtitle', t.heroSub);
  setText('.hero-cta .btn-primary span', t.heroPrimaryCta);
  setText('.hero-cta .btn-ghost', t.heroSecondaryCta);
  setText('.showcase-footer span', t.showcaseFooter);
  setText('.showcase-tag', t.showcaseTag);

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
  setText('label[for="clientPhone"]', t.lblPhone);
  if (clientPhoneInput) clientPhoneInput.placeholder = t.phPhone;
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
        ['بورتفوليو رقمي تفاعلي', 'تبديل فوري بين ملف مؤسس ومصمم ووكالة إبداعية مع دراسات حالة.'],
      ]
    : [
        ['Smart Booking & Operations', 'Clinic, Salon & Consulting presets with live slots and Owner Dashboard.'],
        ['E-Commerce & Inventory Hub', 'Storefront, cart promos, live stock deduction, and full product management.'],
        ['24/7 AI Receptionist & Leads', 'Train the AI live with custom FAQs and watch it qualify leads automatically.'],
        ['Digital Portfolio Showcase', 'Switch between Founder, Architect & Agency profiles with case studies.'],
      ];

  const faqCopy = currentLang === 'ar'
    ? [
        ['هل الديمو المخصص مجاني 100% فعلاً؟', 'نعم! نبني لك نموذجاً تفاعلياً مخصصاً لعملك مجاناً تماماً لتشاهد جودة شغلنا قبل أي التزام مادي.'],
        ['كم يستغرق تنفيذ الموقع أو التطبيق أو حل الذكاء الاصطناعي؟', 'البورتفوليو الرقمي يستغرق 5–7 أيام، أنظمة المواقع والذكاء الاصطناعي 1–3 أسابيع، وتطبيقات الموبايل 3–5 أسابيع.'],
        ['هل أمتلك الموقع والدومين والكود البرمجي بالكامل؟', 'بالتأكيد 100%. كل ما نبنيه لعملك — الدومين والاستضافة والكود — ملكك بالكامل.'],
        ['هل يمكن بناء المشروع باللغتين العربية والإنجليزية؟', 'نعم، جميع مواقعنا ولوحات التحكم وتطبيقات الموبايل والذكاء الاصطناعي تدعم العربية (RTL) والإنجليزية (LTR) بسلاسة.'],
      ]
    : [
        ['Is the custom demo really 100% free?', 'Yes! We build a working preview or interactive mockup for your business at zero cost so you can see our quality before paying anything.'],
        ['How fast can you deliver my website, app, or AI solution?', 'Digital portfolios take 5–7 days. Custom web systems and AI chatbots take 1–3 weeks. Mobile apps take 3–5 weeks depending on features.'],
        ['Do I own the website, domain, and source code?', '100% yes. Everything we build for your business—domain, hosting, and code—belongs completely to you.'],
        ['Can you build my project in both Arabic and English?', 'Absolutely. All our websites, dashboards, mobile apps, and AI bots can be delivered bilingual with full Arabic (RTL) and English (LTR) support.'],
      ];
  document.querySelectorAll('.faq-item').forEach((item, i) => {
    if (faqCopy[i]) {
      item.querySelector('summary').textContent = faqCopy[i][0];
      item.querySelector('p').textContent = faqCopy[i][1];
    }
  });
  document.querySelectorAll('.demo-tile').forEach((tile, i) => {
    if (demoTilesCopy[i]) {
      tile.querySelector('h3').textContent = demoTilesCopy[i][0];
      tile.querySelector('p').textContent = demoTilesCopy[i][1];
    }
  });

  const svcBtnLabels = currentLang === 'ar'
    ? ['اطلب ديمو نظام موقع', 'اطلب ديمو تطبيق موبايل', 'اطلب ديمو بورتفوليو', 'اطلب ديمو ذكاء اصطناعي']
    : ['Request Free Web Demo', 'Request Free App Demo', 'Request Free Portfolio Demo', 'Request Free AI Demo'];

  const heroMetricsCopy = currentLang === 'ar'
    ? [
        ['4 ركائز أساسية', 'مواقع، موبايل، بورتفوليو وذكاء اصطناعي'],
        ['واتساب مباشر', 'بدون نماذج بطيئة أو انتظار'],
        ['100% مخصص', 'مصمم خصيصاً لطريقة عملك'],
      ]
    : [
        ['4 Core Pillars', 'Web, Mobile, Portfolio & AI'],
        ['Direct WhatsApp', 'No slow forms or ticket queues'],
        ['100% Custom', 'Tailored to your workflow'],
      ];
  document.querySelectorAll('.hero-metrics .metric').forEach((m, i) => {
    if (heroMetricsCopy[i]) {
      m.querySelector('strong').textContent = heroMetricsCopy[i][0];
      m.querySelector('span').textContent = heroMetricsCopy[i][1];
    }
  });

  const serviceCardsCopy = currentLang === 'ar'
    ? [
        {
          tag: 'هندسة الويب',
          title: 'أنظمة المواقع',
          desc: 'تطبيقات ويب وأنظمة تشغيل متكاملة مصممة للسرعة والأمان وسير العمل الحقيقي.',
          items: [
            'لوحات تحكم، أنظمة CRM وإدارة مخزون',
            'متاجر إلكترونية ومنصات حجز أونلاين',
            'إطلاق SaaS MVP مع تسجيل دخول ودفع وتحليلات',
            'مواقع شركات سريعة ومهيأة لمحركات البحث',
          ],
        },
        {
          tag: 'iOS و Android',
          title: 'تطبيقات الموبايل',
          desc: 'تطبيقات موبايل سلسة وسهلة الاستخدام تضع خدماتك في يد عملائك على الآيفون والأندرويد.',
          items: [
            'تطوير مشترك لأنظمة iOS و Android',
            'تطبيقات الطلبات والتوصيل والحجوزات',
            'إشعارات فورية وتتبع مباشر للطلبات',
            'دعم النشر على App Store و Google Play',
          ],
        },
        {
          tag: 'الهوية والحضور',
          title: 'البورتفوليو الرقمي',
          desc: 'معارض أعمال رقمية احترافية تحوّل الزوار إلى عملاء للمؤسسين والمبدعين والشركات.',
          items: [
            'بورتفوليو تفاعلي شخصي وتنفيذي',
            'واجهات عرض للاستوديوهات والوكالات',
            'عرض دراسات الحالة والتواصل المباشر عبر واتساب',
            'تصميم متجاوب للموبايل مع إعداد الاستضافة',
          ],
        },
        {
          tag: 'الذكاء الاصطناعي والأتمتة',
          title: 'حلول الذكاء الاصطناعي',
          desc: 'أنظمة ذكاء اصطناعي عملية توفر ساعات يومياً — من موظفي الدعم 24/7 إلى أتمتة العمل.',
          items: [
            'بوتات دعم عملاء ذكية للواتساب والمواقع',
            'مساعدي بحث في الملفات وقواعد المعرفة (RAG)',
            'تأهيل العملاء تلقائياً والربط مع CRM',
            'ربط نماذج LLM مخصصة ولوحات تحكم ذكية',
          ],
        },
      ]
    : [
        {
          tag: 'Web Engineering',
          title: 'Website Systems',
          desc: 'Full-featured web applications and operational systems built for speed, security, and real business workflows.',
          items: [
            'Admin Dashboards, CRMs & Inventory Systems',
            'E-Commerce Stores & Online Booking Platforms',
            'SaaS MVPs with Auth, Payments & Analytics',
            'Fast, SEO-Ready Business Websites',
          ],
        },
        {
          tag: 'iOS & Android',
          title: 'Mobile Applications',
          desc: "Smooth, intuitive mobile apps that put your service directly in your customers' hands on both iOS and Android.",
          items: [
            'Cross-Platform iOS & Android Development',
            'On-Demand, Delivery & Booking Apps',
            'Push Notifications & Real-Time Tracking',
            'App Store & Google Play Launch Support',
          ],
        },
        {
          tag: 'Brand & Presence',
          title: 'Digital Portfolios',
          desc: 'Memorable, high-converting digital portfolios that turn visitors into clients for founders, creators, and agencies.',
          items: [
            'Interactive Personal & Executive Portfolios',
            'Creative Agency & Studio Showcases',
            'Case Study Layouts & WhatsApp Lead Capture',
            'Mobile-First Responsive Design & Hosting Setup',
          ],
        },
        {
          tag: 'AI & Automation',
          title: 'AI Solutions',
          desc: 'Practical AI systems that save hours every day — from 24/7 customer support agents to automated internal workflows.',
          items: [
            'WhatsApp & Website AI Customer Support Bots',
            'Document Q&A & Knowledge Base Assistants (RAG)',
            'Automated Lead Qualification & CRM Sync',
            'Custom LLM Integrations & AI Dashboards',
          ],
        },
      ];

  document.querySelectorAll('.service-card').forEach((card, i) => {
    const c = serviceCardsCopy[i];
    if (!c) return;
    card.querySelector('.service-tag').textContent = c.tag;
    card.querySelector('h3').textContent = c.title;
    card.querySelector('p').textContent = c.desc;
    card.querySelectorAll('.service-list li').forEach((li, idx) => {
      if (c.items[idx]) li.textContent = c.items[idx];
    });
    if (svcBtnLabels[i]) card.querySelector('button').textContent = svcBtnLabels[i];
  });

  const blueprintsCopy = currentLang === 'ar'
    ? [
        ['نظام موقع', '2–3 أسابيع', 'بوابة الحجوزات والعمليات الذكية', 'نظام ويب متكامل للعيادات والصالونات وشركات الخدمات مع حجز أونلاين وسجل عملاء ولوحة إيرادات.'],
        ['حل ذكاء اصطناعي', '1–2 أسبوع', 'موظف استقبال ذكي 24/7 للواتساب والموقع', 'مساعد ذكي مدرب على خدماتك وأسعارك يرد على العملاء فوراً ويؤهل المهتمين للشراء.'],
        ['تطبيق موبايل', '3–5 أسابيع', 'تطبيق الطلبات وبرامج الولاء', 'تطبيق مخصص لـ iOS و Android مع كتالوج منتجات، دفع سريع، تتبع الطلب، ونقاط مكافآت.'],
        ['بورتفوليو رقمي', '5–7 أيام', 'واجهة تنفيذية واستوديو إبداعي', 'بورتفوليو تفاعلي أنيق لعرض المشاريع والخدمات مع زر تواصل مباشر عبر واتساب.'],
        ['نظام موقع', '2–4 أسابيع', 'متجر إلكتروني وإدارة مخزون مخصصة', 'متجر سريع متصل بتتبع المخزون لحظياً وتأكيد الطلبات عبر واتساب وخيارات دفع متعددة.'],
        ['حل ذكاء اصطناعي', '1–3 أسابيع', 'مساعد معرفة داخلي وأتمتة تقارير', 'اربط ملفات PDF وجداولك ببحث ذكي خاص لفريقك للحصول على إجابات وتقارير فورية.'],
      ]
    : [
        ['Website System', '2–3 Weeks', 'Smart Booking & Operations Portal', 'Complete web system for clinics, salons, or service businesses with online scheduling, client history, automated reminders, and revenue dashboard.'],
        ['AI Solution', '1–2 Weeks', '24/7 WhatsApp & Web AI Receptionist', 'An AI assistant trained on your services, pricing, and FAQs that answers customer questions instantly, qualifies leads, and hands off hot prospects to you.'],
        ['Mobile App', '3–5 Weeks', 'On-Demand Ordering & Loyalty App', 'Branded iOS & Android app with product catalog, instant checkout, order status updates, and digital loyalty rewards to drive repeat customers.'],
        ['Digital Portfolio', '5–7 Days', 'Executive & Studio Showcase', 'Sleek interactive portfolio with animated project previews, service breakdown, downloadable profile, and one-tap WhatsApp inquiry integration.'],
        ['Website System', '2–4 Weeks', 'Custom E-Commerce & Inventory Hub', 'High-speed online storefront connected to real-time stock tracking, WhatsApp order confirmations, and multi-payment support.'],
        ['AI Solution', '1–3 Weeks', 'Internal AI Knowledge & Workflow Copilot', 'Connect your PDFs, spreadsheets, and SOPs to a private AI search & drafting tool so your team gets instant answers and automated reports.'],
      ];

  document.querySelectorAll('.blueprint-card').forEach((card, i) => {
    const b = blueprintsCopy[i];
    if (!b) return;
    card.querySelector('.badge').textContent = b[0];
    card.querySelector('.timeline').textContent = b[1];
    card.querySelector('h3').textContent = b[2];
    card.querySelector('p').textContent = b[3];
    const demoLink = card.querySelector('a.blueprint-cta');
    if (demoLink) demoLink.textContent = currentLang === 'ar' ? 'جرّب الديمو الحي ↗' : 'Try Live Demo ↗';
    const reqBtn = card.querySelector('button.blueprint-cta');
    if (reqBtn) reqBtn.textContent = currentLang === 'ar' ? 'اطلب ديمو مجاني ←' : 'Request a free demo →';
  });

  const guaranteeCopy = currentLang === 'ar'
    ? [
        ['استجابة سريعة', 'تواصل مباشر مع فريقنا — بدون ردود آلية معقدة.'],
        ['ديمو مجاني 100% — بدون أي مخاطرة', 'شاهد نموذجاً حياً لفكرتك قبل أن تدفع أي مبلغ.'],
        ['باقات مرنة', 'أعجبك الديمو؟ انطلق بنسخة MVP سريعة أو نظام متكامل.'],
      ]
    : [
        ['Fast Response', 'Direct chat with our team — no automated dead ends.'],
        ['100% Free Demo — Zero Risk', 'See a working preview of your idea before you pay anything.'],
        ['Flexible Packages', 'Love the demo? Move forward with a lean MVP or full custom system.'],
      ];
  document.querySelectorAll('.guarantee-item').forEach((item, i) => {
    if (guaranteeCopy[i]) {
      item.querySelector('strong').textContent = guaranteeCopy[i][0];
      item.querySelector('span').textContent = guaranteeCopy[i][1];
    }
  });

  const footerLinksCopy = currentLang === 'ar'
    ? ['خدماتنا', 'نماذج الحلول', 'آلية العمل', 'ديمو مجاني', 'إنستغرام', 'hello@startwitheverything.com']
    : ['Services', 'Blueprints', 'Process', 'Free Demo', 'Instagram', 'hello@startwitheverything.com'];
  document.querySelectorAll('.footer-links a').forEach((a, i) => {
    if (footerLinksCopy[i]) a.textContent = footerLinksCopy[i];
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
  const phone = clientPhoneInput ? clientPhoneInput.value.trim() : '';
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
        ...(phone ? [`• الهاتف: ${phone}`] : []),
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
        ...(phone ? [`• Phone: ${phone}`] : []),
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
  clientPhoneInput,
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
