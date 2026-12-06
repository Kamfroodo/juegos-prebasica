import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenPareja } from './almacen.js';
import {
  MAX_PAREJAS,
  MIN_PAREJAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarPareja,
  quitarPareja,
  cambiarPareja,
  validar,
  aParejas,
} from './creadorPareja.js';

// Creador de "Busca la pareja": la docente escribe pares de pista y respuesta.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorPareja({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenPareja,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ parejas: aParejas(b) }),
    juegoId: 'busca-pareja',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  // Un campo de texto con su mensaje de error enlazado.
  const campo = (p, nombre, etiqueta, { placeholder, clase } = {}) => {
    const error = errores?.parejas[p.clave]?.[nombre];
    const idError = `${p.clave}-${nombre}-error`;
    return (
      <div className={`creador-celda${clase ? ` ${clase}` : ''}`}>
        <input
          type="text"
          className={clase === 'creador-celda-dibujo' ? 'creador-dibujo' : undefined}
          aria-label={etiqueta}
          placeholder={placeholder}
          value={p[nombre]}
          onChange={(ev) => cambiar(cambiarPareja(borrador, p.clave, { [nombre]: ev.target.value }))}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? idError : undefined}
        />
        {error && <p id={idError} className="campo-error">{error}</p>}
      </div>
    );
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-pareja')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus parejas</h1>
      <p className="subtitulo">
        Cada pareja tiene una pista y su respuesta. En cada lado puedes escribir un texto, un dibujo o los dos. Se
        necesitan al menos {MIN_PAREJAS} parejas y no puede haber dos respuestas iguales.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="pareja-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.parejas.map((p, n) => {
        const num = n + 1;
        return (
          <fieldset key={p.clave} className="creador-ronda">
            <legend>Pareja {num}</legend>
            <div className="creador-fila creador-fila-pregunta">
              {campo(p, 'dibujoPista', `Dibujo de la pista ${num} (opcional)`, { placeholder: '🙂', clase: 'creador-celda-dibujo' })}
              {campo(p, 'pista', `Pista ${num}`, { placeholder: 'Pista (por ejemplo: gato)' })}
              <span />
            </div>
            <div className="creador-fila creador-fila-pregunta">
              {campo(p, 'dibujoRespuesta', `Dibujo de la respuesta ${num} (opcional)`, { placeholder: '🙂', clase: 'creador-celda-dibujo' })}
              {campo(p, 'respuesta', `Respuesta ${num}`, { placeholder: 'Respuesta (por ejemplo: miau)' })}
              <span />
            </div>
            {borrador.parejas.length > 1 && (
              <div className="creador-acciones-ronda">
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarPareja(borrador, p.clave))}>
                  Quitar la pareja {num}
                </button>
              </div>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.parejas.length >= MAX_PAREJAS}
        onClick={() => cambiar(agregarPareja(borrador))}
      >
        + Agregar pareja
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.parejas.length} parejas`}
      />
    </section>
  );
}
