import {
  MAX_CAJAS,
  borradorVacio,
  desdeActividad,
  agregarCaja,
  quitarCaja,
  cambiarCaja,
  validar,
  aCajas,
} from './creadorCajas.js';

const con = (...cajas) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  cajas.forEach((c, i) => {
    if (!b.cajas[i]) b = agregarCaja(b);
    b = cambiarCaja(b, b.cajas[i].clave, c);
  });
  return b;
};

describe('creadorCajas', () => {
  it('empieza con tres cajas vacías', () => {
    expect(borradorVacio().cajas).toHaveLength(3);
  });

  it('agrega cajas hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 50; i++) b = agregarCaja(b);
    expect(b.cajas).toHaveLength(MAX_CAJAS);
    const uno = { ...b, cajas: [b.cajas[0]] };
    expect(quitarCaja(uno, uno.cajas[0].clave)).toBe(uno);
    expect(quitarCaja(b, b.cajas[0].clave).cajas).toHaveLength(MAX_CAJAS - 1);
  });

  it('con dos cajas escritas es válido; las vacías se ignoran', () => {
    const b = con({ texto: 'Salta', dibujo: '🐸' }, { dibujo: '🎵' });
    expect(validar(b).hayErrores).toBe(false);
    expect(aCajas(b)).toEqual([{ texto: 'Salta', dibujo: '🐸' }, { texto: '', dibujo: '🎵' }]);
  });

  it('pide al menos 2 cajas; el título solo se exige al guardar', () => {
    expect(validar(con({ texto: 'Una sola' }), { exigirTitulo: false }).general).toMatch(/al menos 2 cajas/);
    expect(validar(con({ texto: 'a' }, { texto: 'b' }), { exigirTitulo: false }).hayErrores).toBe(false);
    expect(validar({ ...con({ texto: 'a' }, { texto: 'b' }), titulo: '' }).titulo).toBeTruthy();
  });

  it('rechaza un dibujo que no es emoji o que trae demasiados', () => {
    const b = con({ texto: 'a', dibujo: 'xyz' }, { texto: 'b', dibujo: '🐸🐱🐶🐭' }, { texto: 'c', dibujo: '🐸🐱' });
    const v = validar(b);
    expect(v.cajas[b.cajas[0].clave].dibujo).toMatch(/1 a 3/);
    expect(v.cajas[b.cajas[1].clave].dibujo).toMatch(/1 a 3/);
    expect(v.cajas[b.cajas[2].clave]).toBeUndefined();
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', cajas: [{ texto: 'Salta' }] });
    expect(b.id).toBe('a1');
    expect(b.cajas[0]).toMatchObject({ texto: 'Salta', dibujo: '' });
  });
});
