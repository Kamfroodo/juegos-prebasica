import { useId } from 'react';
import './mascota.css';

// Un bloque de madera pintado: cuerpo con degradado, canto (cara lateral más oscura), brillo arriba y borde fino.
// "tono" elige el degradado definido en <defs>. El canto se dibuja desplazado (dx, dy) detrás del bloque.
function Bloque({ x, y, w, h, r = 5, tono, canto, dx = 3, dy = 4, id }) {
  return (
    <g>
      <rect x={x + dx} y={y + dy} width={w} height={h} rx={r} fill={canto} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-${tono})`} stroke={canto} strokeWidth="1" />
      <rect x={x + 2.5} y={y + 2} width={w - 5} height={Math.min(7, h / 3)} rx={r - 1.5} fill="#fff" opacity="0.32" />
    </g>
  );
}

// "Bloqui": un personaje de bloques de madera, dibujado en SVG (sin imágenes ni librerías).
// estado: 'quieta' (respira), 'atenta' (mira el tablero), 'celebra' (salta con los brazos arriba) o 'duda' (ladea la cabeza).
// Con musica es Bloqui 2: audífonos, una radio a sus pies y notas que flotan.
// Es decorativo: el significado ya está en el texto y los sonidos del juego.
export default function Mascota({ estado = 'quieta', tamano = '9rem', musica = false }) {
  // Cada Mascota lleva sus propios ids de degradado: si dos comparten id (el sitio oculto y la del juego),
  // el navegador usa el del primero, que está en display:none, y los bloques se pintan sin color.
  const id = `bq${useId().replace(/:/g, '')}`;
  return (
    <svg
      className={`mascota mascota-${estado}`}
      style={{ width: tamano, height: tamano }}
      viewBox={musica ? '-26 -18 184 168' : '0 0 124 144'}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-amarillo`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffe45c" />
          <stop offset="1" stopColor="#f2b705" />
        </linearGradient>
        <linearGradient id={`${id}-rojo`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ff7a66" />
          <stop offset="1" stopColor="#d63a2a" />
        </linearGradient>
        <linearGradient id={`${id}-azul`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#5f8cf2" />
          <stop offset="1" stopColor="#2c4fc2" />
        </linearGradient>
        <linearGradient id={`${id}-morado`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#a070f5" />
          <stop offset="1" stopColor="#6131c8" />
        </linearGradient>
        <radialGradient id={`${id}-mejilla`}>
          <stop offset="0" stopColor="#ff8fa3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff8fa3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="mascota-sombra" cx="60" cy="138" rx="34" ry="5" />
      <g className="mascota-cuerpo">
        {/* piernas */}
        <Bloque id={id} x={38} y={96} w={20} h={34} tono="azul" canto="#1d3590" />
        <Bloque id={id} x={63} y={96} w={20} h={34} tono="azul" canto="#1d3590" />
        {/* brazos */}
        <g className="mascota-brazo-izq">
          <Bloque id={id} x={13} y={58} w={19} h={40} tono="amarillo" canto="#b98400" dx={-3} />
        </g>
        <g className="mascota-brazo-der">
          <Bloque id={id} x={89} y={58} w={19} h={40} tono="amarillo" canto="#b98400" />
        </g>
        {/* torso con su etiqueta blanca */}
        <Bloque id={id} x={34} y={56} w={52} h={44} tono="rojo" canto="#9a2418" />
        <rect x="47" y="68" width="26" height="15" rx="3.5" fill="#fff" opacity="0.95" />
        {/* cabeza: gorro morado, cara amarilla */}
        <g className="mascota-cabeza">
          <Bloque id={id} x={28} y={16} w={64} h={42} tono="amarillo" canto="#b98400" />
          <Bloque id={id} x={25} y={4} w={70} h={16} tono="morado" canto="#3f1c8f" r={4} />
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
          <circle cx="36" cy="46" r="6" fill={`url(#${id}-mejilla)`} />
          <circle cx="84" cy="46" r="6" fill={`url(#${id}-mejilla)`} />
          <path className="mascota-boca" d="M49 47 Q60 56 71 47" fill="none" stroke="#1b1424" strokeWidth="3.2" strokeLinecap="round" />
          {musica && (
            <g>
              <path d="M27 34 C24 -8, 96 -8, 93 34" fill="none" stroke="#a85a0c" strokeWidth="9" strokeLinecap="round" />
              <path d="M27 34 C24 -8, 96 -8, 93 34" fill="none" stroke="#f59a2f" strokeWidth="6" strokeLinecap="round" />
              <path d="M30 10 C44 -2, 76 -2, 90 10" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.4" />
              <rect x="16" y="24" width="15" height="32" rx="7" fill="#f59a2f" stroke="#7bbf3a" strokeWidth="3" />
              <rect x="89" y="24" width="15" height="32" rx="7" fill="#f59a2f" stroke="#7bbf3a" strokeWidth="3" />
              <rect x="19" y="28" width="5" height="12" rx="2.5" fill="#fff" opacity="0.4" />
              <rect x="92" y="28" width="5" height="12" rx="2.5" fill="#fff" opacity="0.4" />
            </g>
          )}
        </g>
      </g>
      {musica && (
        <>
          <g className="mascota-radio">
            <rect x="99" y="115" width="22" height="8" rx="3" fill="none" stroke="#2c4fc2" strokeWidth="2.6" />
            <rect x="92" y="122" width="38" height="18" rx="4" fill="#d63a2a" stroke="#9a2418" strokeWidth="1" />
            <circle cx="100" cy="132" r="5.6" fill="#f2b705" stroke="#8a6100" strokeWidth="1" />
            <circle cx="100" cy="132" r="2.4" fill="#4a3a10" />
            <circle cx="122" cy="132" r="5.6" fill="#f2b705" stroke="#8a6100" strokeWidth="1" />
            <circle cx="122" cy="132" r="2.4" fill="#4a3a10" />
            <rect x="105" y="127" width="12" height="9" rx="2" fill="#4f7cf0" />
          </g>
          <g className="mascota-notas" fontWeight="800">
            <text className="mascota-nota n1" x="-16" y="40" fontSize="19" fill="#ef6a8a">♪</text>
            <text className="mascota-nota n2" x="-22" y="76" fontSize="24" fill="#8f6bd6">♫</text>
            <text className="mascota-nota n3" x="128" y="22" fontSize="22" fill="#34b98a">♫</text>
            <text className="mascota-nota n4" x="138" y="62" fontSize="19" fill="#f2a60a">♪</text>
            <text className="mascota-nota n5" x="126" y="92" fontSize="17" fill="#4f7cf0">♪</text>
          </g>
        </>
      )}
    </svg>
  );
}
