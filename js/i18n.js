/* Fills the page with text from content/en.js and content/es.js.
   Elements carry data-i18n (innerHTML) or data-i18n-aria (aria-label).
   A key missing in the chosen language falls back to English. */
(function () {
  var CONTENT = window.CONTENT || {};
  var STORAGE_KEY = 'lang';
  var metaDesc = document.querySelector('meta[name="description"]');

  function text(lang, key) {
    var t = (CONTENT[lang] || {})[key];
    if (t == null) t = (CONTENT.en || {})[key];
    if (t == null && window.console) console.warn('Missing text: ' + key);
    return t == null ? '' : t;
  }

  function apply(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = text(lang, el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', text(lang, el.dataset.i18nAria));
    });
    document.documentElement.lang = lang;
    document.title = text(lang, 'meta.title');
    if (metaDesc) metaDesc.content = text(lang, 'meta.description');
    document.querySelectorAll('.lang [data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  function saved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  document.querySelectorAll('.lang [data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.dataset.lang;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      apply(lang);
    });
  });

  var initial = saved() || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  apply(CONTENT[initial] ? initial : 'en');
})();
