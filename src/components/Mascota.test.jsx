import { render } from '@testing-library/react';
import Mascota from './Mascota.jsx';

describe('Mascota', () => {
  it('es decorativa y cambia de clase según el estado', () => {
    const { container, rerender } = render(<Mascota />);
    const svg = container.querySelector('svg');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.classList.contains('mascota-quieta')).toBe(true);
    rerender(<Mascota estado="duda" />);
    expect(container.querySelector('svg').classList.contains('mascota-duda')).toBe(true);
  });
});
