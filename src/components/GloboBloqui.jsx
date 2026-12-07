import './escenas.css';

// Globo de diálogo de Bloqui que ofrece una pista. Los botones son grandes porque juegan niños de 4 y 5 años.
export default function GloboBloqui({ alAceptar, alRechazar }) {
  return (
    <div className="globo-bloqui" role="group" aria-label="Bloqui ofrece una pista">
      <p>¿Quieres una pista?</p>
      <div className="globo-bloqui-botones">
        <button type="button" className="globo-si" onClick={alAceptar}>¡Sí, ayúdame!</button>
        <button type="button" className="globo-no" onClick={alRechazar}>No, gracias</button>
      </div>
    </div>
  );
}
