import { barajarDistinto } from '../../lib/barajar.js';

// Lo que ocupa en las casillas el espacio entre las palabras de una frase: no es una letra, ya viene puesto.
export const ESPACIO = 'espacio';

// Crea una ronda: casillas vacías (una por letra) y las letras mezcladas. Sirve para una palabra o una frase:
// los espacios entre palabras quedan fijos y no se convierten en letras para colocar.
// Cada letra lleva un id (su posición original) para distinguir letras repetidas.
export function crearRonda(palabra, azar = Math.random) {
  const texto = palabra.normalize('NFC').trim().replace(/\s+/g, ' ');
  const caracteres = [...texto];
  const letras = caracteres.map((letra, id) => ({ id, letra })).filter((l) => l.letra !== ' ');
  return {
    palabra: texto,
    casillas: caracteres.map((c) => (c === ' ' ? ESPACIO : null)),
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
