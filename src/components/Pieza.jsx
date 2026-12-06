import { arrastre } from './arrastre.js';

// Pieza que se puede elegir con clic o arrastrar. Es un div con role="button" porque
// un <button> arrastrable no funciona igual en todos los navegadores.
export default function Pieza({
  id,
  seleccionada = false,
  desactivada = false,
  onElegir,
  className = '',
  children,
  ...resto
}) {
  const elegir = () => {
    if (!desactivada) onElegir(id);
  };

  return (
    <div
      role="button"
      tabIndex={desactivada ? -1 : 0}
      aria-pressed={seleccionada}
      aria-disabled={desactivada}
      draggable={!desactivada}
      className={`pieza ${seleccionada ? 'seleccionada' : ''} ${className}`.trim()}
      onClick={elegir}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          elegir();
        }
      }}
      onDragStart={(e) => {
        if (desactivada) {
          e.preventDefault();
          return;
        }
        arrastre.id = id;
        if (e.dataTransfer) {
          e.dataTransfer.setData('text/plain', String(id));
          e.dataTransfer.effectAllowed = 'move';
        }
        onElegir(id);
      }}
      onDragEnd={() => {
        arrastre.id = null;
      }}
      {...resto}
    >
      {children}
    </div>
  );
}
