const AI_PRESETS = {
  clinic: {
    botName: { en: 'NovaCare AI Receptionist', ar: 'مساعد عيادة نوفا كير الذكي' },
    welcome: {
      en: "Hi! I'm NovaCare's 24/7 AI Receptionist. Ask me about consultation prices, working hours, or say 'Book' to schedule!",
      ar: 'أهلاً بك! أنا المساعد الذكي لعيادة نوفا كير على مدار 24 ساعة. اسألني عن الأسعار أو المواعيد أو اكتب "حجز" لتحديد موعد!',
    },
    quickReplies: {
      en: ['What are your prices?', 'Working hours?', 'Book an appointment', 'Talk to a human'],
      ar: ['ما هي الأسعار؟', 'مواعيد العمل؟', 'أريد حجز موعد', 'التحدث مع موظف'],
    },
    kb: [
      {
        keywords: ['price', 'cost', 'fee', 'سعر', 'اسعار', 'أسعار', 'بكام', 'تكلفة'],
        answer: {
          en: 'Initial Consultation is $45 (30 min) and Full Treatment Session is $95 (60 min). Would you like to book?',
          ar: 'سعر الاستشارة الأولية 45$ (30 دقيقة) وجلسة العلاج المتكاملة 95$ (60 دقيقة). هل تحب أن نحجز لك؟',
        },
      },
      {
        keywords: ['hour', 'open', 'time', 'when', 'مواعيد', 'ساعات', 'مفتوح', 'امتى'],
        answer: {
          en: 'We are open Saturday–Thursday from 9:30 AM to 6:00 PM. Instant slots are available today!',
          ar: 'نعمل من السبت إلى الخميس من 9:30 صباحاً حتى 6:00 مساءً. توجد مواعيد متاحة اليوم!',
        },
      },
    ],
  },
  store: {
    botName: { en: 'Velvet & Co. AI Concierge', ar: 'مساعد متجر فيلفيت الذكي' },
    welcome: {
      en: "Welcome to Velvet & Co.! Ask me about shipping, promo codes, returns, or say 'Order' for help!",
      ar: 'أهلاً بك في متجر فيلفيت! اسألني عن الشحن أو أكواد الخصم أو الاستبدال، أو اكتب "طلب" للمساعدة!',
    },
    quickReplies: {
      en: ['Any promo code?', 'Shipping time?', 'Return policy?', 'Help me order'],
      ar: ['هل يوجد كود خصم؟', 'مدة الشحن؟', 'سياسة الاسترجاع؟', 'مساعدة في الطلب'],
    },
    kb: [
      {
        keywords: ['promo', 'discount', 'code', 'كود', 'خصم', 'عرض'],
        answer: {
          en: 'Yes! Use code START10 at checkout for 10% off your entire order.',
          ar: 'نعم! استخدم كود START10 عند الدفع للحصول على خصم 10% على طلبك.',
        },
      },
      {
        keywords: ['ship', 'delivery', 'arrive', 'شحن', 'توصيل', 'امتى'],
        answer: {
          en: 'Orders ship same-day and arrive within 24–48 hours nationwide.',
          ar: 'يتم شحن الطلبات في نفس اليوم وتصل خلال 24 إلى 48 ساعة.',
        },
      },
    ],
  },
  realestate: {
    botName: { en: 'Skyline Realty AI Agent', ar: 'وكيل عقارات سكاي لاين الذكي' },
    welcome: {
      en: 'Hello! Looking to buy, rent, or schedule a property viewing? I can match you in seconds.',
      ar: 'أهلاً بك! هل تبحث عن شقة للبيع أو الإيجار أو حجز معاينة؟ سأساعدك في ثوانٍ.',
    },
    quickReplies: {
      en: ['Available apartments?', 'Payment plans?', 'Book a viewing', 'Speak to an agent'],
      ar: ['الشقق المتاحة؟', 'خطط السداد؟', 'حجز معاينة', 'التحدث مع مستشار'],
    },
    kb: [
      {
        keywords: ['price', 'plan', 'installment', 'سعر', 'قسط', 'سداد', 'دفع'],
        answer: {
          en: 'Units start at 10% down payment with flexible 6-year installment plans.',
          ar: 'تبدأ الوحدات بمقدم 10% مع خطط تقسيط مرنة حتى 6 سنوات.',
        },
      },
      {
        keywords: ['apartment', 'unit', 'available', 'شقة', 'شقق', 'متاح', 'وحدات'],
        answer: {
          en: 'We have 2-bedroom and 3-bedroom apartments ready for immediate viewing in New Cairo & Zayed.',
          ar: 'لدينا شقق غرفتين و3 غرف جاهزة للمعاينة الفورية في التجمع والشيخ زايد.',
        },
      },
    ],
  },
};

const I18N = {
  en: {
    ribbonHtml: '<strong>Live Demo #3</strong> by <strong>everything.</strong> — 24/7 AI Receptionist &amp; Lead Agent',
    presetClinic: 'Clinic',
    presetStore: 'Store',
    presetRealEstate: 'Real Estate',
    ribbonCta: 'Get This AI For Your Business →',
    botOnline: 'Online 24/7 • Replies in <1s',
    resetChat: 'Reset Chat',
    chatPh: 'Ask about pricing, hours, or book...',
    sendBtn: 'Send',
    kbKicker: 'Live AI Training',
    kbTitle: 'Business Knowledge Base',
    kbHint: 'Add a custom FAQ below, then ask the AI about it in the chat — it learns instantly!',
    kbKeyPh: 'Topic / Keyword (e.g. parking, visa)',
    kbAnsPh: 'AI Answer (e.g. Free valet parking available)',
    addRuleBtn: '+ Teach AI',
    leadsKicker: 'Auto-Qualification',
    leadsTitle: 'Captured Leads',
    askLead: 'Awesome! Please share your Name and Phone/WhatsApp number (e.g. "Omar, 01001234567") so our team can confirm right away.',
    leadSaved: (info) => `Got it! I've saved your request (${info}) in our system. A specialist will message you shortly!`,
    fallback: "Great question! I'm forwarding this to our team—or you can type 'Book' to leave your contact for a fast callback. (Tip: You can also teach me this answer on the right!)",
    leadTag: 'Qualified',
    emptyLeads: 'No leads captured yet. Try asking to book in the chat!',
    nextLang: 'العربية',
  },
  ar: {
    ribbonHtml: '<strong>نموذج حي #3</strong> من <strong>everything.</strong> — موظف استقبال ذكي 24/7 وصائد عملاء',
    presetClinic: 'عيادة',
    presetStore: 'متجر',
    presetRealEstate: 'عقارات',
    ribbonCta: 'اطلب هذا الذكاء الاصطناعي لعملك ←',
    botOnline: 'متصل 24/7 • يرد في أقل من ثانية',
    resetChat: 'إعادة المحادثة',
    chatPh: 'اسأل عن الأسعار، المواعيد، أو احجز...',
    sendBtn: 'إرسال',
    kbKicker: 'تدريب فوري للذكاء الاصطناعي',
    kbTitle: 'قاعدة معرفة النشاط',
    kbHint: 'أضف سؤالاً وجواباً بالأسفل، ثم اسأل الذكاء الاصطناعي عنه في المحادثة — سيتعلمه فوراً!',
    kbKeyPh: 'الكلمة المفتاحية (مثال: فيزا، ركنة)',
    kbAnsPh: 'إجابة الذكاء الاصطناعي (مثال: نقبل الدفع بالفيزا وأبل باي)',
    addRuleBtn: '+ علّم الذكاء الاصطناعي',
    leadsKicker: 'تأهيل تلقائي للعملاء',
    leadsTitle: 'العملاء المسجلون',
    askLead: 'ممتاز! من فضلك اكتب اسمك ورقم الواتساب (مثال: "عمر، 01001234567") وسيتواصل معك فريقنا فوراً.',
    leadSaved: (info) => `تم تسجيل طلبك (${info}) بنجاح! سيتواصل معك فريقنا خلال دقائق.`,
    fallback: 'سؤال رائع! يمكنك كتابة "حجز" لترك رقمك وسنتواصل معك فوراً. (تلميح: يمكنك تعليمي إجابة هذا السؤال من اللوحة الجانبية!)',
    leadTag: 'عميل مؤهل',
    emptyLeads: 'لا يوجد عملاء مسجلون بعد. جرّب طلب حجز في المحادثة!',
    nextLang: 'English',
  },
};

const LANG_KEY = 'everything_ai_lang';
const PRESET_KEY = 'everything_ai_preset';
const KB_KEY = 'everything_ai_kb_v1';

let currentLang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
let currentPresetKey = localStorage.getItem(PRESET_KEY) || 'clinic';
if (!AI_PRESETS[currentPresetKey]) currentPresetKey = 'clinic';

let awaitingLead = false;
let leads = [
  { id: 1, info: 'Heba Salem • +20 100 444 1234', source: 'AI Chat' },
];
let customRules = loadCustomRules();

function loadCustomRules() {
  try {
    const raw = localStorage.getItem(`${KB_KEY}_${currentPresetKey}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCustomRules() {
  localStorage.setItem(`${KB_KEY}_${currentPresetKey}`, JSON.stringify(customRules));
}

const chatMessages = document.getElementById('chatMessages');
const quickRepliesEl = document.getElementById('quickReplies');

function appendMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `msg msg-${sender}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function resetConversation() {
  awaitingLead = false;
  chatMessages.innerHTML = '';
  appendMessage(AI_PRESETS[currentPresetKey].welcome[currentLang], 'bot');
}

function renderQuickReplies() {
  quickRepliesEl.innerHTML = '';
  AI_PRESETS[currentPresetKey].quickReplies[currentLang].forEach((label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qr-btn';
    btn.textContent = label;
    btn.addEventListener('click', () => handleUserMessage(label));
    quickRepliesEl.appendChild(btn);
  });
}

function renderKB() {
  const list = document.getElementById('kbList');
  const presetRules = AI_PRESETS[currentPresetKey].kb;
  list.innerHTML = '';

  [...customRules, ...presetRules].forEach((rule) => {
    const div = document.createElement('div');
    div.className = 'kb-item';
    const kw = Array.isArray(rule.keywords) ? rule.keywords.slice(0, 3).join(', ') : rule.keyword;
    const ans = typeof rule.answer === 'object' ? rule.answer[currentLang] : rule.answer;
    div.innerHTML = `<strong>${kw}</strong><br /><span>${ans}</span>`;
    list.appendChild(div);
  });
}

function renderLeads() {
  const t = I18N[currentLang];
  const list = document.getElementById('leadsList');
  document.getElementById('leadCount').textContent = leads.length;
  if (leads.length === 0) {
    list.innerHTML = `<p style="font-size:0.84rem;">${t.emptyLeads}</p>`;
    return;
  }
  list.innerHTML = '';
  leads.forEach((l) => {
    const div = document.createElement('div');
    div.className = 'lead-item';
    div.innerHTML = `
      <span class="ltr-num">${l.info}</span>
      <span class="lead-tag">${t.leadTag}</span>
    `;
    list.appendChild(div);
  });
}

function getAIReply(text) {
  const t = I18N[currentLang];
  const q = text.toLowerCase();

  if (awaitingLead) {
    awaitingLead = false;
    leads.unshift({ id: Date.now(), info: text, source: 'AI Chat' });
    renderLeads();
    return t.leadSaved(text);
  }

  // Check custom rules first (so newly taught rules win immediately!)
  for (const r of customRules) {
    if (q.includes(r.keyword.toLowerCase())) {
      return r.answer;
    }
  }

  // Lead / Booking intent
  const leadTriggers = ['book', 'appointment', 'order', 'view', 'human', 'agent', 'callback', 'حجز', 'موعد', 'طلب', 'معاينة', 'موظف', 'مستشار'];
  if (leadTriggers.some((w) => q.includes(w))) {
    awaitingLead = true;
    return t.askLead;
  }

  // Preset KB
  for (const r of AI_PRESETS[currentPresetKey].kb) {
    if (r.keywords.some((k) => q.includes(k))) {
      return r.answer[currentLang];
    }
  }

  return t.fallback;
}

function handleUserMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;
  appendMessage(text, 'user');

  setTimeout(() => {
    const reply = getAIReply(text);
    appendMessage(reply, 'bot');
  }, 260);
}

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  handleUserMessage(input.value);
  input.value = '';
});

document.getElementById('resetChatBtn').addEventListener('click', resetConversation);

document.getElementById('kbForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const kw = document.getElementById('kbKeyword').value.trim();
  const ans = document.getElementById('kbAnswer').value.trim();
  if (!kw || !ans) return;
  customRules.unshift({ keyword: kw, answer: ans });
  saveCustomRules();
  e.target.reset();
  renderKB();
});

function applyPreset(key) {
  currentPresetKey = key;
  localStorage.setItem(PRESET_KEY, key);
  customRules = loadCustomRules();
  document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === key));
  applyLanguage();
}

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
});

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('ribbonLabel').innerHTML = t.ribbonHtml;
  document.getElementById('langToggle').textContent = t.nextLang;
  document.getElementById('botName').textContent = AI_PRESETS[currentPresetKey].botName[currentLang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (t[k]) el.textContent = t[k];
  });

  document.getElementById('chatInput').placeholder = t.chatPh;
  document.getElementById('kbKeyword').placeholder = t.kbKeyPh;
  document.getElementById('kbAnswer').placeholder = t.kbAnsPh;

  renderQuickReplies();
  renderKB();
  renderLeads();
  resetConversation();
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguage();
});

applyPreset(currentPresetKey);
