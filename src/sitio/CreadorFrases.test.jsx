import { render, screen, fireEvent } from '@testing-library/react';
import CreadorFrases from './CreadorFrases.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorFrases onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};

describe('CreadorFrases', () => {
  it('muestra dos frases y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByText('Frase 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-frases');
  });

  it('probar sin nada escrito muestra errores y no abre el juego; el error del campo queda enlazado', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Frase 1', 'Sin corchetes');
    const campo = screen.getByLabelText('Frase 1');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/corchetes/);
  });

  it('muestra una vista previa con rayas en los huecos', () => {
    montar();
    escribir('Frase 1', 'El [sol] brilla');
    expect(screen.getByText('Se verá así: El ____ brilla')).toBeTruthy();
  });

  it('probar abre el juego con las frases escritas', () => {
    const { onJugar } = montar();
    escribir('Frase 1', 'El [sol] brilla');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('completar-frase', { frases: [{ texto: 'El [sol] brilla' }] });
  });

  it('guardar exige nombre; con nombre guarda, y luego se puede editar y eliminar', () => {
    montar();
    escribir('Frase 1', 'El [sol] brilla');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis frases');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('status').textContent).toMatch(/guardada/);
    expect(screen.getByText('1 frase')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Frase 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Frase 1').value).toBe('El [sol] brilla');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.frases'))).toHaveLength(0);
  });

  it('agrega y quita frases', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar frase' }));
    expect(screen.getByText('Frase 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la frase 3' }));
    expect(screen.queryByText('Frase 3')).toBeNull();
  });
});
