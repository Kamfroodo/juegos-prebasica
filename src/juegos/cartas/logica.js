import { barajar } from '../../lib/barajar.js';

// Lógica pura del juego "Saca una carta": un mazo barajado del que se sacan cartas, sin repetir, hasta agotarlo.
export const MIN_CARTAS = 2;

const cartaValida = (c) =>
  (typeof c?.texto === 'string' && c.texto.trim() !== '') || (typeof c?.dibujo === 'string' && c.dibujo.trim() !== '');

// Deja solo las cartas jugables, con los textos limpios. Con menos de MIN_CARTAS no hay juego.
export function prepararCartas(datos) {
  const cartas = datos.filter(cartaValida).map((c) => ({
    texto: typeof c.texto === 'string' ? c.texto.trim() : '',
    dibujo: typeof c.dibujo === 'string' ? c.dibujo.trim() : '',
  }));
  return cartas.length >= MIN_CARTAS ? cartas : [];
}

// Un mazo nuevo: todas las cartas barajadas y ninguna sacada.
export const nuevoMazo = (cartas, azar = Math.random) => ({ cartas: barajar(cartas, azar), sacadas: 0 });

export const quedan = (mazo) => mazo.cartas.length - mazo.sacadas;

// Saca la siguiente carta del mazo. Si no quedan, no cambia nada.
export const sacar = (mazo) => (quedan(mazo) === 0 ? mazo : { ...mazo, sacadas: mazo.sacadas + 1 });

// La última carta sacada (null si todavía no se sacó ninguna).
export const actual = (mazo) => (mazo.sacadas === 0 ? null : mazo.cartas[mazo.sacadas - 1]);

// Las cartas que ya salieron antes de la actual, de la más reciente a la más antigua.
export const anteriores = (mazo) => mazo.cartas.slice(0, Math.max(0, mazo.sacadas - 1)).reverse();
