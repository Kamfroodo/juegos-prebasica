import { prepararGrupos, crearJuego, colocar, sueltas, estaTerminado, piezasDe } from './logica.js';

const DATOS = [
  { nombre: ' Frutas ', dibujo: '🧺', elementos: [{ dibujo: '🍎', nombre: 'manzana' }, { dibujo: '🍌' }] },
  { nombre: 'Animales', elementos: [{ dibujo: '🐶', nombre: 'perro' }] },
];

describe('prepararGrupos', () => {
  it('limpia los textos y completa lo que falta', () => {
    const [frutas, animales] = prepararGrupos(DATOS);
    expect(frutas.nombre).toBe('Frutas');
    expect(frutas.elementos[1]).toEqual({ dibujo: '🍌', nombre: '' });
    expect(animales.dibujo).toBe('');
  });

  it('descarta grupos sin nombre y elementos sin dibujo', () => {
    const grupos = prepararGrupos([
      ...DATOS,
      { nombre: '', elementos: [{ dibujo: '🚗' }] },
      { nombre: 'Vacío', elementos: [{ dibujo: '  ' }] },
      null,
    ]);
    expect(grupos.map((g) => g.nombre)).toEqual(['Frutas', 'Animales']);
  });

  it('con menos de 2 grupos jugables no hay juego', () => {
    expect(prepararGrupos([DATOS[0]])).toEqual([]);
    expect(prepararGrupos([])).toEqual([]);
  });
});

describe('juego', () => {
  const estado = () => crearJuego(prepararGrupos(DATOS), () => 0.5);

  it('ofrece todas las piezas y cada una sabe su grupo', () => {
    const e = estado();
    expect(e.piezas).toHaveLength(3);
    expect(sueltas(e)).toHaveLength(3);
    expect(e.piezas.find((p) => p.dibujo === '🐶').grupo).toBe(1);
  });

  it('una pieza en su grupo se coloca; en otro grupo no cambia nada', () => {
    const e = estado();
    const manzana = e.piezas.find((p) => p.dibujo === '🍎').id;
    const mala = colocar(e, manzana, 1);
    expect(mala.acierto).toBe(false);
    expect(mala.estado).toBe(e);
    const buena = colocar(e, manzana, 0);
    expect(buena.acierto).toBe(true);
    expect(piezasDe(buena.estado, 0).map((p) => p.dibujo)).toEqual(['🍎']);
    expect(sueltas(buena.estado)).not.toContain(manzana);
  });

  it('no se puede colocar dos veces la misma pieza ni una pieza que no existe', () => {
    const e = estado();
    const manzana = e.piezas[0].id;
    const { estado: e2 } = colocar(e, manzana, 0);
    expect(colocar(e2, manzana, 0).acierto).toBe(false);
    expect(colocar(e, 'no-existe', 0).acierto).toBe(false);
  });

  it('termina cuando todas las piezas están en su grupo', () => {
    let e = estado();
    expect(estaTerminado(e)).toBe(false);
    for (const p of e.piezas) e = colocar(e, p.id, p.grupo).estado;
    expect(estaTerminado(e)).toBe(true);
  });
});
