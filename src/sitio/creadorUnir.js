// Lógica del creador de juegos para unir (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, rondas: [{ filas: [{ clave, dibujo, nombre }] }] }.
// Al jugar o guardar se convierte a rondas del juego: [{ items: [{ id, dibujo }] }].
export const MAX_POR_RONDA = 9;
export const MIN_POR_RONDA = 2;

let contador = 0;
const nuevaClave = () => `f${++contador}`;

export const filaVacia = () => ({ clave: nuevaClave(), dibujo: '', nombre: '' });

export const borradorVacio = () => ({
  id: null,
  titulo: '',
  rondas: [{ filas: [filaVacia(), filaVacia()] }],
});

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  rondas: actividad.rondas.map((r) => ({
    filas: r.items.map((i) => ({ clave: nuevaClave(), dibujo: i.dibujo, nombre: i.id })),
  })),
});

const cambiarRonda = (b, r, cambio) => ({
  ...b,
  rondas: b.rondas.map((ronda, i) => (i === r ? { ...ronda, filas: cambio(ronda.filas) } : ronda)),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarFila = (b, r) =>
  b.rondas[r].filas.length >= MAX_POR_RONDA ? b : cambiarRonda(b, r, (filas) => [...filas, filaVacia()]);

export const quitarFila = (b, r, clave) => cambiarRonda(b, r, (filas) => filas.filter((f) => f.clave !== clave));

export const cambiarFila = (b, r, clave, cambios) =>
  cambiarRonda(b, r, (filas) => filas.map((f) => (f.clave === clave ? { ...f, ...cambios } : f)));

export const agregarRonda = (b) => ({ ...b, rondas: [...b.rondas, { filas: [filaVacia(), filaVacia()] }] });

// Siempre queda al menos una ronda.
export const quitarRonda = (b, r) => (b.rondas.length <= 1 ? b : { ...b, rondas: b.rondas.filter((_, i) => i !== r) });

// ¿El texto es exactamente un dibujo (emoji)? Se aceptan emojis compuestos (🧑‍🏫, 👍🏽, 🏳️‍🌈).
export function esEmoji(texto) {
  const t = texto.trim();
  if (!t) return false;
  if (!/^[\p{Extended_Pictographic}\p{Emoji_Modifier}‍️]+$/u.test(t)) return false;
  if (!/\p{Extended_Pictographic}/u.test(t)) return false;
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(t)].length === 1;
  }
  return true;
}

const filaEscrita = (f) => f.dibujo.trim() !== '' || f.nombre.trim() !== '';
const idDe = (f) => f.nombre.trim().toLowerCase();

// Revisa el borrador. Las filas totalmente vacías se ignoran.
// Devuelve { titulo, rondas: { [índice]: mensaje }, filas: { [clave]: { dibujo, nombre } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, rondas: {}, filas: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje) => {
    resultado.filas[clave] = { ...resultado.filas[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  borrador.rondas.forEach((ronda, r) => {
    const escritas = ronda.filas.filter(filaEscrita);
    const nombres = new Set();
    const dibujos = new Set();
    for (const f of escritas) {
      if (!f.dibujo.trim()) marcar(f.clave, 'dibujo', 'Falta el dibujo.');
      else if (!esEmoji(f.dibujo)) marcar(f.clave, 'dibujo', 'Escribe un solo dibujo (emoji).');
      else if (dibujos.has(f.dibujo.trim())) marcar(f.clave, 'dibujo', 'Este dibujo ya está en la ronda.');
      else dibujos.add(f.dibujo.trim());

      if (!f.nombre.trim()) marcar(f.clave, 'nombre', 'Falta el nombre.');
      else if (nombres.has(idDe(f))) marcar(f.clave, 'nombre', 'Este nombre ya está en la ronda.');
      else nombres.add(idDe(f));
    }
    if (escritas.length < MIN_POR_RONDA) {
      resultado.rondas[r] = `Agrega al menos ${MIN_POR_RONDA} dibujos con su nombre.`;
      resultado.hayErrores = true;
    }
  });

  return resultado;
}

// Convierte el borrador en las rondas que entiende el juego.
export const aRondas = (borrador) =>
  borrador.rondas.map((ronda) => ({
    items: ronda.filas.filter(filaEscrita).map((f) => ({ id: idDe(f), dibujo: f.dibujo.trim() })),
  }));
