import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Las Tarjetas flash son una manera simple de repasar: cada tarjeta muestra una pista por delante y la respuesta por detrás.',
  'Tú escribes las tarjetas y los niños las van dando vuelta una a una para comprobar lo que recuerdan. También puedes mezclarlas para repasar en un orden distinto cada vez.',
  'No hay nada que instalar: se juega directo en el navegador. Sirve para cualquier tema que quieras reforzar con tu grupo.',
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
