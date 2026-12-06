import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenGrupos } from './almacen.js';
import {
  MAX_GRUPOS,
  MAX_ELEMENTOS,
  MIN_GRUPOS,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarGrupo,
  quitarGrupo,
  cambiarGrupo,
  agregarElemento,
  quitarElemento,
  cambiarElemento,
  validar,
  aGrupos,
} from './creadorGrupos.js';

// Creador de "Clasifica en grupos": la docente define los grupos y los elementos que van en cada uno.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorGrupos({ onIr, onJugar }) {
  const creador = useCreador({
    almacen: almacenGrupos,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ grupos: aGrupos(b) }),
    juegoId: 'clasificar',
    onJugar,
  });
  const { borrador, errores, cambiar } = creador;

  // Un campo de texto con su mensaje de error enlazado.
  const campo = ({ clave, valor, error, etiqueta, placeholder, clase, alCambiar }) => {
    const idError = `${clave}-error`;
    return (
      <div className={`creador-celda${clase ? ` ${clase}` : ''}`}>
        <input
          type="text"
          className={clase === 'creador-celda-dibujo' ? 'creador-dibujo' : undefined}
          aria-label={etiqueta}
          placeholder={placeholder}
          value={valor}
          onChange={(ev) => alCambiar(ev.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? idError : undefined}
        />
        {error && <p id={idError} className="campo-error">{error}</p>}
      </div>
    );
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-grupos')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu juego de grupos</h1>
      <p className="subtitulo">
        Escribe el nombre de cada grupo y agrega los elementos que le corresponden. Los niños llevan cada dibujo al grupo
        donde va. Los nombres de los elementos son opcionales y sirven para leerlos en voz alta.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="grupos-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.grupos.map((g, n) => {
        const num = n + 1;
        const eg = errores?.grupos[g.clave];
        return (
          <fieldset key={g.clave} className="creador-ronda">
            <legend>Grupo {num}</legend>
            <div className="creador-fila creador-fila-pregunta">
              {campo({
                clave: `${g.clave}-dibujo`,
                valor: g.dibujo,
                error: eg?.dibujo,
                etiqueta: `Dibujo del grupo ${num} (opcional)`,
                placeholder: '🧺',
                clase: 'creador-celda-dibujo',
                alCambiar: (v) => cambiar(cambiarGrupo(borrador, g.clave, { dibujo: v })),
              })}
              {campo({
                clave: `${g.clave}-nombre`,
                valor: g.nombre,
                error: eg?.nombre,
                etiqueta: `Nombre del grupo ${num}`,
                placeholder: 'Nombre del grupo (por ejemplo: frutas)',
                alCambiar: (v) => cambiar(cambiarGrupo(borrador, g.clave, { nombre: v })),
              })}
              <span />
            </div>

            {g.elementos.map((e, k) => {
              const etiqueta = `${k + 1} del grupo ${num}`;
              return (
                <div key={e.clave} className="creador-fila">
                  {campo({
                    clave: `${e.clave}-dibujo`,
                    valor: e.dibujo,
                    error: errores?.elementos[e.clave]?.dibujo,
                    etiqueta: `Dibujo del elemento ${etiqueta}`,
                    placeholder: '🙂',
                    clase: 'creador-celda-dibujo',
                    alCambiar: (v) => cambiar(cambiarElemento(borrador, g.clave, e.clave, { dibujo: v })),
                  })}
                  {campo({
                    clave: `${e.clave}-nombre`,
                    valor: e.nombre,
                    etiqueta: `Nombre del elemento ${etiqueta} (opcional)`,
                    placeholder: 'Nombre (opcional)',
                    alCambiar: (v) => cambiar(cambiarElemento(borrador, g.clave, e.clave, { nombre: v })),
                  })}
                  <button
                    type="button"
                    className="creador-quitar"
                    aria-label={`Quitar el elemento ${etiqueta}`}
                    onClick={() => cambiar(quitarElemento(borrador, g.clave, e.clave))}
                  >
                    🗑
                  </button>
                </div>
              );
            })}
            {eg?.elementos && <p className="campo-error">{eg.elementos}</p>}

            <div className="creador-acciones-ronda">
              <button
                type="button"
                className="btn btn-claro"
                disabled={g.elementos.length >= MAX_ELEMENTOS}
                onClick={() => cambiar(agregarElemento(borrador, g.clave))}
              >
                + Agregar elemento
              </button>
              {borrador.grupos.length > MIN_GRUPOS && (
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarGrupo(borrador, g.clave))}>
                  Quitar el grupo {num}
                </button>
              )}
            </div>
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.grupos.length >= MAX_GRUPOS}
        onClick={() => cambiar(agregarGrupo(borrador))}
      >
        + Agregar grupo
      </button>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.grupos.length} grupos`}
      />
    </section>
  );
}
