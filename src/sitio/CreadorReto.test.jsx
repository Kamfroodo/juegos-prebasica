import { render, screen, fireEvent } from '@testing-library/react';
import CreadorReto from './CreadorReto.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorReto onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Texto de la pregunta 1', '¿2 + 2?');
  escribir('Respuesta 1, pregunta 1', '3');
  escribir('Respuesta 2, pregunta 1', '4');
  fireEvent.click(screen.getByLabelText('Marcar la respuesta 2 de la pregunta 1 como correcta'));
};

describe('CreadorReto', () => {
  it('muestra los ajustes con sus valores por omisión y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByLabelText('Tiempo para cada pregunta').value).toBe('20');
    expect(screen.getByLabelText(/Ofrecer comodines/).checked).toBe(true);
    expect(screen.getByLabelText(/La última pregunta es de bonificación/).checked).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-reto');
  });

  it('probar sin nada escrito muestra errores y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('probar abre el juego con las preguntas y los ajustes elegidos', () => {
    const { onJugar } = montar();
    llenar();
    escribir('Tiempo para cada pregunta', '45');
    fireEvent.click(screen.getByLabelText(/Ofrecer comodines/));
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('reto', {
      preguntas: [{ pregunta: '¿2 + 2?', dibujo: '', opciones: ['3', '4'], correcta: 1 }],
      segundos: 45,
      comodines: false,
      bonificacion: true,
    });
  });

  it('guardar y editar conserva los ajustes', () => {
    montar();
    llenar();
    escribir('Tiempo para cada pregunta', '30');
    escribir('Nombre de la actividad', 'Mi reto');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('1 pregunta · 30 s')).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.reto'))[0]).toMatchObject({ segundos: 30, comodines: true });
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Tiempo para cada pregunta').value).toBe('20');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Tiempo para cada pregunta').value).toBe('30');
    expect(screen.getByLabelText('Texto de la pregunta 1').value).toBe('¿2 + 2?');
  });
});
