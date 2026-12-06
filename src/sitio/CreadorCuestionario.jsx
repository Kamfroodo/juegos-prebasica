import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenCuestionario } from './almacen.js';
import EditorPreguntas from './EditorPreguntas.jsx';
import { borradorVacio, desdeActividad, cambiarTitulo, validar, aPreguntas } from './creadorCuestionario.js';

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

      <EditorPreguntas borrador={borrador} errores={errores} cambiar={cambiar} />

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.preguntas.length} ${a.preguntas.length === 1 ? 'pregunta' : 'preguntas'}`}
      />
    </section>
  );
}
