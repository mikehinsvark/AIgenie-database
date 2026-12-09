/* Decorative light-theme cursor glow. No contact data or persisted state. */
(function () {
  'use strict';
  var root = document.documentElement;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var selector = [
    '.nav-item','.side-guide','.panel','.stat','.source-mini','.source-card',
    '.export-card','.lesson-card','.person-row','.dup-card','.recall-card',
    '.recall-tab','.next-action','.dropzone','.learning-intro','.explainer-feature',
    '.home-roadmap-open','.pb-card','.pb-highlight','.pb-resource','.pb-banner',
    '.pb-personalize','.pb-script-library','.pb-itinerary','.pb-tool',
    '.pb-calculator','.pb-next','.pb-partner-map>article','.pb-wheel-strip>div',
    '.pb-dreams>div','.b2b-week>article','.b2b-source-links','.ch-graphic-card',
    '.ch-field-note','.search-workspace','.query-card','.personalize-panel',
    '.message-card','.community-panel','.daily-plan','.resource-grid>a',
    '.eco-destination'
  ].join(',');
  var active = null, frame = 0, x = 0, y = 0;

  function clear() {
    if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
    if (active) {
      active.classList.remove('gmg-glow-host');
      active.style.removeProperty('--glow-x');
      active.style.removeProperty('--glow-y');
      active = null;
    }
  }
  function enabled() {
    return root.dataset.theme === 'light' && pointer.matches && !motion.matches;
  }
  function paint() {
    frame = 0;
    if (!enabled() || !active || !active.isConnected) { clear(); return; }
    var rect = active.getBoundingClientRect();
    active.style.setProperty('--glow-x', (x - rect.left) + 'px');
    active.style.setProperty('--glow-y', (y - rect.top) + 'px');
    active.classList.add('gmg-glow-host');
  }
  document.addEventListener('pointermove', function (event) {
    if (event.pointerType !== 'mouse' || !enabled()) { clear(); return; }
    var card = event.target.closest ? event.target.closest(selector) : null;
    if (card !== active) { clear(); active = card; }
    if (!active) return;
    x = event.clientX; y = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(paint);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', clear);
  document.addEventListener('pointercancel', clear, {passive:true});
  document.addEventListener('scroll', clear, {passive:true,capture:true});
  document.addEventListener('visibilitychange', clear);
  document.addEventListener('click', function (event) {
    if (event.target.closest && event.target.closest('[data-theme-toggle]')) clear();
  });
  window.addEventListener('blur', clear);
  window.addEventListener('hashchange', clear);
  window.addEventListener('pagehide', clear);
  window.addEventListener('storage', clear);
  motion.addEventListener('change', clear);
  pointer.addEventListener('change', clear);
})();
