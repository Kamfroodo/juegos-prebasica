// Página "Funciones". Los textos son de la docente; para cambiarlos se edita la lista FUNCIONES.
// "chips" (opcional) dibuja una fila de etiquetas junto al ícono para ilustrar la idea.
const FUNCIONES = [
  {
    id: 'interactivas-imprimibles',
    icono: '🖥️🖨️',
    titulo: 'Interactivas e imprimibles',
    parrafos: [
      'Puede usarse para crear actividades tanto interactivas como imprimibles. La mayoría de nuestras plantillas están disponibles en versión interactiva e imprimible.',
      'Las interactivas se pueden jugar en cualquier dispositivo con navegador web, como un ordenador, tableta, teléfono. Los alumnos pueden jugar individualmente o guiados por el profesor, turnándose al frente de la clase.',
      'Las imprimibles se pueden imprimir directamente o descargarse como archivo PDF. Se pueden utilizar como complemento de una actividad interactiva o como actividades independientes.',
    ],
    chips: ['Interactiva', 'Imprimible', 'PDF'],
  },
  {
    id: 'crear-plantillas',
    icono: '🧩',
    titulo: 'Crear mediante plantillas',
    parrafos: [
      'Nuestras actividades se crean mediante un sistema de plantillas.',
      'Estas plantillas incluyen clásicos familiares como Cuestionario y Crucigrama.',
      'Para hacer una nueva actividad, puedes comenzar seleccionando tu plantilla y, a continuación, introducir el contenido. Es fácil y significa que puede crear una actividad totalmente interactiva en apenas un par de minutos.',
    ],
    chips: ['1. Elige plantilla', '2. Escribe tu contenido', '3. ¡A jugar!'],
  },
  {
    id: 'cambio-plantilla',
    icono: '🔄',
    titulo: 'Cambio de plantilla',
    parrafos: [
      'Una vez hayas creado una actividad, puede cambiarla a una plantilla diferente con un solo clic. Esto te ahorra tiempo y es ideal para la diferenciación y el refuerzo.',
      'Por ejemplo, si has creado una actividad de Parejas basada en nombres de las formas, podrías convertirla en un Crucigrama con exactamente los mismos nombres de formas.',
      'De la misma manera, podemos convertir tu recurso en un Cuestionario o una Sopa de letras, así como otras muchas posibilidades.',
    ],
    chips: ['Parejas', '→ Crucigrama', '→ Cuestionario', '→ Sopa de letras'],
  },
  {
    id: 'editar',
    icono: '✏️',
    titulo: 'Editar cualquier actividad',
    parrafos: [
      'No tienes por qué conformarte con actividades precreadas. Si encuentras una actividad pero no encaja perfectamente, puedes personalizar fácilmente el material para adaptarlo a tu clase y estilo de enseñanza.',
    ],
  },
  {
    id: 'estilos',
    icono: '🎨',
    titulo: 'Estilos y opciones visuales',
    parrafos: [
      'Los interactivos se pueden presentar en diferentes estilos visuales. Cada estilo visual cambia la apariencia con diferentes gráficos, fuentes y sonidos.',
      'También encontrarás más opciones para configurar un temporizador o cambiar el juego.',
      'Los imprimibles también tienen opciones. Por ejemplo, puedes cambiar la fuente o imprimir varias copias por página.',
    ],
    chips: ['Gráficos', 'Fuentes', 'Sonidos', 'Temporizador'],
  },
  {
    id: 'tareas',
    icono: '📝',
    titulo: 'Tareas para alumnos',
    parrafos: [
      'Las actividades de ProfeJuega pueden utilizarse como tareas que deben completar los alumnos. Cuando un profesor pone una tarea, se dirige a los alumnos a esa una actividad sin la distracción de visitar la página principal de actividades.',
      'Esta función se puede usar en clase, donde los alumnos tienen acceso a sus propios dispositivos, o como una forma de asignar deberes.',
      'Los resultados de cada alumno se registran y se ponen a disposición del profesor.',
    ],
    chips: ['En clase', 'Deberes', 'Resultados por alumno'],
  },
];

export default function Funciones({ onIr }) {
  return (
    <>
      <section className="funciones-cabecera">
        <h1>Funciones</h1>
        <p className="hero-texto">
          Todo lo que puedes hacer con ProfeJuega para planificar en menos tiempo.
        </p>
      </section>

      <div className="funciones">
        {FUNCIONES.map((f, i) => (
          <section
            key={f.id}
            className={i % 2 ? 'funcion funcion-inversa' : 'funcion'}
            aria-labelledby={`f-${f.id}`}
          >
            <div className="funcion-visual" aria-hidden="true">
              <span className="funcion-icono">{f.icono}</span>
              {f.chips && (
                <span className="chips">
                  {f.chips.map((c) => (
                    <span key={c} className="chip">{c}</span>
                  ))}
                </span>
              )}
            </div>
            <div className="funcion-texto">
              <h2 id={`f-${f.id}`}>{f.titulo}</h2>
              {f.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="funciones-final">
        <h2>¿Lista para ahorrar tiempo?</h2>
        <button type="button" className="btn btn-primario btn-grande" onClick={() => onIr('registro')}>
          Crear mi primera actividad
        </button>
      </section>
    </>
  );
}
