// Página de la plantilla "Creador de juegos para unir". "Crear plantilla" abre el creador.
export default function PlantillaUnir({ onIr, onJugar }) {
  return (
    <section className="seccion plantilla-pagina">
      <button type="button" className="enlace-texto volver-plantillas" onClick={() => onIr('inicio')}>
        ← Volver al inicio
      </button>

      <div className="plantilla-pagina-icono" aria-hidden="true">🔗</div>
      <h1>Creador de juegos para unir</h1>

      <div className="plantilla-pagina-texto">
        <p>
          Crea juegos para unir en minutos con nuestro creador. Prepara actividades de arrastrar y soltar
          para cualquier asignatura: vocabulario, idiomas, repaso de matemáticas o conceptos de ciencias.
          Los estudiantes unen palabras con definiciones, preguntas con respuestas o imágenes con etiquetas.
        </p>
        <p>
          Crea tu propio juego para unir sin saber de diseño. Elige tu contenido y ProfeJuega crea al instante
          una actividad profesional. Perfecto para profesores que quieren preparar menos y enseñar más. Usa
          actividades ya hechas por miles de profesores o crea juegos para unir en línea desde cero.
        </p>
        <p>
          Funciona en cualquier dispositivo: ordenador, tableta o móvil. Los estudiantes reciben respuesta
          inmediata al unir parejas. Crea ya tu primer juego para unir y compártelo con tu clase en minutos.
        </p>
      </div>

      <button type="button" className="btn btn-primario btn-grande" onClick={() => onIr('creador-unir')}>
        Crear plantilla
      </button>
      <p className="form-pie">
        ¿Quieres ver cómo se juega?{' '}
        <button type="button" className="enlace-texto" onClick={() => onJugar('unir-parejas')}>
          Probar un ejemplo
        </button>
      </p>
    </section>
  );
}
