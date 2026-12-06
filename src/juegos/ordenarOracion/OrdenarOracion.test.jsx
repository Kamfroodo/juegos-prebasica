import { render, screen, fireEvent } from '@testing-library/react';
import OrdenarOracion from './OrdenarOracion.jsx';

const DATOS = [{ texto: 'El gato duerme' }, { texto: 'Hola mundo' }];
const palabra = (n) => screen.queryByRole('button', { name: `Palabra ${n}` });
const lugar = (n) => screen.getByRole('button', { name: new RegExp(`^Lugar ${n}`) });
const poner = (w, n) => {
  fireEvent.click(palabra(w));
  fireEvent.click(lugar(n));
};

describe('OrdenarOracion', () => {
  it('muestra los lugares vacíos y las palabras por colocar', () => {
    render(<OrdenarOracion oraciones={DATOS} />);
    expect(screen.getByText('1 de 2')).toBeTruthy();
    expect(lugar(1) && lugar(2) && lugar(3)).toBeTruthy();
    expect(palabra('El') && palabra('gato') && palabra('duerme')).toBeTruthy();
  });

  it('elegir una palabra y un lugar la coloca; tocar el lugar la devuelve', () => {
    render(<OrdenarOracion oraciones={DATOS} />);
    poner('gato', 2);
    expect(palabra('gato')).toBeNull();
    expect(lugar(2).textContent).toBe('gato');
    fireEvent.click(lugar(2));
    expect(palabra('gato')).toBeTruthy();
  });

  it('al armarla bien celebra y pasa a la siguiente; la última permite jugar otra vez', () => {
    render(<OrdenarOracion oraciones={DATOS} />);
    poner('El', 1);
    poner('gato', 2);
    poner('duerme', 3);
    expect(screen.getByRole('status').textContent).toMatch(/Armaste la oración/);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(screen.getByText('2 de 2')).toBeTruthy();
    poner('Hola', 1);
    poner('mundo', 2);
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('1 de 2')).toBeTruthy();
  });

  it('con errores marca los lugares equivocados sin castigo y deja corregirlos', () => {
    render(<OrdenarOracion oraciones={DATOS} />);
    poner('El', 1);
    poner('duerme', 2);
    poner('gato', 3);
    expect(screen.getByRole('status').textContent).toMatch(/Casi/);
    expect(lugar(1).className).toMatch(/bien/);
    expect(lugar(2).className).toMatch(/mal/);
    fireEvent.click(lugar(2));
    fireEvent.click(lugar(3));
    poner('gato', 2);
    poner('duerme', 3);
    expect(screen.getByRole('status').textContent).toMatch(/Armaste la oración/);
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<OrdenarOracion oraciones={[{ texto: 'Hola' }]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay oraciones/);
  });
});
