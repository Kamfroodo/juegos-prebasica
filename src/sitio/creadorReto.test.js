import { SEGUNDOS, borradorVacio, desdeActividad, cambiarAjustes, validar, aDatos } from './creadorReto.js';
import { cambiarPreguntaTexto, cambiarOpcion, marcarCorrecta } from './creadorCuestionario.js';

const completo = () => {
  let b = { ...borradorVacio(), titulo: 'Reto' };
  const p = b.preguntas[0];
  b = cambiarPreguntaTexto(b, p.clave, { pregunta: '¿2 + 2?' });
  b = cambiarOpcion(b, p.clave, p.opciones[0].clave, '3');
  b = cambiarOpcion(b, p.clave, p.opciones[1].clave, '4');
  return marcarCorrecta(b, p.clave, p.opciones[1].clave);
};

describe('creadorReto', () => {
  it('empieza con 20 segundos, comodines y bonificación activados', () => {
    expect(borradorVacio()).toMatchObject({ segundos: 20, comodines: true, bonificacion: true });
    expect(SEGUNDOS).toContain(20);
  });

  it('los ajustes cambian sin perder las preguntas', () => {
    const b = cambiarAjustes(completo(), { segundos: 45, comodines: false });
    expect(b).toMatchObject({ segundos: 45, comodines: false, bonificacion: true });
    expect(b.preguntas[0].pregunta).toBe('¿2 + 2?');
  });

  it('las preguntas se validan como en el cuestionario', () => {
    expect(validar(completo()).hayErrores).toBe(false);
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos una pregunta/);
  });

  it('aDatos trae las preguntas y los ajustes para el juego', () => {
    const datos = aDatos(cambiarAjustes(completo(), { segundos: 30, bonificacion: false }));
    expect(datos).toEqual({
      preguntas: [{ pregunta: '¿2 + 2?', dibujo: '', opciones: ['3', '4'], correcta: 1 }],
      segundos: 30,
      comodines: true,
      bonificacion: false,
    });
  });

  it('desdeActividad recupera preguntas y ajustes; lo que falta toma su valor por omisión', () => {
    const base = { id: 'a1', titulo: 'T', preguntas: [{ pregunta: 'Q', opciones: ['a', 'b'], correcta: 0 }] };
    expect(desdeActividad({ ...base, segundos: 45, comodines: false, bonificacion: false })).toMatchObject({
      id: 'a1', segundos: 45, comodines: false, bonificacion: false,
    });
    expect(desdeActividad(base)).toMatchObject({ segundos: 20, comodines: true, bonificacion: true });
  });
});
