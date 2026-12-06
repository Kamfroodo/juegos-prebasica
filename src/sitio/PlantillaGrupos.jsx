import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Clasifica en grupos sirve para trabajar categorías: tú defines los grupos, como frutas, animales o transportes, y los niños llevan cada elemento al grupo al que pertenece.',
  'Escribe el nombre de cada grupo, agrega sus elementos con un dibujo y la actividad queda lista para jugar. Cada pieza se arrastra hasta su grupo, o se pulsa y luego se pulsa el grupo. Si se equivoca, la pieza simplemente espera otro intento.',
  'No hay nada que instalar: se juega directo en el navegador. Sirve para repasar colores, formas, números o cualquier categoría que quieras reforzar con tu grupo.',
];

export default function PlantillaGrupos(props) {
  return (
    <PaginaPlantilla
      icono="🧺"
      titulo="Clasifica en grupos"
      parrafos={PARRAFOS}
      rutaCrear="creador-grupos"
      juegoEjemplo="clasificar"
      {...props}
    />
  );
}
