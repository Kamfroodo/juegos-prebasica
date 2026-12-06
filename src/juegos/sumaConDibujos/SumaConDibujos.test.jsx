import { render, screen, fireEvent } from '@testing-library/react';
import SumaConDibujos from './SumaConDibujos.jsx';

const sumas = [{ a: 2, b: 1, dibujo: '🍎' }];

describe('SumaConDibujos', () => {
  it('elegir la opción correcta muestra "Siguiente"', () => {
    render(<SumaConDibujos sumas={sumas} />);
    fireEvent.click(screen.getByLabelText('Opción 3'));
    expect(screen.getByLabelText('Siguiente')).toBeTruthy();
  });

  it('elegir una incorrecta no avanza', () => {
    render(<SumaConDibujos sumas={sumas} />);
    const incorrecta = screen.getAllByLabelText(/^Opción /).find((b) => b.getAttribute('aria-label') !== 'Opción 3');
    fireEvent.click(incorrecta);
    expect(screen.queryByLabelText('Siguiente')).toBe(null);
  });

  it('sin sumas muestra un aviso', () => {
    render(<SumaConDibujos sumas={[]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });
});
