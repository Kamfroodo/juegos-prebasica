import { barajar } from '../../lib/barajar.js';

// ¿La tarjeta se puede jugar? Necesita texto en el frente y en el reverso.
export const tarjetaValida = (t) =>
  typeof t?.frente === 'string' && t.frente.trim() !== '' && typeof t?.reverso === 'string' && t.reverso.trim() !== '';

// Deja solo las tarjetas jugables, con los textos limpios.
export const prepararTarjetas = (datos) =>
  datos.filter(tarjetaValida).map((t) => ({
    frente: t.frente.trim(),
    reverso: t.reverso.trim(),
    dibujoFrente: t.dibujoFrente?.trim() || '',
    dibujoReverso: t.dibujoReverso?.trim() || '',
  }));

export const mezclarTarjetas = (tarjetas, azar = Math.random) => barajar(tarjetas, azar);

// Estado del juego: qué tarjeta se ve y de qué lado.
export const estadoInicial = () => ({ indice: 0, vuelta: false });
export const darVuelta = (e) => ({ ...e, vuelta: !e.vuelta });

// Avanzar o retroceder siempre muestra el frente. Al llegar al final se vuelve a empezar.
export const mover = (e, paso, total) => ({ indice: (e.indice + paso + total) % total, vuelta: false });

// Separa un texto de dibujos en cada emoji (sin partir los compuestos como 👍🏽).
export const segmentar = (texto) =>
  typeof Intl !== 'undefined' && Intl.Segmenter
    ? [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(texto)].map((x) => x.segment)
    : Array.from(texto);
