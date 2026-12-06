import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { useColocacion } from '../hooks/useColocacion.js';
import Pieza from './Pieza.jsx';
import Destino from './Destino.jsx';

const dataTransferFalso = () => ({ setData() {}, getData: () => '', effectAllowed: '' });

describe('useColocacion', () => {
  it('elegir dos veces la misma pieza la deselecciona', () => {
    const { result } = renderHook(() => useColocacion(() => {}));
    act(() => result.current.elegir(3));
    expect(result.current.seleccionada).toBe(3);
    act(() => result.current.elegir(3));
    expect(result.current.seleccionada).toBe(null);
  });

  it('soltar sin pieza no llama a alColocar', () => {
    const alColocar = vi.fn();
    const { result } = renderHook(() => useColocacion(alColocar));
    act(() => result.current.soltar(1));
    expect(alColocar).toHaveBeenCalledTimes(0);
  });

  it('soltar con pieza elegida llama alColocar(piezaId, destinoId) y limpia', () => {
    const alColocar = vi.fn();
    const { result } = renderHook(() => useColocacion(alColocar));
    act(() => result.current.elegir(5));
    act(() => result.current.soltar(2));
    expect(alColocar).toHaveBeenCalledTimes(1);
    expect(alColocar.mock.calls[0]).toEqual([5, 2]);
    expect(result.current.seleccionada).toBe(null);
  });

  it('soltar con piezaId explícito (arrastre) lo usa', () => {
    const alColocar = vi.fn();
    const { result } = renderHook(() => useColocacion(alColocar));
    act(() => result.current.soltar(2, 9));
    expect(alColocar.mock.calls[0]).toEqual([9, 2]);
  });
});

describe('Pieza y Destino', () => {
  it('clic en Pieza llama onElegir', () => {
    const onElegir = vi.fn();
    render(<Pieza id={4} onElegir={onElegir} aria-label="p">A</Pieza>);
    fireEvent.click(screen.getByLabelText('p'));
    expect(onElegir.mock.calls[0]).toEqual([4]);
  });

  it('clic en Destino llama onSoltar(id)', () => {
    const onSoltar = vi.fn();
    render(<Destino id={7} onSoltar={onSoltar} aria-label="d" />);
    fireEvent.click(screen.getByLabelText('d'));
    expect(onSoltar.mock.calls[0]).toEqual([7]);
  });

  it('arrastrar una Pieza y soltar en un Destino llama onSoltar(id, piezaId)', () => {
    const onSoltar = vi.fn();
    render(
      <div>
        <Pieza id={4} onElegir={() => {}} aria-label="p">A</Pieza>
        <Destino id={7} onSoltar={onSoltar} aria-label="d" />
      </div>,
    );
    fireEvent.dragStart(screen.getByLabelText('p'), { dataTransfer: dataTransferFalso() });
    fireEvent.drop(screen.getByLabelText('d'), { dataTransfer: dataTransferFalso() });
    expect(onSoltar.mock.calls[0]).toEqual([7, 4]);
  });

  it('soltar fuera de un Destino no llama nada', () => {
    const onSoltar = vi.fn();
    render(
      <div data-testid="fuera">
        <Pieza id={4} onElegir={() => {}} aria-label="p">A</Pieza>
        <Destino id={7} onSoltar={onSoltar} aria-label="d" />
      </div>,
    );
    fireEvent.dragStart(screen.getByLabelText('p'), { dataTransfer: dataTransferFalso() });
    fireEvent.drop(screen.getByTestId('fuera'), { dataTransfer: dataTransferFalso() });
    fireEvent.dragEnd(screen.getByLabelText('p'));
    expect(onSoltar).toHaveBeenCalledTimes(0);
  });

  it('una Pieza desactivada no se puede elegir', () => {
    const onElegir = vi.fn();
    render(<Pieza id={1} desactivada onElegir={onElegir} aria-label="p">A</Pieza>);
    fireEvent.click(screen.getByLabelText('p'));
    expect(onElegir).toHaveBeenCalledTimes(0);
  });
});
