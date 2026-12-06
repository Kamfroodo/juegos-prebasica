// Patrones de ejemplo del juego "Completa el patrón" (plantilla Completa el patrón).
// Se muestra una secuencia de dibujos con un espacio vacío al final y hay que elegir el dibujo que sigue.
// - secuencia: de 3 a 8 dibujos (emojis) que forman el patrón.
// - respuesta: el dibujo que va en el espacio vacío.
// - distractores (opcional): hasta 3 dibujos equivocados. Si no se ponen, se usan los otros dibujos de la secuencia.
export const patrones = [
  { secuencia: ['🔴', '🔵', '🔴', '🔵', '🔴'], respuesta: '🔵', distractores: ['🟢'] },
  { secuencia: ['🍎', '🍎', '🍌', '🍎', '🍎'], respuesta: '🍌', distractores: ['🍇'] },
  { secuencia: ['⭐', '🌙', '☀️', '⭐', '🌙'], respuesta: '☀️', distractores: [] },
  { secuencia: ['🐱', '🐶', '🐱', '🐶', '🐱'], respuesta: '🐶', distractores: ['🐭', '🐰'] },
];
