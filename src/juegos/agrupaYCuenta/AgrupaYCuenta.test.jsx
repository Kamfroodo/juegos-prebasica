import { render, screen, fireEvent } from '@testing-library/react';
import AgrupaYCuenta from './AgrupaYCuenta.jsx';

const rondas = [{ cajas: [{ dibujo: '🍎', cantidad: 2 }, { dibujo: '🐟', cantidad: 1 }] }];

const llevar = (dibujo) => {
  fireEvent.click(screen.getAllByLabelText(`Objeto ${dibujo}`)[0]);
  fireEvent.click(screen.getByLabelText(`Caja ${dibujo}`));
};

describe('AgrupaYCuenta', () => {
  it('al terminar muestra la cantidad de cada caja y "Siguiente"', () => {
    render(<AgrupaYCuenta rondas={rondas} />);
    llevar('🍎');
    llevar('🍎');
    expect(screen.queryByLabelText('Siguiente')).toBe(null);
    llevar('🐟');
    expect(screen.getByLabelText('Cantidad 🍎').textContent).toBe('2');
    expect(screen.getByLabelText('Cantidad 🐟').textContent).toBe('1');
    expect(screen.getByLabelText('Siguiente')).toBeTruthy();
  });

  it('un objeto en la caja equivocada se queda suelto', () => {
    render(<AgrupaYCuenta rondas={rondas} />);
    fireEvent.click(screen.getAllByLabelText('Objeto 🍎')[0]);
    fireEvent.click(screen.getByLabelText('Caja 🐟'));
    expect(screen.getAllByLabelText('Objeto 🍎')).toHaveLength(2);
  });

  it('sin rondas muestra un aviso', () => {
    render(<AgrupaYCuenta rondas={[]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });
});
