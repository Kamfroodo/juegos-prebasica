import { separar, contarHuecos, MAX_HUECOS } from '../juegos/completarFrase/logica.js';

// Lógica del creador de "Rellena los espacios" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, frases: [{ clave, texto }] }.
// Cada frase lleva entre corchetes las palabras que los niños deben colocar: "El [sol] brilla."
// Al jugar o guardar se convierte a las frases del juego: [{ texto }].
export const MAX_FRASES = 8;
export const MAX_LARGO = 120;
export { MAX_HUECOS };

let contador = 0;
const nuevaClave = () => `f${++contador}`;

export const fraseVacia = () => ({ clave: nuevaClave(), texto: '' });

export const borradorVacio = () => ({ id: null, titulo: '', frases: [fraseVacia(), fraseVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  frases: actividad.frases.map((f) => ({ clave: nuevaClave(), texto: f.texto })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarFrase = (b) => (b.frases.length >= MAX_FRASES ? b : { ...b, frases: [...b.frases, fraseVacia()] });

// Siempre queda al menos una frase.
export const quitarFrase = (b, clave) => (b.frases.length <= 1 ? b : { ...b, frases: b.frases.filter((f) => f.clave !== clave) });

export const cambiarFrase = (b, clave, texto) => ({ ...b, frases: b.frases.map((f) => (f.clave === clave ? { ...f, texto } : f)) });

const escrita = (f) => f.texto.trim() !== '';

// Vista previa de una frase: los huecos se dibujan como rayas. Si los corchetes no cuadran, devuelve null.
export function vistaPrevia(texto) {
  const { partes } = separar(texto);
  if (!partes) return null;
  return partes.map((p) => ('hueco' in p ? '____' : p.texto)).join('').trim();
}

const MENSAJES = {
  'sin-cerrar': 'Hay un corchete [ sin cerrar con ].',
  'sin-abrir': 'Hay un corchete ] sin su [ de apertura.',
  'hueco-vacio': 'Hay un espacio vacío: escribe una palabra entre los corchetes.',
};

// Revisa el borrador. Las frases vacías se ignoran.
// Devuelve { titulo, general, frases: { [clave]: mensaje }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, frases: {}, hayErrores: false };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.frases.filter(escrita);
  if (escritas.length === 0) {
    resultado.general = 'Agrega al menos una frase.';
    resultado.hayErrores = true;
  }

  for (const f of escritas) {
    const { partes, error } = separar(f.texto);
    let mensaje;
    if (error) mensaje = MENSAJES[error];
    else if (contarHuecos(partes) === 0) mensaje = 'Pon entre corchetes al menos una palabra, por ejemplo: El [gato] bebe [leche].';
    else if (contarHuecos(partes) > MAX_HUECOS) mensaje = `Usa como máximo ${MAX_HUECOS} espacios por frase.`;
    else if (f.texto.trim().length > MAX_LARGO) mensaje = `La frase es muy larga (máximo ${MAX_LARGO} letras).`;
    if (mensaje) {
      resultado.frases[f.clave] = mensaje;
      resultado.hayErrores = true;
    }
  }

  return resultado;
}

// Convierte el borrador en las frases que entiende el juego.
export const aFrases = (borrador) => borrador.frases.filter(escrita).map((f) => ({ texto: f.texto.trim() }));
