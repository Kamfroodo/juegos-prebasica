import { useState } from 'react';
import { usePista } from '../../components/usePista.js';
import { useProgreso } from '../../components/useProgreso.js';
import { patrones as PATRONES } from '../../contenido/patrones.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { prepararPatrones, crearRonda, colocar, estaCompleta, libres } from './logica.js';
import './patron.css';

export default function Patron({ patrones: datos = PATRONES }) {
  const [patrones] = useState(() => prepararPatrones(datos));
  const [indice, setIndice] = useState(0);
  const [ronda, setRonda] = useState(() => (patrones.length ? crearRonda(patrones[0]) : null));

  const { seleccionada, elegir, soltar } = useColocacion((opcionId) => {
    if (!ronda || estaCompleta(ronda)) return;
    const r = colocar(ronda, opcionId);
    if (!r.acierto) {
      sonarSuave();
      return;
    }
    setRonda(r.ronda);
    sonarAcierto();
    hablar('¡Muy bien!');
  });

  useProgreso(ronda ? indice + (estaCompleta(ronda) ? 1 : 0) : 0, patrones.length);
  usePista(() => (ronda && !estaCompleta(ronda) ? { resaltar: ['respuesta', 'hueco'], decir: 'Mira qué dibujo sigue en el patrón' } : null));

  if (!ronda) {
    return (
      <p role="alert" className="aviso">
        No hay patrones para jugar (de 3 a 8 dibujos y una respuesta). Agrégalos en src/contenido/patrones.js
      </p>
    );
  }

  const fin = estaCompleta(ronda);
  const ultima = indice === patrones.length - 1;
  const irA = (i) => {
    setIndice(i);
    setRonda(crearRonda(patrones[i]));
  };

  return (
    <div className="patron">
      <p className="patron-contador">{indice + 1} de {patrones.length}</p>

      <div className="patron-secuencia" role="group" aria-label={`Secuencia: ${ronda.secuencia.join(' ')}, y falta uno`}>
        {ronda.secuencia.map((dibujo, i) => (
          <span key={i} className="patron-elemento" aria-hidden="true">{dibujo}</span>
        ))}
        <Destino
          id={0}
          onSoltar={soltar}
          className={`patron-hueco${fin ? ' llena' : ''}`}
          data-pista="hueco"
          aria-label={fin ? `Espacio completado con ${ronda.respuesta}` : 'Espacio vacío: ¿cuál sigue?'}
        >
          {fin ? ronda.respuesta : '❓'}
        </Destino>
      </div>

      {fin ? (
        <>
          <p className="celebracion" role="status">🎉 ¡Completaste el patrón!</p>
          {ultima ? (
            <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(0)}>Jugar otra vez</button>
          ) : (
            <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(indice + 1)}>Siguiente</button>
          )}
        </>
      ) : (
        <div className="fila patron-banco" aria-label="Opciones">
          {libres(ronda).map((o) => (
            <Pieza key={o.id} id={o.id} seleccionada={seleccionada === o.id} onElegir={elegir} aria-label={`Opción ${o.dibujo}`} data-pista={o.dibujo === ronda.respuesta ? 'respuesta' : undefined}>
              {o.dibujo}
            </Pieza>
          ))}
        </div>
      )}
    </div>
  );
}
