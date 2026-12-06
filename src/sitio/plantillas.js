// Plantillas que se muestran en la portada (por ahora solo informativas).
// Si tiene "pagina", la tarjeta abre la página de esa plantilla.
// Si no, y "juegoId" coincide con un juego del registro, la tarjeta permite probarlo.
export const PLANTILLAS = [
  { id: 'parejas', nombre: 'Creador de juegos para unir', icono: '🔗', texto: 'Arrastra y suelta cada palabra junto a su definición.', pagina: 'plantilla-unir' },
  { id: 'cuestionario', nombre: 'Cuestionario', icono: '✅', texto: 'Una serie de preguntas de opción múltiple. Pulsa la respuesta correcta para continuar.', pagina: 'plantilla-cuestionario' },
  { id: 'flash', nombre: 'Tarjetas flash', icono: '🃏', texto: 'Ponte a prueba usando tarjetas con indicaciones en el anverso y respuestas en el reverso.', pagina: 'plantilla-flash' },
  { id: 'grupo', nombre: 'Ordenar por grupo', icono: '🧺', texto: 'Arrastra y suelta cada elemento en su grupo correcto.', juegoId: 'agrupar' },
  { id: 'frase', nombre: 'Completar la frase', icono: '✏️', texto: 'Una actividad "cloze" en la que arrastras y sueltas palabras en espacios en blanco dentro de un texto.' },
  { id: 'concurso', nombre: 'Concurso de preguntas', icono: '🏆', texto: 'Un cuestionario de opción múltiple con límite de tiempo, comodines y una ronda de bonificación.' },
  { id: 'cartas', nombre: 'Cartas al azar', icono: '🎴', texto: 'Reparte tarjetas al azar de un mazo barajado.' },
  { id: 'oveja', nombre: 'Cada oveja con su pareja', icono: '🐑', texto: 'Toca en la respuesta correspondiente para eliminarla. Repite hasta que todas las respuestas estén eliminadas.' },
  { id: 'rueda', nombre: 'Rueda aleatoria', icono: '🎡', texto: 'Gira la rueda para ver qué elemento aparece a continuación.' },
  { id: 'reordenar', nombre: 'Reordenar', icono: '↔️', texto: 'Arrastra y suelta palabras para reordenar cada oración correctamente.' },
  { id: 'anagrama', nombre: 'Anagrama', icono: '🔤', texto: 'Arrastra las letras a sus posiciones correctas para ordenar la palabra o frase.', juegoId: 'armar-palabra' },
  { id: 'abrecajas', nombre: 'Abrecajas', icono: '🎁', texto: 'Toca cada caja una por una para abrirlas y descubrir el elemento que hay en su interior.' },
];

// Beneficios principales de la portada. Textos provisionales: se afinarán con las necesidades de las docentes.
export const BENEFICIOS = [
  { id: 'minuto', icono: '⚡', titulo: 'Crea una actividad en 1 minuto', texto: 'Añade tu contenido y dale a jugar. O deja que la IA lo escriba por ti.' },
  { id: 'plantillas', icono: '🧩', titulo: 'Más de 30 plantillas', texto: 'Cuestionario, Une las correspondencias, Tarjetas didácticas, Rueda del azar, Ordenar por grupo. Cambia con un clic.' },
  { id: 'biblioteca', icono: '📚', titulo: 'Actividades listas para usar', texto: 'Explora millones de actividades creadas por profesores en nuestra biblioteca.' },
  { id: 'imprimir', icono: '🖨️', titulo: 'Imprime cualquier actividad', texto: 'Cada actividad se imprime como una hoja de trabajo limpia. Lista para clase o para deberes.' },
  { id: 'ensena', icono: '🖥️', titulo: 'Enseña a tu manera', texto: 'Juega con toda la clase en la pantalla del aula o deja que los estudiantes jueguen en sus dispositivos y sigue sus resultados.' },
  { id: 'personaliza', icono: '🎨', titulo: 'Personaliza a tu gusto', texto: 'Mismo contenido, juegos distintos. Cambia de plantilla, colores o reglas con un clic.' },
];
