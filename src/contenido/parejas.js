// Contenido del juego "Unir parejas con siluetas" (plantilla "Creador de juegos para unir").
// Cada ronda es una pantalla: una lista de dibujos que el estudiante lleva a la casilla de su silueta.
// - id: nombre corto, en minúsculas y sin repetirse dentro de la ronda (se usa para leer en voz alta y para accesibilidad).
// - dibujo: un emoji.
// Para agregar una ronda, copia un bloque { items: [...] }. Cada ronda necesita al menos 2 dibujos; lo ideal son 9 o menos.
export const rondas = [
  {
    items: [
      { id: 'gallina', dibujo: '🐔' },
      { id: 'mono', dibujo: '🐵' },
      { id: 'perro', dibujo: '🐶' },
      { id: 'pato', dibujo: '🦆' },
      { id: 'pez', dibujo: '🐟' },
      { id: 'tortuga', dibujo: '🐢' },
      { id: 'caballo', dibujo: '🐴' },
      { id: 'gato', dibujo: '🐱' },
      { id: 'cerdo', dibujo: '🐷' },
    ],
  },
  {
    items: [
      { id: 'vaca', dibujo: '🐮' },
      { id: 'rana', dibujo: '🐸' },
      { id: 'conejo', dibujo: '🐰' },
      { id: 'león', dibujo: '🦁' },
      { id: 'elefante', dibujo: '🐘' },
      { id: 'oveja', dibujo: '🐑' },
      { id: 'jirafa', dibujo: '🦒' },
      { id: 'oso', dibujo: '🐻' },
      { id: 'pollito', dibujo: '🐤' },
    ],
  },
];
