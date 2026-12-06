import { render, screen, fireEvent } from '@testing-library/react';
import CreadorCuestionario from './CreadorCuestionario.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const llenarPregunta1 = () => {
  escribir('Texto de la pregunta 1', '¿2 + 2?');
  escribir('Respuesta 1, pregunta 1', '3');
  escribir('Respuesta 2, pregunta 1', '4');
  fireEvent.click(screen.getByLabelText('Marcar la respuesta 2 de la pregunta 1 como correcta'));
};
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorCuestionario onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const PREGUNTAS_1 = [{ pregunta: '¿2 + 2?', dibujo: '', opciones: ['3', '4'], correcta: 1 }];

describe('CreadorCuestionario', () => {
  it('enlaza cada error con su campo (aria-describedby)', () => {
    montar();
    escribir('Respuesta 1, pregunta 1', 'a');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    const campo = screen.getByLabelText('Texto de la pregunta 1');
    expect(campo.getAttribute('aria-invalid')).toBe('true');
    const error = document.getElementById(campo.getAttribute('aria-describedby'));
    expect(error.textContent).toBe('Falta la pregunta.');
  });

  it('muestra el nombre, la pregunta 1 con 3 respuestas y los botones', () => {
    montar();
    expect(screen.getByLabelText('Nombre de la actividad')).toBeTruthy();
    expect(screen.getByText('Pregunta 1')).toBeTruthy();
    expect(screen.getByLabelText('Respuesta 3, pregunta 1')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Probar el juego' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Guardar actividad' })).toBeTruthy();
    expect(screen.getByText('Todavía no has guardado ninguna.')).toBeTruthy();
  });

  it('Guardar con todo vacío marca los errores y no guarda', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert').textContent).toMatch(/Revisa los campos/);
    expect(screen.getByText('Escribe un nombre para la actividad.')).toBeTruthy();
    expect(screen.getByText('Agrega al menos una pregunta.')).toBeTruthy();
    expect(screen.queryByText('Actividad guardada.')).toBeNull();
  });

  it('pide marcar la correcta y el error desaparece al marcarla', () => {
    montar();
    escribir('Texto de la pregunta 1', '¿2 + 2?');
    escribir('Respuesta 1, pregunta 1', '3');
    escribir('Respuesta 2, pregunta 1', '4');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Marca cuál es la respuesta correcta.')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Marcar la respuesta 2 de la pregunta 1 como correcta'));
    expect(screen.queryByText('Marca cuál es la respuesta correcta.')).toBeNull();
  });

  it('marca respuestas repetidas y dibujo que no es emoji', () => {
    montar();
    escribir('Texto de la pregunta 1', 'x');
    escribir('Dibujo de la pregunta 1 (opcional)', 'gato');
    escribir('Respuesta 1, pregunta 1', 'Azul');
    escribir('Respuesta 2, pregunta 1', 'azul');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(screen.getByText('Esta respuesta está repetida.')).toBeTruthy();
    expect(screen.getByText('Escribe un solo dibujo (emoji).')).toBeTruthy();
  });

  it('Probar con datos correctos abre el juego con esas preguntas, sin exigir el nombre', () => {
    const { onJugar } = montar();
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('cuestionario', { preguntas: PREGUNTAS_1 });
  });

  it('Probar con errores no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
  });

  it('Guardar guarda, lista la actividad y sobrevive a recargar la página', () => {
    montar();
    escribir('Nombre de la actividad', 'Sumas');
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('status').textContent).toBe('Actividad guardada.');
    expect(screen.getByText('1 pregunta')).toBeTruthy();
    document.body.innerHTML = '';
    montar();
    expect(screen.getByLabelText('Jugar Sumas')).toBeTruthy();
  });

  it('guardar dos veces la misma actividad no la duplica', () => {
    montar();
    escribir('Nombre de la actividad', 'Sumas');
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getAllByLabelText(/^Jugar /)).toHaveLength(1);
  });

  it('Jugar una guardada abre el juego con sus preguntas', () => {
    const { onJugar } = montar();
    escribir('Nombre de la actividad', 'Sumas');
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByLabelText('Jugar Sumas'));
    expect(onJugar).toHaveBeenLastCalledWith('cuestionario', { preguntas: PREGUNTAS_1 });
  });

  it('Editar carga la actividad con la correcta marcada y guardar la actualiza', () => {
    montar();
    escribir('Nombre de la actividad', 'Sumas');
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Nombre de la actividad').value).toBe('');
    fireEvent.click(screen.getByLabelText('Editar Sumas'));
    expect(screen.getByLabelText('Texto de la pregunta 1').value).toBe('¿2 + 2?');
    expect(screen.getByLabelText('Marcar la respuesta 2 de la pregunta 1 como correcta').checked).toBe(true);
    escribir('Nombre de la actividad', 'Sumas fáciles');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getAllByLabelText(/^Jugar /)).toHaveLength(1);
    expect(screen.getByLabelText('Jugar Sumas fáciles')).toBeTruthy();
  });

  it('Eliminar pide confirmación y se puede cancelar', () => {
    montar();
    escribir('Nombre de la actividad', 'Sumas');
    llenarPregunta1();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByLabelText('Eliminar Sumas'));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.getByLabelText('Jugar Sumas')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Eliminar Sumas'));
    fireEvent.click(screen.getByLabelText('Confirmar eliminar Sumas'));
    expect(screen.queryByLabelText('Jugar Sumas')).toBeNull();
  });

  it('agregar respuesta tiene tope de 4; no se puede bajar de 2; agregar y quitar preguntas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar respuesta' }));
    expect(screen.getByRole('button', { name: '+ Agregar respuesta' }).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText('Quitar la respuesta 4 de la pregunta 1'));
    fireEvent.click(screen.getByLabelText('Quitar la respuesta 3 de la pregunta 1'));
    expect(screen.getByLabelText('Quitar la respuesta 1 de la pregunta 1').disabled).toBe(true);
    expect(screen.queryByRole('button', { name: /^Quitar la pregunta/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar pregunta' }));
    expect(screen.getByText('Pregunta 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la pregunta 2' }));
    expect(screen.queryByText('Pregunta 2')).toBeNull();
  });

  it('"Volver a la plantilla" regresa a su página', () => {
    const { onIr } = montar();
    fireEvent.click(screen.getByRole('button', { name: '← Volver a la plantilla' }));
    expect(onIr).toHaveBeenCalledWith('plantilla-cuestionario');
  });
});
