import { useEffect, useLayoutEffect, useState } from 'react';
import { EVENTO_REACCION } from '../lib/sonidos.js';
import EscenaCielo from './EscenaCielo.jsx';
import Mascota from './Mascota.jsx';
import BarraProgreso from './BarraProgreso.jsx';
import Confeti from './Confeti.jsx';
import { EVENTO_PROGRESO } from './useProgreso.js';
import GloboBloqui from './GloboBloqui.jsx';
import { ERRORES_PARA_PISTA, hayPista, pedirPista, resaltarTemporal } from './usePista.js';
import { hablar } from '../lib/voz.js';

import './escenas.css';

// Marco común de los juegos: cielo de fondo, la mascota al lado y el juego dentro de una tarjeta.
// La mascota reacciona a los avisos que mandan los sonidos de acierto y de duda.
export default function Escenario({ children }) {
  const [animo, setAnimo] = useState('quieta');
  const [ofreciendo, setOfreciendo] = useState(false);
  const [errores, setErrores] = useState(0);
  const [progreso, setProgreso] = useState({ valor: 0, total: 0 });
  const [fiestas, setFiestas] = useState(0); // cuántas veces se completó: reinicia el confeti

  // useLayoutEffect: se suscribe antes de que el juego (hijo) avise su avance inicial en su propio efecto.
  useLayoutEffect(() => {
    const alProgreso = (e) => setProgreso(e.detail);
    globalThis.addEventListener(EVENTO_PROGRESO, alProgreso);
    return () => globalThis.removeEventListener(EVENTO_PROGRESO, alProgreso);
  }, []);

  const completo = progreso.total > 0 && progreso.valor >= progreso.total;
  useEffect(() => {
    if (completo) setFiestas((n) => n + 1);
  }, [completo]);

  useEffect(() => {
    const alAviso = (e) => {
      if (e.detail === 'acierto') {
        setAnimo('celebra');
        setErrores(0);
        setOfreciendo(false);
        return;
      }
      setAnimo('duda');
      setErrores((n) => n + 1);
    };
    globalThis.addEventListener(EVENTO_REACCION, alAviso);
    return () => globalThis.removeEventListener(EVENTO_REACCION, alAviso);
  }, []);

  // Tras varios errores seguidos, Bloqui ofrece una pista, pero solo si el juego sabe darla.
  useEffect(() => {
    if (errores < ERRORES_PARA_PISTA || ofreciendo || !hayPista()) return;
    setOfreciendo(true);
    hablar('¿Quieres una pista?');
  }, [errores, ofreciendo]);

  const aceptarPista = () => {
    setOfreciendo(false);
    setErrores(0);
    const pista = pedirPista();
    if (pista?.resaltar) resaltarTemporal(pista.resaltar);
    hablar(pista?.decir || 'Tú puedes, inténtalo otra vez');
  };
  const rechazarPista = () => {
    setOfreciendo(false);
    setErrores(0);
  };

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
        {ofreciendo && <GloboBloqui alAceptar={aceptarPista} alRechazar={rechazarPista} />}
        <Mascota estado={ofreciendo ? 'atenta' : animo} tamano="clamp(6rem, 12vw, 11rem)" />
      </div>
      <div className="escenario-tarjeta">
        {progreso.total > 0 && <BarraProgreso valor={progreso.valor} total={progreso.total} etiqueta="Avance de la actividad" />}
        {children}
      </div>
      {completo && <Confeti key={fiestas} />}
    </div>
  );
}
