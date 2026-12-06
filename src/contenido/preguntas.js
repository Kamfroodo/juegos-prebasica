// Preguntas de ejemplo del juego "Cuestionario" (plantilla Cuestionario).
// - pregunta: el texto.
// - dibujo (opcional): un emoji que acompaña la pregunta.
// - opciones: entre 2 y 4 respuestas.
// - correcta: posición de la respuesta correcta en "opciones", contando desde 0 (0 = la primera).
export const preguntas = [
  { pregunta: '¿Qué animal dice "miau"?', dibujo: '🐱', opciones: ['Perro', 'Gato', 'Vaca', 'Pato'], correcta: 1 },
  { pregunta: '¿Cuántas ruedas tiene una bicicleta?', dibujo: '🚲', opciones: ['2', '3', '4'], correcta: 0 },
  { pregunta: '¿De qué color es el sol en un dibujo?', dibujo: '☀️', opciones: ['Azul', 'Verde', 'Amarillo', 'Morado'], correcta: 2 },
  { pregunta: '¿Qué fruta es roja y crece en un árbol?', dibujo: '🍎', opciones: ['Manzana', 'Plátano', 'Uva'], correcta: 0 },
  { pregunta: '¿Cuántos dedos tiene una mano?', dibujo: '✋', opciones: ['4', '5', '6', '10'], correcta: 1 },
];
