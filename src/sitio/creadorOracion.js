import { palabrasDe, MIN_PALABRAS, MAX_PALABRAS } from '../juegos/ordenarOracion/logica.js';

// Lógica del creador de "Arma la oración" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo: { id, titulo, oraciones: [{ clave, texto }] }.
// Al jugar o guardar se convierte a las oraciones del juego: [{ texto }].
export const MAX_ORACIONES = 12;
export const MAX_LARGO = 80;
export { MIN_PALABRAS, MAX_PALABRAS };

let contador = 0;
const nuevaClave = () => `o${++contador}`;

export const oracionVacia = () => ({ clave: nuevaClave(), texto: '' });

export const borradorVacio = () => ({ id: null, titulo: '', oraciones: [oracionVacia(), oracionVacia()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  oraciones: actividad.oraciones.map((o) => ({ clave: nuevaClave(), texto: o.texto })),
});

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarOracion = (b) => (b.oraciones.length >= MAX_ORACIONES ? b : { ...b, oraciones: [...b.oraciones, oracionVacia()] });

// Siempre queda al menos una oración.
export const quitarOracion = (b, clave) => (b.oraciones.length <= 1 ? b : { ...b, oraciones: b.oraciones.filter((o) => o.clave !== clave) });

export const cambiarOracion = (b, clave, texto) => ({ ...b, oraciones: b.oraciones.map((o) => (o.clave === clave ? { ...o, texto } : o)) });

const escrita = (o) => o.texto.trim() !== '';

// Revisa el borrador. Las oraciones vacías se ignoran.
// Devuelve { titulo, general, oraciones: { [clave]: mensaje }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, oraciones: {}, hayErrores: false };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritas = borrador.oraciones.filter(escrita);
  if (escritas.length === 0) {
    resultado.general = 'Agrega al menos una oración.';
    resultado.hayErrores = true;
  }

  for (const o of escritas) {
    const n = palabrasDe(o.texto).length;
    let mensaje;
    if (n < MIN_PALABRAS) mensaje = `Escribe al menos ${MIN_PALABRAS} palabras.`;
    else if (n > MAX_PALABRAS) mensaje = `Usa como máximo ${MAX_PALABRAS} palabras (ahora tiene ${n}).`;
    else if (o.texto.trim().length > MAX_LARGO) mensaje = `La oración es muy larga (máximo ${MAX_LARGO} letras).`;
    if (mensaje) {
      resultado.oraciones[o.clave] = mensaje;
      resultado.hayErrores = true;
    }
  }

  return resultado;
}

// Convierte el borrador en las oraciones que entiende el juego (con los espacios limpios).
export const aOraciones = (borrador) => borrador.oraciones.filter(escrita).map((o) => ({ texto: palabrasDe(o.texto).join(' ') }));
