import { contarEmojis } from './emoji.js';

// Lógica del creador de "Cajas sorpresa" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, cajas: [{ clave, texto, dibujo }] }.
// Cada caja guarda lo que hay dentro. Al jugar o guardar se convierte a las cajas del juego: [{ texto, dibujo }].
export const MAX_CAJAS = 12;
export const MIN_CAJAS = 2;
export const MAX_DIBUJOS = 3; // dibujos por caja

let contador = 0;
const nuevaClave = () => `k${++contador}`;

export const cajaVacia = () => ({ clave: nuevaClave(), texto: '', dibujo: '' });

export const borradorVacio = () => ({ id: null, titulo: '', cajas: [cajaVacia(), cajaVacia(), cajaVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  cajas: actividad.cajas.map((c) => ({ clave: nuevaClave(), texto: c.texto ?? '', dibujo: c.dibujo ?? '' })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarCaja = (b) => (b.cajas.length >= MAX_CAJAS ? b : { ...b, cajas: [...b.cajas, cajaVacia()] });

// Siempre queda al menos una caja (para poder seguir escribiendo).
export const quitarCaja = (b, clave) => (b.cajas.length <= 1 ? b : { ...b, cajas: b.cajas.filter((c) => c.clave !== clave) });

export const cambiarCaja = (b, clave, cambios) => ({ ...b, cajas: b.cajas.map((c) => (c.clave === clave ? { ...c, ...cambios } : c)) });

const escrita = (c) => c.texto.trim() !== '' || c.dibujo.trim() !== '';

// Revisa el borrador. Las cajas totalmente vacías se ignoran.
// Devuelve { titulo, general, cajas: { [clave]: { dibujo } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, cajas: {}, hayErrores: false };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.cajas.filter(escrita);
  if (escritas.length < MIN_CAJAS) {
    resultado.general = `Agrega al menos ${MIN_CAJAS} cajas.`;
    resultado.hayErrores = true;
  }

  for (const c of escritas) {
    const dibujos = contarEmojis(c.dibujo);
    if (c.dibujo.trim() && (dibujos === 0 || dibujos > MAX_DIBUJOS)) {
      resultado.cajas[c.clave] = { dibujo: `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).` };
      resultado.hayErrores = true;
    }
  }

  return resultado;
}

// Convierte el borrador en las cajas que entiende el juego.
export const aCajas = (borrador) =>
  borrador.cajas.filter(escrita).map((c) => ({ texto: c.texto.trim(), dibujo: c.dibujo.replace(/\s+/g, '') }));
