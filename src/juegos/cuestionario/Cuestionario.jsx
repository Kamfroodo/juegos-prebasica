import { useState } from 'react';
import { usePista } from '../../components/usePista.js';
import { useProgreso } from '../../components/useProgreso.js';
import { preguntas as PREGUNTAS } from '../../contenido/preguntas.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { prepararPreguntas, estadoInicial, elegir, siguiente, terminado } from './logica.js';
import './cuestionario.css';

const COLORES = ['#2f7de1', '#f57c00', '#2bb673', '#8e5bd6'];

export default function Cuestionario({ preguntas: datos = PREGUNTAS }) {
  const [preguntas, setPreguntas] = useState(() => prepararPreguntas(datos));
  const [estado, setEstado] = useState(estadoInicial);
  const [sonido, setSonido] = useState(true);

  useProgreso(Math.min(estado.indice + (estado.resuelta ? 1 : 0), preguntas.length), preguntas.length);
  usePista(() => (estado && !estado.resuelta ? { resaltar: ['correcta'], decir: 'Fíjate en esta respuesta' } : null));

  if (preguntas.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay preguntas para jugar. Agrégalas en src/contenido/preguntas.js
      </p>
    );
  }

  const total = preguntas.length;

  if (terminado(estado, total)) {
    return (
      <div className="cuestionario cuestionario-final">
        <div className="celebracion" aria-hidden="true">🎉</div>
        <p role="status" className="cuestionario-resultado">
          Acertaste {estado.aciertos} de {total} a la primera
        </p>
        <button
          type="button"
          className="btn btn-primario btn-grande"
          onClick={() => {
            setPreguntas(prepararPreguntas(datos));
            setEstado(estadoInicial());
          }}
        >
          Jugar otra vez
        </button>
      </div>
    );
  }

  const pregunta = preguntas[estado.indice];

  const alElegir = (opcion) => {
    if (estado.resuelta || estado.descartadas.includes(opcion.id)) return;
    setEstado(elegir(estado, pregunta, opcion.id));
    if (!sonido) return;
    if (opcion.correcta) sonarAcierto();
    else sonarSuave();
  };

  return (
    <div className="cuestionario">
      <div className="cuestionario-barra">
        <span>Pregunta {estado.indice + 1} de {total}</span>
        <button
          type="button"
          className="cuestionario-icono"
          aria-label={sonido ? 'Silenciar' : 'Activar sonido'}
          aria-pressed={sonido}
          onClick={() => setSonido(!sonido)}
        >
          {sonido ? '🔊' : '🔇'}
        </button>
      </div>

      <div className="cuestionario-pregunta">
        {pregunta.dibujo && <span className="cuestionario-dibujo" aria-hidden="true">{pregunta.dibujo}</span>}
        <h2>{pregunta.pregunta}</h2>
        <button
          type="button"
          className="cuestionario-icono"
          aria-label="Leer la pregunta en voz alta"
          onClick={() => hablar(pregunta.pregunta)}
        >
          🗣️
        </button>
      </div>

      <div className="cuestionario-opciones">
        {pregunta.opciones.map((o, k) => {
          const descartada = estado.descartadas.includes(o.id);
          const acertada = estado.resuelta && o.correcta;
          return (
            <button
              key={o.id}
              type="button"
              data-pista={o.correcta && !descartada ? 'correcta' : undefined}
              className={`cuestionario-opcion${descartada ? ' descartada' : ''}${acertada ? ' acertada' : ''}`}
              style={{ '--color': COLORES[k % COLORES.length] }}
              aria-disabled={descartada || estado.resuelta}
              onClick={() => alElegir(o)}
            >
              {o.texto}
              {acertada && <span className="cuestionario-marca" aria-hidden="true"> ✔</span>}
              {descartada && <span className="cuestionario-marca" aria-hidden="true"> ✘</span>}
            </button>
          );
        })}
      </div>

      <p className="cuestionario-estado" role="status">
        {estado.resuelta ? '¡Correcto!' : estado.fallo ? 'Casi. Prueba con otra respuesta.' : ''}
      </p>

      <div className="cuestionario-pie">
        {estado.resuelta && (
          <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(siguiente(estado))}>
            {estado.indice + 1 === total ? 'Ver resultado ▶' : 'Siguiente ▶'}
          </button>
        )}
      </div>
    </div>
  );
}
