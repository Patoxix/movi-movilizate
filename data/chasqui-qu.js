/*
  Chasqui en quechua (Runasimi, variedad Cusco-Collao). BORRADOR sin revisión de hablantes.
  Se une a data/chasqui.js por el id de cada pregunta. Las respuestas con datos y fuentes se quedan en español
  hasta que alguien que hable quechua las revise (no se arriesga un dato mal traducido).
  Donde hay respuesta_qu, la respuesta se muestra en quechua; si no, en español.
*/
(function () {
  var D = window.CHASQUI;
  if (!D) return;
  D.qu = {
    bienvenida: "Rimaykullayki, Chasquim kani. Imakuna pasasqanta fuentenkunawan apamuyki. Huk tapunata akllay, otaq qillqay.",
    sinRespuesta: "Chaymanqa manaraq kutichiyniyuqchu kani. Kaykunamanta tapuy:"
  };
  var P = {
    "que-pasa": "¿Imataq PUCPpi pasachkan?",
    "sistema": "¿Imatataq tikranman musuq pensiones sistema?",
    "vigente": "¿Reformaqa kachkanraqchu?",
    "acuerdo": "¿Imatan 21 mayopi rimanakurqaku?",
    "procesos": "¿Imarayku procesos disciplinarios kan?",
    "sancion": "¿Participasqayrayku sanciónwanchu?",
    "clases": "¿Bloqueokunapi clasekuna kanchu?",
    "veinte": "¿Imataq 20 noviembrepi pasarqa?",
    "participar": "¿Imaynatan participayta atiyman?",
    "convocatoria": "¿Haykapitaq qatiqnin convocatoria?",
    "redes": "¿Maypin Federaciónpa COPESSpa ima churasqankunata qhawayman?",
    "encuesta": "¿Encuestaqa mana sutiyuqchu?",
    "quien": "¿Pitaq kay p'anqata ruwarqa?",
    "tesis": "¿Imatan niyta munan «simpatía mana participaciónniyuq»?",
    "glosario": "¿Ima yachaykunatan kaypi llank'achiyku?",
    "toma": "¿Haykapitaq rectorado ura hapisqa karqa?",
    "copess": "¿Imataq COPESS?",
    "responder": "¿Imaynatan encuestata kutichiyman?",
    "contacto": "¿Imaynatan qankunawan rimayman?",
    "chasqui": "¿Imarayku Chasqui sutiyki?"
  };
  var R = {
    "encuesta": ["Arí. Munaspallan kutichinki, manan sutiykita nitaq correoykita mañakuykuchu. Tukuy kutichisqakunata huñusqallan willasaqku, sapa kutichiyta manan."],
    "quien": ["Yachakuqkunapa huñunmi, curso Información y Cultura Digital nisqapi (PUCP, 2026-2). Manan universidadpa nitaq Federación de Estudiantespa oficial medionchu."],
    "contacto": ["Qillqamuwayku: contacto@movilizatepucp.site. Tapukuykunapaq otaq willakuykunapaq."],
    "chasqui": ["Chasquikunan inka ñanpi willakuykunata apaqku, huk tampumanta huk tampukama. Ñuqapas chaynallam kani: caso nisqamanta willakuykunata apamuyki, fuentenkunawan."]
  };
  D.preguntas.forEach(function (p) {
    if (P[p.id]) p.pregunta_qu = P[p.id];
    if (R[p.id]) p.respuesta_qu = R[p.id];
  });
})();
