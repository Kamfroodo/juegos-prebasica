// Pronuncia un texto en español con la voz del navegador.
// Si el PC no tiene voz o el navegador no la soporta, no hace nada (los juegos siguen funcionando).
export function hablar(texto) {
  const sintetizador = globalThis.speechSynthesis;
  if (!texto || !sintetizador || typeof globalThis.SpeechSynthesisUtterance === 'undefined') return;
  try {
    sintetizador.cancel();
    const frase = new globalThis.SpeechSynthesisUtterance(texto);
    const voces = (sintetizador.getVoices && sintetizador.getVoices()) || [];
    const esVoz = (v, prefijo) => (v.lang || '').toLowerCase().startsWith(prefijo);
    const voz = voces.find((v) => esVoz(v, 'es-cl')) || voces.find((v) => esVoz(v, 'es'));
    if (voz) {
      frase.voice = voz;
      frase.lang = voz.lang;
    } else {
      frase.lang = 'es-ES';
    }
    frase.rate = 0.85;
    sintetizador.speak(frase);
  } catch {
    // Sin voz disponible: seguimos en silencio.
  }
}
