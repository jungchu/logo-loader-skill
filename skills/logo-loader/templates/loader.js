/* logo-loader v1.0.0 | MIT License
   Place before </body> (inline in a <script> tag, or as an external file
   loaded with a normal or defer <script>).
   Settings live in window.logoLoaderConfig (head part). */
(function () {
  var c = window.logoLoaderConfig || {};
  var oncePerSession = c.oncePerSession !== false;
  var storageKey = c.storageKey || 'logo-loader:seen';
  var minShow = typeof c.minShow === 'number' ? c.minShow : 800;
  var maxWait = typeof c.maxWait === 'number' ? c.maxWait : 8000;

  var el = document.getElementById('logo-loader');
  if (!el || document.documentElement.classList.contains('ll-skip')) return;

  if (oncePerSession) {
    try { sessionStorage.setItem(storageKey, '1'); } catch (e) {}
  }

  function toMs(v) {
    v = (v || '').trim();
    if (!v) return 0;
    var n = parseFloat(v);
    if (isNaN(n)) return 0;
    return /ms$/.test(v) ? n : n * 1000;
  }

  var hidden = false;
  function hide() {
    if (hidden) return;
    hidden = true;
    var cs = getComputedStyle(el);
    var finishDelay = toMs(cs.getPropertyValue('--ll-finish-delay'));
    var fade = toMs(cs.getPropertyValue('--ll-fade')) || 500;
    el.classList.add('is-loaded');
    setTimeout(function () { el.classList.add('is-done'); }, finishDelay);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, finishDelay + fade + 100);
  }

  function onLoad() {
    var elapsed = window.performance && performance.now ? performance.now() : minShow;
    setTimeout(hide, Math.max(0, minShow - elapsed));
  }

  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad);
  setTimeout(hide, maxWait);
})();
