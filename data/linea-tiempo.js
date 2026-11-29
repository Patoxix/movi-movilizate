/*
  Línea de tiempo del caso. Cada evento es un objeto; la página se arma sola.

  Campos:
    fecha     texto que se muestra (ej. "21 de mayo de 2026")
    estado    "hecho" | "previsto"
    titulo    una frase
    texto     qué pasó, atribuyendo cada versión a quien la dice
    fuentes   [{ medio, titulo, url }]   (puede ir vacío: hechos que vivió el grupo)
    nota      (opcional) aclaración sobre discrepancias entre fuentes

  Regla: lo que viene de una fuente la cita; lo que viene del registro del grupo lo dice en el texto.
*/
window.LINEA = [
  {
    fecha: "13 de mayo de 2026",
    estado: "hecho",
    titulo: "Estudiantes toman el edificio del rectorado",
    texto: "Según el registro del grupo, la toma del edificio rectoral comenzó el 13 de mayo. Según Pressenza, duró varios días.",
    fuentes: [
      {
        medio: "Pressenza",
        titulo: "Perú: se suspende reforma de pensiones y abren mesa de diálogo en la PUCP",
        url: "https://www.pressenza.com/es/2026/05/peru-se-suspende-reforma-de-pensiones-y-abren-mesa-de-dialogo-en-la-pucp/"
      }
    ]
  },
  {
    fecha: "14 de mayo de 2026",
    estado: "hecho",
    titulo: "La universidad explica el nuevo sistema de pensiones y becas y descarta represalias",
    texto: "La vicerrectora Mónica Bonifaz explicó que, desde el ciclo 2027, las nueve escalas de pago serían reemplazadas por ocho niveles: cuatro de beca parcial con alto subsidio y cuatro escalas regulares. Hubo protestas, ingreso forzado a oficinas administrativas y bloqueos fuera de la universidad. Bonifaz afirmó que «la universidad nunca toma represalias».",
    fuentes: [
      {
        medio: "Diario Correo",
        titulo: "PUCP asegura que nuevo sistema de pensiones mantendrá becas y descarta represalias tras protestas",
        url: "https://diariocorreo.pe/edicion/lima/pucp-asegura-que-nuevo-sistema-de-pensiones-mantendra-becas-y-descarta-represalias-tras-protestas-noticia/"
      }
    ]
  },
  {
    fecha: "21 de mayo de 2026",
    estado: "hecho",
    titulo: "Rectorado y estudiantes firman un acuerdo",
    texto: "El Equipo Rectoral elevaría al Consejo Universitario el pedido de suspender el nuevo sistema. Se conformaría una mesa de diálogo sobre pensiones y becas. Los incidentes de las protestas se evaluarían con un enfoque de justicia restaurativa y «no punitiva».",
    fuentes: [
      {
        medio: "Gestión",
        titulo: "PUCP: rectorado y estudiantes alcanzan acuerdo tras diálogo por nuevo sistema de pensiones",
        url: "https://gestion.pe/peru/pucp-rectorado-y-estudiantes-alcanzan-acuerdo-tras-dialogo-por-nuevo-sistema-de-pensiones-noticia/"
      }
    ],
    nota: "Esta es la fecha clave del conflicto: las dos partes recuerdan de forma distinta qué se acordó sobre los procesos."
  },
  {
    fecha: "22 de mayo de 2026",
    estado: "hecho",
    titulo: "Termina el retiro voluntario del edificio",
    texto: "Según Gestión, el retiro voluntario de las personas que ocupaban el edificio terminaría el viernes 22 de mayo a las 9:00 a. m.",
    fuentes: [
      {
        medio: "Gestión",
        titulo: "PUCP: rectorado y estudiantes alcanzan acuerdo tras diálogo por nuevo sistema de pensiones",
        url: "https://gestion.pe/peru/pucp-rectorado-y-estudiantes-alcanzan-acuerdo-tras-dialogo-por-nuevo-sistema-de-pensiones-noticia/"
      }
    ]
  },
  {
    fecha: "Octubre de 2026",
    estado: "hecho",
    titulo: "Se notifican procesos disciplinarios a nueve estudiantes",
    texto: "Según el registro del grupo, en octubre se notificaron procesos disciplinarios a nueve estudiantes. La vicepresidenta de la Federación de Estudiantes, Consuelo Escobar, dijo que los estudiantes dejaron de asistir a la mesa de diálogo «en el momento en el que se notificaron los procesos disciplinarios». El rector, Julio del Valle Ballón, explicó que son nueve estudiantes y que los procesos son por presuntas agresiones y daños a la infraestructura.",
    fuentes: [
      {
        medio: "Diario Correo",
        titulo: "Estudiantes de la PUCP toman rectorado en protesta por nuevo sistema de pensiones",
        url: "https://diariocorreo.pe/edicion/lima/estudiantes-de-la-pucp-toman-rectorado-en-protesta-por-nuevo-sistema-de-pensiones-noticia/"
      },
      {
        medio: "Gestión",
        titulo: "Estudiantes de la PUCP bloquean accesos por rechazo a nuevo sistema de pensiones",
        url: "https://gestion.pe/peru/estudiantes-de-la-pucp-bloquean-accesos-por-rechazo-a-nuevo-sistema-de-pensiones-noticia/"
      }
    ]
  },
  {
    fecha: "18 de noviembre de 2026",
    estado: "hecho",
    titulo: "Los estudiantes bloquean cinco de los diez accesos al campus",
    texto: "Los estudiantes dicen que la universidad incumplió lo acordado el 21 de mayo: los procesos disciplinarios y la falta de representación estudiantil. El rectorado rechazó el bloqueo, dijo que las actividades continuaban con normalidad y afirmó que la reforma está suspendida: las nueve escalas de pago se mantienen hasta 2027, sin nuevos aumentos.",
    fuentes: [
      {
        medio: "Diario Correo",
        titulo: "Estudiantes de la PUCP toman rectorado en protesta por nuevo sistema de pensiones",
        url: "https://diariocorreo.pe/edicion/lima/estudiantes-de-la-pucp-toman-rectorado-en-protesta-por-nuevo-sistema-de-pensiones-noticia/"
      }
    ]
  },
  {
    fecha: "19 de noviembre de 2026",
    estado: "hecho",
    titulo: "Segundo día de bloqueo: el rector explica los procesos",
    texto: "Gestión reportó el bloqueo de tres ingresos de la avenida Universitaria, con una banderola que decía «PUCP tomada por el gremio organizado». Las clases continuaron por la avenida Riva Agüero. El rector dijo que la universidad respeta el derecho a la protesta, pero que este no justifica afectar a otras personas o bienes, y que no hay sanciones todavía.",
    fuentes: [
      {
        medio: "Gestión",
        titulo: "Estudiantes de la PUCP bloquean accesos por rechazo a nuevo sistema de pensiones",
        url: "https://gestion.pe/peru/estudiantes-de-la-pucp-bloquean-accesos-por-rechazo-a-nuevo-sistema-de-pensiones-noticia/"
      }
    ],
    nota: "Las notas difieren en el número de accesos: cinco el 18 (Correo) y tres el 19 (Gestión)."
  },
  {
    fecha: "20 de noviembre de 2026",
    estado: "hecho",
    titulo: "Tercer día de toma de accesos",
    texto: "Según el registro del grupo, la toma de accesos se mantuvo hasta el viernes 20.",
    fuentes: []
  },
  {
    fecha: "Diciembre de 2026 (previsto)",
    estado: "previsto",
    titulo: "Posible informe de la comisión asesora",
    texto: "Según Consuelo Escobar, una comisión asesora prepara un informe que podría presentarse en el último Consejo Universitario del año, previsto para diciembre.",
    fuentes: [
      {
        medio: "Gestión",
        titulo: "Estudiantes de la PUCP bloquean accesos por rechazo a nuevo sistema de pensiones",
        url: "https://gestion.pe/peru/estudiantes-de-la-pucp-bloquean-accesos-por-rechazo-a-nuevo-sistema-de-pensiones-noticia/"
      }
    ]
  }
];
