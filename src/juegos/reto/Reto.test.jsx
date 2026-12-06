import { render, screen, fireEvent, act } from '@testing-library/react';
import Reto from './Reto.jsx';

const DATOS = {
  segundos: 10,
  comodines: true,
  bonificacion: true,
  preguntas: [
    { pregunta: '¿Capital de Chile?', opciones: ['Santiago', 'Lima', 'Quito', 'Bogotá'], correcta: 0 },
    { pregunta: '¿2 + 2?', opciones: ['3', '4'], correcta: 1 },
  ],
};
const opcion = (texto) => screen.getByRole('button', { name: new RegExp(`^${texto}`) });
const reloj = () => screen.getByRole('timer').textContent;

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('Reto', () => {
  it('muestra la pregunta, el reloj, los puntos y los comodines', () => {
    render(<Reto {...DATOS} />);
    expect(screen.getByText('Pregunta 1 de 2')).toBeTruthy();
    expect(screen.getByRole('heading', { name: '¿Capital de Chile?' })).toBeTruthy();
    expect(reloj()).toMatch(/10 s/);
    expect(screen.getByText(/0 puntos/)).toBeTruthy();
    expect(screen.getByRole('button', { name: /50\/50/ })).toBeTruthy();
  });

  it('el reloj baja cada segundo', () => {
    render(<Reto {...DATOS} />);
    act(() => { vi.advanceTimersByTime(3000); });
    expect(reloj()).toMatch(/7 s/);
  });

  it('acertar suma puntos y muestra Siguiente', () => {
    render(<Reto {...DATOS} />);
    fireEvent.click(opcion('Santiago'));
    expect(screen.getByText(/Correcto! \+10 puntos/)).toBeTruthy();
    expect(screen.getByText(/10 puntos/, { selector: '.reto-puntos' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Siguiente/ })).toBeTruthy();
  });

  it('equivocarse muestra la correcta, sin quitar puntos', () => {
    render(<Reto {...DATOS} />);
    fireEvent.click(opcion('Lima'));
    expect(screen.getByText(/Esta era la respuesta correcta/)).toBeTruthy();
    expect(opcion('Santiago').className).toMatch(/acertada/);
    expect(screen.getByText(/0 puntos/, { selector: '.reto-puntos' })).toBeTruthy();
  });

  it('al acabarse el tiempo avisa con suavidad y muestra la respuesta', () => {
    render(<Reto {...DATOS} />);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByText(/Se acabó el tiempo/)).toBeTruthy();
    expect(opcion('Santiago').className).toMatch(/acertada/);
  });

  it('el comodín 50/50 descarta dos respuestas y se gasta; el de tiempo suma 10 segundos', () => {
    render(<Reto {...DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: /50\/50/ }));
    expect(document.querySelectorAll('.cuestionario-opcion.descartada')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /50\/50/ }).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /10 segundos/ }));
    expect(reloj()).toMatch(/20 s/);
    expect(screen.getByRole('button', { name: /10 segundos/ }).disabled).toBe(true);
  });

  it('la última pregunta es de bonificación y vale el doble; al final muestra puntos y estrellas', () => {
    render(<Reto {...DATOS} />);
    fireEvent.click(opcion('Santiago'));
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/ }));
    expect(screen.getByText(/bonificación/)).toBeTruthy();
    fireEvent.click(opcion('4'));
    expect(screen.getByText(/\+20 puntos/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Ver resultado/ }));
    expect(screen.getByRole('status').textContent).toBe('Sumaste 30 de 30 puntos');
    expect(screen.getByRole('img', { name: '3 de 3 estrellas' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('Pregunta 1 de 2')).toBeTruthy();
  });

  it('sin comodines no se muestran sus botones', () => {
    render(<Reto {...DATOS} comodines={false} />);
    expect(screen.queryByRole('button', { name: /50\/50/ })).toBeNull();
  });

  it('en pausa el reloj se detiene', () => {
    render(<Reto {...DATOS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pausar' }));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(reloj()).toMatch(/10 s/);
    fireEvent.click(screen.getByRole('button', { name: 'Reanudar' }));
    act(() => { vi.advanceTimersByTime(2000); });
    expect(reloj()).toMatch(/8 s/);
  });

  it('con contenido inválido muestra un aviso en vez de caerse', () => {
    render(<Reto preguntas={[{ pregunta: '' }]} />);
    expect(screen.getByRole('alert').textContent).toMatch(/No hay preguntas/);
  });
});
