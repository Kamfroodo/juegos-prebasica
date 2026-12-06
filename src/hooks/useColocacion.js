import { useCallback, useState } from 'react';

// Maneja "elegir una pieza y luego un destino" (clic + clic) y también el arrastre:
// - elegir(id): elige la pieza; si ya estaba elegida, la deselecciona.
// - soltar(destinoId, piezaId = seleccionada): coloca la pieza; sin pieza no hace nada.
export function useColocacion(alColocar) {
  const [seleccionada, setSeleccionada] = useState(null);

  const elegir = useCallback((id) => {
    setSeleccionada((actual) => (actual === id ? null : id));
  }, []);

  const soltar = useCallback(
    (destinoId, piezaId = seleccionada) => {
      if (piezaId === null || piezaId === undefined) return;
      alColocar(piezaId, destinoId);
      setSeleccionada(null);
    },
    [alColocar, seleccionada],
  );

  return { seleccionada, elegir, soltar };
}
