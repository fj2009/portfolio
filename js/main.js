/* ==========================================================================
   Portfolio — ItoxCard
   JavaScript sin dependencias: idioma (ES/EN), tema, navbar, menú móvil y
   carrusel de tecnologías. El texto en español vive en index.html; aquí solo
   están las traducciones al inglés.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ----------------------------- Utilidades ----------------------------- */
  function qa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ----------------------------- Traducciones ----------------------------- */
  var EN = {
    navAria: 'Main',
    navAbout: 'About',
    navStack: 'Stack',
    navFocus: 'Focus',
    navProjects: 'Projects',
    navContact: 'Contact',
    skip: 'Skip to content',
    heroRole: 'Cybersecurity · Electronics · Automation',
    heroProjects: 'View projects',
    heroGithub: 'GitHub ↗',
    scrollHint: 'Scroll down',
    aboutTitle: 'About',
    aboutText: "I'm passionate about cybersecurity, networking and electronics. I build my own tools —pentesting, applied cryptography, AI agents and web— with a focus on offline operation, minimal dependencies and clear documentation.",
    factFocus: 'Focus',
    factFocusValue: 'Cybersecurity · Applied cryptography · Electronics',
    factStack: 'Stack',
    factStackValue: 'Python · FastAPI · Next.js · PostgreSQL · Docker',
    factGithub: 'GitHub',
    stackTitle: 'Stack',
    groupSec: 'Security and networking',
    groupLang: 'Languages',
    groupBackend: 'Backend, data and AI',
    groupHardware: 'Hardware and automation',
    groupBlockchain: 'Blockchain and SSI',
    techElectronics: 'Electronics',
    techEmbedded: 'Embedded systems',
    techAutomation: 'Industrial automation',
    techLadder: 'Ladder logic',
    techSSI: 'Self-sovereign identity (SSI)',
    focusTitle: 'Focus',
    focus1Title: 'Cybersecurity and pentesting',
    focus1Text: 'I automate authorized audits end to end: running tools, capturing evidence and generating technical reports signed with Ed25519.',
    focus2Title: 'Applied cryptography and hardware',
    focus2Text: 'I study real ciphers and protocols in my own labs, such as Crypto1 on MIFARE Classic, while keeping electronics and industrial automation in the picture.',
    focus3Title: 'AI and automation',
    focus3Text: 'I build voice agents and autonomous systems that run on their own 24/7, with local AI when the project allows it and dark dashboards to keep an eye on them.',
    focus4Title: 'Web and SaaS',
    focus4Text: 'I develop apps with Next.js and FastAPI, frictionless experiences and real-time updates for real businesses.',
    projectsTitle: 'Projects',
    proj1: 'Pentesting orchestrator with an offline dark panel and technical Markdown + PDF reports digitally signed with Ed25519.',
    proj2: 'Pure-Python lab that simulates Crypto1 (MIFARE Classic) and recovers keys with mfkey32v2 and mfkey64 on synthetic traces.',
    proj3: 'AI voice agent for call centres: answers calls, resolves questions, sells and escalates to a human, with a real-time dashboard.',
    proj4: 'Autonomous 24/7 paper-trading desk with 7 agents, local key-free AI and an offline dark panel.',
    proj5: 'Hospitality SaaS: QR menu, orders, kitchen pass and real-time public tracking for restaurants.',
    proj6: 'Terminal-based encrypted file manager with users, permissions and access-controlled encryption/decryption.',
    allRepos: 'All repositories on GitHub',
    contactTitle: 'Contact',
    openText: 'Open to new projects',
    contactText: 'Got an idea, a project or a collaboration in mind? The fastest way to reach me is on GitHub: open an issue or mention me in any repository.',
    contactRepos: 'Browse repositories'
  };
  var UI = {
    es: {
      themeToDark: 'Cambiar a modo oscuro',
      themeToLight: 'Cambiar a modo claro',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      desc: 'ItoxCard (fj2009) — portfolio de ciberseguridad, electrónica, criptografía aplicada, automatización con IA y desarrollo web.'
    },
    en: {
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      desc: 'ItoxCard (fj2009) — portfolio of cybersecurity, electronics, applied cryptography, AI automation and web development.'
    }
  };

  // Guardar el texto original (español) de cada elemento traducible
  qa('[data-i18n]').forEach(function (el) { el.setAttribute('data-es', el.textContent); });
  qa('[data-i18n-label]').forEach(function (el) { el.setAttribute('data-es-label', el.getAttribute('aria-label') || ''); });

  var lang = root.lang === 'en' ? 'en' : 'es';
  var theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var roleEl = document.getElementById('hero-role');
  var metaDesc = document.querySelector('meta[name="description"]');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var toggle = document.getElementById('nav-toggle');
  var panel = document.getElementById('nav-panel');
  var navIcon = document.getElementById('nav-icon');
  var header = document.getElementById('site-header');
  var track = document.getElementById('mtrack');

  /* ----------------------------- Carrusel de tecnologías ----------------------------- */
  // [nombre ES, nombre EN, icono, color]
  var TECH = [
    ['Python', 'Python', 'python', '#4B8BBE'],
    ['Linux', 'Linux', 'linux', '#E5B800'],
    ['Docker', 'Docker', 'docker', '#2496ED'],
    ['PostgreSQL', 'PostgreSQL', 'postgresql', '#5B8DEF'],
    ['SQLite', 'SQLite', 'sqlite', '#5FA8D3'],
    ['FastAPI', 'FastAPI', 'fastapi', '#009688'],
    ['Next.js', 'Next.js', 'nextdotjs', 'var(--ink)'],
    ['TypeScript', 'TypeScript', 'typescript', '#3178C6'],
    ['JavaScript', 'JavaScript', 'javascript', '#F7DF1E'],
    ['HTML', 'HTML', 'html5', '#E34F26'],
    ['CSS', 'CSS', 'css3', '#1572B6'],
    ['Bash', 'Bash', 'gnubash', '#4EAA25'],
    ['Git', 'Git', 'git', '#F05032'],
    ['GitHub', 'GitHub', 'github', 'var(--ink)'],
    ['Kali Linux', 'Kali Linux', 'kalilinux', '#557C94'],
    ['Metasploit', 'Metasploit', 'metasploit', '#2596CD'],
    ['Wireshark', 'Wireshark', 'wireshark', '#1679A7'],
    ['Ethereum', 'Ethereum', 'ethereum', '#8C8CFF'],
    ['Solidity', 'Solidity', 'solidity', '#B8B8B8'],
    ['Twilio', 'Twilio', 'twilio', '#F22F46'],
    ['LangGraph', 'LangGraph', 'langgraph', '#4ADE80'],
    ['ElevenLabs', 'ElevenLabs', 'elevenlabs', 'var(--ink)'],
    ['Crypto1', 'Crypto1', 'key', 'var(--secondary)'],
    ['Pentesting', 'Pentesting', 'terminal', 'var(--secondary)'],
    ['Electrónica', 'Electronics', 'chip', 'var(--secondary)'],
    ['Automatización', 'Automation', 'zap', '#F59E0B'],
    ['SSI', 'SSI', 'badge', '#A855F7']
  ];
  var NS = 'http://www.w3.org/2000/svg';

  function buildItem(t, dup) {
    var B = window.TECH_BRAND || {}, S = window.TECH_STROKE || {};
    var isBrand = Object.prototype.hasOwnProperty.call(B, t[2]);
    var item = document.createElement('div');
    item.className = 'mitem' + (dup ? ' mdup' : '');

    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', '32');
    svg.setAttribute('height', '32');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', isBrand ? 'currentColor' : 'none');
    svg.setAttribute('stroke', isBrand ? 'none' : 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.style.color = t[3];

    var p = document.createElementNS(NS, 'path');
    p.setAttribute('d', isBrand ? B[t[2]] : (S[t[2]] || ''));
    svg.appendChild(p);
    item.appendChild(svg);

    var label = document.createElement('span');
    label.textContent = lang === 'en' ? t[1] : t[0];
    item.appendChild(label);
    return item;
  }

  function buildMarquee() {
    if (!track) return;
    var frag = document.createDocumentFragment();
    TECH.forEach(function (t) { frag.appendChild(buildItem(t, false)); });
    TECH.forEach(function (t) { frag.appendChild(buildItem(t, true)); });
    track.textContent = '';
    track.appendChild(frag);
  }

  /* ----------------------------- Idioma y tema ----------------------------- */
  function setLang(next, persist) {
    lang = next;
    root.lang = next;
    qa('[data-i18n]').forEach(function (el) {
      var v = next === 'en' ? EN[el.getAttribute('data-i18n')] : null;
      el.textContent = v != null ? v : el.getAttribute('data-es');
    });
    qa('[data-i18n-label]').forEach(function (el) {
      var v = next === 'en' ? EN[el.getAttribute('data-i18n-label')] : null;
      el.setAttribute('aria-label', v != null ? v : el.getAttribute('data-es-label'));
    });
    qa('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === next ? 'true' : 'false');
    });
    if (metaDesc) metaDesc.setAttribute('content', UI[next].desc);
    if (roleEl) root.style.setProperty('--steps', String(roleEl.textContent.length));
    buildMarquee();
    syncLabels();
    if (persist) store('lang', next);
  }

  function setTheme(next, persist) {
    theme = next;
    root.setAttribute('data-theme', next);
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#0e0e0e' : '#fafaf9');
    syncLabels();
    if (persist) store('theme', next);
  }

  function syncLabels() {
    qa('.js-theme').forEach(function (b) {
      b.setAttribute('aria-label', theme === 'dark' ? UI[lang].themeToLight : UI[lang].themeToDark);
    });
    if (!toggle) return;
    var open = panel.classList.contains('open');
    toggle.setAttribute('aria-label', open ? UI[lang].closeMenu : UI[lang].openMenu);
  }

  qa('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  qa('.js-theme').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(theme === 'dark' ? 'light' : 'dark', true); });
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function (e) { if (!load('theme')) setTheme(e.matches ? 'dark' : 'light', false); };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* ----------------------------- Navbar ----------------------------- */
  var scrolled = false;
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var s = y > 8;
      if (s === scrolled) return;
      scrolled = s;
      header.classList.toggle('is-scrolled', s);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----------------------------- Enlace activo (scrollspy) ----------------------------- */
  var navLinks = qa('.navlink');
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkById = {};
    navLinks.forEach(function (a) {
      linkById[a.getAttribute('href').slice(1)] = a;
    });
    var setActive = function (id) {
      navLinks.forEach(function (a) { a.classList.toggle('active', a === linkById[id]); });
      qa('.panel-link', panel).forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    Object.keys(linkById).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ----------------------------- Menú móvil ----------------------------- */
  function setMenu(open) {
    panel.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navIcon.setAttribute('d', open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18');
    syncLabels();
  }
  toggle.addEventListener('click', function () { setMenu(!panel.classList.contains('open')); });
  qa('.panel-link', panel).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('click', function (e) {
    if (panel.classList.contains('open') && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && panel.classList.contains('open')) setMenu(false);
  });

  /* ----------------------------- Inicio ----------------------------- */
  setTheme(theme, false);
  setLang(lang, false);
})();
