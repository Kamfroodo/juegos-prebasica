import { render, screen, fireEvent } from '@testing-library/react';
import Pieza from './Pieza.jsx';

// jsdom no trae PointerEvent: se arma con MouseEvent y se le agrega el tipo de puntero.
const mover = (el, pointerType, clientX, clientY) =>
  fireEvent(el, Object.assign(new MouseEvent('pointermove', { bubbles: true, clientX, clientY }), { pointerType }));

const montar = (props = {}) => render(<Pieza id="a" onElegir={vi.fn()} {...props}>🐱</Pieza>);

describe('Pieza', () => {
  it('se elige con clic', () => {
    const onElegir = vi.fn();
    render(<Pieza id="a" onElegir={onElegir}>🐱</Pieza>);
    fireEvent.click(screen.getByRole('button'));
    expect(onElegir).toHaveBeenCalledWith('a');
  });

  it('con el mouse se inclina hacia el puntero y se endereza al salir', () => {
    montar();
    const pieza = screen.getByRole('button');
    pieza.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 });
    mover(pieza, 'mouse', 100, 0);
    expect(pieza.style.getPropertyValue('--ry')).toBe('8deg');
    expect(pieza.style.getPropertyValue('--rx')).toBe('8deg');
    fireEvent.pointerLeave(pieza);
    expect(pieza.style.getPropertyValue('--ry')).toBe('');
  });

  it('con el dedo (táctil) no se inclina', () => {
    montar();
    const pieza = screen.getByRole('button');
    pieza.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 });
    mover(pieza, 'touch', 100, 0);
    expect(pieza.style.getPropertyValue('--ry')).toBe('');
  });

  it('una pieza desactivada no se inclina ni se elige', () => {
    const onElegir = vi.fn();
    render(<Pieza id="a" desactivada onElegir={onElegir}>🐱</Pieza>);
    const pieza = screen.getByRole('button');
    pieza.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 });
    mover(pieza, 'mouse', 100, 0);
    fireEvent.click(pieza);
    expect(pieza.style.getPropertyValue('--ry')).toBe('');
    expect(onElegir).not.toHaveBeenCalled();
  });
});
