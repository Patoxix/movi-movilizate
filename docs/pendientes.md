# Pendientes según la rúbrica

| Pieza | Estado | Qué falta |
|---|---|---|
| Manifiesto (200–300 palabras) | Borrador en la página | Que el grupo lo lea, lo edite y quite la etiqueta «Borrador» |
| Encuesta (≥ 5 personas, a favor y en contra) | Pendiente | Crear el formulario (ver `encuesta-propuesta.md`), pegar el enlace |
| Glosario (5–6 conceptos con bibliografía) | Borrador en la página | Verificar definiciones y referencias contra las lecturas |
| Mínimo 2 extras | Línea de tiempo, «Dos versiones» y Chasqui (chat de preguntas frecuentes) ya hechos | Confirmar con el profesor si cuentan como extras |
| Reflexión escrita (800–1000 palabras + bibliografía) | Pendiente | Se entrega en Paideia, no va en la página |
| Autoevaluación (rúbrica adjunta) | Pendiente | Llegó sin el adjunto |

## Datos por documentar (opcional)

- Publicaciones de Instagram que respalden la toma del 13 de mayo, los procesos de octubre y el 20 de noviembre (hoy el texto dice «según el registro del grupo»).
- Canales y próximas convocatorias para la sección «Muévete PUCP».

## Cambios de la versión 2 (23 nov)

- Aviso importante como ventana a pantalla casi completa que bloquea la página hasta responder la encuesta (desde el 30 nov ya no tiene ×). La encuesta se responde en una ventana emergente, no en un enlace.
- Logo: una M. Tipografías nuevas (Zilla Slab y Public Sans).
- Páginas separadas, con menú de tres rayas.
- Página de Privacidad (sin cookies).
- Muévete PUCP con las cuentas de Instagram de la Federación, COPESS y la PUCP.
- Chasqui: robotsito con chullo y preguntas frecuentes.

## Pendientes de esta versión

- Pasar las preguntas y opciones definitivas de la encuesta (hoy hay 6 provisionales en `data/encuesta.js`).
- Encuesta conectada a un Google Forms (cuenta fuafua380@gmail.com), sin recolección de correos. Si se cambian preguntas u opciones en `data/encuesta.js`, hay que cambiarlas igual en el Forms y actualizar los `entry.` (o pedir que se regenere). El conteo está en Forms > Respuestas.
- Pasar capturas de publicaciones para cargarlas en `data/publicaciones.js` (con enlace a la original).
- Verificar el nombre exacto de COPESS en su perfil.
- Revisar las respuestas de Chasqui con el grupo, sobre todo la de sanciones.

## Versión 3 (29 nov)

- Dominio: https://movilizatepucp.site. Contacto: contacto@movilizatepucp.site.
- Chasqui conversador: responde saludos igual que se los escriben, agradecimientos, despedidas y «¿eres una IA?» (responde que es Chasqui, el asistente de preguntas frecuentes). Entiende preguntas sin «¿», sin tildes y con abreviaturas.
- Quechua (Runasimi, variedad Cusco-Collao): selector Español / Quechua (Runasimi) en la cabecera, el aviso y el chat. Traducidos: aviso, encuesta, menú, Chasqui (interfaz, saludos, nombres de preguntas y 4 respuestas) y un resumen del manifiesto. El resto de páginas sigue en español.
- La traducción es un BORRADOR sin revisar: hace falta que una persona que hable quechua la revise (`data/qu.js`, `data/chasqui-qu.js`, `texto_qu` y `opciones_qu` en `data/encuesta.js`). Mientras tanto el sitio avisa «Traducción al quechua en revisión».
- Si cambian las preguntas de la encuesta, hay que traducirlas de nuevo.

## Versión 4 (5 dic)

- La página Voces pasa a llamarse «Encuesta»: se quitaron las tarjetas de entrevista, testimonios y videoensayo (no se publicarán en el sitio).
- Todo el sitio se puede ver en quechua: páginas (`data/qu-paginas.js`), línea de tiempo, menú, aviso, encuesta y todas las respuestas del Chasqui. Nombres propios, cifras, fechas, cuentas y títulos de noticias se mantienen en el original.
- Sigue siendo un BORRADOR sin revisión de hablantes; el pie y el chat lo indican.
