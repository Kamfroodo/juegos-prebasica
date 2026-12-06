import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Arma tus propios juegos para unir en pocos minutos. Prepara actividades de arrastrar y soltar para lo que estés trabajando: vocabulario, números, formas, colores o ciencias. Los niños emparejan palabras con sus significados, preguntas con respuestas o dibujos con sus nombres.',
  'No necesitas saber de diseño. Escribe tu contenido y ProfeJuega lo convierte al instante en una actividad lista para jugar. Pensado para docentes que quieren dedicar menos tiempo a preparar y más a enseñar. Empieza desde cero o parte de un ejemplo para adaptarlo.',
  'Cada pareja bien unida recibe respuesta al momento, y los errores no se castigan: el niño simplemente lo intenta otra vez. Crea tu primer juego para unir y pruébalo con tu curso hoy mismo.',
];

export default function PlantillaUnir(props) {
  return (
    <PaginaPlantilla
      icono="🔗"
      titulo="Creador de juegos para unir"
      parrafos={PARRAFOS}
      rutaCrear="creador-unir"
      juegoEjemplo="unir-parejas"
      {...props}
    />
  );
}
