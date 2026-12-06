import { barajarDistinto } from '../../lib/barajar.js';

// Crea una ronda: casillas vacías (una por letra) y las letras mezcladas.
// Cada letra lleva un id (su posición original) para distinguir letras repetidas.
export function crearRonda(palabra, azar = Math.random) {
  const texto = palabra.normalize('NFC');
  const letras = [...texto].map((letra, id) => ({ id, letra }));
  return {
    palabra: texto,
    casillas: Array(letras.length).fill(null),
    letras: barajarDistinto(letras, azar, (l) => l.letra),
  };
}

// Intenta colocar una letra en una casilla. Acierta si la casilla está vacía, la letra
// no estaba colocada y es la letra que corresponde (cualquier "a" sirve para una "a").
// Si no acierta devuelve la misma ronda.
export function colocar(ronda, letraId, casilla) {
  const letra = ronda.letras.find((l) => l.id === letraId);
  const existeCasilla = Number.isInteger(casilla) && casilla >= 0 && casilla < ronda.casillas.length;
  if (!letra || !existeCasilla) return { ronda, acierto: false };

  const ocupada = ronda.casillas[casilla] !== null;
  const yaColocada = ronda.casillas.includes(letraId);
  const esLaLetra = letra.letra === [...ronda.palabra][casilla];
  if (ocupada || yaColocada || !esLaLetra) return { ronda, acierto: false };

  const casillas = ronda.casillas.map((c, i) => (i === casilla ? letraId : c));
  return { ronda: { ...ronda, casillas }, acierto: true };
}

export function estaCompleta(ronda) {
  return ronda.casillas.every((c) => c !== null);
}
