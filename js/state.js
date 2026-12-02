/**
 * Application State & Routing Constants
 * Default language: Turkish ('tr')
 * Default view: 'home'
 */
window.PortfolioApp = window.PortfolioApp || {};

(function (app) {
  const STORAGE_KEY_LANG = 'portfolio_lang';
  const STORAGE_KEY_THEME = 'portfolio_theme';
  const STORAGE_KEY_TRAIL = 'portfolio_trail';
  const VALID_LANGS = ['tr', 'en'];
  const VALID_THEMES = ['dark', 'light'];
  const VALID_VIEWS = ['home', 'about', 'projects', 'contact'];

  const VIEW_ALIASES = {
    '': 'home',
    home: 'home',
    anasayfa: 'home',
    about: 'about',
    hakkimda: 'about',
    projects: 'projects',
    projeler: 'projects',
    contact: 'contact',
    iletisim: 'contact',
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  app.parseHashToView = function (hash) {
    const cleaned = String(hash || '')
      .replace(/^#\/?/, '')
      .trim()
      .toLowerCase();
    return VIEW_ALIASES[cleaned] || 'home';
  };

  const savedLang = safeStorageGet(STORAGE_KEY_LANG);
  const savedTheme = safeStorageGet(STORAGE_KEY_THEME);
  const savedTrail = safeStorageGet(STORAGE_KEY_TRAIL);

  app.state = {
    lang: VALID_LANGS.includes(savedLang) ? savedLang : 'tr',
    theme: VALID_THEMES.includes(savedTheme) ? savedTheme : 'dark',
    trailEnabled: savedTrail === null ? true : savedTrail === 'true',
    activeView: app.parseHashToView(window.location.hash),
    activeCvFilter: 'all',
    activeFocus: 0,
  };

  app.setTrailEnabled = function (enabled) {
    app.state.trailEnabled = Boolean(enabled);
    safeStorageSet(STORAGE_KEY_TRAIL, String(app.state.trailEnabled));
  };

  app.setTheme = function (theme) {
    if (!VALID_THEMES.includes(theme)) return;
    app.state.theme = theme;
    safeStorageSet(STORAGE_KEY_THEME, theme);
  };

  app.isValidView = function (view) {
    return VALID_VIEWS.includes(view);
  };

  app.setLang = function (lang) {
    if (!VALID_LANGS.includes(lang)) return;
    app.state.lang = lang;
    safeStorageSet(STORAGE_KEY_LANG, lang);
  };

  app.getTranslation = function (path, lang) {
    const activeLang = lang || app.state.lang;
    const dict = window.PortfolioData.translations[activeLang];
    if (!dict) return '';
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : '';
    }, dict);
  };

  app.escapeHtml = function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };
})(window.PortfolioApp);
