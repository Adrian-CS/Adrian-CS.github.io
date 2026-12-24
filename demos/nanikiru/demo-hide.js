/*
 * Demo del portfolio: oculta lo que necesita el servidor (no hay API en GitHub Pages).
 * - Pestañas «Repaso» y «Mis fallos»: repasan los fallos guardados en la base de datos.
 * - La nota «(sin datos del servidor…)» de las estadísticas.
 */
(function () {
  "use strict";
  var TABS = ["Repaso", "Mis fallos"];
  function tidy() {
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var label = tabs[i].textContent.replace(tabs[i].querySelector(".jp") ? tabs[i].querySelector(".jp").textContent : "", "").trim();
      if (TABS.indexOf(label) >= 0 && tabs[i].style.display !== "none") tabs[i].style.display = "none";
    }
    var notes = document.querySelectorAll("summary span");
    for (var j = 0; j < notes.length; j++) {
      if (/servidor|API/.test(notes[j].textContent) && notes[j].style.display !== "none") notes[j].style.display = "none";
    }
  }
  new MutationObserver(tidy).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
