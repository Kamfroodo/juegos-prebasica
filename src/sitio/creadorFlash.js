import { contarEmojis } from './emoji.js';

// Lógica del creador de tarjetas flash (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo:
//   { id, titulo, tarjetas: [{ clave, frente, dibujoFrente, reverso, dibujoReverso }] }
// Al jugar o guardar se convierte a las tarjetas del juego: [{ frente, dibujoFrente, reverso, dibujoReverso }].
export const MAX_TARJETAS = 40;
export const MAX_DIBUJOS = 5; // dibujos por lado de la tarjeta

let contador = 0;
const nuevaClave = () => `t${++contador}`;

export const tarjetaVacia = () => ({ clave: nuevaClave(), frente: '', dibujoFrente: '', reverso: '', dibujoReverso: '' });

export const borradorVacio = () => ({ id: null, titulo: '', tarjetas: [tarjetaVacia(), tarjetaVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  tarjetas: actividad.tarjetas.map((t) => ({
    clave: nuevaClave(),
    frente: t.frente,
    dibujoFrente: t.dibujoFrente ?? '',
    reverso: t.reverso,
    dibujoReverso: t.dibujoReverso ?? '',
  })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarTarjeta = (b) =>
  b.tarjetas.length >= MAX_TARJETAS ? b : { ...b, tarjetas: [...b.tarjetas, tarjetaVacia()] };

// Siempre queda al menos una tarjeta.
export const quitarTarjeta = (b, clave) =>
  b.tarjetas.length <= 1 ? b : { ...b, tarjetas: b.tarjetas.filter((t) => t.clave !== clave) };

export const cambiarTarjeta = (b, clave, cambios) => ({
  ...b,
  tarjetas: b.tarjetas.map((t) => (t.clave === clave ? { ...t, ...cambios } : t)),
});

const escrita = (t) => [t.frente, t.dibujoFrente, t.reverso, t.dibujoReverso].some((x) => x.trim() !== '');

// Revisa el borrador. Las tarjetas totalmente vacías se ignoran.
// Devuelve { titulo, general, tarjetas: { [clave]: { frente, reverso, dibujoFrente, dibujoReverso } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, tarjetas: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje) => {
    resultado.tarjetas[clave] = { ...resultado.tarjetas[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.tarjetas.filter(escrita);
  if (escritas.length === 0) {
    resultado.general = 'Agrega al menos una tarjeta.';
    resultado.hayErrores = true;
  }

  for (const t of escritas) {
    if (!t.frente.trim()) marcar(t.clave, 'frente', 'Falta el texto del frente.');
    if (!t.reverso.trim()) marcar(t.clave, 'reverso', 'Falta el texto del reverso.');
    for (const campo of ['dibujoFrente', 'dibujoReverso']) {
      const dibujos = contarEmojis(t[campo]);
      if (t[campo].trim() && (dibujos === 0 || dibujos > MAX_DIBUJOS)) {
        marcar(t.clave, campo, `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).`);
      }
    }
  }

  return resultado;
}

// Convierte el borrador en las tarjetas que entiende el juego.
export const aTarjetas = (borrador) =>
  borrador.tarjetas.filter(escrita).map((t) => ({
    frente: t.frente.trim(),
    dibujoFrente: t.dibujoFrente.replace(/\s+/g, ''),
    reverso: t.reverso.trim(),
    dibujoReverso: t.dibujoReverso.replace(/\s+/g, ''),
  }));
