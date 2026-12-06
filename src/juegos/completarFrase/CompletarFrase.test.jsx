import { render, screen, fireEvent } from '@testing-library/react';
import CompletarFrase from './CompletarFrase.jsx';

const DATOS = [{ texto: 'El [gato] dice [miau].' }, { texto: 'El [sol] brilla.' }];
const palabra = (n) => screen.queryByRole('button', { name: `Palabra ${n}` });
const hueco = (n) => screen.getByRole('button', { name: new RegExp(`^Espacio ${n}`) });
const poner = (p, h) => {
  fireEvent.click(palabra(p));
  fireEvent.click(hueco(h));
};

describe('CompletarFrase', () => {
  it('muestra la frase con sus huecos y las palabras por colocar', () => {
    render(<CompletarFrase frases={DATOS} />);
    expect(screen.getByText('1 de 2')).toBeTruthy();
    expect(hueco(1)).toBeTruthy();
    expect(hueco(2)).toBeTruthy();
    expect(palabra('gato') && palabra('miau')).toBeTruthy();
  });

  it('elegir una palabra y luego su hueco la coloca', () => {
    render(<CompletarFrase frases={DATOS} />);
    poner('gato', 1);
    expect(palabra('gato')).toBeNull();
    expect(hueco(1).textContent).toBe('gato');
  });

  it('en un hueco equivocado la palabra se queda donde estaba, sin castigo', () => {
    render(<CompletarFrase frases={DATOS} />);
    poner('miau', 1);
    expect(palabra('miau')).toBeTruthy();
    expect(hueco(1).textContent).toBe('');
  });

  it('al completar la frase celebra y pasa a la siguiente; en la última permite jugar otra vez', () => {
    render(<CompletarFrase frases={DATOS} />);
    poner('gato', 1);
    poner('miau', 2);
    expect(screen.getByRole('status').textContent).toMatch(/Muy bien/);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByText('2 de 2')).toBeTruthy();
    poner('sol', 1);
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<CompletarFrase frases={[{ texto: 'sin huecos' }]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay frases/);
  });
});
