import { contarEmojis } from './emoji.js';

// Lógica del creador de "Busca la pareja" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo:
//   { id, titulo, parejas: [{ clave, pista, dibujoPista, respuesta, dibujoRespuesta }] }
// Al jugar o guardar se convierte a las parejas del juego, con los mismos campos pero sin la clave.
export const MAX_PAREJAS = 12;
export const MIN_PAREJAS = 2;
export const MAX_DIBUJOS = 3; // dibujos por lado

let contador = 0;
const nuevaClave = () => `r${++contador}`;

export const parejaVacia = () => ({ clave: nuevaClave(), pista: '', dibujoPista: '', respuesta: '', dibujoRespuesta: '' });

export const borradorVacio = () => ({ id: null, titulo: '', parejas: [parejaVacia(), parejaVacia(), parejaVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  parejas: actividad.parejas.map((p) => ({
    clave: nuevaClave(),
    pista: p.pista ?? '',
    dibujoPista: p.dibujoPista ?? '',
    respuesta: p.respuesta ?? '',
    dibujoRespuesta: p.dibujoRespuesta ?? '',
  })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarPareja = (b) => (b.parejas.length >= MAX_PAREJAS ? b : { ...b, parejas: [...b.parejas, parejaVacia()] });

// Siempre queda al menos una pareja (para poder seguir escribiendo).
export const quitarPareja = (b, clave) => (b.parejas.length <= 1 ? b : { ...b, parejas: b.parejas.filter((p) => p.clave !== clave) });

export const cambiarPareja = (b, clave, cambios) => ({ ...b, parejas: b.parejas.map((p) => (p.clave === clave ? { ...p, ...cambios } : p)) });

const escrita = (p) => [p.pista, p.dibujoPista, p.respuesta, p.dibujoRespuesta].some((x) => x.trim() !== '');
const limpiarDibujo = (d) => d.replace(/\s+/g, '');
const claveRespuesta = (p) => `${limpiarDibujo(p.dibujoRespuesta)}|${p.respuesta.trim().toLowerCase()}`;

// Revisa el borrador. Las parejas totalmente vacías se ignoran.
// Devuelve { titulo, general, parejas: { [clave]: { pista, respuesta, dibujoPista, dibujoRespuesta } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, parejas: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje) => {
    resultado.parejas[clave] = { ...resultado.parejas[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.parejas.filter(escrita);
  if (escritas.length < MIN_PAREJAS) {
    resultado.general = `Agrega al menos ${MIN_PAREJAS} parejas.`;
    resultado.hayErrores = true;
  }

  const respuestas = new Set();
  for (const p of escritas) {
    if (!p.pista.trim() && !p.dibujoPista.trim()) marcar(p.clave, 'pista', 'Falta la pista (texto o dibujo).');
    if (!p.respuesta.trim() && !p.dibujoRespuesta.trim()) marcar(p.clave, 'respuesta', 'Falta la respuesta (texto o dibujo).');

    for (const campo of ['dibujoPista', 'dibujoRespuesta']) {
      const n = contarEmojis(p[campo]);
      if (p[campo].trim() && (n === 0 || n > MAX_DIBUJOS)) marcar(p.clave, campo, `Escribe de 1 a ${MAX_DIBUJOS} dibujos (emojis).`);
    }

    // Dos respuestas iguales no se podrían distinguir en pantalla.
    if (p.respuesta.trim() || p.dibujoRespuesta.trim()) {
      const k = claveRespuesta(p);
      if (respuestas.has(k)) marcar(p.clave, 'respuesta', 'Esta respuesta ya está en otra pareja.');
      respuestas.add(k);
    }
  }

  return resultado;
}

// Convierte el borrador en las parejas que entiende el juego.
export const aParejas = (borrador) =>
  borrador.parejas.filter(escrita).map((p) => ({
    pista: p.pista.trim(),
    dibujoPista: limpiarDibujo(p.dibujoPista),
    respuesta: p.respuesta.trim(),
    dibujoRespuesta: limpiarDibujo(p.dibujoRespuesta),
  }));
