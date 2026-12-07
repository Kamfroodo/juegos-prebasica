import './escenas.css';

// Confeti de fiesta: posiciones fijas (sin azar) para que sea predecible y fácil de probar.
const COLORES_CONFETI = ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c', '#da77f2', '#ffa94d'];
export default function Confeti() {
  return (
    <div className="confeti" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          style={{
            '--x': `${(i * 37) % 100}%`,
            '--giro': `${(i % 2 ? 1 : -1) * (180 + ((i * 53) % 360))}deg`,
            '--demora': `${(i % 7) * 70}ms`,
            background: COLORES_CONFETI[i % COLORES_CONFETI.length],
          }}
        />
      ))}
    </div>
  );
}
