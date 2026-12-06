import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenFrases } from './almacen.js';
import {
  MAX_FRASES,
  MAX_HUECOS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarFrase,
  quitarFrase,
  cambiarFrase,
  vistaPrevia,
  validar,
  aFrases,
} from './creadorFrases.js';

// Creador de "Rellena los espacios": la docente escribe frases y marca entre corchetes las palabras que faltan.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorFrases({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenFrases,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ frases: aFrases(b) }),
    juegoId: 'completar-frase',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-frases')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu juego de frases</h1>
      <p className="subtitulo">
        Escribe cada frase y pon entre corchetes las palabras que los niños deben colocar. Por ejemplo:{' '}
        <strong>El [gato] bebe [leche] y come [pan].</strong> Puedes dejar hasta {MAX_HUECOS} espacios por frase.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="frases-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.frases.map((f, n) => {
        const num = n + 1;
        const error = errores?.frases[f.clave];
        const idError = `${f.clave}-error`;
        const previa = f.texto.trim() ? vistaPrevia(f.texto) : null;
        return (
          <fieldset key={f.clave} className="creador-ronda">
            <legend>Frase {num}</legend>
            <div className="creador-celda">
              <input
                type="text"
                aria-label={`Frase ${num}`}
                placeholder="Escribe la frase, por ejemplo: El [gato] bebe [leche]."
                value={f.texto}
                onChange={(ev) => cambiar(cambiarFrase(borrador, f.clave, ev.target.value))}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? idError : undefined}
              />
              {error && <p id={idError} className="campo-error">{error}</p>}
            </div>
            {previa && <p className="creador-ayuda">Se verá así: {previa}</p>}
            {borrador.frases.length > 1 && (
              <div className="creador-acciones-ronda">
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarFrase(borrador, f.clave))}>
                  Quitar la frase {num}
                </button>
              </div>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.frases.length >= MAX_FRASES}
        onClick={() => cambiar(agregarFrase(borrador))}
      >
        + Agregar frase
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.frases.length} ${a.frases.length === 1 ? 'frase' : 'frases'}`}
      />
    </section>
  );
}
