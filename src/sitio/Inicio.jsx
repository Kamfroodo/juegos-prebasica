import { useRef, useState } from 'react';
import { BENEFICIOS, PLANTILLAS } from './plantillas.js';
import Mascota from '../components/Mascota.jsx';
import { hablar } from '../lib/voz.js';
import '../components/escenas.css';

// Video de la portada: corre solo, en bucle y sin sonido (como un GIF, pero mucho más liviano).
const VIDEO_PORTADA = `${import.meta.env.BASE_URL}videos/${encodeURIComponent('video portada.mp4')}`;

// La historia de Bloqui: se cuenta de a un paso, con su voz si el navegador la tiene.
const HISTORIA = [
  '¡Hola! Soy Bloqui. Nací entre bloques de colores y me encanta jugar.',
  'Mi misión es una sola: ayudarte en todo momento.',
  'Si juegas, te animo con cada acierto. Si te equivocas, no pasa nada: lo intentamos otra vez. Y si eres profe, aquí tienes juegos listos para tu clase.',
];

// Portada para docentes. "juegos" son los juegos ya programados; "onJugar" abre uno.
export default function Inicio({ juegos, onJugar, onIr }) {
  const [portadaFalla, setPortadaFalla] = useState(false);
  const [conSonido, setConSonido] = useState(false);
  const videoPortada = useRef(null);
  // Empieza en silencio (los navegadores no dejan arrancar un video con sonido); el clic de la docente lo activa.
  const alternarSonido = () => {
    const v = videoPortada.current;
    if (!v) return;
    v.muted = conSonido;
    if (!conSonido) v.play().catch(() => {});
    setConSonido(!conSonido);
  };
  const [paso, setPaso] = useState(null); // null = cerrada; 0..2 = qué parte de la historia se cuenta
  const abrirHistoria = () => {
    setPaso(0);
    hablar(HISTORIA[0]);
  };
  const siguientePaso = () => {
    if (paso >= HISTORIA.length - 1) {
      setPaso(null);
      return;
    }
    setPaso(paso + 1);
    hablar(HISTORIA[paso + 1]);
  };
  const existe = (id) => juegos.some((j) => j.id === id);
  const listas = PLANTILLAS.filter((p) => p.pagina);

  return (
    <>
      <section className="hero">
        <div className="hero-cielo" aria-hidden="true">
          <span className="cielo-sol" />
          <span className="nube nube-1" />
          <span className="nube nube-2" />
          <span className="nube nube-3" />
          <span className="loma loma-atras" />
          <span className="loma loma-frente" />
        </div>
        <div>
          <h1><span>¡Tu clase, jugando!</span></h1>
          <p className="hero-lema">Crea juegos que tus niños no quieren dejar</p>
          <p className="hero-texto">
            Escribe lo que quieres enseñar, elige una plantilla y en minutos tu curso ya está jugando y aprendiendo.
            Muy pronto la IA también te ayudará con las ideas. Menos tiempo planificando, más tiempo con tus niños.
          </p>
          <div className="hero-botones">
            <button type="button" className="btn btn-primario btn-grande" onClick={() => onIr('registro')}>
              Crear mi primera actividad
            </button>
            <button type="button" className="btn btn-claro btn-grande" onClick={() => onIr('funciones')}>
              Ver funciones
            </button>
          </div>
        </div>
        {!portadaFalla && (
          <div className="hero-visual">
            <button
              type="button"
              className="hero-mascota"
              aria-label="Conoce a Bloqui"
              aria-expanded={paso !== null}
              onClick={abrirHistoria}
            >
              <Mascota estado={paso === null ? 'quieta' : 'celebra'} tamano="clamp(5rem, 9vw, 8rem)" />
            </button>
            {paso !== null && (
              <div className="hero-historia" role="group" aria-label="Bloqui cuenta su historia">
                <p>{HISTORIA[paso]}</p>
                <button type="button" className="btn btn-primario" onClick={siguientePaso}>
                  {paso >= HISTORIA.length - 1 ? 'Cerrar' : 'Siguiente'}
                </button>
              </div>
            )}
            <video
              ref={videoPortada}
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
              onError={() => setPortadaFalla(true)}
            >
              <source src={VIDEO_PORTADA} type="video/mp4" onError={() => setPortadaFalla(true)} />
            </video>
            <button
              type="button"
              className="hero-sonido"
              aria-pressed={conSonido}
              aria-label={conSonido ? 'Silenciar el video' : 'Activar el sonido del video'}
              onClick={alternarSonido}
            >
              <span aria-hidden="true">{conSonido ? '🔊' : '🔇'}</span>
            </button>
          </div>
        )}
      </section>

      <section className="seccion" aria-labelledby="t-juegos">
        <h2 id="t-juegos">Pruébalo ahora con tu clase</h2>
        <p className="subtitulo">Demos de los materiales que ofrecemos: cuatro juegos listos para proyectar en el aula y jugar con el mouse.</p>
        <div className="juegos-demo">
          {juegos.map((j) => (
            <button
              key={j.id}
              type="button"
              className="juego-demo"
              aria-label={j.titulo}
              onClick={() => onJugar(j.id)}
            >
              <span className="juego-demo-dibujo" aria-hidden="true">{j.dibujo}</span>
              <span className="juego-demo-titulo" aria-hidden="true">{j.titulo}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="seccion seccion-tinte" aria-labelledby="t-plantillas">
        <h2 id="t-plantillas">Juegos didácticos para usar y crear</h2>
        <p className="subtitulo">Elige una plantilla, juégala tal cual o créala con tu propio contenido, y mira cómo tus alumnos se motivan y aprenden jugando.</p>
        <ul className="plantillas">
          {PLANTILLAS.map((p) => {
            const jugable = !p.pagina && p.juegoId && existe(p.juegoId);
            const contenido = (
              <>
                <span className="plantilla-icono" aria-hidden="true">{p.icono}</span>
                <span className="plantilla-cuerpo">
                  <strong>{p.nombre}</strong>
                  <span>{p.texto}</span>
                  <span className={jugable || p.pagina ? 'etiqueta etiqueta-ok' : 'etiqueta'}>
                    {p.pagina ? 'Ver más' : jugable ? 'Probar ahora' : 'Próximamente'}
                  </span>
                </span>
              </>
            );
            return (
              <li key={p.id}>
                {p.pagina ? (
                  <button type="button" className="plantilla plantilla-activa" onClick={() => onIr(p.pagina)}>
                    {contenido}
                  </button>
                ) : jugable ? (
                  <button type="button" className="plantilla plantilla-activa" onClick={() => onJugar(p.juegoId)}>
                    {contenido}
                  </button>
                ) : (
                  <div className="plantilla">{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="seccion" aria-labelledby="t-beneficios">
        <h2 id="t-beneficios">Todo lo que necesitas para planificar</h2>
        <ul className="beneficios">
          {BENEFICIOS.map((b) => (
            <li key={b.id} className="beneficio">
              <span className="beneficio-icono" aria-hidden="true">{b.icono}</span>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="pie">
        <div className="pie-columnas">
          <div>
            <span className="pie-marca"><span aria-hidden="true">🌈</span> ProfeJuega</span>
            <p>Ayuda para docentes de educación parvularia: actividades interactivas e imprimibles en minutos.</p>
          </div>
          <nav aria-label="Secciones">
            <h2>Sitio</h2>
            <ul>
              <li><button type="button" className="pie-enlace" onClick={() => onIr('inicio')}>Inicio</button></li>
              <li><button type="button" className="pie-enlace" onClick={() => onIr('funciones')}>Funciones</button></li>
              <li><button type="button" className="pie-enlace" onClick={() => onIr('planes')}>Planes</button></li>
            </ul>
          </nav>
          <nav aria-label="Plantillas">
            <h2>Plantillas</h2>
            <ul>
              {listas.map((p) => (
                <li key={p.id}>
                  <button type="button" className="pie-enlace" onClick={() => onIr(p.pagina)}>{p.nombre}</button>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Cuenta">
            <h2>Cuenta</h2>
            <ul>
              <li><button type="button" className="pie-enlace" onClick={() => onIr('registro')}>Registro</button></li>
              <li><button type="button" className="pie-enlace" onClick={() => onIr('login')}>Iniciar sesión</button></li>
            </ul>
          </nav>
        </div>
        <p className="pie-legal">ProfeJuega · Ayuda para docentes de educación parvularia</p>
      </footer>
    </>
  );
}
