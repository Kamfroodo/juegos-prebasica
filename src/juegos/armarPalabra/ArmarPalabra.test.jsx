import { render, screen, fireEvent } from '@testing-library/react';
import ArmarPalabra from './ArmarPalabra.jsx';

const sol = [{ palabra: 'sol', dibujo: '☀️' }];

describe('ArmarPalabra', () => {
  it('al colocar todas las letras aparece "Siguiente"', () => {
    render(<ArmarPalabra palabras={sol} />);
    [...'sol'].forEach((letra, i) => {
      fireEvent.click(screen.getByLabelText(`Letra ${letra}`));
      fireEvent.click(screen.getByLabelText(`Casilla ${i + 1}`));
    });
    expect(screen.getByLabelText('Siguiente')).toBeTruthy();
  });

  it('una letra en la casilla equivocada deja la casilla vacía', () => {
    render(<ArmarPalabra palabras={sol} />);
    fireEvent.click(screen.getByLabelText('Letra l'));
    fireEvent.click(screen.getByLabelText('Casilla 1'));
    expect(screen.getByLabelText('Casilla 1').textContent).toBe('');
    expect(screen.queryByLabelText('Siguiente')).toBe(null);
  });

  it('clic en una casilla sin letra elegida no falla', () => {
    render(<ArmarPalabra palabras={sol} />);
    fireEvent.click(screen.getByLabelText('Casilla 1'));
    expect(screen.getByLabelText('Casilla 1').textContent).toBe('');
  });

  it('sin palabras muestra un aviso', () => {
    render(<ArmarPalabra palabras={[]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('una frase: los espacios ya vienen puestos y no hace falta colocarlos; sin dibujo no se muestra la zona', () => {
    render(<ArmarPalabra palabras={[{ palabra: 'el sol' }]} />);
    expect(screen.queryByRole('img', { name: 'Dibujo' })).toBeNull();
    expect(screen.getAllByLabelText(/^Casilla /)).toHaveLength(5);
    expect(screen.getAllByLabelText(/^Letra /)).toHaveLength(5);
    [...'el'].forEach((letra, i) => {
      fireEvent.click(screen.getAllByLabelText(`Letra ${letra}`)[0]);
      fireEvent.click(screen.getByLabelText(`Casilla ${i + 1}`));
    });
    expect(screen.queryByLabelText('Siguiente')).toBe(null);
    [...'sol'].forEach((letra, i) => {
      fireEvent.click(screen.getAllByLabelText(`Letra ${letra}`)[0]);
      fireEvent.click(screen.getByLabelText(`Casilla ${i + 3}`));
    });
    expect(screen.getByLabelText('Siguiente')).toBeTruthy();
  });

  it('ignora las entradas sin palabra en vez de caerse', () => {
    render(<ArmarPalabra palabras={[{ palabra: '' }, null, { palabra: 'sol' }]} />);
    expect(screen.getAllByLabelText(/^Casilla /)).toHaveLength(3);
  });
});
