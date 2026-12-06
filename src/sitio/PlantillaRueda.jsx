import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Gira la ruleta es una rueda que tú llenas: escribes los elementos, la ruleta los reparte en sectores del mismo tamaño y los niños la hacen girar para ver dónde se detiene.',
  'Cada sector puede llevar un texto y un dibujo: un reto, un nombre, un color, una letra o un turno. Al detenerse, el resultado se muestra en grande y se lee en voz alta. Si prefieres que no se repita, puedes marcar los que ya salieron para que no vuelvan a tocar.',
  'Sirve para elegir turnos, repartir roles o decidir qué actividad sigue, de forma justa y divertida. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaRueda(props) {
  return (
    <PaginaPlantilla
      icono="🎡"
      titulo="Gira la ruleta"
      parrafos={PARRAFOS}
      rutaCrear="creador-rueda"
      juegoEjemplo="rueda"
      {...props}
    />
  );
}
