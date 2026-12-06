import { useState } from 'react';
import { PALETA } from './paletaEmojis.js';
import { useCreador } from './useCreador.js';
import { AvisoErrores, CampoTitulo, PieCreador } from './PiezasCreador.jsx';
import { almacenPatron } from './almacen.js';
import {
  MAX_PATRONES,
  MIN_SECUENCIA,
  MAX_SECUENCIA,
  MAX_DISTRACTORES,
  borradorVacio,
  desdeActividad,
  cambiarTitulo,
  agregarPatron,
  quitarPatron,
  cambiarPatron,
  opcionesDelPatron,
  dibujosDe,
  validar,
  aPatrones,
} from './creadorPatron.js';

// Formas y colores: lo más usado en los patrones, antes del resto de la paleta.
const FORMAS = [
  { dibujo: '🔴', nombre: 'círculo rojo' }, { dibujo: '🔵', nombre: 'círculo azul' }, { dibujo: '🟢', nombre: 'círculo verde' },
  { dibujo: '🟡', nombre: 'círculo amarillo' }, { dibujo: '🟠', nombre: 'círculo naranja' }, { dibujo: '🟣', nombre: 'círculo morado' },
  { dibujo: '🟥', nombre: 'cuadrado rojo' }, { dibujo: '🟦', nombre: 'cuadrado azul' }, { dibujo: '🟩', nombre: 'cuadrado verde' },
  { dibujo: '⭐', nombre: 'estrella' }, { dibujo: '❤️', nombre: 'corazón' }, { dibujo: '🔺', nombre: 'triángulo' },
];
const ELEGIBLES = [...FORMAS, ...PALETA];

const CAMPOS = {
  secuencia: { etiqueta: 'Secuencia', ayuda: 'Los dibujos del patrón, uno tras otro' },
  respuesta: { etiqueta: 'Dibujo que falta', ayuda: 'El dibujo que sigue (un solo dibujo)' },
  distractores: { etiqueta: 'Dibujos equivocados', ayuda: 'Opcional: hasta 3 dibujos que no van' },
};

// Creador de "Completa el patrón": la docente escribe la secuencia, el dibujo que falta y, si quiere, los equivocados.
// Puede probarlo, guardarlo en este navegador y volver a abrirlo.
export default function CreadorPatron({ onIr, onJugar }) {
  const [activo, setActivo] = useState(null); // casilla que recibe el dibujo de la paleta: { clave, campo }
  const creador = useCreador({
    almacen: almacenPatron,
    borradorVacio,
    desdeActividad,
    validar,
    datosDelJuego: (b) => ({ patrones: aPatrones(b) }),
    juegoId: 'patron',
    onJugar,
    alReiniciar: () => setActivo(null),
  });
  const { borrador, errores, cambiar, setAviso } = creador;

  const elegirDibujo = (dibujo) => {
    const existe = activo && borrador.patrones.some((p) => p.clave === activo.clave);
    if (!existe) {
      setAviso('Toca primero la casilla donde quieres poner el dibujo.');
      return;
    }
    const patron = borrador.patrones.find((p) => p.clave === activo.clave);
    // "Dibujo que falta" lleva un solo dibujo: el nuevo reemplaza al anterior. Los otros campos suman.
    const nuevo = activo.campo === 'respuesta' ? dibujo : `${patron[activo.campo]}${dibujo}`;
    cambiar(cambiarPatron(borrador, activo.clave, { [activo.campo]: nuevo }));
  };

  return (
    <section className="seccion creador">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('plantilla-patron')}>
        ← Volver a la plantilla
      </button>

      <h1>Crea tus patrones</h1>
      <p className="subtitulo">
        En cada patrón escribe la secuencia de dibujos ({MIN_SECUENCIA} a {MAX_SECUENCIA}), el dibujo que falta al final y,
        si quieres, algunos dibujos equivocados. Por ejemplo: secuencia 🔴🔵🔴🔵🔴, falta 🔵. Los niños eligen entre el
        dibujo correcto y los equivocados.
      </p>

      <AvisoErrores errores={errores} />
      <CampoTitulo
        id="patron-titulo"
        valor={borrador.titulo}
        error={errores?.titulo}
        onCambiar={(t) => cambiar(cambiarTitulo(borrador, t))}
      />

      {errores?.general && <p className="campo-error">{errores.general}</p>}

      {borrador.patrones.map((p, n) => {
        const num = n + 1;
        const e = errores?.patrones[p.clave];
        const opciones = opcionesDelPatron(p);
        const secuencia = dibujosDe(p.secuencia);
        return (
          <fieldset key={p.clave} className="creador-ronda">
            <legend>Patrón {num}</legend>
            {Object.entries(CAMPOS).map(([campo, { etiqueta, ayuda }]) => (
              <div key={campo} className="campo">
                <label htmlFor={`${p.clave}-${campo}`}>{etiqueta} <span className="creador-ayuda">({ayuda})</span></label>
                <input
                  id={`${p.clave}-${campo}`}
                  type="text"
                  className="creador-dibujo-largo"
                  aria-label={`${etiqueta} del patrón ${num}`}
                  placeholder="🙂"
                  value={p[campo]}
                  onFocus={() => setActivo({ clave: p.clave, campo })}
                  onChange={(ev) => cambiar(cambiarPatron(borrador, p.clave, { [campo]: ev.target.value }))}
                  aria-invalid={e?.[campo] ? 'true' : undefined}
                  aria-describedby={e?.[campo] ? `${p.clave}-${campo}-error` : undefined}
                />
                {e?.[campo] && <p id={`${p.clave}-${campo}-error`} className="campo-error">{e[campo]}</p>}
              </div>
            ))}
            {secuencia.length > 0 && opciones.length > 0 && (
              <p className="creador-ayuda">
                Se verá así: {secuencia.join(' ')} ❓ · Opciones: {opciones.join(' ')}
              </p>
            )}
            {borrador.patrones.length > 1 && (
              <div className="creador-acciones-ronda">
                <button type="button" className="enlace-texto" onClick={() => cambiar(quitarPatron(borrador, p.clave))}>
                  Quitar el patrón {num}
                </button>
              </div>
            )}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="btn btn-claro"
        disabled={borrador.patrones.length >= MAX_PATRONES}
        onClick={() => cambiar(agregarPatron(borrador))}
      >
        + Agregar patrón
      </button>

      <div className="creador-paleta">
        <h2>Elige un dibujo</h2>
        <p className="subtitulo">
          Toca un dibujo para ponerlo en la casilla donde estás escribiendo. También puedes escribir otro emoji (en
          Windows, la tecla Windows + . abre el selector). Los equivocados admiten hasta {MAX_DISTRACTORES}.
        </p>
        <div className="paleta">
          {ELEGIBLES.map((d) => (
            <button
              key={d.dibujo}
              type="button"
              className="paleta-boton"
              aria-label={`Usar ${d.nombre}`}
              title={d.nombre}
              onClick={() => elegirDibujo(d.dibujo)}
            >
              <span aria-hidden="true">{d.dibujo}</span>
            </button>
          ))}
        </div>
      </div>

      <PieCreador
        creador={creador}
        detalle={(a) => `${a.patrones.length} ${a.patrones.length === 1 ? 'patrón' : 'patrones'}`}
      />
    </section>
  );
}
