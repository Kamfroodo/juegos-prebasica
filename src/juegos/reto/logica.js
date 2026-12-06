import { prepararPreguntas } from '../cuestionario/logica.js';

// Lógica pura del juego "Reto de preguntas": un cuestionario con tiempo, comodines y una pregunta de bonificación.
// Reglas pensadas para no castigar: equivocarse o quedarse sin tiempo no resta puntos; se muestra la respuesta
// correcta y se sigue con la próxima pregunta.
export const PUNTOS = 10;
export const SEGUNDOS_POR_OMISION = 20;
export const MIN_SEGUNDOS = 5;
export const MAX_SEGUNDOS = 120;
export const SEGUNDOS_EXTRA = 10; // lo que da el comodín de tiempo

// Prepara la partida desde los datos de la actividad. Lo que falta o no sirve toma su valor por omisión.
// La bonificación necesita al menos 2 preguntas (si no, la única pregunta sería "la de bonificación").
export function prepararReto(datos, azar = Math.random) {
  const preguntas = prepararPreguntas(Array.isArray(datos?.preguntas) ? datos.preguntas : [], azar);
  const s = datos?.segundos;
  const segundos = Number.isInteger(s) && s >= MIN_SEGUNDOS && s <= MAX_SEGUNDOS ? s : SEGUNDOS_POR_OMISION;
  return {
    preguntas,
    segundos,
    comodines: datos?.comodines !== false,
    bonificacion: datos?.bonificacion !== false && preguntas.length >= 2,
  };
}

// La pregunta de bonificación es la última.
export const esBonus = (reto, indice) => reto.bonificacion && indice === reto.preguntas.length - 1;
export const valorDe = (reto, indice) => PUNTOS * (esBonus(reto, indice) ? 2 : 1);
export const puntosMaximos = (reto) => reto.preguntas.reduce((suma, _, i) => suma + valorDe(reto, i), 0);

// fase: 'jugando' | 'acierto' | 'fallo' | 'tiempo'
export const estadoInicial = (reto) => ({
  indice: 0,
  puntos: 0,
  aciertos: 0,
  fase: 'jugando',
  elegida: null,
  descartadas: [],
  usado5050: false,
  usadoTiempo: false,
  restantes: reto.segundos,
});

// Responde la pregunta actual. Solo cuenta mientras se está jugando; hay un único intento.
export function responder(estado, reto, opcionId) {
  if (estado.fase !== 'jugando' || estado.descartadas.includes(opcionId)) return estado;
  const opcion = reto.preguntas[estado.indice]?.opciones.find((o) => o.id === opcionId);
  if (!opcion) return estado;
  if (!opcion.correcta) return { ...estado, fase: 'fallo', elegida: opcionId };
  return {
    ...estado,
    fase: 'acierto',
    elegida: opcionId,
    aciertos: estado.aciertos + 1,
    puntos: estado.puntos + valorDe(reto, estado.indice),
  };
}

// Pasa un segundo. Al llegar a 0 se acaba el tiempo de la pregunta.
export function restarSegundo(estado) {
  if (estado.fase !== 'jugando') return estado;
  const restantes = Math.max(0, estado.restantes - 1);
  return { ...estado, restantes, fase: restantes === 0 ? 'tiempo' : 'jugando' };
}

// Comodín 50/50: oculta la mitad (hacia abajo) de las respuestas incorrectas. Necesita 3 o más opciones; se usa una vez.
export function usar5050(estado, reto, azar = Math.random) {
  const pregunta = reto.preguntas[estado.indice];
  if (!reto.comodines || estado.usado5050 || estado.fase !== 'jugando' || !pregunta || pregunta.opciones.length < 3) return estado;
  const malas = pregunta.opciones.filter((o) => !o.correcta);
  const quitar = [...malas].sort(() => azar() - 0.5).slice(0, Math.floor(pregunta.opciones.length / 2));
  return { ...estado, usado5050: true, descartadas: quitar.map((o) => o.id) };
}

// Comodín de tiempo: suma segundos a la pregunta actual. Se usa una vez.
export function masTiempo(estado, reto) {
  if (!reto.comodines || estado.usadoTiempo || estado.fase !== 'jugando') return estado;
  return { ...estado, usadoTiempo: true, restantes: estado.restantes + SEGUNDOS_EXTRA };
}

// Pasa a la pregunta siguiente (solo cuando la actual ya terminó) y reinicia el reloj.
export function siguiente(estado, reto) {
  if (estado.fase === 'jugando') return estado;
  return { ...estado, indice: estado.indice + 1, fase: 'jugando', elegida: null, descartadas: [], restantes: reto.segundos };
}

export const terminado = (estado, reto) => estado.indice >= reto.preguntas.length;

// De 1 a 3 estrellas según el puntaje (siempre al menos una: jugar ya es un logro).
export function estrellas(estado, reto) {
  const parte = estado.puntos / puntosMaximos(reto);
  return parte >= 0.85 ? 3 : parte >= 0.5 ? 2 : 1;
}
