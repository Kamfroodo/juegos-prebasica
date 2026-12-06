import { render, screen } from '@testing-library/react';
import { JUEGOS } from './index.js';
import App from '../App.jsx';

describe('registro de juegos', () => {
  it('cada juego tiene id único, titulo, dibujo y Componente', () => {
    expect(JUEGOS).toHaveLength(4);
    expect(new Set(JUEGOS.map((j) => j.id)).size).toBe(JUEGOS.length);
    for (const j of JUEGOS) {
      expect(j.titulo.length > 0 && j.dibujo.length > 0).toBe(true);
      expect(typeof j.Componente).toBe('function');
    }
  });

  it('el menú muestra los 4 juegos', () => {
    render(<App />);
    for (const j of JUEGOS) expect(screen.getByLabelText(j.titulo)).toBeTruthy();
  });
});
