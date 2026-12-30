/**
 * EVERYTHING SOLUTIONS — Configuration
 * Replace WHATSAPP_BUSINESS_NUMBER with your WhatsApp Business number:
 * Use country code + number, digits only (no "+", spaces, or dashes).
 * Example: '201001234567' (Egypt) or '14155552671' (US)
 */
const WHATSAPP_BUSINESS_NUMBER = 'YOUR_WHATSAPP_NUMBER';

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
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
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
  const name = clientNameInput.value.trim() || '[Your Name]';
  const company = companyNameInput.value.trim();
  const service = serviceTypeSelect.value;
  const scope = projectScopeSelect.value;
  const timeline = timelineSelect.value;
  const details = projectDetailsInput.value.trim() || '[Project details]';

  const lines = [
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

// Live preview updates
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

updatePreview();

// Form submit -> Open WhatsApp Business chat
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleanPhone = sanitizePhone(WHATSAPP_BUSINESS_NUMBER);
    const message = buildWhatsAppMessage();

    if (!cleanPhone) {
      showToast('Set your WhatsApp Business number in app.js first (currently placeholder).');
      return;
    }

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your free demo request...');
  });
}

// Copy message fallback
if (copyMessageBtn) {
  copyMessageBtn.addEventListener('click', async () => {
    const text = buildWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Free demo request copied to clipboard!');
    } catch {
      showToast('Could not copy automatically — please copy from the preview box.');
    }
  });
}

// Pre-select service from Hero pills, Service cards, or Blueprints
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

// Blueprint category filtering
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

// Mobile nav toggle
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
