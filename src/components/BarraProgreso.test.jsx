import { render, screen } from '@testing-library/react';
import BarraProgreso from './BarraProgreso.jsx';

describe('BarraProgreso', () => {
  it('expone el avance para lectores de pantalla y llena la barra', () => {
    const { container } = render(<BarraProgreso valor={3} total={9} etiqueta="Aciertos" />);
    const barra = screen.getByRole('progressbar', { name: 'Aciertos' });
    expect(barra.getAttribute('aria-valuenow')).toBe('3');
    expect(barra.getAttribute('aria-valuemax')).toBe('9');
    expect(container.querySelector('.progreso-relleno').style.transform).toMatch(/scaleX\(0\.333/);
    expect(container.querySelector('.completo')).toBeNull();
  });

  it('enciende el trofeo al completar y no pasa del 100%', () => {
    const { container } = render(<BarraProgreso valor={12} total={9} />);
    expect(container.querySelector('.progreso-relleno').style.transform).toBe('scaleX(1)');
    expect(container.querySelector('.completo')).toBeTruthy();
  });
});
