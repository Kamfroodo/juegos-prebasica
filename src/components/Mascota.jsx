import './mascota.css';

// Un bloque de madera pintado: cuerpo con degradado, canto (cara lateral más oscura), brillo arriba y borde fino.
// "tono" elige el degradado definido en <defs>. El canto se dibuja desplazado (dx, dy) detrás del bloque.
function Bloque({ x, y, w, h, r = 5, tono, canto, dx = 3, dy = 4 }) {
  return (
    <g>
      <rect x={x + dx} y={y + dy} width={w} height={h} rx={r} fill={canto} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#bq-${tono})`} stroke={canto} strokeWidth="1" />
      <rect x={x + 2.5} y={y + 2} width={w - 5} height={Math.min(7, h / 3)} rx={r - 1.5} fill="#fff" opacity="0.32" />
    </g>
  );
}

// "Bloqui": un personaje de bloques de madera, dibujado en SVG (sin imágenes ni librerías).
// estado: 'quieta' (respira), 'atenta' (mira el tablero), 'celebra' (salta con los brazos arriba) o 'duda' (ladea la cabeza).
// Es decorativo: el significado ya está en el texto y los sonidos del juego.
export default function Mascota({ estado = 'quieta', tamano = '9rem' }) {
  return (
    <svg
      className={`mascota mascota-${estado}`}
      style={{ width: tamano, height: tamano }}
      viewBox="0 0 124 144"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="bq-amarillo" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffe45c" />
          <stop offset="1" stopColor="#f2b705" />
        </linearGradient>
        <linearGradient id="bq-rojo" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ff7a66" />
          <stop offset="1" stopColor="#d63a2a" />
        </linearGradient>
        <linearGradient id="bq-azul" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#5f8cf2" />
          <stop offset="1" stopColor="#2c4fc2" />
        </linearGradient>
        <linearGradient id="bq-morado" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#a070f5" />
          <stop offset="1" stopColor="#6131c8" />
        </linearGradient>
        <radialGradient id="bq-mejilla">
          <stop offset="0" stopColor="#ff8fa3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff8fa3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="mascota-sombra" cx="60" cy="138" rx="34" ry="5" />
      <g className="mascota-cuerpo">
        {/* piernas */}
        <Bloque x={38} y={96} w={20} h={34} tono="azul" canto="#1d3590" />
        <Bloque x={63} y={96} w={20} h={34} tono="azul" canto="#1d3590" />
        {/* brazos */}
        <g className="mascota-brazo-izq">
          <Bloque x={13} y={58} w={19} h={40} tono="amarillo" canto="#b98400" dx={-3} />
        </g>
        <g className="mascota-brazo-der">
          <Bloque x={89} y={58} w={19} h={40} tono="amarillo" canto="#b98400" />
        </g>
        {/* torso con su etiqueta blanca */}
        <Bloque x={34} y={56} w={52} h={44} tono="rojo" canto="#9a2418" />
        <rect x="47" y="68" width="26" height="15" rx="3.5" fill="#fff" opacity="0.95" />
        {/* cabeza: gorro morado, cara amarilla */}
        <g className="mascota-cabeza">
          <Bloque x={28} y={16} w={64} h={42} tono="amarillo" canto="#b98400" />
          <Bloque x={25} y={4} w={70} h={16} tono="morado" canto="#3f1c8f" r={4} />
          <g className="mascota-ojo">
            <ellipse cx="45" cy="36" rx="5.6" ry="6" fill="#1b1424" />
            <circle cx="47" cy="33.6" r="1.9" fill="#fff" />
            <circle cx="43.6" cy="38.6" r="0.9" fill="#fff" />
          </g>
          <g className="mascota-ojo">
            <ellipse cx="75" cy="36" rx="5.6" ry="6" fill="#1b1424" />
            <circle cx="77" cy="33.6" r="1.9" fill="#fff" />
            <circle cx="73.6" cy="38.6" r="0.9" fill="#fff" />
          </g>
          <circle cx="36" cy="46" r="6" fill="url(#bq-mejilla)" />
          <circle cx="84" cy="46" r="6" fill="url(#bq-mejilla)" />
          <path className="mascota-boca" d="M49 47 Q60 56 71 47" fill="none" stroke="#1b1424" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
