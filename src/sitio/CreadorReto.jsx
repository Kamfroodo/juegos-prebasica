import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import EditorPreguntas from './EditorPreguntas.jsx';
import { almacenReto } from './almacen.js';
import { cambiarTitulo } from './creadorCuestionario.js';
import { SEGUNDOS, borradorVacio, desdeActividad, cambiarAjustes, validar, aDatos } from './creadorReto.js';

// Creador del reto de preguntas: preguntas de opción múltiple más los ajustes del reto.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorReto({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenReto,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: aDatos,
    juegoId: 'reto',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-reto')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu reto de preguntas</h1>
      <p className="subtitulo">
        Escribe tus preguntas con sus respuestas, marca la correcta y elige cómo quieres el reto: cuánto tiempo hay para
        responder, si se ofrecen ayudas y si la última pregunta vale el doble.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="reto-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      <fieldset className="creador-ronda">
        <legend>Ajustes del reto</legend>
        <div className="campo">
          <label htmlFor="reto-segundos">Tiempo para cada pregunta</label>
          <select
            id="reto-segundos"
            value={borrador.segundos}
            onChange={(ev) => cambiar(cambiarAjustes(borrador, { segundos: Number(ev.target.value) }))}
          >
            {SEGUNDOS.map((s) => (
              <option key={s} value={s}>{s} segundos</option>
            ))}
          </select>
        </div>
        <label className="campo-check-simple">
          <input
            type="checkbox"
            checked={borrador.comodines}
            onChange={(ev) => cambiar(cambiarAjustes(borrador, { comodines: ev.target.checked }))}
          />
          Ofrecer comodines (50/50 y 10 segundos más, una vez cada uno)
        </label>
        <label className="campo-check-simple">
          <input
            type="checkbox"
            checked={borrador.bonificacion}
            onChange={(ev) => cambiar(cambiarAjustes(borrador, { bonificacion: ev.target.checked }))}
          />
          La última pregunta es de bonificación (vale el doble)
        </label>
      </fieldset>

      <EditorPreguntas borrador={borrador} errores={errores} cambiar={cambiar} />

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.preguntas.length} ${a.preguntas.length === 1 ? 'pregunta' : 'preguntas'} · ${a.segundos ?? 20} s`}
      />
    </section>
  );
}
