import { MAX_ORACIONES, borradorVacio, desdeActividad, agregarOracion, quitarOracion, cambiarOracion, validar, aOraciones } from './creadorOracion.js';

const con = (...textos) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  textos.forEach((t, i) => {
    if (!b.oraciones[i]) b = agregarOracion(b);
    b = cambiarOracion(b, b.oraciones[i].clave, t);
  });
  return b;
};

describe('creadorOracion', () => {
  it('empieza con dos oraciones vacías', () => {
    expect(borradorVacio().oraciones).toHaveLength(2);
  });

  it('agrega oraciones hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 20; i++) b = agregarOracion(b);
    expect(b.oraciones).toHaveLength(MAX_ORACIONES);
    const uno = { ...b, oraciones: [b.oraciones[0]] };
    expect(quitarOracion(uno, uno.oraciones[0].clave)).toBe(uno);
  });

  it('una oración válida pasa y se guarda con los espacios limpios; las vacías se ignoran', () => {
    const b = con('  El   gato duerme ');
    expect(validar(b).hayErrores).toBe(false);
    expect(aOraciones(b)).toEqual([{ texto: 'El gato duerme' }]);
  });

  it('pide al menos una oración; el título solo se exige al guardar', () => {
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos una oración/);
    expect(validar({ ...con('Hola mundo'), titulo: '' }).titulo).toBeTruthy();
    expect(validar({ ...con('Hola mundo'), titulo: '' }, { exigirTitulo: false }).hayErrores).toBe(false);
  });

  it('rechaza una sola palabra, demasiadas palabras y textos muy largos', () => {
    const b = con('Hola', 'uno dos tres cuatro cinco seis siete ocho nueve', `${'a'.repeat(50)} ${'b'.repeat(40)}`);
    const v = validar(b);
    expect(v.oraciones[b.oraciones[0].clave]).toMatch(/al menos 2 palabras/);
    expect(v.oraciones[b.oraciones[1].clave]).toMatch(/máximo 8 palabras \(ahora tiene 9\)/);
    expect(v.oraciones[b.oraciones[2].clave]).toMatch(/muy larga/);
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', oraciones: [{ texto: 'Hola mundo' }] });
    expect(b.id).toBe('a1');
    expect(b.oraciones[0].texto).toBe('Hola mundo');
  });
});
