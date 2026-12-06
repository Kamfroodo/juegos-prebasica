import { barajar } from '../../lib/barajar.js';

export const MIN_OPCIONES = 2;
export const MAX_OPCIONES = 4;

// ¿La pregunta se puede jugar? Texto escrito, entre 2 y 4 opciones con texto y una "correcta" que exista.
export function preguntaValida(p) {
  return (
    typeof p?.pregunta === 'string' &&
    p.pregunta.trim() !== '' &&
    Array.isArray(p.opciones) &&
    p.opciones.length >= MIN_OPCIONES &&
    p.opciones.length <= MAX_OPCIONES &&
    p.opciones.every((o) => typeof o === 'string' && o.trim() !== '') &&
    Number.isInteger(p.correcta) &&
    p.correcta >= 0 &&
    p.correcta < p.opciones.length
  );
}

// Prepara las preguntas para jugar: se omiten las que no sirven y las opciones se mezclan en cada partida.
// Cada opción queda como { id, texto, correcta } para no depender de su posición.
export function prepararPreguntas(datos, azar = Math.random) {
  return datos.filter(preguntaValida).map((p) => ({
    pregunta: p.pregunta.trim(),
    dibujo: p.dibujo?.trim() || '',
    opciones: barajar(
      p.opciones.map((texto, i) => ({ id: i, texto: texto.trim(), correcta: i === p.correcta })),
      azar,
    ),
  }));
}

// Estado de la partida: pregunta actual, opciones ya descartadas en ella, si ya se acertó, y cuántas se acertaron a la primera.
export const estadoInicial = () => ({ indice: 0, descartadas: [], resuelta: false, fallo: false, aciertos: 0 });

// Elige una opción. Una incorrecta se descarta (se puede seguir intentando); una correcta resuelve la pregunta.
export function elegir(estado, pregunta, opcionId) {
  if (estado.resuelta || estado.descartadas.includes(opcionId)) return estado;
  const opcion = pregunta.opciones.find((o) => o.id === opcionId);
  if (!opcion) return estado;
  if (opcion.correcta) {
    return { ...estado, resuelta: true, aciertos: estado.aciertos + (estado.fallo ? 0 : 1) };
  }
  return { ...estado, descartadas: [...estado.descartadas, opcionId], fallo: true };
}

// Pasa a la pregunta siguiente (solo si ya se acertó la actual).
export function siguiente(estado) {
  if (!estado.resuelta) return estado;
  return { ...estado, indice: estado.indice + 1, descartadas: [], resuelta: false, fallo: false };
}

export const terminado = (estado, total) => estado.indice >= total;
