import { useState } from 'react';
import { urlDeVideo } from './videos.js';

// Página de presentación de una plantilla: ícono, título, texto y el botón "Crear plantilla".
// "rutaCrear" es la pantalla del creador; "juegoEjemplo" (opcional) es el juego que se abre con "Probar un ejemplo".
export default function PaginaPlantilla({ icono, titulo, parrafos, rutaCrear, juegoEjemplo, onIr, onJugar }) {
  const video = urlDeVideo(rutaCrear);
  const [sinVideo, setSinVideo] = useState(false);
  return (
    <section className="seccion plantilla-pagina">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('inicio')}>
        ← Volver al inicio
      </button>

      {video && !sinVideo && (
        <video className="plantilla-video" controls preload="metadata" aria-label={`Video de ayuda: ${titulo}`} onError={() => setSinVideo(true)}>
          <source src={video} type="video/mp4" onError={() => setSinVideo(true)} />
        </video>
      )}

      <div className="plantilla-pagina-icono" aria-hidden="true">{icono}</div>
      <h1>{titulo}</h1>

      <div className="plantilla-pagina-texto">
        {parrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <button type="button" className="btn btn-primario btn-grande" onClick={() => onIr(rutaCrear)}>
        Crear plantilla
      </button>
      {juegoEjemplo && (
        <p className="form-pie">
          ¿Quieres ver cómo se juega?{' '}
          <button type="button" className="enlace-texto" onClick={() => onJugar(juegoEjemplo)}>
            Probar un ejemplo
          </button>
        </p>
      )}
    </section>
  );
}
