import { opcionesSuma } from './logica.js';

const azarFijo = (semilla) => {
  let s = semilla;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

describe('sumaConDibujos: lógica', () => {
  it('opcionesSuma devuelve 3 opciones enteras, distintas, no negativas, con el resultado', () => {
    for (let a = 0; a <= 10; a++) {
      for (let b = 0; b <= 10; b++) {
        for (const semilla of [1, 2, 3, 4, 5]) {
          const o = opcionesSuma(a, b, azarFijo(semilla));
          expect(o).toHaveLength(3);
          expect(new Set(o).size).toBe(3);
          expect(o).toContain(a + b);
          expect(o.every((n) => Number.isInteger(n) && n >= 0)).toBe(true);
        }
      }
    }
  });

  it('opcionesSuma no deja siempre el resultado en la misma posición', () => {
    const posiciones = new Set();
    for (let semilla = 1; semilla <= 30; semilla++) {
      posiciones.add(opcionesSuma(2, 1, azarFijo(semilla)).indexOf(3));
    }
    expect(posiciones.size).toBeGreaterThanOrEqual(2);
  });
});
