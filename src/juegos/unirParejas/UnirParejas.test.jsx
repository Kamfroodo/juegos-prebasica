import { render, screen, fireEvent, act } from '@testing-library/react';
import UnirParejas from './UnirParejas.jsx';
import { rondas as CONTENIDO } from '../../contenido/parejas.js';

const dosRondas = [
  { items: [{ id: 'a', dibujo: '🅰️' }, { id: 'b', dibujo: '🅱️' }] },
  { items: [{ id: 'c', dibujo: '🅾️' }, { id: 'd', dibujo: '🆎' }] },
];

// Lleva la imagen `pieza` a la casilla de la silueta `casilla`, con clic + clic.
const poner = (pieza, casilla) => {
  fireEvent.click(screen.getByLabelText(`Imagen de ${pieza}`));
  fireEvent.click(screen.getByLabelText(`Casilla de ${casilla}`));
};

describe('UnirParejas', () => {
  it('muestra imágenes, siluetas, casillas, ronda, tiempo y "Enviar respuestas"', () => {
    render(<UnirParejas rondas={dosRondas} />);
    expect(screen.getByLabelText('Imagen de a')).toBeTruthy();
    expect(screen.getByLabelText('Silueta de a')).toBeTruthy();
    expect(screen.getByLabelText('Casilla de a')).toBeTruthy();
    expect(screen.getByText('1 de 2')).toBeTruthy();
    expect(screen.getByRole('timer').textContent).toBe('0:00');
    expect(screen.getByRole('button', { name: 'Enviar respuestas' })).toBeTruthy();
  });

  it('colocar una imagen la saca del banco y la pone en la casilla', () => {
    render(<UnirParejas rondas={dosRondas} />);
    poner('a', 'a');
    expect(screen.queryByLabelText('Imagen de a')).toBeNull();
    expect(screen.getByLabelText('Casilla de a').getAttribute('data-estado')).toBe('puesta');
  });

  it('soltar sin imagen elegida, o clic en el banco, no hace nada', () => {
    render(<UnirParejas rondas={dosRondas} />);
    fireEvent.click(screen.getByLabelText('Casilla de a'));
    expect(screen.getByLabelText('Casilla de a').getAttribute('data-estado')).toBe('vacia');
  });

  it('enviar con todo correcto cuenta las correctas y bloquea las casillas', () => {
    render(<UnirParejas rondas={dosRondas} />);
    poner('a', 'a');
    poner('b', 'b');
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    expect(screen.getByRole('status').textContent).toMatch(/2 de 2 correctas/);
    expect(screen.getByLabelText('Casilla de b').getAttribute('data-estado')).toBe('correcta');
  });

  it('una imagen en la casilla equivocada se marca y se puede devolver al banco', () => {
    render(<UnirParejas rondas={dosRondas} />);
    poner('a', 'b');
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    expect(screen.getByLabelText('Casilla de b').getAttribute('data-estado')).toBe('incorrecta');
    expect(screen.getByRole('status').textContent).toMatch(/0 de 2 correctas.*casilla roja/);
    fireEvent.click(screen.getByLabelText('Casilla de b'));
    expect(screen.getByLabelText('Imagen de a')).toBeTruthy();
    expect(screen.getByLabelText('Casilla de b').getAttribute('data-estado')).toBe('vacia');
  });

  it('una casilla correcta queda bloqueada: un clic no la vacía', () => {
    render(<UnirParejas rondas={dosRondas} />);
    poner('a', 'a');
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    fireEvent.click(screen.getByLabelText('Casilla de a'));
    expect(screen.getByLabelText('Casilla de a').getAttribute('data-estado')).toBe('correcta');
    expect(screen.queryByLabelText('Imagen de a')).toBeNull();
  });

  it('las flechas cambian de ronda y se desactivan en los extremos', () => {
    render(<UnirParejas rondas={dosRondas} />);
    expect(screen.getByLabelText('Ronda anterior').disabled).toBe(true);
    fireEvent.click(screen.getByLabelText('Ronda siguiente'));
    expect(screen.getByText('2 de 2')).toBeTruthy();
    expect(screen.getByLabelText('Imagen de c')).toBeTruthy();
    expect(screen.getByLabelText('Ronda siguiente').disabled).toBe(true);
  });

  it('al resolver todas las rondas celebra y ofrece jugar otra vez', () => {
    render(<UnirParejas rondas={dosRondas} />);
    for (const id of ['a', 'b']) poner(id, id);
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    fireEvent.click(screen.getByLabelText('Ronda siguiente'));
    for (const id of ['c', 'd']) poner(id, id);
    fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    expect(screen.getByRole('status').textContent).toMatch(/Lo lograste/);
    expect(document.querySelector('.confeti')).toBeTruthy();
    expect(document.querySelector('.mascota-celebra')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
    expect(screen.getByLabelText('Imagen de a')).toBeTruthy();
  });

  describe('temporizador', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('cuenta los segundos y se detiene en pausa', () => {
      render(<UnirParejas rondas={dosRondas} />);
      act(() => { vi.advanceTimersByTime(3000); });
      expect(screen.getByRole('timer').textContent).toBe('0:03');
      fireEvent.click(screen.getByRole('button', { name: 'Pausar' }));
      act(() => { vi.advanceTimersByTime(5000); });
      expect(screen.getByRole('timer').textContent).toBe('0:03');
      fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));
      act(() => { vi.advanceTimersByTime(2000); });
      expect(screen.getByRole('timer').textContent).toBe('0:05');
    });
  });

  it('sin rondas (o con rondas de un solo dibujo) muestra un aviso para la docente', () => {
    const { unmount } = render(<UnirParejas rondas={[]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
    unmount();
    render(<UnirParejas rondas={[{ items: [{ id: 'a', dibujo: '🅰️' }] }]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });
});

describe('contenido/parejas.js', () => {
  it('cada ronda tiene al menos 2 dibujos, ids únicos y emoji', () => {
    expect(CONTENIDO.length).toBeGreaterThan(0);
    CONTENIDO.forEach((ronda, i) => {
      expect(ronda.items.length, `ronda ${i + 1}`).toBeGreaterThanOrEqual(2);
      expect(new Set(ronda.items.map((x) => x.id)).size, `ronda ${i + 1}: ids repetidos`).toBe(ronda.items.length);
      for (const x of ronda.items) {
        expect(x.id.trim().length > 0 && x.dibujo.trim().length > 0, `ronda ${i + 1}: ${JSON.stringify(x)}`).toBe(true);
      }
    });
  });

  it('tras varios envíos con errores, Bloqui ofrece una pista y la imagen y su casilla brillan', () => {
    const tres = [{ items: [{ id: 'a', dibujo: '🅰️' }, { id: 'b', dibujo: '🅱️' }, { id: 'c', dibujo: '🅾️' }] }];
    render(<UnirParejas rondas={tres} />);
    poner('a', 'b'); // una imagen en la casilla equivocada
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole('button', { name: 'Enviar respuestas' }));
    fireEvent.click(screen.getByRole('button', { name: '¡Sí, ayúdame!' }));
    const imagen = document.querySelector('.pista-bloqui[aria-label^="Imagen de"]');
    const casilla = document.querySelector('.pista-bloqui[aria-label^="Casilla de"]');
    expect(imagen).toBeTruthy();
    expect(imagen.getAttribute('aria-label').replace('Imagen de ', '')).toBe(casilla.getAttribute('aria-label').replace('Casilla de ', ''));
    expect(screen.queryByRole('group', { name: 'Bloqui ofrece una pista' })).toBeNull();
  });
});
