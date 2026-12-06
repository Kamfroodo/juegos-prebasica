import { render, screen, fireEvent } from '@testing-library/react';
import UnirImagenPalabra from './UnirImagenPalabra.jsx';

const lista = [
  { palabra: 'sol', dibujo: '☀️' },
  { palabra: 'pan', dibujo: '🍞' },
];

const unida = (etiqueta) => screen.getByLabelText(etiqueta).getAttribute('data-unida') === 'true';

describe('UnirImagenPalabra', () => {
  it('unir una imagen con su palabra marca el par', () => {
    render(<UnirImagenPalabra palabras={lista} />);
    fireEvent.click(screen.getByLabelText('Imagen ☀️'));
    fireEvent.click(screen.getByLabelText('Palabra sol'));
    expect(unida('Imagen ☀️')).toBe(true);
    expect(unida('Palabra sol')).toBe(true);
  });

  it('unir con la palabra incorrecta no marca nada', () => {
    render(<UnirImagenPalabra palabras={lista} />);
    fireEvent.click(screen.getByLabelText('Imagen ☀️'));
    fireEvent.click(screen.getByLabelText('Palabra pan'));
    expect(unida('Imagen ☀️')).toBe(false);
    expect(unida('Palabra pan')).toBe(false);
  });

  it('con todas unidas aparece "Otra ronda"', () => {
    render(<UnirImagenPalabra palabras={lista} />);
    for (const [dibujo, palabra] of [['☀️', 'sol'], ['🍞', 'pan']]) {
      fireEvent.click(screen.getByLabelText(`Imagen ${dibujo}`));
      fireEvent.click(screen.getByLabelText(`Palabra ${palabra}`));
    }
    expect(screen.getByLabelText('Otra ronda')).toBeTruthy();
  });

  it('con una sola palabra funciona', () => {
    render(<UnirImagenPalabra palabras={[lista[0]]} />);
    fireEvent.click(screen.getByLabelText('Imagen ☀️'));
    fireEvent.click(screen.getByLabelText('Palabra sol'));
    expect(screen.getByLabelText('Otra ronda')).toBeTruthy();
  });

  it('sin palabras muestra un aviso', () => {
    render(<UnirImagenPalabra palabras={[]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });
});
