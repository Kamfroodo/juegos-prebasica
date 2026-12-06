import { prepararCajas, crearJuego, abrir, estaAbierta, quedan, terminado, MAX_CAJAS } from './logica.js';

const DATOS = [{ texto: ' Gato ', dibujo: '🐱' }, { texto: 'Sol' }, { dibujo: '⭐' }];

describe('prepararCajas', () => {
  it('limpia los textos y acepta elementos con solo texto o solo dibujo', () => {
    expect(prepararCajas(DATOS)).toEqual([
      { texto: 'Gato', dibujo: '🐱' },
      { texto: 'Sol', dibujo: '' },
      { texto: '', dibujo: '⭐' },
    ]);
  });

  it('descarta los vacíos; con menos de 2 no hay juego', () => {
    expect(prepararCajas([...DATOS, { texto: '  ' }, null])).toHaveLength(3);
    expect(prepararCajas([DATOS[0]])).toEqual([]);
    expect(prepararCajas([])).toEqual([]);
  });

  it('usa como máximo 12 cajas', () => {
    expect(prepararCajas(Array.from({ length: 30 }, (_, i) => ({ texto: `c${i}` })))).toHaveLength(MAX_CAJAS);
  });
});

describe('partida', () => {
  const cajas = prepararCajas(DATOS);

  it('empieza con todas las cajas cerradas y todos los elementos repartidos', () => {
    const e = crearJuego(cajas);
    expect(e.cajas).toHaveLength(3);
    expect(cajas.every((c) => e.cajas.includes(c))).toBe(true);
    expect(e.abiertas).toEqual([]);
    expect(e.ultima).toBeNull();
    expect(quedan(e)).toBe(3);
  });

  it('abrir una caja la marca como abierta y como la última', () => {
    const e = abrir(crearJuego(cajas), 1);
    expect(estaAbierta(e, 1)).toBe(true);
    expect(e.ultima).toBe(1);
    expect(quedan(e)).toBe(2);
  });

  it('una caja ya abierta o que no existe no cambia nada', () => {
    const e = abrir(crearJuego(cajas), 0);
    expect(abrir(e, 0)).toBe(e);
    expect(abrir(e, 7)).toBe(e);
    expect(abrir(e, -1)).toBe(e);
    expect(abrir(e, 1.5)).toBe(e);
  });

  it('termina al abrir todas, en cualquier orden', () => {
    let e = crearJuego(cajas);
    expect(terminado(e)).toBe(false);
    [2, 0, 1].forEach((i) => { e = abrir(e, i); });
    expect(terminado(e)).toBe(true);
    expect(e.ultima).toBe(1);
  });
});
