const NOMBRES = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
  'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho',
  'diecinueve', 'veinte',
];

// 0 a 20 en palabras; cualquier otro número se devuelve como texto.
export function nombreNumero(n) {
  return Number.isInteger(n) && n >= 0 && n <= 20 ? NOMBRES[n] : String(n);
}

// cuentaEnVoz(3) -> 'uno, dos, tres'. Para 0 devuelve 'cero'.
export function cuentaEnVoz(n) {
  if (!(n > 0)) return nombreNumero(0);
  return Array.from({ length: n }, (_, i) => nombreNumero(i + 1)).join(', ');
}
