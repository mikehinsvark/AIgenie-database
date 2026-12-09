/* Shared by every Gold Mine page. Deliberately synchronous, before stylesheets. */
(function () {
  'use strict';
  var root = document.documentElement;
  var key = 'gold-mine-theme';
  var transitionTimer;

  function savedTheme() {
    try { return localStorage.getItem(key) === 'light' ? 'light' : 'dark'; }
    catch (_) { return 'dark'; }
  }

  function apply(theme, animate) {
    var light = theme === 'light';
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-changing');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(function () { root.classList.remove('theme-changing'); }, 320);
    }
    root.dataset.theme = light ? 'light' : 'dark';
    root.style.colorScheme = light ? 'light' : 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#eef3fd' : '#020b16';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-label', 'Switch to ' + (light ? 'dark' : 'light') + ' mode');
      button.title = 'Switch to ' + (light ? 'dark' : 'light') + ' mode';
      button.querySelector('[data-theme-label]').textContent = light ? 'Dark mode' : 'Light mode';
      button.hidden = false;
    });
  }

  apply(savedTheme(), false);
  document.addEventListener('DOMContentLoaded', function () {
    apply(root.dataset.theme, false);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        apply(theme, true);
        try { localStorage.setItem(key, theme); } catch (_) { /* Theme still works for this page. */ }
      });
    });
  });
  window.addEventListener('storage', function (event) {
    if (event.key === key || event.key === null) apply(savedTheme(), true);
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) apply(savedTheme(), false);
  });
})();
