import { contarEmojis } from './emoji.js';

// Lógica del creador de "Saca una carta" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, cartas: [{ clave, texto, dibujo }] }.
// Al jugar o guardar se convierte a las cartas del juego: [{ texto, dibujo }].
export const MAX_CARTAS = 40;
export const MIN_CARTAS = 2;
export const MAX_DIBUJOS = 3; // dibujos por carta

let contador = 0;
const nuevaClave = () => `k${++contador}`;

export const cartaVacia = () => ({ clave: nuevaClave(), texto: '', dibujo: '' });

export const borradorVacio = () => ({ id: null, titulo: '', cartas: [cartaVacia(), cartaVacia(), cartaVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  cartas: actividad.cartas.map((c) => ({ clave: nuevaClave(), texto: c.texto ?? '', dibujo: c.dibujo ?? '' })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarCarta = (b) => (b.cartas.length >= MAX_CARTAS ? b : { ...b, cartas: [...b.cartas, cartaVacia()] });

// Siempre queda al menos una carta (para poder seguir escribiendo).
export const quitarCarta = (b, clave) => (b.cartas.length <= 1 ? b : { ...b, cartas: b.cartas.filter((c) => c.clave !== clave) });

export const cambiarCarta = (b, clave, cambios) => ({ ...b, cartas: b.cartas.map((c) => (c.clave === clave ? { ...c, ...cambios } : c)) });

const escrita = (c) => c.texto.trim() !== '' || c.dibujo.trim() !== '';

// Revisa el borrador. Las cartas totalmente vacías se ignoran.
// Devuelve { titulo, general, cartas: { [clave]: { dibujo } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, cartas: {}, hayErrores: false };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.cartas.filter(escrita);
  if (escritas.length < MIN_CARTAS) {
    resultado.general = `Agrega al menos ${MIN_CARTAS} cartas.`;
    resultado.hayErrores = true;
  }

  for (const c of escritas) {
    const dibujos = contarEmojis(c.dibujo);
    if (c.dibujo.trim() && (dibujos === 0 || dibujos > MAX_DIBUJOS)) {
      resultado.cartas[c.clave] = { dibujo: `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).` };
      resultado.hayErrores = true;
    }
  }

  return resultado;
}

// Convierte el borrador en las cartas que entiende el juego.
export const aCartas = (borrador) =>
  borrador.cartas.filter(escrita).map((c) => ({ texto: c.texto.trim(), dibujo: c.dibujo.replace(/\s+/g, '') }));
