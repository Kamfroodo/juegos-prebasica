import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Crea juegos para unir en minutos con nuestro creador. Prepara actividades de arrastrar y soltar para cualquier asignatura: vocabulario, idiomas, repaso de matemáticas o conceptos de ciencias. Los estudiantes unen palabras con definiciones, preguntas con respuestas o imágenes con etiquetas.',
  'Crea tu propio juego para unir sin saber de diseño. Elige tu contenido y ProfeJuega crea al instante una actividad profesional. Perfecto para profesores que quieren preparar menos y enseñar más. Usa actividades ya hechas por miles de profesores o crea juegos para unir en línea desde cero.',
  'Funciona en cualquier dispositivo: ordenador, tableta o móvil. Los estudiantes reciben respuesta inmediata al unir parejas. Crea ya tu primer juego para unir y compártelo con tu clase en minutos.',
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
