import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Ordena las letras es una plantilla para armar palabras: tú escribes una palabra o una frase corta, el juego revuelve sus letras y los niños las llevan a su casilla hasta formarla.',
  'Cada palabra puede llevar un dibujo grande que ayude a adivinarla. Las letras se arrastran a su casilla, o se pulsan y luego se pulsa la casilla. Si una letra no va ahí, simplemente vuelve a intentarlo, sin castigo. Cuando la palabra queda completa, se lee en voz alta. En las frases, los espacios entre palabras ya vienen puestos.',
  'Sirve para trabajar el nombre propio, el vocabulario del tema de la semana o las primeras palabras escritas. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaLetras(props) {
  return (
    <PaginaPlantilla
      icono="🔤"
      titulo="Ordena las letras"
      parrafos={PARRAFOS}
      rutaCrear="creador-letras"
      juegoEjemplo="armar-palabra"
      {...props}
    />
  );
}
