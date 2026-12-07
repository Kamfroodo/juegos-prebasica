import { useEffect, useRef, useState } from 'react';
import { usePista } from '../../components/usePista.js';
import { useProgreso } from '../../components/useProgreso.js';
import { parejas as PAREJAS } from '../../contenido/pareja.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { segmentar } from '../tarjetasFlash/logica.js';
import { prepararParejas, crearJuego, pistaActual, respuestasLibres, elegir, terminado } from './logica.js';
import './buscaPareja.css';

// Cuánto se muestra la línea que une la pista con su respuesta antes de pasar a la siguiente.
const MS_UNION = 700;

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

  const [union, setUnion] = useState(null); // { id, d }: la pareja que se está uniendo y el trazo de la línea
  const contenedor = useRef(null);
  const pistaRef = useRef(null);
  const botones = useRef({});
  const reloj = useRef(null);
  useEffect(() => () => clearTimeout(reloj.current), []);

  useProgreso(estado ? estado.resueltas.length : 0, estado ? estado.parejas.length : 0);
  usePista(() => (estado && !terminado(estado) ? { resaltar: ['respuesta'], decir: 'Mira esta respuesta' } : null));

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay parejas para jugar (se necesitan al menos 2). Agrégalas en src/contenido/pareja.js
      </p>
    );
  }

  const fin = terminado(estado);
  const pista = pistaActual(estado);

  // Trazo curvo desde la pista hasta la respuesta, en coordenadas del contenedor.
  const trazoHasta = (id) => {
    const caja = contenedor.current?.getBoundingClientRect();
    const a = pistaRef.current?.getBoundingClientRect();
    const b = botones.current[id]?.getBoundingClientRect();
    if (!caja || !a || !b) return null;
    const x1 = a.left + a.width / 2 - caja.left;
    const y1 = a.bottom - caja.top;
    const x2 = b.left + b.width / 2 - caja.left;
    const y2 = b.top - caja.top;
    const medio = (y1 + y2) / 2;
    return `M ${x1} ${y1} C ${x1} ${medio}, ${x2} ${medio}, ${x2} ${y2}`;
  };

  const alElegir = (pareja) => {
    if (union) return;
    const r = elegir(estado, pareja.id);
    if (!r.acierto) {
      setEstado(r.estado);
      sonarSuave();
      return;
    }
    // Acierto: primero se ve la línea que une la pareja y después pasa a la siguiente.
    sonarAcierto();
    hablar(terminado(r.estado) ? '¡Muy bien!' : pareja.respuesta.texto);
    setUnion({ id: pareja.id, d: trazoHasta(pareja.id) });
    reloj.current = setTimeout(() => {
      setEstado(r.estado);
      setUnion(null);
    }, MS_UNION);
  };

  return (
    <div className="pareja" ref={contenedor}>
      <p className="pareja-contador" role="status">
        {fin ? '🎉 ¡Encontraste todas las parejas!' : `Quedan ${estado.parejas.length - estado.resueltas.length} de ${estado.parejas.length}`}
      </p>

      {pista && (
        <div ref={pistaRef} className={union ? 'pareja-pista unida' : 'pareja-pista'} role="group" aria-label={`Pista: ${resumen(pista.pista)}`}>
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
              <button
                key={p.id}
                ref={(el) => { botones.current[p.id] = el; }}
                type="button"
                data-pista={p.id === pista?.id ? 'respuesta' : undefined}
                className={union?.id === p.id ? 'pareja-respuesta unida' : 'pareja-respuesta'}
                aria-label={`Respuesta ${resumen(p.respuesta)}`} onClick={() => alElegir(p)}
              >
                <Lado lado={p.respuesta} />
              </button>
            ))}
          </div>
        </>
      )}
      {union?.d && (
        <svg className="pareja-union" aria-hidden="true" focusable="false">
          <path d={union.d} pathLength="1" />
        </svg>
      )}
    </div>
  );
}
