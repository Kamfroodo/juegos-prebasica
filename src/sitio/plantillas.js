// Plantillas que se muestran en la portada (por ahora solo informativas).
// Si tiene "pagina", la tarjeta abre la página de esa plantilla.
// Si no, y "juegoId" coincide con un juego del registro, la tarjeta permite probarlo.
export const PLANTILLAS = [
  { id: 'parejas', nombre: 'Arrastra y suelta', icono: '🔗', texto: 'Lleva cada dibujo hasta su silueta, arrastrándolo o con un clic.', pagina: 'plantilla-unir' },
  { id: 'cuestionario', nombre: 'Cuestionario', icono: '✅', texto: 'Una serie de preguntas de opción múltiple. Pulsa la respuesta correcta para continuar.', pagina: 'plantilla-cuestionario' },
  { id: 'flash', nombre: 'Tarjetas flash', icono: '🃏', texto: 'Ponte a prueba usando tarjetas con indicaciones en el anverso y respuestas en el reverso.', pagina: 'plantilla-flash' },
  { id: 'grupo', nombre: 'Clasifica en grupos', icono: '🧺', texto: 'Lleva cada elemento al grupo al que pertenece, arrastrándolo o con un clic.', pagina: 'plantilla-grupos' },
  { id: 'frase', nombre: 'Rellena los espacios', icono: '✏️', texto: 'Lleva cada palabra a su lugar para completar la frase.', pagina: 'plantilla-frases' },
  { id: 'concurso', nombre: 'Reto de preguntas', icono: '🏆', texto: 'Responde contra el reloj, con dos ayudas especiales y una pregunta final que vale el doble.', pagina: 'plantilla-reto' },
  { id: 'cartas', nombre: 'Saca una carta', icono: '🎴', texto: 'Saca una carta tras otra de un mazo barajado, sin que se repitan.', pagina: 'plantilla-cartas' },
  { id: 'oveja', nombre: 'Busca la pareja', icono: '🐑', texto: 'Toca la respuesta que va con cada pista: las acertadas desaparecen hasta que no quede ninguna.', pagina: 'plantilla-pareja' },
  { id: 'rueda', nombre: 'Gira la ruleta', icono: '🎡', texto: 'Haz girar la ruleta y descubre qué elemento te toca.', pagina: 'plantilla-rueda' },
  { id: 'reordenar', nombre: 'Arma la oración', icono: '↔️', texto: 'Pon las palabras revueltas en su lugar para formar cada oración.', pagina: 'plantilla-oracion' },
  { id: 'anagrama', nombre: 'Ordena las letras', icono: '🔤', texto: 'Lleva cada letra a su casilla para formar la palabra o la frase.', pagina: 'plantilla-letras' },
  { id: 'abrecajas', nombre: 'Cajas sorpresa', icono: '🎁', texto: 'Abre las cajas de a una y descubre la sorpresa que esconde cada una.', pagina: 'plantilla-cajas' },
  { id: 'patron', nombre: 'Completa el patrón', icono: '🔁', texto: 'Mira la secuencia de dibujos y elige el que sigue para completarla.', pagina: 'plantilla-patron' },
];

// Beneficios principales de la portada. Textos provisionales: se afinarán con las necesidades de las docentes.
export const BENEFICIOS = [
  { id: 'minuto', icono: '⚡', titulo: 'Arma tu juego en un abrir y cerrar de ojos', texto: 'Escribe lo que quieres enseñar y tu curso ya puede jugarlo. Si prefieres, la IA te echa una mano con las ideas.' },
  { id: 'plantillas', icono: '🧩', titulo: 'Una colección de plantillas', texto: 'Cuestionarios, parejas para unir, tarjetas didácticas, ruleta del azar y ordenar por grupos. Pasa de una a otra con un solo clic.' },
  { id: 'biblioteca', icono: '📚', titulo: 'Material listo para el aula', texto: 'Revisa en la biblioteca las actividades que otras docentes han preparado y úsalas en tu clase.' },
  { id: 'imprimir', icono: '🖨️', titulo: 'Llévala también en papel', texto: 'Convierte tus actividades en hojas de trabajo ordenadas y listas para usar en la sala o para enviar a casa.' },
  { id: 'ensena', icono: '🖥️', titulo: 'Tú eliges cómo jugar', texto: 'Proyecta la actividad en la sala para jugar todos juntos, o deja que cada niño participe desde su dispositivo mientras ves cómo le va.' },
  { id: 'personaliza', icono: '🎨', titulo: 'Hazlo a tu medida', texto: 'Usa el mismo contenido en juegos diferentes. Cambia la plantilla, los colores o las reglas con solo un clic.' },
];
