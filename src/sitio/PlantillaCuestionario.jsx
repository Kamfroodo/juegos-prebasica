import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'La plantilla Cuestionario es un formato ya preparado con el que los profesores crean actividades de opción múltiple en minutos, los profesores introducen sus preguntas y respuestas y juegan la actividad al momento.',
  'El mismo contenido se puede convertir en un Juego de concurso, Tarjetas didácticas o una hoja de trabajo imprimible con un clic.',
  'Los estudiantes no necesitan ninguna app. Sirve para cualquier asignatura, curso y dispositivo.',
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
