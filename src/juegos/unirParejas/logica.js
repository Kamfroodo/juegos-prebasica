import { barajarDistinto } from '../../lib/barajar.js';

// Colores de borde de las piezas, en el orden en que aparecen los dibujos de la ronda.
export const COLORES = ['#2fa8f2', '#d6213f', '#f57c00', '#1f8a4c', '#c75fe0', '#2237c9', '#3fc994', '#7b3fe0', '#e8470f'];

// Prepara una ronda: el orden de las imágenes (banco) y el de las siluetas (casillas) son distintos.
// La casilla de una silueta tiene el mismo id que su dibujo: acierta quien lleve ese dibujo a esa casilla.
export function crearRonda(items, azar = Math.random) {
  const banco = barajarDistinto(items, azar, (x) => x.id);
  const casillas = barajarDistinto(banco, azar, (x) => x.id);
  return { items, banco: banco.map((x) => x.id), casillas: casillas.map((x) => x.id) };
}

// Estado de una ronda: qué imagen hay en cada casilla y cuáles ya se comprobaron como correctas.
export const estadoVacio = () => ({ colocadas: {}, bloqueadas: [], revisado: false });

const yaColocada = (estado, piezaId) => Object.values(estado.colocadas).includes(piezaId);

// Pone una imagen en una casilla. No hace nada si la casilla está ocupada o la imagen ya está puesta.
export function colocar(estado, piezaId, casillaId) {
  if (estado.colocadas[casillaId] !== undefined || yaColocada(estado, piezaId)) return estado;
  return { ...estado, colocadas: { ...estado.colocadas, [casillaId]: piezaId }, revisado: false };
}

// Devuelve al banco la imagen de una casilla. Las casillas ya correctas no se pueden vaciar.
export function quitar(estado, casillaId) {
  if (estado.colocadas[casillaId] === undefined || estado.bloqueadas.includes(casillaId)) return estado;
  const colocadas = { ...estado.colocadas };
  delete colocadas[casillaId];
  return { ...estado, colocadas, revisado: false };
}

// "Enviar respuestas": las casillas correctas quedan bloqueadas; las incorrectas se marcan para corregirlas.
export function enviar(estado) {
  const bloqueadas = new Set(estado.bloqueadas);
  for (const [casilla, pieza] of Object.entries(estado.colocadas)) {
    if (casilla === pieza) bloqueadas.add(casilla);
  }
  return { ...estado, bloqueadas: [...bloqueadas], revisado: true };
}

export const incorrectas = (estado) =>
  Object.entries(estado.colocadas).filter(([casilla, pieza]) => casilla !== pieza && !estado.bloqueadas.includes(casilla)).map(([casilla]) => casilla);

export const rondaCompleta = (estado, ronda) => estado.bloqueadas.length === ronda.casillas.length;

export const imagenesLibres = (estado, ronda) => ronda.banco.filter((id) => !yaColocada(estado, id));

// 75 segundos -> "1:15"
export function formatearTiempo(segundos) {
  const m = Math.floor(segundos / 60);
  const s = String(segundos % 60).padStart(2, '0');
  return `${m}:${s}`;
}
