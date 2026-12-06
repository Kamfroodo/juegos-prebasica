import { render, screen, fireEvent } from '@testing-library/react';
import Patron from './Patron.jsx';

const DATOS = [{ secuencia: ['🔴', '🔵', '🔴', '🔵'], respuesta: '🔴', distractores: ['🟢'] }];

describe('Patron', () => {
  it('muestra la secuencia con el espacio vacío y las opciones', () => {
    render(<Patron patrones={DATOS} />);
    expect(screen.getByRole('button', { name: 'Opción 🔴' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Opción 🔵' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Opción 🟢' })).toBeTruthy();
  });

  it('una opción equivocada no completa el patrón', () => {
    render(<Patron patrones={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Opción 🟢' }));
    const destino = document.querySelector('.patron-hueco');
    fireEvent.click(destino);
    expect(screen.queryByText(/Completaste el patrón/)).toBeNull();
    expect(screen.getByRole('button', { name: 'Opción 🟢' })).toBeTruthy();
  });

  it('la opción correcta puesta en el espacio completa el patrón', () => {
    render(<Patron patrones={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Opción 🔴' }));
    fireEvent.click(document.querySelector('.patron-hueco'));
    expect(screen.getByRole('status').textContent).toMatch(/Completaste el patrón/);
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.queryByText(/Completaste el patrón/)).toBeNull();
  });

  it('sin patrones válidos muestra un aviso', () => {
    render(<Patron patrones={[{ secuencia: ['🔴'], respuesta: '🔴' }]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay patrones para jugar/);
  });
});
