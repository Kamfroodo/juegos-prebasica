import { render, screen, fireEvent } from '@testing-library/react';
import Cartas from './Cartas.jsx';

const DATOS = [{ texto: 'Salta como rana', dibujo: '🐸' }, { texto: 'Aplaude tres veces', dibujo: '👏' }];
const carta = () => screen.queryByRole('group', { name: /^Carta:/ });

describe('Cartas', () => {
  it('al empezar muestra el mazo boca abajo y cuántas cartas hay', () => {
    render(<Cartas cartas={DATOS} />);
    expect(carta()).toBeNull();
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Sacar una carta' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Barajar/ })).toBeNull();
  });

  it('sacar una carta la muestra y baja el contador', () => {
    render(<Cartas cartas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Sacar una carta' }));
    expect(carta().getAttribute('aria-label')).toMatch(/Salta como rana|Aplaude tres veces/);
    expect(screen.getByText('Quedan 1 de 2')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Sacar otra carta' })).toBeTruthy();
  });

  it('al sacar todas no se repiten, avisa que no quedan y permite barajar de nuevo', () => {
    render(<Cartas cartas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Sacar una carta' }));
    const primera = carta().getAttribute('aria-label');
    fireEvent.click(screen.getByRole('button', { name: 'Sacar otra carta' }));
    expect(carta().getAttribute('aria-label')).not.toBe(primera);
    expect(screen.getByText('¡No quedan cartas en el mazo!')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Sacar/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Barajar de nuevo/ }));
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
    expect(carta()).toBeNull();
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<Cartas cartas={[DATOS[0]]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay cartas/);
  });
});
