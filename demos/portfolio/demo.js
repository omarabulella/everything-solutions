const PORTFOLIO_PRESETS = {
  founder: {
    accent: '#f472b6',
    initial: { en: 'K', ar: 'ك' },
    name: { en: 'Karim Mansour', ar: 'كريم منصور' },
    role: { en: 'Product Founder & Tech Strategist', ar: 'مؤسس منتجات رقمية ومستشار تقني' },
    avail: { en: 'Available for Advisory & Projects', ar: 'متاح للاستشارات والمشاريع' },
    bio: {
      en: 'Helping startups go from zero to 10,000+ users through clean product design, AI workflows, and scalable web systems.',
      ar: 'أساعد الشركات الناشئة على الانتقال من الفكرة إلى أكثر من 10,000 مستخدم عبر تصميم منتجات ذكية وأنظمة قابلة للتوسع.',
    },
    stats: [
      { value: '18+', label: { en: 'Products Shipped', ar: 'منتج تم إطلاقه' } },
      { value: '4.9/5', label: { en: 'Client Rating', ar: 'تقييم العملاء' } },
      { value: '6 Yrs', label: { en: 'Experience', ar: 'سنوات خبرة' } },
    ],
    skills: {
      en: ['Product Strategy', 'SaaS Architecture', 'AI Automation', 'UX Systems', 'Growth Funnels'],
      ar: ['استراتيجية المنتجات', 'أنظمة SaaS', 'أتمتة الذكاء الاصطناعي', 'تجربة المستخدم', 'قنوات النمو'],
    },
    projects: [
      {
        tag: { en: 'SaaS Platform', ar: 'منصة SaaS' },
        title: { en: 'PayFlow Billing Portal', ar: 'بوابة PayFlow للفواتير' },
        desc: {
          en: 'Redesigned onboarding and automated recurring invoices for B2B teams.',
          ar: 'إعادة تصميم تجربة التسجيل وأتمتة الفواتير المتكررة للشركات.',
        },
        metrics: [
          { val: '+42%', lbl: { en: 'Activation Rate', ar: 'نسبة التفعيل' } },
          { val: '14 Days', lbl: { en: 'Launch Time', ar: 'مدة الإطلاق' } },
        ],
      },
      {
        tag: { en: 'AI Copilot', ar: 'مساعد ذكي' },
        title: { en: 'SupportGPT Desk', ar: 'نظام الدعم SupportGPT' },
        desc: {
          en: 'Built a bilingual WhatsApp & web AI agent cutting ticket volume in half.',
          ar: 'بناء مساعد ذكي ثنائي اللغة للواتساب والموقع خفّض التذاكر للنصف.',
        },
        metrics: [
          { val: '-58%', lbl: { en: 'Support Load', ar: 'عبء الدعم' } },
          { val: '<1.2s', lbl: { en: 'Reply Speed', ar: 'سرعة الرد' } },
        ],
      },
      {
        tag: { en: 'Mobile App', ar: 'تطبيق موبايل' },
        title: { en: 'FitTrack Coaching', ar: 'تطبيق FitTrack للتدريب' },
        desc: {
          en: 'Cross-platform iOS & Android app with workout plans and subscriptions.',
          ar: 'تطبيق iOS و Android متكامل لخطط التدريب والاشتراكات الشهرية.',
        },
        metrics: [
          { val: '12K+', lbl: { en: 'Active Users', ar: 'مستخدم نشط' } },
          { val: '4.8★', lbl: { en: 'Store Rating', ar: 'تقييم المتجر' } },
        ],
      },
    ],
  },
  architect: {
    accent: '#22d3ee',
    initial: { en: 'S', ar: 'س' },
    name: { en: 'Salma El-Masry', ar: 'سلمى المصري' },
    role: { en: 'Interior Architect & 3D Studio Lead', ar: 'مهندسة ديكور ومديرة تصميم ثلاثي الأبعاد' },
    avail: { en: 'Booking Q1 Residential & Commercial', ar: 'متاحة لمشاريع الربع الأول' },
    bio: {
      en: 'Crafting modern luxury interiors, retail spaces, and architectural visualizations across Cairo & Dubai.',
      ar: 'تصميم المساحات السكنية والتجارية الفاخرة والنماذج ثلاثية الأبعاد في القاهرة ودبي.',
    },
    stats: [
      { value: '45+', label: { en: 'Spaces Delivered', ar: 'مشروع منفذ' } },
      { value: '12', label: { en: 'Design Awards', ar: 'جائزة تصميم' } },
      { value: '8 Yrs', label: { en: 'Experience', ar: 'سنوات خبرة' } },
    ],
    skills: {
      en: ['Interior Architecture', '3D Visualization', 'Retail Concepts', 'Lighting Design', 'Turnkey Supervision'],
      ar: ['التصميم الداخلي', 'التصوير ثلاثي الأبعاد', 'تصميم المتاجر', 'تصميم الإضاءة', 'الإشراف الكامل'],
    },
    projects: [
      {
        tag: { en: 'Hospitality', ar: 'ضيافة' },
        title: { en: 'Nile Lounge & Bistro', ar: 'لاونج ومطعم النيل' },
        desc: {
          en: 'Warm minimalist dining space with custom acoustic paneling and lighting.',
          ar: 'تصميم مطعم عصري دافئ بإضاءة مخصصة وعزل صوتي أنيق.',
        },
        metrics: [
          { val: '380 m²', lbl: { en: 'Total Area', ar: 'المساحة الكلية' } },
          { val: '6 Weeks', lbl: { en: 'Execution', ar: 'مدة التنفيذ' } },
        ],
      },
      {
        tag: { en: 'Residential', ar: 'سكني' },
        title: { en: 'Zayed Modern Villa', ar: 'فيلا مودرن بالشيخ زايد' },
        desc: {
          en: 'Full architectural renovation with indoor-outdoor glass living room.',
          ar: 'تجديد معماري كامل مع واجهات زجاجية متصلة بالحديقة.',
        },
        metrics: [
          { val: '520 m²', lbl: { en: 'Built Area', ar: 'المساحة' } },
          { val: '100%', lbl: { en: 'On-Time', ar: 'التسليم بالموعد' } },
        ],
      },
      {
        tag: { en: 'Commercial', ar: 'تجاري' },
        title: { en: 'Aura Flagship Boutique', ar: 'بوتيك أورا الرئيسي' },
        desc: {
          en: 'Custom display fixtures and interactive digital mirror experience.',
          ar: 'تجهيزات عرض مخصصة وتجربة تسوق تفاعلية.',
        },
        metrics: [
          { val: '+35%', lbl: { en: 'Foot Traffic', ar: 'زيادة الزوار' } },
          { val: '4 Weeks', lbl: { en: 'Turnaround', ar: 'مدة التسليم' } },
        ],
      },
    ],
  },
  agency: {
    accent: '#a78bfa',
    initial: { en: 'N', ar: 'ن' },
    name: { en: 'NorthStar Creative', ar: 'نورث ستار الإبداعية' },
    role: { en: 'Brand, Motion & Digital Studio', ar: 'استوديو هوية بصرية وموشن وتصميم رقمي' },
    avail: { en: 'Accepting 2 New Retainers', ar: 'متاحون لمشروعين جديدين' },
    bio: {
      en: 'We help ambitious brands stand out with sharp visual identities, launch videos, and high-converting websites.',
      ar: 'نساعد العلامات الطموحة على التميز بهوية بصرية قوية وفيديوهات إطلاق ومواقع عالية التحويل.',
    },
    stats: [
      { value: '60+', label: { en: 'Brands Launched', ar: 'براند تم إطلاقه' } },
      { value: '3.2x', label: { en: 'Avg. ROI', ar: 'متوسط العائد' } },
      { value: '12', label: { en: 'Team Members', ar: 'عضو بالفريق' } },
    ],
    skills: {
      en: ['Brand Identity', 'Motion Reels', 'Web Design', 'UI/UX', 'Launch Campaigns'],
      ar: ['الهوية البصرية', 'موشن ريلز', 'تصميم المواقع', 'UI/UX', 'حملات الإطلاق'],
    },
    projects: [
      {
        tag: { en: 'Rebrand', ar: 'إعادة بناء هوية' },
        title: { en: 'RoastCraft Identity', ar: 'هوية روست كرافت' },
        desc: {
          en: 'Complete packaging system, typography, and social launch kit.',
          ar: 'نظام تغليف متكامل وخطوط وهوية إطلاق للسوشيال ميديا.',
        },
        metrics: [
          { val: '2.4x', lbl: { en: 'Sales Lift', ar: 'نمو المبيعات' } },
          { val: '10 Days', lbl: { en: 'Delivery', ar: 'مدة التسليم' } },
        ],
      },
      {
        tag: { en: 'Launch Video', ar: 'فيديو إطلاق' },
        title: { en: 'PulseTech Product Film', ar: 'فيلم إطلاق PulseTech' },
        desc: {
          en: '30-second 3D motion reel generating 180K organic views.',
          ar: 'فيديو موشن 30 ثانية حقق 180 ألف مشاهدة طبيعية.',
        },
        metrics: [
          { val: '180K', lbl: { en: 'Organic Views', ar: 'مشاهدة' } },
          { val: '940+', lbl: { en: 'Leads', ar: 'عميل محتمل' } },
        ],
      },
      {
        tag: { en: 'Web Showcase', ar: 'موقع تعريفي' },
        title: { en: 'Apex Advisory Portal', ar: 'بوابة أبيكس للاستشارات' },
        desc: {
          en: 'Bilingual executive site with instant WhatsApp booking.',
          ar: 'موقع تنفيذي ثنائي اللغة مع حجز فوري عبر واتساب.',
        },
        metrics: [
          { val: '+64%', lbl: { en: 'Inquiries', ar: 'الاستفسارات' } },
          { val: '99/100', lbl: { en: 'Speed Score', ar: 'سرعة الموقع' } },
        ],
      },
    ],
  },
};

const I18N = {
  en: {
    ribbonHtml: '<strong>Live Demo #4</strong> by <strong>everything.</strong> — Digital Portfolio Showcase',
    pFounder: 'Founder',
    pArchitect: 'Architect',
    pAgency: 'Agency',
    ribbonCta: 'Get Your Portfolio →',
    bookCallBtn: 'Request Similar Portfolio',
    shareBtn: 'Share Profile Link',
    workTitle: 'Selected Case Studies',
    workHint: 'Click any project to view full impact details',
    skillsTitle: 'Core Capabilities',
    viewCase: 'View Case Study →',
    modalCta: 'Build a Portfolio Like This',
    copiedToast: 'Portfolio link copied!',
    nextLang: 'العربية',
  },
  ar: {
    ribbonHtml: '<strong>نموذج حي #4</strong> من <strong>everything.</strong> — معرض الأعمال الرقمي (بورتفوليو)',
    pFounder: 'مؤسس',
    pArchitect: 'مهندس ديكور',
    pAgency: 'وكالة',
    ribbonCta: 'اطلب بورتفوليو خاص بك ←',
    bookCallBtn: 'اطلب بورتفوليو مشابه',
    shareBtn: 'مشاركة رابط البورتفوليو',
    workTitle: 'أبرز المشاريع ودراسات الحالة',
    workHint: 'اضغط على أي مشروع لعرض تفاصيل النتائج',
    skillsTitle: 'المهارات والخبرات',
    viewCase: 'عرض دراسة الحالة ←',
    modalCta: 'ابنِ بورتفوليو مثل هذا',
    copiedToast: 'تم نسخ رابط البورتفوليو!',
    nextLang: 'English',
  },
};

let currentLang = localStorage.getItem('everything_port_lang') === 'ar' ? 'ar' : 'en';
let currentPresetKey = localStorage.getItem('everything_port_preset') || 'founder';
if (!PORTFOLIO_PRESETS[currentPresetKey]) currentPresetKey = 'founder';

function renderPortfolio() {
  const t = I18N[currentLang];
  const p = PORTFOLIO_PRESETS[currentPresetKey];

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.style.setProperty('--accent', p.accent);

  document.getElementById('ribbonLabel').innerHTML = t.ribbonHtml;
  document.getElementById('langToggle').textContent = t.nextLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (t[k]) el.textContent = t[k];
  });

  document.getElementById('profileAvatar').textContent = p.initial[currentLang];
  document.getElementById('availText').textContent = p.avail[currentLang];
  document.getElementById('profileName').textContent = p.name[currentLang];
  document.getElementById('profileRole').textContent = p.role[currentLang];
  document.getElementById('profileBio').textContent = p.bio[currentLang];

  const statsStrip = document.getElementById('statsStrip');
  statsStrip.innerHTML = p.stats
    .map((s) => `<div class="stat-card"><strong>${s.value}</strong><span>${s.label[currentLang]}</span></div>`)
    .join('');

  const projectsGrid = document.getElementById('projectsGrid');
  projectsGrid.innerHTML = '';
  p.projects.forEach((proj, idx) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <span class="project-tag">${proj.tag[currentLang]}</span>
      <h3>${proj.title[currentLang]}</h3>
      <p>${proj.desc[currentLang]}</p>
      <span class="project-link">${t.viewCase}</span>
    `;
    card.addEventListener('click', () => openCaseModal(idx));
    projectsGrid.appendChild(card);
  });

  document.getElementById('skillsWrap').innerHTML = p.skills[currentLang]
    .map((sk) => `<span class="skill-chip">${sk}</span>`)
    .join('');
}

const caseModal = document.getElementById('caseModal');
function openCaseModal(idx) {
  const proj = PORTFOLIO_PRESETS[currentPresetKey].projects[idx];
  document.getElementById('caseTag').textContent = proj.tag[currentLang];
  document.getElementById('caseTitle').textContent = proj.title[currentLang];
  document.getElementById('caseSummary').textContent = proj.desc[currentLang];
  document.getElementById('caseMetrics').innerHTML = proj.metrics
    .map((m) => `<div class="metric-pill"><strong>${m.val}</strong><span>${m.lbl[currentLang]}</span></div>`)
    .join('');
  caseModal.classList.add('open');
  caseModal.setAttribute('aria-hidden', 'false');
}

document.getElementById('closeCaseBtn').addEventListener('click', () => {
  caseModal.classList.remove('open');
  caseModal.setAttribute('aria-hidden', 'true');
});

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPresetKey = btn.dataset.preset;
    localStorage.setItem('everything_port_preset', currentPresetKey);
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === currentPresetKey));
    renderPortfolio();
  });
});

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('everything_port_lang', currentLang);
  renderPortfolio();
});

document.getElementById('copyProfileBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
  } catch {
    // ignore
  }
  const toast = document.getElementById('toast');
  toast.textContent = I18N[currentLang].copiedToast;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
});

document.querySelectorAll('.preset-btn').forEach((b) => {
  b.classList.toggle('active', b.dataset.preset === currentPresetKey);
});
renderPortfolio();
