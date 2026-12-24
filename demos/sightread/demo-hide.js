/*
 * Demo del portfolio: oculta el panel de Spotify de cada partitura. Necesita una cuenta
 * Premium y una URL de retorno registrada en Spotify, que la demo no tiene.
 */
(function () {
  "use strict";
  function tidy() {
    var bs = document.querySelectorAll("section.card button");
    for (var i = 0; i < bs.length; i++) {
      if (/Spotify/.test(bs[i].textContent)) {
        var sec = bs[i].closest("section");
        if (sec && sec.style.display !== "none") sec.style.display = "none";
      }
    }
  }
  new MutationObserver(tidy).observe(document.documentElement, { childList: true, subtree: true });
})();
