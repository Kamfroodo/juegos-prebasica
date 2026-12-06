// ¿El texto es exactamente un dibujo (emoji)? Se aceptan emojis compuestos (🧑‍🏫, 👍🏽, 🏳️‍🌈).
export function esEmoji(texto) {
  const t = texto.trim();
  if (!t) return false;
  if (!/^[\p{Extended_Pictographic}\p{Emoji_Modifier}‍️]+$/u.test(t)) return false;
  if (!/\p{Extended_Pictographic}/u.test(t)) return false;
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(t)].length === 1;
  }
  return true;
}
