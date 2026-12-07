import { render, act, screen } from '@testing-library/react';
import Escenario from './Escenario.jsx';
import { useProgreso } from './useProgreso.js';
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

describe('Escenario con progreso', () => {
  function Juego({ valor, total }) {
    useProgreso(valor, total);
    return <p>juego</p>;
  }

  it('muestra la barra con el avance del juego y lanza confeti al completar', () => {
    const { container, rerender } = render(<Escenario><Juego valor={1} total={3} /></Escenario>);
    expect(screen.getByRole('progressbar', { name: 'Avance de la actividad' }).getAttribute('aria-valuenow')).toBe('1');
    expect(container.querySelector('.confeti')).toBeNull();
    rerender(<Escenario><Juego valor={3} total={3} /></Escenario>);
    expect(container.querySelector('.confeti')).toBeTruthy();
  });

  it('sin progreso no muestra barra', () => {
    render(<Escenario><p>x</p></Escenario>);
    expect(screen.queryByRole('progressbar')).toBeNull();
  });
});
