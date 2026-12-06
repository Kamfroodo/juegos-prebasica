import { useRef, useState } from 'react';
import BotonGoogle from './BotonGoogle.jsx';

// Reglas del formulario: ambos campos son obligatorios. Devuelve { campo: mensaje }.
export function validarLogin({ usuario, clave }) {
  const errores = {};
  if (!usuario.trim()) errores.usuario = 'Escribe tu correo electrónico o nombre de usuario.';
  if (!clave) errores.clave = 'Escribe tu contraseña.';
  return errores;
}

export default function Login({ onIr }) {
  const [datos, setDatos] = useState({ usuario: '', clave: '', recordar: false });
  const [errores, setErrores] = useState({});
  const [aviso, setAviso] = useState('');
  const refs = useRef({});

  const cambiar = (campo) => (e) => {
    const valor = campo === 'recordar' ? e.target.checked : e.target.value;
    setDatos((d) => ({ ...d, [campo]: valor }));
    if (errores[campo]) setErrores((er) => ({ ...er, [campo]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const nuevos = validarLogin(datos);
    setErrores(nuevos);
    const primero = ['usuario', 'clave'].find((c) => nuevos[c]);
    if (primero) {
      setAviso('');
      refs.current[primero]?.focus();
      return;
    }
    // Todavía no hay servidor: no se envía ni se guarda nada.
    setDatos((d) => ({ ...d, clave: '' }));
    setAviso('Tus datos están completos, pero el inicio de sesión todavía no está conectado a un servidor, así que no se inició sesión.');
  };

  const campo = (id, etiqueta, tipo, autoComplete) => (
    <div className="campo">
      <label htmlFor={`login-${id}`}>{etiqueta}</label>
      <input
        id={`login-${id}`}
        ref={(el) => { refs.current[id] = el; }}
        type={tipo}
        value={datos[id]}
        onChange={cambiar(id)}
        autoComplete={autoComplete}
        aria-invalid={errores[id] ? 'true' : undefined}
        aria-describedby={errores[id] ? `login-${id}-error` : undefined}
      />
      {errores[id] && <p id={`login-${id}-error`} className="campo-error">{errores[id]}</p>}
    </div>
  );

  return (
    <section className="seccion formulario-pagina">
      <form className="tarjeta-form" onSubmit={enviar} noValidate aria-labelledby="login-titulo">
        <h1 id="login-titulo">Inicia sesión</h1>
        <p className="subtitulo">Qué bueno verte de nuevo.</p>

        <BotonGoogle texto="Continuar con Google" />

        <p className="separador"><span>o con tu cuenta</span></p>

        {campo('usuario', 'Correo electrónico o nombre de usuario', 'text', 'username')}
        {campo('clave', 'Contraseña', 'password', 'current-password')}

        <div className="fila-opciones">
          <label className="campo-check-simple" htmlFor="login-recordar">
            <input
              id="login-recordar"
              type="checkbox"
              checked={datos.recordar}
              onChange={cambiar('recordar')}
            />
            ¿Recordarme?
          </label>
          <button
            type="button"
            className="enlace-texto"
            onClick={() => setAviso('La recuperación de contraseña todavía no está disponible.')}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <button type="submit" className="btn btn-primario btn-grande">Iniciar sesión</button>

        {aviso && <p className="aviso-form" role="status">{aviso}</p>}

        <p className="form-pie">
          ¿Aún no tienes cuenta?{' '}
          <button type="button" className="enlace-texto" onClick={() => onIr('registro')}>
            Regístrate
          </button>
        </p>
      </form>
    </section>
  );
}
