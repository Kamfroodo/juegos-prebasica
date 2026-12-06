import { contarEmojis } from './emoji.js';

// Lógica del creador de "Gira la ruleta" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, elementos: [{ clave, texto, dibujo }] }.
// Al jugar o guardar se convierte a los elementos del juego: [{ texto, dibujo }].
export const MAX_ELEMENTOS = 12;
export const MIN_ELEMENTOS = 2;
export const MAX_DIBUJOS = 3; // dibujos por elemento

let contador = 0;
const nuevaClave = () => `k${++contador}`;

export const elementoVacio = () => ({ clave: nuevaClave(), texto: '', dibujo: '' });

export const borradorVacio = () => ({ id: null, titulo: '', elementos: [elementoVacio(), elementoVacio(), elementoVacio()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  elementos: actividad.elementos.map((c) => ({ clave: nuevaClave(), texto: c.texto ?? '', dibujo: c.dibujo ?? '' })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarElemento = (b) => (b.elementos.length >= MAX_ELEMENTOS ? b : { ...b, elementos: [...b.elementos, elementoVacio()] });

// Siempre queda al menos un elemento (para poder seguir escribiendo).
export const quitarElemento = (b, clave) => (b.elementos.length <= 1 ? b : { ...b, elementos: b.elementos.filter((c) => c.clave !== clave) });

export const cambiarElemento = (b, clave, cambios) => ({ ...b, elementos: b.elementos.map((c) => (c.clave === clave ? { ...c, ...cambios } : c)) });

const escrita = (c) => c.texto.trim() !== '' || c.dibujo.trim() !== '';

// Revisa el borrador. Los elementos totalmente vacías se ignoran.
// Devuelve { titulo, general, elementos: { [clave]: { dibujo } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, elementos: {}, hayErrores: false };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.elementos.filter(escrita);
  if (escritas.length < MIN_ELEMENTOS) {
    resultado.general = `Agrega al menos ${MIN_ELEMENTOS} elementos.`;
    resultado.hayErrores = true;
  }

  for (const c of escritas) {
    const dibujos = contarEmojis(c.dibujo);
    if (c.dibujo.trim() && (dibujos === 0 || dibujos > MAX_DIBUJOS)) {
      resultado.elementos[c.clave] = { dibujo: `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).` };
      resultado.hayErrores = true;
    }
  }

  return resultado;
}

// Convierte el borrador en los elementos que entiende el juego.
export const aElementos = (borrador) =>
  borrador.elementos.filter(escrita).map((c) => ({ texto: c.texto.trim(), dibujo: c.dibujo.replace(/\s+/g, '') }));
