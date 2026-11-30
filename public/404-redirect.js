// GitHub Pages / static hosts without rewrite rules: restore path via sessionStorage, then load root.
sessionStorage.setItem(
  'aether.spa.redirect',
  window.location.pathname + window.location.search + window.location.hash
);
window.location.replace('/');
