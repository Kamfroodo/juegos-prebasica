import { render, screen, fireEvent } from '@testing-library/react';
import CreadorOracion from './CreadorOracion.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorOracion onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};

describe('CreadorOracion', () => {
  it('muestra dos oraciones y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByText('Oración 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-oracion');
  });

  it('probar sin nada escrito muestra errores y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('una oración de una sola palabra muestra su error enlazado al campo', () => {
    montar();
    escribir('Oración 1', 'Hola');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Oración 1');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/al menos 2 palabras/);
  });

  it('probar abre el juego con las oraciones escritas', () => {
    const { onJugar } = montar();
    escribir('Oración 1', 'El gato duerme');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('oracion', { oraciones: [{ texto: 'El gato duerme' }] });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    escribir('Oración 1', 'El gato duerme');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis oraciones');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('1 oración')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Oración 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Oración 1').value).toBe('El gato duerme');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.oracion'))).toHaveLength(0);
  });

  it('agrega y quita oraciones', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar oración' }));
    expect(screen.getByText('Oración 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la oración 3' }));
    expect(screen.queryByText('Oración 3')).toBeNull();
  });
});
