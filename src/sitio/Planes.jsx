// Página "Planes". Los textos y precios son de la docente; para cambiarlos se edita la lista PLANES.
const PLANES = [
  {
    id: 'basico',
    nombre: 'Básico',
    precio: 'Gratis',
    periodo: 'solo con registro',
    descripcion: 'Para conocer ProfeJuega y ver cómo se juega.',
    beneficios: [
      'Prueba los demos de todas las plantillas',
      'Juega con tu curso en la pantalla del aula',
    ],
    boton: 'Registrarme',
  },
  {
    id: 'estandar',
    nombre: 'Estándar',
    precio: '$4.000',
    periodo: 'al mes',
    descripcion: 'Para usar a menudo nuestras plantillas más populares.',
    beneficios: [
      'Accede a recursos didácticos',
      'Crea y edita tus propias plantillas sin límite',
      'Crea contenido para tus clases al instante con IA',
      'Aumenta la participación con temporizadores, puntuación y más',
      'Imprime para dar clase sin conexión',
    ],
    boton: 'Elegir Estándar',
  },
  {
    id: 'pro',
    nombre: 'Pro',
    precio: '$5.000',
    periodo: 'al mes',
    descripcion: 'Para acceder sin límites a todos los recursos didácticos.',
    beneficios: [
      'Crea y edita tus propias plantillas sin límite',
      'Crea contenido para tus clases al instante con IA',
      'Aumenta la participación con temporizadores, puntuación y más',
      'Imprime para dar clase sin conexión',
      'Plantillas más para dar variedad a tus clases',
    ],
    boton: 'Elegir Pro',
    destacado: true,
  },
];

export default function Planes({ onIr }) {
  return (
    <>
      <section className="funciones-cabecera">
        <h1>Planes</h1>
        <p className="hero-texto">
          Empieza gratis y sube de plan cuando lo necesites.
        </p>
      </section>

      <section className="planes" aria-label="Planes disponibles">
        {PLANES.map((p) => (
          <article
            key={p.id}
            className={p.destacado ? 'plan plan-destacado' : 'plan'}
            aria-labelledby={`plan-${p.id}`}
          >
            <h2 id={`plan-${p.id}`}>{p.nombre}</h2>
            <p className="plan-precio">
              <strong>{p.precio}</strong> <span>{p.periodo}</span>
            </p>
            <p className="plan-descripcion">{p.descripcion}</p>
            <ul className="plan-lista">
              {p.beneficios.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <button
              type="button"
              className={p.destacado ? 'btn btn-primario btn-grande' : 'btn btn-claro btn-grande'}
              onClick={() => onIr('registro')}
            >
              {p.boton}
            </button>
          </article>
        ))}
      </section>
    </>
  );
}
