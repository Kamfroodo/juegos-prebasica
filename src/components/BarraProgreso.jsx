import './escenas.css';

// Barra de progreso con trofeo al final. "valor" de "total" elementos hechos.
// El relleno crece con transform (scaleX), que es lo más liviano de animar.
export default function BarraProgreso({ valor, total, etiqueta = 'Progreso' }) {
  const parte = total > 0 ? Math.min(valor / total, 1) : 0;
  return (
    <div
      className="progreso"
      role="progressbar"
      aria-label={etiqueta}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={valor}
    >
      <div className="progreso-pista">
        <div className="progreso-relleno" style={{ transform: `scaleX(${parte})` }} />
      </div>
      <span className={parte >= 1 ? 'progreso-trofeo completo' : 'progreso-trofeo'} aria-hidden="true">🏆</span>
    </div>
  );
}
