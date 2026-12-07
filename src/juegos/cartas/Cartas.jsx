import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { cartas as CARTAS } from '../../contenido/cartas.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto } from '../../lib/sonidos.js';
import { segmentar } from '../tarjetasFlash/logica.js';
import { prepararCartas, nuevoMazo, sacar, quedan, actual, anteriores } from './logica.js';
import './cartas.css';

const resumen = (c) => [c.dibujo, c.texto].filter(Boolean).join(' ');

export default function Cartas({ cartas: datos = CARTAS }) {
  const [cartas] = useState(() => prepararCartas(datos));
  const [mazo, setMazo] = useState(() => nuevoMazo(cartas));

  useProgreso(mazo.sacadas, cartas.length);

  if (cartas.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay cartas para jugar (se necesitan al menos 2). Agrégalas en src/contenido/cartas.js
      </p>
    );
  }

  const total = mazo.cartas.length;
  const carta = actual(mazo);
  const vacio = quedan(mazo) === 0;

  const sacarCarta = () => {
    const nuevo = sacar(mazo);
    setMazo(nuevo);
    sonarAcierto();
    const c = actual(nuevo);
    if (c?.texto) hablar(c.texto);
  };

  return (
    <div className="cartas">
      <p className="cartas-contador" role="status">
        {vacio ? '¡No quedan cartas en el mazo!' : `Quedan ${quedan(mazo)} de ${total}`}
      </p>

      {carta ? (
        <div className="cartas-carta" key={mazo.sacadas} aria-label={`Carta: ${resumen(carta)}`} role="group">
          {carta.dibujo && (
            <span className="cartas-dibujo" aria-hidden="true" style={{ '--cantidad': segmentar(carta.dibujo).length }}>
              {segmentar(carta.dibujo).map((d, i) => <span key={i}>{d}</span>)}
            </span>
          )}
          {carta.texto && <span className="cartas-texto" aria-hidden="true">{carta.texto}</span>}
        </div>
      ) : (
        <div className="cartas-carta cartas-dorso" aria-hidden="true">🎴</div>
      )}

      <div className="cartas-pie">
        {!vacio && (
          <button type="button" className="btn btn-primario btn-grande" onClick={sacarCarta}>
            {carta ? 'Sacar otra carta' : 'Sacar una carta'}
          </button>
        )}
        {carta?.texto && (
          <button type="button" className="cartas-icono" aria-label="Leer la carta en voz alta" onClick={() => hablar(carta.texto)}>
            🗣️
          </button>
        )}
        {mazo.sacadas > 0 && (
          <button type="button" className={`btn btn-grande ${vacio ? 'btn-primario' : 'btn-claro'}`} onClick={() => setMazo(nuevoMazo(cartas))}>
            🔀 Barajar de nuevo
          </button>
        )}
      </div>

      {mazo.sacadas > 1 && (
        <div className="cartas-anteriores">
          <p>Ya salieron</p>
          <ul>
            {anteriores(mazo).map((c, i) => (
              <li key={i} aria-label={resumen(c)}>
                <span aria-hidden="true">{c.dibujo || c.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
