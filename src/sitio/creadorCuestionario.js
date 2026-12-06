import { esEmoji } from './creadorUnir.js';

// Lógica del creador de cuestionarios (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo:
//   { id, titulo, preguntas: [{ clave, pregunta, dibujo, opciones: [{ clave, texto }], correcta: claveDeOpcion | null }] }
// Al jugar o guardar se convierte a las preguntas del juego: [{ pregunta, dibujo, opciones: [texto], correcta: posición }].
export const MAX_PREGUNTAS = 30;
export const MIN_OPCIONES = 2;
export const MAX_OPCIONES = 4;

let contador = 0;
const nuevaClave = () => `c${++contador}`;

const opcionVacia = () => ({ clave: nuevaClave(), texto: '' });
export const preguntaVacia = () => ({
  clave: nuevaClave(),
  pregunta: '',
  dibujo: '',
  opciones: [opcionVacia(), opcionVacia(), opcionVacia()],
  correcta: null,
});

export const borradorVacio = () => ({ id: null, titulo: '', preguntas: [preguntaVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  preguntas: actividad.preguntas.map((p) => {
    const opciones = p.opciones.map((texto) => ({ clave: nuevaClave(), texto }));
    return { clave: nuevaClave(), pregunta: p.pregunta, dibujo: p.dibujo ?? '', opciones, correcta: opciones[p.correcta]?.clave ?? null };
  }),
});

// Si el cambio devuelve la misma pregunta (no había nada que hacer), el borrador tampoco cambia.
const cambiarPregunta = (b, clave, cambio) => {
  let huboCambio = false;
  const preguntas = b.preguntas.map((p) => {
    if (p.clave !== clave) return p;
    const nueva = cambio(p);
    if (nueva !== p) huboCambio = true;
    return nueva;
  });
  return huboCambio ? { ...b, preguntas } : b;
};

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });
export const cambiarPreguntaTexto = (b, clave, cambios) => cambiarPregunta(b, clave, (p) => ({ ...p, ...cambios }));

export const agregarPregunta = (b) =>
  b.preguntas.length >= MAX_PREGUNTAS ? b : { ...b, preguntas: [...b.preguntas, preguntaVacia()] };

// Siempre queda al menos una pregunta.
export const quitarPregunta = (b, clave) =>
  b.preguntas.length <= 1 ? b : { ...b, preguntas: b.preguntas.filter((p) => p.clave !== clave) };

export const agregarOpcion = (b, clave) =>
  cambiarPregunta(b, clave, (p) => (p.opciones.length >= MAX_OPCIONES ? p : { ...p, opciones: [...p.opciones, opcionVacia()] }));

// Si se quita la opción marcada como correcta, la marca se pierde. No se baja de 2 opciones.
export const quitarOpcion = (b, claveP, claveO) =>
  cambiarPregunta(b, claveP, (p) =>
    p.opciones.length <= MIN_OPCIONES
      ? p
      : { ...p, opciones: p.opciones.filter((o) => o.clave !== claveO), correcta: p.correcta === claveO ? null : p.correcta },
  );

export const cambiarOpcion = (b, claveP, claveO, texto) =>
  cambiarPregunta(b, claveP, (p) => ({ ...p, opciones: p.opciones.map((o) => (o.clave === claveO ? { ...o, texto } : o)) }));

export const marcarCorrecta = (b, claveP, claveO) => cambiarPregunta(b, claveP, (p) => ({ ...p, correcta: claveO }));

const escrita = (p) => p.pregunta.trim() !== '' || p.dibujo.trim() !== '' || p.opciones.some((o) => o.texto.trim() !== '');
const llena = (o) => o.texto.trim() !== '';

// Revisa el borrador. Las preguntas totalmente vacías se ignoran.
// Devuelve { titulo, general, preguntas: { [clave]: { pregunta, dibujo, opciones, correcta, respuestas: { [claveOpcion]: mensaje } } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, preguntas: {}, hayErrores: false };
  const marcar = (clave, campo, mensaje, claveOpcion) => {
    const actual = resultado.preguntas[clave] ?? { respuestas: {} };
    resultado.preguntas[clave] = claveOpcion
      ? { ...actual, respuestas: { ...actual.respuestas, [claveOpcion]: mensaje } }
      : { ...actual, [campo]: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.preguntas.filter(escrita);
  if (escritas.length === 0) {
    resultado.general = 'Agrega al menos una pregunta.';
    resultado.hayErrores = true;
  }

  for (const p of escritas) {
    if (!p.pregunta.trim()) marcar(p.clave, 'pregunta', 'Falta la pregunta.');
    if (p.dibujo.trim() && !esEmoji(p.dibujo)) marcar(p.clave, 'dibujo', 'Escribe un solo dibujo (emoji).');

    const llenas = p.opciones.filter(llena);
    if (llenas.length < MIN_OPCIONES) marcar(p.clave, 'opciones', `Escribe al menos ${MIN_OPCIONES} respuestas.`);

    const vistas = new Set();
    for (const o of llenas) {
      const k = o.texto.trim().toLowerCase();
      if (vistas.has(k)) marcar(p.clave, 'respuestas', 'Esta respuesta está repetida.', o.clave);
      vistas.add(k);
    }

    if (!llenas.some((o) => o.clave === p.correcta)) marcar(p.clave, 'correcta', 'Marca cuál es la respuesta correcta.');
  }

  return resultado;
}

// Convierte el borrador en las preguntas que entiende el juego.
export const aPreguntas = (borrador) =>
  borrador.preguntas.filter(escrita).map((p) => {
    const llenas = p.opciones.filter(llena);
    return {
      pregunta: p.pregunta.trim(),
      dibujo: p.dibujo.trim(),
      opciones: llenas.map((o) => o.texto.trim()),
      correcta: llenas.findIndex((o) => o.clave === p.correcta),
    };
  });
