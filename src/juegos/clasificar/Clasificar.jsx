import { useState } from 'react';
import { usePista } from '../../components/usePista.js';
import { useProgreso } from '../../components/useProgreso.js';
import { grupos as GRUPOS } from '../../contenido/grupos.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { prepararGrupos, crearJuego, colocar, sueltas, estaTerminado, piezasDe, piezaPorId } from './logica.js';
import './clasificar.css';

const nombreDe = (p) => p.nombre || p.dibujo;

export default function Clasificar({ grupos: datos = GRUPOS }) {
  const [grupos] = useState(() => prepararGrupos(datos));
  const [estado, setEstado] = useState(() => (grupos.length ? crearJuego(grupos) : null));

  const { seleccionada, elegir, soltar } = useColocacion((piezaId, grupo) => {
    if (!estado || estaTerminado(estado)) return;
    const r = colocar(estado, piezaId, grupo);
    if (!r.acierto) {
      sonarSuave();
      return;
    }
    setEstado(r.estado);
    sonarAcierto();
    if (estaTerminado(r.estado)) hablar('¡Muy bien!');
    else hablar(`${nombreDe(piezaPorId(r.estado, piezaId))}, ${estado.grupos[grupo].nombre}`);
  });

  useProgreso(estado ? Object.keys(estado.puestas).length : 0, estado ? estado.banco.length : 0);
  usePista(() => (estado && !estaTerminado(estado) ? { resaltar: ['pieza', 'grupo'], decir: 'Lleva este elemento a su grupo' } : null));

  if (!estado) {
    return (
      <p role="alert" className="aviso">
        No hay grupos para jugar. Agrégalos en src/contenido/grupos.js
      </p>
    );
  }

  const terminado = estaTerminado(estado);
  const libres = sueltas(estado);
  const sugerida = libres.length ? piezaPorId(estado, libres[0]) : null; // la pista señala esta pieza y su grupo

  return (
    <div className="clasificar">
      <div className="clasificar-grupos">
        {estado.grupos.map((g, i) => (
          <Destino key={i} id={i} onSoltar={soltar} className="clasificar-grupo" data-pista={sugerida?.grupo === i ? 'grupo' : undefined} aria-label={`Grupo ${g.nombre}`}>
            <span className="clasificar-titulo">
              {g.dibujo && <span aria-hidden="true">{g.dibujo}</span>}
              <span>{g.nombre}</span>
            </span>
            <span className="clasificar-puestas">
              {piezasDe(estado, i).map((p) => (
                <span key={p.id} className="clasificar-puesta" role="img" aria-label={nombreDe(p)}>{p.dibujo}</span>
              ))}
            </span>
          </Destino>
        ))}
      </div>

      {terminado ? (
        <>
          <p className="celebracion" role="status">🎉 ¡Lo lograste!</p>
          <button type="button" className="btn btn-primario btn-grande" onClick={() => setEstado(crearJuego(grupos))}>
            Jugar otra vez
          </button>
        </>
      ) : (
        <div className="fila clasificar-banco" aria-label="Elementos para clasificar">
          {libres.map((id) => {
            const p = piezaPorId(estado, id);
            return (
              <Pieza key={id} id={id} seleccionada={seleccionada === id} onElegir={elegir} aria-label={`Elemento ${nombreDe(p)}`} data-pista={sugerida?.id === id ? 'pieza' : undefined}>
                {p.dibujo}
              </Pieza>
            );
          })}
        </div>
      )}
    </div>
  );
}
