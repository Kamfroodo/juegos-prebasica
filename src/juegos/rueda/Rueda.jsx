import { useEffect, useRef, useState } from 'react';
import { elementos as ELEMENTOS } from '../../contenido/rueda.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto } from '../../lib/sonidos.js';
import { prepararElementos, elegirIndice, anguloFinal } from './logica.js';
import './rueda.css';

const COLORES = ['#2f7de1', '#f57c00', '#2bb673', '#8e5bd6', '#ef5b5b', '#e0a800'];
const R = 100;

const punto = (grados, radio) => {
  const a = (grados * Math.PI) / 180;
  return [radio * Math.sin(a), -radio * Math.cos(a)];
};

// Forma de un sector: desde el centro, un arco del borde de la rueda.
function sector(i, total) {
  const paso = 360 / total;
  const [x1, y1] = punto(i * paso, R);
  const [x2, y2] = punto((i + 1) * paso, R);
  return `M0 0 L${x1.toFixed(2)} ${y1.toFixed(2)} A${R} ${R} 0 ${paso > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

// El último sector no debe quedar del mismo color que el primero.
const colorDe = (i, total) => (i === total - 1 && i % COLORES.length === 0 && total > 1 ? COLORES[3] : COLORES[i % COLORES.length]);

const resumen = (e) => [e.dibujo, e.texto].filter(Boolean).join(' ');
const etiqueta = (e) => (e.dibujo || (e.texto.length > 10 ? `${e.texto.slice(0, 9)}…` : e.texto));
const movimientoReducido = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function Rueda({ elementos: datos = ELEMENTOS }) {
  const [elementos] = useState(() => prepararElementos(datos));
  const [angulo, setAngulo] = useState(0);
  const [girando, setGirando] = useState(false);
  const [duracion, setDuracion] = useState(0);
  const [resultado, setResultado] = useState(null); // índice del sector elegido
  const [sacados, setSacados] = useState([]); // sectores que ya salieron (solo cuenta con "sin repetir")
  const [sinRepetir, setSinRepetir] = useState(false);
  const temporizador = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  if (elementos.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay elementos para la ruleta (se necesitan de 2 a 12). Agrégalos en src/contenido/rueda.js
      </p>
    );
  }

  const total = elementos.length;
  const excluidos = sinRepetir ? sacados : [];
  const agotada = elegirIndice(total, excluidos) === null;

  const girar = () => {
    const indice = elegirIndice(total, excluidos);
    if (girando || indice === null) return;
    const ms = movimientoReducido() ? 600 : 4000;
    setResultado(null);
    setGirando(true);
    setDuracion(ms);
    setAngulo((a) => anguloFinal(a, indice, total));
    temporizador.current = setTimeout(() => {
      setGirando(false);
      setResultado(indice);
      if (sinRepetir) setSacados((s) => [...s, indice]);
      sonarAcierto();
      hablar(elementos[indice].texto || '');
    }, ms);
  };

  const empezarDeNuevo = () => {
    setSacados([]);
    setResultado(null);
  };

  const ganador = resultado === null ? null : elementos[resultado];

  return (
    <div className="rueda">
      <div className="rueda-tablero">
        <span className="rueda-flecha" aria-hidden="true">▼</span>
        <svg
          className="rueda-svg"
          viewBox="-104 -104 208 208"
          role="img"
          aria-label={`Ruleta con ${total} elementos: ${elementos.map(resumen).join(', ')}`}
          style={{ transform: `rotate(${angulo}deg)`, transition: duracion ? `transform ${duracion}ms cubic-bezier(0.15, 0.65, 0.1, 1)` : 'none' }}
        >
          <circle r={R + 2} fill="#2b2140" />
          {elementos.map((e, i) => {
            const centro = (i + 0.5) * (360 / total);
            const usado = sinRepetir && sacados.includes(i);
            return (
              <g key={e.id} opacity={usado ? 0.3 : 1}>
                <path d={sector(i, total)} fill={colorDe(i, total)} stroke="#fff" strokeWidth="1.2" />
                <text
                  transform={`rotate(${centro}) translate(0 -62)`}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={e.dibujo ? 'rueda-dibujo' : 'rueda-etiqueta'}
                  fontSize={e.dibujo ? (total > 8 ? 15 : 20) : total > 8 ? 8 : 10}
                  fill="#fff"
                >
                  {etiqueta(e)}
                </text>
              </g>
            );
          })}
          <circle r="9" fill="#fff" stroke="#2b2140" strokeWidth="2" />
        </svg>
      </div>

      <div className="rueda-resultado" role="status">
        {girando && <span>Girando…</span>}
        {!girando && ganador && (
          <>
            <span className="rueda-gano-dibujo" aria-hidden="true">{ganador.dibujo}</span>
            <span className="rueda-gano-texto">Salió: {resumen(ganador)}</span>
          </>
        )}
        {!girando && !ganador && !agotada && <span>Pulsa «Girar» para empezar</span>}
        {!girando && agotada && <span>¡Ya salieron todos!</span>}
      </div>

      <div className="rueda-pie">
        {agotada ? (
          <button type="button" className="btn btn-primario btn-grande" onClick={empezarDeNuevo}>Empezar de nuevo</button>
        ) : (
          <button type="button" className="btn btn-primario btn-grande" disabled={girando} onClick={girar}>🎡 Girar</button>
        )}
        {ganador?.texto && !girando && (
          <button type="button" className="rueda-icono" aria-label="Leer el resultado en voz alta" onClick={() => hablar(ganador.texto)}>🗣️</button>
        )}
      </div>

      <label className="rueda-opcion">
        <input
          type="checkbox"
          checked={sinRepetir}
          disabled={girando}
          onChange={(ev) => {
            setSinRepetir(ev.target.checked);
            setSacados(ev.target.checked && resultado !== null ? [resultado] : []);
          }}
        />
        Que no se repitan los que ya salieron
      </label>
    </div>
  );
}
