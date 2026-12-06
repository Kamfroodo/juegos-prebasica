import {
  borradorVacio, desdeActividad, cambiarTitulo, agregarFila, quitarFila, cambiarFila,
  agregarRonda, quitarRonda, validar, aRondas, MAX_POR_RONDA,
} from './creadorUnir.js';
import { esEmoji } from './emoji.js';

// Borrador con las dos primeras filas de la ronda 1 escritas.
const conPares = (pares, titulo = 'Animales') => {
  let b = cambiarTitulo(borradorVacio(), titulo);
  pares.forEach(([dibujo, nombre], k) => {
    if (!b.rondas[0].filas[k]) b = agregarFila(b, 0);
    b = cambiarFila(b, 0, b.rondas[0].filas[k].clave, { dibujo, nombre });
  });
  return b;
};

describe('esEmoji', () => {
  it('acepta un dibujo, también los compuestos', () => {
    for (const e of ['🐱', '✈️', '👍🏽', '🧑‍🏫', '🏳️‍🌈']) expect(esEmoji(e), e).toBe(true);
  });
  it('rechaza vacío, letras, números y más de un dibujo', () => {
    for (const t of ['', '  ', 'a', 'gato', '1', '🐱🐶', '🐱a', '!']) expect(esEmoji(t), JSON.stringify(t)).toBe(false);
  });
});

describe('manipular el borrador', () => {
  it('empieza con una ronda de 2 filas vacías', () => {
    const b = borradorVacio();
    expect(b.rondas).toHaveLength(1);
    expect(b.rondas[0].filas).toHaveLength(2);
  });
  it('agregarFila respeta el máximo y no modifica el original', () => {
    let b = borradorVacio();
    const original = b;
    while (b.rondas[0].filas.length < MAX_POR_RONDA) b = agregarFila(b, 0);
    expect(agregarFila(b, 0)).toBe(b);
    expect(original.rondas[0].filas).toHaveLength(2);
  });
  it('quitarFila quita solo esa fila', () => {
    const b = borradorVacio();
    const [a, c] = b.rondas[0].filas;
    expect(quitarFila(b, 0, a.clave).rondas[0].filas).toEqual([c]);
  });
  it('agregarRonda y quitarRonda; siempre queda una', () => {
    let b = agregarRonda(borradorVacio());
    expect(b.rondas).toHaveLength(2);
    b = quitarRonda(b, 0);
    expect(b.rondas).toHaveLength(1);
    expect(quitarRonda(b, 0)).toBe(b);
  });
});

describe('validar', () => {
  it('un borrador correcto no tiene errores', () => {
    expect(validar(conPares([['🐱', 'gato'], ['🐶', 'perro']])).hayErrores).toBe(false);
  });
  it('exige el título solo si se pide', () => {
    const b = conPares([['🐱', 'gato'], ['🐶', 'perro']], ' ');
    expect(validar(b).titulo).toBeTruthy();
    expect(validar(b, { exigirTitulo: false }).hayErrores).toBe(false);
  });
  it('pide al menos 2 dibujos por ronda e ignora las filas vacías', () => {
    const b = conPares([['🐱', 'gato']]);
    expect(validar(b).rondas[0]).toMatch(/al menos 2/);
    expect(validar(borradorVacio(), { exigirTitulo: false }).rondas[0]).toBeTruthy();
  });
  it('marca el campo que falta en una fila a medias', () => {
    const b = conPares([['🐱', ''], ['', 'perro']]);
    const [f1, f2] = b.rondas[0].filas;
    const v = validar(b);
    expect(v.filas[f1.clave].nombre).toBe('Falta el nombre.');
    expect(v.filas[f2.clave].dibujo).toBe('Falta el dibujo.');
  });
  it('rechaza texto que no es un dibujo', () => {
    const b = conPares([['abc', 'gato'], ['🐶', 'perro']]);
    expect(validar(b).filas[b.rondas[0].filas[0].clave].dibujo).toMatch(/emoji/);
  });
  it('rechaza nombres repetidos (sin importar mayúsculas) y dibujos repetidos en la ronda', () => {
    const b = conPares([['🐱', 'Gato'], ['🐶', ' gato '], ['🐱', 'otro']]);
    const [, f2, f3] = b.rondas[0].filas;
    const v = validar(b);
    expect(v.filas[f2.clave].nombre).toMatch(/ya está/);
    expect(v.filas[f3.clave].dibujo).toMatch(/ya está/);
  });
  it('el mismo nombre en rondas distintas está permitido', () => {
    let b = agregarRonda(conPares([['🐱', 'gato'], ['🐶', 'perro']]));
    const [x, y] = b.rondas[1].filas;
    b = cambiarFila(cambiarFila(b, 1, x.clave, { dibujo: '🐱', nombre: 'gato' }), 1, y.clave, { dibujo: '🐮', nombre: 'vaca' });
    expect(validar(b).hayErrores).toBe(false);
  });
});

describe('aRondas y desdeActividad', () => {
  it('convierte a rondas del juego: id en minúsculas, sin espacios sobrantes y sin filas vacías', () => {
    const b = agregarFila(conPares([['🐱', ' Gato '], ['🐶', 'perro']]), 0);
    expect(aRondas(b)).toEqual([{ items: [{ id: 'gato', dibujo: '🐱' }, { id: 'perro', dibujo: '🐶' }] }]);
  });
  it('desdeActividad recupera el borrador para editarlo', () => {
    const act = { id: 'x1', titulo: 'Mi juego', rondas: [{ items: [{ id: 'gato', dibujo: '🐱' }, { id: 'perro', dibujo: '🐶' }] }] };
    const b = desdeActividad(act);
    expect(b.id).toBe('x1');
    expect(b.titulo).toBe('Mi juego');
    expect(aRondas(b)).toEqual(act.rondas);
  });
});
