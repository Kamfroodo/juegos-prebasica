// Lógica pura del juego "Gira la ruleta": una rueda dividida en sectores iguales que se detiene en uno al azar.
// Los ángulos van en grados, hacia la derecha (como las agujas del reloj), y el sector 0 empieza arriba.
export const MIN_ELEMENTOS = 2;
export const MAX_ELEMENTOS = 12;
export const VUELTAS = 5;

const limpio = (x) => (typeof x === 'string' ? x.trim() : '');

// Deja solo los elementos jugables (con texto o dibujo). Hacen falta de MIN a MAX; si sobran, se usan los primeros.
export function prepararElementos(datos) {
  const elementos = datos
    .filter((e) => limpio(e?.texto) !== '' || limpio(e?.dibujo) !== '')
    .map((e, i) => ({ id: `e${i}`, texto: limpio(e.texto), dibujo: limpio(e.dibujo) }))
    .slice(0, MAX_ELEMENTOS);
  return elementos.length >= MIN_ELEMENTOS ? elementos : [];
}

// Elige al azar un sector de entre los que aún no salieron (o de todos, si no se excluye ninguno).
// Devuelve null si ya no queda ninguno.
export function elegirIndice(total, excluidos = [], azar = Math.random) {
  const libres = Array.from({ length: total }, (_, i) => i).filter((i) => !excluidos.includes(i));
  return libres.length === 0 ? null : libres[Math.floor(azar() * libres.length)];
}

// Ángulo al que hay que girar la rueda para que la flecha (arriba) quede sobre el sector "indice".
// Siempre es mayor que el ángulo actual, así la rueda da varias vueltas y nunca gira hacia atrás.
// La flecha cae en cualquier punto del sector, sin acercarse a sus bordes.
export function anguloFinal(actual, indice, total, azar = Math.random, vueltas = VUELTAS) {
  const sector = 360 / total;
  const dentro = (azar() - 0.5) * sector * 0.7;
  const objetivo = (((360 - ((indice + 0.5) * sector + dentro)) % 360) + 360) % 360;
  const base = actual - (((actual % 360) + 360) % 360);
  return base + vueltas * 360 + objetivo;
}

// Qué sector queda bajo la flecha cuando la rueda está girada "angulo" grados.
export function indiceEn(angulo, total) {
  const bajoLaFlecha = (360 - (((angulo % 360) + 360) % 360)) % 360;
  return Math.floor(bajoLaFlecha / (360 / total)) % total;
}
