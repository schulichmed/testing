/* Standalone-fragment shim: runs after the shared MSK bundle (assets/msk-bundle.js). */
(function () {
  // Links that jumped to other sections of the full study page have no target here: make them inert.
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    if (id && !document.getElementById(id)) {
      a.removeAttribute('href');
      a.classList.add('xfrag-deadlink');
    }
  });
})();
(function () {
  // On the full page these galleries are folded ("supporting" blocks). Standalone, unfold them.
  document.querySelectorAll('details.more-br').forEach(function (d) { d.open = true; });
})();
