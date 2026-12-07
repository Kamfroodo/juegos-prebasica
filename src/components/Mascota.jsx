import './mascota.css';

// "Bloqui": un personaje de bloques, dibujado en SVG (sin imágenes ni librerías).
// estado: 'quieta' (respira), 'atenta' (mira el tablero), 'celebra' (salta con los brazos arriba) o 'duda' (ladea la cabeza).
// Es decorativo: el significado ya está en el texto y los sonidos del juego.
export default function Mascota({ estado = 'quieta', tamano = '9rem' }) {
  return (
    <svg
      className={`mascota mascota-${estado}`}
      style={{ width: tamano, height: tamano }}
      viewBox="0 0 120 140"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse className="mascota-sombra" cx="60" cy="134" rx="30" ry="5" />
      <g className="mascota-cuerpo">
        {/* piernas */}
        <rect x="38" y="92" width="19" height="34" rx="4" fill="#3b5bdb" stroke="#2b2140" strokeWidth="3" />
        <rect x="63" y="92" width="19" height="34" rx="4" fill="#3b5bdb" stroke="#2b2140" strokeWidth="3" />
        {/* brazo izquierdo */}
        <g className="mascota-brazo-izq">
          <rect x="14" y="56" width="18" height="38" rx="4" fill="#ffd43b" stroke="#2b2140" strokeWidth="3" />
        </g>
        {/* brazo derecho */}
        <g className="mascota-brazo-der">
          <rect x="88" y="56" width="18" height="38" rx="4" fill="#ffd43b" stroke="#2b2140" strokeWidth="3" />
        </g>
        {/* torso */}
        <rect x="34" y="54" width="52" height="42" rx="5" fill="#ff6b6b" stroke="#2b2140" strokeWidth="3" />
        <rect x="50" y="64" width="20" height="14" rx="3" fill="#fff" opacity="0.85" />
        {/* cabeza */}
        <g className="mascota-cabeza">
          <rect x="30" y="8" width="60" height="48" rx="8" fill="#ffd43b" stroke="#2b2140" strokeWidth="3" />
          <rect x="30" y="8" width="60" height="14" rx="6" fill="#7048e8" stroke="#2b2140" strokeWidth="3" />
          <circle className="mascota-ojo" cx="46" cy="36" r="5" fill="#2b2140" />
          <circle className="mascota-ojo" cx="74" cy="36" r="5" fill="#2b2140" />
          <circle cx="47.5" cy="34.5" r="1.6" fill="#fff" />
          <circle cx="75.5" cy="34.5" r="1.6" fill="#fff" />
          <path className="mascota-boca" d="M48 46 Q60 56 72 46" fill="none" stroke="#2b2140" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="44" r="4" fill="#ff8787" opacity="0.7" />
          <circle cx="82" cy="44" r="4" fill="#ff8787" opacity="0.7" />
        </g>
      </g>
    </svg>
  );
}
