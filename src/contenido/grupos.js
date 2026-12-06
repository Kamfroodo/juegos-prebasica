// Grupos de ejemplo del juego "Clasifica en grupos" (plantilla Clasifica en grupos).
// - nombre: el grupo, que se muestra como título de la caja.
// - dibujo (opcional): un emoji que acompaña al nombre. Conviene que no sea igual al de un elemento.
// - elementos: lo que hay que llevar a ese grupo; cada uno con su dibujo y, si quieres, su nombre (se usa para leerlo en voz alta).
export const grupos = [
  {
    nombre: 'Frutas',
    dibujo: '🧺',
    elementos: [
      { dibujo: '🍎', nombre: 'manzana' },
      { dibujo: '🍌', nombre: 'plátano' },
      { dibujo: '🍇', nombre: 'uvas' },
    ],
  },
  {
    nombre: 'Animales',
    dibujo: '🐾',
    elementos: [
      { dibujo: '🐶', nombre: 'perro' },
      { dibujo: '🐱', nombre: 'gato' },
      { dibujo: '🐟', nombre: 'pez' },
    ],
  },
  {
    nombre: 'Transportes',
    dibujo: '🚦',
    elementos: [
      { dibujo: '🚗', nombre: 'auto' },
      { dibujo: '🚌', nombre: 'bus' },
      { dibujo: '🚲', nombre: 'bicicleta' },
    ],
  },
];
