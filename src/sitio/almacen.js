// Guarda las actividades de la docente en este navegador (localStorage), porque todavía no hay servidor.
// Si el navegador no permite guardar (modo privado, almacenamiento lleno), las funciones no se caen.
// Cada plantilla tiene su propia clave y su propia forma de actividad (esValida).
const nuevoId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function crearAlmacen({ clave, esValida }) {
  const esActividad = (a) => Boolean(a) && typeof a.id === 'string' && typeof a.titulo === 'string' && esValida(a);

  const cargar = (almacen = globalThis.localStorage) => {
    try {
      const lista = JSON.parse(almacen.getItem(clave) ?? '[]');
      return Array.isArray(lista) ? lista.filter(esActividad) : [];
    } catch {
      return [];
    }
  };

  const escribir = (lista, almacen) => {
    try {
      almacen.setItem(clave, JSON.stringify(lista));
      return true;
    } catch {
      return false;
    }
  };

  // Guarda una actividad nueva o reemplaza la que tenga el mismo id. Devuelve { ok, lista, actividad }.
  const guardar = ({ id, titulo, ...datos }, almacen = globalThis.localStorage) => {
    const actual = cargar(almacen);
    const actividad = { id: id ?? nuevoId(), titulo: titulo.trim(), ...datos, actualizada: Date.now() };
    const existe = actual.some((a) => a.id === actividad.id);
    const lista = existe ? actual.map((a) => (a.id === actividad.id ? actividad : a)) : [...actual, actividad];
    const ok = escribir(lista, almacen);
    return { ok, lista: ok ? lista : actual, actividad };
  };

  const eliminar = (id, almacen = globalThis.localStorage) => {
    const lista = cargar(almacen).filter((a) => a.id !== id);
    const ok = escribir(lista, almacen);
    return { ok, lista: ok ? lista : cargar(almacen) };
  };

  return { cargar, guardar, eliminar };
}

// --- Juego para unir ---
const rondasValidas = (a) =>
  Array.isArray(a.rondas) &&
  a.rondas.every((r) => Array.isArray(r?.items) && r.items.every((i) => typeof i?.id === 'string' && typeof i?.dibujo === 'string'));

export const almacenUnir = crearAlmacen({ clave: 'profejuega.actividades.unir', esValida: rondasValidas });

// --- Cuestionario ---
const preguntasValidas = (a) =>
  Array.isArray(a.preguntas) &&
  a.preguntas.every(
    (p) =>
      typeof p?.pregunta === 'string' &&
      Array.isArray(p.opciones) &&
      p.opciones.every((o) => typeof o === 'string') &&
      Number.isInteger(p.correcta) &&
      p.correcta >= 0 &&
      p.correcta < p.opciones.length,
  );

export const almacenCuestionario = crearAlmacen({ clave: 'profejuega.actividades.cuestionario', esValida: preguntasValidas });

// --- Tarjetas flash ---
const tarjetasValidas = (a) =>
  Array.isArray(a.tarjetas) && a.tarjetas.every((t) => typeof t?.frente === 'string' && typeof t?.reverso === 'string');

export const almacenFlash = crearAlmacen({ clave: 'profejuega.actividades.flash', esValida: tarjetasValidas });
