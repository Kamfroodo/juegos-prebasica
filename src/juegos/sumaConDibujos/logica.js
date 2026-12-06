import { barajar } from '../../lib/barajar.js';

// 3 opciones para la suma a + b: el resultado y 2 números cercanos (enteros ≥ 0, distintos), mezclados.
export function opcionesSuma(a, b, azar = Math.random) {
  const resultado = a + b;
  const cercanos = [resultado - 2, resultado - 1, resultado + 1, resultado + 2, resultado + 3].filter(
    (n) => n >= 0 && n !== resultado,
  );
  const distractores = barajar(cercanos, azar).slice(0, 2);
  return barajar([resultado, ...distractores], azar);
}
