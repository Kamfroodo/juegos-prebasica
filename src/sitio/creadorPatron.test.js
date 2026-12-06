import {
  borradorVacio, cambiarPatron, cambiarTitulo, agregarPatron, quitarPatron,
  validar, aPatrones, desdeActividad, dibujosDe, opcionesDelPatron, MAX_PATRONES,
} from './creadorPatron.js';

const lleno = () => {
  let b = borradorVacio();
  b = cambiarTitulo(b, 'Colores');
  b = cambiarPatron(b, b.patrones[0].clave, { secuencia: '🔴🔵🔴🔵🔴', respuesta: '🔵', distractores: '🟢' });
  return b;
};

describe('creadorPatron', () => {
  it('dibujosDe separa emojis e ignora espacios', () => {
    expect(dibujosDe('🔴 🔵❤️')).toEqual(['🔴', '🔵', '❤️']);
  });

  it('las filas totalmente vacías se ignoran', () => {
    const b = lleno();
    expect(validar(b).hayErrores).toBe(false);
    expect(aPatrones(b)).toEqual([{ secuencia: ['🔴', '🔵', '🔴', '🔵', '🔴'], respuesta: '🔵', distractores: ['🟢'] }]);
  });

  it('sin ningún patrón da error general', () => {
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos un patrón/);
  });

  it('exige título solo al guardar', () => {
    const b = cambiarTitulo(lleno(), '');
    expect(validar(b).hayErrores).toBe(true);
    expect(validar(b, { exigirTitulo: false }).hayErrores).toBe(false);
  });

  it('valida secuencia corta, texto que no es emoji y respuesta doble', () => {
    const b0 = borradorVacio();
    const k = b0.patrones[0].clave;
    const b = cambiarPatron(b0, k, { secuencia: '🔴🔵', respuesta: '🔴🔵' });
    const e = validar(b, { exigirTitulo: false }).patrones[k];
    expect(e.secuencia).toBeTruthy();
    expect(e.respuesta).toBeTruthy();
    const c = cambiarPatron(b0, k, { secuencia: 'abc', respuesta: '🔴' });
    expect(validar(c, { exigirTitulo: false }).patrones[k].secuencia).toBeTruthy();
  });

  it('pide un dibujo equivocado si no hay otras opciones', () => {
    const b0 = borradorVacio();
    const k = b0.patrones[0].clave;
    const b = cambiarPatron(b0, k, { secuencia: '🔴🔴🔴', respuesta: '🔴' });
    expect(validar(b, { exigirTitulo: false }).patrones[k].distractores).toMatch(/al menos un dibujo equivocado/);
  });

  it('agrega, quita y respeta los límites', () => {
    let b = borradorVacio();
    for (let i = 0; i < 20; i++) b = agregarPatron(b);
    expect(b.patrones).toHaveLength(MAX_PATRONES);
    while (b.patrones.length > 1) b = quitarPatron(b, b.patrones[0].clave);
    expect(quitarPatron(b, b.patrones[0].clave).patrones).toHaveLength(1);
  });

  it('desdeActividad reconstruye el borrador y opcionesDelPatron da la vista previa', () => {
    const b = desdeActividad({ id: 'x', titulo: 'T', patrones: aPatrones(lleno()) });
    expect(b.titulo).toBe('T');
    expect(b.patrones[0].secuencia).toBe('🔴🔵🔴🔵🔴');
    expect(opcionesDelPatron(b.patrones[0])).toEqual(['🔵', '🟢', '🔴']);
  });
});
