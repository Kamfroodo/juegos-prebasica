import { barajar } from '../../lib/barajar.js';

// Lógica pura del juego "Rellena los espacios": hay que llevar cada palabra al espacio (hueco) de la frase donde va.
// Una frase se escribe con las palabras que faltan entre corchetes: "El [gato] dice [miau]."
export const MAX_HUECOS = 4;

const normalizar = (palabra) => palabra.trim().toLowerCase();

// Separa el texto en partes: { texto } para lo escrito y { hueco } para cada palabra entre corchetes.
// Si los corchetes no cuadran devuelve { error } con 'sin-cerrar', 'sin-abrir' o 'hueco-vacio'.
export function separar(texto) {
  const partes = [];
  let actual = '';
  let hueco = '';
  let dentro = false;
  for (const c of texto) {
    if (c === '[') {
      if (dentro) return { error: 'sin-cerrar' };
      if (actual) partes.push({ texto: actual });
      actual = '';
      hueco = '';
      dentro = true;
    } else if (c === ']') {
      if (!dentro) return { error: 'sin-abrir' };
      if (!hueco.trim()) return { error: 'hueco-vacio' };
      partes.push({ hueco: hueco.trim() });
      dentro = false;
    } else if (dentro) {
      hueco += c;
    } else {
      actual += c;
    }
  }
  if (dentro) return { error: 'sin-cerrar' };
  if (actual) partes.push({ texto: actual });
  return { partes };
}

export const contarHuecos = (partes) => partes.filter((p) => 'hueco' in p).length;

// Deja solo las frases jugables: con corchetes bien puestos y entre 1 y MAX_HUECOS huecos.
export function prepararFrases(datos) {
  return datos
    .filter((f) => typeof f?.texto === 'string')
    .map((f) => separar(f.texto).partes)
    .filter((partes) => partes && contarHuecos(partes) >= 1 && contarHuecos(partes) <= MAX_HUECOS)
    .map((partes) => ({ partes }));
}

// Estado de una frase: las palabras por colocar (barajadas) y qué palabra hay ya en cada hueco.
// El hueco se identifica por su posición entre los huecos de la frase (0, 1, ...).
export function crearFrase(frase, azar = Math.random) {
  const palabras = frase.partes.filter((p) => 'hueco' in p).map((p) => p.hueco);
  const piezas = palabras.map((palabra, i) => ({ id: `p${i}`, palabra }));
  return { partes: frase.partes, piezas, banco: barajar(piezas.map((p) => p.id), azar), puestas: {} };
}

// Intenta poner una palabra en un hueco. Vale si es la palabra del hueco (sin distinguir mayúsculas);
// así, si una palabra se repite en la frase, sirve en cualquiera de sus huecos. Un error no cambia nada.
export function colocar(estado, piezaId, hueco) {
  const pieza = estado.piezas.find((p) => p.id === piezaId);
  const esperada = estado.piezas[hueco]?.palabra;
  const usada = Object.values(estado.puestas).includes(piezaId);
  if (!pieza || esperada === undefined || usada || hueco in estado.puestas) return { estado, acierto: false };
  if (normalizar(pieza.palabra) !== normalizar(esperada)) return { estado, acierto: false };
  return { estado: { ...estado, puestas: { ...estado.puestas, [hueco]: piezaId } }, acierto: true };
}

export const sueltas = (estado) => estado.banco.filter((id) => !Object.values(estado.puestas).includes(id));
export const estaCompleta = (estado) => sueltas(estado).length === 0;
export const piezaPorId = (estado, id) => estado.piezas.find((p) => p.id === id);

// La frase entera, con las palabras en su sitio (para leerla en voz alta).
export const fraseCompleta = (partes) => partes.map((p) => ('hueco' in p ? p.hueco : p.texto)).join('').replace(/\s+/g, ' ').trim();
