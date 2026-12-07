import { render, screen, fireEvent } from '@testing-library/react';
import Inicio from './Inicio.jsx';

const montar = () => render(<Inicio juegos={[]} onJugar={vi.fn()} onIr={vi.fn()} />);

describe('Historia de Bloqui', () => {
  it('al hacer clic en Bloqui se presenta, cuenta su misión y se cierra', () => {
    montar();
    expect(screen.queryByRole('group', { name: 'Bloqui cuenta su historia' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Conoce a Bloqui' }));
    expect(screen.getByRole('group', { name: 'Bloqui cuenta su historia' }).textContent).toMatch(/Soy Bloqui/);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByRole('group', { name: 'Bloqui cuenta su historia' }).textContent).toMatch(/ayudarte en todo momento/);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByRole('group', { name: 'Bloqui cuenta su historia' })).toBeNull();
  });
});
