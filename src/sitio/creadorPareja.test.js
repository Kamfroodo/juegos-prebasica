import {
  MAX_PAREJAS,
  borradorVacio,
  desdeActividad,
  agregarPareja,
  quitarPareja,
  cambiarPareja,
  validar,
  aParejas,
} from './creadorPareja.js';

const con = (...parejas) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  parejas.forEach((p, i) => {
    if (!b.parejas[i]) b = agregarPareja(b);
    b = cambiarPareja(b, b.parejas[i].clave, p);
  });
  return b;
};
const dos = () => con({ pista: 'Gato', respuesta: 'Miau' }, { dibujoPista: '🐮', dibujoRespuesta: '🥛' });

describe('creadorPareja', () => {
  it('empieza con tres parejas vacías', () => {
    expect(borradorVacio().parejas).toHaveLength(3);
  });

  it('agrega parejas hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 20; i++) b = agregarPareja(b);
    expect(b.parejas).toHaveLength(MAX_PAREJAS);
    const uno = { ...b, parejas: [b.parejas[0]] };
    expect(quitarPareja(uno, uno.parejas[0].clave)).toBe(uno);
    expect(quitarPareja(b, b.parejas[0].clave).parejas).toHaveLength(MAX_PAREJAS - 1);
  });

  it('con dos parejas completas es válido; admite lados con solo dibujo', () => {
    const b = dos();
    expect(validar(b).hayErrores).toBe(false);
    expect(aParejas(b)).toEqual([
      { pista: 'Gato', dibujoPista: '', respuesta: 'Miau', dibujoRespuesta: '' },
      { pista: '', dibujoPista: '🐮', respuesta: '', dibujoRespuesta: '🥛' },
    ]);
  });

  it('pide al menos 2 parejas; el título solo se exige al guardar', () => {
    expect(validar(con({ pista: 'a', respuesta: 'b' }), { exigirTitulo: false }).general).toMatch(/al menos 2 parejas/);
    expect(validar(dos(), { exigirTitulo: false }).hayErrores).toBe(false);
    expect(validar({ ...dos(), titulo: '' }).titulo).toBeTruthy();
  });

  it('marca el lado al que le falta contenido', () => {
    const b = con({ pista: 'Gato' }, { respuesta: 'Leche' }, { pista: 'a', respuesta: 'b' });
    const v = validar(b);
    expect(v.parejas[b.parejas[0].clave].respuesta).toMatch(/Falta la respuesta/);
    expect(v.parejas[b.parejas[1].clave].pista).toMatch(/Falta la pista/);
    expect(v.parejas[b.parejas[2].clave]).toBeUndefined();
  });

  it('rechaza respuestas repetidas y dibujos que no son emoji', () => {
    const b = con({ pista: 'a', respuesta: 'Miau' }, { pista: 'b', respuesta: ' miau ' }, { pista: 'c', respuesta: 'd', dibujoPista: 'xyz' });
    const v = validar(b);
    expect(v.parejas[b.parejas[1].clave].respuesta).toMatch(/ya está/);
    expect(v.parejas[b.parejas[2].clave].dibujoPista).toMatch(/1 a 3/);
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', parejas: [{ pista: 'Gato', respuesta: 'Miau' }] });
    expect(b.id).toBe('a1');
    expect(b.parejas[0]).toMatchObject({ pista: 'Gato', dibujoPista: '', respuesta: 'Miau', dibujoRespuesta: '' });
  });
});
