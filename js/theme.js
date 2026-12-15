/* Light/dark switch. The inline script in <head> sets data-theme before
   first paint (saved choice, else the OS preference); this wires the buttons. */
(function () {
  var STORAGE_KEY = 'theme';
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.theme [data-theme-set]');

  function apply(theme) {
    root.dataset.theme = theme;
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeSet === theme));
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var theme = btn.dataset.themeSet;
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
      apply(theme);
    });
  });

  // Follow OS changes only while the visitor has not picked a theme.
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var onChange = function (e) {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (err) {}
    if (!saved) apply(e.matches ? 'dark' : 'light');
  };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
})();
