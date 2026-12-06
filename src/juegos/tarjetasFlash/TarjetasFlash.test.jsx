import { render, screen, fireEvent } from '@testing-library/react';
import TarjetasFlash from './TarjetasFlash.jsx';

const DATOS = [
  { frente: 'Gato', reverso: 'Dice miau', dibujoFrente: '🐱' },
  { frente: 'Perro', reverso: 'Dice guau' },
];

describe('TarjetasFlash', () => {
  it('muestra el frente y, al pulsarla, el reverso', () => {
    render(<TarjetasFlash tarjetas={DATOS} />);
    expect(screen.getByText('1 de 2')).toBeTruthy();
    const tarjeta = screen.getByRole('button', { name: /^Frente: .*Gato/ });
    fireEvent.click(tarjeta);
    expect(screen.getByRole('button', { name: /^Reverso: .*Dice miau/ })).toBeTruthy();
  });

  it('Girar da vuelta la tarjeta, y las flechas del contador cambian de tarjeta', () => {
    render(<TarjetasFlash tarjetas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Girar' }));
    expect(screen.getByRole('button', { name: /^Reverso: .*Dice miau/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Tarjeta anterior' }));
    expect(screen.getByRole('button', { name: /^Frente: Perro/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Tarjeta siguiente' }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
  });

  it('muestra varios dibujos en fila', () => {
    render(<TarjetasFlash tarjetas={[{ frente: 'Animales', reverso: 'x', dibujoFrente: '🦅🦉👍🏽' }]} />);
    expect(document.querySelectorAll('.flash-dibujo > span')).toHaveLength(3);
  });

  it('Siguiente muestra el frente de la otra tarjeta y vuelve a empezar al final', () => {
    render(<TarjetasFlash tarjetas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: /^Frente: .*Gato/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByRole('button', { name: /^Frente: Perro/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
  });

  it('Mezclar vuelve a la primera tarjeta, del lado del frente', () => {
    render(<TarjetasFlash tarjetas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    fireEvent.click(screen.getByRole('button', { name: /Mezclar/ }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
  });

  it('sin tarjetas jugables muestra un aviso', () => {
    render(<TarjetasFlash tarjetas={[{ frente: '', reverso: '' }]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay tarjetas/);
  });
});
