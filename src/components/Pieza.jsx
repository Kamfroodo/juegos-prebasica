import { arrastre } from './arrastre.js';

// Inclina la ficha hacia el mouse (efecto 3D). Solo con mouse y sin "reducir movimiento".
const inclinar = (e) => {
  if (e.pointerType !== 'mouse' || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
  el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
};
const enderezar = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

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
      onPointerMove={desactivada ? undefined : inclinar}
      onPointerLeave={enderezar}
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
