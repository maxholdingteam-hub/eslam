// Light / dark theme toggle for maxdesign.sa.
// The theme itself is applied before first paint by a tiny inline script in each page's <head>
// (reads localStorage 'md-theme'; dark unless the visitor picked light). This file wires the buttons.
(function () {
  var root = document.documentElement, KEY = 'md-theme';
  function apply(t) {
    root.setAttribute('data-theme', t);
    var bg = getComputedStyle(root).backgroundColor, m = document.querySelector('meta[name="theme-color"]');
    if (m && bg && bg.indexOf('rgba(0, 0, 0, 0') < 0) m.setAttribute('content', bg);
    var en = root.lang === 'en', toLight = t === 'dark';
    var label = en ? (toLight ? 'Switch to light mode' : 'Switch to dark mode') : (toLight ? 'الوضع الفاتح' : 'الوضع الداكن');
    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-label', label);
      btns[i].setAttribute('title', label);
      btns[i].setAttribute('aria-pressed', String(t === 'light'));
    }
    try { window.dispatchEvent(new CustomEvent('themechange', { detail: t })); } catch (e) {}
  }
  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (!b) return;
    var t = current() === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, t); } catch (err) {}
    apply(t);
  });
  // Language switch on the homepage changes <html lang>: keep the button label in step.
  if (window.MutationObserver) new MutationObserver(function () { apply(current()); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { apply(current()); });
  else apply(current());
})();
