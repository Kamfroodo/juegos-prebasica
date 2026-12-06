import {
  prepararReto, estadoInicial, responder, restarSegundo, usar5050, masTiempo, siguiente, terminado,
  esBonus, valorDe, puntosMaximos, estrellas, PUNTOS,
} from './logica.js';

const PREGUNTAS = [
  { pregunta: 'A', opciones: ['a1', 'a2', 'a3', 'a4'], correcta: 0 },
  { pregunta: 'B', opciones: ['b1', 'b2'], correcta: 1 },
  { pregunta: 'C', opciones: ['c1', 'c2', 'c3'], correcta: 2 },
];
const sinAzar = () => 0.5;
const reto = (extra = {}) => prepararReto({ preguntas: PREGUNTAS, segundos: 15, ...extra }, sinAzar);
const idCorrecta = (r, i) => r.preguntas[i].opciones.find((o) => o.correcta).id;
const idIncorrecta = (r, i) => r.preguntas[i].opciones.find((o) => !o.correcta).id;

describe('prepararReto', () => {
  it('toma los ajustes dados y los valores por omisión si faltan o no sirven', () => {
    expect(reto()).toMatchObject({ segundos: 15, comodines: true, bonificacion: true });
    expect(prepararReto({ preguntas: PREGUNTAS }).segundos).toBe(20);
    expect(prepararReto({ preguntas: PREGUNTAS, segundos: 1 }).segundos).toBe(20);
    expect(prepararReto({ preguntas: PREGUNTAS, segundos: '30' }).segundos).toBe(20);
    expect(reto({ comodines: false, bonificacion: false })).toMatchObject({ comodines: false, bonificacion: false });
  });

  it('descarta preguntas inválidas y sin datos no hay preguntas', () => {
    expect(prepararReto({ preguntas: [...PREGUNTAS, { pregunta: '' }] }).preguntas).toHaveLength(3);
    expect(prepararReto(undefined).preguntas).toEqual([]);
    expect(prepararReto({ preguntas: 'no' }).preguntas).toEqual([]);
  });

  it('la bonificación necesita al menos 2 preguntas', () => {
    expect(prepararReto({ preguntas: [PREGUNTAS[0]] }).bonificacion).toBe(false);
  });
});

describe('puntos', () => {
  it('la última pregunta vale el doble cuando hay bonificación', () => {
    const r = reto();
    expect(esBonus(r, 2)).toBe(true);
    expect(esBonus(r, 0)).toBe(false);
    expect(valorDe(r, 0)).toBe(PUNTOS);
    expect(valorDe(r, 2)).toBe(PUNTOS * 2);
    expect(puntosMaximos(r)).toBe(PUNTOS * 4);
    expect(puntosMaximos(reto({ bonificacion: false }))).toBe(PUNTOS * 3);
  });
});

describe('partida', () => {
  it('acertar suma puntos y pasa a "acierto"', () => {
    const r = reto();
    const e = responder(estadoInicial(r), r, idCorrecta(r, 0));
    expect(e).toMatchObject({ fase: 'acierto', puntos: PUNTOS, aciertos: 1 });
  });

  it('equivocarse no resta puntos y deja ver la respuesta; hay un solo intento', () => {
    const r = reto();
    const e = responder(estadoInicial(r), r, idIncorrecta(r, 0));
    expect(e).toMatchObject({ fase: 'fallo', puntos: 0 });
    expect(responder(e, r, idCorrecta(r, 0))).toBe(e);
  });

  it('en la pregunta de bonificación se suma el doble', () => {
    const r = reto();
    let e = { ...estadoInicial(r), indice: 2 };
    e = responder(e, r, idCorrecta(r, 2));
    expect(e.puntos).toBe(PUNTOS * 2);
  });

  it('el reloj cuenta y al llegar a 0 se acaba el tiempo, sin restar puntos', () => {
    const r = reto({ segundos: 5 });
    let e = estadoInicial(r);
    for (let i = 0; i < 4; i++) e = restarSegundo(e);
    expect(e).toMatchObject({ restantes: 1, fase: 'jugando' });
    e = restarSegundo(e);
    expect(e).toMatchObject({ restantes: 0, fase: 'tiempo', puntos: 0 });
    expect(restarSegundo(e)).toBe(e);
  });

  it('no se puede responder una vez terminada la pregunta', () => {
    const r = reto();
    const e = { ...estadoInicial(r), fase: 'tiempo' };
    expect(responder(e, r, idCorrecta(r, 0))).toBe(e);
  });

  it('siguiente reinicia el reloj y las ayudas de la pregunta, y solo se puede tras terminar', () => {
    const r = reto();
    const e0 = estadoInicial(r);
    expect(siguiente(e0, r)).toBe(e0);
    const e1 = siguiente(responder(restarSegundo(e0), r, idCorrecta(r, 0)), r);
    expect(e1).toMatchObject({ indice: 1, fase: 'jugando', restantes: 15, descartadas: [], elegida: null, puntos: PUNTOS });
  });

  it('termina al pasar la última pregunta', () => {
    const r = reto();
    let e = estadoInicial(r);
    expect(terminado(e, r)).toBe(false);
    for (let i = 0; i < 3; i++) e = siguiente(responder(e, r, idCorrecta(r, i)), r);
    expect(terminado(e, r)).toBe(true);
    expect(e.puntos).toBe(PUNTOS * 4);
  });
});

describe('comodines', () => {
  it('50/50 oculta la mitad de las incorrectas, nunca la correcta, y se usa una vez', () => {
    const r = reto();
    const e = usar5050(estadoInicial(r), r, sinAzar);
    expect(e.usado5050).toBe(true);
    expect(e.descartadas).toHaveLength(2);
    expect(e.descartadas).not.toContain(idCorrecta(r, 0));
    expect(usar5050(e, r, sinAzar)).toBe(e);
  });

  it('un descartado no se puede elegir', () => {
    const r = reto();
    const e = usar5050(estadoInicial(r), r, sinAzar);
    expect(responder(e, r, e.descartadas[0])).toBe(e);
  });

  it('50/50 con 3 opciones quita una; con 2 no se puede usar', () => {
    const r = reto();
    const e3 = usar5050({ ...estadoInicial(r), indice: 2 }, r, sinAzar);
    expect(e3.descartadas).toHaveLength(1);
    const e2 = { ...estadoInicial(r), indice: 1 };
    expect(usar5050(e2, r, sinAzar)).toBe(e2);
  });

  it('+10 segundos suma tiempo una sola vez', () => {
    const r = reto();
    const e = masTiempo(restarSegundo(estadoInicial(r)), r);
    expect(e).toMatchObject({ restantes: 24, usadoTiempo: true });
    expect(masTiempo(e, r)).toBe(e);
  });

  it('sin comodines no hacen nada', () => {
    const r = reto({ comodines: false });
    const e = estadoInicial(r);
    expect(usar5050(e, r)).toBe(e);
    expect(masTiempo(e, r)).toBe(e);
  });

  it('un comodín gastado en una pregunta no vuelve en la siguiente', () => {
    const r = reto();
    let e = usar5050(estadoInicial(r), r, sinAzar);
    e = siguiente(responder(e, r, idCorrecta(r, 0)), r);
    expect(e.usado5050).toBe(true);
    expect(usar5050(e, r, sinAzar)).toBe(e);
  });
});

describe('estrellas', () => {
  it('da de 1 a 3 según el puntaje', () => {
    const r = reto();
    expect(estrellas({ puntos: 0 }, r)).toBe(1);
    expect(estrellas({ puntos: 20 }, r)).toBe(2);
    expect(estrellas({ puntos: 40 }, r)).toBe(3);
  });
});
