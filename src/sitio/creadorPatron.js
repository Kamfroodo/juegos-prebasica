import { contarEmojis, esEmoji } from './emoji.js';
import { segmentar } from '../juegos/tarjetasFlash/logica.js';
import { opcionesDe, MIN_SECUENCIA, MAX_SECUENCIA, MAX_OPCIONES } from '../juegos/patron/logica.js';

// Lógica del creador de "Completa el patrón" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo:
//   { id, titulo, patrones: [{ clave, secuencia, respuesta, distractores }] }
// donde los tres campos son texto con dibujos (emojis). Al jugar o guardar se convierte a los patrones del juego:
//   [{ secuencia: [dibujo...], respuesta, distractores: [dibujo...] }].
export const MAX_PATRONES = 10;
export const MAX_DISTRACTORES = MAX_OPCIONES - 1;
export { MIN_SECUENCIA, MAX_SECUENCIA };

let contador = 0;
const nuevaClave = () => `p${++contador}`;

export const patronVacio = () => ({ clave: nuevaClave(), secuencia: '', respuesta: '', distractores: '' });

export const borradorVacio = () => ({ id: null, titulo: '', patrones: [patronVacio(), patronVacio()] });

// Los dibujos de un texto, uno por uno (sin los espacios y sin partir los emojis compuestos).
export const dibujosDe = (texto) => segmentar(texto.replace(/\s+/g, ''));

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  patrones: actividad.patrones.map((p) => ({
    clave: nuevaClave(),
    secuencia: p.secuencia.join(''),
    respuesta: p.respuesta,
    distractores: (p.distractores ?? []).join(''),
  })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarPatron = (b) => (b.patrones.length >= MAX_PATRONES ? b : { ...b, patrones: [...b.patrones, patronVacio()] });

// Siempre queda al menos un patrón (para poder seguir escribiendo).
export const quitarPatron = (b, clave) => (b.patrones.length <= 1 ? b : { ...b, patrones: b.patrones.filter((p) => p.clave !== clave) });

export const cambiarPatron = (b, clave, cambios) => ({ ...b, patrones: b.patrones.map((p) => (p.clave === clave ? { ...p, ...cambios } : p)) });

const escrito = (p) => [p.secuencia, p.respuesta, p.distractores].some((x) => x.trim() !== '');

// Las opciones que tendrá el juego para este patrón (para mostrar una vista previa). [] si todavía no se pueden formar.
export function opcionesDelPatron(p) {
  const respuesta = dibujosDe(p.respuesta)[0];
  if (!respuesta || contarEmojis(p.secuencia) === 0) return [];
  return opcionesDe(dibujosDe(p.secuencia), respuesta, dibujosDe(p.distractores));
}

// Revisa el borrador. Los patrones totalmente vacíos se ignoran.
// Devuelve { titulo, general, patrones: { [clave]: { secuencia, respuesta, distractores } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, patrones: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje) => {
    resultado.patrones[clave] = { ...resultado.patrones[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritos = borrador.patrones.filter(escrito);
  if (escritos.length === 0) {
    resultado.general = 'Agrega al menos un patrón.';
    resultado.hayErrores = true;
  }

  for (const p of escritos) {
    const n = contarEmojis(p.secuencia);
    if (!p.secuencia.trim()) marcar(p.clave, 'secuencia', 'Escribe los dibujos de la secuencia.');
    else if (n === 0) marcar(p.clave, 'secuencia', 'Usa solo dibujos (emojis) en la secuencia.');
    else if (n < MIN_SECUENCIA || n > MAX_SECUENCIA) marcar(p.clave, 'secuencia', `Pon de ${MIN_SECUENCIA} a ${MAX_SECUENCIA} dibujos (ahora hay ${n}).`);

    if (!p.respuesta.trim()) marcar(p.clave, 'respuesta', 'Escribe el dibujo que va en el espacio vacío.');
    else if (!esEmoji(p.respuesta)) marcar(p.clave, 'respuesta', 'Escribe un solo dibujo (emoji).');

    if (p.distractores.trim()) {
      const d = contarEmojis(p.distractores);
      if (d === 0) marcar(p.clave, 'distractores', 'Usa solo dibujos (emojis).');
      else if (d > MAX_DISTRACTORES) marcar(p.clave, 'distractores', `Pon como máximo ${MAX_DISTRACTORES} dibujos equivocados.`);
    }

    // Con la secuencia y la respuesta bien escritas, tiene que haber al menos una opción equivocada.
    if (!resultado.patrones[p.clave] && opcionesDelPatron(p).length < 2) {
      marcar(p.clave, 'distractores', 'Agrega al menos un dibujo equivocado, distinto de la respuesta.');
    }
  }

  return resultado;
}

// Convierte el borrador en los patrones que entiende el juego.
export const aPatrones = (borrador) =>
  borrador.patrones.filter(escrito).map((p) => ({
    secuencia: dibujosDe(p.secuencia),
    respuesta: dibujosDe(p.respuesta)[0] ?? '',
    distractores: dibujosDe(p.distractores),
  }));
