import { useEffect, useState } from 'react';
import { EVENTO_REACCION } from '../lib/sonidos.js';
import EscenaCielo from './EscenaCielo.jsx';
import Mascota from './Mascota.jsx';
import './escenas.css';

// Marco común de los juegos: cielo de fondo, la mascota al lado y el juego dentro de una tarjeta.
// La mascota reacciona a los avisos que mandan los sonidos de acierto y de duda.
export default function Escenario({ children }) {
  const [animo, setAnimo] = useState('quieta');

  useEffect(() => {
    const alAviso = (e) => setAnimo(e.detail === 'acierto' ? 'celebra' : 'duda');
    globalThis.addEventListener(EVENTO_REACCION, alAviso);
    return () => globalThis.removeEventListener(EVENTO_REACCION, alAviso);
  }, []);

  // Vuelve a quedarse quieta poco después de reaccionar.
  useEffect(() => {
    if (animo === 'quieta') return undefined;
    const t = setTimeout(() => setAnimo('quieta'), 1800);
    return () => clearTimeout(t);
  }, [animo]);

  return (
    <div className="escenario">
      <EscenaCielo />
      <div className="escenario-guia">
        <Mascota estado={animo} tamano="clamp(6rem, 12vw, 11rem)" />
      </div>
      <div className="escenario-tarjeta">{children}</div>
    </div>
  );
}
