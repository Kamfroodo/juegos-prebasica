import { render, screen, fireEvent } from '@testing-library/react';
import CreadorFlash from './CreadorFlash.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorFlash onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Frente de la tarjeta 1', 'Gato');
  escribir('Reverso de la tarjeta 1', 'miau');
};
const TARJETAS = [{ frente: 'Gato', dibujoFrente: '', reverso: 'miau', dibujoReverso: '' }];

describe('CreadorFlash', () => {
  it('muestra dos tarjetas y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByText('Tarjeta 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-flash');
  });

  it('probar sin nada escrito muestra errores enlazados al campo y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Frente de la tarjeta 1', 'Gato');
    const campo = screen.getByLabelText('Reverso de la tarjeta 1');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/reverso/);
  });

  it('probar abre el juego con las tarjetas escritas', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('tarjetas-flash', { tarjetas: TARJETAS });
  });

  it('guardar exige nombre, guarda, y la actividad se puede editar y jugar', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('Escribe un nombre para la actividad.')).toBeTruthy();
    escribir('Nombre de la actividad', 'Animales');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('status').textContent).toBe('Actividad guardada.');
    fireEvent.click(screen.getByLabelText('Jugar Animales'));
    expect(onJugar).toHaveBeenCalledWith('tarjetas-flash', { tarjetas: TARJETAS });
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Frente de la tarjeta 1').value).toBe('');
    fireEvent.click(screen.getByLabelText('Editar Animales'));
    expect(screen.getByLabelText('Reverso de la tarjeta 1').value).toBe('miau');
  });

  it('agrega y quita tarjetas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar tarjeta' }));
    expect(screen.getByText('Tarjeta 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la tarjeta 3' }));
    expect(screen.queryByText('Tarjeta 3')).toBeNull();
  });
});
