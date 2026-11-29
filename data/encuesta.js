/*
  Encuesta emergente. Aquí se editan las preguntas y las opciones.

  Para el quechua: texto_qu y opciones_qu (misma cantidad y orden que opciones). A Google Forms siempre se envía
  el valor en español. Si falta la versión en quechua, se muestra el español.

  PREGUNTAS PROVISIONALES: son una propuesta para probar el flujo. El grupo las reemplazará.

  Cada pregunta:
    id           nombre corto sin espacios (se usa para enlazar con el formulario de destino)
    tipo         "unica"    elige una opción
                 "multiple" puede marcar varias
                 "abierta"  texto libre
    texto        la pregunta
    opciones     lista de opciones (no aplica a "abierta")
    obligatoria  true o false

  DESTINO (dónde llegan las respuestas). Mientras `url` esté vacía, la encuesta funciona en
  «modo de prueba»: no guarda nada y se lo dice a quien la responde.

  Opción recomendada: un Google Forms del grupo con las mismas preguntas, sin recolección de correos.
    tipo   "google-forms"
    url    dirección que termina en /formResponse
    campos { id_de_pregunta: "entry.123456789", ... }  (un campo por pregunta)
  Las opciones deben escribirse EXACTAMENTE igual que en el formulario de Google.
*/
window.ENCUESTA = {
  titulo: "Encuesta a la comunidad PUCP",
  titulo_qu: "Encuesta PUCP ayllupaq",
  intro: "Es breve (unos 2 minutos), anónima y voluntaria. No pedimos tu nombre ni tu correo. Los resultados se publicarán de forma agregada.",
  destino: {
    tipo: "google-forms",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSc_z6vVbxjgtbxdRXSqr0KawIrbV6tTAtR66Peg_p3VZAZ8KQ/formResponse",
    campos: {
      conoce: "entry.46918998",
      informa: "entry.620895974",
      apoya: "entry.1574739134",
      participo: "entry.1652133635",
      porque: "entry.2063830275",
      mas: "entry.1544822637"
    }
  },
  preguntas: [
    {
      id: "conoce",
      tipo: "unica",
      texto: "¿Conoces lo que ha pasado desde mayo con el nuevo sistema de pensiones?",
      opciones: ["Nada", "Algo", "Bastante", "Mucho"],
      texto_qu: "¿Mayo killamanta kunankama musuq pensiones nisqamanta imakuna pasasqanta yachankichu?",
      opciones_qu: ["Mana imatapas", "Pisillata", "Achkhata", "Ancha achkhata"],
      obligatoria: true
    },
    {
      id: "informa",
      tipo: "multiple",
      texto: "¿Cómo te enteras de lo que pasa? Puedes marcar varias.",
      opciones: ["Redes sociales", "Compañeros", "Docentes", "Comunicados de la universidad", "Comunicados de la Federación", "Medios de prensa", "No me entero"],
      texto_qu: "¿Imaynatan willakuykunata yachanki? Achkhatapas akllayta atinki.",
      opciones_qu: ["Redes sociales", "Kuska yachakuqkuna", "Yachachiqkuna", "Universidadpa willaynin", "Federaciónpa willaynin", "Willakuq medios", "Manan yachanichu"],
      obligatoria: true
    },
    {
      id: "apoya",
      tipo: "unica",
      texto: "¿Apoyas las movilizaciones estudiantiles?",
      opciones: ["Sí", "En parte", "No", "No sé"],
      texto_qu: "¿Yachakuqkunapa movilizacionninkunata yanapankichu?",
      opciones_qu: ["Arí", "Pisillata", "Manan", "Manan yachanichu"],
      obligatoria: true
    },
    {
      id: "participo",
      tipo: "unica",
      texto: "¿Has participado en alguna?",
      opciones: ["Sí", "No"],
      texto_qu: "¿Huk movilizacionpi karqankichu?",
      opciones_qu: ["Arí", "Mana"],
      obligatoria: true
    },
    {
      id: "porque",
      tipo: "multiple",
      texto: "Si no has participado, ¿por qué? Puedes marcar varias.",
      opciones: ["No sabía qué estaba pasando", "Miedo a sanciones", "Falta de tiempo", "No confío en quienes convocan", "No estoy de acuerdo con la forma de protesta", "No me afecta", "Otra razón", "He participado"],
      texto_qu: "Mana karqaspaqa, ¿imarayku? Achkhatapas akllayta atinki.",
      opciones_qu: ["Mana yacharqanichu imataq pasasqanta", "Sanciónmanta manchakuy", "Mana tiempoyuq kani", "Mana atiyniyuqkunapi confiakuni", "Manan protestapa ruwayninwan kuskachu kani", "Manan nuqamanqa chayanchu", "Huk imarayku", "Karqanin"],
      obligatoria: false
    },
    {
      id: "mas",
      tipo: "abierta",
      texto: "¿Qué te haría participar más? (opcional)",
      texto_qu: "¿Imataq aswan participayta munachisunki? (munaspalla)",
      obligatoria: false
    }
  ]
};
