import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { oraciones as ORACIONES } from '../../contenido/oraciones.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { prepararOraciones, crearOracion, colocar, quitar, libres, completa, equivocados, oracionCompleta } from './logica.js';
import './ordenarOracion.css';

export default function OrdenarOracion({ oraciones: datos = ORACIONES }) {
  const [oraciones] = useState(() => prepararOraciones(datos));
  const [indice, setIndice] = useState(0);
  const [estado, setEstado] = useState(() => (oraciones.length ? crearOracion(oraciones[0]) : null));

  const { seleccionada, elegir, soltar } = useColocacion((piezaId, lugar) => {
    if (!estado || completa(estado)) return;
    const nuevo = colocar(estado, piezaId, lugar);
    if (nuevo === estado) {
      sonarSuave();
      return;
    }
    setEstado(nuevo);
    if (completa(nuevo)) {
      sonarAcierto();
      hablar(oracionCompleta(nuevo));
    } else if (nuevo.revisado) {
      sonarSuave();
    }
  });

  useProgreso(estado ? indice + (completa(estado) ? 1 : 0) : 0, oraciones.length);

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay oraciones para jugar (de 2 a 8 palabras cada una). Agrégalas en src/contenido/oraciones.js
      </p>
    );
  }

  const fin = completa(estado);
  const ultima = indice === oraciones.length - 1;
  const malos = equivocados(estado);
  const irA = (i) => {
    setIndice(i);
    setEstado(crearOracion(oraciones[i]));
  };

  // Clic en un lugar: coloca la palabra elegida o, si no hay ninguna elegida, devuelve al banco la que ya estaba.
  const alLugar = (lugar, arrastrada) => {
    if (estado.lugares[lugar] !== null && arrastrada === undefined && seleccionada === null) {
      if (!fin) setEstado(quitar(estado, lugar));
      return;
    }
    soltar(lugar, arrastrada);
  };

  return (
    <div className="oracion">
      <p className="oracion-contador">{indice + 1} de {oraciones.length}</p>

      <div className="oracion-lugares">
        {estado.lugares.map((id, i) => {
          const palabra = id === null ? '' : estado.piezas.find((p) => p.id === id).palabra;
          const clase = estado.fijas.includes(i) ? 'bien' : malos.includes(i) ? 'mal' : id !== null ? 'llena' : '';
          return (
            <Destino
              key={i}
              id={i}
              onSoltar={alLugar}
              className={`oracion-lugar ${clase}`}
              aria-label={`Lugar ${i + 1}${palabra ? `: ${palabra}` : ''}`}
            >
              {palabra || <span className="oracion-numero" aria-hidden="true">{i + 1}</span>}
            </Destino>
          );
        })}
      </div>

      <p className="oracion-estado" role="status">
        {fin ? '🎉 ¡Muy bien! Armaste la oración.' : estado.revisado ? 'Casi. Toca una palabra roja para cambiarla de lugar.' : ''}
      </p>

      {fin ? (
        ultima ? (
          <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(0)}>Jugar otra vez</button>
        ) : (
          <button type="button" className="btn btn-primario btn-grande" onClick={() => irA(indice + 1)}>Siguiente</button>
        )
      ) : (
        <div className="fila oracion-banco" aria-label="Palabras para ordenar">
          {libres(estado).map((id) => {
            const p = estado.piezas.find((x) => x.id === id);
            return (
              <Pieza key={id} id={id} seleccionada={seleccionada === id} onElegir={elegir} aria-label={`Palabra ${p.palabra}`}>
                {p.palabra}
              </Pieza>
            );
          })}
        </div>
      )}
    </div>
  );
}
