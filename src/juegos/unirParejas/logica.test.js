import { crearRonda, estadoVacio, colocar, quitar, enviar, incorrectas, rondaCompleta, imagenesLibres, formatearTiempo } from './logica.js';

const items = [
  { id: 'a', dibujo: '🅰️' },
  { id: 'b', dibujo: '🅱️' },
  { id: 'c', dibujo: '🅾️' },
];

describe('unirParejas: lógica', () => {
  it('crearRonda reparte los mismos ids en el banco y en las casillas, en distinto orden', () => {
    const r = crearRonda(items);
    expect([...r.banco].sort()).toEqual(['a', 'b', 'c']);
    expect([...r.casillas].sort()).toEqual(['a', 'b', 'c']);
    expect(r.casillas).not.toEqual(r.banco);
  });

  it('colocar pone la imagen en la casilla y la saca de las libres', () => {
    const r = crearRonda(items);
    const e = colocar(estadoVacio(), 'a', 'b');
    expect(e.colocadas).toEqual({ b: 'a' });
    expect(imagenesLibres(e, r)).not.toContain('a');
  });

  it('colocar no hace nada si la casilla está ocupada o la imagen ya está puesta', () => {
    const e = colocar(estadoVacio(), 'a', 'b');
    expect(colocar(e, 'c', 'b')).toBe(e);
    expect(colocar(e, 'a', 'c')).toBe(e);
  });

  it('quitar devuelve la imagen al banco', () => {
    const e = quitar(colocar(estadoVacio(), 'a', 'b'), 'b');
    expect(e.colocadas).toEqual({});
  });

  it('enviar bloquea las correctas y marca las incorrectas', () => {
    let e = estadoVacio();
    e = colocar(e, 'a', 'a');
    e = colocar(e, 'b', 'c');
    e = enviar(e);
    expect(e.bloqueadas).toEqual(['a']);
    expect(incorrectas(e)).toEqual(['c']);
    expect(e.revisado).toBe(true);
  });

  it('una casilla correcta no se puede vaciar, una incorrecta sí', () => {
    let e = enviar(colocar(colocar(estadoVacio(), 'a', 'a'), 'b', 'c'));
    expect(quitar(e, 'a')).toBe(e);
    e = quitar(e, 'c');
    expect(e.colocadas).toEqual({ a: 'a' });
    expect(e.revisado).toBe(false);
  });

  it('rondaCompleta solo cuando todas las casillas están bloqueadas', () => {
    const r = crearRonda(items);
    let e = estadoVacio();
    for (const id of ['a', 'b']) e = colocar(e, id, id);
    expect(rondaCompleta(enviar(e), r)).toBe(false);
    e = colocar(e, 'c', 'c');
    expect(rondaCompleta(enviar(e), r)).toBe(true);
  });

  it('formatearTiempo muestra minutos y segundos', () => {
    expect(formatearTiempo(0)).toBe('0:00');
    expect(formatearTiempo(59)).toBe('0:59');
    expect(formatearTiempo(75)).toBe('1:15');
  });
});
