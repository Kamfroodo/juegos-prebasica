import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenLetras } from './almacen.js';
import {
  MAX_ITEMS,
  MAX_LETRAS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarItem,
  quitarItem,
  cambiarItem,
  validar,
  aPalabras,
} from './creadorLetras.js';

// Creador de "Ordena las letras": la docente escribe palabras o frases cortas, con un dibujo opcional.
// Puede probarlas, guardarlas en este navegador y volver a abrirlas.
export default function CreadorLetras({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenLetras,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ palabras: aPalabras(b) }),
    juegoId: 'armar-palabra',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-letras')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus palabras</h1>
      <p className="subtitulo">
        Escribe cada palabra o frase corta y, si quieres, un dibujo que ayude a adivinarla. El juego muestra las letras
        revueltas y los niños las ponen en su casilla. Cada una puede tener hasta {MAX_LETRAS} letras.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="letras-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.palabras.map((p, n) => {
        const num = n + 1;
        const e = errores?.palabras[p.clave];
        return (
          <div key={p.clave} className="creador-fila">
            <div className="creador-celda creador-celda-dibujo">
              <input
                type="text"
                className="creador-dibujo"
                aria-label={`Dibujo de la palabra ${num} (opcional)`}
                placeholder="🙂"
                value={p.dibujo}
                onChange={(ev) => cambiar(cambiarItem(borrador, p.clave, { dibujo: ev.target.value }))}
                aria-invalid={e?.dibujo ? 'true' : undefined}
                aria-describedby={e?.dibujo ? `${p.clave}-dibujo-error` : undefined}
              />
              {e?.dibujo && <p id={`${p.clave}-dibujo-error`} className="campo-error">{e.dibujo}</p>}
            </div>
            <div className="creador-celda">
              <input
                type="text"
                maxLength={40}
                aria-label={`Palabra o frase ${num}`}
                placeholder="Palabra o frase (por ejemplo: gato)"
                value={p.palabra}
                onChange={(ev) => cambiar(cambiarItem(borrador, p.clave, { palabra: ev.target.value }))}
                aria-invalid={e?.palabra ? 'true' : undefined}
                aria-describedby={e?.palabra ? `${p.clave}-palabra-error` : undefined}
              />
              {e?.palabra && <p id={`${p.clave}-palabra-error`} className="campo-error">{e.palabra}</p>}
            </div>
            <button
              type="button"
              className="creador-quitar"
              aria-label={`Quitar la palabra ${num}`}
              disabled={borrador.palabras.length <= 1}
              onClick={() => cambiar(quitarItem(borrador, p.clave))}
            >
              🗑
            </button>
          </div>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.palabras.length >= MAX_ITEMS}
        onClick={() => cambiar(agregarItem(borrador))}
      >
        + Agregar palabra
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.palabras.length} ${a.palabras.length === 1 ? 'palabra' : 'palabras'}`}
      />
    </section>
  );
}
