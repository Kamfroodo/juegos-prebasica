import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Cuestionario es una plantilla lista para usar: escribes tus preguntas, agregas las respuestas posibles, marcas la correcta y tu curso puede jugar de inmediato. Así armas actividades de opción múltiple en pocos minutos.',
  'Más adelante podrás llevar el mismo contenido a otros formatos, como un juego de concurso, tarjetas didácticas o una hoja de trabajo para imprimir.',
  'Los niños no instalan nada: se juega directo en el navegador. Sirve para cualquier tema que quieras repasar con tu grupo.',
];

export default function PlantillaCuestionario(props) {
  return (
    <PaginaPlantilla
      icono="✅"
      titulo="Cuestionario"
      parrafos={PARRAFOS}
      rutaCrear="creador-cuestionario"
      juegoEjemplo="cuestionario"
      {...props}
    />
  );
}
