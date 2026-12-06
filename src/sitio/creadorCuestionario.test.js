import {
  borradorVacio, desdeActividad, cambiarTitulo, cambiarPreguntaTexto, agregarPregunta, quitarPregunta,
  agregarOpcion, quitarOpcion, cambiarOpcion, marcarCorrecta, validar, aPreguntas,
  MAX_OPCIONES, MAX_PREGUNTAS,
} from './creadorCuestionario.js';

// Borrador con la pregunta 1 escrita: textos de las respuestas y posición (0-based) de la correcta.
const escrito = ({ titulo = 'Mi quiz', pregunta = '¿2 + 2?', textos = ['3', '4', '5'], correcta = 1, dibujo = '' } = {}) => {
  let b = cambiarTitulo(borradorVacio(), titulo);
  const clave = b.preguntas[0].clave;
  b = cambiarPreguntaTexto(b, clave, { pregunta, dibujo });
  textos.forEach((t, k) => {
    if (!b.preguntas[0].opciones[k]) b = agregarOpcion(b, clave);
    b = cambiarOpcion(b, clave, b.preguntas[0].opciones[k].clave, t);
  });
  if (correcta !== null) b = marcarCorrecta(b, clave, b.preguntas[0].opciones[correcta].clave);
  return b;
};

describe('manipular el borrador', () => {
  it('empieza con una pregunta de 3 respuestas vacías y ninguna marcada', () => {
    const b = borradorVacio();
    expect(b.preguntas).toHaveLength(1);
    expect(b.preguntas[0].opciones).toHaveLength(3);
    expect(b.preguntas[0].correcta).toBeNull();
  });

  it('agregarOpcion respeta el máximo de 4', () => {
    let b = borradorVacio();
    const clave = b.preguntas[0].clave;
    b = agregarOpcion(b, clave);
    expect(b.preguntas[0].opciones).toHaveLength(MAX_OPCIONES);
    expect(agregarOpcion(b, clave)).toBe(b);
  });

  it('quitarOpcion no baja de 2 y borra la marca si se quita la correcta', () => {
    let b = escrito({ correcta: 0 });
    const clave = b.preguntas[0].clave;
    const [o1] = b.preguntas[0].opciones;
    b = quitarOpcion(b, clave, o1.clave);
    expect(b.preguntas[0].opciones).toHaveLength(2);
    expect(b.preguntas[0].correcta).toBeNull();
    expect(quitarOpcion(b, clave, b.preguntas[0].opciones[0].clave)).toBe(b);
  });

  it('agregarPregunta respeta el máximo y quitarPregunta deja siempre una', () => {
    let b = borradorVacio();
    while (b.preguntas.length < MAX_PREGUNTAS) b = agregarPregunta(b);
    expect(agregarPregunta(b)).toBe(b);
    const unica = borradorVacio();
    expect(quitarPregunta(unica, unica.preguntas[0].clave)).toBe(unica);
    expect(quitarPregunta(agregarPregunta(unica), unica.preguntas[0].clave).preguntas).toHaveLength(1);
  });
});

describe('validar', () => {
  it('un borrador correcto no tiene errores', () => {
    expect(validar(escrito()).hayErrores).toBe(false);
  });

  it('exige el título solo si se pide', () => {
    const b = escrito({ titulo: ' ' });
    expect(validar(b).titulo).toBeTruthy();
    expect(validar(b, { exigirTitulo: false }).hayErrores).toBe(false);
  });

  it('sin ninguna pregunta escrita pide agregar una', () => {
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos una/);
  });

  it('pide el texto de la pregunta, 2 respuestas y marcar la correcta', () => {
    const sinTexto = escrito({ pregunta: '' });
    expect(validar(sinTexto).preguntas[sinTexto.preguntas[0].clave].pregunta).toBe('Falta la pregunta.');

    const pocas = escrito({ textos: ['solo una', '', ''], correcta: 0 });
    expect(validar(pocas).preguntas[pocas.preguntas[0].clave].opciones).toMatch(/al menos 2/);

    const sinMarca = escrito({ correcta: null });
    expect(validar(sinMarca).preguntas[sinMarca.preguntas[0].clave].correcta).toBe('Marca cuál es la respuesta correcta.');
  });

  it('la correcta no puede ser una respuesta vacía', () => {
    const b = escrito({ textos: ['a', 'b', ''], correcta: 2 });
    expect(validar(b).preguntas[b.preguntas[0].clave].correcta).toBeTruthy();
  });

  it('rechaza respuestas repetidas (sin importar mayúsculas) y marca la repetida', () => {
    const b = escrito({ textos: ['Azul', 'azul ', 'Rojo'], correcta: 0 });
    const [, o2] = b.preguntas[0].opciones;
    expect(validar(b).preguntas[b.preguntas[0].clave].respuestas[o2.clave]).toMatch(/repetida/);
  });

  it('el dibujo es opcional pero, si se escribe, debe ser un emoji', () => {
    expect(validar(escrito({ dibujo: '🐱' })).hayErrores).toBe(false);
    const mal = escrito({ dibujo: 'gato' });
    expect(validar(mal).preguntas[mal.preguntas[0].clave].dibujo).toMatch(/emoji/);
  });

  it('una pregunta totalmente vacía se ignora si hay otras escritas', () => {
    const b = agregarPregunta(escrito());
    expect(validar(b).hayErrores).toBe(false);
    expect(aPreguntas(b)).toHaveLength(1);
  });

  it('una pregunta a medias (solo respuestas) se marca', () => {
    let b = agregarPregunta(escrito());
    const p2 = b.preguntas[1];
    b = cambiarOpcion(b, p2.clave, p2.opciones[0].clave, 'suelta');
    expect(validar(b).preguntas[p2.clave].pregunta).toBe('Falta la pregunta.');
  });
});

describe('aPreguntas y desdeActividad', () => {
  it('convierte al formato del juego, recortando textos y calculando la posición de la correcta', () => {
    const b = escrito({ pregunta: ' ¿2 + 2? ', textos: [' 3 ', '4', '5'], correcta: 1, dibujo: ' ➕ ' });
    expect(aPreguntas(b)).toEqual([{ pregunta: '¿2 + 2?', dibujo: '➕', opciones: ['3', '4', '5'], correcta: 1 }]);
  });

  it('las respuestas vacías no cuentan para la posición de la correcta', () => {
    const b = escrito({ textos: ['', 'a', 'b'], correcta: 2 });
    expect(aPreguntas(b)[0]).toMatchObject({ opciones: ['a', 'b'], correcta: 1 });
  });

  it('desdeActividad recupera el borrador para editarlo', () => {
    const act = { id: 'q1', titulo: 'Mi quiz', preguntas: [{ pregunta: '¿2 + 2?', dibujo: '➕', opciones: ['3', '4'], correcta: 1 }] };
    const b = desdeActividad(act);
    expect(b.id).toBe('q1');
    expect(aPreguntas(b)).toEqual(act.preguntas);
  });
});
