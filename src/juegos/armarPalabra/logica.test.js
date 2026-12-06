import { crearRonda, colocar, estaCompleta } from './logica.js';

const idDe = (ronda, letra, n = 0) => ronda.letras.filter((l) => l.letra === letra)[n].id;

describe('armarPalabra: lógica', () => {
  it('crearRonda("mama") tiene las 4 letras de la palabra y casillas vacías', () => {
    const r = crearRonda('mama');
    expect(r.letras.map((l) => l.letra).sort().join('')).toBe('aamm');
    expect(r.casillas).toEqual([null, null, null, null]);
  });

  it('crearRonda deja las letras en un orden distinto al de la palabra', () => {
    for (let i = 0; i < 20; i++) {
      expect(crearRonda('sol').letras.map((l) => l.letra).join('')).not.toBe('sol');
    }
  });

  it('colocar acepta cualquier "a" en una casilla de "a"', () => {
    const r0 = crearRonda('mama');
    const a0 = idDe(r0, 'a', 0);
    const a1 = idDe(r0, 'a', 1);
    const r1 = colocar(r0, a1, 1);
    expect(r1.acierto).toBe(true);
    const r2 = colocar(r1.ronda, a0, 3);
    expect(r2.acierto).toBe(true);
  });

  it('colocar rechaza una letra incorrecta y no cambia la ronda', () => {
    const r0 = crearRonda('sol');
    const res = colocar(r0, idDe(r0, 'l'), 0);
    expect(res.acierto).toBe(false);
    expect(res.ronda).toBe(r0);
  });

  it('colocar rechaza una casilla ocupada', () => {
    const r0 = crearRonda('mama');
    const ok = colocar(r0, idDe(r0, 'm', 0), 0);
    expect(ok.acierto).toBe(true);
    const otra = colocar(ok.ronda, idDe(r0, 'm', 1), 0);
    expect(otra.acierto).toBe(false);
  });

  it('colocar rechaza una letra que ya fue colocada', () => {
    const r0 = crearRonda('mama');
    const a0 = idDe(r0, 'a', 0);
    const ok = colocar(r0, a0, 1);
    expect(colocar(ok.ronda, a0, 3).acierto).toBe(false);
  });

  it('colocar ignora ids o casillas que no existen', () => {
    const r0 = crearRonda('sol');
    expect(colocar(r0, 99, 0).acierto).toBe(false);
    expect(colocar(r0, 0, 7).acierto).toBe(false);
    expect(colocar(r0, 0, -1).acierto).toBe(false);
  });

  it('soporta ñ, tilde y ü', () => {
    for (const palabra of ['ñandú', 'pingüino', 'piña']) {
      let r = crearRonda(palabra);
      [...palabra.normalize('NFC')].forEach((letra, casilla) => {
        const pieza = r.letras.find((l) => l.letra === letra && !r.casillas.includes(l.id));
        const res = colocar(r, pieza.id, casilla);
        expect(res.acierto).toBe(true);
        r = res.ronda;
      });
      expect(estaCompleta(r)).toBe(true);
    }
  });

  it('estaCompleta es falsa al empezar y verdadera al terminar', () => {
    let r = crearRonda('sol');
    expect(estaCompleta(r)).toBe(false);
    [...'sol'].forEach((letra, i) => {
      r = colocar(r, idDe(r, letra), i).ronda;
    });
    expect(estaCompleta(r)).toBe(true);
  });
});
