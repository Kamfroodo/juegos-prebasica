import { useRef, useState } from 'react';
import BotonGoogle from './BotonGoogle.jsx';

// Reglas del formulario de registro. Devuelve un objeto { campo: mensaje } (vacío si todo está bien).
export function validar({ correo, nombre, clave, clave2, acepta }) {
  const errores = {};
  if (!correo.trim()) errores.correo = 'Escribe tu correo electrónico.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) errores.correo = 'Revisa el correo: debería verse como nombre@ejemplo.com.';
  if (!nombre.trim()) errores.nombre = 'Escribe tu nombre.';
  if (!clave) errores.clave = 'Escribe una contraseña.';
  else if (clave.length < 8) errores.clave = 'La contraseña debe tener al menos 8 caracteres.';
  if (!clave2) errores.clave2 = 'Repite la contraseña.';
  else if (clave2 !== clave) errores.clave2 = 'Las contraseñas no coinciden.';
  if (!acepta) errores.acepta = 'Para registrarte debes aceptar las condiciones de uso.';
  return errores;
}

const VACIO = { correo: '', nombre: '', clave: '', clave2: '', acepta: false };
const ORDEN = ['correo', 'nombre', 'clave', 'clave2', 'acepta'];

export default function Registro({ onIr }) {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const refs = useRef({});

  const cambiar = (campo) => (e) => {
    const valor = campo === 'acepta' ? e.target.checked : e.target.value;
    setDatos((d) => ({ ...d, [campo]: valor }));
    // Al corregir un campo, su error desaparece.
    if (errores[campo]) setErrores((er) => ({ ...er, [campo]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const nuevos = validar(datos);
    setErrores(nuevos);
    const primero = ORDEN.find((c) => nuevos[c]);
    if (primero) {
      refs.current[primero]?.focus();
      return;
    }
    // Todavía no hay servidor: no se guarda nada ni se envía la contraseña a ninguna parte.
    setDatos(VACIO);
    setEnviado(true);
  };

  if (enviado) {
    return (
      <section className="seccion formulario-pagina">
        <div className="tarjeta-form" role="status">
          <h1>¡Todo bien con tus datos!</h1>
          <p>
            El formulario está listo, pero el registro todavía no está conectado a un servidor,
            así que por ahora <strong>no se creó ninguna cuenta</strong>.
          </p>
          <button type="button" className="btn btn-claro btn-grande" onClick={() => onIr('inicio')}>
            Volver al inicio
          </button>
        </div>
      </section>
    );
  }

  const campo = (id, etiqueta, tipo, autoComplete) => (
    <div className="campo">
      <label htmlFor={`reg-${id}`}>{etiqueta}</label>
      <input
        id={`reg-${id}`}
        ref={(el) => { refs.current[id] = el; }}
        type={tipo}
        value={datos[id]}
        onChange={cambiar(id)}
        autoComplete={autoComplete}
        aria-invalid={errores[id] ? 'true' : undefined}
        aria-describedby={errores[id] ? `reg-${id}-error` : undefined}
      />
      {errores[id] && <p id={`reg-${id}-error`} className="campo-error">{errores[id]}</p>}
    </div>
  );

  return (
    <section className="seccion formulario-pagina">
      <form className="tarjeta-form" onSubmit={enviar} noValidate aria-labelledby="reg-titulo">
        <h1 id="reg-titulo">Crea tu cuenta</h1>
        <p className="subtitulo">Es gratis y solo toma un minuto.</p>

        <BotonGoogle texto="Registrarme con Google" />

        <p className="separador"><span>o con tu correo</span></p>

        {campo('correo', 'Correo electrónico', 'email', 'email')}
        {campo('nombre', 'Nombre', 'text', 'name')}
        {campo('clave', 'Contraseña', 'password', 'new-password')}
        {campo('clave2', 'Confirmar contraseña', 'password', 'new-password')}

        <div className="campo campo-check">
          <label htmlFor="reg-acepta">
            <input
              id="reg-acepta"
              ref={(el) => { refs.current.acepta = el; }}
              type="checkbox"
              checked={datos.acepta}
              onChange={cambiar('acepta')}
              aria-invalid={errores.acepta ? 'true' : undefined}
              aria-describedby={errores.acepta ? 'reg-acepta-error' : undefined}
            />
            Acepto las condiciones de uso
          </label>
          {errores.acepta && <p id="reg-acepta-error" className="campo-error">{errores.acepta}</p>}
        </div>

        <button type="submit" className="btn btn-primario btn-grande">Registrarme</button>

        <p className="form-pie">
          ¿Ya tienes cuenta?{' '}
          <button type="button" className="enlace-texto" onClick={() => onIr('login')}>
            Inicia sesión
          </button>
        </p>
      </form>
    </section>
  );
}
