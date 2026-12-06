import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Cajas sorpresa es una plantilla de descubrimiento: en pantalla hay varias cajas de regalo cerradas y, dentro de cada una, un elemento que tú escribes.',
  'Los niños tocan las cajas de una en una para abrirlas y ver qué había dentro, con su dibujo y su texto, que además se lee en voz alta. Cada vez que se juega, las sorpresas se reparten de nuevo en otras cajas.',
  'Sirve para presentar el tema del día, repasar vocabulario, repartir turnos o premiar al grupo con una sorpresa. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaCajas(props) {
  return (
    <PaginaPlantilla
      icono="🎁"
      titulo="Cajas sorpresa"
      parrafos={PARRAFOS}
      rutaCrear="creador-cajas"
      juegoEjemplo="cajas"
      {...props}
    />
  );
}
