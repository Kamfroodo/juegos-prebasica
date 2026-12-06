import { barajar } from '../../lib/barajar.js';

// Elige hasta n entradas distintas de la lista y arma las imágenes (en orden) y las palabras (mezcladas).
// La imagen y la palabra del mismo par comparten id.
export function crearPares(lista, n = 4, azar = Math.random) {
  const elegidas = barajar(lista, azar).slice(0, n);
  return {
    imagenes: elegidas.map((e, id) => ({ id, dibujo: e.dibujo })),
    textos: barajar(
      elegidas.map((e, id) => ({ id, palabra: e.palabra })),
      azar,
    ),
  };
}
