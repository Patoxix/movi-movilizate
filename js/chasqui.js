/* Chasqui: preguntas frecuentes con respuestas escritas por el grupo (data/chasqui.js).
   Todo ocurre en el navegador: lo que se escribe no se guarda ni se envía a ningún servidor. */
(function () {
  "use strict";
  var D = window.CHASQUI;
  if (!D || !D.preguntas || !D.preguntas.length) return;

  var I = window.MOVI_I18N || { t: function (k, es) { return es; }, lang: function () { return "es"; }, selector: function () { return document.createElement("span"); } };
  var t = I.t;
  var qu = I.lang() === "qu";
  var DQ = (qu && D.qu) || {};

  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto) n.textContent = texto;
    return n;
  }
  function leer(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  // Robotsito con chullo (dibujo original, formas planas)
  var ROBOT =
    '<svg viewBox="0 0 100 110" aria-hidden="true" focusable="false">' +
    '<rect x="26" y="84" width="48" height="24" rx="9" fill="#14213d"/>' +
    '<circle cx="50" cy="96" r="5" fill="#ffc933"/>' +
    '<rect x="43" y="76" width="14" height="10" fill="#4b5670"/>' +
    '<rect x="20" y="40" width="60" height="40" rx="11" fill="#fff" stroke="#14213d" stroke-width="4"/>' +
    '<circle cx="38" cy="60" r="5.5" fill="#14213d"/><circle cx="62" cy="60" r="5.5" fill="#14213d"/>' +
    '<circle cx="40" cy="58" r="1.8" fill="#fff"/><circle cx="64" cy="58" r="1.8" fill="#fff"/>' +
    '<path d="M41 70 Q50 76 59 70" fill="none" stroke="#14213d" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M15 46 L26 46 L25 72 Q20.5 77 16 72 Z" fill="#e8452c" stroke="#14213d" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M85 46 L74 46 L75 72 Q79.5 77 84 72 Z" fill="#e8452c" stroke="#14213d" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M20.5 76 V87 M79.5 76 V87" stroke="#14213d" stroke-width="2.5"/>' +
    '<circle cx="20.5" cy="89" r="3.2" fill="#ffc933" stroke="#14213d" stroke-width="2"/>' +
    '<circle cx="79.5" cy="89" r="3.2" fill="#ffc933" stroke="#14213d" stroke-width="2"/>' +
    '<path d="M14 46 C14 20 30 12 50 12 C70 12 86 20 86 46 Z" fill="#e8452c" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M50 21 L55 26 L50 31 L45 26 Z M33 25 L38 30 L33 35 L28 30 Z M67 25 L72 30 L67 35 L62 30 Z" fill="#ffc933" stroke="#14213d" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="14" y="38" width="72" height="10" fill="#ffc933" stroke="#14213d" stroke-width="4"/>' +
    '<path d="M18 45 L22 42 L26 45 L30 42 L34 45 L38 42 L42 45 L46 42 L50 45 L54 42 L58 45 L62 42 L66 45 L70 42 L74 45 L78 42 L82 45" fill="none" stroke="#14213d" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<circle cx="50" cy="10" r="6.5" fill="#ffc933" stroke="#14213d" stroke-width="3.5"/>' +
    '</svg>';

  function normal(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ' ]+/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();
  }
  // Abreviaturas y escritura rápida: q → que, xq → por que, tb → tambien, etc.
  var ABREV = { q: "que", k: "que", ke: "que", xq: "por que", pq: "por que", porq: "por que", porque: "por que", tmb: "tambien", tb: "tambien", tbn: "tambien", pa: "para", pq_: "por que", x: "por", d: "de", ps: "pues", pls: "por favor", porfa: "por favor", xfa: "por favor", xfavor: "por favor", dnd: "donde", dnde: "donde", cmo: "como", cm: "como", cuando: "cuando", cndo: "cuando", info: "informacion", gracias: "gracias", grax: "gracias", grcs: "gracias", thx: "gracias", ntp: "no te preocupes", salu2: "saludos" };
  function simple(s) {
    var n = normal(s).split(" ").map(function (w) { return ABREV[w] !== undefined ? ABREV[w] : w; }).join(" ");
    return n.replace(/(.)\1{2,}/g, "$1$1").replace(/\s+/g, " ").trim();   // holaaaa → holaa
  }
  function colapsar(n) { return n.replace(/(.)\1+/g, "$1"); }              // holaa → hola

  var raiz = el("div", "chasqui");
  raiz.id = "chasqui";

  var nube = el("div", "chasqui-nube");
  nube.hidden = true;
  var nubeTexto = el("button", "chasqui-nube-texto", t("ch.saludo", D.saludo));
  nubeTexto.type = "button";
  var nubeCerrar = el("button", "chasqui-nube-cerrar", "×");
  nubeCerrar.type = "button";
  nubeCerrar.setAttribute("aria-label", t("ch.nube.cerrar", "Cerrar el mensaje de Chasqui"));
  nube.appendChild(nubeTexto);
  nube.appendChild(nubeCerrar);

  var panel = el("section", "chasqui-panel");
  panel.id = "chasqui-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", t("ch.titulo.aria", "Chasqui, preguntas frecuentes"));
  var cab = el("div", "chasqui-cab");
  var avatar = el("div", "avatar");
  avatar.innerHTML = ROBOT;
  cab.appendChild(avatar);
  var titulos = el("div");
  titulos.appendChild(el("strong", null, "Chasqui"));
  titulos.appendChild(el("span", null, t("ch.subtitulo", "Preguntas frecuentes del grupo")));
  cab.appendChild(titulos);
  var cerrar = el("button", "cerrar", "×");
  cerrar.type = "button";
  cerrar.setAttribute("aria-label", t("ch.cerrar", "Cerrar el chat"));
  cab.appendChild(cerrar);
  panel.appendChild(cab);

  var log = el("div", "chasqui-log");
  log.setAttribute("role", "log");
  log.setAttribute("aria-live", "polite");
  panel.appendChild(log);

  var form = el("form", "chasqui-form");
  var campo = el("input");
  campo.type = "text";
  campo.placeholder = t("ch.placeholder", "Escribe tu pregunta…");
  campo.setAttribute("aria-label", t("ch.placeholder", "Escribe tu pregunta"));
  campo.autocomplete = "off";
  campo.maxLength = 160;
  var enviar = el("button", null, t("ch.enviar", "Enviar"));
  enviar.type = "submit";
  form.appendChild(campo);
  form.appendChild(enviar);
  panel.appendChild(form);
  var pieChat = el("div", "chasqui-idioma");
  pieChat.appendChild(el("span", null, t("ch.idioma", "Idioma:")));
  pieChat.appendChild(I.selector());
  panel.appendChild(pieChat);
  if (qu) {
    var notaQ = el("p", "chasqui-nota", "Traducción al quechua en revisión.");
    notaQ.setAttribute("lang", "es");
    panel.appendChild(notaQ);
  }

  var boton = el("button", "chasqui-boton");
  boton.type = "button";
  boton.setAttribute("aria-label", t("ch.abrir", "Abrir el chat con Chasqui"));
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-controls", "chasqui-panel");
  boton.innerHTML = ROBOT;

  raiz.appendChild(nube);
  raiz.appendChild(panel);
  raiz.appendChild(boton);
  document.body.appendChild(raiz);

  var preguntadas = {};
  var iniciado = false;
  var sugerenciasActuales = null;

  function bajar() { log.scrollTop = log.scrollHeight; }
  function quitarSugerencias() {
    if (sugerenciasActuales && sugerenciasActuales.parentNode) sugerenciasActuales.parentNode.removeChild(sugerenciasActuales);
    sugerenciasActuales = null;
  }
  function mensajeYo(texto) {
    log.appendChild(el("div", "msg msg-yo", texto));
    bajar();
  }
  function mensajeBot(p) {
    var m = el("div", "msg msg-bot");
    (qu && p.respuesta_qu ? p.respuesta_qu : (Array.isArray(p.respuesta) ? p.respuesta : [p.texto || ""])).forEach(function (par) {
      m.appendChild(el("p", null, par));
    });
    if (p.fuentes && p.fuentes.length) {
      var ul = el("ul", "msg-fuentes");
      p.fuentes.forEach(function (s) {
        var li = el("li");
        li.appendChild(document.createTextNode(t("ch.fuente", "Fuente: ")));
        var a = el("a", null, s.medio + ", «" + s.titulo + "»");
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
        ul.appendChild(li);
      });
      m.appendChild(ul);
    }
    if (p.enlace) {
      var e = el("a", "msg-enlace", (qu && p.enlace.texto_qu ? p.enlace.texto_qu : p.enlace.texto) + " →");
      e.href = p.enlace.href;
      m.appendChild(e);
    }
    log.appendChild(m);
    bajar();
  }
  function textoBot(texto) { mensajeBot({ respuesta: [texto] }); }

  function nombre(p) { return qu && p.pregunta_qu ? p.pregunta_qu : p.pregunta; }

  function sugerir(lista) {
    quitarSugerencias();
    if (!lista.length) return;
    var caja = el("div", "sugerencias");
    lista.forEach(function (p) {
      var b = el("button", null, nombre(p));
      b.type = "button";
      b.addEventListener("click", function () { preguntar(p); });
      caja.appendChild(b);
    });
    log.appendChild(caja);
    sugerenciasActuales = caja;
    bajar();
  }
  function pendientes(n, excluir) {
    return D.preguntas.filter(function (p) { return !preguntadas[p.id] && p !== excluir; }).slice(0, n);
  }

  function responderCon(fn) {
    quitarSugerencias();
    if (reducido) { fn(); return; }
    var esc = el("div", "escribiendo");
    esc.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(esc);
    bajar();
    setTimeout(function () {
      if (esc.parentNode) esc.parentNode.removeChild(esc);
      fn();
    }, 550);
  }

  function preguntar(p) {
    mensajeYo(nombre(p));
    preguntadas[p.id] = true;
    responderCon(function () {
      mensajeBot(p);
      sugerir(pendientes(5, p));
    });
  }

  function buscar(texto) {
    var base = simple(texto);
    var t0 = " " + base + " ";
    var palabras = base.split(" ");
    var mejor = null, puntos = 0;
    D.preguntas.forEach(function (p) {
      var s = 0;
      (p.claves || []).forEach(function (c) {
        var cn = normal(c);
        if (!cn) return;
        if (cn.indexOf(" ") > -1) { if (t0.indexOf(" " + cn + " ") > -1 || t0.indexOf(" " + cn) > -1) s += 3; return; }
        var hit = t0.indexOf(" " + cn + " ") > -1;
        if (!hit && cn.length >= 5) {
          // tolerancia: sanciono/sancionarme ↔ sancion, pensiones ↔ pension
          hit = palabras.some(function (w) { return w.length >= 5 && (w.indexOf(cn) === 0 || cn.indexOf(w) === 0); });
        }
        if (hit) s += 2;
      });
      var textoP = normal(p.pregunta) + " " + normal(p.pregunta_qu || "");
      textoP.split(" ").forEach(function (w) {
        if (w.length > 4 && t0.indexOf(" " + w) > -1) s += 1;
      });
      if (s > puntos) { puntos = s; mejor = p; }
    });
    return puntos >= 2 ? mejor : null;
  }

  /* ---------- Conversación: saludos, cortesías y preguntas sobre Chasqui ---------- */
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function charla(texto) {
    var n = simple(texto), c = colapsar(n);
    if (!n) return null;
    var ayuda = "¿en qué puedo ayudarte?";
    // Quechua: se responde en espejo
    if (/^(rimaykullayki|rimaykullaykichis|napaykullayki|napaykullaykichis|rimaykuyki)\b/.test(n)) return qu ? "¡Rimaykullayki! ¿Imaynatan yanapayman?" : "¡Rimaykullayki! ¿En qué puedo ayudarte?";
    if (/^(allillanchu|allillanmi|allillanchus)\b/.test(n)) return qu ? "¡Allillanmi! ¿Qamrí?" : "¡Allillanmi! ¿Y tú?";
    if (/^allin (p ?unchay|tuta|chisi)/.test(n)) return cap(n.replace(/p unchay/, "p'unchay")) + (qu ? ". ¿Imaynatan yanapayman?" : ". ¿En qué puedo ayudarte?");
    // Saludos del español: se devuelve el mismo saludo
    var m;
    if ((m = /^(buenos dias|buen dia|buenas tardes|buenas noches|buenas|buenos)\b/.exec(c))) {
      var mapa = { "buenos dias": "Buenos días", "buen dia": "Buen día", "buenas tardes": "Buenas tardes", "buenas noches": "Buenas noches", "buenas": "Buenas", "buenos": "Buenos días" };
      return mapa[m[1]] + (qu ? ". ¿Imaynatan yanapayman?" : ", " + ayuda);
    }
    if ((m = /^(hola|ola|holi|holis|holas|hello|hi|hey|ey|alo|wenas|saludos)\b/.exec(c))) {
      var dic = { hola: "Hola", ola: "Hola", holi: "Holi", holis: "Holis", holas: "Hola", hello: "Hello", hi: "Hi", hey: "Hey", ey: "Ey", alo: "Aló", wenas: "Buenas", saludos: "Saludos" };
      return dic[m[1]] + (qu ? ". ¿Imaynatan yanapayman?" : ", " + ayuda);
    }
    if (/^(que tal|como va|como andas|que onda|que hubo)( |$)/.test(c) && c.split(" ").length <= 4) return qu ? "Allinmi. ¿Qamrí? ¿Imaynatan yanapayman?" : "¡Todo bien! ¿Y tú? ¿En qué puedo ayudarte?";
    // ¿Qué eres? ¿IA o persona?
    if (/(eres|sos|eres tu|eres una|eres un|ere) (una |un )?(ia|i a|ai|inteligencia artificial|bot|robot|chatbot|persona|humano|humana|real|programa|maquina|gpt|chatgpt|claude)/.test(c) ||
        /(hablo con|estoy hablando con|hablando con) (una |un )?(persona|humano|bot|ia|robot|maquina)/.test(c) ||
        /(quien eres|que eres|quien sos|como te llamas|cual es tu nombre|tu nombre|quien te hizo|quien te creo|quien te programo)/.test(c)) {
      return "Soy Chasqui, el asistente de preguntas frecuentes de Movilízate. Respondo con textos que escribió el grupo.";
    }
    if (/(como estas|como esta|que haces|como te va|todo bien|como te sientes|estas bien)/.test(c)) return qu ? "Allinmi, solpayki. ¿Imaynatan yanapayman?" : "Bien, gracias por preguntar. ¿En qué puedo ayudarte?";
    if (/(que puedes hacer|que sabes|que haces|para que sirves|en que me ayudas|en que puedes ayudar|ayuda|ayudame|me ayudas|necesito ayuda|como funcionas|como funciona|que preguntas)/.test(c)) {
      return "Puedo contarte qué pasó en la PUCP, cuáles son las dos versiones, cómo participar y de dónde sale cada dato. Escribe tu pregunta o elige una de las sugerencias.";
    }
    if (/^(gracias|muchas gracias|mil gracias|gracias por todo|te agradezco|agradecido|agradecida|solpayki|sulpayki|yusulpayki|yusulpaiki|grax)( |$)/.test(n)) return /(solpayki|sulpayki|yusulpayki|yusulpaiki)/.test(n) ? "Hinallatapas." : (qu ? "Hinallatapas. ¿Huk tapunaykiraqchu?" : "De nada. Si tienes otra pregunta, aquí estoy.");
    if (/^(chau|chao|adios|hasta luego|hasta pronto|nos vemos|bye|me voy|hasta mañana|hasta manana|tupananchiskama|tinkunanchiskama|paqarinkama|huq ratukama)( |$)/.test(n)) return /(tupananchiskama|tinkunanchiskama|paqarinkama|huq ratukama)/.test(n) ? "¡Tupananchiskama!" : (qu ? "Tupananchiskama." : "¡Hasta pronto! Aquí estaré si necesitas algo más.");
    if (/^(ok|okey|okay|vale|listo|entendido|perfecto|genial|bien|bueno|claro|dale|ya|ya pues|ah ok|entiendo|aja|ajá)( |$)/.test(c) && c.split(" ").length <= 3) return qu ? "Allinmi. Huk tapunaykiraqchu?" : "Perfecto. Si tienes otra pregunta, aquí estoy.";
    if (/^(jaja|jajaja|jeje|jejeje|haha|lol|xd|jiji)/.test(c)) return qu ? "Allinmi. ¿Imatan yachayta munanki?" : "Jaja. ¿Qué quieres saber del caso?";
    if (/^(si|no|tal vez|quiza|quizas|ni idea)$/.test(c)) return qu ? "¿Imatan yachayta munanki?" : "Cuéntame, ¿qué quieres saber del caso?";
    if (/(te quiero|eres genial|eres bueno|buen trabajo|que bien|me gustas|te amo|eres lindo)/.test(c)) return "Gracias. Lo escribió el grupo con cariño. ¿Qué más quieres saber?";
    return null;
  }

  function iniciar() {
    if (iniciado) return;
    iniciado = true;
    textoBot(DQ.bienvenida || D.bienvenida);
    sugerir(D.preguntas.slice(0, 6));
  }

  function abrir() {
    nube.hidden = true;
    guardar("movi-nube", "1");
    panel.hidden = false;
    boton.setAttribute("aria-expanded", "true");
    boton.setAttribute("aria-label", t("ch.cerrar", "Cerrar el chat con Chasqui"));
    iniciar();
    setTimeout(function () { campo.focus(); }, 30);
  }
  function cerrarChat() {
    panel.hidden = true;
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-label", t("ch.abrir", "Abrir el chat con Chasqui"));
    boton.focus();
  }

  boton.addEventListener("click", function () { if (panel.hidden) abrir(); else cerrarChat(); });
  cerrar.addEventListener("click", cerrarChat);
  nubeTexto.addEventListener("click", abrir);
  nubeCerrar.addEventListener("click", function () { nube.hidden = true; guardar("movi-nube", "1"); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !panel.hidden) cerrarChat();
  });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var texto = campo.value.trim();
    if (!texto) return;
    campo.value = "";
    mensajeYo(texto);
    var conv = charla(texto);
    var p = buscar(texto);
    if (conv && p && simple(texto).split(" ").length > 3) conv = null;   // «hola, ¿qué pasó el 18?» → responde la pregunta
    if (conv) p = null;
    responderCon(function () {
      if (conv) {
        textoBot(conv);
        sugerir(pendientes(5));
      } else if (p) {
        preguntadas[p.id] = true;
        mensajeBot(p);
        sugerir(pendientes(5, p));
      } else {
        textoBot(DQ.sinRespuesta || D.sinRespuesta);
        sugerir(pendientes(5));
      }
    });
  });

  if (leer("movi-chat-abierto") === "1") {
    try { sessionStorage.removeItem("movi-chat-abierto"); } catch (e) {}
    abrir();
  }
  if (leer("movi-nube") !== "1") {
    setTimeout(function () { if (panel.hidden && leer("movi-nube") !== "1") nube.hidden = false; }, reducido ? 800 : 2500);
  }
})();
