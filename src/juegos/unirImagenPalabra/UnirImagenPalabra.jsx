import { useState } from 'react';
import { useProgreso } from '../../components/useProgreso.js';
import { palabras as PALABRAS } from '../../contenido/palabras.js';
import { hablar } from '../../lib/voz.js';
import { sonarAcierto, sonarSuave } from '../../lib/sonidos.js';
import { useColocacion } from '../../hooks/useColocacion.js';
import Pieza from '../../components/Pieza.jsx';
import Destino from '../../components/Destino.jsx';
import { crearPares } from './logica.js';

export default function UnirImagenPalabra({ palabras = PALABRAS }) {
  const [pares, setPares] = useState(() => crearPares(palabras));
  const [unidas, setUnidas] = useState(() => new Set());

  const { seleccionada, elegir, soltar } = useColocacion((imagenId, textoId) => {
    if (imagenId !== textoId || unidas.has(imagenId)) {
      sonarSuave();
      return;
    }
    setUnidas(new Set(unidas).add(imagenId));
    sonarAcierto();
    hablar(pares.textos.find((t) => t.id === textoId).palabra);
  });

  useProgreso(unidas.size, pares.imagenes.length);

  if (pares.imagenes.length === 0) {
    return (
      <p role="alert" className="aviso">
        No hay palabras para jugar. Agrégalas en src/contenido/palabras.js
      </p>
    );
  }

  const completo = unidas.size === pares.imagenes.length;

  const otraRonda = () => {
    setPares(crearPares(palabras));
    setUnidas(new Set());
  };

  return (
    <>
      <div className="dos-columnas">
        <div className="columna">
          {pares.imagenes.map((img) => (
            <Pieza
              key={img.id}
              id={img.id}
              seleccionada={seleccionada === img.id}
              desactivada={unidas.has(img.id)}
              onElegir={elegir}
              aria-label={`Imagen ${img.dibujo}`}
              data-unida={unidas.has(img.id) ? 'true' : undefined}
            >
              {img.dibujo}
            </Pieza>
          ))}
        </div>
        <div className="columna">
          {pares.textos.map((t) => (
            <Destino
              key={t.id}
              id={t.id}
              onSoltar={soltar}
              className="palabra-grande"
              aria-label={`Palabra ${t.palabra}`}
              data-unida={unidas.has(t.id) ? 'true' : undefined}
            >
              {t.palabra}
            </Destino>
          ))}
        </div>
      </div>

      {completo && (
        <>
          <div className="celebracion">🎉</div>
          <button type="button" className="boton-grande siguiente" aria-label="Otra ronda" onClick={otraRonda}>
            🔄
          </button>
        </>
      )}
    </>
  );
}
