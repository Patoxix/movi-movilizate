/* Idioma del sitio: español o quechua (Runasimi).
   Las traducciones están en data/qu.js y, para el chat y la encuesta, junto a cada texto en español.
   Si falta una traducción, se muestra el texto en español. */
window.MOVI_I18N = (function () {
  "use strict";
  var lang = "es";
  try { if (localStorage.getItem("movi-idioma") === "qu") lang = "qu"; } catch (e) {}
  document.documentElement.setAttribute("lang", lang);

  function t(clave, es, vars) {
    var d = window.MOVI_QU;
    var s = (lang === "qu" && d && typeof d[clave] === "string") ? d[clave] : es;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function fijar(nuevo) {
    if (nuevo === lang) return;
    try { localStorage.setItem("movi-idioma", nuevo); } catch (e) {}
    try {
      var p = document.querySelector(".chasqui-panel");
      if (p && !p.hidden) sessionStorage.setItem("movi-chat-abierto", "1");
    } catch (e) {}
    location.reload();
  }
  function selector(clase) {
    var caja = document.createElement("div");
    caja.className = "idioma" + (clase ? " " + clase : "");
    caja.setAttribute("role", "group");
    caja.setAttribute("aria-label", "Idioma / Simi");
    [["es", "Español"], ["qu", "Quechua (Runasimi)"]].forEach(function (par) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = par[1];
      b.setAttribute("lang", par[0]);
      b.setAttribute("aria-pressed", par[0] === lang ? "true" : "false");
      b.addEventListener("click", function () { fijar(par[0]); });
      caja.appendChild(b);
    });
    return caja;
  }
  function bloques() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (n) {
      n.hidden = n.getAttribute("data-lang") !== lang;
    });
  }
  function aplicar() {
    if (lang !== "qu") return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (n) {
      var v = window.MOVI_QU && window.MOVI_QU[n.getAttribute("data-i18n")];
      if (typeof v === "string") n.textContent = v;
    });
  }
  // Traduce el contenido de las páginas con window.MOVI_QU_HTML (data/qu-paginas.js).
  var HOJAS = "p,h1,h2,h3,h4,li,dt,dd,td,th,figcaption,blockquote,button,a,span,strong,small,label,time";
  var BLOQUES = "p,h1,h2,h3,h4,li,dt,dd,td,th,figcaption,blockquote,div,section,article,ul,ol,dl";
  function traducir(raiz) {
    var D = window.MOVI_QU_HTML;
    if (lang !== "qu" || !D || !raiz) return;
    Array.prototype.forEach.call(raiz.querySelectorAll(HOJAS), function (n) {
      if (!n.isConnected || n.querySelector(BLOQUES)) return;
      var k = n.innerHTML.replace(/\s+/g, " ").trim();
      if (Object.prototype.hasOwnProperty.call(D, k)) n.innerHTML = D[k];
    });
  }
  return { traducir: traducir, aplicar: aplicar, lang: function () { return lang; }, t: t, fijar: fijar, selector: selector, bloques: bloques };
})();
