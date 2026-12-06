// Contenido de los juegos de números.

// "Suma con dibujos": cada línea es una suma. Para agregar una, copia una línea y cámbiala:
//   { a: 2, b: 1, dibujo: '🍎' },
// Por ahora los resultados van de 2 a 5. Más adelante puedes subir el nivel con números mayores.
export const sumas = [
  { a: 1, b: 1, dibujo: '🍎' },
  { a: 2, b: 1, dibujo: '⭐' },
  { a: 1, b: 2, dibujo: '🐟' },
  { a: 2, b: 2, dibujo: '🌸' },
  { a: 3, b: 1, dibujo: '🚗' },
  { a: 1, b: 3, dibujo: '🍓' },
  { a: 3, b: 2, dibujo: '🐱' },
  { a: 2, b: 3, dibujo: '⚽' },
  { a: 4, b: 1, dibujo: '🎈' },
  { a: 1, b: 4, dibujo: '🍌' },
];

// "Agrupa y cuenta": cada ronda tiene 2 cajas. Los objetos de cada caja aparecen mezclados
// y el niño los lleva a la caja que tiene su mismo dibujo. Cantidades de 1 a 5.
export const rondasAgrupar = [
  { cajas: [{ dibujo: '🍎', cantidad: 3 }, { dibujo: '🐟', cantidad: 2 }] },
  { cajas: [{ dibujo: '⭐', cantidad: 2 }, { dibujo: '🌸', cantidad: 4 }] },
  { cajas: [{ dibujo: '🐱', cantidad: 1 }, { dibujo: '🐶', cantidad: 3 }] },
  { cajas: [{ dibujo: '🚗', cantidad: 4 }, { dibujo: '⚽', cantidad: 2 }] },
  { cajas: [{ dibujo: '🍌', cantidad: 5 }, { dibujo: '🍓', cantidad: 2 }] },
];
