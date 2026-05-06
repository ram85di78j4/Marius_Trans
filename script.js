/* =============================================
   AutoTransportEuropa – script.js
   Mobile-first, conversie optimizată
   =============================================
   CONFIGURARE:
   1. Setează TELEGRAM_BOT_TOKEN și TELEGRAM_CHAT_ID
   2. Înlocuiește numerele de telefon și link-urile WA din HTML
   ============================================= */

// === TELEGRAM ===
const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE';
const TELEGRAM_CHAT_ID   = 'YOUR_CHAT_ID_HERE';

let currentLang = 'ro';
let sliderIndex = 0;
let sliderTimer = null;

/* =============================================
   TRADUCERI (RO / EN)
   ============================================= */
const translations = {
  ro: {
    nav_home:    'Acasă',
    nav_contact: 'Ofertă rapidă',
    nav_how:     'Cum funcționează',
    nav_reviews: 'Recenzii',
    hero_badge:    '⚡ Răspuns în 15 minute',
    hero_title:    'Îți aducem mașina din Europa în România, rapid și fără stres',
    hero_subtitle: 'Preluare în 24h. Livrare în 3–5 zile. Plătești doar la final.',
    hero_cta:      'Cere ofertă rapid',
    hero_wa:       'Scrie acum pe WhatsApp',
    hf_submit:     'Primește ofertă în 15 minute',
    hf_sub_note:   'Te sunăm rapid. Fără obligații.',
    hero_form_success: 'Cererea a fost trimisă. Te sunăm în maxim 15 minute.',
    urgency_text:  'Locuri limitate pe fiecare cursă săptămânală',
    how_cta:       'Cere ofertă acum',
    trust1: '+1200 livrări', trust2: '0 incidente', trust3: 'Asigurare inclusă',
    contact_title: 'Primește oferta ta gratuită',
    contact_sub:   'Completezi în 30 sec. Răspundem în 15 minute.',
    f_phone:       'Telefon *',
    f_from:        'Plecare *',
    f_to:          'Destinație *',
    f_vehicle:     'Tip vehicul',
    optional_toggle: '+ Detalii opționale',
    f_name_lbl:    'Nume',
    f_email_lbl:   'Email',
    f_state:       'Stare vehicul',
    f_urgency:     'Urgență',
    f_budget:      'Buget estimat (€)',
    f_date:        'Data estimată',
    f_message:     'Mesaj',
    f_submit:      'Primește oferta',
    vt1: 'Autoturism', vt2: 'SUV', vt3: 'Van / Monovolum',
    vt4: 'Pickup', vt5: 'Mașină electrică', vt6: 'Motocicletă',
    vs1: 'Funcțional', vs2: 'Nefuncțional',
    ug1: 'Normal', ug2: 'Urgent (24–48h)',
    form_success:    '✅ Cererea ta a fost trimisă! Te contactăm în 15 minute.',
    form_error:      '❌ Eroare. Contactează-ne direct pe WhatsApp.',
    form_validation: '⚠️ Completează telefonul și ruta (plecare + destinație).',
    form_sending:    '⏳ Se trimite...',
    how_title:    'Cum funcționează',
    step1_title:  'Trimiți cererea',
    step1_desc:   'Completezi formularul sau ne scrii pe WhatsApp. Răspundem în 15 minute.',
    step2_title:  'Preluăm mașina',
    step2_desc:   'Venim la adresa ta în Europa. Preluare în maxim 24–48h.',
    step3_title:  'Livrăm în 3–5 zile',
    step3_desc:   'Predăm mașina direct la adresa ta din România.',
    reviews_title: 'Ce spun clienții',
    r1_text: '„A întârziat o zi din cauza vremii, dar am fost informat constant. Mașina a ajuns în perfectă stare. Recomand cu încredere!"',
    r1_name: 'Mihai B.', r1_loc: 'București',
    r2_text: '„Preluare în aceeași zi din Franța. Livrare acasă în 5 zile. Mașina a ajuns perfectă. Prețuri corecte."',
    r2_name: 'Andrei C.', r2_loc: 'Cluj',
    r3_text: '„Al doilea transport cu ei. Serioși, punctuali, fără surprize. Singurul serviciu pe care îl recomand."',
    r3_name: 'Cristian T.', r3_loc: 'Timișoara',
    coverage_title:    'Transport auto Europa România',
    coverage_countries: 'Germania · Franța · Polonia · Italia · Belgia · Olanda',
    coverage_cta:      'Cere ofertă acum',
    safety_title: 'Siguranță garantată',
    s_item1: 'Fixare profesională cu chingi și blocatoare',
    s_item2: 'Transport autorizat UE',
    s_item3: 'Asigurare completă inclusă',
    s_item4: 'Verificare stare la preluare și livrare',
    safety_cta:   'Vreau ofertă',
    sticky_wa:    'WhatsApp',
    sticky_call:  'Sună acum',
    footer_rights: 'Toate drepturile rezervate.',
  },
  en: {
    nav_home:    'Home',
    nav_contact: 'Quick quote',
    nav_how:     'How it works',
    nav_reviews: 'Reviews',
    hero_badge:    '⚡ Reply in 15 minutes',
    hero_title:    'We bring your car from Europe to Romania, fast and stress-free',
    hero_subtitle: 'Pickup in 24h. Delivery in 3–5 days. Pay only on delivery.',
    hero_cta:      'Request a quote',
    hero_wa:       'Write on WhatsApp now',
    hf_submit:     'Get your quote in 15 minutes',
    hf_sub_note:   'We call you back fast. No obligations.',
    hero_form_success: 'Request sent. We will call you within 15 minutes.',
    urgency_text:  'Limited spots on each weekly route',
    how_cta:       'Request a quote now',
    trust1: '+1200 deliveries', trust2: '0 incidents', trust3: 'Insurance included',
    contact_title: 'Get your free quote',
    contact_sub:   'Fill in 30 sec. We reply in 15 minutes.',
    f_phone:       'Phone *',
    f_from:        'Pickup *',
    f_to:          'Destination *',
    f_vehicle:     'Vehicle type',
    optional_toggle: '+ Optional details',
    f_name_lbl:    'Name',
    f_email_lbl:   'Email',
    f_state:       'Vehicle condition',
    f_urgency:     'Urgency',
    f_budget:      'Estimated budget (€)',
    f_date:        'Estimated date',
    f_message:     'Message',
    f_submit:      'Get my quote',
    vt1: 'Car', vt2: 'SUV', vt3: 'Van / MPV',
    vt4: 'Pickup', vt5: 'Electric vehicle', vt6: 'Motorcycle',
    vs1: 'Functional', vs2: 'Non-functional',
    ug1: 'Normal', ug2: 'Urgent (24–48h)',
    form_success:    '✅ Request sent! We will contact you within 15 minutes.',
    form_error:      '❌ Error. Please contact us directly on WhatsApp.',
    form_validation: '⚠️ Please fill in phone and route (pickup + destination).',
    form_sending:    '⏳ Sending...',
    how_title:    'How it works',
    step1_title:  'Submit request',
    step1_desc:   'Fill in the form or message us on WhatsApp. We reply in 15 minutes.',
    step2_title:  'We pick up the car',
    step2_desc:   'We come to your address in Europe. Pickup within 24–48h.',
    step3_title:  'Delivered in 3–5 days',
    step3_desc:   'We deliver the car directly to your address in Romania.',
    reviews_title: 'What clients say',
    r1_text: '"Delayed one day due to weather, but I was kept informed throughout. Car arrived in perfect condition. Highly recommended!"',
    r1_name: 'Mihai B.', r1_loc: 'Bucharest',
    r2_text: '"Same-day pickup from France. Home delivery in 5 days. Car arrived perfect. Fair prices."',
    r2_name: 'Andrei C.', r2_loc: 'Cluj',
    r3_text: '"Second transport with them. Reliable, punctual, no surprises. The only service I recommend."',
    r3_name: 'Cristian T.', r3_loc: 'Timișoara',
    coverage_title:    'Car transport Europe Romania',
    coverage_countries: 'Germany · France · Poland · Italy · Belgium · Netherlands',
    coverage_cta:      'Request a quote now',
    safety_title: 'Safety guaranteed',
    s_item1: 'Professional securing with straps and locks',
    s_item2: 'EU licensed transport',
    s_item3: 'Full insurance included',
    s_item4: 'Condition check at pickup and delivery',
    safety_cta:   'I want a quote',
    sticky_wa:    'WhatsApp',
    sticky_call:  'Call now',
    footer_rights: 'All rights reserved.',
  }
};

/* =============================================
   APLICARE TRADUCERI
   ============================================= */
function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t[el.dataset.i18n];
    if (val === undefined) return;
    el.tagName === 'OPTION' ? (el.textContent = val) : (el.innerHTML = val);
  });
  document.getElementById('langBtn').textContent = lang === 'ro' ? 'EN' : 'RO';
  document.documentElement.lang = lang;
}

document.getElementById('langBtn').addEventListener('click', () => {
  currentLang = currentLang === 'ro' ? 'en' : 'ro';
  applyTranslations(currentLang);
});
applyTranslations('ro');

/* =============================================
   NAVBAR
   ============================================= */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.querySelector('i').className = open ? 'fas fa-times' : 'fas fa-bars';
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.querySelector('i').className = 'fas fa-bars';
}));

/* =============================================
   TOGGLE CÂMPURI OPȚIONALE
   ============================================= */
const toggleBtn      = document.getElementById('toggleOptional');
const optionalFields = document.getElementById('optionalFields');
toggleBtn.addEventListener('click', () => {
  const open = optionalFields.classList.toggle('open');
  toggleBtn.classList.toggle('open', open);
});

/* =============================================
   SLIDER IMAGINI
   ============================================= */
(function initSlider() {
  const sliderEl    = document.getElementById('slider');
  if (!sliderEl) return;
  const slides      = sliderEl.querySelectorAll('.slide');
  const dotsWrapper = document.getElementById('sliderDots');
  const total       = slides.length;

  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Slide ${i + 1}`);
    d.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
    dotsWrapper.appendChild(d);
  });

  function goTo(n) {
    sliderIndex = ((n % total) + total) % total;
    sliderEl.style.transform = `translateX(-${sliderIndex * 100}%)`;
    dotsWrapper.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === sliderIndex));
  }
  function startAuto() { sliderTimer = setInterval(() => goTo(sliderIndex + 1), 5000); }
  function stopAuto()  { clearInterval(sliderTimer); }

  document.getElementById('sliderNext').addEventListener('click', () => { stopAuto(); goTo(sliderIndex + 1); startAuto(); });
  document.getElementById('sliderPrev').addEventListener('click', () => { stopAuto(); goTo(sliderIndex - 1); startAuto(); });

  let tx = 0;
  sliderEl.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  sliderEl.addEventListener('touchend',   e => {
    const d = tx - e.changedTouches[0].clientX;
    if (Math.abs(d) > 48) { stopAuto(); goTo(d > 0 ? sliderIndex + 1 : sliderIndex - 1); startAuto(); }
  }, { passive: true });

  startAuto();
})();

/* =============================================
   REVEAL LA SCROLL
   ============================================= */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* =============================================
   FORMULAR – VALIDARE + TELEGRAM
   ============================================= */
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const t   = translations[currentLang];
  const btn = document.getElementById('submitBtn');
  const msg = document.getElementById('formMsg');

  msg.className = 'form-msg'; msg.textContent = '';
  document.querySelectorAll('.form-group input, .form-group select').forEach(el => el.classList.remove('error'));

  const phone = document.getElementById('f_phone').value.trim();
  const from  = document.getElementById('f_from').value.trim();
  const to    = document.getElementById('f_to').value.trim();
  let valid = true;
  if (!phone) { document.getElementById('f_phone').classList.add('error'); valid = false; }
  if (!from)  { document.getElementById('f_from').classList.add('error');  valid = false; }
  if (!to)    { document.getElementById('f_to').classList.add('error');    valid = false; }

  if (!valid) { msg.className = 'form-msg error-msg'; msg.textContent = t.form_validation; return; }

  const data = {
    phone, from, to,
    vehicle: document.getElementById('f_vehicle').value,
    name:    document.getElementById('f_name').value.trim()    || '-',
    email:   document.getElementById('f_email').value.trim()   || '-',
    state:   document.getElementById('f_state').value,
    urgency: document.getElementById('f_urgency').value,
    budget:  document.getElementById('f_budget').value ? document.getElementById('f_budget').value + ' €' : '-',
    date:    document.getElementById('f_date').value            || '-',
    message: document.getElementById('f_message').value.trim() || '-',
  };

  const telegramText =
    `🚛 *Lead nou transport auto*\n\n` +
    `📞 *Telefon:* ${data.phone}\n` +
    `🗺️ *Ruta:* ${data.from} → ${data.to}\n` +
    `🚗 *Vehicul:* ${data.vehicle} (${data.state})\n` +
    `👤 *Nume:* ${data.name}\n` +
    `📧 *Email:* ${data.email}\n` +
    `📅 *Data:* ${data.date}\n` +
    `💰 *Buget:* ${data.budget}\n` +
    `⚡ *Urgent:* ${data.urgency}\n` +
    `💬 *Mesaj:* ${data.message}`;

  btn.disabled = true; btn.textContent = t.form_sending;

  try {
    if (TELEGRAM_BOT_TOKEN !== 'YOUR_BOT_TOKEN_HERE' && TELEGRAM_CHAT_ID !== 'YOUR_CHAT_ID_HERE') {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: telegramText, parse_mode: 'Markdown' })
      });
      if (!res.ok) throw new Error();
    } else {
      await new Promise(r => setTimeout(r, 700));
      console.info('[Demo] Telegram:\n', telegramText);
    }
    msg.className = 'form-msg success'; msg.textContent = t.form_success;
    this.reset();
    optionalFields.classList.remove('open'); toggleBtn.classList.remove('open');
  } catch (err) {
    console.error('[ContactForm] Eroare trimitere Telegram:', err?.message || err);
    msg.className = 'form-msg error-msg'; msg.textContent = t.form_error;
  } finally {
    btn.disabled = false; btn.textContent = translations[currentLang].f_submit;
    msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

document.querySelectorAll('#contactForm input, #contactForm select').forEach(f =>
  f.addEventListener('input', () => f.classList.remove('error')));

/* =============================================
   HERO FORM – SUBMIT RAPID (telefon + ruta)
   ============================================= */
document.getElementById('heroForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const t   = translations[currentLang];
  const btn = document.getElementById('hfSubmit');
  const msg = document.getElementById('heroFormMsg');

  msg.className = 'form-msg'; msg.textContent = '';

  const phone = document.getElementById('hf_phone').value.trim();
  const route = document.getElementById('hf_route').value.trim();
  const vehicle = document.getElementById('hf_vehicle').value;

  let valid = true;
  if (!phone) { document.getElementById('hf_phone').classList.add('error'); valid = false; }
  if (!route) { document.getElementById('hf_route').classList.add('error'); valid = false; }

  if (!valid) {
    msg.className = 'form-msg error-msg';
    msg.textContent = t.form_validation;
    return;
  }

  btn.disabled = true; btn.textContent = t.form_sending;

  const telegramText =
    `🚛 *Lead HERO – transport auto*\n\n` +
    `📞 *Telefon:* ${phone}\n` +
    `🗺️ *Ruta:* ${route}\n` +
    `🚗 *Vehicul:* ${vehicle}`;

  try {
    if (TELEGRAM_BOT_TOKEN !== 'YOUR_BOT_TOKEN_HERE' && TELEGRAM_CHAT_ID !== 'YOUR_CHAT_ID_HERE') {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: telegramText, parse_mode: 'Markdown' })
      });
      if (!res.ok) throw new Error();
    } else {
      await new Promise(r => setTimeout(r, 700));
      console.info('[Demo] Hero form Telegram:\n', telegramText);
    }

    msg.className = 'form-msg success';
    msg.textContent = t.hero_form_success;
    this.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });

  } catch (err) {
    console.error('[HeroForm] Eroare trimitere Telegram:', err?.message || err);
    msg.className = 'form-msg error-msg';
    msg.textContent = t.form_error;
  } finally {
    btn.disabled = false;
    btn.textContent = translations[currentLang].hf_submit;
  }
});

document.querySelectorAll('#heroForm input, #heroForm select').forEach(f =>
  f.addEventListener('input', () => f.classList.remove('error')));

/* =============================================
   AUTO-FORMAT TELEFON (format: 07xx xxx xxx)
   ============================================= */
function formatPhone(input) {
  const digits = input.value.replace(/\D/g, '').substring(0, 10);
  let formatted = digits;
  if (digits.length > 7)      formatted = digits.replace(/(\d{4})(\d{3})(\d{0,3})/, '$1 $2 $3');
  else if (digits.length > 4) formatted = digits.replace(/(\d{4})(\d{0,3})/, '$1 $2');
  input.value = formatted.trim();
}
['hf_phone', 'f_phone'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => formatPhone(el));
});

/* =============================================
   NAVBAR – EFECT LA SCROLL
   ============================================= */
(function() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav-scrolled', window.scrollY > 50);
  }, { passive: true });
})();

/* =============================================
   AN COPYRIGHT DINAMIC
   ============================================= */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =============================================
   HERO BACKGROUND SLIDER
   ============================================= */
function initHeroBgSlider() {
  const slides = document.querySelectorAll('.hero-bg-slide');
  if (slides.length < 2) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}
initHeroBgSlider();
