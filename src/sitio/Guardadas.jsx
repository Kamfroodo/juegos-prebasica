import { useState } from 'react';

// Lista de actividades guardadas de un creador, con Jugar, Editar y Eliminar (con confirmación).
// "detalle" dice qué mostrar bajo el nombre (por ejemplo "2 rondas").
export default function Guardadas({ actividades, detalle, onJugar, onEditar, onEliminar }) {
  const [confirmando, setConfirmando] = useState(null);

  return (
    <div className="creador-guardadas">
      <h2>Tus actividades guardadas</h2>
      <p className="subtitulo">Se guardan en este navegador, en este computador.</p>
      {actividades.length === 0 ? (
        <p className="subtitulo">Todavía no has guardado ninguna.</p>
      ) : (
        <ul className="guardadas">
          {actividades.map((a) => (
            <li key={a.id} className="guardada">
              <span className="guardada-nombre">
                <strong>{a.titulo}</strong>
                <span>{detalle(a)}</span>
              </span>
              <span className="guardada-botones">
                <button type="button" className="btn btn-claro" aria-label={`Jugar ${a.titulo}`} onClick={() => onJugar(a)}>Jugar</button>
                <button type="button" className="btn btn-claro" aria-label={`Editar ${a.titulo}`} onClick={() => onEditar(a)}>Editar</button>
                {confirmando === a.id ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-peligro"
                      aria-label={`Confirmar eliminar ${a.titulo}`}
                      onClick={() => { setConfirmando(null); onEliminar(a.id); }}
                    >
                      Sí, eliminar
                    </button>
                    <button type="button" className="enlace-texto" onClick={() => setConfirmando(null)}>Cancelar</button>
                  </>
                ) : (
                  <button type="button" className="btn btn-claro" aria-label={`Eliminar ${a.titulo}`} onClick={() => setConfirmando(a.id)}>Eliminar</button>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
