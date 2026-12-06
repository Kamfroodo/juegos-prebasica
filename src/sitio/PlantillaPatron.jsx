import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Completa el patrón es una plantilla para trabajar secuencias: en pantalla aparece una fila de dibujos que se repiten con un orden, y al final queda un espacio vacío que los niños deben completar.',
  'Tú escribes la secuencia, por ejemplo rojo, azul, rojo, azul, rojo, y el dibujo que falta. Si quieres, agregas dibujos equivocados; si no, el juego usa los otros dibujos de la secuencia. El niño arrastra la opción que cree correcta hasta el espacio, o la pulsa y luego pulsa el espacio. Si no era, la opción simplemente queda a un lado para otro intento.',
  'Sirve para el pensamiento lógico y matemático: patrones de colores, formas, animales o cualquier dibujo. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaPatron(props) {
  return (
    <PaginaPlantilla
      icono="🔁"
      titulo="Completa el patrón"
      parrafos={PARRAFOS}
      rutaCrear="creador-patron"
      juegoEjemplo="patron"
      {...props}
    />
  );
}
