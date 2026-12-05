/*
  Chasqui en quechua (Runasimi, variedad Cusco-Collao). BORRADOR sin revisión de hablantes.
  Se une a data/chasqui.js por el id de cada pregunta. Todas las respuestas tienen versión en quechua;
  los nombres, cifras, fechas y medios se mantienen igual que en español. Debe revisarlo un hablante.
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
    "que-pasa": ["2026 mayo killamantapacha musuq pensiones becas sistemamanta protestakuna kachkan. Mayo 21 p'unchawpi rectoradopas yachakuqkunapas huk rimanakuyta firmarqanku. Noviembre 18 p'unchawpi yachakuqkunaqa campuspa chunka punkunmanta pichqata wichq'arqanku (Correo).", "Yachakuqkunan ninku universidadqa rimanakusqata mana hunt'asqanta. Rectoradotaq nin reformaqa suspendesqa kasqanta."],
    "sistema": ["Vicerrectora Mónica Bonifazpa nisqanman hina, 2027 ciclomanta isqun pago escalakunaqa pusaq nivelkunawan tikrasqa kanman: tawa beca parcial hatun subsidioyuq, tawataq escala regular."],
    "vigente": ["Rectoradoqa nin reformaqa suspendesqa kasqanta: isqun pago escalakunaqa 2027 watakama kanqa, mana musuq yapakuykunayuq (Correo, 18 noviembre).", "Yachakuqkunataq ninku universidadqa mayo 21 rimanakusqata mana hunt'asqanta, aswanta procesos disciplinariosmanta, yachakuqkunaq representacionninmantapas."],
    "acuerdo": ["Gestiónpa nisqanman hina, Equipo Rectoralqa Consejo Universitarioman musuq sistemata suspendenankupaq mañakuyta apanman karqa, huk mesa de diálogo ruwakunman karqa, pasasqakunataq justicia restaurativawan qhawarisqa kanman karqa, «mana punitiva».", "Kunanqa yachakuqkunapas rectoradopas procesokunamanta imatachus rimanakurqanku chayta hukniraqta yuyarinku."],
    "procesos": ["Rector Julio del Valle Ballónpa nisqanman hina, isqun yachakuqkunan kanku, maqanakuykunarayku, infraestructurata waqllichisqankuraykupas, ichaqa manaraq chiqaqchasqachu; manaraqtaq sanciónkuna kanchu (Gestión, 19 noviembre).", "Federaciónpa vicepresidentan Consuelo Escobarpa nisqanman hina, procesokuna willakuqtinmi yachakuqkunaqa mesa de diálogoman manaña rirqankuchu."],
    "sancion": ["Iskay imakunan llapapa ñawpaqninpi nisqa. Vicerrectora Bonifazmi nirqa «universidadqa manan hayk'appas represaliata ruwanchu» (Correo, 14 mayo). Rectortaq nirqa universidadqa protestay derechota respetan, ichaqa chayqa manan huk runakunata otaq imaymanakunata waqllichinapaqchu (Gestión, 19 noviembre).", "Kayqa manan asesoría legalchu. Casoykipaq ima kamachikuykunachus kan chayta yachanaykipaqqa, universidadpa reglamento disciplinario oficialninta qhaway."],
    "clases": ["Rectoradoqa nirqa llank'aykuna allillanpi qatisqanta. Gestiónmi noviembre 19 p'unchawpi willarqa clasekunaqa avenida Riva Agüeronta qatisqanta, avenida Universitariapitaq kimsa punku wichq'asqa kasqanta.", "Willakuykunaqa punkukunaq yupayninpi mana kikinchu: 18 p'unchawpi pichqa (Correo), 19 p'unchawpitaq kimsa (Gestión)."],
    "veinte": ["Huñuq qillqasqanman hina, punkukunata hap'iyqa viernes 20 noviembrekama karqa."],
    "participar": ["Willakuyta yachaywan qallariy: pachapi pasasqakunata, iskay willakuytapas ñawinchay. Chaymanta hukniraq yuyaq runakunawan rimay, encuestata kutichiy, Federaciónpa, COPESSpa, universidadpa cuentankunatataq qatiy, asambleakunamanta convocatoriakunamantapas yachanaykipaq."],
    "convocatoria": ["Consuelo Escobarpa nisqanman hina, comisión asesorapa informenqa watapa qhipa Consejo Universitarionpi rikuchikunman, diciembre killapaq suyakusqa (Gestión).", "Convocatoriakunataqa organizacionkunan cuentankunapi churanku; chay cuentakunaqa Muévete PUCP nisqapi kachkan."],
    "redes": ["Muévete PUCP nisqapin kachkan Federación de Estudiantespa, COPESSpa, universidadpa Instagram cuentankunaman enlacekuna."],
    "encuesta": ["Arí. Manan sutiykita nitaq correoykita mañakuykuchu. Tukuy kutichisqakunata huñusqallan willasaqku, manan sapa kutichiyta."],
    "quien": ["Curso Información y Cultura Digital nisqapi (PUCP, 2026-2) yachakuqkunapa huñunmi. Manan universidadpa nitaq Federación de Estudiantespa oficial medionchu."],
    "tesis": ["Kaytan huñu nin: PUCP ayllumanta wakinqa pensiones protestakunawan simpatizanku, ichaqa chay simpatíaqa manan participaciónman tikrakunchu, willakuy p'akisqa chayasqanrayku, sanciónkunamanta manchakusqankuraykupas. Encuestaqa chayta chiqaqchayta munan."],
    "glosario": ["Glosarioqa suqtata willan: autocomunicación de masas, contrapoder, espacio híbrido (Castells); cultura participativa, inteligencia colectiva (Jenkins); sociedades de control (Deleuze)."],
    "toma": ["Huñuq qillqasqanman hina, rectorado wasita hap'iyqa mayo 13 p'unchawpi qallarirqa. Pressenzapa nisqanman hina, achkha p'unchawkuna karqa."],
    "copess": ["Comisión Permanente de Seguridad y Seguimiento del estudiantado PUCP nisqam. Instagrampi cuentan kan (@copess.pe), Muévete PUCP nisqapitaq tarinki."],
    "responder": ["P'anqaman haykuspa huk willay rikhurin encuestata kutichinapaq botónwan; p'anqata qhawanaykipaqmi kutichinayki. Encuesta p'anqamantapas kichayta atinki. Pisi tapunallan, mana sutiyuqtaq."],
    "contacto": ["Qillqamuwayku: contacto@movilizatepucp.site. Tapukuykunapaq otaq willakuykunapaq."],
    "chasqui": ["Chasquikunan inka ñanpi willakuykunata apaqku, huk tampumanta huk tampukama. Ñuqapas chaynallam kani: casomanta willakuykunata apamuyki, fuentenkunawan."]
  };
  var E = {
    "Ver la línea de tiempo": "Pachapi pasasqakunata qhaway",
    "Ver cómo empezó todo": "Imaynatan qallarirqa qhaway",
    "Ver las dos versiones": "Iskay willakuyta qhaway",
    "Ir a Muévete PUCP": "Muévete PUCPman riy",
    "Ver la página de la encuesta": "Encuesta p'anqata qhaway",
    "Ir a la encuesta": "Encuestaman riy",
    "Ver El proyecto": "Proyectota qhaway",
    "Ver el glosario": "Glosariota qhaway"
  };
  D.preguntas.forEach(function (p) {
    if (P[p.id]) p.pregunta_qu = P[p.id];
    if (R[p.id]) p.respuesta_qu = R[p.id];
    if (p.enlace && E[p.enlace.texto]) p.enlace.texto_qu = E[p.enlace.texto];
  });
})();
