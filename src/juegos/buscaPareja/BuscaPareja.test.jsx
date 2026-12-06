import { render, screen, fireEvent } from '@testing-library/react';
import BuscaPareja from './BuscaPareja.jsx';

const DATOS = [
  { pista: 'Gato', dibujoPista: '🐱', respuesta: 'Miau' },
  { pista: 'Vaca', dibujoPista: '🐮', respuesta: 'Leche' },
];
const respuesta = (n) => screen.queryByRole('button', { name: new RegExp(`^Respuesta .*${n}$`) });
// La pista actual dice cuál respuesta es la correcta.
const correcta = () => (screen.getByRole('group', { name: /^Pista:/ }).getAttribute('aria-label').includes('Gato') ? 'Miau' : 'Leche');
const incorrecta = () => (correcta() === 'Miau' ? 'Leche' : 'Miau');

describe('BuscaPareja', () => {
  it('muestra una pista, todas las respuestas y cuántas quedan', () => {
    render(<BuscaPareja parejas={DATOS} />);
    expect(screen.getByRole('group', { name: /^Pista:/ })).toBeTruthy();
    expect(respuesta('Miau') && respuesta('Leche')).toBeTruthy();
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
  });

  it('una respuesta equivocada avisa con suavidad y se queda en pantalla', () => {
    render(<BuscaPareja parejas={DATOS} />);
    fireEvent.click(respuesta(incorrecta()));
    expect(screen.getByText('Casi. Prueba con otra respuesta.')).toBeTruthy();
    expect(respuesta(incorrecta())).toBeTruthy();
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
  });

  it('la respuesta correcta desaparece y pasa a la pista siguiente', () => {
    render(<BuscaPareja parejas={DATOS} />);
    const primera = correcta();
    fireEvent.click(respuesta(primera));
    expect(respuesta(primera)).toBeNull();
    expect(screen.getByText('Quedan 1 de 2')).toBeTruthy();
    expect(correcta()).not.toBe(primera);
  });

  it('al resolver todas celebra y permite jugar otra vez', () => {
    render(<BuscaPareja parejas={DATOS} />);
    fireEvent.click(respuesta(correcta()));
    fireEvent.click(respuesta(correcta()));
    expect(screen.getByText(/Encontraste todas las parejas/)).toBeTruthy();
    expect(screen.queryByRole('group', { name: /^Pista:/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('Quedan 2 de 2')).toBeTruthy();
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<BuscaPareja parejas={[DATOS[0]]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay parejas/);
  });
});
