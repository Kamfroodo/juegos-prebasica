import { useEffect, useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { reto as RETO } from '../../contenido/reto.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import {
  prepararReto, estadoInicial, responder, restarSegundo, usar5050, masTiempo, siguiente, terminado,
  esBonus, valorDe, puntosMaximos, estrellas, SEGUNDOS_EXTRA,
} from './logica.js';
import '../cuestionario/cuestionario.css';
import './reto.css';

const COLORES = ['#2f7de1', '#f57c00', '#2bb673', '#8e5bd6'];

export default function Reto(props) {
  const datos = { ...RETO, ...props };
  const [reto, setReto] = useState(() => prepararReto(datos));
  const [estado, setEstado] = useState(() => estadoInicial(reto));
  const [pausado, setPausado] = useState(false);
  const [sonido, setSonido] = useState(true);

  // El reloj cuenta mientras se juega; se detiene al responder, en pausa y al terminar.
  const corriendo = reto.preguntas.length > 0 && estado.fase === 'jugando' && !pausado && !terminado(estado, reto);
  useEffect(() => {
    if (!corriendo) return undefined;
    const reloj = setInterval(() => setEstado((e) => restarSegundo(e)), 1000);
    return () => clearInterval(reloj);
  }, [corriendo]);

  // Al acabarse el tiempo suena suave, sin alarmas.
  useEffect(() => {
    if (estado.fase === 'tiempo' && sonido) sonarSuave();
  }, [estado.fase, sonido]);

  useProgreso(Math.min(estado.indice + (estado.fase !== 'jugando' ? 1 : 0), reto.preguntas.length), reto.preguntas.length);

  if (reto.preguntas.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay preguntas para jugar. Agrégalas en src/contenido/reto.js
      </p>
    );
  }

  const total = reto.preguntas.length;

  if (terminado(estado, reto)) {
    const n = estrellas(estado, reto);
    return (
      <div className="cuestionario cuestionario-final">
        <div className="reto-estrellas" role="img" aria-label={`${n} de 3 estrellas`}>
          {[1, 2, 3].map((i) => <span key={i} className={i <= n ? 'llena' : ''}>⭐</span>)}
        </div>
        <p role="status" className="cuestionario-resultado">
          Sumaste {estado.puntos} de {puntosMaximos(reto)} puntos
        </p>
        <button
          type="button"
          className="btn btn-primario btn-grande"
          onClick={() => {
            const nuevo = prepararReto(datos);
            setReto(nuevo);
            setEstado(estadoInicial(nuevo));
          }}
        >
          Jugar otra vez
        </button>
      </div>
    );
  }

  const pregunta = reto.preguntas[estado.indice];
  const bonus = esBonus(reto, estado.indice);
  const resuelta = estado.fase !== 'jugando';
  const bloqueada = resuelta || pausado;
  const puede5050 = reto.comodines && !estado.usado5050 && !resuelta && !pausado && pregunta.opciones.length >= 3;
  const puedeTiempo = reto.comodines && !estado.usadoTiempo && !resuelta && !pausado;

  const alElegir = (opcion) => {
    if (bloqueada || estado.descartadas.includes(opcion.id)) return;
    setEstado(responder(estado, reto, opcion.id));
    if (!sonido) return;
    if (opcion.correcta) sonarAcierto();
    else sonarSuave();
  };

  const mensaje = {
    acierto: `¡Correcto! +${valorDe(reto, estado.indice)} puntos`,
    fallo: 'Casi. Esta era la respuesta correcta.',
    tiempo: '¡Se acabó el tiempo! Esta era la respuesta.',
    jugando: '',
  }[estado.fase];

  return (
    <div className="cuestionario reto">
      <div className="cuestionario-barra">
        <span>Pregunta {estado.indice + 1} de {total}</span>
        <span className="reto-puntos">⭐ {estado.puntos} puntos</span>
        <button type="button" className="cuestionario-icono" aria-label={pausado ? 'Reanudar' : 'Pausar'} disabled={resuelta} onClick={() => setPausado(!pausado)}>
          {pausado ? '▶' : '⏸'}
        </button>
        <button type="button" className="cuestionario-icono" aria-label={sonido ? 'Silenciar' : 'Activar sonido'} aria-pressed={sonido} onClick={() => setSonido(!sonido)}>
          {sonido ? '🔊' : '🔇'}
        </button>
      </div>

      <div className="reto-tiempo">
        <span className={`reto-reloj${estado.restantes <= 5 && !resuelta ? ' urgente' : ''}`} role="timer" aria-label="Tiempo restante">
          ⏱ {estado.restantes} s
        </span>
        <div className="reto-barra" aria-hidden="true">
          <div style={{ width: `${Math.min(100, (estado.restantes / reto.segundos) * 100)}%` }} />
        </div>
      </div>

      {bonus && <p className="reto-bonus">✨ ¡Pregunta de bonificación! Vale el doble ✨</p>}

      <div className="cuestionario-pregunta">
        {pregunta.dibujo && <span className="cuestionario-dibujo" aria-hidden="true">{pregunta.dibujo}</span>}
        <h2>{pregunta.pregunta}</h2>
        <button type="button" className="cuestionario-icono" aria-label="Leer la pregunta en voz alta" onClick={() => hablar(pregunta.pregunta)}>
          🗣️
        </button>
      </div>

      <div className={`cuestionario-opciones${pausado ? ' reto-pausada' : ''}`} aria-hidden={pausado ? 'true' : undefined}>
        {pregunta.opciones.map((o, k) => {
          const descartada = estado.descartadas.includes(o.id);
          const acertada = resuelta && o.correcta;
          const equivocada = resuelta && estado.elegida === o.id && !o.correcta;
          return (
            <button
              key={o.id}
              type="button"
              className={`cuestionario-opcion${descartada ? ' descartada' : ''}${acertada ? ' acertada' : ''}${equivocada ? ' equivocada' : ''}`}
              style={{ '--color': COLORES[k % COLORES.length] }}
              aria-disabled={descartada || bloqueada}
              onClick={() => alElegir(o)}
            >
              {o.texto}
              {acertada && <span className="cuestionario-marca" aria-hidden="true"> ✔</span>}
              {(descartada || equivocada) && <span className="cuestionario-marca" aria-hidden="true"> ✘</span>}
            </button>
          );
        })}
      </div>

      {pausado && <p className="cuestionario-estado" role="status">⏸ Pausado</p>}
      {!pausado && <p className="cuestionario-estado" role="status">{mensaje}</p>}

      {reto.comodines && (
        <div className="reto-comodines">
          <button type="button" className="btn btn-claro" disabled={!puede5050} onClick={() => setEstado(usar5050(estado, reto))}>
            ✂️ 50/50
          </button>
          <button type="button" className="btn btn-claro" disabled={!puedeTiempo} onClick={() => setEstado(masTiempo(estado, reto))}>
            ⏳ +{SEGUNDOS_EXTRA} segundos
          </button>
        </div>
      )}

      <div className="cuestionario-pie">
        {resuelta && (
          <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(siguiente(estado, reto))}>
            {estado.indice + 1 === total ? 'Ver resultado ▶' : 'Siguiente ▶'}
          </button>
        )}
      </div>
    </div>
  );
}
