import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { tarjetas as TARJETAS } from '../../contenido/tarjetas.js';
import { hablar } from '../../lib/voz.js';
import { prepararTarjetas, mezclarTarjetas, estadoInicial, darVuelta, mover, segmentar } from './logica.js';
import './tarjetasFlash.css';

// El contenido de una cara: dibujos (uno o varios) y texto.
const cara = (dibujo, texto) => (
  <>
    {dibujo && (
      <span className="flash-dibujo" style={{ '--cantidad': [...segmentar(dibujo)].length }}>
        {segmentar(dibujo).map((d, i) => <span key={i}>{d}</span>)}
      </span>
    )}
    <span className="flash-texto">{texto}</span>
  </>
);

export default function TarjetasFlash({ tarjetas: datos = TARJETAS }) {
  const [tarjetas, setTarjetas] = useState(() => prepararTarjetas(datos));
  const [estado, setEstado] = useState(estadoInicial);

  useProgreso(estado.indice, tarjetas.length);

  if (tarjetas.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay tarjetas para jugar. Agrégalas en src/contenido/tarjetas.js
      </p>
    );
  }

  const total = tarjetas.length;
  const tarjeta = tarjetas[estado.indice];
  const texto = estado.vuelta ? tarjeta.reverso : tarjeta.frente;
  const dibujo = estado.vuelta ? tarjeta.dibujoReverso : tarjeta.dibujoFrente;

  return (
    <div className="flash">
      <div className="flash-contador">
        <button type="button" className="flash-flecha" aria-label="Tarjeta anterior" onClick={() => setEstado(mover(estado, -1, total))}>
          ◀
        </button>
        <span>{estado.indice + 1} de {total}</span>
        <button type="button" className="flash-flecha" aria-label="Tarjeta siguiente" onClick={() => setEstado(mover(estado, 1, total))}>
          ▶
        </button>
      </div>

      <button
        key={`${estado.indice}-${tarjeta.frente}`}
        type="button"
        className={`flash-tarjeta${estado.vuelta ? ' reverso' : ''}`}
        aria-label={`${estado.vuelta ? 'Reverso' : 'Frente'}: ${dibujo ? `${dibujo} ` : ''}${texto}. Pulsa para dar vuelta la tarjeta.`}
        onClick={() => setEstado(darVuelta(estado))}
      >
        {/* La tarjeta gira en 3D: las dos caras están siempre; el nombre accesible lo da el botón. */}
        <span className="flash-giro" aria-hidden="true">
          <span className="flash-cara flash-frente">{cara(tarjeta.dibujoFrente, tarjeta.frente)}</span>
          <span className="flash-cara flash-dorso">{cara(tarjeta.dibujoReverso, tarjeta.reverso)}</span>
        </span>
      </button>

      <div className="flash-pie">
        <button type="button" className="btn btn-claro btn-grande" onClick={() => setEstado(darVuelta(estado))}>
          Girar
        </button>
        <button type="button" className="flash-icono" aria-label="Leer la tarjeta en voz alta" onClick={() => hablar(texto)}>
          🗣️
        </button>
        <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(mover(estado, 1, total))}>
          Siguiente
        </button>
      </div>

      <button
        type="button"
        className="enlace-texto flash-mezclar"
        onClick={() => {
          setTarjetas(mezclarTarjetas(tarjetas));
          setEstado(estadoInicial());
        }}
      >
        🔀 Mezclar las tarjetas
      </button>
    </div>
  );
}
