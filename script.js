/* ============================================================
   L-EARN — Main Script
   Responsive · Dark/Light · Bilingual (EN/FR) · Animations
   ============================================================ */

/* ---- TRANSLATIONS ---- */
const translations = {
  en: {
    // Banner
    'banner.badge':   'New',
    'banner.text':    'Join our mission to empower children globally!',
    'banner.btn':     'Get Involved',
    // Nav
    'nav.home':       'Home',
    'nav.about':      'About',
    'nav.problem':    'Problem',
    'nav.solution':   'Solution',
    'nav.innovation': 'Innovation',
    'nav.budget':     'Budget',
    'nav.team':       'Team',
    'nav.contact':    'Contact',
    // Hero
    'hero.badge':     '🎖 Empowering the Next Generation',
    'hero.title':     'Learn & <span class="accent">Earn</span> for Children in Crisis',
    'hero.sub':       'An innovative platform helping vulnerable children in Goma, DRC — where education becomes their lifeline and reward.',
    'hero.btn1':      'Donate Now',
    'hero.btn2':      'Contact Us',
    // Services
    'svc.label':      'What We Do',
    'svc.title':      'Our Core Services',
    'svc.1.title':    'Education Support',
    'svc.1.text':     'Direct learning tools, kiosks and tailored curriculum for children without schooling options.',
    'svc.2.title':    'Financial Aid',
    'svc.2.text':     'Rewarding scholars through milestone achievements — they earn while they learn.',
    'svc.3.title':    'Community Support',
    'svc.3.text':     'Integrating local mentors and infrastructure to build lasting safety nets.',
    // Stats
    'stats.label':    'Our Impact',
    'stats.title':    'Numbers That Matter',
    'stat.1.text':    'Children Reached',
    'stat.2.text':    'Distributed Awards',
    'stat.3.text':    'Kiosks Deployed',
    'stat.4.text':    'Commitment',
    // CTA
    'cta.label':      'Take Action',
    'cta.title':      'Be Part of the Change',
    'cta.sub':        'Your support transforms lives. Partner with us to bring education and opportunity to every child.',
    'cta.btn1':       'Donate Now',
    'cta.btn2':       'Learn More',
    // Footer
    'footer.desc':    'Empowering vulnerable children in crisis areas through education and opportunity.',
    'footer.links':   'Quick Links',
    'footer.contact': 'Contact Us',
    'footer.follow':  'Follow Us',
    'footer.copy':    '© 2026 L-Earn. All rights reserved.',
    // Form
    'form.name':    'Full Name',
    'form.email':   'Email Address',
    'form.subject': 'Subject',
    'form.message': 'Your Message',
    'form.send':    'Send Message',
    // Page heroes
    'about.hero':       'About <span class="accent">Us</span>',
    'problem.hero':     'The <span class="accent">Problem</span>',
    'solution.hero':    'Our <span class="accent">Solution</span>',
    'innovation.hero':  'Our <span class="accent">Innovation</span>',
    'budget.hero':      'Our <span class="accent">Budget</span>',
    'team.hero':        'Our <span class="accent">Team</span>',
    'contact.hero':     'Contact <span class="accent">Us</span>',
  },
  fr: {
    'banner.badge':   'Nouveau',
    'banner.text':    'Rejoignez notre mission pour autonomiser les enfants dans le monde !',
    'banner.btn':     'S\'impliquer',
    'nav.home':       'Accueil',
    'nav.about':      'À propos',
    'nav.problem':    'Problème',
    'nav.solution':   'Solution',
    'nav.innovation': 'Innovation',
    'nav.budget':     'Budget',
    'nav.team':       'Équipe',
    'nav.contact':    'Contact',
    'hero.badge':     '🎖 Autonomiser la Prochaine Génération',
    'hero.title':     'Apprendre & <span class="accent">Gagner</span> pour les Enfants en Crise',
    'hero.sub':       'Une plateforme innovante aidant les enfants vulnérables à Goma, RDC — où l\'éducation devient leur planche de salut.',
    'hero.btn1':      'Faire un Don',
    'hero.btn2':      'Nous Contacter',
    'svc.label':      'Ce que Nous Faisons',
    'svc.title':      'Nos Services Principaux',
    'svc.1.title':    'Soutien Éducatif',
    'svc.1.text':     'Outils d\'apprentissage, kiosques et programmes adaptés aux enfants sans accès à l\'école.',
    'svc.2.title':    'Aide Financière',
    'svc.2.text':     'Récompenser les élèves à chaque étape franchie — ils gagnent en apprenant.',
    'svc.3.title':    'Soutien Communautaire',
    'svc.3.text':     'Intégration de mentors locaux et d\'infrastructures pour des filets de sécurité durables.',
    'stats.label':    'Notre Impact',
    'stats.title':    'Des Chiffres Qui Comptent',
    'stat.1.text':    'Enfants Atteints',
    'stat.2.text':    'Prix Distribués',
    'stat.3.text':    'Kiosques Déployés',
    'stat.4.text':    'Engagement',
    'cta.label':      'Passer à l\'Action',
    'cta.title':      'Faites Partie du Changement',
    'cta.sub':        'Votre soutien transforme des vies. Associez-vous à nous pour offrir éducation et opportunité à chaque enfant.',
    'cta.btn1':       'Faire un Don',
    'cta.btn2':       'En Savoir Plus',
    'footer.desc':    'Autonomiser les enfants vulnérables dans les zones de crise grâce à l\'éducation.',
    'footer.links':   'Liens Rapides',
    'footer.contact': 'Contactez-Nous',
    'footer.follow':  'Suivez-Nous',
    'footer.copy':    '© 2026 L-Earn. Tous droits réservés.',
    'form.name':    'Nom Complet',
    'form.email':   'Adresse Email',
    'form.subject': 'Sujet',
    'form.message': 'Votre Message',
    'form.send':    'Envoyer le Message',
    'about.hero':       'À <span class="accent">Propos</span>',
    'problem.hero':     'Le <span class="accent">Problème</span>',
    'solution.hero':    'Notre <span class="accent">Solution</span>',
    'innovation.hero':  'Notre <span class="accent">Innovation</span>',
    'budget.hero':      'Notre <span class="accent">Budget</span>',
    'team.hero':        'Notre <span class="accent">Équipe</span>',
    'contact.hero':     'Nous <span class="accent">Contacter</span>',
  }
};

/* ---- LANGUAGE ---- */
let currentLang = localStorage.getItem('l-earn-lang') || 'en';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) ||
         (translations['en'] && translations['en'][key]) || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });
  // Update html lang attribute
  document.documentElement.lang = currentLang;
  // Update active lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('l-earn-lang', lang);
  applyTranslations();
}

/* ---- DARK / LIGHT THEME ---- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('l-earn-theme', theme);
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.innerHTML = theme === 'dark'
      ? `<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg>`
      : `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

/* ---- HAMBURGER ---- */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu   = document.querySelector('.nav-menu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('active');
    hamburger.classList.toggle('open', open);
  });

  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('open');
    });
  });
}

/* ---- SCROLL REVEAL ---- */
function initScrollReveal() {
  const els = document.querySelectorAll(
    '.service-box, .problem-card, .feature-card, .innovation-card, ' +
    '.sustainability-card, .team-card, .step, .budget-item, ' +
    '.stat-card, .children-card, .contact-item'
  );
  els.forEach(el => el.classList.add('reveal'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const step = target / (duration / 16);
  let val = 0;
  const timer = setInterval(() => {
    val += step;
    if (val >= target) {
      el.textContent = target.toLocaleString() + suffix;
      clearInterval(timer);
    } else {
      if (target >= 1000) {
        el.textContent = (val / 1000).toFixed(1) + 'K' + suffix;
      } else {
        el.textContent = Math.floor(val) + suffix;
      }
    }
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.dataset.target || el.textContent;
        const num = parseInt(raw.replace(/[^0-9]/g, ''));
        const suffix = raw.replace(/[0-9,]/g, '').replace('K', '').replace('k', '');
        if (!isNaN(num)) animateCounter(el, num, suffix);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

/* ---- NAVBAR SCROLL ---- */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = '';
    }
  });
}

/* ---- BACK TO TOP ---- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- BUDGET PROGRESS BARS ---- */
function initBudgetBars() {
  const bars = document.querySelectorAll('.budget-progress');
  if (!bars.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.budget-progress').forEach(bar => {
          const w = bar.dataset.width || bar.style.width;
          bar.style.width = '0';
          setTimeout(() => { bar.style.width = w; }, 150);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(bar => {
    if (!bar.dataset.width) bar.dataset.width = bar.style.width || '50%';
    const section = bar.closest('section') || bar.closest('.budget-section');
    if (section && !section._budgetObserved) {
      section._budgetObserved = true;
      obs.observe(section);
    }
  });
}

/* ---- CONTACT FORM (EmailJS — no server needed) ---- */
/*
   EmailJS credentials — replace these with your own from https://emailjs.com
   Service ID  : create a service connected to your Gmail
   Template ID : create a template with variables {{from_name}}, {{from_email}}, {{subject}}, {{message}}
   Public Key  : found in Account → API Keys
*/
const EMAILJS_SERVICE_ID  = 'service_learnemail';
const EMAILJS_TEMPLATE_ID = 'template_learncontact';
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY';

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // ── Inject EmailJS SDK once ─────────────────────────────
  if (!window.emailjs) {
    const script  = document.createElement('script');
    script.src    = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.onload = () => {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      console.log('EmailJS ready');
    };
    document.head.appendChild(script);
  }

  // ── Helpers ─────────────────────────────────────────────
  function clearNotice() {
    const old = form.querySelector('.form-notice');
    if (old) old.remove();
  }

  function showNotice(msg, type /* 'success' | 'error' */) {
    clearNotice();
    const div       = document.createElement('div');
    div.className   = 'form-notice form-notice--' + type;
    div.innerHTML   = msg;
    form.insertBefore(div, form.firstChild);
    div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ── Submit handler ───────────────────────────────────────
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearNotice();

    const name    = (document.getElementById('name')?.value    || '').trim();
    const email   = (document.getElementById('email')?.value   || '').trim();
    const subject = (document.getElementById('subject')?.value || '').trim();
    const message = (document.getElementById('message')?.value || '').trim();

    // Validation
    if (!name || !email || !subject || !message) {
      showNotice(
        currentLang === 'fr'
          ? '⚠️ Veuillez remplir tous les champs.'
          : '⚠️ Please fill in all fields.',
        'error'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNotice(
        currentLang === 'fr'
          ? '⚠️ Adresse email invalide.'
          : '⚠️ Please enter a valid email address.',
        'error'
      );
      return;
    }

    // Loading state
    const btn  = form.querySelector('.submit-btn');
    const orig = btn ? btn.innerHTML : '';
    if (btn) {
      btn.innerHTML = `<i class="fa fa-spinner fa-spin"></i> ${
        currentLang === 'fr' ? 'Envoi en cours…' : 'Sending…'
      }`;
      btn.disabled = true;
    }

    // Wait for EmailJS SDK to load if it's still loading
    if (typeof emailjs === 'undefined') {
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  name,
          from_email: email,
          subject:    subject,
          message:    message,
          reply_to:   email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      showNotice(
        currentLang === 'fr'
          ? `✅ Merci <strong>${name}</strong> ! Votre message a bien été envoyé.`
          : `✅ Thank you <strong>${name}</strong>! Your message has been sent.`,
        'success'
      );
      form.reset();

    } catch (err) {
      console.error('EmailJS error:', err);
      const detail = err?.text || err?.message || '';
      showNotice(
        currentLang === 'fr'
          ? `❌ Erreur d'envoi${detail ? ' : ' + detail : ''}. Réessayez ou écrivez-nous directement.`
          : `❌ Send failed${detail ? ': ' + detail : ''}. Please try again or email us directly.`,
        'error'
      );
    } finally {
      if (btn) {
        btn.innerHTML = orig;
        btn.disabled  = false;
      }
    }
  });
}

/* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = document.querySelector('.navbar')?.offsetHeight || 0;
      window.scrollTo({ top: target.offsetTop - offset - 10, behavior: 'smooth' });
    });
  });
}

/* ---- ACTIVE NAV LINK ---- */
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  const savedTheme = localStorage.getItem('l-earn-theme') || 'light';
  applyTheme(savedTheme);

  // Language
  applyTranslations();

  // Bind lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });

  // Bind theme toggle
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Everything else
  initHamburger();
  initScrollReveal();
  initCounters();
  initNavbarScroll();
  initBackToTop();
  initBudgetBars();
  initContactForm();
  initSmoothScroll();
  initActiveNav();
});

/* ---- Developer console message ---- */
console.log('%c🎖 L-EARN', 'font-size:22px;font-weight:700;color:#D4AF37;');
console.log('%cEmpowering children in crisis areas through education and opportunity.', 'color:#1A73E8;');
