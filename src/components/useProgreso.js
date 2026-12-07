import { useEffect } from 'react';

// Cada juego cuenta cuánto lleva ("valor" de "total") y el marco Escenario dibuja la barra y el confeti.
// Así los juegos no necesitan conocer la pantalla que los rodea.
export const EVENTO_PROGRESO = 'profejuega:progreso';

const avisar = (valor, total) => {
  try {
    globalThis.dispatchEvent?.(new CustomEvent(EVENTO_PROGRESO, { detail: { valor, total } }));
  } catch {
    // Sin eventos: el juego sigue funcionando sin barra.
  }
};

export function useProgreso(valor, total) {
  useEffect(() => {
    avisar(valor, total);
  }, [valor, total]);
  useEffect(() => () => avisar(0, 0), []);
}
