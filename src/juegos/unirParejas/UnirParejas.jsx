import { useEffect, useState } from 'react';
import { rondas as RONDAS } from '../../contenido/parejas.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import {
  COLORES,
  crearRonda,
  estadoVacio,
  colocar,
  quitar,
  enviar,
  incorrectas,
  rondaCompleta,
  imagenesLibres,
  formatearTiempo,
} from './logica.js';
import './unirParejas.css';

const preparar = (datos) => datos.filter((r) => r.items.length >= 2).map((r) => crearRonda(r.items));

export default function UnirParejas({ rondas: datos = RONDAS }) {
  const [rondas, setRondas] = useState(() => preparar(datos));
  const [estados, setEstados] = useState(() => rondas.map(estadoVacio));
  const [indice, setIndice] = useState(0);
  const [segundos, setSegundos] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [sonido, setSonido] = useState(true);

  const ronda = rondas[indice];
  const estado = estados[indice];
  const terminado = rondas.length > 0 && estados.every((e, i) => rondaCompleta(e, rondas[i]));

  // El temporizador cuenta mientras se juega; se detiene en pausa o al terminar.
  useEffect(() => {
    if (pausado || terminado) return undefined;
    const reloj = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(reloj);
  }, [pausado, terminado]);

  const actualizar = (cambio) => setEstados((todos) => todos.map((e, i) => (i === indice ? cambio(e) : e)));
  const suave = () => sonido && sonarSuave();

  const { seleccionada, elegir, soltar } = useColocacion((piezaId, casillaId) => {
    if (pausado || terminado) return;
    if (estado.colocadas[casillaId] !== undefined) {
      suave();
      return;
    }
    actualizar((e) => colocar(e, piezaId, casillaId));
  });

  if (rondas.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay rondas para jugar. Agrégalas en src/contenido/parejas.js
      </p>
    );
  }

  // Clic en una casilla: coloca la imagen elegida o, si no hay ninguna elegida, devuelve al banco la que ya estaba.
  const alCasilla = (casillaId, arrastrada) => {
    const ocupada = estado.colocadas[casillaId] !== undefined;
    if (ocupada && arrastrada === undefined && seleccionada === null) {
      if (!pausado && !terminado) actualizar((e) => quitar(e, casillaId));
      return;
    }
    soltar(casillaId, arrastrada);
  };

  const enviarRespuestas = () => {
    const nuevo = enviar(estado);
    actualizar(() => nuevo);
    if (incorrectas(nuevo).length > 0) {
      suave();
      return;
    }
    if (sonido && nuevo.bloqueadas.length > estado.bloqueadas.length) sonarAcierto();
    if (sonido && rondaCompleta(nuevo, ronda)) hablar('¡Muy bien!');
  };

  const reiniciar = () => {
    const nuevas = preparar(datos);
    setRondas(nuevas);
    setEstados(nuevas.map(estadoVacio));
    setIndice(0);
    setSegundos(0);
    setPausado(false);
  };

  const pantallaCompleta = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  };

  const nombreDe = (id) => ronda.items.find((x) => x.id === id);
  const colorDe = (id) => COLORES[ronda.items.findIndex((x) => x.id === id) % COLORES.length];
  const fallos = incorrectas(estado);
  const libres = imagenesLibres(estado, ronda);

  return (
    <div className="parejas">
      <div className="parejas-barra">
        <span className="parejas-tiempo" role="timer" aria-label="Tiempo">{formatearTiempo(segundos)}</span>
        <div className="parejas-rondas">
          <button type="button" className="parejas-flecha" aria-label="Ronda anterior" disabled={indice === 0} onClick={() => setIndice(indice - 1)}>◀</button>
          <span>{indice + 1} de {rondas.length}</span>
          <button type="button" className="parejas-flecha" aria-label="Ronda siguiente" disabled={indice === rondas.length - 1} onClick={() => setIndice(indice + 1)}>▶</button>
        </div>
      </div>

      <div className={pausado ? 'parejas-tablero pausado' : 'parejas-tablero'} aria-hidden={pausado ? 'true' : undefined}>
        <div className="parejas-banco" aria-label="Imágenes para colocar">
          {libres.map((id) => (
            <Pieza
              key={id}
              id={id}
              seleccionada={seleccionada === id}
              onElegir={elegir}
              className="parejas-pieza"
              style={{ borderColor: colorDe(id) }}
              aria-label={`Imagen de ${id}`}
            >
              {nombreDe(id).dibujo}
            </Pieza>
          ))}
        </div>

        <div className="parejas-casillas">
          {ronda.casillas.map((id) => {
            const puesta = estado.colocadas[id];
            const correcta = estado.bloqueadas.includes(id);
            const mala = estado.revisado && fallos.includes(id);
            const marca = correcta ? '✔' : mala ? '✘' : '';
            const clase = correcta ? 'correcta' : mala ? 'incorrecta' : puesta ? 'puesta' : 'vacia';
            return (
              <div key={id} className="parejas-par">
                <Destino
                  id={id}
                  onSoltar={alCasilla}
                  className={`parejas-casilla ${clase}`}
                  data-estado={clase}
                  aria-label={`Casilla de ${id}`}
                >
                  {puesta !== undefined && <span className="parejas-puesta">{nombreDe(puesta).dibujo}</span>}
                  {marca && <span className="parejas-marca" aria-hidden="true">{marca}</span>}
                </Destino>
                <span className="silueta" role="img" aria-label={`Silueta de ${id}`}>{nombreDe(id).dibujo}</span>
              </div>
            );
          })}
        </div>
      </div>

      {pausado && (
        <div className="parejas-pausa">
          <p>⏸ Pausado</p>
          <button type="button" className="btn btn-primario btn-grande" onClick={() => setPausado(false)}>Continuar</button>
        </div>
      )}

      <p className="parejas-estado" role="status">
        {terminado
          ? `🎉 ¡Lo lograste en ${formatearTiempo(segundos)}!`
          : estado.revisado
            ? `${estado.bloqueadas.length} de ${ronda.casillas.length} correctas${fallos.length ? '. Toca una casilla roja para quitar la imagen.' : ''}`
            : ''}
      </p>

      <div className="parejas-pie">
        <button type="button" className="parejas-icono" aria-label={pausado ? 'Reanudar' : 'Pausar'} disabled={terminado} onClick={() => setPausado(!pausado)}>
          {pausado ? '▶' : '⏸'}
        </button>
        {terminado ? (
          <button type="button" className="btn btn-primario btn-grande" onClick={reiniciar}>Jugar otra vez</button>
        ) : (
          <button type="button" className="btn btn-claro btn-grande" disabled={pausado} onClick={enviarRespuestas}>Enviar respuestas</button>
        )}
        <div className="parejas-extras">
          <button type="button" className="parejas-icono" aria-label={sonido ? 'Silenciar' : 'Activar sonido'} aria-pressed={sonido} onClick={() => setSonido(!sonido)}>
            {sonido ? '🔊' : '🔇'}
          </button>
          <button type="button" className="parejas-icono" aria-label="Pantalla completa" onClick={pantallaCompleta}>⛶</button>
        </div>
      </div>
    </div>
  );
}
