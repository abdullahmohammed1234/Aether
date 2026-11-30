(function () {
  var link = document.getElementById('aether-fonts-css');
  if (!link) return;
  function activate() {
    if (link.media !== 'all') {
      link.media = 'all';
    }
  }
  var perfReady =
    typeof performance !== 'undefined' &&
    typeof performance.getEntriesByName === 'function' &&
    performance.getEntriesByName(link.href).length > 0;
  if (link.sheet || perfReady) {
    activate();
    return;
  }
  link.addEventListener('load', activate, { once: true });
})();
