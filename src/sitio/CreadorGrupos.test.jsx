import { render, screen, fireEvent } from '@testing-library/react';
import CreadorGrupos from './CreadorGrupos.jsx';

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn();
});

const escribir = (etiqueta, valor) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
const montar = () => {
  const onIr = vi.fn();
  const onJugar = vi.fn();
  render(<CreadorGrupos onIr={onIr} onJugar={onJugar} />);
  return { onIr, onJugar };
};
const llenar = () => {
  escribir('Nombre del grupo 1', 'Frutas');
  escribir('Dibujo del elemento 1 del grupo 1', '🍎');
  escribir('Nombre del grupo 2', 'Animales');
  escribir('Dibujo del elemento 1 del grupo 2', '🐶');
};
const GRUPOS = [
  { nombre: 'Frutas', dibujo: '', elementos: [{ dibujo: '🍎', nombre: '' }] },
  { nombre: 'Animales', dibujo: '', elementos: [{ dibujo: '🐶', nombre: '' }] },
];

describe('CreadorGrupos', () => {
  it('muestra dos grupos y permite volver a la plantilla', () => {
    const { onIr } = montar();
    expect(screen.getByText('Grupo 2')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Volver a la plantilla/ }));
    expect(onIr).toHaveBeenCalledWith('plantilla-grupos');
  });

  it('probar sin nada escrito muestra errores y no abre el juego', () => {
    const { onJugar } = montar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre del grupo 1', 'Frutas');
    escribir('Nombre del elemento 1 del grupo 1 (opcional)', 'manzana');
    const dib = screen.getByLabelText('Dibujo del elemento 1 del grupo 1');
    expect(dib.getAttribute('aria-describedby')).toBeTruthy();
    expect(document.getElementById(dib.getAttribute('aria-describedby')).textContent).toMatch(/Falta el dibujo/);
  });

  it('probar abre el juego con los grupos escritos', () => {
    const { onJugar } = montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Probar el juego' }));
    expect(onJugar).toHaveBeenCalledWith('clasificar', { grupos: GRUPOS });
  });

  it('guardar exige nombre; con nombre guarda y la actividad aparece en la lista', () => {
    montar();
    llenar();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    escribir('Nombre de la actividad', 'Mis grupos');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    expect(screen.getByRole('status').textContent).toMatch(/guardada/);
    expect(screen.getByText('2 grupos')).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.grupos'))).toHaveLength(1);
  });

  it('agrega y quita elementos y grupos', () => {
    montar();
    fireEvent.click(screen.getAllByRole('button', { name: '+ Agregar elemento' })[0]);
    expect(screen.getByLabelText('Dibujo del elemento 3 del grupo 1')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar el elemento 3 del grupo 1' }));
    expect(screen.queryByLabelText('Dibujo del elemento 3 del grupo 1')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: '+ Agregar grupo' }));
    expect(screen.getByText('Grupo 3')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Quitar el grupo 3' }));
    expect(screen.queryByText('Grupo 3')).toBeNull();
  });

  it('una actividad guardada se puede editar y eliminar', () => {
    montar();
    llenar();
    escribir('Nombre de la actividad', 'Mis grupos');
    fireEvent.click(screen.getByRole('button', { name: 'Guardar actividad' }));
    fireEvent.click(screen.getByRole('button', { name: 'Empezar una actividad nueva' }));
    expect(screen.getByLabelText('Nombre del grupo 1').value).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /Editar/ }));
    expect(screen.getByLabelText('Nombre del grupo 1').value).toBe('Frutas');
    fireEvent.click(screen.getByRole('button', { name: /Eliminar/ }));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar eliminar/ }));
    expect(JSON.parse(localStorage.getItem('profejuega.actividades.grupos'))).toHaveLength(0);
  });
});
