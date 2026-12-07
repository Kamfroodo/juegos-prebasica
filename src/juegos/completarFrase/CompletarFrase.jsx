import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { frases as FRASES } from '../../contenido/frases.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { prepararFrases, crearFrase, colocar, sueltas, estaCompleta, piezaPorId, fraseCompleta } from './logica.js';
import './completarFrase.css';

export default function CompletarFrase({ frases: datos = FRASES }) {
  const [frases] = useState(() => prepararFrases(datos));
  const [indice, setIndice] = useState(0);
  const [estado, setEstado] = useState(() => (frases.length ? crearFrase(frases[0]) : null));

  const { seleccionada, elegir, soltar } = useColocacion((piezaId, hueco) => {
    if (!estado || estaCompleta(estado)) return;
    const r = colocar(estado, piezaId, hueco);
    if (!r.acierto) {
      sonarSuave();
      return;
    }
    setEstado(r.estado);
    sonarAcierto();
    if (estaCompleta(r.estado)) hablar(fraseCompleta(r.estado.partes));
  });

  useProgreso(estado ? indice + (estaCompleta(estado) ? 1 : 0) : 0, frases.length);

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay frases para jugar. Agrégalas en src/contenido/frases.js
      </p>
    );
  }

  const completa = estaCompleta(estado);
  const ultima = indice === frases.length - 1;
  const irA = (i) => {
    setIndice(i);
    setEstado(crearFrase(frases[i]));
  };

  let numeroHueco = -1;
  return (
    <div className="frase">
      <p className="frase-contador">{indice + 1} de {frases.length}</p>

      <p className="frase-texto">
        {estado.partes.map((parte, k) => {
          if ('texto' in parte) return <span key={k}>{parte.texto}</span>;
          const n = ++numeroHueco;
          const puesta = estado.puestas[n];
          return (
            <Destino
              key={k}
              id={n}
              onSoltar={soltar}
              className={`frase-hueco${puesta ? ' llena' : ''}`}
              aria-label={`Espacio ${n + 1}${puesta ? `: ${piezaPorId(estado, puesta).palabra}` : ''}`}
            >
              {puesta ? piezaPorId(estado, puesta).palabra : ''}
            </Destino>
          );
        })}
      </p>

      {completa ? (
        <>
          <p className="celebracion" role="status">🎉 ¡Muy bien!</p>
          {ultima ? (
            <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(0)}>Jugar otra vez</button>
          ) : (
            <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(indice + 1)}>Siguiente</button>
          )}
        </>
      ) : (
        <div className="fila frase-banco" aria-label="Palabras para completar la frase">
          {sueltas(estado).map((id) => {
            const p = piezaPorId(estado, id);
            return (
              <Pieza key={id} id={id} seleccionada={seleccionada === id} onElegir={elegir} aria-label={`Palabra ${p.palabra}`}>
                {p.palabra}
              </Pieza>
            );
          })}
        </div>
      )}
    </div>
  );
}
