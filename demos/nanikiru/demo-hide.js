/*
 * Demo del portfolio: oculta lo que necesita el servidor (no hay API en GitHub Pages).
 * - Modos 復習 (repaso) y 反省 (mis fallos): repasan los fallos guardados en la base de datos.
 *   Se reconocen por la etiqueta japonesa o el valor, que no cambian con el idioma.
 * - La nota de las estadísticas que habla de los datos del servidor.
 */
(function () {
  "use strict";
  var JP = ["復習", "反省"], VALUES = ["review", "mistakes"];
  function hide(el) { if (el && el.style.display !== "none") el.style.display = "none"; }
  function tidy() {
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var jp = tabs[i].querySelector(".jp");
      var label = (jp ? jp.textContent : tabs[i].textContent).trim();
      for (var k = 0; k < JP.length; k++) if (label.indexOf(JP[k]) === 0) hide(tabs[i]);
    }
    var opts = document.querySelectorAll("option");
    for (var o = 0; o < opts.length; o++) if (VALUES.indexOf(opts[o].value) >= 0) { opts[o].hidden = true; opts[o].disabled = true; }
    var notes = document.querySelectorAll("summary span");
    for (var j = 0; j < notes.length; j++) if (/servidor|server|API|サーバー/i.test(notes[j].textContent)) hide(notes[j]);
  }
  new MutationObserver(tidy).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
