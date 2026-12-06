import { BENEFICIOS, PLANTILLAS } from './plantillas.js';

// Portada para docentes. "juegos" son los juegos ya programados; "onJugar" abre uno.
export default function Inicio({ juegos, onJugar, onIr }) {
  const existe = (id) => juegos.some((j) => j.id === id);
  const listas = PLANTILLAS.filter((p) => p.pagina);
  const CIFRAS = [
    { icono: '🧩', numero: PLANTILLAS.length, texto: 'plantillas de actividades' },
    { icono: '✅', numero: listas.length, texto: 'listas para crear ya' },
    { icono: '🎮', numero: juegos.length, texto: 'juegos para probar' },
    { icono: '⚡', numero: '1 min', texto: 'para crear una actividad' },
  ];

  return (
    <>
      <section className="hero">
        <div>
          <h1>
            <span>Arma tu juego</span>
            en un abrir y cerrar de ojos
          </h1>
          <p className="hero-texto">
            Escribe lo que quieres enseñar y tu curso ya puede jugarlo. Si prefieres, la IA te echa una mano con las ideas.
            Menos tiempo planificando, más tiempo con tus niños.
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
        <div className="hero-visual" aria-hidden="true">
          {PLANTILLAS.slice(0, 4).map((p) => (
            <span key={p.id} className="hero-ficha">{p.icono}</span>
          ))}
          <div className="hero-etiqueta">
            <span className="icono">🎓</span>
            <span>
              <strong>{PLANTILLAS.length}</strong>
              <span>plantillas para tu aula</span>
            </span>
          </div>
        </div>
      </section>

      <ul className="cifras" aria-label="ProfeJuega en cifras">
        {CIFRAS.map((c) => (
          <li key={c.texto} className="cifra">
            <span className="cifra-icono" aria-hidden="true">{c.icono}</span>
            <span>
              <strong>{c.numero}</strong>
              <span>{c.texto}</span>
            </span>
          </li>
        ))}
      </ul>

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

      <section className="seccion seccion-tinte" aria-labelledby="t-plantillas">
        <h2 id="t-plantillas">Más información sobre nuestras plantillas</h2>
        <p className="subtitulo">Selecciona una plantilla para obtener más información</p>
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
