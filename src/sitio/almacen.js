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

// --- Clasifica en grupos ---
const gruposValidos = (a) =>
  Array.isArray(a.grupos) &&
  a.grupos.every(
    (g) =>
      typeof g?.nombre === 'string' &&
      Array.isArray(g.elementos) &&
      g.elementos.every((e) => typeof e?.dibujo === 'string'),
  );

export const almacenGrupos = crearAlmacen({ clave: 'profejuega.actividades.grupos', esValida: gruposValidos });

// --- Rellena los espacios ---
const frasesValidas = (a) => Array.isArray(a.frases) && a.frases.every((f) => typeof f?.texto === 'string');

export const almacenFrases = crearAlmacen({ clave: 'profejuega.actividades.frases', esValida: frasesValidas });

// --- Reto de preguntas ---
// Mismas preguntas que el cuestionario, más los ajustes del reto (si existen, deben tener el tipo correcto).
const ajustesValidos = (a) =>
  (a.segundos === undefined || Number.isInteger(a.segundos)) &&
  (a.comodines === undefined || typeof a.comodines === 'boolean') &&
  (a.bonificacion === undefined || typeof a.bonificacion === 'boolean');

export const almacenReto = crearAlmacen({ clave: 'profejuega.actividades.reto', esValida: (a) => preguntasValidas(a) && ajustesValidos(a) });

// --- Saca una carta ---
const cartasValidas = (a) =>
  Array.isArray(a.cartas) && a.cartas.every((c) => typeof c?.texto === 'string' && (c.dibujo === undefined || typeof c.dibujo === 'string'));

export const almacenCartas = crearAlmacen({ clave: 'profejuega.actividades.cartas', esValida: cartasValidas });

// --- Busca la pareja ---
const parejasValidas = (a) =>
  Array.isArray(a.parejas) && a.parejas.every((p) => typeof p?.pista === 'string' && typeof p?.respuesta === 'string');

export const almacenPareja = crearAlmacen({ clave: 'profejuega.actividades.pareja', esValida: parejasValidas });

// --- Gira la ruleta ---
const ruedaValida = (a) =>
  Array.isArray(a.elementos) && a.elementos.every((e) => typeof e?.texto === 'string' && (e.dibujo === undefined || typeof e.dibujo === 'string'));

export const almacenRueda = crearAlmacen({ clave: 'profejuega.actividades.rueda', esValida: ruedaValida });

// --- Arma la oración ---
const oracionesValidas = (a) => Array.isArray(a.oraciones) && a.oraciones.every((o) => typeof o?.texto === 'string');

export const almacenOracion = crearAlmacen({ clave: 'profejuega.actividades.oracion', esValida: oracionesValidas });

// --- Ordena las letras ---
const letrasValidas = (a) =>
  Array.isArray(a.palabras) && a.palabras.every((p) => typeof p?.palabra === 'string' && (p.dibujo === undefined || typeof p.dibujo === 'string'));

export const almacenLetras = crearAlmacen({ clave: 'profejuega.actividades.letras', esValida: letrasValidas });

// --- Cajas sorpresa ---
const cajasValidas = (a) =>
  Array.isArray(a.cajas) && a.cajas.every((c) => typeof c?.texto === 'string' && (c.dibujo === undefined || typeof c.dibujo === 'string'));

export const almacenCajas = crearAlmacen({ clave: 'profejuega.actividades.cajas', esValida: cajasValidas });

// --- Completa el patrón ---
const patronesValidos = (a) =>
  Array.isArray(a.patrones) &&
  a.patrones.every(
    (p) =>
      Array.isArray(p?.secuencia) &&
      p.secuencia.every((d) => typeof d === 'string') &&
      typeof p.respuesta === 'string' &&
      (p.distractores === undefined || (Array.isArray(p.distractores) && p.distractores.every((d) => typeof d === 'string'))),
  );

export const almacenPatron = crearAlmacen({ clave: 'profejuega.actividades.patron', esValida: patronesValidos });
