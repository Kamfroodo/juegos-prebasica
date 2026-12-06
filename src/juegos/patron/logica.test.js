import { opcionesDe, prepararPatrones, crearRonda, colocar, estaCompleta, libres } from './logica.js';

describe('opcionesDe', () => {
  it('pone la respuesta primero, luego los distractores', () => {
    expect(opcionesDe(['🔴', '🔵', '🔴'], '🔵', ['🟢'])).toEqual(['🔵', '🟢', '🔴']);
  });

  it('sin distractores usa los otros dibujos de la secuencia', () => {
    expect(opcionesDe(['🔴', '🔵', '🔴', '🔵'], '🔴')).toEqual(['🔴', '🔵']);
  });

  it('no repite, ignora la respuesta como distractor y no pasa de 4', () => {
    expect(opcionesDe(['🔴', '🔴', '🔴'], '🔴', ['🔴', '🟢', '🟢', '🟡', '🟠', '🟣'])).toEqual(['🔴', '🟢', '🟡', '🟠']);
  });

  it('devuelve [] si no se puede formar otra opción', () => {
    expect(opcionesDe(['🔴', '🔴', '🔴'], '🔴')).toEqual([]);
  });
});

describe('prepararPatrones', () => {
  const bueno = { secuencia: ['🔴', '🔵', '🔴'], respuesta: '🔵', distractores: [] };

  it('conserva los patrones válidos con sus opciones', () => {
    expect(prepararPatrones([bueno])).toEqual([{ secuencia: ['🔴', '🔵', '🔴'], respuesta: '🔵', opciones: ['🔵', '🔴'] }]);
  });

  it('descarta secuencias cortas o largas, sin respuesta o sin opciones', () => {
    expect(prepararPatrones([
      { ...bueno, secuencia: ['🔴', '🔵'] },
      { ...bueno, secuencia: Array(9).fill('🔴') },
      { ...bueno, respuesta: '' },
      { secuencia: ['🔴', '🔴', '🔴'], respuesta: '🔴' },
      null,
    ])).toEqual([]);
  });
});

describe('ronda', () => {
  const patron = { secuencia: ['🔴', '🔵', '🔴'], respuesta: '🔵', opciones: ['🔵', '🔴', '🟢'] };

  it('crea un banco con todas las opciones y el espacio vacío', () => {
    const r = crearRonda(patron);
    expect(r.banco.map((o) => o.dibujo).sort()).toEqual(['🔴', '🔵', '🟢'].sort());
    expect(estaCompleta(r)).toBe(false);
  });

  it('una opción equivocada no cambia la ronda', () => {
    const r = crearRonda(patron);
    const mala = r.banco.find((o) => o.dibujo === '🟢');
    const res = colocar(r, mala.id);
    expect(res.acierto).toBe(false);
    expect(res.ronda).toBe(r);
  });

  it('la opción correcta completa el patrón', () => {
    const r = crearRonda(patron);
    const buena = r.banco.find((o) => o.dibujo === '🔵');
    const res = colocar(r, buena.id);
    expect(res.acierto).toBe(true);
    expect(estaCompleta(res.ronda)).toBe(true);
    expect(libres(res.ronda)).toHaveLength(2);
  });
});
