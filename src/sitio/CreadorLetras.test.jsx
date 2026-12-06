import { render, screen, fireEvent } from '@testing-library/react';
import CreadorLetras from './CreadorLetras.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorLetras onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};

describe('CreadorLetras', () => {
  it('muestra tres filas y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByLabelText('Palabra o frase 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-letras');
  });

  it('probar sin nada escrito muestra errores y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('un texto con números muestra su error enlazado al campo', () => {
    montar();
    escribir('Palabra o frase 1', 'a1b');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Palabra o frase 1');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/solo letras/);
  });

  it('probar abre el juego "Armar la palabra" con las palabras escritas', () => {
    const { onJugar } = montar();
    escribir('Palabra o frase 1', 'gato');
    escribir('Dibujo de la palabra 1 (opcional)', '🐱');
    escribir('Palabra o frase 2', 'el sol');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('armar-palabra', {
      palabras: [{ palabra: 'gato', dibujo: '🐱' }, { palabra: 'el sol', dibujo: '' }],
    });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    escribir('Palabra o frase 1', 'gato');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis palabras');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('1 palabra')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Palabra o frase 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Palabra o frase 1').value).toBe('gato');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.letras'))).toHaveLength(0);
  });

  it('agrega y quita filas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar palabra' }));
    expect(screen.getByLabelText('Palabra o frase 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la palabra 4' }));
    expect(screen.queryByLabelText('Palabra o frase 4')).toBeNull();
  });
});
