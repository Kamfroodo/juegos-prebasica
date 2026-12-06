import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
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
  const creador = useCreador({
    almacen: almacenCuestionario,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ preguntas: aPreguntas(b) }),
    juegoId: 'cuestionario',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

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

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="cuestionario-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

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
                  aria-describedby={e?.dibujo ? `${p.clave}-dibujo-error` : undefined}
                />
                {e?.dibujo && <p id={`${p.clave}-dibujo-error`} className="campo-error">{e.dibujo}</p>}
              </div>
              <div className="creador-celda">
                <input
                  type="text"
                  aria-label={`Texto de la pregunta ${num}`}
                  placeholder="Escribe la pregunta"
                  value={p.pregunta}
                  onChange={(ev) => cambiar(cambiarPreguntaTexto(borrador, p.clave, { pregunta: ev.target.value }))}
                  aria-invalid={e?.pregunta ? 'true' : undefined}
                  aria-describedby={e?.pregunta ? `${p.clave}-pregunta-error` : undefined}
                />
                {e?.pregunta && <p id={`${p.clave}-pregunta-error`} className="campo-error">{e.pregunta}</p>}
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
                    aria-describedby={e?.respuestas[o.clave] ? `${o.clave}-error` : undefined}
                  />
                  {e?.respuestas[o.clave] && <p id={`${o.clave}-error`} className="campo-error">{e.respuestas[o.clave]}</p>}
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

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.preguntas.length} ${a.preguntas.length === 1 ? 'pregunta' : 'preguntas'}`}
      />
    </section>
  );
}
