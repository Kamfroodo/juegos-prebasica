// Barra superior del sitio para docentes. "vista" es la sección activa; "onIr" cambia de sección.
export const SECCIONES = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'funciones', texto: 'Funciones' },
  { id: 'planes', texto: 'Planes' },
];

export default function Barra({ vista, onIr }) {
  const boton = (id, texto, clase = 'enlace') => (
    <button
      type="button"
      className={clase}
      aria-current={vista === id ? 'page' : undefined}
      onClick={() => onIr(id)}
    >
      {texto}
    </button>
  );

  return (
    <header className="barra">
      <button type="button" className="marca" onClick={() => onIr('inicio')}>
        <span aria-hidden="true">🌈</span> ProfeJuega
      </button>
      <nav aria-label="Principal" className="barra-nav">
        {SECCIONES.map((s) => (
          <span key={s.id}>{boton(s.id, s.texto)}</span>
        ))}
      </nav>
      <div className="barra-cuenta">
        {boton('registro', 'Registro', 'enlace')}
        {boton('login', 'Iniciar sesión', 'btn btn-primario')}
      </div>
    </header>
  );
}
