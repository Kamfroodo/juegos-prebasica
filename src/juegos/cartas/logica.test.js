import { prepararCartas, nuevoMazo, sacar, quedan, actual, anteriores } from './logica.js';

const DATOS = [
  { texto: ' Salta ', dibujo: '🐸' },
  { texto: 'Aplaude' },
  { dibujo: '🎵' },
];

describe('prepararCartas', () => {
  it('limpia los textos y completa lo que falta', () => {
    expect(prepararCartas(DATOS)).toEqual([
      { texto: 'Salta', dibujo: '🐸' },
      { texto: 'Aplaude', dibujo: '' },
      { texto: '', dibujo: '🎵' },
    ]);
  });

  it('descarta las cartas sin texto ni dibujo', () => {
    expect(prepararCartas([...DATOS, { texto: '  ' }, null, { dibujo: '' }])).toHaveLength(3);
  });

  it('con menos de 2 cartas no hay juego', () => {
    expect(prepararCartas([DATOS[0]])).toEqual([]);
    expect(prepararCartas([])).toEqual([]);
  });
});

describe('mazo', () => {
  const cartas = prepararCartas(DATOS);

  it('empieza completo y sin cartas sacadas', () => {
    const m = nuevoMazo(cartas);
    expect(m.cartas).toHaveLength(3);
    expect(cartas.every((c) => m.cartas.includes(c))).toBe(true);
    expect(actual(m)).toBeNull();
    expect(quedan(m)).toBe(3);
  });

  it('sacar avanza una carta cada vez, sin repetir, hasta agotar el mazo', () => {
    let m = nuevoMazo(cartas);
    const vistas = [];
    for (let i = 0; i < 3; i++) {
      m = sacar(m);
      vistas.push(actual(m));
    }
    expect(new Set(vistas).size).toBe(3);
    expect(quedan(m)).toBe(0);
    expect(sacar(m)).toBe(m);
  });

  it('las anteriores son las que salieron antes de la actual, la más reciente primero', () => {
    let m = nuevoMazo(cartas);
    expect(anteriores(m)).toEqual([]);
    m = sacar(m);
    expect(anteriores(m)).toEqual([]);
    m = sacar(sacar(m));
    expect(anteriores(m)).toEqual([m.cartas[1], m.cartas[0]]);
  });
});
