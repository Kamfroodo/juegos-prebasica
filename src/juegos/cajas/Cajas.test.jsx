import { render, screen, fireEvent } from '@testing-library/react';
import Cajas from './Cajas.jsx';

const DATOS = [{ texto: 'Un gato', dibujo: '🐱' }, { texto: 'Una estrella', dibujo: '⭐' }];
const cerradas = () => screen.queryAllByRole('button', { name: /^Abrir la caja/ });

describe('Cajas', () => {
  it('muestra todas las cajas cerradas y numeradas', () => {
    render(<Cajas cajas={DATOS} />);
    expect(cerradas()).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Abrir la caja 1' })).toBeTruthy();
    expect(screen.getByText('Quedan 2 de 2 cajas por abrir')).toBeTruthy();
    expect(screen.getByText('Toca una caja para abrirla')).toBeTruthy();
  });

  it('al abrir una caja muestra lo que había dentro y baja el contador', () => {
    render(<Cajas cajas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir la caja 1' }));
    expect(cerradas()).toHaveLength(1);
    expect(screen.getByRole('button', { name: /^Caja 1 abierta: / }).getAttribute('aria-label')).toMatch(/Un gato|Una estrella/);
    expect(screen.getByText('Quedan 1 de 2 cajas por abrir')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toMatch(/Dentro había: .*(gato|estrella)/);
  });

  it('abrir una caja que ya está abierta no la cambia', () => {
    render(<Cajas cajas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir la caja 2' }));
    const contenido = screen.getByRole('status').textContent;
    fireEvent.click(screen.getByRole('button', { name: /^Caja 2 abierta/ }));
    expect(screen.getByRole('status').textContent).toBe(contenido);
  });

  it('al abrir todas celebra y permite jugar otra vez con las cajas cerradas', () => {
    render(<Cajas cajas={DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir la caja 2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir la caja 1' }));
    expect(screen.getByText(/Abriste todas las cajas/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(cerradas()).toHaveLength(2);
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<Cajas cajas={[DATOS[0]]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay cajas/);
  });
});
