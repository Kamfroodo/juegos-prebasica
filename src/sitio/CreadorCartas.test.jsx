import { render, screen, fireEvent } from '@testing-library/react';
import CreadorCartas from './CreadorCartas.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorCartas onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Texto de la carta 1', 'Salta');
  escribir('Dibujo de la carta 1 (opcional)', '🐸');
  escribir('Texto de la carta 2', 'Aplaude');
};

describe('CreadorCartas', () => {
  it('muestra tres cartas y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByLabelText('Texto de la carta 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-cartas');
  });

  it('probar con una sola carta muestra el error y no abre el juego', () => {
    const { onJugar } = montar();
    escribir('Texto de la carta 1', 'Salta');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(document.querySelector('.campo-error').textContent).toMatch(/al menos 2 cartas/);
  });

  it('un dibujo inválido muestra su error enlazado al campo', () => {
    montar();
    llenar();
    escribir('Dibujo de la carta 2 (opcional)', 'xyz');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Dibujo de la carta 2 (opcional)');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/emojis/);
  });

  it('probar abre el juego con las cartas escritas', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('cartas', {
      cartas: [{ texto: 'Salta', dibujo: '🐸' }, { texto: 'Aplaude', dibujo: '' }],
    });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mi mazo');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('2 cartas')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Texto de la carta 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Texto de la carta 1').value).toBe('Salta');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.cartas'))).toHaveLength(0);
  });

  it('agrega y quita cartas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar carta' }));
    expect(screen.getByLabelText('Texto de la carta 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la carta 4' }));
    expect(screen.queryByLabelText('Texto de la carta 4')).toBeNull();
  });
});
