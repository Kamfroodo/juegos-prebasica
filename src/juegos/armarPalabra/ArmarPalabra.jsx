import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { palabras as PALABRAS } from '../../contenido/palabras.js';
import { barajar } from '../../lib/barajar.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { crearRonda, colocar, estaCompleta, ESPACIO } from './logica.js';

export default function ArmarPalabra({ palabras = PALABRAS }) {
  // Se ignoran las entradas sin palabra, para que un contenido mal escrito no rompa el juego.
  const [orden] = useState(() => barajar(palabras.filter((p) => typeof p?.palabra === 'string' && p.palabra.trim() !== '')));
  const [indice, setIndice] = useState(0);
  const [ronda, setRonda] = useState(() => (orden.length ? crearRonda(orden[0].palabra) : null));
  const actual = orden.length ? orden[indice % orden.length] : null;

  const { seleccionada, elegir, soltar } = useColocacion((letraId, casilla) => {
    if (!ronda) return;
    const r = colocar(ronda, letraId, casilla);
    if (!r.acierto) {
      sonarSuave();
      return;
    }
    setRonda(r.ronda);
    sonarAcierto();
    if (estaCompleta(r.ronda)) hablar(actual.palabra);
    else hablar(ronda.letras.find((l) => l.id === letraId).letra);
  });

  useProgreso(ronda ? (indice % orden.length) + (estaCompleta(ronda) ? 1 : 0) : 0, orden.length);

  if (!actual || !ronda) {
    return (
      <p role="alert" className="aviso">
        No hay palabras para jugar. Agrégalas en src/contenido/palabras.js
      </p>
    );
  }

  const completa = estaCompleta(ronda);
  const letraDe = (id) => ronda.letras.find((l) => l.id === id).letra;

  const siguiente = () => {
    const i = indice + 1;
    setIndice(i);
    setRonda(crearRonda(orden[i % orden.length].palabra));
  };

  return (
    <>
      {actual.dibujo && (
        <div className="zona-dibujo" role="img" aria-label="Dibujo">
          {actual.dibujo}
        </div>
      )}

      <div className="fila">
        {ronda.casillas.map((id, i) =>
          id === ESPACIO ? (
            <span key={i} className="letra-espacio" aria-hidden="true" />
          ) : (
            <Destino
              key={i}
              id={i}
              onSoltar={soltar}
              className={`letra ${id !== null ? 'llena' : ''}`}
              aria-label={`Casilla ${ronda.casillas.slice(0, i).filter((c) => c !== ESPACIO).length + 1}`}
            >
              {id !== null ? letraDe(id) : ''}
            </Destino>
          ),
        )}
      </div>

      {completa ? (
        <>
          <div className="celebracion">🎉</div>
          <button type="button" className="boton-grande siguiente" aria-label="Siguiente" onClick={siguiente}>
            ➡️
          </button>
        </>
      ) : (
        <div className="fila">
          {ronda.letras.map((l) =>
            ronda.casillas.includes(l.id) ? (
              <div key={l.id} className="pieza-hueco" />
            ) : (
              <Pieza
                key={l.id}
                id={l.id}
                seleccionada={seleccionada === l.id}
                onElegir={elegir}
                className="letra"
                aria-label={`Letra ${l.letra}`}
              >
                {l.letra}
              </Pieza>
            ),
          )}
        </div>
      )}
    </>
  );
}
