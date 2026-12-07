import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { parejas as PAREJAS } from '../../contenido/pareja.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { segmentar } from '../tarjetasFlash/logica.js';
import { prepararParejas, crearJuego, pistaActual, respuestasLibres, elegir, terminado } from './logica.js';
import './buscaPareja.css';

const resumen = (lado) => [lado.dibujo, lado.texto].filter(Boolean).join(' ');

// Un lado (pista o respuesta): sus dibujos y su texto.
function Lado({ lado }) {
  return (
    <>
      {lado.dibujo && (
        <span className="pareja-dibujo" aria-hidden="true" style={{ '--cantidad': segmentar(lado.dibujo).length }}>
          {segmentar(lado.dibujo).map((d, i) => <span key={i}>{d}</span>)}
        </span>
      )}
      {lado.texto && <span className="pareja-texto" aria-hidden="true">{lado.texto}</span>}
    </>
  );
}

export default function BuscaPareja({ parejas: datos = PAREJAS }) {
  const [parejas] = useState(() => prepararParejas(datos));
  const [estado, setEstado] = useState(() => (parejas.length ? crearJuego(parejas) : null));

  useProgreso(estado ? estado.resueltas.length : 0, estado ? estado.parejas.length : 0);

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay parejas para jugar (se necesitan al menos 2). Agrégalas en src/contenido/pareja.js
      </p>
    );
  }

  const fin = terminado(estado);
  const pista = pistaActual(estado);

  const alElegir = (pareja) => {
    const r = elegir(estado, pareja.id);
    setEstado(r.estado);
    if (r.acierto) {
      sonarAcierto();
      hablar(terminado(r.estado) ? '¡Muy bien!' : pareja.respuesta.texto);
    } else {
      sonarSuave();
    }
  };

  return (
    <div className="pareja">
      <p className="pareja-contador" role="status">
        {fin ? '🎉 ¡Encontraste todas las parejas!' : `Quedan ${estado.parejas.length - estado.resueltas.length} de ${estado.parejas.length}`}
      </p>

      {pista && (
        <div className="pareja-pista" role="group" aria-label={`Pista: ${resumen(pista.pista)}`}>
          <Lado lado={pista.pista} />
          {pista.pista.texto && (
            <button type="button" className="pareja-icono" aria-label="Leer la pista en voz alta" onClick={() => hablar(pista.pista.texto)}>
              🗣️
            </button>
          )}
        </div>
      )}

      {fin ? (
        <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(crearJuego(parejas))}>
          Jugar otra vez
        </button>
      ) : (
        <>
          <p className="pareja-ayuda" role="status">{estado.fallo ? 'Casi. Prueba con otra respuesta.' : 'Toca la respuesta que va con la pista.'}</p>
          <div className="pareja-respuestas">
            {respuestasLibres(estado).map((p) => (
              <button key={p.id} type="button" className="pareja-respuesta" aria-label={`Respuesta ${resumen(p.respuesta)}`} onClick={() => alElegir(p)}>
                <Lado lado={p.respuesta} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
