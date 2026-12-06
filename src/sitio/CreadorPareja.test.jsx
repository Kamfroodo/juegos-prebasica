import { render, screen, fireEvent } from '@testing-library/react';
import CreadorPareja from './CreadorPareja.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorPareja onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Pista 1', 'Gato');
  escribir('Respuesta 1', 'Miau');
  escribir('Pista 2', 'Vaca');
  escribir('Respuesta 2', 'Leche');
};
const PAREJAS = [
  { pista: 'Gato', dibujoPista: '', respuesta: 'Miau', dibujoRespuesta: '' },
  { pista: 'Vaca', dibujoPista: '', respuesta: 'Leche', dibujoRespuesta: '' },
];

describe('CreadorPareja', () => {
  it('muestra tres parejas y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByText('Pareja 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-pareja');
  });

  it('probar sin nada escrito muestra errores y no abre el juego; el error del campo queda enlazado', () => {
    const { onJugar } = montar();
    escribir('Pista 1', 'Gato');
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    const campo = screen.getByLabelText('Respuesta 1');
    expect(document.getElementById(campo.getAttribute('aria-describedby')).textContent).toMatch(/Falta la respuesta/);
  });

  it('probar abre el juego con las parejas escritas', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('busca-pareja', { parejas: PAREJAS });
  });

  it('guardar exige nombre; luego se puede editar y eliminar', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis parejas');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByText('2 parejas')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Pista 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Pista 1').value).toBe('Gato');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.pareja'))).toHaveLength(0);
  });

  it('agrega y quita parejas', () => {
    montar();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar pareja' }));
    expect(screen.getByText('Pareja 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la pareja 4' }));
    expect(screen.queryByText('Pareja 4')).toBeNull();
  });
});
