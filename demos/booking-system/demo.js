/**
 * DEMO PRESETS — Switch live between Clinic, Salon, or Consulting in 1 click!
 */
const INDUSTRY_PRESETS = {
  clinic: {
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    photo: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80',
    rating: { en: '★ 4.9 (320+ Verified Patients)', ar: '★ 4.9 (أكثر من 320 تقييم موثق)' },
    heroHeadline: { en: 'Modern Care & Effortless Scheduling.', ar: 'رعاية حديثة وحجز مواعيد في ثوانٍ.' },
    heroSub: { en: 'Choose your specialist, pick a slot, and get instant confirmation.', ar: 'اختر طبيبك وحدد الموعد المناسب مع تأكيد فوري.' },
    businessName: { en: 'NovaCare Clinic', ar: 'عيادة نوفا كير' },
    tagline: { en: 'Smart Appointments & Care', ar: 'حجوزات ذكية ورعاية متكاملة' },
    initial: { en: 'N', ar: 'ن' },
    currency: { en: '$', ar: 'ج.م ' },
    services: [
      { id: 'consult', name: { en: 'Initial Consultation', ar: 'استشارة أولية' }, duration: { en: '30 min', ar: '30 دقيقة' }, price: 45 },
      { id: 'session', name: { en: 'Full Treatment Session', ar: 'جلسة علاج متكاملة' }, duration: { en: '60 min', ar: '60 دقيقة' }, price: 95 },
      { id: 'followup', name: { en: 'Follow-Up & Review', ar: 'متابعة ومراجعة' }, duration: { en: '20 min', ar: '20 دقيقة' }, price: 30 },
      { id: 'vip', name: { en: 'VIP Complete Checkup', ar: 'فحص شامل VIP' }, duration: { en: '90 min', ar: '90 دقيقة' }, price: 150 },
    ],
    staff: [
      { id: 'karim', en: 'Dr. Karim', ar: 'د. كريم', role: { en: 'Lead Specialist • ★ 4.9', ar: 'أخصائي أول • ★ 4.9' }, photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80' },
      { id: 'nadia', en: 'Dr. Nadia', ar: 'د. نادية', role: { en: 'Consultant • ★ 5.0', ar: 'استشاري • ★ 5.0' }, photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80' },
      { id: 'omar', en: 'Dr. Omar', ar: 'د. عمر', role: { en: 'Senior Care • ★ 4.8', ar: 'طبيب أول • ★ 4.8' }, photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80' },
    ],
    reviews: [
      { author: 'Mona R.', text: { en: 'Booked online in 20 seconds and walked straight into my appointment without waiting.', ar: 'حجزت أونلاين في 20 ثانية ودخلت في موعدي مباشرة بدون أي انتظار.' } },
      { author: 'Tarek H.', text: { en: 'Dr. Karim explained everything clearly. Instant WhatsApp confirmation was super helpful.', ar: 'د. كريم شرح كل شيء بوضوح، والتأكيد الفوري كان ممتازاً.' } },
      { author: 'Lina S.', text: { en: 'Cleanest clinic experience in town—easy rescheduling when my meeting ran late.', ar: 'أفضل تجربة عيادة، وسهولة تعديل الموعد كانت رائعة جداً.' } },
    ],
  },
  salon: {
    accent: '#db2777',
    accentSoft: '#fdf2f8',
    photo: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
    rating: { en: '★ 4.9 (540+ Happy Clients)', ar: '★ 4.9 (أكثر من 540 عميلة سعيدة)' },
    heroHeadline: { en: 'Luxury Beauty, Styled On Your Schedule.', ar: 'جمالك وعنايتك بموعد محجوز مسبقاً.' },
    heroSub: { en: 'Reserve hair, skin, and spa sessions with our top stylists.', ar: 'احجزي جلسات الشعر والبشرة والسبا مع أفضل الخبيرات.' },
    businessName: { en: 'Aura Beauty Studio', ar: 'ستوديو أورا للتجميل' },
    tagline: { en: 'Hair, Skin & Luxury Spa', ar: 'العناية بالشعر والبشرة والسبا' },
    initial: { en: 'A', ar: 'أ' },
    currency: { en: '$', ar: 'ج.م ' },
    services: [
      { id: 'hair', name: { en: 'Signature Hair Styling', ar: 'تصفيف شعر احترافي' }, duration: { en: '45 min', ar: '45 دقيقة' }, price: 55 },
      { id: 'skin', name: { en: 'HydraFacial Glow', ar: 'جلسة نضارة هيدرافيشل' }, duration: { en: '60 min', ar: '60 دقيقة' }, price: 110 },
      { id: 'spa', name: { en: 'Relaxing Spa Ritual', ar: 'جلسة سبا واسترخاء' }, duration: { en: '75 min', ar: '75 دقيقة' }, price: 130 },
      { id: 'bridal', name: { en: 'VIP Glam Package', ar: 'باقة التألق VIP' }, duration: { en: '120 min', ar: '120 دقيقة' }, price: 220 },
    ],
    staff: [
      { id: 'salma', en: 'Salma', ar: 'سلمى', role: { en: 'Creative Director • ★ 5.0', ar: 'مديرة التجميل • ★ 5.0' }, photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80' },
      { id: 'hana', en: 'Hana', ar: 'هنا', role: { en: 'Skin Expert • ★ 4.9', ar: 'خبيرة بشرة • ★ 4.9' }, photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80' },
      { id: 'mariam', en: 'Mariam', ar: 'مريم', role: { en: 'Spa Therapist • ★ 4.9', ar: 'أخصائية سبا • ★ 4.9' }, photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80' },
    ],
    reviews: [
      { author: 'Nour A.', text: { en: 'Loved picking my exact stylist and time slot without calling the front desk.', ar: 'أحببت اختيار الخبيرة والموعد بنفسي بدون الحاجة للاتصال.' } },
      { author: 'Dina K.', text: { en: 'HydraFacial with Hana was unreal—studio atmosphere is pure luxury.', ar: 'جلسة الهيدرافيشل مع هنا كانت مذهلة والمكان راقٍ جداً.' } },
      { author: 'Yara M.', text: { en: 'My go-to studio every month. Zero waiting time.', ar: 'مكاني المفضل كل شهر، بدون أي تأخير في المواعيد.' } },
    ],
  },
  consulting: {
    accent: '#0284c7',
    accentSoft: '#f0f9ff',
    photo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    rating: { en: '★ 5.0 (110+ Executive Sessions)', ar: '★ 5.0 (أكثر من 110 جلسة استشارية)' },
    heroHeadline: { en: 'Strategic Clarity for Growing Teams.', ar: 'رؤية استراتيجية واضحة لنمو أعمالك.' },
    heroSub: { en: 'Book 1-on-1 discovery calls, tech audits, and growth workshops.', ar: 'احجز جلسات الاستكشاف والتقييم التقني وورش النمو.' },
    businessName: { en: 'Apex Advisory', ar: 'أبيكس للاستشارات' },
    tagline: { en: 'Business, Tech & Growth Sessions', ar: 'استشارات الأعمال والتقنية والنمو' },
    initial: { en: 'X', ar: 'أ' },
    currency: { en: '$', ar: 'ج.م ' },
    services: [
      { id: 'discovery', name: { en: 'Strategy Discovery Call', ar: 'جلسة استكشاف استراتيجية' }, duration: { en: '30 min', ar: '30 دقيقة' }, price: 60 },
      { id: 'audit', name: { en: 'Business & Tech Audit', ar: 'تقييم الأعمال والتقنية' }, duration: { en: '60 min', ar: '60 دقيقة' }, price: 140 },
      { id: 'roadmap', name: { en: 'Growth Roadmap Workshop', ar: 'ورشة خارطة النمو' }, duration: { en: '90 min', ar: '90 دقيقة' }, price: 240 },
      { id: 'retainer', name: { en: 'Executive Advisory Day', ar: 'يوم استشارات تنفيذي' }, duration: { en: '3 hrs', ar: '3 ساعات' }, price: 450 },
    ],
    staff: [
      { id: 'tarek', en: 'Tarek', ar: 'طارق', role: { en: 'Managing Partner • ★ 5.0', ar: 'شريك إداري • ★ 5.0' }, photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80' },
      { id: 'nour', en: 'Nour', ar: 'نور', role: { en: 'AI & Tech Lead • ★ 4.9', ar: 'خبيرة تقنية • ★ 4.9' }, photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80' },
      { id: 'amr', en: 'Amr', ar: 'عمرو', role: { en: 'Growth Advisor • ★ 4.9', ar: 'مستشار نمو • ★ 4.9' }, photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80' },
    ],
    reviews: [
      { author: 'Sherif N.', text: { en: 'One 60-minute Tech Audit saved our startup 3 months of wasted engineering.', ar: 'جلسة تقييم واحدة وفرت على شركتنا 3 شهور من العمل.' } },
      { author: 'Heba G.', text: { en: 'Clear roadmap, transparent pricing, and super easy scheduling.', ar: 'خطة واضحة وأسعار شفافة وحجز سلس جداً.' } },
      { author: 'Ziad W.', text: { en: 'Best advisory investment we made this quarter.', ar: 'أفضل استثمار استشاري قمنا به هذا الربع.' } },
    ],
  },
};

const TIME_SLOTS = ['09:30', '11:00', '12:30', '14:00', '15:30', '17:00'];

const I18N = {
  en: {
    ribbonHtml: '<strong>Live Demo #1</strong> by <strong>everything.</strong> — Switch industries live!',
    tabClient: 'Client Booking View',
    tabAdmin: 'Owner Dashboard',
    ribbonCta: 'Get This For Your Business →',
    indClinic: 'Clinic',
    indSalon: 'Salon',
    indConsulting: 'Consulting',
    dateToday: 'Today',
    dateTomorrow: 'Tomorrow',
    openPill: 'Open Today • Instant Confirmation',
    bookTitle: 'Book Your Appointment',
    bookSubtitle: 'Select a service, specialist, and available time slot in under 30 seconds.',
    step1: '1. Choose a Service',
    step2: '2. Select Specialist',
    step3: '3. Pick Date & Time',
    slotsLabel: 'Available Slots',
    step4: '4. Your Details',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Layla Hassan',
    phoneLabel: 'WhatsApp / Phone *',
    phonePlaceholder: 'e.g. +20 100 555 0192',
    confirmBtn: 'Confirm Appointment',
    summaryTitle: 'Booking Summary',
    sumBizLabel: 'Business',
    sumSvcLabel: 'Service',
    sumStaffLabel: 'Specialist',
    sumDtLabel: 'Date & Time',
    sumTotalLabel: 'Total',
    tipTitle: 'Try the Owner Dashboard!',
    tipDesc: 'Submit a booking here, then click <strong>Owner Dashboard</strong> in the top bar to see it appear live.',
    adminKicker: 'Operations Portal',
    adminTitle: "Today's Schedule & Revenue",
    resetBtn: 'Reset Demo Data',
    newBookingBtn: '+ New Booking',
    kpiTotalLabel: 'Total Bookings',
    kpiTotalSub: 'Active in system',
    kpiConfirmedLabel: 'Confirmed',
    kpiConfirmedSub: 'Ready to serve',
    kpiPendingLabel: 'Pending Review',
    kpiPendingSub: 'Needs confirmation',
    kpiRevLabel: 'Projected Revenue',
    kpiRevSub: 'From non-cancelled bookings',
    tableTitle: 'Appointments',
    filterAll: 'All',
    filterConfirmed: 'Confirmed',
    filterPending: 'Pending',
    filterCompleted: 'Completed',
    thClient: 'Client',
    thService: 'Service',
    thStaff: 'Specialist',
    thDate: 'Date & Time',
    thPrice: 'Price',
    thStatus: 'Status',
    thActions: 'Actions',
    modalTitle: 'Appointment Booked!',
    modalAdminBtn: 'View in Owner Dashboard',
    modalCloseBtn: 'Close',
    emptyTable: 'No appointments in this filter.',
    selectSlotTip: 'Select an available slot',
    selectSlotAlert: 'Please select an available time slot.',
    atWord: 'at',
    statusMap: { Confirmed: 'Confirmed', Pending: 'Pending', Completed: 'Completed', Cancelled: 'Cancelled' },
    actConfirm: 'Confirm',
    actComplete: 'Complete',
    actCancel: 'Cancel',
    nextLangLabel: 'العربية',
    tr1Title: 'Instant Confirmation',
    tr1Sub: 'No waiting for callbacks',
    tr2Title: 'Verified Specialists',
    tr2Sub: 'Top-rated professionals',
    tr3Title: 'Flexible Rescheduling',
    tr3Sub: 'Free up to 12h before',
    tr4Title: 'Transparent Pricing',
    tr4Sub: 'Zero hidden fees',
    revKicker: 'Client Feedback',
    revTitle: 'Trusted by Hundreds of Returning Clients',
  },
  ar: {
    ribbonHtml: '<strong>نموذج حي #1</strong> من <strong>everything.</strong> — بدّل المجال بنقرة واحدة!',
    tabClient: 'واجهة حجز العميل',
    tabAdmin: 'لوحة تحكم المالك',
    ribbonCta: 'اطلب هذا النظام لعملك ←',
    indClinic: 'عيادة',
    indSalon: 'صالون',
    indConsulting: 'استشارات',
    dateToday: 'اليوم',
    dateTomorrow: 'غداً',
    openPill: 'مفتوح اليوم • تأكيد فوري',
    bookTitle: 'احجز موعدك الآن',
    bookSubtitle: 'اختر الخدمة والأخصائي والموعد المتاح في أقل من 30 ثانية.',
    step1: '1. اختر الخدمة',
    step2: '2. اختر الأخصائي',
    step3: '3. حدد التاريخ والوقت',
    slotsLabel: 'المواعيد المتاحة',
    step4: '4. بياناتك',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'مثال: ليلى حسن',
    phoneLabel: 'واتساب / رقم الهاتف *',
    phonePlaceholder: 'مثال: 01005550192',
    confirmBtn: 'تأكيد الحجز',
    summaryTitle: 'ملخص الحجز',
    sumBizLabel: 'النشاط',
    sumSvcLabel: 'الخدمة',
    sumStaffLabel: 'الأخصائي',
    sumDtLabel: 'التاريخ والوقت',
    sumTotalLabel: 'الإجمالي',
    tipTitle: 'جرّب لوحة تحكم المالك!',
    tipDesc: 'أكمل الحجز هنا، ثم اضغط على <strong>لوحة تحكم المالك</strong> في الشريط العلوي لمشاهدته فورياً.',
    adminKicker: 'بوابة العمليات',
    adminTitle: 'جدول اليوم والإيرادات',
    resetBtn: 'إعادة ضبط البيانات',
    newBookingBtn: '+ حجز جديد',
    kpiTotalLabel: 'إجمالي الحجوزات',
    kpiTotalSub: 'نشطة في النظام',
    kpiConfirmedLabel: 'مؤكدة',
    kpiConfirmedSub: 'جاهزة للاستقبال',
    kpiPendingLabel: 'قيد المراجعة',
    kpiPendingSub: 'بانتظار التأكيد',
    kpiRevLabel: 'الإيرادات المتوقعة',
    kpiRevSub: 'من الحجوزات غير الملغاة',
    tableTitle: 'المواعيد',
    filterAll: 'الكل',
    filterConfirmed: 'مؤكدة',
    filterPending: 'قيد المراجعة',
    filterCompleted: 'مكتملة',
    thClient: 'العميل',
    thService: 'الخدمة',
    thStaff: 'الأخصائي',
    thDate: 'التاريخ والوقت',
    thPrice: 'السعر',
    thStatus: 'الحالة',
    thActions: 'إجراءات',
    modalTitle: 'تم تسجيل الحجز بنجاح!',
    modalAdminBtn: 'عرض في لوحة المالك',
    modalCloseBtn: 'إغلاق',
    emptyTable: 'لا توجد مواعيد في هذا التصنيف.',
    selectSlotTip: 'اختر موعداً متاحاً',
    selectSlotAlert: 'من فضلك اختر موعداً متاحاً أولاً.',
    atWord: 'الساعة',
    statusMap: { Confirmed: 'مؤكد', Pending: 'قيد المراجعة', Completed: 'مكتمل', Cancelled: 'ملغي' },
    actConfirm: 'تأكيد',
    actComplete: 'إتمام',
    actCancel: 'إلغاء',
    nextLangLabel: 'English',
    tr1Title: 'تأكيد فوري',
    tr1Sub: 'بدون انتظار مكالمات',
    tr2Title: 'خبراء معتمدون',
    tr2Sub: 'أعلى تقييمات العملاء',
    tr3Title: 'تعديل مرن للموعد',
    tr3Sub: 'مجاناً قبل 12 ساعة',
    tr4Title: 'أسعار شفافة',
    tr4Sub: 'بدون أي رسوم خفية',
    revKicker: 'آراء العملاء',
    revTitle: 'موثوق من مئات العملاء الدائمين',
  },
};

const STORAGE_KEY = 'everything_booking_demo_v3';
const LANG_KEY = 'everything_booking_lang';
const INDUSTRY_KEY = 'everything_booking_industry';

let currentLang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
let currentIndustry = localStorage.getItem(INDUSTRY_KEY) || 'clinic';
if (!INDUSTRY_PRESETS[currentIndustry]) currentIndustry = 'clinic';

function dateOffsetISO(days = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function getSeedBookings() {
  const today = dateOffsetISO(0);
  const preset = INDUSTRY_PRESETS[currentIndustry];
  return [
    {
      id: 1,
      client: 'Salma Mahmoud',
      phone: '+20 101 234 5678',
      serviceId: preset.services[1].id,
      staffId: preset.staff[0].id,
      date: today,
      time: '11:00',
      price: preset.services[1].price,
      status: 'Confirmed',
    },
    {
      id: 2,
      client: 'Youssef Adel',
      phone: '+20 112 987 6543',
      serviceId: preset.services[0].id,
      staffId: preset.staff[1].id,
      date: today,
      time: '14:00',
      price: preset.services[0].price,
      status: 'Pending',
    },
    {
      id: 3,
      client: 'Mona Tarek',
      phone: '+20 122 444 9911',
      serviceId: preset.services[3].id,
      staffId: preset.staff[2].id,
      date: today,
      time: '09:30',
      price: preset.services[3].price,
      status: 'Completed',
    },
  ];
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${currentIndustry}`);
    if (!raw) return getSeedBookings();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getSeedBookings();
  } catch {
    return getSeedBookings();
  }
}

let preset = INDUSTRY_PRESETS[currentIndustry];
let bookings = loadBookings();
let selectedService = preset.services[0];
let selectedStaff = preset.staff[0];
let selectedSlot = null;
let activeStatusFilter = 'all';

function saveBookings() {
  localStorage.setItem(`${STORAGE_KEY}_${currentIndustry}`, JSON.stringify(bookings));
}

function getServiceName(serviceId) {
  const svc = preset.services.find((s) => s.id === serviceId);
  return svc ? svc.name[currentLang] : serviceId;
}

function getStaffName(staffId) {
  const st = preset.staff.find((s) => s.id === staffId);
  return st ? st[currentLang] : staffId;
}

const bookingDateInput = document.getElementById('bookingDate');
bookingDateInput.value = dateOffsetISO(0);
bookingDateInput.min = dateOffsetISO(0);

// Quick Date Chips
const qdateButtons = document.querySelectorAll('.qdate-btn');
qdateButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const offset = Number(btn.dataset.offset);
    bookingDateInput.value = dateOffsetISO(offset);
    qdateButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSlot = null;
    renderSlots();
    updateSummary();
  });
});

bookingDateInput.addEventListener('change', () => {
  qdateButtons.forEach((b) => b.classList.remove('active'));
  selectedSlot = null;
  renderSlots();
  updateSummary();
});

// Industry Switcher
function applyIndustry(indKey) {
  currentIndustry = indKey;
  localStorage.setItem(INDUSTRY_KEY, indKey);
  preset = INDUSTRY_PRESETS[indKey];
  document.documentElement.style.setProperty('--accent', preset.accent);
  document.documentElement.style.setProperty('--accent-soft', preset.accentSoft);

  document.querySelectorAll('.ind-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.industry === indKey);
  });

  bookings = loadBookings();
  selectedService = preset.services[0];
  selectedStaff = preset.staff[0];
  selectedSlot = null;
  applyLanguage();
}

document.querySelectorAll('.ind-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyIndustry(btn.dataset.industry));
});

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  document.getElementById('ribbonLabel').innerHTML = t.ribbonHtml;
  document.getElementById('langToggle').textContent = t.nextLangLabel;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (key === 'tipDesc') {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  document.getElementById('brandName').textContent = preset.businessName[currentLang];
  document.getElementById('brandTagline').textContent = preset.tagline[currentLang];
  document.getElementById('brandInitial').textContent = preset.initial[currentLang];
  document.getElementById('sumBusiness').textContent = preset.businessName[currentLang];

  const heroPhoto = document.getElementById('heroPhoto');
  if (heroPhoto && preset.photo) heroPhoto.src = preset.photo;
  const heroRating = document.getElementById('heroRating');
  if (heroRating && preset.rating) heroRating.textContent = preset.rating[currentLang];
  const heroHeadline = document.getElementById('heroHeadline');
  if (heroHeadline && preset.heroHeadline) heroHeadline.textContent = preset.heroHeadline[currentLang];
  const heroSub = document.getElementById('heroSub');
  if (heroSub && preset.heroSub) heroSub.textContent = preset.heroSub[currentLang];

  document.getElementById('customerName').placeholder = t.namePlaceholder;
  document.getElementById('customerPhone').placeholder = t.phonePlaceholder;

  renderServices();
  renderStaff();
  renderReviews();
  renderSlots();
  updateSummary();
  if (adminView.classList.contains('active')) renderAdmin();
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguage();
});

// View Switcher
const switchButtons = document.querySelectorAll('.switch-btn');
const clientView = document.getElementById('clientView');
const adminView = document.getElementById('adminView');

function switchView(view) {
  switchButtons.forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  clientView.classList.toggle('active', view === 'client');
  adminView.classList.toggle('active', view === 'admin');
  if (view === 'admin') renderAdmin();
}

switchButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// Render Services
function renderServices() {
  const container = document.getElementById('serviceOptions');
  container.innerHTML = '';
  const curr = preset.currency[currentLang];
  preset.services.forEach((svc) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `option-card ${selectedService.id === svc.id ? 'selected' : ''}`;
    btn.innerHTML = `
      <strong>${svc.name[currentLang]}</strong>
      <span>${svc.duration[currentLang]} • ${curr}${svc.price}</span>
    `;
    btn.addEventListener('click', () => {
      selectedService = svc;
      renderServices();
      updateSummary();
    });
    container.appendChild(btn);
  });
}

// Render Staff Cards with Photos
function renderStaff() {
  const container = document.getElementById('staffOptions');
  container.innerHTML = '';
  preset.staff.forEach((person) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `staff-card ${selectedStaff.id === person.id ? 'selected' : ''}`;
    btn.innerHTML = `
      <img src="${person.photo}" alt="${person[currentLang]}" class="staff-avatar" loading="lazy" />
      <div class="staff-meta">
        <strong>${person[currentLang]}</strong>
        <span>${person.role[currentLang]}</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      selectedStaff = person;
      renderStaff();
      renderSlots();
      updateSummary();
    });
    container.appendChild(btn);
  });
}

// Render Reviews
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid || !preset.reviews) return;
  grid.innerHTML = preset.reviews
    .map(
      (r) => `
      <article class="review-card">
        <div class="review-stars">★★★★★</div>
        <p>"${r.text[currentLang]}"</p>
        <small>— ${r.author}</small>
      </article>`
    )
    .join('');
}

// Render Time Slots
function renderSlots() {
  const container = document.getElementById('slotGrid');
  const dateVal = bookingDateInput.value;
  const takenTimes = bookings
    .filter((b) => b.date === dateVal && b.staffId === selectedStaff.id && b.status !== 'Cancelled')
    .map((b) => b.time);

  if (selectedSlot && takenTimes.includes(selectedSlot)) {
    selectedSlot = null;
  }

  container.innerHTML = '';
  TIME_SLOTS.forEach((slot) => {
    const isTaken = takenTimes.includes(slot);
    if (!selectedSlot && !isTaken) {
      selectedSlot = slot;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `slot-btn ${selectedSlot === slot ? 'selected' : ''}`;
    btn.textContent = slot;
    btn.disabled = isTaken;
    btn.addEventListener('click', () => {
      selectedSlot = slot;
      renderSlots();
      updateSummary();
    });
    container.appendChild(btn);
  });
}

function updateSummary() {
  const t = I18N[currentLang];
  const curr = preset.currency[currentLang];
  document.getElementById('sumService').textContent = selectedService.name[currentLang];
  document.getElementById('sumStaff').textContent = selectedStaff[currentLang];
  document.getElementById('sumDateTime').textContent = selectedSlot
    ? `${bookingDateInput.value} ${t.atWord} ${selectedSlot}`
    : t.selectSlotTip;
  document.getElementById('sumPrice').textContent = `${curr}${selectedService.price}`;
}

// Handle Form Submission
const confirmModal = document.getElementById('confirmModal');
const modalSummaryText = document.getElementById('modalSummaryText');

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = I18N[currentLang];
  if (!selectedSlot) {
    alert(t.selectSlotAlert);
    return;
  }

  const client = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();

  const newBooking = {
    id: Date.now(),
    client,
    phone,
    serviceId: selectedService.id,
    staffId: selectedStaff.id,
    date: bookingDateInput.value,
    time: selectedSlot,
    price: selectedService.price,
    status: 'Pending',
  };

  bookings.unshift(newBooking);
  saveBookings();

  modalSummaryText.textContent =
    currentLang === 'ar'
      ? `${client}، تم جدولة ${selectedService.name.ar} مع ${selectedStaff.ar} يوم ${bookingDateInput.value} الساعة ${selectedSlot}.`
      : `${client}, your ${selectedService.name.en} with ${selectedStaff.en} is scheduled for ${bookingDateInput.value} at ${selectedSlot}.`;

  confirmModal.classList.add('open');
  confirmModal.setAttribute('aria-hidden', 'false');

  e.target.reset();
  bookingDateInput.value = dateOffsetISO(0);
  selectedSlot = null;
  renderSlots();
  updateSummary();
});

document.getElementById('closeModalBtn').addEventListener('click', () => {
  confirmModal.classList.remove('open');
  confirmModal.setAttribute('aria-hidden', 'true');
});

document.getElementById('viewInAdminBtn').addEventListener('click', () => {
  confirmModal.classList.remove('open');
  confirmModal.setAttribute('aria-hidden', 'true');
  switchView('admin');
});

// Render Admin Dashboard
function renderAdmin() {
  const t = I18N[currentLang];
  const curr = preset.currency[currentLang];
  const activeBookings = bookings.filter((b) => b.status !== 'Cancelled');
  const confirmedCount = bookings.filter((b) => b.status === 'Confirmed').length;
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const revenue = activeBookings.reduce((sum, b) => sum + b.price, 0);

  document.getElementById('kpiTotal').textContent = bookings.length;
  document.getElementById('kpiConfirmed').textContent = confirmedCount;
  document.getElementById('kpiPending').textContent = pendingCount;
  document.getElementById('kpiRevenue').textContent = `${curr}${revenue}`;

  const tbody = document.getElementById('bookingsTableBody');
  const filtered =
    activeStatusFilter === 'all'
      ? bookings
      : bookings.filter((b) => b.status === activeStatusFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;">${t.emptyTable}</td></tr>`;
    return;
  }

  tbody.innerHTML = '';
  filtered.forEach((b) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <strong>${b.client}</strong><br />
        <small class="ltr-num" style="color:#64748b">${b.phone}</small>
      </td>
      <td>${getServiceName(b.serviceId)}</td>
      <td>${getStaffName(b.staffId)}</td>
      <td><span class="ltr-num">${b.date} • ${b.time}</span></td>
      <td><strong>${curr}${b.price}</strong></td>
      <td><span class="status-badge status-${b.status}">${t.statusMap[b.status] || b.status}</span></td>
      <td>
        <div class="action-group">
          ${b.status === 'Pending' ? `<button type="button" class="mini-btn" data-act="Confirmed" data-id="${b.id}">${t.actConfirm}</button>` : ''}
          ${b.status === 'Confirmed' ? `<button type="button" class="mini-btn" data-act="Completed" data-id="${b.id}">${t.actComplete}</button>` : ''}
          ${b.status !== 'Cancelled' && b.status !== 'Completed' ? `<button type="button" class="mini-btn" data-act="Cancelled" data-id="${b.id}">${t.actCancel}</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const nextStatus = btn.dataset.act;
      bookings = bookings.map((item) => (item.id === id ? { ...item, status: nextStatus } : item));
      saveBookings();
      renderAdmin();
    });
  });
}

document.querySelectorAll('.status-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeStatusFilter = tab.dataset.status;
    document.querySelectorAll('.status-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderAdmin();
  });
});

document.getElementById('resetDemoBtn').addEventListener('click', () => {
  bookings = getSeedBookings();
  saveBookings();
  renderAdmin();
});

document.getElementById('goToClientBtn').addEventListener('click', () => switchView('client'));

// Initialize
applyIndustry(currentIndustry);
