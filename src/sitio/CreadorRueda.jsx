import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenRueda } from './almacen.js';
import {
  MAX_ELEMENTOS,
  MIN_ELEMENTOS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarElemento,
  quitarElemento,
  cambiarElemento,
  validar,
  aElementos,
} from './creadorRueda.js';

// Creador de "Gira la ruleta": la docente escribe los elementos de la ruleta.
// Puede probarla, guardarla en este navegador y volver a abrirla.
export default function CreadorRueda({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenRueda,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ elementos: aElementos(b) }),
    juegoId: 'rueda',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-rueda')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu ruleta</h1>
      <p className="subtitulo">
        Escribe lo que dice cada elemento de la ruleta. El dibujo es opcional. Se necesitan al menos {MIN_ELEMENTOS}
        elementos y como máximo {MAX_ELEMENTOS}; al girar, la ruleta se detiene en uno al azar.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="rueda-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.elementos.map((c, n) => {
        const num = n + 1;
        const error = errores?.elementos[c.clave]?.dibujo;
        const idError = `${c.clave}-dibujo-error`;
        return (
          <div key={c.clave} className="creador-fila">
            <div className="creador-celda creador-celda-dibujo">
              <input
                type="text"
                className="creador-dibujo"
                aria-label={`Dibujo del elemento ${num} (opcional)`}
                placeholder="🙂"
                value={c.dibujo}
                onChange={(ev) => cambiar(cambiarElemento(borrador, c.clave, { dibujo: ev.target.value }))}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? idError : undefined}
              />
              {error && <p id={idError} className="campo-error">{error}</p>}
            </div>
            <div className="creador-celda">
              <input
                type="text"
                maxLength={80}
                aria-label={`Texto del elemento ${num}`}
                placeholder={`Elemento ${num}`}
                value={c.texto}
                onChange={(ev) => cambiar(cambiarElemento(borrador, c.clave, { texto: ev.target.value }))}
              />
            </div>
            <button
              type="button"
              className="creador-quitar"
              aria-label={`Quitar el elemento ${num}`}
              disabled={borrador.elementos.length <= 1}
              onClick={() => cambiar(quitarElemento(borrador, c.clave))}
            >
              🗑
            </button>
          </div>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.elementos.length >= MAX_ELEMENTOS}
        onClick={() => cambiar(agregarElemento(borrador))}
      >
        + Agregar elemento
      </button>

      <PieCreador creador={creador} detalle={(a) => `${a.elementos.length} elementos`} />
    </section>
  );
}
