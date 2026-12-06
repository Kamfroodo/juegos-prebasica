import { arrastre } from './arrastre.js';

// Lugar donde se coloca una pieza: con clic (si hay una pieza elegida) o soltando una pieza arrastrada.
export default function Destino({ id, onSoltar, className = '', children, ...resto }) {
  return (
    <div
      role="button"
      tabIndex={0}
      className={`destino ${className}`.trim()}
      onClick={() => onSoltar(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSoltar(id);
        }
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const piezaId = arrastre.id;
        arrastre.id = null;
        onSoltar(id, piezaId === null ? undefined : piezaId);
      }}
      {...resto}
    >
      {children}
    </div>
  );
}
