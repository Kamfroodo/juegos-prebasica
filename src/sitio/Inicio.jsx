import { BENEFICIOS, PLANTILLAS } from './plantillas.js';

// Portada para docentes. "juegos" son los juegos ya programados; "onJugar" abre uno.
export default function Inicio({ juegos, onJugar, onIr }) {
  const existe = (id) => juegos.some((j) => j.id === id);

  return (
    <>
      <section className="hero">
        <h1>Crea una actividad en 1 minuto</h1>
        <p className="hero-texto">
          Añade tu contenido y dale a jugar. O deja que la IA lo escriba por ti.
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
        <p>ProfeJuega · Ayuda para docentes de educación parvularia</p>
      </footer>
    </>
  );
}
