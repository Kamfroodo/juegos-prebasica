import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenCajas } from './almacen.js';
import {
  MAX_CAJAS,
  MIN_CAJAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarCaja,
  quitarCaja,
  cambiarCaja,
  validar,
  aCajas,
} from './creadorCajas.js';

// Creador de "Cajas sorpresa": la docente escribe lo que hay dentro de cada caja.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorCajas({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenCajas,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ cajas: aCajas(b) }),
    juegoId: 'cajas',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-cajas')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus cajas sorpresa</h1>
      <p className="subtitulo">
        Escribe lo que hay dentro de cada caja. El dibujo es opcional. Se necesitan de {MIN_CAJAS} a {MAX_CAJAS} cajas;
        al jugar, lo que escribiste se reparte al azar entre las cajas y los niños las abren una por una.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="cajas-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.cajas.map((c, n) => {
        const num = n + 1;
        const error = errores?.cajas[c.clave]?.dibujo;
        const idError = `${c.clave}-dibujo-error`;
        return (
          <div key={c.clave} className="creador-fila">
            <div className="creador-celda creador-celda-dibujo">
              <input
                type="text"
                className="creador-dibujo"
                aria-label={`Dibujo de la caja ${num} (opcional)`}
                placeholder="🙂"
                value={c.dibujo}
                onChange={(ev) => cambiar(cambiarCaja(borrador, c.clave, { dibujo: ev.target.value }))}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? idError : undefined}
              />
              {error && <p id={idError} className="campo-error">{error}</p>}
            </div>
            <div className="creador-celda">
              <input
                type="text"
                maxLength={80}
                aria-label={`Texto de la caja ${num}`}
                placeholder={`Qué hay dentro de la caja ${num}`}
                value={c.texto}
                onChange={(ev) => cambiar(cambiarCaja(borrador, c.clave, { texto: ev.target.value }))}
              />
            </div>
            <button
              type="button"
              className="creador-quitar"
              aria-label={`Quitar la caja ${num}`}
              disabled={borrador.cajas.length <= 1}
              onClick={() => cambiar(quitarCaja(borrador, c.clave))}
            >
              🗑
            </button>
          </div>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.cajas.length >= MAX_CAJAS}
        onClick={() => cambiar(agregarCaja(borrador))}
      >
        + Agregar caja
      </button>

      <PieCreador creador={creador} detalle={(a) => `${a.cajas.length} cajas`} />
    </section>
  );
}
