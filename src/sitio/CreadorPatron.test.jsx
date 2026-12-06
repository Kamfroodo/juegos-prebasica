import { render, screen, fireEvent } from '@testing-library/react';
import CreadorPatron from './CreadorPatron.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorPatron onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Secuencia del patrón 1', '🔴🔵🔴🔵🔴');
  escribir('Dibujo que falta del patrón 1', '🔵');
  escribir('Dibujos equivocados del patrón 1', '🟢');
};

describe('CreadorPatron', () => {
  it('permite volver a la plantilla', () => {
    const { onIr } = montar();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-patron');
  });

  it('probar sin patrones muestra el error y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('probar abre el juego con los patrones escritos', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('patron', {
      patrones: [{ secuencia: ['🔴', '🔵', '🔴', '🔵', '🔴'], respuesta: '🔵', distractores: ['🟢'] }],
    });
  });

  it('un dibujo de la paleta se agrega a la casilla activa; el que falta se reemplaza', () => {
    montar();
    fireEvent.focus(screen.getByLabelText('Secuencia del patrón 1'));
    fireEvent.click(screen.getByRole('button', { name: 'Usar círculo rojo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Usar círculo azul' }));
    expect(screen.getByLabelText('Secuencia del patrón 1').value).toBe('🔴🔵');
    fireEvent.focus(screen.getByLabelText('Dibujo que falta del patrón 1'));
    fireEvent.click(screen.getByRole('button', { name: 'Usar círculo rojo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Usar círculo azul' }));
    expect(screen.getByLabelText('Dibujo que falta del patrón 1').value).toBe('🔵');
  });

  it('guardar exige nombre; luego guarda la actividad', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(document.querySelector('.campo-error').textContent).toMatch(/nombre/i);
    fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: 'Colores' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.patron'))).toHaveLength(1);
  });
});
