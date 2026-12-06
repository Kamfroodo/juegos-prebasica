import { useState } from 'react';
import { PALETA } from './paletaEmojis.js';
import { cargarActividades, guardarActividad, eliminarActividad } from './almacen.js';
import {
  MAX_POR_RONDA,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarFila,
  quitarFila,
  cambiarFila,
  agregarRonda,
  quitarRonda,
  validar,
  aRondas,
} from './creadorUnir.js';

// Creador del juego para unir: la docente escribe pares de dibujo + nombre, por rondas.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorUnir({ onIr, onJugar }) {
  const [borrador, setBorrador] = useState(borradorVacio);
  const [intento, setIntento] = useState(null); // null | 'guardar' | 'probar': desde ahí se muestran los errores
  const [activa, setActiva] = useState(null); // fila donde se pone el dibujo de la paleta: { r, clave }
  const [guardadas, setGuardadas] = useState(() => cargarActividades());
  const [aviso, setAviso] = useState('');
  const [confirmando, setConfirmando] = useState(null);

  const errores = intento ? validar(borrador, { exigirTitulo: intento === 'guardar' }) : null;
  const cambiar = (nuevo) => {
    setBorrador(nuevo);
    setAviso('');
  };

  // Fila que recibe el dibujo de la paleta: la última donde se escribió o, si no hay, la primera sin dibujo.
  const objetivo = () => {
    const existe = (t) => t && borrador.rondas[t.r]?.filas.some((f) => f.clave === t.clave);
    if (existe(activa)) return activa;
    for (let r = 0; r < borrador.rondas.length; r++) {
      const fila = borrador.rondas[r].filas.find((f) => !f.dibujo.trim());
      if (fila) return { r, clave: fila.clave };
    }
    return null;
  };

  const elegirDibujo = (item) => {
    const meta = objetivo();
    if (!meta) {
      setAviso('No hay una casilla libre: agrega otro dibujo a la ronda.');
      return;
    }
    const fila = borrador.rondas[meta.r].filas.find((f) => f.clave === meta.clave);
    cambiar(cambiarFila(borrador, meta.r, meta.clave, {
      dibujo: item.dibujo,
      nombre: fila.nombre.trim() ? fila.nombre : item.nombre,
    }));
  };

  const probar = () => {
    setIntento('probar');
    if (validar(borrador, { exigirTitulo: false }).hayErrores) return;
    onJugar('unir-parejas', { rondas: aRondas(borrador) });
  };

  const guardar = () => {
    setIntento('guardar');
    if (validar(borrador, { exigirTitulo: true }).hayErrores) return;
    const res = guardarActividad({ id: borrador.id, titulo: borrador.titulo, rondas: aRondas(borrador) });
    if (!res.ok) {
      setAviso('No se pudo guardar en este navegador. Prueba con otra ventana que no sea privada.');
      return;
    }
    setGuardadas(res.lista);
    setBorrador((b) => ({ ...b, id: res.actividad.id }));
    setAviso('Actividad guardada.');
  };

  const nueva = () => {
    setBorrador(borradorVacio());
    setIntento(null);
    setActiva(null);
    setAviso('');
  };

  const editar = (actividad) => {
    setBorrador(desdeActividad(actividad));
    setIntento(null);
    setActiva(null);
    setAviso(`Editando "${actividad.titulo}".`);
    window.scrollTo?.(0, 0);
  };

  const eliminar = (id) => {
    const res = eliminarActividad(id);
    setGuardadas(res.lista);
    setConfirmando(null);
    if (borrador.id === id) setBorrador((b) => ({ ...b, id: null }));
    setAviso(res.ok ? 'Actividad eliminada.' : 'No se pudo eliminar en este navegador.');
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-unir')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu juego para unir</h1>
      <p className="subtitulo">
        Escribe el nombre de tu actividad y agrega los dibujos de cada ronda. Los estudiantes llevan cada dibujo a la
        casilla de su silueta.
      </p>

      {errores?.hayErrores && (
        <p className="aviso-form aviso-error" role="alert">Revisa los campos marcados en rojo.</p>
      )}

      <div className="campo">
        <label htmlFor="creador-titulo">Nombre de la actividad</label>
        <input
          id="creador-titulo"
          type="text"
          maxLength={60}
          value={borrador.titulo}
          onChange={(e) => cambiar(cambiarTitulo(borrador, e.target.value))}
          aria-invalid={errores?.titulo ? 'true' : undefined}
          aria-describedby={errores?.titulo ? 'creador-titulo-error' : undefined}
        />
        {errores?.titulo && <p id="creador-titulo-error" className="campo-error">{errores.titulo}</p>}
      </div>

      {borrador.rondas.map((ronda, r) => (
        <fieldset key={r} className="creador-ronda">
          <legend>Ronda {r + 1}</legend>
          {ronda.filas.map((fila, k) => {
            const e = errores?.filas[fila.clave];
            const etiqueta = `${k + 1}, ronda ${r + 1}`;
            const alEnfocar = () => setActiva({ r, clave: fila.clave });
            return (
              <div key={fila.clave} className="creador-fila">
                <div className="creador-celda creador-celda-dibujo">
                  <input
                    type="text"
                    className="creador-dibujo"
                    aria-label={`Dibujo ${etiqueta}`}
                    placeholder="🙂"
                    value={fila.dibujo}
                    onFocus={alEnfocar}
                    onChange={(ev) => cambiar(cambiarFila(borrador, r, fila.clave, { dibujo: ev.target.value }))}
                    aria-invalid={e?.dibujo ? 'true' : undefined}
                  />
                  {e?.dibujo && <p className="campo-error">{e.dibujo}</p>}
                </div>
                <div className="creador-celda">
                  <input
                    type="text"
                    aria-label={`Nombre ${etiqueta}`}
                    placeholder="Nombre (por ejemplo: gato)"
                    value={fila.nombre}
                    onFocus={alEnfocar}
                    onChange={(ev) => cambiar(cambiarFila(borrador, r, fila.clave, { nombre: ev.target.value }))}
                    aria-invalid={e?.nombre ? 'true' : undefined}
                  />
                  {e?.nombre && <p className="campo-error">{e.nombre}</p>}
                </div>
                <button
                  type="button"
                  className="creador-quitar"
                  aria-label={`Quitar dibujo ${etiqueta}`}
                  onClick={() => cambiar(quitarFila(borrador, r, fila.clave))}
                >
                  🗑
                </button>
              </div>
            );
          })}
          {errores?.rondas[r] && <p className="campo-error">{errores.rondas[r]}</p>}
          <div className="creador-acciones-ronda">
            <button
              type="button"
              className="btn btn-claro"
              disabled={ronda.filas.length >= MAX_POR_RONDA}
              onClick={() => cambiar(agregarFila(borrador, r))}
            >
              + Agregar dibujo
            </button>
            {borrador.rondas.length > 1 && (
              <button type="button" className="enlace-texto" onClick={() => cambiar(quitarRonda(borrador, r))}>
                Quitar la ronda {r + 1}
              </button>
            )}
          </div>
        </fieldset>
      ))}

      <button type="button" className="btn btn-claro" onClick={() => cambiar(agregarRonda(borrador))}>
        + Agregar ronda
      </button>

      <div className="creador-paleta">
        <h2>Elige un dibujo</h2>
        <p className="subtitulo">
          Toca un dibujo para ponerlo en la casilla donde estás escribiendo. También puedes escribir otro emoji (en
          Windows, la tecla Windows + . abre el selector).
        </p>
        <div className="paleta">
          {PALETA.map((p) => (
            <button
              key={p.dibujo}
              type="button"
              className="paleta-boton"
              aria-label={`Usar ${p.nombre}`}
              title={p.nombre}
              onClick={() => elegirDibujo(p)}
            >
              <span aria-hidden="true">{p.dibujo}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="creador-pie">
        <button type="button" className="btn btn-claro btn-grande" onClick={probar}>Probar el juego</button>
        <button type="button" className="btn btn-primario btn-grande" onClick={guardar}>Guardar actividad</button>
        {borrador.id && (
          <button type="button" className="enlace-texto" onClick={nueva}>Empezar una actividad nueva</button>
        )}
      </div>
      {aviso && <p className="aviso-form" role="status">{aviso}</p>}

      <div className="creador-guardadas">
        <h2>Tus actividades guardadas</h2>
        <p className="subtitulo">Se guardan en este navegador, en este computador.</p>
        {guardadas.length === 0 ? (
          <p className="subtitulo">Todavía no has guardado ninguna.</p>
        ) : (
          <ul className="guardadas">
            {guardadas.map((a) => (
              <li key={a.id} className="guardada">
                <span className="guardada-nombre">
                  <strong>{a.titulo}</strong>
                  <span>{a.rondas.length} {a.rondas.length === 1 ? 'ronda' : 'rondas'}</span>
                </span>
                <span className="guardada-botones">
                  <button type="button" className="btn btn-claro" aria-label={`Jugar ${a.titulo}`} onClick={() => onJugar('unir-parejas', { rondas: a.rondas })}>Jugar</button>
                  <button type="button" className="btn btn-claro" aria-label={`Editar ${a.titulo}`} onClick={() => editar(a)}>Editar</button>
                  {confirmando === a.id ? (
                    <>
                      <button type="button" className="btn btn-peligro" aria-label={`Confirmar eliminar ${a.titulo}`} onClick={() => eliminar(a.id)}>Sí, eliminar</button>
                      <button type="button" className="enlace-texto" onClick={() => setConfirmando(null)}>Cancelar</button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-claro" aria-label={`Eliminar ${a.titulo}`} onClick={() => setConfirmando(a.id)}>Eliminar</button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
