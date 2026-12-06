import { barajarDistinto } from '../../lib/barajar.js';

// Lógica pura del juego "Completa el patrón": una secuencia de dibujos con un espacio al final
// y varias opciones entre las que hay que elegir la que sigue.
export const MIN_SECUENCIA = 3;
export const MAX_SECUENCIA = 8;
export const MAX_OPCIONES = 4;

const limpio = (x) => (typeof x === 'string' ? x.trim() : '');
const unicos = (lista) => [...new Set(lista)];

// Las opciones de un patrón: la respuesta, sus distractores y, si faltan, los otros dibujos de la secuencia.
// Siempre son únicas, incluyen la respuesta y no pasan de MAX_OPCIONES. Devuelve [] si no se pueden formar 2.
export function opcionesDe(secuencia, respuesta, distractores = []) {
  const buenos = unicos(distractores.map(limpio).filter((d) => d !== '' && d !== respuesta));
  const delPatron = unicos(secuencia.filter((d) => d !== respuesta));
  const otras = unicos([...buenos, ...delPatron]).slice(0, MAX_OPCIONES - 1);
  return otras.length === 0 ? [] : [respuesta, ...otras];
}

// Deja solo los patrones jugables: secuencia de MIN a MAX dibujos, una respuesta y al menos 2 opciones.
export function prepararPatrones(datos) {
  return datos
    .map((p) => {
      const secuencia = Array.isArray(p?.secuencia) ? p.secuencia.map(limpio).filter(Boolean) : [];
      const respuesta = limpio(p?.respuesta);
      const opciones = respuesta ? opcionesDe(secuencia, respuesta, Array.isArray(p?.distractores) ? p.distractores : []) : [];
      return { secuencia, respuesta, opciones };
    })
    .filter((p) => p.secuencia.length >= MIN_SECUENCIA && p.secuencia.length <= MAX_SECUENCIA && p.opciones.length >= 2);
}

// Una ronda nueva: las opciones revueltas (cada una con su id) y el espacio vacío.
export function crearRonda(patron, azar = Math.random) {
  const opciones = patron.opciones.map((dibujo, i) => ({ id: `o${i}`, dibujo }));
  return { ...patron, banco: barajarDistinto(opciones, azar, (o) => o.dibujo), puesta: null };
}

// Pone una opción en el espacio. Acierta si es la respuesta; si no, la ronda no cambia (el error no se castiga).
export function colocar(ronda, opcionId) {
  const opcion = ronda.banco.find((o) => o.id === opcionId);
  if (!opcion || ronda.puesta !== null || opcion.dibujo !== ronda.respuesta) return { ronda, acierto: false };
  return { ronda: { ...ronda, puesta: opcionId }, acierto: true };
}

export const estaCompleta = (ronda) => ronda.puesta !== null;
export const libres = (ronda) => ronda.banco.filter((o) => o.id !== ronda.puesta);
