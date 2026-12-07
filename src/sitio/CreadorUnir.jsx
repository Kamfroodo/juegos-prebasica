import { useState } from 'react';
import { PALETA } from './paletaEmojis.js';
import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenUnir } from './almacen.js';
import {
  MAX_POR_RONDA,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarFila,
  quitarFila,
  cambiarFila,
  agregarRonda,
  quitarRonda,
  validar,
  aRondas,
} from './creadorUnir.js';

// Creador del juego de arrastrar y soltar: la docente escribe pares de dibujo + nombre, por rondas.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorUnir({ onIr, onJugar }) {
  const [activa, setActiva] = useState(null); // fila donde se pone el dibujo de la paleta: { r, clave }
  const creador = useCreador({
    almacen: almacenUnir,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ rondas: aRondas(b) }),
    juegoId: 'unir-parejas',
    onJugar,
    alReiniciar: () => setActiva(null),
  });
  const { borrador, errores, cambiar, setAviso } = creador;

  // Fila que recibe el dibujo de la paleta: la última donde se escribió o, si no hay, la primera sin dibujo.
  const objetivo = () => {
    const existe = (t) => t && borrador.rondas[t.r]?.filas.some((f) => f.clave === t.clave);
    if (existe(activa)) return activa;
    for (let r = 0; r < borrador.rondas.length; r++) {
      const fila = borrador.rondas[r].filas.find((f) => !f.dibujo.trim());
      if (fila) return { r, clave: fila.clave };
    }
    return null;
  };

  const elegirDibujo = (item) => {
    const meta = objetivo();
    if (!meta) {
      setAviso('No hay una casilla libre: agrega otro dibujo a la ronda.');
      return;
    }
    const fila = borrador.rondas[meta.r].filas.find((f) => f.clave === meta.clave);
    cambiar(cambiarFila(borrador, meta.r, meta.clave, {
      dibujo: item.dibujo,
      nombre: fila.nombre.trim() ? fila.nombre : item.nombre,
    }));
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-unir')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tu juego de arrastrar y soltar</h1>
      <p className="subtitulo">
        Escribe el nombre de tu actividad y agrega los dibujos de cada ronda. Los estudiantes llevan cada dibujo a la
        casilla de su silueta.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="creador-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {borrador.rondas.map((ronda, r) => (
        <fieldset key={r} className="creador-ronda">
          <legend>Ronda {r + 1}</legend>
          {ronda.filas.map((fila, k) => {
            const e = errores?.filas[fila.clave];
            const etiqueta = `${k + 1}, ronda ${r + 1}`;
            const alEnfocar = () => setActiva({ r, clave: fila.clave });
            return (
              <div key={fila.clave} className="creador-fila">
                <div className="creador-celda creador-celda-dibujo">
                  <input
                    type="text"
                    className="creador-dibujo"
                    aria-label={`Dibujo ${etiqueta}`}
                    placeholder="🙂"
                    value={fila.dibujo}
                    onFocus={alEnfocar}
                    onChange={(ev) => cambiar(cambiarFila(borrador, r, fila.clave, { dibujo: ev.target.value }))}
                    aria-invalid={e?.dibujo ? 'true' : undefined}
                    aria-describedby={e?.dibujo ? `${fila.clave}-dibujo-error` : undefined}
                  />
                  {e?.dibujo && <p id={`${fila.clave}-dibujo-error`} className="campo-error">{e.dibujo}</p>}
                </div>
                <div className="creador-celda">
                  <input
                    type="text"
                    aria-label={`Nombre ${etiqueta}`}
                    placeholder="Nombre (por ejemplo: gato)"
                    value={fila.nombre}
                    onFocus={alEnfocar}
                    onChange={(ev) => cambiar(cambiarFila(borrador, r, fila.clave, { nombre: ev.target.value }))}
                    aria-invalid={e?.nombre ? 'true' : undefined}
                    aria-describedby={e?.nombre ? `${fila.clave}-nombre-error` : undefined}
                  />
                  {e?.nombre && <p id={`${fila.clave}-nombre-error`} className="campo-error">{e.nombre}</p>}
                </div>
                <button
                  type="button"
                  className="creador-quitar"
                  aria-label={`Quitar dibujo ${etiqueta}`}
                  onClick={() => cambiar(quitarFila(borrador, r, fila.clave))}
                >
                  🗑
                </button>
              </div>
            );
          })}
          {errores?.rondas[r] && <p className="campo-error">{errores.rondas[r]}</p>}
          <div className="creador-acciones-ronda">
            <button
              type="button"
              className="btn btn-claro"
              disabled={ronda.filas.length >= MAX_POR_RONDA}
              onClick={() => cambiar(agregarFila(borrador, r))}
            >
              + Agregar dibujo
            </button>
            {borrador.rondas.length > 1 && (
              <button type="button" className="enlace-texto" onClick={() => cambiar(quitarRonda(borrador, r))}>
                Quitar la ronda {r + 1}
              </button>
            )}
          </div>
        </fieldset>
      ))}

      <button type="button" className="btn btn-claro" onClick={() => cambiar(agregarRonda(borrador))}>
        + Agregar ronda
      </button>

      <div className="creador-paleta">
        <h2>Elige un dibujo</h2>
        <p className="subtitulo">
          Toca un dibujo para ponerlo en la casilla donde estás escribiendo. También puedes escribir otro emoji (en
          Windows, la tecla Windows + . abre el selector).
        </p>
        <div className="paleta">
          {PALETA.map((p) => (
            <button
              key={p.dibujo}
              type="button"
              className="paleta-boton"
              aria-label={`Usar ${p.nombre}`}
              title={p.nombre}
              onClick={() => elegirDibujo(p)}
            >
              <span aria-hidden="true">{p.dibujo}</span>
            </button>
          ))}
        </div>
      </div>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.rondas.length} ${a.rondas.length === 1 ? 'ronda' : 'rondas'}`}
      />
    </section>
  );
}
