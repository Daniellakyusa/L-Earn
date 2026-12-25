/* L-Earn — theme, language, menu, animations and contact form */

/* ---- Storage (can be blocked in private browsing) ---- */
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* not saved */ } },
};

/* ---- Theme: light, dark or system ---- */
const THEME_KEY = 'l-earn-theme-pref';
const systemDark = matchMedia('(prefers-color-scheme: dark)');
let themePref = store.get(THEME_KEY) || 'system';

function applyTheme() {
  const dark = themePref === 'dark' || (themePref === 'system' && systemDark.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelectorAll('[data-theme-choice]').forEach(btn =>
    btn.setAttribute('aria-pressed', btn.dataset.themeChoice === themePref));
}

/* ---- Language: English is the HTML itself, French comes from i18n.js ---- */
const LANG_KEY = 'l-earn-lang';
let lang = store.get(LANG_KEY) || (navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en');
const msg = key => messages[lang][key];

const textNodes = [...document.querySelectorAll('[data-i18n]')]
  .map(el => ({ el, key: el.dataset.i18n, en: el.innerHTML }));
const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].flatMap(el =>
  el.dataset.i18nAttr.split(';').map(pair => {
    const [attr, key] = pair.split(':');
    return { el, attr, key, en: el.getAttribute(attr) };
  }));

function formatNumber(n, format) {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  if (format === 'usd') {
    const amount = n.toLocaleString(locale);
    return lang === 'fr' ? `${amount} $` : `$${amount}`;
  }
  if (format === 'percent') return lang === 'fr' ? `${n} %` : `${n}%`;
  return n.toLocaleString(locale) + (format === 'plus' ? '+' : '');
}

function applyLanguage() {
  const pick = ({ key, en }) => (lang === 'fr' && fr[key]) || en;
  document.documentElement.lang = lang;
  textNodes.forEach(node => { node.el.innerHTML = pick(node); });
  attrNodes.forEach(node => node.el.setAttribute(node.attr, pick(node)));
  document.querySelectorAll('[data-count], [data-amount]').forEach(el => {
    el.textContent = formatNumber(Number(el.dataset.count || el.dataset.amount), el.dataset.format);
  });
  document.querySelectorAll('[data-lang]').forEach(btn =>
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang));
}

/* ---- Mobile menu ---- */
function initMenu() {
  const button = document.querySelector('.hamburger');
  const panel = document.getElementById('nav-panel');
  const setOpen = open => {
    button.setAttribute('aria-expanded', open);
    panel.classList.toggle('open', open);
  };
  const isOpen = () => panel.classList.contains('open');

  button.addEventListener('click', () => setOpen(!isOpen()));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
  });
  document.addEventListener('click', e => {
    if (isOpen() && !e.target.closest('.navbar')) setOpen(false);
  });
}

/* ---- Scroll animations ---- */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const tick = now => {
    const progress = Math.min((now - start) / 1400, 1);
    const eased = 1 - (1 - progress) ** 3;
    el.textContent = formatNumber(Math.round(target * eased), el.dataset.format);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
      const el = entry.target;
      observer.unobserve(el);
      el.style.setProperty('--delay', `${i * 80}ms`);
      el.classList.add('visible');
      if (!reducedMotion.matches) el.querySelectorAll('[data-count]').forEach(countUp);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---- Back to top ---- */
function initBackToTop() {
  const button = document.getElementById('back-to-top');
  const update = () => button.classList.toggle('show', window.scrollY > 500);
  window.addEventListener('scroll', update, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0 }));
  update();
}

/* ---- Contact form ----
   Sends with EmailJS once the public key below is filled in (see EMAILJS_SETUP.md).
   Without it, tries our own server (server/server.js). If neither can send, the visitor
   gets email and WhatsApp links with their message already filled in. */
const EMAILJS_SERVICE_ID  = 'service_learnemail';
const EMAILJS_TEMPLATE_ID = 'template_learncontact';
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY';
const CONTACT_EMAIL = 'infoslearn26@gmail.com';
const CONTACT_WHATSAPP = '256783217057';

async function postJson(url, body) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
}

function sendMessage({ name, email, subject, message }) {
  if (EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY') {
    return postJson('https://api.emailjs.com/api/v1.0/email/send', {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: { from_name: name, from_email: email, reply_to: email, subject, message },
    });
  }
  if (location.protocol === 'file:') return Promise.reject(new Error('No email service configured'));
  return postJson('/api/contact', { name, email, subject, message });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const notice = form.querySelector('.form-notice');
  const button = form.querySelector('[type="submit"]');
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  function showNotice(type, text, links = []) {
    notice.className = `form-notice form-notice-${type}`;
    notice.innerHTML = `${icon(type === 'success' ? 'circle-check' : 'circle-alert')}<div></div>`;
    const body = notice.lastElementChild;
    body.append(text);
    links.forEach(([label, href]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      body.append(a);
    });
    notice.hidden = false;
    notice.scrollIntoView({ block: 'nearest' });
  }

  form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    notice.hidden = true;
    const fields = ['name', 'email', 'subject', 'message'].map(id => form.elements[id]);
    const data = Object.fromEntries(fields.map(f => [f.name, f.value.trim()]));

    const empty = fields.filter(f => !f.value.trim());
    const invalid = empty.length ? empty : fields.filter(f => !f.checkValidity());
    fields.forEach(f => f.removeAttribute('aria-invalid'));
    if (invalid.length) {
      invalid.forEach(f => f.setAttribute('aria-invalid', 'true'));
      showNotice('error', msg(empty.length ? 'required' : 'invalidEmail'));
      invalid[0].focus();
      return;
    }

    const idle = [...button.childNodes];
    button.disabled = true;
    button.innerHTML = `${icon('loader-circle')}<span>${msg('sending')}</span>`;
    try {
      await sendMessage(data);
      form.reset();
      showNotice('success', msg('sent'));
    } catch (err) {
      console.error('Contact form:', err);
      const text = `${data.message}\n\n${data.name}\n${data.email}`;
      showNotice('error', msg('failed'), [
        [msg('byEmail'), `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(text)}`],
        [msg('byWhatsApp'), `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(`${data.subject}\n\n${text}`)}`],
      ]);
    } finally {
      button.disabled = false;
      button.replaceChildren(...idle);
    }
  });
}

/* ---- Start (this file loads at the end of <body>) ---- */
applyTheme();
applyLanguage();
systemDark.addEventListener('change', applyTheme);
document.querySelectorAll('[data-theme-choice]').forEach(btn => btn.addEventListener('click', () => {
  themePref = btn.dataset.themeChoice;
  store.set(THEME_KEY, themePref);
  applyTheme();
}));
document.querySelectorAll('button[data-lang]').forEach(btn => btn.addEventListener('click', () => {
  lang = btn.dataset.lang;
  store.set(LANG_KEY, lang);
  applyLanguage();
}));
initMenu();
initReveal();
initBackToTop();
initContactForm();
