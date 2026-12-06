// Contenido de ejemplo del juego "Reto de preguntas" (plantilla Reto de preguntas).
// - segundos: tiempo para responder cada pregunta (de 5 a 120).
// - comodines: si se ofrecen las ayudas "50/50" (quita respuestas incorrectas) y "+10 s" (más tiempo). Cada una se usa una vez.
// - bonificacion: si la última pregunta es de bonificación (vale el doble).
// - preguntas: igual que en src/contenido/preguntas.js (2 a 4 opciones; "correcta" cuenta desde 0).
export const reto = {
  segundos: 20,
  comodines: true,
  bonificacion: true,
  preguntas: [
    { pregunta: '¿Qué animal dice "guau"?', dibujo: '🐶', opciones: ['Perro', 'Gato', 'Vaca', 'Pato'], correcta: 0 },
    { pregunta: '¿De qué color es el pasto?', dibujo: '🌱', opciones: ['Rojo', 'Verde', 'Azul', 'Negro'], correcta: 1 },
    { pregunta: '¿Cuántas patas tiene un perro?', dibujo: '🐾', opciones: ['2', '3', '4', '6'], correcta: 2 },
    { pregunta: '¿Qué usamos para lavarnos los dientes?', dibujo: '🪥', opciones: ['Cepillo', 'Peineta', 'Zapato'], correcta: 0 },
    { pregunta: '¿Qué sale en el cielo de noche?', dibujo: '🌙', opciones: ['El sol', 'La luna', 'Un arcoíris', 'Un avión'], correcta: 1 },
  ],
};
