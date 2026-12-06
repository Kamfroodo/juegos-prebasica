import Guardadas from './Guardadas.jsx';

// Piezas que repiten todos los creadores de plantillas.

export function CampoTitulo({ id, valor, error, onCambiar }) {
  return (
    <div className="campo">
      <label htmlFor={id}>Nombre de la actividad</label>
      <input
        id={id}
        type="text"
        maxLength={60}
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} className="campo-error">{error}</p>}
    </div>
  );
}

export function AvisoErrores({ errores }) {
  return errores?.hayErrores ? (
    <p className="aviso-form aviso-error" role="alert">Revisa los campos marcados en rojo.</p>
  ) : null;
}

// Botones del pie, aviso y lista de actividades guardadas. `creador` es lo que devuelve useCreador.
export function PieCreador({ creador, detalle }) {
  const { borrador, aviso, probar, guardar, nueva, guardadas, jugarGuardada, editar, eliminar } = creador;
  return (
    <>
      <div className="creador-pie">
        <button type="button" className="btn btn-claro btn-grande" onClick={probar}>Probar el juego</button>
        <button type="button" className="btn btn-primario btn-grande" onClick={guardar}>Guardar actividad</button>
        {borrador.id && (
          <button type="button" className="enlace-texto" onClick={nueva}>Empezar una actividad nueva</button>
        )}
      </div>
      {aviso && <p className="aviso-form" role="status">{aviso}</p>}

      <Guardadas
        actividades={guardadas}
        detalle={detalle}
        onJugar={jugarGuardada}
        onEditar={editar}
        onEliminar={eliminar}
      />
    </>
  );
}
