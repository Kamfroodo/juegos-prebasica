import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Rellena los espacios es una plantilla para completar frases: escribes un texto, dejas algunas palabras en blanco y los niños las colocan en su lugar.',
  'Pones entre corchetes las palabras que faltan, por ejemplo "El [gato] bebe [leche]", y la actividad queda lista para jugar. Cada palabra se arrastra hasta su hueco, o se pulsa y luego se pulsa el hueco. Si se equivoca, la palabra espera otro intento. Al terminar cada frase, se lee completa en voz alta.',
  'No hay nada que instalar: se juega directo en el navegador. Sirve para repasar vocabulario, rimas, canciones o cualquier texto corto que quieras trabajar con tu grupo.',
];

export default function PlantillaFrases(props) {
  return (
    <PaginaPlantilla
      icono="✏️"
      titulo="Rellena los espacios"
      parrafos={PARRAFOS}
      rutaCrear="creador-frases"
      juegoEjemplo="completar-frase"
      {...props}
    />
  );
}
