import { barajar } from '../../lib/barajar.js';

// Lógica pura del juego "Clasifica en grupos": hay que llevar cada elemento al grupo al que pertenece.

const elementoValido = (e) => typeof e?.dibujo === 'string' && e.dibujo.trim() !== '';
const grupoValido = (g) => typeof g?.nombre === 'string' && g.nombre.trim() !== '' && Array.isArray(g.elementos);

// Deja solo los grupos jugables, con los textos limpios. Hacen falta al menos 2 grupos con elementos
// (con uno solo no habría nada que decidir); si no los hay, devuelve una lista vacía.
export function prepararGrupos(datos) {
  const grupos = datos
    .filter(grupoValido)
    .map((g) => ({
      nombre: g.nombre.trim(),
      dibujo: typeof g.dibujo === 'string' ? g.dibujo.trim() : '',
      elementos: g.elementos.filter(elementoValido).map((e) => ({
        dibujo: e.dibujo.trim(),
        nombre: typeof e.nombre === 'string' ? e.nombre.trim() : '',
      })),
    }))
    .filter((g) => g.elementos.length > 0);
  return grupos.length >= 2 ? grupos : [];
}

// Estado de una partida: las piezas (cada elemento sabe a qué grupo va), el orden en que se ofrecen
// y en qué grupo está ya cada pieza colocada.
export function crearJuego(grupos, azar = Math.random) {
  const piezas = grupos.flatMap((g, gi) => g.elementos.map((e, i) => ({ id: `${gi}-${i}`, ...e, grupo: gi })));
  return { grupos, piezas, banco: barajar(piezas.map((p) => p.id), azar), puestas: {} };
}

// Intenta poner una pieza en un grupo. Si no es su grupo, el estado no cambia (el error no se castiga).
export function colocar(estado, piezaId, grupo) {
  const pieza = estado.piezas.find((p) => p.id === piezaId);
  if (!pieza || piezaId in estado.puestas || pieza.grupo !== grupo) return { estado, acierto: false };
  return { estado: { ...estado, puestas: { ...estado.puestas, [piezaId]: grupo } }, acierto: true };
}

export const sueltas = (estado) => estado.banco.filter((id) => !(id in estado.puestas));
export const estaTerminado = (estado) => sueltas(estado).length === 0;
export const piezasDe = (estado, grupo) => estado.piezas.filter((p) => estado.puestas[p.id] === grupo);
export const piezaPorId = (estado, id) => estado.piezas.find((p) => p.id === id);
