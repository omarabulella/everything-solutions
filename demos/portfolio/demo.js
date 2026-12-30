const WORKS = [
  {
    id: 1,
    category: 'films',
    year: '2026',
    tag: { en: 'Commercial Film', ar: 'فيلم إعلاني' },
    title: { en: 'Echoes of Cairo', ar: 'أصداء القاهرة' },
    image: 'images/work-1.jpg',
    gradient: 'linear-gradient(135deg, #18181b 0%, #431407 100%)',
    desc: {
      en: 'A 90-second 35mm-inspired brand film exploring morning light, craftsmanship, and quiet architecture across downtown Cairo.',
      ar: 'فيلم قصير مدته 90 ثانية يستعرض إضاءة الصباح والحرفية والعمارة في قلب القاهرة.',
    },
  },
  {
    id: 2,
    category: 'creative',
    year: '2026',
    tag: { en: 'Editorial Campaign', ar: 'حملة تصوير' },
    title: { en: 'Monolith Fall Lookbook', ar: 'كتالوج خريف مونوليث' },
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    desc: {
      en: 'Minimalist studio portraiture and brutalist set design for an independent menswear label launch.',
      ar: 'تصوير بورتريه استوديو بأسلوب بسيط وتصميم ديكور معماري لإطلاق علامة أزياء مستقلة.',
    },
  },
  {
    id: 3,
    category: 'films',
    year: '2025',
    tag: { en: 'Music Visual', ar: 'فيديو كليب' },
    title: { en: 'Midnight Frequency', ar: 'تردد منتصف الليل' },
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
    desc: {
      en: 'Single-take nocturnal choreography lit with practical tungsten tubes and anamorphic lenses.',
      ar: 'تصوير ليلي بلقطة واحدة متصلة باستخدام عدسات أنامورفيك وإضاءة درامية.',
    },
  },
  {
    id: 4,
    category: 'creative',
    year: '2025',
    tag: { en: 'Visual Identity', ar: 'إخراج فني' },
    title: { en: 'Sand & Silence', ar: 'رمال وصمت' },
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #292524 0%, #78350f 100%)',
    desc: {
      en: 'Photographic series and print monograph shot in Siwa Oasis focusing on negative space and natural shadow.',
      ar: 'سلسلة فوتوغرافية وكتاب مطبوع تم تصويره في واحة سيوة يركز على الظل والفراغ.',
    },
  },
];

const I18N = {
  en: {
    ribbonHtml: '<strong>Live Demo #4</strong> by <strong>everything.</strong> — Editorial Portfolio',
    ribbonCta: 'Get This Portfolio →',
    edLogo: 'KAREEM NOUR',
    navFilms: 'Films',
    navCreative: 'Creative',
    navAbout: 'About',
    navContact: 'Contact',
    heroKicker: 'Director & Visual Storyteller',
    heroTitle: 'Cinema, Stillness<br /><em>&amp;</em> Visual Direction.',
    workKicker: 'Selected Archive',
    workTitle: 'Works & Commissions',
    filterAll: 'All',
    aboutKicker: 'Biography',
    aboutTitle: 'Crafting Atmosphere Through Frame & Light',
    aboutText: 'Based between Cairo and Dubai, Kareem directs commercial films, music visuals, and editorial photography campaigns for fashion houses, cultural institutions, and independent artists.',
    statFilms: 'Directed Films',
    statExhibitions: 'Campaigns',
    statSince: 'Active Since',
    contactKicker: 'Inquiries',
    contactTitle: 'Available for Selected Commissions',
    contactBtn: 'Request a Portfolio Like This →',
    nextLang: 'العربية',
  },
  ar: {
    ribbonHtml: '<strong>نموذج حي #4</strong> من <strong>everything.</strong> — بورتفوليو إبداعي سينمائي',
    ribbonCta: 'اطلب بورتفوليو مثل هذا ←',
    edLogo: 'كريم نور',
    navFilms: 'أفلام',
    navCreative: 'إبداعي',
    navAbout: 'نبذة',
    navContact: 'تواصل',
    heroKicker: 'مخرج ومدير تصوير بصري',
    heroTitle: 'السينما، السكون<br /><em>و</em>الإخراج البصري.',
    workKicker: 'الأرشيف المختار',
    workTitle: 'الأعمال والمشاريع',
    filterAll: 'الكل',
    aboutKicker: 'السيرة الذاتية',
    aboutTitle: 'صناعة الأجواء عبر الكادر والضوء',
    aboutText: 'بين القاهرة ودبي، يخرج كريم أفلاماً إعلانية وكليبات موسيقية وحملات تصوير تحريرية لدور الأزياء والمؤسسات الثقافية والفنانين المستقلين.',
    statFilms: 'فيلم مُخرج',
    statExhibitions: 'حملة إعلانية',
    statSince: 'يعمل منذ',
    contactKicker: 'للتواصل والعمل',
    contactTitle: 'متاح لمشاريع مختارة',
    contactBtn: 'اطلب بورتفوليو مثل هذا ←',
    nextLang: 'English',
  },
};

let currentLang = localStorage.getItem('everything_ed_lang') === 'ar' ? 'ar' : 'en';
let activeFilter = 'all';

function render() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('ribbonLabel').innerHTML = t.ribbonHtml;
  document.getElementById('langToggle').textContent = t.nextLang;
  document.getElementById('edLogo').textContent = t.edLogo;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (t[k]) {
      if (k === 'heroTitle') el.innerHTML = t[k];
      else el.textContent = t[k];
    }
  });

  const grid = document.getElementById('editorialGrid');
  const list = activeFilter === 'all' ? WORKS : WORKS.filter((w) => w.category === activeFilter);
  grid.innerHTML = '';

  list.forEach((w) => {
    const card = document.createElement('article');
    card.className = 'ed-card';
    card.innerHTML = `
      <div class="ed-frame" style="background:${w.gradient};">
        <img src="${w.image}" alt="${w.title[currentLang]}" loading="lazy" />
      </div>
      <div class="ed-meta">
        <span>${w.tag[currentLang]}</span>
        <span>${w.year}</span>
      </div>
      <h3>${w.title[currentLang]}</h3>
    `;
    card.addEventListener('click', () => openLightbox(w));
    grid.appendChild(card);
  });
}

const lightbox = document.getElementById('lightbox');
function openLightbox(work) {
  const vis = document.getElementById('lbVisual');
  vis.style.background = work.gradient;
  vis.innerHTML = `<img src="${work.image}" alt="${work.title[currentLang]}" />`;
  document.getElementById('lbMeta').textContent = `${work.tag[currentLang]} • ${work.year}`;
  document.getElementById('lbTitle').textContent = work.title[currentLang];
  document.getElementById('lbDesc').textContent = work.desc[currentLang];
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

document.getElementById('lbClose').addEventListener('click', () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

document.querySelectorAll('.gf-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.gf-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

document.querySelectorAll('[data-filter-link]').forEach((link) => {
  link.addEventListener('click', () => {
    activeFilter = link.dataset.filterLink;
    document.querySelectorAll('.gf-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === activeFilter));
    render();
  });
});

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('everything_ed_lang', currentLang);
  render();
});

render();
