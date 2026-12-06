import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Busca la pareja es una plantilla de asociación: en pantalla aparece una pista y los niños deben encontrar, entre varias respuestas, la que le corresponde.',
  'Tú escribes las parejas, cada una con su pista y su respuesta, con texto, con dibujo o con ambos. Cada respuesta acertada desaparece y aparece la pista siguiente, hasta que no queda ninguna. Si se equivocan, la respuesta se queda y pueden intentarlo otra vez.',
  'Sirve para relacionar animales con lo que dicen o producen, objetos con su uso, números con su cantidad o cualquier par de ideas. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaPareja(props) {
  return (
    <PaginaPlantilla
      icono="🐑"
      titulo="Busca la pareja"
      parrafos={PARRAFOS}
      rutaCrear="creador-pareja"
      juegoEjemplo="busca-pareja"
      {...props}
    />
  );
}
