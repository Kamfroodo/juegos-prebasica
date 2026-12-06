import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Las Tarjetas flash son una forma sencilla de repasar: cada tarjeta tiene una indicación en el anverso y la respuesta en el reverso.',
  'La docente escribe sus tarjetas, y los estudiantes las dan vuelta una a una para ponerse a prueba. Se pueden mezclar para repasar en otro orden.',
  'Los estudiantes no necesitan ninguna app. Sirve para cualquier asignatura, curso y dispositivo.',
];

export default function PlantillaFlash(props) {
  return (
    <PaginaPlantilla
      icono="🃏"
      titulo="Tarjetas flash"
      parrafos={PARRAFOS}
      rutaCrear="creador-flash"
      juegoEjemplo="tarjetas-flash"
      {...props}
    />
  );
}
