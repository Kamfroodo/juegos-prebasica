import { render, screen, fireEvent, act } from '@testing-library/react';
import Escenario from './Escenario.jsx';
import { usePista, ERRORES_PARA_PISTA } from './usePista.js';
import Patron from '../juegos/patron/Patron.jsx';
import { sonarAcierto, sonarSuave } from '../lib/sonidos.js';

function JuegoConPista() {
  usePista(() => ({ resaltar: ['meta'], decir: 'Mira aquí' }));
  return <button type="button" data-pista="meta">la respuesta</button>;
}
const errar = (n = ERRORES_PARA_PISTA) => { for (let i = 0; i < n; i++) act(() => sonarSuave()); };
const globo = () => screen.queryByRole('group', { name: 'Bloqui ofrece una pista' });

describe('Pista de Bloqui', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('tras varios errores seguidos ofrece una pista', () => {
    render(<Escenario><JuegoConPista /></Escenario>);
    errar(ERRORES_PARA_PISTA - 1);
    expect(globo()).toBeNull();
    errar(1);
    expect(globo()).toBeTruthy();
  });

  it('un acierto en medio reinicia la cuenta de errores', () => {
    render(<Escenario><JuegoConPista /></Escenario>);
    errar(ERRORES_PARA_PISTA - 1);
    act(() => sonarAcierto());
    errar(1);
    expect(globo()).toBeNull();
  });

  it('si el juego no sabe dar pistas, no la ofrece', () => {
    render(<Escenario><p>sin pistas</p></Escenario>);
    errar(ERRORES_PARA_PISTA + 2);
    expect(globo()).toBeNull();
  });

  it('al aceptar, hace brillar la respuesta unos segundos y cierra el globo', () => {
    render(<Escenario><JuegoConPista /></Escenario>);
    errar();
    fireEvent.click(screen.getByRole('button', { name: '¡Sí, ayúdame!' }));
    expect(globo()).toBeNull();
    const meta = screen.getByRole('button', { name: 'la respuesta' });
    expect(meta.classList.contains('pista-bloqui')).toBe(true);
    act(() => { vi.advanceTimersByTime(4000); });
    expect(meta.classList.contains('pista-bloqui')).toBe(false);
  });

  it('al rechazar, cierra el globo sin resaltar nada', () => {
    render(<Escenario><JuegoConPista /></Escenario>);
    errar();
    fireEvent.click(screen.getByRole('button', { name: 'No, gracias' }));
    expect(globo()).toBeNull();
    expect(document.querySelector('.pista-bloqui')).toBeNull();
  });

  it('en Completa el patrón la pista señala la opción correcta y el espacio', () => {
    render(
      <Escenario>
        <Patron patrones={[{ secuencia: ['🔴', '🔵', '🔴', '🔵'], respuesta: '🔴', distractores: ['🟢'] }]} />
      </Escenario>,
    );
    for (let i = 0; i < ERRORES_PARA_PISTA; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Opción 🟢' }));
      fireEvent.click(document.querySelector('.patron-hueco'));
    }
    fireEvent.click(screen.getByRole('button', { name: '¡Sí, ayúdame!' }));
    expect(screen.getByRole('button', { name: 'Opción 🔴' }).classList.contains('pista-bloqui')).toBe(true);
    expect(screen.getByRole('button', { name: 'Opción 🟢' }).classList.contains('pista-bloqui')).toBe(false);
    expect(document.querySelector('.patron-hueco').classList.contains('pista-bloqui')).toBe(true);
  });
});
