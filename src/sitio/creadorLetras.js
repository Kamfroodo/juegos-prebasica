import { contarEmojis } from './emoji.js';

// Lógica del creador de "Ordena las letras" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, palabras: [{ clave, palabra, dibujo }] }.
// "palabra" puede ser una palabra o una frase corta. Al jugar o guardar se convierte a lo que entiende
// el juego "Armar la palabra": [{ palabra, dibujo }].
export const MAX_ITEMS = 15;
export const MIN_LETRAS = 2;
export const MAX_LETRAS = 14; // letras (sin contar espacios): las piezas son grandes y tienen que caber en pantalla
export const MAX_DIBUJOS = 3;

let contador = 0;
const nuevaClave = () => `l${++contador}`;

export const itemVacio = () => ({ clave: nuevaClave(), palabra: '', dibujo: '' });

export const borradorVacio = () => ({ id: null, titulo: '', palabras: [itemVacio(), itemVacio(), itemVacio()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  palabras: actividad.palabras.map((p) => ({ clave: nuevaClave(), palabra: p.palabra, dibujo: p.dibujo ?? '' })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarItem = (b) => (b.palabras.length >= MAX_ITEMS ? b : { ...b, palabras: [...b.palabras, itemVacio()] });

// Siempre queda al menos una palabra (para poder seguir escribiendo).
export const quitarItem = (b, clave) => (b.palabras.length <= 1 ? b : { ...b, palabras: b.palabras.filter((p) => p.clave !== clave) });

export const cambiarItem = (b, clave, cambios) => ({ ...b, palabras: b.palabras.map((p) => (p.clave === clave ? { ...p, ...cambios } : p)) });

const escrita = (p) => p.palabra.trim() !== '' || p.dibujo.trim() !== '';
const limpiarTexto = (t) => t.trim().replace(/\s+/g, ' ');
const limpiarDibujo = (d) => d.replace(/\s+/g, '');
const letrasDe = (texto) => [...texto.replace(/\s+/g, '')].length;

// Solo letras (con tildes, ñ y ü) y espacios: los números y signos no se pueden armar con las piezas de letras.
const SOLO_LETRAS = /^[\p{L}\s]+$/u;

// Revisa el borrador. Las filas totalmente vacías se ignoran.
// Devuelve { titulo, general, palabras: { [clave]: { palabra, dibujo } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, palabras: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje) => {
    resultado.palabras[clave] = { ...resultado.palabras[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.palabras.filter(escrita);
  if (escritas.length === 0) {
    resultado.general = 'Agrega al menos una palabra o frase.';
    resultado.hayErrores = true;
  }

  for (const p of escritas) {
    const texto = limpiarTexto(p.palabra);
    if (!texto) marcar(p.clave, 'palabra', 'Escribe la palabra o frase.');
    else if (!SOLO_LETRAS.test(texto)) marcar(p.clave, 'palabra', 'Usa solo letras y espacios (sin números ni signos).');
    else if (letrasDe(texto) < MIN_LETRAS) marcar(p.clave, 'palabra', `Escribe al menos ${MIN_LETRAS} letras.`);
    else if (letrasDe(texto) > MAX_LETRAS) marcar(p.clave, 'palabra', `Usa como máximo ${MAX_LETRAS} letras (ahora tiene ${letrasDe(texto)}).`);

    const n = contarEmojis(p.dibujo);
    if (p.dibujo.trim() && (n === 0 || n > MAX_DIBUJOS)) marcar(p.clave, 'dibujo', `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).`);
  }

  return resultado;
}

// Convierte el borrador en lo que entiende el juego (en minúsculas no: se respeta lo que escribió la docente).
export const aPalabras = (borrador) =>
  borrador.palabras.filter(escrita).map((p) => ({ palabra: limpiarTexto(p.palabra), dibujo: limpiarDibujo(p.dibujo) }));
