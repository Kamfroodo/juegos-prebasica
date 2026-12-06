// Guarda las actividades de la docente en este navegador (localStorage), porque todavía no hay servidor.
// Si el navegador no permite guardar (modo privado, almacenamiento lleno), las funciones no se caen.
const CLAVE = 'profejuega.actividades.unir';

const esActividad = (a) =>
  a &&
  typeof a.id === 'string' &&
  typeof a.titulo === 'string' &&
  Array.isArray(a.rondas) &&
  a.rondas.every((r) => Array.isArray(r?.items) && r.items.every((i) => typeof i?.id === 'string' && typeof i?.dibujo === 'string'));

export function cargarActividades(almacen = globalThis.localStorage) {
  try {
    const lista = JSON.parse(almacen.getItem(CLAVE) ?? '[]');
    return Array.isArray(lista) ? lista.filter(esActividad) : [];
  } catch {
    return [];
  }
}

const escribir = (lista, almacen) => {
  try {
    almacen.setItem(CLAVE, JSON.stringify(lista));
    return true;
  } catch {
    return false;
  }
};

const nuevoId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

// Guarda una actividad nueva o reemplaza la que tenga el mismo id. Devuelve { ok, lista, actividad }.
export function guardarActividad({ id, titulo, rondas }, almacen = globalThis.localStorage) {
  const actual = cargarActividades(almacen);
  const actividad = { id: id ?? nuevoId(), titulo: titulo.trim(), rondas, actualizada: Date.now() };
  const existe = actual.some((a) => a.id === actividad.id);
  const lista = existe ? actual.map((a) => (a.id === actividad.id ? actividad : a)) : [...actual, actividad];
  const ok = escribir(lista, almacen);
  return { ok, lista: ok ? lista : actual, actividad };
}

export function eliminarActividad(id, almacen = globalThis.localStorage) {
  const lista = cargarActividades(almacen).filter((a) => a.id !== id);
  const ok = escribir(lista, almacen);
  return { ok, lista: ok ? lista : cargarActividades(almacen) };
}
