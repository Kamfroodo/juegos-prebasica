import {
  MAX_CARTAS,
  borradorVacio,
  desdeActividad,
  agregarCarta,
  quitarCarta,
  cambiarCarta,
  validar,
  aCartas,
} from './creadorCartas.js';

const con = (...cartas) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  cartas.forEach((c, i) => {
    if (!b.cartas[i]) b = agregarCarta(b);
    b = cambiarCarta(b, b.cartas[i].clave, c);
  });
  return b;
};

describe('creadorCartas', () => {
  it('empieza con tres cartas vacías', () => {
    expect(borradorVacio().cartas).toHaveLength(3);
  });

  it('agrega cartas hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 50; i++) b = agregarCarta(b);
    expect(b.cartas).toHaveLength(MAX_CARTAS);
    const uno = { ...b, cartas: [b.cartas[0]] };
    expect(quitarCarta(uno, uno.cartas[0].clave)).toBe(uno);
    expect(quitarCarta(b, b.cartas[0].clave).cartas).toHaveLength(MAX_CARTAS - 1);
  });

  it('con dos cartas escritas es válido; las vacías se ignoran', () => {
    const b = con({ texto: 'Salta', dibujo: '🐸' }, { dibujo: '🎵' });
    expect(validar(b).hayErrores).toBe(false);
    expect(aCartas(b)).toEqual([{ texto: 'Salta', dibujo: '🐸' }, { texto: '', dibujo: '🎵' }]);
  });

  it('pide al menos 2 cartas; el título solo se exige al guardar', () => {
    expect(validar(con({ texto: 'Una sola' }), { exigirTitulo: false }).general).toMatch(/al menos 2 cartas/);
    expect(validar(con({ texto: 'a' }, { texto: 'b' }), { exigirTitulo: false }).hayErrores).toBe(false);
    expect(validar({ ...con({ texto: 'a' }, { texto: 'b' }), titulo: '' }).titulo).toBeTruthy();
  });

  it('rechaza un dibujo que no es emoji o que trae demasiados', () => {
    const b = con({ texto: 'a', dibujo: 'xyz' }, { texto: 'b', dibujo: '🐸🐱🐶🐭' }, { texto: 'c', dibujo: '🐸🐱' });
    const v = validar(b);
    expect(v.cartas[b.cartas[0].clave].dibujo).toMatch(/1 a 3/);
    expect(v.cartas[b.cartas[1].clave].dibujo).toMatch(/1 a 3/);
    expect(v.cartas[b.cartas[2].clave]).toBeUndefined();
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', cartas: [{ texto: 'Salta' }] });
    expect(b.id).toBe('a1');
    expect(b.cartas[0]).toMatchObject({ texto: 'Salta', dibujo: '' });
  });
});
