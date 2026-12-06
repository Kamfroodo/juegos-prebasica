import { esEmoji } from './emoji.js';

// Lógica del creador de "Clasifica en grupos" (sin pantalla, para poder probarla).
// Un "borrador" es lo que la docente está escribiendo:
//   { id, titulo, grupos: [{ clave, nombre, dibujo, elementos: [{ clave, dibujo, nombre }] }] }
// Al jugar o guardar se convierte a los grupos del juego: [{ nombre, dibujo, elementos: [{ dibujo, nombre }] }].
export const MIN_GRUPOS = 2;
export const MAX_GRUPOS = 4;
export const MAX_ELEMENTOS = 6; // por grupo

let contador = 0;
const nuevaClave = (prefijo) => `${prefijo}${++contador}`;

export const elementoVacio = () => ({ clave: nuevaClave('e'), dibujo: '', nombre: '' });
export const grupoVacio = () => ({ clave: nuevaClave('g'), nombre: '', dibujo: '', elementos: [elementoVacio(), elementoVacio()] });

export const borradorVacio = () => ({ id: null, titulo: '', grupos: [grupoVacio(), grupoVacio()] });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  id: actividad.id,
  titulo: actividad.titulo,
  grupos: actividad.grupos.map((g) => ({
    clave: nuevaClave('g'),
    nombre: g.nombre,
    dibujo: g.dibujo ?? '',
    elementos: g.elementos.map((e) => ({ clave: nuevaClave('e'), dibujo: e.dibujo, nombre: e.nombre ?? '' })),
  })),
});

const cambiarGrupoEn = (b, gClave, cambio) => ({ ...b, grupos: b.grupos.map((g) => (g.clave === gClave ? cambio(g) : g)) });

export const cambiarTitulo = (b, titulo) => ({ ...b, titulo });

export const agregarGrupo = (b) => (b.grupos.length >= MAX_GRUPOS ? b : { ...b, grupos: [...b.grupos, grupoVacio()] });

// Siempre quedan al menos MIN_GRUPOS grupos.
export const quitarGrupo = (b, gClave) =>
  b.grupos.length <= MIN_GRUPOS ? b : { ...b, grupos: b.grupos.filter((g) => g.clave !== gClave) };

export const cambiarGrupo = (b, gClave, cambios) => cambiarGrupoEn(b, gClave, (g) => ({ ...g, ...cambios }));

export const agregarElemento = (b, gClave) =>
  cambiarGrupoEn(b, gClave, (g) => (g.elementos.length >= MAX_ELEMENTOS ? g : { ...g, elementos: [...g.elementos, elementoVacio()] }));

export const quitarElemento = (b, gClave, eClave) =>
  cambiarGrupoEn(b, gClave, (g) => ({ ...g, elementos: g.elementos.filter((e) => e.clave !== eClave) }));

export const cambiarElemento = (b, gClave, eClave, cambios) =>
  cambiarGrupoEn(b, gClave, (g) => ({ ...g, elementos: g.elementos.map((e) => (e.clave === eClave ? { ...e, ...cambios } : e)) }));

const elementoEscrito = (e) => e.dibujo.trim() !== '' || e.nombre.trim() !== '';
const grupoEscrito = (g) => g.nombre.trim() !== '' || g.dibujo.trim() !== '' || g.elementos.some(elementoEscrito);
const dibujoLimpio = (texto) => texto.replace(/\s+/g, '');

// Revisa el borrador. Los grupos y elementos totalmente vacíos se ignoran.
// Devuelve { titulo, general, grupos: { [clave]: { nombre, dibujo, elementos } },
//            elementos: { [clave]: { dibujo } }, hayErrores }.
export function validar(borrador, { exigirTitulo = true } = {}) {
  const resultado = { titulo: undefined, general: undefined, grupos: {}, elementos: {}, hayErrores: false };
  const marcarGrupo = (clave, campo, mensaje) => {
    resultado.grupos[clave] = { ...resultado.grupos[clave], [campo]: mensaje };
    resultado.hayErrores = true;
  };
  const marcarElemento = (clave, mensaje) => {
    resultado.elementos[clave] = { dibujo: mensaje };
    resultado.hayErrores = true;
  };

  if (exigirTitulo && !borrador.titulo.trim()) {
    resultado.titulo = 'Escribe un nombre para la actividad.';
    resultado.hayErrores = true;
  }

  const escritos = borrador.grupos.filter(grupoEscrito);
  if (escritos.length < MIN_GRUPOS) {
    resultado.general = `Agrega al menos ${MIN_GRUPOS} grupos con sus elementos.`;
    resultado.hayErrores = true;
  }

  // Un mismo dibujo no puede estar en dos grupos (o dos veces): no se sabría a cuál pertenece.
  const dibujos = new Set();
  const nombres = new Set();
  for (const g of escritos) {
    if (!g.nombre.trim()) marcarGrupo(g.clave, 'nombre', 'Falta el nombre del grupo.');
    else if (nombres.has(g.nombre.trim().toLowerCase())) marcarGrupo(g.clave, 'nombre', 'Este nombre ya está en otro grupo.');
    else nombres.add(g.nombre.trim().toLowerCase());

    if (g.dibujo.trim() && !esEmoji(g.dibujo)) marcarGrupo(g.clave, 'dibujo', 'Escribe un solo dibujo (emoji).');

    const escritosDelGrupo = g.elementos.filter(elementoEscrito);
    if (escritosDelGrupo.length === 0) marcarGrupo(g.clave, 'elementos', 'Agrega al menos un elemento.');

    for (const e of escritosDelGrupo) {
      const d = dibujoLimpio(e.dibujo);
      if (!d) marcarElemento(e.clave, 'Falta el dibujo.');
      else if (!esEmoji(d)) marcarElemento(e.clave, 'Escribe un solo dibujo (emoji).');
      else if (dibujos.has(d)) marcarElemento(e.clave, 'Este dibujo ya está en la actividad.');
      else dibujos.add(d);
    }
  }

  return resultado;
}

// Convierte el borrador en los grupos que entiende el juego.
export const aGrupos = (borrador) =>
  borrador.grupos.filter(grupoEscrito).map((g) => ({
    nombre: g.nombre.trim(),
    dibujo: dibujoLimpio(g.dibujo),
    elementos: g.elementos.filter(elementoEscrito).map((e) => ({ dibujo: dibujoLimpio(e.dibujo), nombre: e.nombre.trim() })),
  }));
