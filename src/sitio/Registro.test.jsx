import { render, screen, fireEvent } from '@testing-library/react';
import Registro, { validar } from './Registro.jsx';

const buenos = { correo: 'ana@colegio.cl', nombre: 'Ana', clave: 'clave1234', clave2: 'clave1234', acepta: true };

describe('validar', () => {
  it('acepta datos correctos', () => {
    expect(validar(buenos)).toEqual({});
  });
  it('exige cada campo', () => {
    const e = validar({ correo: '', nombre: ' ', clave: '', clave2: '', acepta: false });
    expect(Object.keys(e).sort()).toEqual(['acepta', 'clave', 'clave2', 'correo', 'nombre']);
  });
  it('rechaza correo mal escrito, clave corta y claves distintas', () => {
    expect(validar({ ...buenos, correo: 'ana@colegio' }).correo).toBeTruthy();
    expect(validar({ ...buenos, clave: 'corta', clave2: 'corta' }).clave).toBeTruthy();
    expect(validar({ ...buenos, clave2: 'otra-clave1' }).clave2).toBeTruthy();
  });
});

describe('Registro', () => {
  const llenar = (d) => {
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: d.correo } });
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: d.nombre } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: d.clave } });
    fireEvent.change(screen.getByLabelText('Confirmar contraseña'), { target: { value: d.clave2 } });
    if (d.acepta) fireEvent.click(screen.getByLabelText('Acepto las condiciones de uso'));
  };

  it('tiene todos los campos, el botón de registro y el de Google', () => {
    render(<Registro onIr={() => {}} />);
    for (const etiqueta of ['Correo electrónico', 'Nombre', 'Contraseña', 'Confirmar contraseña', 'Acepto las condiciones de uso']) {
      expect(screen.getByLabelText(etiqueta)).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: 'Registrarme' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Google/ })).toBeTruthy();
  });

  it('con el formulario vacío muestra los errores y no avanza', () => {
    render(<Registro onIr={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(screen.getByText('Escribe tu correo electrónico.')).toBeTruthy();
    expect(screen.getByText('Para registrarte debes aceptar las condiciones de uso.')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('sin aceptar las condiciones no avanza', () => {
    render(<Registro onIr={() => {}} />);
    llenar({ ...buenos, acepta: false });
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(screen.getByText('Para registrarte debes aceptar las condiciones de uso.')).toBeTruthy();
  });

  it('corregir un campo borra su error', () => {
    render(<Registro onIr={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana' } });
    expect(screen.queryByText('Escribe tu nombre.')).toBeNull();
  });

  it('con datos correctos avisa que aún no se crea la cuenta', () => {
    render(<Registro onIr={() => {}} />);
    llenar(buenos);
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(screen.getByRole('status').textContent).toMatch(/no se creó ninguna cuenta/);
  });

  it('el botón de Google avisa que aún no está disponible', () => {
    render(<Registro onIr={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /Google/ }));
    expect(screen.getByRole('status').textContent).toMatch(/todavía no está disponible/);
  });

  it('"Inicia sesión" lleva a esa sección', () => {
    const ir = vi.fn();
    render(<Registro onIr={ir} />);
    fireEvent.click(screen.getByRole('button', { name: 'Inicia sesión' }));
    expect(ir).toHaveBeenCalledWith('login');
  });
});
