import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Arma la oración es una plantilla para ordenar palabras: el juego toma cada oración que escribes, separa sus palabras, las muestra revueltas y los niños las colocan en el orden correcto.',
  'Tú escribes oraciones cortas, de hasta ocho palabras. Cada palabra se arrastra hasta su lugar, o se pulsa y luego se pulsa el lugar. Cuando todos los lugares están llenos, las palabras bien puestas quedan fijas y las demás se marcan para cambiarlas, sin castigo. Al terminar, la oración se lee completa en voz alta.',
  'Sirve para trabajar el orden de las palabras, la lectura inicial y la comprensión de frases simples. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaOracion(props) {
  return (
    <PaginaPlantilla
      icono="↔️"
      titulo="Arma la oración"
      parrafos={PARRAFOS}
      rutaCrear="creador-oracion"
      juegoEjemplo="oracion"
      {...props}
    />
  );
}
