import { useState } from 'react';
import { urlDeVideo } from './videos.js';
import Mascota from '../components/Mascota.jsx';
import '../components/escenas.css';

// Página de presentación de una plantilla: video, ícono, título, texto y los botones "Crear plantilla" y "Probar un ejemplo".
// "rutaCrear" es la pantalla del creador; "juegoEjemplo" (opcional) es el juego que se abre con "Probar un ejemplo".
export default function PaginaPlantilla({ icono, titulo, parrafos, rutaCrear, juegoEjemplo, onIr, onJugar }) {
  const video = urlDeVideo(rutaCrear);
  const [sinVideo, setSinVideo] = useState(false);
  const mostrarVideo = video && !sinVideo;
  return (
    <div className="plantilla-fondo">
      <div className="hero-cielo" aria-hidden="true">
        <span className="cielo-sol" />
        <span className="nube nube-1" />
        <span className="nube nube-2" />
        <span className="nube nube-3" />
        <span className="loma loma-atras" />
        <span className="loma loma-frente" />
      </div>

      <section className="seccion plantilla-pagina">
        <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('inicio')}>
          ← Volver al inicio
        </button>

        <div className={mostrarVideo ? 'plantilla-cuerpo con-video' : 'plantilla-cuerpo'}>
          {mostrarVideo && (
            <video className="plantilla-video" controls preload="metadata" aria-label={`Video de ayuda: ${titulo}`} onError={() => setSinVideo(true)}>
              <source src={video} type="video/mp4" onError={() => setSinVideo(true)} />
            </video>
          )}

          <div className="plantilla-info">
            <div className="plantilla-encabezado">
              <div className="plantilla-pagina-icono" aria-hidden="true">{icono}</div>
              <h1>{titulo}</h1>
            </div>

            <div className="plantilla-pagina-texto">
              {parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="plantilla-acciones">
              <button type="button" className="btn btn-primario btn-grande" onClick={() => onIr(rutaCrear)}>
                Crear plantilla
              </button>
              {juegoEjemplo && (
                <button type="button" className="btn btn-claro btn-grande" onClick={() => onJugar(juegoEjemplo)}>
                  Probar un ejemplo
                </button>
              )}
            </div>
          </div>
        </div>

        <span className="plantilla-bloqui" aria-hidden="true"><Mascota tamano="7rem" /></span>
      </section>
    </div>
  );
}
