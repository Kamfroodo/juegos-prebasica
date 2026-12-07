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
import Escenario from './components/Escenario.jsx';
import UnirParejas from './juegos/unirParejas/UnirParejas.jsx';
import Cuestionario from './juegos/cuestionario/Cuestionario.jsx';
import PlantillaFlash from './sitio/PlantillaFlash.jsx';
import CreadorFlash from './sitio/CreadorFlash.jsx';
import TarjetasFlash from './juegos/tarjetasFlash/TarjetasFlash.jsx';
import PlantillaGrupos from './sitio/PlantillaGrupos.jsx';
import CreadorGrupos from './sitio/CreadorGrupos.jsx';
import Clasificar from './juegos/clasificar/Clasificar.jsx';
import PlantillaFrases from './sitio/PlantillaFrases.jsx';
import CreadorFrases from './sitio/CreadorFrases.jsx';
import CompletarFrase from './juegos/completarFrase/CompletarFrase.jsx';
import PlantillaReto from './sitio/PlantillaReto.jsx';
import CreadorReto from './sitio/CreadorReto.jsx';
import Reto from './juegos/reto/Reto.jsx';
import PlantillaCartas from './sitio/PlantillaCartas.jsx';
import CreadorCartas from './sitio/CreadorCartas.jsx';
import Cartas from './juegos/cartas/Cartas.jsx';
import PlantillaPareja from './sitio/PlantillaPareja.jsx';
import CreadorPareja from './sitio/CreadorPareja.jsx';
import BuscaPareja from './juegos/buscaPareja/BuscaPareja.jsx';
import PlantillaRueda from './sitio/PlantillaRueda.jsx';
import CreadorRueda from './sitio/CreadorRueda.jsx';
import Rueda from './juegos/rueda/Rueda.jsx';
import PlantillaOracion from './sitio/PlantillaOracion.jsx';
import CreadorOracion from './sitio/CreadorOracion.jsx';
import OrdenarOracion from './juegos/ordenarOracion/OrdenarOracion.jsx';
import PlantillaLetras from './sitio/PlantillaLetras.jsx';
import CreadorLetras from './sitio/CreadorLetras.jsx';
import ArmarPalabra from './juegos/armarPalabra/ArmarPalabra.jsx';
import PlantillaCajas from './sitio/PlantillaCajas.jsx';
import CreadorCajas from './sitio/CreadorCajas.jsx';
import Cajas from './juegos/cajas/Cajas.jsx';
import PlantillaPatron from './sitio/PlantillaPatron.jsx';
import CreadorPatron from './sitio/CreadorPatron.jsx';
import Patron from './juegos/patron/Patron.jsx';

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
  'plantilla-grupos': PlantillaGrupos,
  'creador-grupos': CreadorGrupos,
  'plantilla-frases': PlantillaFrases,
  'creador-frases': CreadorFrases,
  'plantilla-reto': PlantillaReto,
  'creador-reto': CreadorReto,
  'plantilla-cartas': PlantillaCartas,
  'creador-cartas': CreadorCartas,
  'plantilla-pareja': PlantillaPareja,
  'creador-pareja': CreadorPareja,
  'plantilla-rueda': PlantillaRueda,
  'creador-rueda': CreadorRueda,
  'plantilla-oracion': PlantillaOracion,
  'creador-oracion': CreadorOracion,
  'plantilla-letras': PlantillaLetras,
  'creador-letras': CreadorLetras,
  'plantilla-cajas': PlantillaCajas,
  'creador-cajas': CreadorCajas,
  'plantilla-patron': PlantillaPatron,
  'creador-patron': CreadorPatron,
};

// Juegos que no son demos de la portada: se abren desde la página de su plantilla.
const JUEGOS_DE_PLANTILLA = { 'unir-parejas': UnirParejas, cuestionario: Cuestionario, 'tarjetas-flash': TarjetasFlash, clasificar: Clasificar, 'completar-frase': CompletarFrase, reto: Reto, cartas: Cartas, 'busca-pareja': BuscaPareja, rueda: Rueda, oracion: OrdenarOracion, 'armar-palabra': ArmarPalabra, cajas: Cajas, patron: Patron };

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
          {Componente === UnirParejas ? (
            <Componente {...jugando.props} />
          ) : (
            <Escenario>
              <Componente {...jugando.props} />
            </Escenario>
          )}
        </main>
      )}
    </>
  );
}
