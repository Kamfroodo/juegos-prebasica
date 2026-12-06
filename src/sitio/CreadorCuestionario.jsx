import { useState } from 'react';
import Guardadas from './Guardadas.jsx';
import { almacenCuestionario } from './almacen.js';
import {
  MAX_OPCIONES,
  MAX_PREGUNTAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  cambiarPreguntaTexto,
  agregarPregunta,
  quitarPregunta,
  agregarOpcion,
  quitarOpcion,
  cambiarOpcion,
  marcarCorrecta,
  validar,
  aPreguntas,
} from './creadorCuestionario.js';

// Creador del cuestionario: la docente escribe preguntas con sus respuestas y marca la correcta.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorCuestionario({ onIr, onJugar }) {
  const [borrador, setBorrador] = useState(borradorVacio);
  const [intento, setIntento] = useState(null); // null | 'guardar' | 'probar': desde ahí se muestran los errores
  const [guardadas, setGuardadas] = useState(() => almacenCuestionario.cargar());
  const [aviso, setAviso] = useState('');

  const errores = intento ? validar(borrador, { exigirTitulo: intento === 'guardar' }) : null;
  const cambiar = (nuevo) => {
    setBorrador(nuevo);
    setAviso('');
  };

  const probar = () => {
    setIntento('probar');
    if (validar(borrador, { exigirTitulo: false }).hayErrores) return;
    onJugar('cuestionario', { preguntas: aPreguntas(borrador) });
  };

  const guardar = () => {
    setIntento('guardar');
    if (validar(borrador, { exigirTitulo: true }).hayErrores) return;
    const res = almacenCuestionario.guardar({ id: borrador.id, titulo: borrador.titulo, preguntas: aPreguntas(borrador) });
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
    setAviso('');
  };

  const editar = (actividad) => {
    setBorrador(desdeActividad(actividad));
    setIntento(null);
    setAviso(`Editando "${actividad.titulo}".`);
    window.scrollTo?.(0, 0);
  };

  const eliminar = (id) => {
    const res = almacenCuestionario.eliminar(id);
    setGuardadas(res.lista);
    if (borrador.id === id) setBorrador((b) => ({ ...b, id: null }));
    setAviso(res.ok ? 'Actividad eliminada.' : 'No se pudo eliminar en este navegador.');
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-cuestionario')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu cuestionario</h1>
      <p className="subtitulo">
        Escribe tus preguntas con sus respuestas y marca cuál es la correcta. Los estudiantes pulsan la respuesta
        correcta para continuar.
      </p>

      {errores?.hayErrores && (
        <p className="aviso-form aviso-error" role="alert">Revisa los campos marcados en rojo.</p>
      )}

      <div className="campo">
        <label htmlFor="cuestionario-titulo">Nombre de la actividad</label>
        <input
          id="cuestionario-titulo"
          type="text"
          maxLength={60}
          value={borrador.titulo}
          onChange={(e) => cambiar(cambiarTitulo(borrador, e.target.value))}
          aria-invalid={errores?.titulo ? 'true' : undefined}
          aria-describedby={errores?.titulo ? 'cuestionario-titulo-error' : undefined}
        />
        {errores?.titulo && <p id="cuestionario-titulo-error" className="campo-error">{errores.titulo}</p>}
      </div>

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.preguntas.map((p, n) => {
        const e = errores?.preguntas[p.clave];
        const num = n + 1;
        return (
          <fieldset key={p.clave} className="creador-ronda">
            <legend>Pregunta {num}</legend>

            <div className="creador-fila creador-fila-pregunta">
              <div className="creador-celda creador-celda-dibujo">
                <input
                  type="text"
                  className="creador-dibujo"
                  aria-label={`Dibujo de la pregunta ${num} (opcional)`}
                  placeholder="🙂"
                  value={p.dibujo}
                  onChange={(ev) => cambiar(cambiarPreguntaTexto(borrador, p.clave, { dibujo: ev.target.value }))}
                  aria-invalid={e?.dibujo ? 'true' : undefined}
                />
                {e?.dibujo && <p className="campo-error">{e.dibujo}</p>}
              </div>
              <div className="creador-celda">
                <input
                  type="text"
                  aria-label={`Texto de la pregunta ${num}`}
                  placeholder="Escribe la pregunta"
                  value={p.pregunta}
                  onChange={(ev) => cambiar(cambiarPreguntaTexto(borrador, p.clave, { pregunta: ev.target.value }))}
                  aria-invalid={e?.pregunta ? 'true' : undefined}
                />
                {e?.pregunta && <p className="campo-error">{e.pregunta}</p>}
              </div>
              <span />
            </div>

            <p className="creador-ayuda">Respuestas: marca el círculo de la correcta.</p>
            {p.opciones.map((o, k) => (
              <div key={o.clave} className="creador-fila creador-fila-opcion">
                <label className="creador-correcta">
                  <input
                    type="radio"
                    name={`correcta-${p.clave}`}
                    checked={p.correcta === o.clave}
                    onChange={() => cambiar(marcarCorrecta(borrador, p.clave, o.clave))}
                    aria-label={`Marcar la respuesta ${k + 1} de la pregunta ${num} como correcta`}
                  />
                </label>
                <div className="creador-celda">
                  <input
                    type="text"
                    aria-label={`Respuesta ${k + 1}, pregunta ${num}`}
                    placeholder={`Respuesta ${k + 1}`}
                    value={o.texto}
                    onChange={(ev) => cambiar(cambiarOpcion(borrador, p.clave, o.clave, ev.target.value))}
                    aria-invalid={e?.respuestas[o.clave] ? 'true' : undefined}
                  />
                  {e?.respuestas[o.clave] && <p className="campo-error">{e.respuestas[o.clave]}</p>}
                </div>
                <button
                  type="button"
                  className="creador-quitar"
                  aria-label={`Quitar la respuesta ${k + 1} de la pregunta ${num}`}
                  disabled={p.opciones.length <= 2}
                  onClick={() => cambiar(quitarOpcion(borrador, p.clave, o.clave))}
                >
                  🗑
                </button>
              </div>
            ))}
            {e?.opciones && <p className="campo-error">{e.opciones}</p>}
            {e?.correcta && <p className="campo-error">{e.correcta}</p>}

            <div className="creador-acciones-ronda">
              <button
                type="button"
                className="btn btn-claro"
                disabled={p.opciones.length >= MAX_OPCIONES}
                onClick={() => cambiar(agregarOpcion(borrador, p.clave))}
              >
                + Agregar respuesta
              </button>
              {borrador.preguntas.length > 1 && (
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarPregunta(borrador, p.clave))}>
                  Quitar la pregunta {num}
                </button>
              )}
            </div>
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.preguntas.length >= MAX_PREGUNTAS}
        onClick={() => cambiar(agregarPregunta(borrador))}
      >
        + Agregar pregunta
      </button>

      <div className="creador-pie">
        <button type="button" className="btn btn-claro btn-grande" onClick={probar}>Probar el juego</button>
        <button type="button" className="btn btn-primario btn-grande" onClick={guardar}>Guardar actividad</button>
        {borrador.id && (
          <button type="button" className="enlace-texto" onClick={nueva}>Empezar una actividad nueva</button>
        )}
      </div>
      {aviso && <p className="aviso-form" role="status">{aviso}</p>}

      <Guardadas
        actividades={guardadas}
        detalle={(a) => `${a.preguntas.length} ${a.preguntas.length === 1 ? 'pregunta' : 'preguntas'}`}
        onJugar={(a) => onJugar('cuestionario', { preguntas: a.preguntas })}
        onEditar={editar}
        onEliminar={eliminar}
      />
    </section>
  );
}
