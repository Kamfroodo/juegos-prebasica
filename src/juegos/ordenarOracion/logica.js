import { barajarDistinto } from '../../lib/barajar.js';

// Lógica pura del juego "Arma la oración": las palabras de una oración vienen revueltas y hay que ponerlas en orden.
// Al llenar todos los lugares se revisa: las palabras bien puestas quedan fijas y las demás se pueden cambiar.
export const MIN_PALABRAS = 2;
export const MAX_PALABRAS = 8;

export const palabrasDe = (texto) => (typeof texto === 'string' ? texto.trim().split(/\s+/).filter(Boolean) : []);
const normalizar = (palabra) => palabra.toLowerCase();

// Deja solo las oraciones jugables: de MIN_PALABRAS a MAX_PALABRAS palabras.
export const prepararOraciones = (datos) =>
  datos.map((o) => palabrasDe(o?.texto)).filter((p) => p.length >= MIN_PALABRAS && p.length <= MAX_PALABRAS).map((palabras) => ({ palabras }));

// Una oración nueva: las palabras revueltas (nunca ya en orden, salvo que no se pueda) y todos los lugares vacíos.
export function crearOracion(oracion, azar = Math.random) {
  const piezas = oracion.palabras.map((palabra, i) => ({ id: `w${i}`, palabra }));
  return {
    palabras: oracion.palabras,
    piezas,
    banco: barajarDistinto(piezas, azar, (p) => normalizar(p.palabra)).map((p) => p.id),
    lugares: oracion.palabras.map(() => null), // id de la pieza que hay en cada lugar
    fijas: [], // lugares ya correctos
    revisado: false,
  };
}

const palabraDe = (estado, piezaId) => estado.piezas.find((p) => p.id === piezaId)?.palabra;

// Pone una palabra en un lugar libre. Al llenar el último lugar se revisa la oración.
// Si no se puede (lugar ocupado, palabra ya puesta o inexistente), devuelve el mismo estado.
export function colocar(estado, piezaId, lugar) {
  if (!estado.piezas.some((p) => p.id === piezaId) || estado.lugares.includes(piezaId) || estado.lugares[lugar] !== null) return estado;
  const lugares = estado.lugares.map((x, i) => (i === lugar ? piezaId : x));
  if (lugares.includes(null)) return { ...estado, lugares, revisado: false };
  const fijas = lugares.map((id, i) => i).filter((i) => normalizar(palabraDe(estado, lugares[i])) === normalizar(estado.palabras[i]));
  return { ...estado, lugares, fijas, revisado: true };
}

// Devuelve una palabra al banco. Los lugares ya correctos no se pueden vaciar.
export function quitar(estado, lugar) {
  if (estado.lugares[lugar] === null || estado.fijas.includes(lugar)) return estado;
  return { ...estado, lugares: estado.lugares.map((x, i) => (i === lugar ? null : x)), revisado: false };
}

export const libres = (estado) => estado.banco.filter((id) => !estado.lugares.includes(id));
export const completa = (estado) => estado.fijas.length === estado.palabras.length;
// Lugares con una palabra equivocada, tras revisar.
export const equivocados = (estado) =>
  estado.revisado ? estado.lugares.map((id, i) => i).filter((i) => !estado.fijas.includes(i)) : [];
export const oracionCompleta = (estado) => estado.palabras.join(' ');
