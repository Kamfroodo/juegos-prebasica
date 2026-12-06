import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenOracion } from './almacen.js';
import {
  MAX_ORACIONES,
  MIN_PALABRAS,
  MAX_PALABRAS,
  MAX_LARGO,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarOracion,
  quitarOracion,
  cambiarOracion,
  validar,
  aOraciones,
} from './creadorOracion.js';

// Creador de "Arma la oración": la docente escribe las oraciones que los niños deben ordenar.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorOracion({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenOracion,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ oraciones: aOraciones(b) }),
    juegoId: 'oracion',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-oracion')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus oraciones</h1>
      <p className="subtitulo">
        Escribe cada oración completa y en su orden correcto. El juego separa las palabras y las muestra revueltas.
        Cada oración debe tener de {MIN_PALABRAS} a {MAX_PALABRAS} palabras.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="oracion-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.oraciones.map((o, n) => {
        const num = n + 1;
        const error = errores?.oraciones[o.clave];
        const idError = `${o.clave}-error`;
        return (
          <fieldset key={o.clave} className="creador-ronda">
            <legend>Oración {num}</legend>
            <div className="creador-celda">
              <input
                type="text"
                maxLength={MAX_LARGO + 20}
                aria-label={`Oración ${num}`}
                placeholder="Por ejemplo: El gato duerme en la cama."
                value={o.texto}
                onChange={(ev) => cambiar(cambiarOracion(borrador, o.clave, ev.target.value))}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? idError : undefined}
              />
              {error && <p id={idError} className="campo-error">{error}</p>}
            </div>
            {borrador.oraciones.length > 1 && (
              <div className="creador-acciones-ronda">
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarOracion(borrador, o.clave))}>
                  Quitar la oración {num}
                </button>
              </div>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.oraciones.length >= MAX_ORACIONES}
        onClick={() => cambiar(agregarOracion(borrador))}
      >
        + Agregar oración
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.oraciones.length} ${a.oraciones.length === 1 ? 'oración' : 'oraciones'}`}
      />
    </section>
  );
}
