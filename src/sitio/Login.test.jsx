import { render, screen, fireEvent } from '@testing-library/react';
import Login, { validarLogin } from './Login.jsx';

describe('validarLogin', () => {
  it('acepta usuario y contraseña', () => {
    expect(validarLogin({ usuario: 'ana', clave: 'x' })).toEqual({});
  });
  it('exige ambos campos', () => {
    expect(Object.keys(validarLogin({ usuario: '  ', clave: '' })).sort()).toEqual(['clave', 'usuario']);
  });
});

describe('Login', () => {
  const llenar = (usuario, clave) => {
    fireEvent.change(screen.getByLabelText('Correo electrónico o nombre de usuario'), { target: { value: usuario } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: clave } });
  };

  it('tiene Google, ambos campos, recordarme, el botón y el enlace de contraseña', () => {
    render(<Login onIr={() => {}} />);
    expect(screen.getByRole('button', { name: /Google/ })).toBeTruthy();
    expect(screen.getByLabelText('Correo electrónico o nombre de usuario')).toBeTruthy();
    expect(screen.getByLabelText('Contraseña')).toBeTruthy();
    expect(screen.getByLabelText('¿Recordarme?')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Iniciar sesión' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '¿Olvidaste tu contraseña?' })).toBeTruthy();
  });

  it('vacío muestra los dos errores y no avisa nada más', () => {
    render(<Login onIr={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
    expect(screen.getByText('Escribe tu correo electrónico o nombre de usuario.')).toBeTruthy();
    expect(screen.getByText('Escribe tu contraseña.')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('con datos completos avisa que aún no se inicia sesión y borra la contraseña', () => {
    render(<Login onIr={() => {}} />);
    llenar('ana@colegio.cl', 'clave1234');
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
    expect(screen.getByRole('status').textContent).toMatch(/no se inició sesión/);
    expect(screen.getByLabelText('Contraseña').value).toBe('');
  });

  it('"¿Olvidaste tu contraseña?" y Google avisan que aún no están disponibles', () => {
    render(<Login onIr={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: '¿Olvidaste tu contraseña?' }));
    expect(screen.getByRole('status').textContent).toMatch(/todavía no está disponible/);
    fireEvent.click(screen.getByRole('button', { name: /Google/ }));
    expect(screen.getAllByRole('status').length).toBe(2);
  });

  it('"Regístrate" lleva a Registro', () => {
    const ir = vi.fn();
    render(<Login onIr={ir} />);
    fireEvent.click(screen.getByRole('button', { name: 'Regístrate' }));
    expect(ir).toHaveBeenCalledWith('registro');
  });
});
