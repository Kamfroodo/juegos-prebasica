// Sonidos simples generados con la API de audio del navegador (sin archivos).
// Si no hay audio disponible, no hacen nada.
let contexto = null;

function obtenerContexto() {
  const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    if (!contexto) contexto = new AudioCtx();
    if (contexto.state === 'suspended') contexto.resume();
    return contexto;
  } catch {
    return null;
  }
}

function tocar(frecuencias, duracion, tipo = 'sine', volumen = 0.15) {
  const ctx = obtenerContexto();
  if (!ctx) return;
  try {
    let inicio = ctx.currentTime;
    for (const f of frecuencias) {
      const oscilador = ctx.createOscillator();
      const ganancia = ctx.createGain();
      oscilador.type = tipo;
      oscilador.frequency.value = f;
      ganancia.gain.setValueAtTime(volumen, inicio);
      ganancia.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);
      oscilador.connect(ganancia);
      ganancia.connect(ctx.destination);
      oscilador.start(inicio);
      oscilador.stop(inicio + duracion);
      inicio += duracion * 0.8;
    }
  } catch {
    // Sin audio: seguimos en silencio.
  }
}

export function sonarAcierto() {
  tocar([523, 659, 784], 0.15);
}

export function sonarSuave() {
  tocar([220], 0.2, 'triangle', 0.08);
}

// Un "pop" corto y alegre al colocar una pieza.
export function sonarPop() {
  tocar([392, 587], 0.07, 'triangle', 0.12);
}

// Fanfarria breve para cuando se completa una actividad.
export function sonarFiesta() {
  tocar([523, 659, 784, 1047, 784, 1047], 0.13, 'triangle', 0.14);
}
