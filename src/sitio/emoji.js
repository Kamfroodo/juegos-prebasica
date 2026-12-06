// Cuántos dibujos (emojis) hay en el texto; 0 si está vacío o trae algo que no es un dibujo.
// Se aceptan emojis compuestos (🧑‍🏫, 👍🏽, 🏳️‍🌈) y se ignoran los espacios entre ellos.
export function contarEmojis(texto) {
  const t = texto.replace(/\s+/g, '');
  if (!t) return 0;
  if (!/^[\p{Extended_Pictographic}\p{Emoji_Modifier}‍️]+$/u.test(t)) return 0;
  if (!/\p{Extended_Pictographic}/u.test(t)) return 0;
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(t)].length;
  }
  return 1;
}

// ¿El texto es exactamente un dibujo (emoji)?
export const esEmoji = (texto) => contarEmojis(texto) === 1;
