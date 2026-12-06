import { palabrasDe, prepararOraciones, crearOracion, colocar, quitar, libres, completa, equivocados, oracionCompleta } from './logica.js';

const ORACION = { palabras: ['El', 'gato', 'duerme'] };
const nueva = () => crearOracion(ORACION, () => 0.5);
const id = (e, palabra) => e.piezas.find((p) => p.palabra === palabra).id;

describe('prepararOraciones', () => {
  it('separa las palabras y limpia los espacios', () => {
    expect(palabrasDe('  El   gato  duerme ')).toEqual(['El', 'gato', 'duerme']);
    expect(prepararOraciones([{ texto: 'El gato duerme.' }])[0].palabras).toEqual(['El', 'gato', 'duerme.']);
  });

  it('descarta las de menos de 2 o más de 8 palabras y los datos inválidos', () => {
    const nueve = 'a b c d e f g h i';
    expect(prepararOraciones([{ texto: 'Hola' }, { texto: nueve }, { texto: '' }, { texto: 5 }, null, { texto: 'Hola mundo' }])).toHaveLength(1);
  });
});

describe('partida', () => {
  it('empieza con las palabras revueltas y todos los lugares vacíos', () => {
    const e = nueva();
    expect(e.lugares).toEqual([null, null, null]);
    expect(libres(e)).toHaveLength(3);
    expect(libres(e).map((x) => e.piezas.find((p) => p.id === x).palabra)).not.toEqual(['El', 'gato', 'duerme']);
  });

  it('colocar llena un lugar libre; uno ocupado o una palabra ya puesta no cambian nada', () => {
    const e = nueva();
    const e1 = colocar(e, id(e, 'gato'), 0);
    expect(e1.lugares[0]).toBe(id(e, 'gato'));
    expect(colocar(e1, id(e, 'El'), 0)).toBe(e1);
    expect(colocar(e1, id(e, 'gato'), 1)).toBe(e1);
    expect(colocar(e1, 'no-existe', 1)).toBe(e1);
    expect(e1.revisado).toBe(false);
  });

  it('al llenar todo en orden correcto la oración queda completa', () => {
    let e = nueva();
    ['El', 'gato', 'duerme'].forEach((w, i) => { e = colocar(e, id(e, w), i); });
    expect(completa(e)).toBe(true);
    expect(oracionCompleta(e)).toBe('El gato duerme');
  });

  it('al llenar todo con errores fija las correctas y marca las equivocadas', () => {
    let e = nueva();
    e = colocar(e, id(e, 'El'), 0);
    e = colocar(e, id(e, 'duerme'), 1);
    e = colocar(e, id(e, 'gato'), 2);
    expect(e.revisado).toBe(true);
    expect(e.fijas).toEqual([0]);
    expect(equivocados(e)).toEqual([1, 2]);
    expect(completa(e)).toBe(false);
  });

  it('las equivocadas se pueden quitar y volver a colocar; las fijas no', () => {
    let e = nueva();
    e = colocar(e, id(e, 'El'), 0);
    e = colocar(e, id(e, 'duerme'), 1);
    e = colocar(e, id(e, 'gato'), 2);
    expect(quitar(e, 0)).toBe(e);
    e = quitar(e, 1);
    e = quitar(e, 2);
    expect(e.lugares).toEqual([id(e, 'El'), null, null]);
    expect(e.revisado).toBe(false);
    e = colocar(e, id(e, 'gato'), 1);
    e = colocar(e, id(e, 'duerme'), 2);
    expect(completa(e)).toBe(true);
  });

  it('quitar de un lugar vacío no cambia nada', () => {
    const e = nueva();
    expect(quitar(e, 1)).toBe(e);
  });

  it('con palabras repetidas, cualquiera de las dos sirve en su lugar', () => {
    let e = crearOracion({ palabras: ['mi', 'mamá', 'mi'] }, () => 0.5);
    const mis = e.piezas.filter((p) => p.palabra === 'mi').map((p) => p.id);
    e = colocar(e, mis[1], 0);
    e = colocar(e, id(e, 'mamá'), 1);
    e = colocar(e, mis[0], 2);
    expect(completa(e)).toBe(true);
  });
});
