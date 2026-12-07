// Video de ayuda de cada plantilla, por la ruta de su creador. Los archivos van en public/videos/.
// Si el archivo no existe, la página no muestra el reproductor. Para cambiar uno, cambia el nombre aquí.
export const VIDEOS = {
  'creador-unir': 'Unir.mp4',
  'creador-cuestionario': 'Cuestionario.mp4',
  'creador-flash': 'Tarjeta Flash.mp4',
  'creador-grupos': 'Clasifica por grupos.mp4',
  'creador-frases': 'rellena los espacios.mp4',
  'creador-reto': 'reto de preguntas.mp4',
  'creador-cartas': 'saca una carta.mp4',
  'creador-pareja': 'Busca la pareja.mp4',
  'creador-rueda': 'Gira la Ruleta.mp4',
  'creador-oracion': 'arma la oración.mp4',
  'creador-letras': 'ordena las letras.mp4',
  'creador-cajas': 'Caja Sorpresa.mp4',
  'creador-patron': 'completa el patrón.mp4',
};

export const urlDeVideo = (ruta) => (VIDEOS[ruta] ? `${import.meta.env.BASE_URL}videos/${encodeURIComponent(VIDEOS[ruta])}` : null);
