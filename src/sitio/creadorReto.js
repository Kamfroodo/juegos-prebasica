import * as cuestionario from './creadorCuestionario.js';

// Lógica del creador de "Reto de preguntas". Las preguntas se editan igual que en el Cuestionario
// (se reutiliza su lógica); aquí se suman los ajustes del reto: tiempo, comodines y bonificación.
// Un "borrador" es { ...borrador del cuestionario, segundos, comodines, bonificacion }.
export const SEGUNDOS = [10, 20, 30, 45, 60];
export const SEGUNDOS_POR_OMISION = 20;

export const borradorVacio = () => ({ ...cuestionario.borradorVacio(), segundos: SEGUNDOS_POR_OMISION, comodines: true, bonificacion: true });

// Vuelve a armar un borrador desde una actividad guardada (para editarla).
export const desdeActividad = (actividad) => ({
  ...cuestionario.desdeActividad(actividad),
  segundos: actividad.segundos ?? SEGUNDOS_POR_OMISION,
  comodines: actividad.comodines !== false,
  bonificacion: actividad.bonificacion !== false,
});

export const cambiarAjustes = (b, cambios) => ({ ...b, ...cambios });

// Las preguntas se revisan igual que en el Cuestionario.
export const validar = cuestionario.validar;

// Datos que se guardan y se pasan al juego.
export const aDatos = (b) => ({
  preguntas: cuestionario.aPreguntas(b),
  segundos: b.segundos,
  comodines: b.comodines,
  bonificacion: b.bonificacion,
});
