// Video de ayuda de cada plantilla, por la ruta de su creador. Los archivos van en public/videos/.
// Si el archivo no existe, la página no muestra el reproductor. Para cambiar uno, cambia el nombre aquí.
export const VIDEOS = {
  'creador-unir': 'Unir.mp4',
  'creador-cuestionario': 'cuestionario.mp4',
  'creador-flash': 'Tarjeta Flash.mp4',
  'creador-grupos': 'clasificar.mp4',
  'creador-frases': 'rellena los espacios.mp4',
  'creador-reto': 'reto.mp4',
  'creador-cartas': 'cartas.mp4',
  'creador-pareja': 'pareja.mp4',
  'creador-rueda': 'rueda.mp4',
  'creador-oracion': 'oracion.mp4',
  'creador-letras': 'letras.mp4',
  'creador-cajas': 'cajas.mp4',
  'creador-patron': 'patron.mp4',
};

export const urlDeVideo = (ruta) => (VIDEOS[ruta] ? `${import.meta.env.BASE_URL}videos/${encodeURIComponent(VIDEOS[ruta])}` : null);
