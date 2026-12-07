import { render, act } from '@testing-library/react';
import Escenario from './Escenario.jsx';
import { sonarAcierto, sonarSuave } from '../lib/sonidos.js';

describe('Escenario', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('muestra el juego dentro de la tarjeta, con cielo y mascota', () => {
    const { container, getByText } = render(<Escenario><p>Mi juego</p></Escenario>);
    expect(getByText('Mi juego').closest('.escenario-tarjeta')).toBeTruthy();
    expect(container.querySelector('.cielo')).toBeTruthy();
    expect(container.querySelector('.mascota-quieta')).toBeTruthy();
  });

  it('la mascota celebra con un acierto, duda con un error y vuelve a quedarse quieta', () => {
    const { container } = render(<Escenario><p>x</p></Escenario>);
    act(() => sonarAcierto());
    expect(container.querySelector('.mascota-celebra')).toBeTruthy();
    act(() => sonarSuave());
    expect(container.querySelector('.mascota-duda')).toBeTruthy();
    act(() => vi.advanceTimersByTime(2000));
    expect(container.querySelector('.mascota-quieta')).toBeTruthy();
  });
});
