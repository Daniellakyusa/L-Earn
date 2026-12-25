/* Shared layout for every page: edit the header, footer or <head> here, then run
     node tools/sync-layout.js
   It rewrites the blocks between <!-- layout:x --> and <!-- /layout:x --> in each
   .html file, embeds the icons each page uses, and lists any missing French text.

   Icons: <svg class="icon" aria-hidden="true"><use href="#i-NAME"/></svg>, where NAME
   is a key of icons.json (Lucide, ISC licence; WhatsApp mark from Simple Icons, CC0). */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const icons = require('./icons.json');
const EMAIL = 'infoslearn26@gmail.com';
const PHONE = '+256 783 217 057';
const WHATSAPP = 'https://wa.me/256783217057';

// Add real profiles here, e.g. { label: 'LinkedIn', icon: 'linkedin', href: 'https://…' }
const SOCIALS = [
  { label: 'Email', icon: 'mail', href: `mailto:${EMAIL}` },
  { label: 'WhatsApp', icon: 'whatsapp', href: WHATSAPP },
];

const NAV = [
  ['index', 'home', 'Home'], ['about', 'about', 'About'], ['problem', 'problem', 'Problem'],
  ['solution', 'solution', 'Solution'], ['innovation', 'innovation', 'Innovation'],
  ['budget', 'budget', 'Budget'], ['team', 'team', 'Team'], ['contact', 'contact', 'Contact'],
];
const MORE = [
  ['how-it-works', 'how', 'How It Works'], ['children', 'children', 'Children We Serve'],
  ['sustainability', 'sustain', 'Sustainability'],
];

const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const ext = href => (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
const logo = '<img src="images/logo.webp" alt="" width="48" height="48">';
const links = (list, page) => list.map(([file, key, text]) =>
  `<li><a href="${file}.html"${file === page ? ' aria-current="page"' : ''} data-i18n="nav.${key}">${text}</a></li>`
).join('\n          ');

const head = () => `
  <meta name="theme-color" content="#0B2F37">
  <link rel="icon" type="image/png" href="images/favicon.png">
  <script>
    /* Runs before first paint, so the saved theme never flashes */
    (function (d) {
      var pref = 'system';
      try { pref = localStorage.getItem('l-earn-theme-pref') || pref; } catch (e) {}
      var dark = pref === 'dark' || (pref === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
      d.dataset.theme = dark ? 'dark' : 'light';
      d.classList.add('js');
    })(document.documentElement);
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Open+Sans:wght@400;600;700&display=swap">
  <link rel="stylesheet" href="style.css">
  `;

const themeBtn = (value, name, label) =>
  `<button type="button" data-theme-choice="${value}" aria-pressed="false" aria-label="${label}" title="${label}" data-i18n-attr="aria-label:theme.${value};title:theme.${value}">${icon(name)}</button>`;

const header = page => `
  <a class="skip-link" href="#main" data-i18n="skip">Skip to content</a>
  <div class="top-banner">
    <span data-i18n="banner.text">Join our mission to empower children globally!</span>
    <a href="contact.html" class="banner-link"><span data-i18n="banner.btn">Get Involved</span>${icon('arrow-right')}</a>
  </div>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.html" class="brand" aria-label="L-Earn">${logo}<span>L-EARN</span></a>
      <button type="button" class="hamburger" aria-label="Menu" aria-expanded="false" aria-controls="nav-panel"><span></span><span></span><span></span></button>
      <div class="nav-panel" id="nav-panel">
        <nav aria-label="Main"><ul class="nav-menu">
          ${links(NAV, page)}
        </ul></nav>
        <div class="nav-controls">
          <div class="segmented" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
            <button type="button" data-lang="en" lang="en" aria-pressed="true" title="English">EN</button>
            <button type="button" data-lang="fr" lang="fr" aria-pressed="false" title="Français">FR</button>
          </div>
          <div class="segmented" role="group" aria-label="Theme" data-i18n-attr="aria-label:theme.label">
            ${themeBtn('light', 'sun', 'Light theme')}
            ${themeBtn('system', 'monitor', 'Match my device')}
            ${themeBtn('dark', 'moon', 'Dark theme')}
          </div>
        </div>
      </div>
    </div>
  </header>
  `;

const footer = (page, sprite) => `
  <footer class="footer">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="brand" aria-label="L-Earn">${logo}<span>L-EARN</span></a>
        <p data-i18n="footer.desc">Empowering vulnerable children in crisis areas through education and opportunity.</p>
        <div class="footer-socials">
          ${SOCIALS.map(s => `<a href="${s.href}"${ext(s.href)} aria-label="${s.label}" title="${s.label}">${icon(s.icon)}</a>`).join('\n          ')}
        </div>
      </div>
      <div>
        <h2 data-i18n="footer.links">Quick Links</h2>
        <ul>
          ${links(NAV, page)}
        </ul>
      </div>
      <div>
        <h2 data-i18n="footer.more">Go Further</h2>
        <ul>
          ${links(MORE, page)}
        </ul>
      </div>
      <div>
        <h2 data-i18n="footer.contact">Contact Us</h2>
        <ul class="footer-contact">
          <li><a href="mailto:${EMAIL}">${icon('mail')}${EMAIL}</a></li>
          <li><a href="${WHATSAPP}"${ext(WHATSAPP)}>${icon('whatsapp')}${PHONE}</a></li>
          <li><span>${icon('map-pin')}<span data-i18n="footer.place">Goma, DR Congo</span></span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span data-i18n="footer.copy">© 2026 L-Earn. All rights reserved.</span>
      <span class="made-with">${icon('heart')}<span data-i18n="footer.made">Built for the children of Goma</span></span>
    </div>
  </footer>
  <a href="${WHATSAPP}" class="fab-whatsapp"${ext(WHATSAPP)} aria-label="Chat on WhatsApp" title="Chat on WhatsApp" data-i18n-attr="aria-label:wa.chat;title:wa.chat">${icon('whatsapp')}</a>
  <button type="button" id="back-to-top" aria-label="Back to top" data-i18n-attr="aria-label:top">${icon('arrow-up')}</button>
  ${sprite}
  <script src="i18n.js"></script>
  <script src="script.js"></script>
  `;

function sprite(html) {
  const used = new Set([...html.matchAll(/#i-([\w-]+)/g)].map(m => m[1]));
  // Icons script.js inserts into the contact form
  if (html.includes('id="contactForm"')) ['loader-circle', 'circle-check', 'circle-alert'].forEach(i => used.add(i));
  return `<svg hidden xmlns="http://www.w3.org/2000/svg">${[...used].sort().map(name => {
    if (!icons[name]) throw new Error(`Unknown icon "${name}": add it to tools/icons.json`);
    return `<symbol id="i-${name}" viewBox="0 0 24 24">${icons[name]}</symbol>`;
  }).join('')}</svg>`;
}

function fill(html, block, content, file) {
  const re = new RegExp(`(<!-- layout:${block} -->)[\\s\\S]*?(<!-- /layout:${block} -->)`);
  if (!re.test(html)) throw new Error(`${file}: missing layout:${block} markers`);
  return html.replace(re, (_, open, close) => open + content + close);
}

const { fr } = require('../i18n.js');
const usedKeys = new Set();

for (const file of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
  const page = path.basename(file, '.html');
  const target = path.join(root, file);
  let html = fs.readFileSync(target, 'utf8');
  html = fill(html, 'head', head(), file);
  html = fill(html, 'header', header(page), file);
  html = fill(html, 'footer', footer(page, ''), file);
  html = fill(html, 'footer', footer(page, sprite(html)), file);
  fs.writeFileSync(target, html);

  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) usedKeys.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) m[1].split(';').forEach(p => usedKeys.add(p.split(':')[1]));
}

const missing = [...usedKeys].filter(k => !(k in fr));
if (missing.length) {
  console.error('Missing French text in i18n.js:\n  ' + missing.join('\n  '));
  process.exitCode = 1;
} else {
  console.log(`Layout synced. All ${usedKeys.size} text keys have French.`);
}
