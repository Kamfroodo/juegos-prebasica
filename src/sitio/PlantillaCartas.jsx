import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Saca una carta es un mazo que tú armas: escribes las cartas, el juego las baraja y los niños van sacando una por una, sin que ninguna se repita.',
  'Cada carta puede llevar un texto y un dibujo: un reto para hacer en la sala, una pregunta, una palabra, una letra o un turno. Al sacarla se lee en voz alta, y abajo quedan las que ya salieron. Cuando se acaba el mazo, se baraja de nuevo con un clic.',
  'Es ideal para repartir turnos o elegir la próxima actividad de forma justa. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaCartas(props) {
  return (
    <PaginaPlantilla
      icono="🎴"
      titulo="Saca una carta"
      parrafos={PARRAFOS}
      rutaCrear="creador-cartas"
      juegoEjemplo="cartas"
      {...props}
    />
  );
}
