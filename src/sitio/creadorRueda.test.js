import {
  MAX_ELEMENTOS,
  borradorVacio,
  desdeActividad,
  agregarElemento,
  quitarElemento,
  cambiarElemento,
  validar,
  aElementos,
} from './creadorRueda.js';

const con = (...elementos) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  elementos.forEach((c, i) => {
    if (!b.elementos[i]) b = agregarElemento(b);
    b = cambiarElemento(b, b.elementos[i].clave, c);
  });
  return b;
};

describe('creadorElementos', () => {
  it('empieza con tres elementos vacías', () => {
    expect(borradorVacio().elementos).toHaveLength(3);
  });

  it('agrega elementos hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 50; i++) b = agregarElemento(b);
    expect(b.elementos).toHaveLength(MAX_ELEMENTOS);
    const uno = { ...b, elementos: [b.elementos[0]] };
    expect(quitarElemento(uno, uno.elementos[0].clave)).toBe(uno);
    expect(quitarElemento(b, b.elementos[0].clave).elementos).toHaveLength(MAX_ELEMENTOS - 1);
  });

  it('con dos elementos escritas es válido; las vacías se ignoran', () => {
    const b = con({ texto: 'Salta', dibujo: '🐸' }, { dibujo: '🎵' });
    expect(validar(b).hayErrores).toBe(false);
    expect(aElementos(b)).toEqual([{ texto: 'Salta', dibujo: '🐸' }, { texto: '', dibujo: '🎵' }]);
  });

  it('pide al menos 2 elementos; el título solo se exige al guardar', () => {
    expect(validar(con({ texto: 'Una sola' }), { exigirTitulo: false }).general).toMatch(/al menos 2 elementos/);
    expect(validar(con({ texto: 'a' }, { texto: 'b' }), { exigirTitulo: false }).hayErrores).toBe(false);
    expect(validar({ ...con({ texto: 'a' }, { texto: 'b' }), titulo: '' }).titulo).toBeTruthy();
  });

  it('rechaza un dibujo que no es emoji o que trae demasiados', () => {
    const b = con({ texto: 'a', dibujo: 'xyz' }, { texto: 'b', dibujo: '🐸🐱🐶🐭' }, { texto: 'c', dibujo: '🐸🐱' });
    const v = validar(b);
    expect(v.elementos[b.elementos[0].clave].dibujo).toMatch(/1 a 3/);
    expect(v.elementos[b.elementos[1].clave].dibujo).toMatch(/1 a 3/);
    expect(v.elementos[b.elementos[2].clave]).toBeUndefined();
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', elementos: [{ texto: 'Salta' }] });
    expect(b.id).toBe('a1');
    expect(b.elementos[0]).toMatchObject({ texto: 'Salta', dibujo: '' });
  });
});
