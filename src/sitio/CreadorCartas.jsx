import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenCartas } from './almacen.js';
import {
  MAX_CARTAS,
  MIN_CARTAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarCarta,
  quitarCarta,
  cambiarCarta,
  validar,
  aCartas,
} from './creadorCartas.js';

// Creador de "Saca una carta": la docente escribe las cartas del mazo.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorCartas({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenCartas,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ cartas: aCartas(b) }),
    juegoId: 'cartas',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-cartas')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu mazo de cartas</h1>
      <p className="subtitulo">
        Escribe lo que dice cada carta. El dibujo es opcional. Se necesitan al menos {MIN_CARTAS} cartas; al jugar se
        barajan y se sacan una a una, sin repetir.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="cartas-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.cartas.map((c, n) => {
        const num = n + 1;
        const error = errores?.cartas[c.clave]?.dibujo;
        const idError = `${c.clave}-dibujo-error`;
        return (
          <div key={c.clave} className="creador-fila">
            <div className="creador-celda creador-celda-dibujo">
              <input
                type="text"
                className="creador-dibujo"
                aria-label={`Dibujo de la carta ${num} (opcional)`}
                placeholder="🙂"
                value={c.dibujo}
                onChange={(ev) => cambiar(cambiarCarta(borrador, c.clave, { dibujo: ev.target.value }))}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? idError : undefined}
              />
              {error && <p id={idError} className="campo-error">{error}</p>}
            </div>
            <div className="creador-celda">
              <input
                type="text"
                maxLength={80}
                aria-label={`Texto de la carta ${num}`}
                placeholder={`Carta ${num}`}
                value={c.texto}
                onChange={(ev) => cambiar(cambiarCarta(borrador, c.clave, { texto: ev.target.value }))}
              />
            </div>
            <button
              type="button"
              className="creador-quitar"
              aria-label={`Quitar la carta ${num}`}
              disabled={borrador.cartas.length <= 1}
              onClick={() => cambiar(quitarCarta(borrador, c.clave))}
            >
              🗑
            </button>
          </div>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.cartas.length >= MAX_CARTAS}
        onClick={() => cambiar(agregarCarta(borrador))}
      >
        + Agregar carta
      </button>

      <PieCreador creador={creador} detalle={(a) => `${a.cartas.length} cartas`} />
    </section>
  );
}
