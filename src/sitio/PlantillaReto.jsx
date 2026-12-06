import PaginaPlantilla from './PaginaPlantilla.jsx';

const PARRAFOS = [
  'Reto de preguntas convierte un cuestionario en una pequeña competencia contra el reloj: cada pregunta tiene un tiempo para responder, y el grupo va sumando puntos.',
  'Tú escribes las preguntas y eliges cuántos segundos hay para cada una. Los niños pueden usar dos comodines, una vez cada uno: el 50/50, que oculta respuestas incorrectas, y diez segundos más. La última pregunta puede ser de bonificación y valer el doble.',
  'Equivocarse o quedarse sin tiempo no resta puntos: se muestra la respuesta correcta y se sigue con la siguiente. Se juega directo en el navegador, sin instalar nada.',
];

export default function PlantillaReto(props) {
  return (
    <PaginaPlantilla
      icono="🏆"
      titulo="Reto de preguntas"
      parrafos={PARRAFOS}
      rutaCrear="creador-reto"
      juegoEjemplo="reto"
      {...props}
    />
  );
}
