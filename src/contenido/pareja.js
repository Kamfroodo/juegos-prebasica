// Parejas de ejemplo del juego "Busca la pareja" (plantilla Busca la pareja).
// Se muestra una pista y hay que tocar la respuesta que le corresponde; las respuestas acertadas desaparecen.
// - pista / respuesta: el texto de cada lado (puede ir vacío si hay dibujo).
// - dibujoPista / dibujoRespuesta (opcionales): de 1 a 3 emojis que acompañan cada lado.
// Hacen falta al menos 2 parejas, y no puede haber dos respuestas iguales.
export const parejas = [
  { pista: 'Gato', dibujoPista: '🐱', respuesta: 'Miau', dibujoRespuesta: '🗣️' },
  { pista: 'Abeja', dibujoPista: '🐝', respuesta: 'Miel', dibujoRespuesta: '🍯' },
  { pista: 'Vaca', dibujoPista: '🐮', respuesta: 'Leche', dibujoRespuesta: '🥛' },
  { pista: 'Gallina', dibujoPista: '🐔', respuesta: 'Huevo', dibujoRespuesta: '🥚' },
  { pista: 'Oveja', dibujoPista: '🐑', respuesta: 'Lana', dibujoRespuesta: '🧶' },
];
