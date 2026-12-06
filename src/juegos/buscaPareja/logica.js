import { barajar } from '../../lib/barajar.js';

// Lógica pura del juego "Busca la pareja": se muestra una pista y hay que tocar la respuesta que le corresponde.
// La respuesta acertada desaparece y se pasa a la pista siguiente, hasta que no queda ninguna.
export const MIN_PAREJAS = 2;

const limpio = (x) => (typeof x === 'string' ? x.trim() : '');
const hayLado = (texto, dibujo) => limpio(texto) !== '' || limpio(dibujo) !== '';
const claveDe = (lado) => `${lado.dibujo}|${lado.texto.toLowerCase()}`;

// Deja solo las parejas jugables: cada lado necesita texto o dibujo, y no puede haber dos respuestas iguales
// (no se sabría cuál tocar), así que se conserva la primera. Con menos de MIN_PAREJAS no hay juego.
export function prepararParejas(datos) {
  const vistas = new Set();
  const parejas = [];
  for (const p of datos) {
    if (!hayLado(p?.pista, p?.dibujoPista) || !hayLado(p?.respuesta, p?.dibujoRespuesta)) continue;
    const respuesta = { texto: limpio(p.respuesta), dibujo: limpio(p.dibujoRespuesta) };
    if (vistas.has(claveDe(respuesta))) continue;
    vistas.add(claveDe(respuesta));
    parejas.push({
      id: `p${parejas.length}`,
      pista: { texto: limpio(p.pista), dibujo: limpio(p.dibujoPista) },
      respuesta,
    });
  }
  return parejas.length >= MIN_PAREJAS ? parejas : [];
}

// Una partida: las pistas y las respuestas, cada grupo en su propio orden al azar.
export function crearJuego(parejas, azar = Math.random) {
  const ids = parejas.map((p) => p.id);
  return { parejas, ordenPistas: barajar(ids, azar), ordenRespuestas: barajar(ids, azar), resueltas: [], fallo: false };
}

// La pista que toca ahora (null cuando ya se resolvieron todas).
export function pistaActual(estado) {
  const id = estado.ordenPistas.find((x) => !estado.resueltas.includes(x));
  return id === undefined ? null : estado.parejas.find((p) => p.id === id);
}

// Las respuestas que siguen en pantalla, en su orden.
export const respuestasLibres = (estado) =>
  estado.ordenRespuestas.filter((id) => !estado.resueltas.includes(id)).map((id) => estado.parejas.find((p) => p.id === id));

// Toca una respuesta. Si es la de la pista actual, desaparece; si no, no pasa nada más (el error no se castiga).
export function elegir(estado, respuestaId) {
  const pista = pistaActual(estado);
  if (!pista || estado.resueltas.includes(respuestaId)) return { estado, acierto: false };
  if (respuestaId !== pista.id) return { estado: { ...estado, fallo: true }, acierto: false };
  return { estado: { ...estado, resueltas: [...estado.resueltas, respuestaId], fallo: false }, acierto: true };
}

export const terminado = (estado) => estado.resueltas.length === estado.parejas.length;
