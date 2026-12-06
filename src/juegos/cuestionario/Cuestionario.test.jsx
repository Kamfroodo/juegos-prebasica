import { render, screen, fireEvent } from '@testing-library/react';
import Cuestionario from './Cuestionario.jsx';
import { preguntas as CONTENIDO } from '../../contenido/preguntas.js';
import { preguntaValida } from './logica.js';

const dos = [
  { pregunta: '¿Capital de Chile?', dibujo: '🇨🇱', opciones: ['Santiago', 'Lima'], correcta: 0 },
  { pregunta: '¿2 + 2?', opciones: ['3', '4', '5'], correcta: 1 },
];

const opcion = (texto) => screen.getByRole('button', { name: new RegExp(`^${texto}`) });

describe('Cuestionario', () => {
  it('muestra la primera pregunta, su dibujo, sus opciones y el avance', () => {
    render(<Cuestionario preguntas={dos} />);
    expect(screen.getByText('Pregunta 1 de 2')).toBeTruthy();
    expect(screen.getByRole('heading', { name: '¿Capital de Chile?' })).toBeTruthy();
    expect(screen.getByText('🇨🇱')).toBeTruthy();
    expect(opcion('Santiago')).toBeTruthy();
    expect(opcion('Lima')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Siguiente/ })).toBeNull();
  });

  it('una respuesta incorrecta se descarta, avisa con suavidad y no deja avanzar', () => {
    render(<Cuestionario preguntas={dos} />);
    fireEvent.click(opcion('Lima'));
    expect(opcion('Lima').className).toMatch(/descartada/);
    expect(screen.getByText('Casi. Prueba con otra respuesta.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Siguiente/ })).toBeNull();
  });

  it('la respuesta correcta se marca y aparece "Siguiente"', () => {
    render(<Cuestionario preguntas={dos} />);
    fireEvent.click(opcion('Santiago'));
    expect(opcion('Santiago').className).toMatch(/acertada/);
    expect(screen.getByText('¡Correcto!')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente ▶' }));
    expect(screen.getByText('Pregunta 2 de 2')).toBeTruthy();
  });

  it('pulsar una respuesta ya descartada o después de acertar no cambia nada', () => {
    render(<Cuestionario preguntas={dos} />);
    fireEvent.click(opcion('Lima'));
    fireEvent.click(opcion('Lima'));
    fireEvent.click(opcion('Santiago'));
    fireEvent.click(opcion('Lima'));
    expect(screen.getByText('¡Correcto!')).toBeTruthy();
  });

  it('al terminar muestra cuántas acertó a la primera y permite jugar otra vez', () => {
    render(<Cuestionario preguntas={dos} />);
    fireEvent.click(opcion('Santiago')); // a la primera
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente ▶' }));
    fireEvent.click(opcion('3')); // falla primero
    fireEvent.click(opcion('4'));
    fireEvent.click(screen.getByRole('button', { name: 'Ver resultado ▶' }));
    expect(screen.getByRole('status').textContent).toBe('Acertaste 1 de 2 a la primera');
    fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }));
    expect(screen.getByText('Pregunta 1 de 2')).toBeTruthy();
  });

  it('omite las preguntas que no se pueden jugar y cuenta solo las válidas', () => {
    render(<Cuestionario preguntas={[...dos, { pregunta: 'rota', opciones: ['solo una'], correcta: 0 }]} />);
    expect(screen.getByText('Pregunta 1 de 2')).toBeTruthy();
  });

  it('sin preguntas válidas muestra un aviso para la docente', () => {
    render(<Cuestionario preguntas={[{ pregunta: 'x', opciones: ['a'], correcta: 0 }]} />);
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('el botón de voz y el de silencio no rompen el juego', () => {
    render(<Cuestionario preguntas={dos} />);
    fireEvent.click(screen.getByLabelText('Leer la pregunta en voz alta'));
    fireEvent.click(screen.getByLabelText('Silenciar'));
    expect(screen.getByLabelText('Activar sonido')).toBeTruthy();
    fireEvent.click(opcion('Santiago'));
    expect(screen.getByText('¡Correcto!')).toBeTruthy();
  });
});

describe('contenido/preguntas.js', () => {
  it('todas las preguntas de ejemplo se pueden jugar', () => {
    expect(CONTENIDO.length).toBeGreaterThan(0);
    CONTENIDO.forEach((p, i) => expect(preguntaValida(p), `pregunta ${i + 1}: ${p.pregunta}`).toBe(true));
  });
});
