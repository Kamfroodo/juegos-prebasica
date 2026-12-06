import { tarjetaValida, prepararTarjetas, mezclarTarjetas, estadoInicial, darVuelta, mover } from './logica.js';

describe('lógica de tarjetas flash', () => {
  it('una tarjeta necesita frente y reverso con texto', () => {
    expect(tarjetaValida({ frente: 'a', reverso: 'b' })).toBe(true);
    expect(tarjetaValida({ frente: ' ', reverso: 'b' })).toBe(false);
    expect(tarjetaValida({ frente: 'a' })).toBe(false);
    expect(tarjetaValida(null)).toBe(false);
  });

  it('prepara las tarjetas: omite las malas y limpia los textos', () => {
    const r = prepararTarjetas([{ frente: ' Gato ', reverso: ' miau ', dibujoFrente: '🐱 ' }, { frente: '', reverso: 'x' }]);
    expect(r).toEqual([{ frente: 'Gato', reverso: 'miau', dibujoFrente: '🐱', dibujoReverso: '' }]);
  });

  it('mezclar conserva las mismas tarjetas', () => {
    const t = prepararTarjetas([1, 2, 3, 4].map((n) => ({ frente: `f${n}`, reverso: `r${n}` })));
    expect(mezclarTarjetas(t).map((x) => x.frente).sort()).toEqual(['f1', 'f2', 'f3', 'f4']);
  });

  it('dar vuelta alterna el lado; moverse vuelve al frente y da la vuelta al llegar al final', () => {
    let e = darVuelta(estadoInicial());
    expect(e.vuelta).toBe(true);
    e = mover(e, 1, 3);
    expect(e).toEqual({ indice: 1, vuelta: false });
    expect(mover({ indice: 2, vuelta: false }, 1, 3).indice).toBe(0);
    expect(mover({ indice: 0, vuelta: false }, -1, 3).indice).toBe(2);
  });
});
