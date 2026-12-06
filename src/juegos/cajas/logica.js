import { barajar } from '../../lib/barajar.js';

// Lógica pura del juego "Cajas sorpresa": varias cajas cerradas, cada una con un elemento escondido.
export const MIN_CAJAS = 2;
export const MAX_CAJAS = 12;

const limpio = (x) => (typeof x === 'string' ? x.trim() : '');

// Deja solo los elementos jugables (con texto o dibujo), hasta MAX_CAJAS. Con menos de MIN_CAJAS no hay juego.
export function prepararCajas(datos) {
  const cajas = datos
    .filter((c) => limpio(c?.texto) !== '' || limpio(c?.dibujo) !== '')
    .map((c) => ({ texto: limpio(c.texto), dibujo: limpio(c.dibujo) }))
    .slice(0, MAX_CAJAS);
  return cajas.length >= MIN_CAJAS ? cajas : [];
}

// Una partida nueva: los elementos se reparten al azar en las cajas y todas empiezan cerradas.
export const crearJuego = (cajas, azar = Math.random) => ({ cajas: barajar(cajas, azar), abiertas: [], ultima: null });

// Abre una caja (la guarda como la última abierta). Si ya estaba abierta o no existe, no cambia nada.
export function abrir(estado, indice) {
  if (!Number.isInteger(indice) || indice < 0 || indice >= estado.cajas.length || estado.abiertas.includes(indice)) return estado;
  return { ...estado, abiertas: [...estado.abiertas, indice], ultima: indice };
}

export const estaAbierta = (estado, indice) => estado.abiertas.includes(indice);
export const quedan = (estado) => estado.cajas.length - estado.abiertas.length;
export const terminado = (estado) => quedan(estado) === 0;
