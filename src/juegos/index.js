// Registro de juegos del menú. Cada entrada: { id, titulo, dibujo, Componente }.
// "titulo" solo se usa para accesibilidad; el menú muestra el dibujo.
import ArmarPalabra from './armarPalabra/ArmarPalabra.jsx';
import UnirImagenPalabra from './unirImagenPalabra/UnirImagenPalabra.jsx';
import AgrupaYCuenta from './agrupaYCuenta/AgrupaYCuenta.jsx';
import SumaConDibujos from './sumaConDibujos/SumaConDibujos.jsx';

export const JUEGOS = [
  { id: 'armar-palabra', titulo: 'Armar la palabra', dibujo: '🔤', Componente: ArmarPalabra },
  { id: 'unir', titulo: 'Une imagen y palabra', dibujo: '🔗', Componente: UnirImagenPalabra },
  { id: 'agrupar', titulo: 'Agrupa y cuenta', dibujo: '🧺', Componente: AgrupaYCuenta },
  { id: 'sumar', titulo: 'Suma con dibujos', dibujo: '➕', Componente: SumaConDibujos },
];
