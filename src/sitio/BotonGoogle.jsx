import { useState } from 'react';

// Botón "con Google" de Registro e Inicio de sesión. Todavía no está conectado a Google:
// al hacer clic solo avisa que no está disponible.
export default function BotonGoogle({ texto }) {
  const [aviso, setAviso] = useState(false);
  return (
    <>
      <button type="button" className="btn-google" onClick={() => setAviso(true)}>
        <span className="google-g" aria-hidden="true">G</span> {texto}
      </button>
      {aviso && (
        <p className="aviso-form" role="status">
          El acceso con Google todavía no está disponible. Por ahora usa el formulario.
        </p>
      )}
    </>
  );
}
