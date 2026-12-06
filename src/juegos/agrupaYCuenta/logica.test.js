import { crearAgrupar, meter, cuentas, estaTerminado } from './logica.js';

const ronda = {
  cajas: [
    { dibujo: '🍎', cantidad: 3 },
    { dibujo: '🐟', cantidad: 2 },
  ],
};

const cajaDe = (o) => ronda.cajas.findIndex((c) => c.dibujo === o.dibujo);

describe('agrupaYCuenta: lógica', () => {
  it('crearAgrupar genera tantos objetos como la suma de cantidades', () => {
    const e = crearAgrupar(ronda);
    expect(e.objetos).toHaveLength(5);
    expect(e.cajas).toHaveLength(2);
    expect(e.cajas[0].contenido).toEqual([]);
    expect(new Set(e.objetos.map((o) => o.id)).size).toBe(5);
  });

  it('meter acepta el objeto en su caja y lo rechaza en la otra', () => {
    const e = crearAgrupar(ronda);
    const manzana = e.objetos.find((o) => o.dibujo === '🍎');
    const bien = meter(e, manzana.id, 0);
    expect(bien.acierto).toBe(true);
    const mal = meter(e, manzana.id, 1);
    expect(mal.acierto).toBe(false);
    expect(mal.estado).toBe(e);
  });

  it('meter no permite colocar dos veces el mismo objeto', () => {
    const e = crearAgrupar(ronda);
    const manzana = e.objetos.find((o) => o.dibujo === '🍎');
    const una = meter(e, manzana.id, 0);
    expect(meter(una.estado, manzana.id, 0).acierto).toBe(false);
  });

  it('meter ignora ids o cajas que no existen', () => {
    const e = crearAgrupar(ronda);
    expect(meter(e, 99, 0).acierto).toBe(false);
    expect(meter(e, e.objetos[0].id, 9).acierto).toBe(false);
  });

  it('cuentas y estaTerminado: solo termina al colocar todos', () => {
    let e = crearAgrupar(ronda);
    const ids = e.objetos.map((o) => o);
    ids.slice(0, -1).forEach((o) => {
      e = meter(e, o.id, cajaDe(o)).estado;
    });
    expect(estaTerminado(e)).toBe(false);
    const ultimo = ids[ids.length - 1];
    e = meter(e, ultimo.id, cajaDe(ultimo)).estado;
    expect(estaTerminado(e)).toBe(true);
    expect(cuentas(e)).toEqual([3, 2]);
  });
});
