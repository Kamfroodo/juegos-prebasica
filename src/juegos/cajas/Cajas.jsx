import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { cajas as CAJAS } from '../../contenido/cajas.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto } from '../../lib/sonidos.js';
import { segmentar } from '../tarjetasFlash/logica.js';
import { prepararCajas, crearJuego, abrir, estaAbierta, quedan, terminado } from './logica.js';
import './cajas.css';

const resumen = (c) => [c.dibujo, c.texto].filter(Boolean).join(' ');

export default function Cajas({ cajas: datos = CAJAS }) {
  const [elementos] = useState(() => prepararCajas(datos));
  const [estado, setEstado] = useState(() => crearJuego(elementos));

  useProgreso(estado.abiertas.length, elementos.length);

  if (elementos.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay cajas para abrir (se necesitan de 2 a 12). Agrégalas en src/contenido/cajas.js
      </p>
    );
  }

  const fin = terminado(estado);
  const ultima = estado.ultima === null ? null : estado.cajas[estado.ultima];

  const abrirCaja = (i) => {
    if (estaAbierta(estado, i)) return;
    setEstado(abrir(estado, i));
    sonarAcierto();
    hablar(estado.cajas[i].texto || '');
  };

  return (
    <div className="cajas">
      <p className="cajas-contador">{fin ? '🎉 ¡Abriste todas las cajas!' : `Quedan ${quedan(estado)} de ${estado.cajas.length} cajas por abrir`}</p>

      <div className="cajas-descubierto" role="status">
        {ultima ? (
          <>
            {ultima.dibujo && (
              <span className="cajas-gran-dibujo" aria-hidden="true" style={{ '--cantidad': segmentar(ultima.dibujo).length }}>
                {segmentar(ultima.dibujo).map((d, i) => <span key={i}>{d}</span>)}
              </span>
            )}
            <span className="cajas-gran-texto">{ultima.texto || '¡Sorpresa!'}</span>
            <span className="cajas-oculto">{`Dentro había: ${resumen(ultima)}`}</span>
          </>
        ) : (
          <span className="cajas-gran-texto">Toca una caja para abrirla</span>
        )}
      </div>

      <div className="cajas-rejilla">
        {estado.cajas.map((c, i) => {
          const abierta = estaAbierta(estado, i);
          return (
            <button
              key={i}
              type="button"
              className={`caja-sorpresa${abierta ? ' abierta' : ''}${estado.ultima === i ? ' reciente' : ''}`}
              aria-label={abierta ? `Caja ${i + 1} abierta: ${resumen(c)}` : `Abrir la caja ${i + 1}`}
              aria-disabled={abierta}
              onClick={() => abrirCaja(i)}
            >
              {/* La caja gira en 3D: el frente es el regalo cerrado y el dorso, lo que había dentro. */}
              <span className="caja-giro" aria-hidden="true">
                <span className="caja-cara caja-frente">
                  <span className="caja-icono">🎁</span>
                  <span className="caja-numero">{i + 1}</span>
                </span>
                <span className="caja-cara caja-dorso">
                  <span className="caja-icono">{c.dibujo || '📭'}</span>
                  <span className="caja-numero">{c.dibujo ? i + 1 : c.texto}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {fin && (
        <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(crearJuego(elementos))}>
          Jugar otra vez
        </button>
      )}
    </div>
  );
}
