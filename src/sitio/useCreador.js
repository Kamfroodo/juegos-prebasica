import { useState } from 'react';

// Estado y acciones comunes de todos los creadores de plantillas: borrador, errores tras el primer intento,
// probar, guardar, editar, eliminar y empezar de nuevo. Cada creador aporta lo propio de su plantilla:
//   almacen        — de crearAlmacen()
//   borradorVacio, desdeActividad, validar — lógica pura del creador
//   datosDelJuego  — (borrador) => objeto con los datos del juego (se guarda y se pasa al juego)
//   juegoId        — id del juego en JUEGOS_DE_PLANTILLA
//   alReiniciar    — (opcional) limpia estado propio del creador al empezar o editar otra actividad
export function useCreador({ almacen, borradorVacio, desdeActividad, validar, datosDelJuego, juegoId, onJugar, alReiniciar }) {
  const [borrador, setBorrador] = useState(borradorVacio);
  const [intento, setIntento] = useState(null); // null | 'guardar' | 'probar': desde ahí se muestran los errores
  const [guardadas, setGuardadas] = useState(() => almacen.cargar());
  const [aviso, setAviso] = useState('');

  const errores = intento ? validar(borrador, { exigirTitulo: intento === 'guardar' }) : null;

  const cambiar = (nuevo) => {
    setBorrador(nuevo);
    setAviso('');
  };

  const reiniciar = (nuevoBorrador, mensaje) => {
    setBorrador(nuevoBorrador);
    setIntento(null);
    alReiniciar?.();
    setAviso(mensaje);
  };

  const probar = () => {
    setIntento('probar');
    if (validar(borrador, { exigirTitulo: false }).hayErrores) return;
    onJugar(juegoId, datosDelJuego(borrador));
  };

  const guardar = () => {
    setIntento('guardar');
    if (validar(borrador, { exigirTitulo: true }).hayErrores) return;
    const res = almacen.guardar({ id: borrador.id, titulo: borrador.titulo, ...datosDelJuego(borrador) });
    if (!res.ok) {
      setAviso('No se pudo guardar en este navegador. Prueba con otra ventana que no sea privada.');
      return;
    }
    setGuardadas(res.lista);
    setBorrador((b) => ({ ...b, id: res.actividad.id }));
    setAviso('Actividad guardada.');
  };

  const nueva = () => reiniciar(borradorVacio(), '');

  const editar = (actividad) => {
    reiniciar(desdeActividad(actividad), `Editando "${actividad.titulo}".`);
    window.scrollTo?.(0, 0);
  };

  const eliminar = (id) => {
    const res = almacen.eliminar(id);
    setGuardadas(res.lista);
    if (borrador.id === id) setBorrador((b) => ({ ...b, id: null }));
    setAviso(res.ok ? 'Actividad eliminada.' : 'No se pudo eliminar en este navegador.');
  };

  // Las actividades guardadas ya traen los datos del juego tal cual.
  const jugarGuardada = (actividad) => {
    const { id, titulo, actualizada, ...datos } = actividad;
    onJugar(juegoId, datos);
  };

  return { borrador, errores, guardadas, aviso, setAviso, cambiar, probar, guardar, nueva, editar, eliminar, jugarGuardada };
}
