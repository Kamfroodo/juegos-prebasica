import { useState } from 'react';
import { JUEGOS } from './juegos/index.js';
import Barra from './sitio/Barra.jsx';
import Inicio from './sitio/Inicio.jsx';
import Funciones from './sitio/Funciones.jsx';
import Planes from './sitio/Planes.jsx';
import Registro from './sitio/Registro.jsx';
import Login from './sitio/Login.jsx';
import PlantillaUnir from './sitio/PlantillaUnir.jsx';
import CreadorUnir from './sitio/CreadorUnir.jsx';
import PlantillaCuestionario from './sitio/PlantillaCuestionario.jsx';
import CreadorCuestionario from './sitio/CreadorCuestionario.jsx';
import UnirParejas from './juegos/unirParejas/UnirParejas.jsx';
import Cuestionario from './juegos/cuestionario/Cuestionario.jsx';
import PlantillaFlash from './sitio/PlantillaFlash.jsx';
import CreadorFlash from './sitio/CreadorFlash.jsx';
import TarjetasFlash from './juegos/tarjetasFlash/TarjetasFlash.jsx';

// Pantallas del sitio, además de Inicio (que necesita los juegos y se dibuja aparte).
// Las de la barra son funciones, planes, registro y login; las demás se abren desde otras pantallas.
const SECCIONES = {
  funciones: Funciones,
  planes: Planes,
  registro: Registro,
  login: Login,
  'plantilla-unir': PlantillaUnir,
  'creador-unir': CreadorUnir,
  'plantilla-cuestionario': PlantillaCuestionario,
  'creador-cuestionario': CreadorCuestionario,
  'plantilla-flash': PlantillaFlash,
  'creador-flash': CreadorFlash,
};

// Juegos que no son demos de la portada: se abren desde la página de su plantilla.
const JUEGOS_DE_PLANTILLA = { 'unir-parejas': UnirParejas, cuestionario: Cuestionario, 'tarjetas-flash': TarjetasFlash };

export default function App({ juegos = JUEGOS }) {
  const [vista, setVista] = useState('inicio');
  const [jugando, setJugando] = useState(null); // { id, props } mientras hay un juego en pantalla
  const Componente = jugando && (juegos.find((j) => j.id === jugando.id)?.Componente ?? JUEGOS_DE_PLANTILLA[jugando.id]);
  const Seccion = SECCIONES[vista];

  return (
    <>
      {/* El sitio queda montado (solo oculto) mientras se juega, para no perder lo que la docente estaba escribiendo. */}
      <div className="sitio" hidden={Boolean(Componente)}>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Barra vista={vista} onIr={setVista} />
        <main id="contenido" tabIndex={-1}>
          {Seccion ? (
            <Seccion onIr={setVista} onJugar={(id, props) => setJugando({ id, props })} />
          ) : (
            <Inicio juegos={juegos} onJugar={(id) => setJugando({ id })} onIr={setVista} />
          )}
        </main>
      </div>

      {Componente && (
        <main className="pantalla">
          <button
            type="button"
            className="boton-grande volver"
            aria-label="Volver"
            onClick={() => setJugando(null)}
          >
            🏠
          </button>
          <Componente {...jugando.props} />
        </main>
      )}
    </>
  );
}
