import { prepararElementos, elegirIndice, anguloFinal, indiceEn, MAX_ELEMENTOS } from './logica.js';

const DATOS = [{ texto: ' Cantar ', dibujo: '🎵' }, { texto: 'Bailar' }, { dibujo: '🎨' }];

describe('prepararElementos', () => {
  it('limpia los textos y acepta elementos con solo texto o solo dibujo', () => {
    expect(prepararElementos(DATOS).map(({ texto, dibujo }) => ({ texto, dibujo }))).toEqual([
      { texto: 'Cantar', dibujo: '🎵' },
      { texto: 'Bailar', dibujo: '' },
      { texto: '', dibujo: '🎨' },
    ]);
  });

  it('descarta los vacíos; con menos de 2 no hay juego', () => {
    expect(prepararElementos([...DATOS, { texto: '  ' }, null])).toHaveLength(3);
    expect(prepararElementos([DATOS[0]])).toEqual([]);
    expect(prepararElementos([])).toEqual([]);
  });

  it('usa como máximo 12 elementos', () => {
    const muchos = Array.from({ length: 20 }, (_, i) => ({ texto: `e${i}` }));
    expect(prepararElementos(muchos)).toHaveLength(MAX_ELEMENTOS);
  });
});

describe('elegirIndice', () => {
  it('elige entre todos los sectores', () => {
    expect(elegirIndice(4, [], () => 0)).toBe(0);
    expect(elegirIndice(4, [], () => 0.99)).toBe(3);
  });

  it('no elige los que ya salieron y devuelve null si no queda ninguno', () => {
    expect(elegirIndice(3, [0, 1], () => 0.5)).toBe(2);
    for (let i = 0; i < 30; i++) expect(elegirIndice(4, [1, 2])).not.toBe(1);
    expect(elegirIndice(2, [0, 1])).toBeNull();
  });
});

describe('anguloFinal e indiceEn', () => {
  it('la flecha termina sobre el sector elegido, con cualquier azar y desde cualquier ángulo', () => {
    for (const total of [2, 3, 5, 6, 12]) {
      for (let indice = 0; indice < total; indice++) {
        for (const azar of [0, 0.5, 0.999]) {
          for (const actual of [0, 123.4, 1800, 2000.7]) {
            expect(indiceEn(anguloFinal(actual, indice, total, () => azar), total)).toBe(indice);
          }
        }
      }
    }
  });

  it('siempre gira hacia delante y da varias vueltas', () => {
    for (const actual of [0, 100, 1999]) {
      const final = anguloFinal(actual, 2, 6, () => 0.5);
      expect(final).toBeGreaterThan(actual + 4 * 360);
    }
  });

  it('con azar medio cae en el centro del sector', () => {
    const total = 4;
    const final = anguloFinal(0, 1, total, () => 0.5);
    expect(((360 - (final % 360)) % 360)).toBeCloseTo(1.5 * (360 / total));
  });
});
