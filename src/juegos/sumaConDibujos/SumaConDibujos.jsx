import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { sumas as SUMAS } from '../../contenido/numeros.js';
import { barajar } from '../../lib/barajar.js';
import { hablar } from '../../lib/voz.js';
import { nombreNumero } from '../../lib/numeros.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { opcionesSuma } from './logica.js';

export default function SumaConDibujos({ sumas = SUMAS }) {
  const [orden] = useState(() => barajar(sumas));
  const [indice, setIndice] = useState(0);
  const actual = orden.length ? orden[indice % orden.length] : null;
  const [opciones, setOpciones] = useState(() => (actual ? opcionesSuma(actual.a, actual.b) : []));
  const [fallos, setFallos] = useState([]);
  const [acertada, setAcertada] = useState(false);

  useProgreso(actual ? (indice % orden.length) + (acertada ? 1 : 0) : 0, orden.length);

  if (!actual) {
    return (
      <p role="alert" className="aviso">
        No hay sumas para jugar. Agrégalas en src/contenido/numeros.js
      </p>
    );
  }

  const resultado = actual.a + actual.b;

  const elegirOpcion = (n) => {
    if (acertada) return;
    if (n === resultado) {
      setAcertada(true);
      sonarAcierto();
      hablar(`${nombreNumero(actual.a)} más ${nombreNumero(actual.b)} son ${nombreNumero(resultado)}`);
    } else {
      setFallos([...fallos, n]);
      sonarSuave();
    }
  };

  const siguiente = () => {
    const i = indice + 1;
    const proxima = orden[i % orden.length];
    setIndice(i);
    setOpciones(opcionesSuma(proxima.a, proxima.b));
    setFallos([]);
    setAcertada(false);
  };

  return (
    <>
      <div className="operacion">
        <span className="grupo-dibujos">{actual.dibujo.repeat(actual.a)}</span>
        <span>+</span>
        <span className="grupo-dibujos">{actual.dibujo.repeat(actual.b)}</span>
        <span>=</span>
        <span>{acertada ? resultado : '?'}</span>
      </div>

      <div className="opciones">
        {opciones.map((n) => (
          <button
            key={n}
            type="button"
            className={`boton-grande opcion ${fallos.includes(n) ? 'fallo' : ''} ${
              acertada && n === resultado ? 'acierto' : ''
            }`.trim()}
            aria-label={`Opción ${n}`}
            disabled={fallos.includes(n)}
            onClick={() => elegirOpcion(n)}
          >
            {n}
          </button>
        ))}
      </div>

      {acertada && (
        <>
          <div className="celebracion">🎉</div>
          <button type="button" className="boton-grande siguiente" aria-label="Siguiente" onClick={siguiente}>
            ➡️
          </button>
        </>
      )}
    </>
  );
}
