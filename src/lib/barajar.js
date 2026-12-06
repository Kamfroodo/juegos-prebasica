// Devuelve una copia de la lista en orden aleatorio (Fisher-Yates). No modifica la original.
export function barajar(lista, azar = Math.random) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Como barajar, pero evita devolver el mismo orden que el original (comparando con `clave`).
// Si no hay forma de cambiar el orden (listas de 0 o 1 elementos, o todos iguales), devuelve una copia.
export function barajarDistinto(lista, azar = Math.random, clave = (x) => x) {
  const original = lista.map(clave);
  const esIgual = (arr) => arr.every((el, i) => clave(el) === original[i]);

  for (let intento = 0; intento < 10; intento++) {
    const r = barajar(lista, azar);
    if (!esIgual(r)) return r;
  }
  for (let k = 1; k < lista.length; k++) {
    const r = [...lista.slice(k), ...lista.slice(0, k)];
    if (!esIgual(r)) return r;
  }
  return [...lista];
}
