import { MAX_ITEMS, borradorVacio, desdeActividad, agregarItem, quitarItem, cambiarItem, validar, aPalabras } from './creadorLetras.js';

const con = (...items) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  items.forEach((it, i) => {
    if (!b.palabras[i]) b = agregarItem(b);
    b = cambiarItem(b, b.palabras[i].clave, it);
  });
  return b;
};

describe('creadorLetras', () => {
  it('empieza con tres filas vacías', () => {
    expect(borradorVacio().palabras).toHaveLength(3);
  });

  it('agrega filas hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 30; i++) b = agregarItem(b);
    expect(b.palabras).toHaveLength(MAX_ITEMS);
    const uno = { ...b, palabras: [b.palabras[0]] };
    expect(quitarItem(uno, uno.palabras[0].clave)).toBe(uno);
    expect(quitarItem(b, b.palabras[0].clave).palabras).toHaveLength(MAX_ITEMS - 1);
  });

  it('palabras y frases válidas pasan, con los espacios limpios; las filas vacías se ignoran', () => {
    const b = con({ palabra: 'gato', dibujo: '🐱' }, { palabra: '  el   sol ' }, { palabra: 'piña' }, { palabra: 'ñandú' });
    expect(validar(b).hayErrores).toBe(false);
    expect(aPalabras(b)).toEqual([
      { palabra: 'gato', dibujo: '🐱' },
      { palabra: 'el sol', dibujo: '' },
      { palabra: 'piña', dibujo: '' },
      { palabra: 'ñandú', dibujo: '' },
    ]);
  });

  it('pide al menos una palabra; el título solo se exige al guardar', () => {
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos una palabra/);
    expect(validar({ ...con({ palabra: 'sol' }), titulo: '' }).titulo).toBeTruthy();
    expect(validar({ ...con({ palabra: 'sol' }), titulo: '' }, { exigirTitulo: false }).hayErrores).toBe(false);
  });

  it('rechaza números, signos, una sola letra y textos con demasiadas letras', () => {
    const b = con({ palabra: 'a1b' }, { palabra: '¿qué?' }, { palabra: 'a' }, { palabra: 'abecedario mucho largo' });
    const v = validar(b);
    expect(v.palabras[b.palabras[0].clave].palabra).toMatch(/solo letras/);
    expect(v.palabras[b.palabras[1].clave].palabra).toMatch(/solo letras/);
    expect(v.palabras[b.palabras[2].clave].palabra).toMatch(/al menos 2 letras/);
    expect(v.palabras[b.palabras[3].clave].palabra).toMatch(/máximo 14 letras/);
  });

  it('los espacios no cuentan como letras al medir el largo', () => {
    expect(validar(con({ palabra: 'uno dos tres sol' })).hayErrores).toBe(false); // 13 letras y 16 caracteres
  });

  it('rechaza un dibujo que no es emoji; una fila solo con dibujo pide la palabra', () => {
    const b = con({ palabra: 'sol', dibujo: 'xyz' }, { dibujo: '🌙' });
    const v = validar(b);
    expect(v.palabras[b.palabras[0].clave].dibujo).toMatch(/1 a 3/);
    expect(v.palabras[b.palabras[1].clave].palabra).toMatch(/Escribe la palabra/);
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', palabras: [{ palabra: 'sol' }] });
    expect(b.id).toBe('a1');
    expect(b.palabras[0]).toMatchObject({ palabra: 'sol', dibujo: '' });
  });
});
