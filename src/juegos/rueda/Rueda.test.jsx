import { render, screen, fireEvent, act } from '@testing-library/react';
import Rueda from './Rueda.jsx';

const DATOS = [{ texto: 'Cantar', dibujo: '🎵' }, { texto: 'Bailar', dibujo: '💃' }, { texto: 'Dibujar', dibujo: '🎨' }];
const girar = () => fireEvent.click(screen.getByRole('button', { name: /Girar/ }));
const terminar = () => act(() => { vi.advanceTimersByTime(4100); });

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('Rueda', () => {
  it('muestra la ruleta con todos sus elementos y la invitación a girar', () => {
    render(<Rueda elementos={DATOS} />);
    expect(screen.getByRole('img', { name: /Ruleta con 3 elementos: 🎵 Cantar, 💃 Bailar, 🎨 Dibujar/ })).toBeTruthy();
    expect(screen.getByText(/Pulsa «Girar»/)).toBeTruthy();
  });

  it('al girar muestra "Girando…", bloquea el botón y después el resultado', () => {
    render(<Rueda elementos={DATOS} />);
    girar();
    expect(screen.getByText('Girando…')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Girar/ }).disabled).toBe(true);
    terminar();
    expect(screen.getByText(/^Salió: /).textContent).toMatch(/Cantar|Bailar|Dibujar/);
    expect(screen.getByRole('button', { name: /Girar/ }).disabled).toBe(false);
  });

  it('la rueda gira de verdad: el ángulo aumenta en cada giro', () => {
    render(<Rueda elementos={DATOS} />);
    const angulo = () => Number(/rotate\(([\d.]+)deg\)/.exec(screen.getByRole('img').getAttribute('style'))[1]);
    expect(angulo()).toBe(0);
    girar();
    const primero = angulo();
    expect(primero).toBeGreaterThan(1500);
    terminar();
    girar();
    expect(angulo()).toBeGreaterThan(primero + 1500);
  });

  it('con "que no se repitan" salen todos una vez y luego avisa y permite empezar de nuevo', () => {
    render(<Rueda elementos={DATOS} />);
    fireEvent.click(screen.getByLabelText(/Que no se repitan/));
    const vistos = new Set();
    for (let i = 0; i < 3; i++) {
      girar();
      terminar();
      vistos.add(screen.getByText(/^Salió: /).textContent);
    }
    expect(vistos.size).toBe(3);
    expect(screen.getByText('¡Ya salieron todos!')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Girar/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar de nuevo' }));
    expect(screen.getByRole('button', { name: /Girar/ })).toBeTruthy();
  });

  it('sin esa opción pueden repetirse y nunca se agota', () => {
    render(<Rueda elementos={DATOS} />);
    for (let i = 0; i < 5; i++) {
      girar();
      terminar();
    }
    expect(screen.getByRole('button', { name: /Girar/ })).toBeTruthy();
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<Rueda elementos={[DATOS[0]]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay elementos/);
  });
});
