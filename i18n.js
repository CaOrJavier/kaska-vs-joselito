/* Idiomas del juego. El español es la base: sus textos son las CLAVES.
   Cada idioma vive en su propio archivo lang/<código>.js (ver lang/LEEME.md).
   Si falta una traducción se usa la inglesa y, si tampoco está, el español. */
window.I18N = (() => {
  // Para añadir un idioma: una línea aquí + su archivo lang/xx.js + su <script> en index.html
  const LANGS = [
    { code: 'es', label: 'ES', name: 'Español', locale: 'es-ES' },
    { code: 'ca', label: 'CA', name: 'Català', locale: 'ca-ES' },
    { code: 'en', label: 'EN', name: 'English', locale: 'en-GB' },
    { code: 'fr', label: 'FR', name: 'Français', locale: 'fr-FR' },
    { code: 'it', label: 'IT', name: 'Italiano', locale: 'it-IT' },
    { code: 'de', label: 'DE', name: 'Deutsch', locale: 'de-DE' },
    { code: 'pt', label: 'PT', name: 'Português', locale: 'pt-PT' },
  ];
  const PACKS = window.I18N_PACKS || {};
  const AVAILABLE = LANGS.filter((l) => l.code === 'es' || PACKS[l.code]);
  const KEY = 'kvj_lang';

  function detect() {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
    if (saved && AVAILABLE.some((l) => l.code === saved)) return saved;
    const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es']);
    for (const p of prefs) {
      const c = String(p).slice(0, 2).toLowerCase();
      if (AVAILABLE.some((l) => l.code === c)) return c;
    }
    return 'en';
  }

  const lang = detect();
  const cur = LANGS.find((l) => l.code === lang);
  const pack = PACKS[lang] || {};
  const fallback = PACKS.en || {};
  const isBase = lang === 'es';
  const tx = (k) => (isBase ? k : pack[k] || fallback[k] || k);

  function t(key, params) {
    let s = tx(key);
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
    return s;
  }

  /* ---- traducción del HTML (textos, atributos y párrafos con <b>) ---- */
  function applyDOM() {
    document.documentElement.lang = lang;
    document.title = t(document.title);
    const setMeta = (sel, attr) => document.querySelectorAll(sel).forEach((m) => { m.setAttribute(attr, t(m.getAttribute(attr))); });
    setMeta('meta[name="description"]', 'content');
    setMeta('meta[property="og:title"]', 'content');
    setMeta('meta[property="og:description"]', 'content');
    if (isBase) return;
    // párrafos con negritas: la clave es el HTML interno
    document.querySelectorAll('[data-h]').forEach((el) => { el.innerHTML = tx(el.innerHTML.trim()); });
    // el resto: nodos de texto sueltos
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (n.parentElement && n.parentElement.closest('script,[data-h]')) continue;
      const raw = n.nodeValue, key = raw.trim();
      if (key) n.nodeValue = raw.replace(key, () => tx(key));
    }
    document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach((el) => {
      for (const a of ['alt', 'aria-label', 'placeholder']) if (el.hasAttribute(a)) el.setAttribute(a, tx(el.getAttribute(a)));
    });
  }

  function setLang(code) {
    try { localStorage.setItem(KEY, code); } catch (e) { /* sin guardado */ }
    location.reload();
  }

  /* ---- selector: botón del menú + lista de idiomas ---- */
  function buildPicker() {
    const btn = document.getElementById('btnLang');
    if (!btn) return;
    btn.textContent = '🌐 ' + t('Idioma'); // la palabra «Idioma» en el idioma actual
    btn.title = cur.name;
    const menu = document.createElement('div');
    menu.id = 'langMenu';
    menu.className = 'langMenu hidden';
    for (const l of AVAILABLE) {
      const b = document.createElement('button');
      b.textContent = l.name;
      if (l.code === lang) b.className = 'on';
      b.addEventListener('click', (e) => { e.stopPropagation(); if (l.code === lang) menu.classList.add('hidden'); else setLang(l.code); });
      menu.appendChild(b);
    }
    document.getElementById('wrap').appendChild(menu);
    btn.addEventListener('click', (e) => { e.stopPropagation(); menu.classList.toggle('hidden'); });
    document.addEventListener('click', () => menu.classList.add('hidden'));
  }

  applyDOM();
  buildPicker();

  return { t, has: (k) => isBase || !!(pack[k] || fallback[k]), lang, locale: cur.locale, LANGS: AVAILABLE, setLang };
})();
