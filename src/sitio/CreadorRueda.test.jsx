import { render, screen, fireEvent } from '@testing-library/react';
import CreadorRueda from './CreadorRueda.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorRueda onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Texto del elemento 1', 'Salta');
  escribir('Dibujo del elemento 1 (opcional)', '🐸');
  escribir('Texto del elemento 2', 'Aplaude');
};

describe('CreadorRueda', () => {
  it('muestra tres elementos y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByLabelText('Texto del elemento 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-rueda');
  });

  it('probar con una soel elemento muestra el error y no abre el juego', () => {
    const { onJugar } = montar();
    escribir('Texto del elemento 1', 'Salta');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(document.querySelector('.campo-error').textContent).toMatch(/al menos 2 elementos/);
  });

  it('un dibujo inválido muestra su error enlazado al campo', () => {
    montar();
    llenar();
    escribir('Dibujo del elemento 2 (opcional)', 'xyz');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Dibujo del elemento 2 (opcional)');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/emojis/);
  });

  it('probar abre el juego con los elementos escritas', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('rueda', {
      elementos: [{ texto: 'Salta', dibujo: '🐸' }, { texto: 'Aplaude', dibujo: '' }],
    });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mi ruleta');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('2 elementos')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Texto del elemento 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Texto del elemento 1').value).toBe('Salta');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.rueda'))).toHaveLength(0);
  });

  it('agrega y quita elementos', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar elemento' }));
    expect(screen.getByLabelText('Texto del elemento 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar el elemento 4' }));
    expect(screen.queryByLabelText('Texto del elemento 4')).toBeNull();
  });
});
