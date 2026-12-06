import { barajar } from '../../lib/barajar.js';

// Crea el estado de una ronda: los objetos sueltos (mezclados) y las cajas vacías.
export function crearAgrupar(ronda, azar = Math.random) {
  const objetos = [];
  let id = 0;
  for (const caja of ronda.cajas) {
    for (let i = 0; i < caja.cantidad; i++) objetos.push({ id: id++, dibujo: caja.dibujo });
  }
  return {
    objetos: barajar(objetos, azar),
    cajas: ronda.cajas.map((c) => ({ dibujo: c.dibujo, contenido: [] })),
  };
}

// Mete un objeto en una caja. Acierta si el dibujo coincide y el objeto no estaba en ninguna caja.
// Si no acierta devuelve el mismo estado.
export function meter(estado, objetoId, cajaIndex) {
  const objeto = estado.objetos.find((o) => o.id === objetoId);
  const caja = estado.cajas[cajaIndex];
  if (!objeto || !caja) return { estado, acierto: false };
  const yaPuesto = estado.cajas.some((c) => c.contenido.includes(objetoId));
  if (yaPuesto || objeto.dibujo !== caja.dibujo) return { estado, acierto: false };

  const cajas = estado.cajas.map((c, i) =>
    i === cajaIndex ? { ...c, contenido: [...c.contenido, objetoId] } : c,
  );
  return { estado: { ...estado, cajas }, acierto: true };
}

export function cuentas(estado) {
  return estado.cajas.map((c) => c.contenido.length);
}

export function estaTerminado(estado) {
  return cuentas(estado).reduce((a, b) => a + b, 0) === estado.objetos.length;
}
