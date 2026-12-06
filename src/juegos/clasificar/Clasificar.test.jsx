import { render, screen, fireEvent } from '@testing-library/react';
import Clasificar from './Clasificar.jsx';

const DATOS = [
  { nombre: 'Frutas', elementos: [{ dibujo: '🍎', nombre: 'manzana' }] },
  { nombre: 'Animales', elementos: [{ dibujo: '🐶', nombre: 'perro' }, { dibujo: '🐱', nombre: 'gato' }] },
];
const pieza = (n) => screen.queryByRole('button', { name: `Elemento ${n}` });
const grupo = (n) => screen.getByRole('button', { name: `Grupo ${n}` });

describe('Clasificar', () => {
  it('muestra los grupos y todas las piezas por clasificar', () => {
    render(<Clasificar grupos={DATOS} />);
    expect(grupo('Frutas')).toBeTruthy();
    expect(grupo('Animales')).toBeTruthy();
    expect(['manzana', 'perro', 'gato'].every((n) => pieza(n))).toBe(true);
  });

  it('elegir una pieza y luego su grupo la coloca', () => {
    render(<Clasificar grupos={DATOS} />);
    fireEvent.click(pieza('manzana'));
    fireEvent.click(grupo('Frutas'));
    expect(pieza('manzana')).toBeNull();
    expect(screen.getByRole('img', { name: 'manzana' })).toBeTruthy();
  });

  it('en un grupo equivocado la pieza se queda donde estaba, sin castigo', () => {
    render(<Clasificar grupos={DATOS} />);
    fireEvent.click(pieza('perro'));
    fireEvent.click(grupo('Frutas'));
    expect(pieza('perro')).toBeTruthy();
    expect(screen.queryByRole('img', { name: 'perro' })).toBeNull();
  });

  it('al clasificar todo celebra y permite jugar otra vez', () => {
    render(<Clasificar grupos={DATOS} />);
    for (const [n, g] of [['manzana', 'Frutas'], ['perro', 'Animales'], ['gato', 'Animales']]) {
      fireEvent.click(pieza(n));
      fireEvent.click(grupo(g));
    }
    expect(screen.getByRole('status').textContent).toMatch(/Lo lograste/);
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(pieza('manzana')).toBeTruthy();
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<Clasificar grupos={[DATOS[0]]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay grupos/);
  });
});
