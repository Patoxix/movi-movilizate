/*
  Traducción al quechua (Runasimi) de la interfaz: quechua sureño, variedad Cusco-Collao.
  BORRADOR: debe revisarlo una persona que hable quechua antes de darlo por bueno.
  Donde no hay un equivalente claro se dejó la palabra en español (universidad, rectorado, encuesta...).
  Vocabulario contrastado con el Vocabulario pedagógico quechua sureño del Minedu y con Omniglot (frases en quechua cusqueño).

  Cada clave se usa en el código así:  t("clave", "texto en español").  Si la clave no está aquí, se ve el español.
*/
window.MOVI_QU = {
  /* Inicio (portada) */
  "hero.etiqueta": "PUCP · pensiones protestakunapas · 2026",
  "hero.h1a": "Yachay.",
  "hero.h1b": "Hamut'ay.",
  "hero.h1c": "Kuyuriy.",
  "hero.texto": "Imakuna PUCPpi pasasqanta mayumanta: fuentekunawan, yachakuqkunaq rimasqanwan, rectoradoq rimasqanwanpas. Ama pipas willakuylla uyarispa akllananpaq.",
  "hero.b1": "Pasasqakunata qhaway",
  "hero.b2": "Imaynatan participayta atiyman",

  /* Menú */
  "menu.abrir": "Menú kichay",
  "menu.cerrar": "Menú wichq'ay",
  "nav.inicio.t": "Qallariy",
  "nav.inicio.d": "Proyectoq punkun",
  "nav.que-paso.t": "Imataq pasarqa",
  "nav.que-paso.d": "Imakuna pasasqa, fuentekunawan",
  "nav.versiones.t": "Iskay willakuy",
  "nav.versiones.d": "Yachakuqkunapas rectoradopas imatan nin",
  "nav.voces.t": "Rimaykuna y encuesta",
  "nav.voces.d": "Tapupay, willakuykuna, encuesta, video",
  "nav.muevete.t": "Muévete PUCP",
  "nav.muevete.d": "Imaynatan participayta atinki",
  "nav.manifiesto.t": "Manifiesto",
  "nav.manifiesto.d": "Yuyayninchik",
  "nav.glosario.t": "Glosario",
  "nav.glosario.d": "Cursopi simikuna",
  "nav.proyecto.t": "Proyecto",
  "nav.proyecto.d": "Imataq, imarayku, imaynatan",
  "nav.privacidad.t": "Privacidad",
  "nav.privacidad.d": "Ima willaqkunatan llank'achin",
  "pager.aria": "Huk p'anqakuna",
  "pager.ant": "← Qhipaman",
  "pager.sig": "Qatiqnin →",

  /* Aviso */
  "aviso.etiqueta": "Importante willay",
  "aviso.titulo": "Manaraq haykuspa",
  "aviso.p1": "Kay p'anqaqa huk yachay proyectom, curso Información y Cultura Digital nisqapaq (PUCP, 2026-2). Manan universidadpa nitaq Federación de Estudiantespa oficial p'anqanchu.",
  "aviso.p2": "Kunan huk pisi encuestata kutichinaykita munayku. Mana sutiyuqmi, munaspallan kutichinki. Chaywanmi yachayku imaynatan runakuna kay willakuykunamanta yachanku. Manan sutiykita nitaq correoykita mañakuykuchu.",
  "aviso.boton": "Encuestata kutichiy",
  "aviso.pie": "P'anqata qhawanaykipaqqa encuestata kutichiy, otaq kay willayta × nisqawan wichq'ay.",
  "aviso.cerrar": "Wichq'ay",
  "aviso.cerrar.aria": "Willayta wichq'ay, p'anqamanta haykuy",

  /* Pie */
  "pie.p1": "Proyecto, curso Información y Cultura Digital nisqapaq (1INT38), PUCP, 2026-2 semestre. Manan PUCP nitaq Federación de Estudiantes oficial p'anqachu, manataqmi paykunapa logonkunatapas llank'achinchu.",
  "pie.cookies": "Kay p'anqaqa manan cookieskunata nitaq analíticata llank'achinchu. ",
  "pie.privacidad": "Privacidadmanta aswan yachay",

  /* Encuesta */
  "enc.etiqueta": "Mana sutiyuq encuesta",
  "enc.titulo": "Encuesta PUCP ayllupaq",
  "enc.intro": "Pisillan (iskay minutu hina), mana sutiyuq, munaspalla. Manan sutiykita nitaq correoykita mañakuykuchu. Tukuy kutichisqakunaqa huñusqallan willasqa kanqa.",
  "enc.empezar": "Qallariy",
  "enc.siguiente": "Qatiqnin",
  "enc.atras": "Qhipaman",
  "enc.enviar": "Kachay",
  "enc.paso": "Tapuna {n} / {total}",
  "enc.opcional": "Kay tapunata munaspallan kutichinki.",
  "enc.ayuda.abierta": "Aswan 500 qillqallan. Ama sutiykita, nitaq pi runapas sutinta qillqaychu.",
  "enc.cerrar.aria": "Encuestata wichq'ay",
  "enc.progreso": "Encuestapa puriynin",
  "enc.gracias.t": "¡Solpayki kutichisqaykimanta!",
  "enc.gracias.p": "Kutichisqaykikunaqa mana sutiyuqmi. Huk runakunapa kutichisqankunawan huñuspa willachisaqku.",
  "enc.entrar": "P'anqaman haykuy",
  "enc.cerrar": "Wichq'ay",
  "enc.ya.t": "Encuestataqa kutichisqaykiñam",
  "enc.ya.p": "Kay navegadormanta kutichisqañam. ¡Solpayki! Allin yachaykunapaqmi sapa runa huklla kutichin.",
  "enc.prueba.t": "Pruebapaq",
  "enc.prueba.p": "Kay encuestaqa manaraq huk formulariuman tinkisqachu, chayrayku kutichisqaykikunaqa mana waqaychasqachu.",
  "enc.error.t": "Manam kachayta atirqanchu",
  "enc.error.p": "Mana internetniyuq hinan kachkan. Kutichisqaykikunaqa kaypin kachkan; huktawan kachayta atinki.",
  "enc.reintentar": "Huktawan kachay",

  /* Chasqui (interfaz) */
  "ch.saludo": "¡Rimaykullayki! Ñuqaqa Chasqui kani. ¿Imatan yachayta munanki?",
  "ch.bienvenida": "Rimaykullayki, Chasquim kani. Imakuna pasasqanta fuentenkunawan apamuyki. Huk tapunata akllay, otaq qillqay.",
  "ch.sinrespuesta": "Chaymanqa manaraqmi kutichiyniyuqchu kani. Kaykunamanta tapuy:",
  "ch.placeholder": "Tapunaykita qillqay…",
  "ch.enviar": "Kachay",
  "ch.subtitulo": "Grupopa kutichisqan",
  "ch.abrir": "Chasquiwan rimanapaq kichay",
  "ch.cerrar": "Rimayta wichq'ay",
  "ch.nube.cerrar": "Chasquipa willayninta wichq'ay",
  "ch.idioma": "Simi:",
  "ch.fuente": "Fuente: ",
  "ch.titulo.aria": "Chasqui, grupopa kutichisqan"
};
