import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { rondasAgrupar } from '../../contenido/numeros.js';
import { barajar } from '../../lib/barajar.js';
import { hablar } from '../../lib/voz.js';
import { cuentaEnVoz } from '../../lib/numeros.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { crearAgrupar, meter, cuentas, estaTerminado } from './logica.js';

export default function AgrupaYCuenta({ rondas = rondasAgrupar }) {
  const [orden] = useState(() => barajar(rondas));
  const [indice, setIndice] = useState(0);
  const [estado, setEstado] = useState(() => (orden.length ? crearAgrupar(orden[0]) : null));

  const { seleccionada, elegir, soltar } = useColocacion((objetoId, cajaIndex) => {
    if (!estado) return;
    const r = meter(estado, objetoId, cajaIndex);
    if (!r.acierto) {
      sonarSuave();
      return;
    }
    setEstado(r.estado);
    sonarAcierto();
    // Una sola frase para todas las cajas: "uno, dos, tres. uno, dos."
    if (estaTerminado(r.estado)) hablar(cuentas(r.estado).map(cuentaEnVoz).join('. '));
  });

  useProgreso(estado ? (indice % orden.length) + (estaTerminado(estado) ? 1 : 0) : 0, orden.length);

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay rondas para jugar. Agrégalas en src/contenido/numeros.js
      </p>
    );
  }

  const terminado = estaTerminado(estado);
  const sueltos = estado.objetos.filter((o) => !estado.cajas.some((c) => c.contenido.includes(o.id)));

  const siguiente = () => {
    const i = indice + 1;
    setIndice(i);
    setEstado(crearAgrupar(orden[i % orden.length]));
  };

  return (
    <>
      <div className="cajas">
        {estado.cajas.map((caja, i) => (
          <Destino key={caja.dibujo} id={i} onSoltar={soltar} className="caja" aria-label={`Caja ${caja.dibujo}`}>
            <span className="caja-titulo">{caja.dibujo}</span>
            <span className="fila">
              {caja.contenido.map((id) => (
                <span key={id}>{caja.dibujo}</span>
              ))}
            </span>
            {terminado && (
              <span className="cantidad" aria-label={`Cantidad ${caja.dibujo}`}>
                {caja.contenido.length}
              </span>
            )}
          </Destino>
        ))}
      </div>

      {terminado ? (
        <>
          <div className="celebracion">🎉</div>
          <button type="button" className="boton-grande siguiente" aria-label="Siguiente" onClick={siguiente}>
            ➡️
          </button>
        </>
      ) : (
        <div className="fila">
          {sueltos.map((o) => (
            <Pieza
              key={o.id}
              id={o.id}
              seleccionada={seleccionada === o.id}
              onElegir={elegir}
              aria-label={`Objeto ${o.dibujo}`}
            >
              {o.dibujo}
            </Pieza>
          ))}
        </div>
      )}
    </>
  );
}
