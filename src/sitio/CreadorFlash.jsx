import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenFlash } from './almacen.js';
import {
  MAX_TARJETAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarTarjeta,
  quitarTarjeta,
  cambiarTarjeta,
  validar,
  aTarjetas,
} from './creadorFlash.js';

// Creador de tarjetas flash: la docente escribe el frente y el reverso de cada tarjeta.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorFlash({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenFlash,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ tarjetas: aTarjetas(b) }),
    juegoId: 'tarjetas-flash',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  // Un campo de texto con su mensaje de error enlazado.
  const campo = (t, nombre, etiqueta, { placeholder, clase } = {}) => {
    const error = errores?.tarjetas[t.clave]?.[nombre];
    const idError = `${t.clave}-${nombre}-error`;
    return (
      <div className={`creador-celda${clase ? ` ${clase}` : ''}`}>
        <input
          type="text"
          className={clase === 'creador-celda-dibujo' ? 'creador-dibujo' : undefined}
          aria-label={etiqueta}
          placeholder={placeholder}
          value={t[nombre]}
          onChange={(ev) => cambiar(cambiarTarjeta(borrador, t.clave, { [nombre]: ev.target.value }))}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? idError : undefined}
        />
        {error && <p id={idError} className="campo-error">{error}</p>}
      </div>
    );
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-flash')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus tarjetas flash</h1>
      <p className="subtitulo">
        En cada tarjeta escribe lo que se ve al frente y la respuesta que aparece al darla vuelta. El dibujo es opcional.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="flash-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.tarjetas.map((t, n) => {
        const num = n + 1;
        return (
          <fieldset key={t.clave} className="creador-ronda">
            <legend>Tarjeta {num}</legend>
            <div className="creador-fila creador-fila-pregunta">
              {campo(t, 'dibujoFrente', `Dibujo del frente de la tarjeta ${num} (opcional)`, { placeholder: '🙂', clase: 'creador-celda-dibujo' })}
              {campo(t, 'frente', `Frente de la tarjeta ${num}`, { placeholder: 'Frente (indicación o pregunta)' })}
              <span />
            </div>
            <div className="creador-fila creador-fila-pregunta">
              {campo(t, 'dibujoReverso', `Dibujo del reverso de la tarjeta ${num} (opcional)`, { placeholder: '🙂', clase: 'creador-celda-dibujo' })}
              {campo(t, 'reverso', `Reverso de la tarjeta ${num}`, { placeholder: 'Reverso (respuesta)' })}
              <span />
            </div>
            {borrador.tarjetas.length > 1 && (
              <div className="creador-acciones-ronda">
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarTarjeta(borrador, t.clave))}>
                  Quitar la tarjeta {num}
                </button>
              </div>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.tarjetas.length >= MAX_TARJETAS}
        onClick={() => cambiar(agregarTarjeta(borrador))}
      >
        + Agregar tarjeta
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.tarjetas.length} ${a.tarjetas.length === 1 ? 'tarjeta' : 'tarjetas'}`}
      />
    </section>
  );
}
