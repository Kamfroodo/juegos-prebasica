import './escenas.css';

// Fondo de "cielo" para los juegos: degradado, sol, nubes que pasan despacio y una loma verde.
// Es decorativo y va detrás de todo; no recibe clics. Reutilizable en cualquier juego.
export default function EscenaCielo() {
  return (
    <div className="cielo" aria-hidden="true">
      <span className="cielo-sol" />
      <span className="nube nube-1" />
      <span className="nube nube-2" />
      <span className="nube nube-3" />
      <span className="loma loma-atras" />
      <span className="loma loma-frente" />
    </div>
  );
}
