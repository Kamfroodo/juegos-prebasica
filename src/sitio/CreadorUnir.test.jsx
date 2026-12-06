import { render, screen, fireEvent, within } from '@testing-library/react';
import CreadorUnir from './CreadorUnir.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const llenarDosPares = () => {
  escribir('Dibujo 1, ronda 1', '🐱');
  escribir('Nombre 1, ronda 1', 'gato');
  escribir('Dibujo 2, ronda 1', '🐶');
  escribir('Nombre 2, ronda 1', 'perro');
};
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorUnir onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};

describe('CreadorUnir', () => {
  it('muestra el nombre, la ronda 1 con dos filas, la paleta y los botones', () => {
    montar();
    expect(screen.getByLabelText('Nombre de la actividad')).toBeTruthy();
    expect(screen.getByText('Ronda 1')).toBeTruthy();
    expect(screen.getByLabelText('Dibujo 2, ronda 1')).toBeTruthy();
    expect(screen.getByLabelText('Usar gato')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Probar el juego' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Guardar actividad' })).toBeTruthy();
    expect(screen.getByText('Todavía no has guardado ninguna.')).toBeTruthy();
  });

  it('la paleta llena la primera casilla libre y luego la fila donde se está escribiendo', () => {
    montar();
    fireEvent.click(screen.getByLabelText('Usar gato'));
    expect(screen.getByLabelText('Dibujo 1, ronda 1').value).toBe('🐱');
    expect(screen.getByLabelText('Nombre 1, ronda 1').value).toBe('gato');
    fireEvent.focus(screen.getByLabelText('Nombre 2, ronda 1'));
    fireEvent.click(screen.getByLabelText('Usar perro'));
    expect(screen.getByLabelText('Dibujo 2, ronda 1').value).toBe('🐶');
    expect(screen.getByLabelText('Nombre 2, ronda 1').value).toBe('perro');
  });

  it('la paleta no pisa un nombre que la docente ya escribió', () => {
    montar();
    escribir('Nombre 1, ronda 1', 'minino');
    fireEvent.click(screen.getByLabelText('Usar gato'));
    expect(screen.getByLabelText('Nombre 1, ronda 1').value).toBe('minino');
  });

  it('Guardar con todo vacío marca los errores y no guarda', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert').textContent).toMatch(/Revisa los campos/);
    expect(screen.getByText('Escribe un nombre para la actividad.')).toBeTruthy();
    expect(screen.getByText(/Agrega al menos 2 dibujos/)).toBeTruthy();
    expect(screen.queryByText('Actividad guardada.')).toBeNull();
  });

  it('marca texto que no es un dibujo y nombres repetidos, y los errores se van al corregir', () => {
    montar();
    escribir('Dibujo 1, ronda 1', 'abc');
    escribir('Nombre 1, ronda 1', 'gato');
    escribir('Dibujo 2, ronda 1', '🐶');
    escribir('Nombre 2, ronda 1', 'Gato');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Escribe un solo dibujo (emoji).')).toBeTruthy();
    expect(screen.getByText('Este nombre ya está en la ronda.')).toBeTruthy();
    escribir('Dibujo 1, ronda 1', '🐱');
    expect(screen.queryByText('Escribe un solo dibujo (emoji).')).toBeNull();
  });

  it('Probar con dos pares correctos abre el juego con esas rondas, aunque no haya nombre de actividad', () => {
    const { onJugar } = montar();
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('unir-parejas', {
      rondas: [{ items: [{ id: 'gato', dibujo: '🐱' }, { id: 'perro', dibujo: '🐶' }] }],
    });
  });

  it('Probar con errores no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
  });

  it('Guardar guarda, lista la actividad y sobrevive a recargar la página', () => {
    montar();
    escribir('Nombre de la actividad', 'Animales');
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('status').textContent).toBe('Actividad guardada.');
    expect(screen.getByLabelText('Jugar Animales')).toBeTruthy();
    document.body.innerHTML = '';
    montar();
    expect(screen.getByLabelText('Jugar Animales')).toBeTruthy();
  });

  it('guardar dos veces la misma actividad no la duplica', () => {
    montar();
    escribir('Nombre de la actividad', 'Animales');
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getAllByLabelText(/^Jugar /)).toHaveLength(1);
  });

  it('Jugar una guardada abre el juego con sus rondas', () => {
    const { onJugar } = montar();
    escribir('Nombre de la actividad', 'Animales');
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByLabelText('Jugar Animales'));
    expect(onJugar).toHaveBeenLastCalledWith('unir-parejas', {
      rondas: [{ items: [{ id: 'gato', dibujo: '🐱' }, { id: 'perro', dibujo: '🐶' }] }],
    });
  });

  it('Editar carga la actividad en el formulario y guardar la actualiza', () => {
    montar();
    escribir('Nombre de la actividad', 'Animales');
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Nombre de la actividad').value).toBe('');
    fireEvent.click(screen.getByLabelText('Editar Animales'));
    expect(screen.getByLabelText('Nombre de la actividad').value).toBe('Animales');
    expect(screen.getByLabelText('Nombre 2, ronda 1').value).toBe('perro');
    escribir('Nombre de la actividad', 'Animales de la granja');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getAllByLabelText(/^Jugar /)).toHaveLength(1);
    expect(screen.getByLabelText('Jugar Animales de la granja')).toBeTruthy();
  });

  it('Eliminar pide confirmación y se puede cancelar', () => {
    montar();
    escribir('Nombre de la actividad', 'Animales');
    llenarDosPares();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByLabelText('Eliminar Animales'));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.getByLabelText('Jugar Animales')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Eliminar Animales'));
    fireEvent.click(screen.getByLabelText('Confirmar eliminar Animales'));
    expect(screen.queryByLabelText('Jugar Animales')).toBeNull();
    expect(screen.getByText('Todavía no has guardado ninguna.')).toBeTruthy();
  });

  it('agregar dibujos tiene tope de 9; agregar y quitar rondas; siempre queda una', () => {
    montar();
    for (let i = 0; i < 7; i++) fireEvent.click(screen.getAllByRole('button', { name: '+ Agregar dibujo' })[0]);
    expect(screen.getAllByRole('button', { name: '+ Agregar dibujo' })[0].disabled).toBe(true);
    expect(screen.queryByRole('button', { name: /^Quitar la ronda/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar ronda' }));
    expect(screen.getByText('Ronda 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la ronda 2' }));
    expect(screen.queryByText('Ronda 2')).toBeNull();
  });

  it('quitar un dibujo borra su fila', () => {
    montar();
    fireEvent.click(screen.getByLabelText('Quitar dibujo 2, ronda 1'));
    expect(screen.queryByLabelText('Dibujo 2, ronda 1')).toBeNull();
    expect(within(screen.getByText('Ronda 1').closest('fieldset')).getAllByLabelText(/^Dibujo /)).toHaveLength(1);
  });

  it('"Volver a la plantilla" regresa a su página', () => {
    const { onIr } = montar();
    fireEvent.click(screen.getByRole('button', { name: '← Volver a la plantilla' }));
    expect(onIr).toHaveBeenCalledWith('plantilla-unir');
  });
});
