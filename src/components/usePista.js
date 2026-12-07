import { useEffect, useRef } from 'react';

// Pistas de Bloqui. Un juego dice cómo ayudar con usePista(() => ({ resaltar: ['clave'], decir: 'texto' })):
// "resaltar" son valores de data-pista de los elementos que deben brillar y "decir", lo que Bloqui comenta.
// Devolver null significa "no hay nada que ayudar ahora". Solo un juego está en pantalla a la vez.
// Cuántos errores seguidos (sin ningún acierto en medio) hacen que Bloqui ofrezca una pista.
export const ERRORES_PARA_PISTA = 3;

let proveedor = null;

export function usePista(obtener) {
  const ultima = useRef(obtener);
  ultima.current = obtener;
  useEffect(() => {
    const mio = () => ultima.current();
    proveedor = mio;
    return () => {
      if (proveedor === mio) proveedor = null;
    };
  }, []);
}

export const hayPista = () => proveedor !== null;
export const pedirPista = () => (proveedor ? proveedor() : null);

// Hace brillar unos segundos los elementos marcados con data-pista="clave".
export function resaltarTemporal(claves, ms = 3500, raiz = document) {
  const elementos = claves.flatMap((c) => [...raiz.querySelectorAll(`[data-pista="${c}"]`)]);
  elementos.forEach((el) => el.classList.add('pista-bloqui'));
  setTimeout(() => elementos.forEach((el) => el.classList.remove('pista-bloqui')), ms);
  return elementos;
}
