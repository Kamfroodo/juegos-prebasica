import { render, screen, fireEvent } from '@testing-library/react';
import CreadorCajas from './CreadorCajas.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorCajas onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Texto de la caja 1', 'Salta');
  escribir('Dibujo de la caja 1 (opcional)', '🐸');
  escribir('Texto de la caja 2', 'Aplaude');
};

describe('CreadorCajas', () => {
  it('muestra tres cajas y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByLabelText('Texto de la caja 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-cajas');
  });

  it('probar con una sola caja muestra el error y no abre el juego', () => {
    const { onJugar } = montar();
    escribir('Texto de la caja 1', 'Salta');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(document.querySelector('.campo-error').textContent).toMatch(/al menos 2 cajas/);
  });

  it('un dibujo inválido muestra su error enlazado al campo', () => {
    montar();
    llenar();
    escribir('Dibujo de la caja 2 (opcional)', 'xyz');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Dibujo de la caja 2 (opcional)');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/emojis/);
  });

  it('probar abre el juego con las cajas escritas', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('cajas', {
      cajas: [{ texto: 'Salta', dibujo: '🐸' }, { texto: 'Aplaude', dibujo: '' }],
    });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis cajas');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('2 cajas')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Texto de la caja 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Texto de la caja 1').value).toBe('Salta');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.cajas'))).toHaveLength(0);
  });

  it('agrega y quita cajas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar caja' }));
    expect(screen.getByLabelText('Texto de la caja 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la caja 4' }));
    expect(screen.queryByLabelText('Texto de la caja 4')).toBeNull();
  });
});
