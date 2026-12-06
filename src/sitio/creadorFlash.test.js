import {
  borradorVacio, desdeActividad, cambiarTitulo, agregarTarjeta, quitarTarjeta, cambiarTarjeta,
  validar, aTarjetas, MAX_TARJETAS,
} from './creadorFlash.js';

const conTarjeta = (cambios, titulo = 'Repaso') => {
  const b = cambiarTitulo(borradorVacio(), titulo);
  return cambiarTarjeta(b, b.tarjetas[0].clave, cambios);
};

describe('creador de tarjetas flash', () => {
  it('empieza con dos tarjetas vacías', () => {
    expect(borradorVacio().tarjetas).toHaveLength(2);
  });

  it('agrega hasta el máximo y siempre deja una tarjeta', () => {
    let b = borradorVacio();
    for (let i = 0; i < MAX_TARJETAS + 3; i++) b = agregarTarjeta(b);
    expect(b.tarjetas).toHaveLength(MAX_TARJETAS);
    let c = borradorVacio();
    c = quitarTarjeta(c, c.tarjetas[0].clave);
    c = quitarTarjeta(c, c.tarjetas[0].clave);
    expect(c.tarjetas).toHaveLength(1);
  });

  it('ignora las tarjetas vacías, pero exige al menos una', () => {
    expect(validar(borradorVacio()).general).toMatch(/al menos una tarjeta/);
    const ok = validar(conTarjeta({ frente: 'Gato', reverso: 'miau' }));
    expect(ok.hayErrores).toBe(false);
  });

  it('pide frente y reverso cuando la tarjeta está a medias', () => {
    const b = conTarjeta({ frente: 'Gato' });
    const e = validar(b);
    expect(e.tarjetas[b.tarjetas[0].clave].reverso).toMatch(/reverso/);
    expect(e.tarjetas[b.tarjetas[0].clave].frente).toBeUndefined();
  });

  it('el dibujo son de 1 a 5 emojis', () => {
    const b = conTarjeta({ frente: 'a', reverso: 'b', dibujoFrente: 'hola', dibujoReverso: '🐱' });
    const e = validar(b).tarjetas[b.tarjetas[0].clave];
    expect(e.dibujoFrente).toMatch(/emoji/);
    expect(e.dibujoReverso).toBeUndefined();
    const varios = conTarjeta({ frente: 'a', reverso: 'b', dibujoFrente: '🧑 ✨ 💼 🦅 🦉' });
    expect(validar(varios).hayErrores).toBe(false);
    expect(aTarjetas(varios)[0].dibujoFrente).toBe('🧑✨💼🦅🦉');
    const demasiados = conTarjeta({ frente: 'a', reverso: 'b', dibujoFrente: '🐱🐶🐭🐹🐰🦊' });
    expect(validar(demasiados).tarjetas[demasiados.tarjetas[0].clave].dibujoFrente).toMatch(/1 a 5/);
  });

  it('el título solo se exige al guardar', () => {
    const b = conTarjeta({ frente: 'a', reverso: 'b' }, '');
    expect(validar(b, { exigirTitulo: false }).hayErrores).toBe(false);
    expect(validar(b, { exigirTitulo: true }).titulo).toBeTruthy();
  });

  it('convierte a tarjetas del juego y vuelve a armar el borrador', () => {
    const b = conTarjeta({ frente: ' Gato ', reverso: ' miau ', dibujoFrente: '🐱' });
    const t = aTarjetas(b);
    expect(t).toEqual([{ frente: 'Gato', dibujoFrente: '🐱', reverso: 'miau', dibujoReverso: '' }]);
    const de = desdeActividad({ id: 'x', titulo: 'T', tarjetas: t });
    expect(de.id).toBe('x');
    expect(aTarjetas(de)).toEqual(t);
  });
});
