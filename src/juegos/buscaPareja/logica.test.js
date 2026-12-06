import { prepararParejas, crearJuego, pistaActual, respuestasLibres, elegir, terminado } from './logica.js';

const DATOS = [
  { pista: ' Gato ', dibujoPista: '🐱', respuesta: 'Miau' },
  { pista: 'Vaca', respuesta: '', dibujoRespuesta: '🥛' },
  { dibujoPista: '🐝', respuesta: 'Miel' },
];
const juego = () => crearJuego(prepararParejas(DATOS), () => 0.5);

describe('prepararParejas', () => {
  it('limpia los textos y acepta lados con solo texto o solo dibujo', () => {
    const [gato, vaca, abeja] = prepararParejas(DATOS);
    expect(gato.pista).toEqual({ texto: 'Gato', dibujo: '🐱' });
    expect(vaca.respuesta).toEqual({ texto: '', dibujo: '🥛' });
    expect(abeja.pista).toEqual({ texto: '', dibujo: '🐝' });
  });

  it('descarta las parejas a las que les falta un lado', () => {
    const parejas = prepararParejas([...DATOS, { pista: 'Sin respuesta' }, { respuesta: 'Sin pista' }, null]);
    expect(parejas).toHaveLength(3);
  });

  it('descarta una respuesta repetida y con menos de 2 parejas no hay juego', () => {
    expect(prepararParejas([...DATOS, { pista: 'Otro', respuesta: 'miau' }])).toHaveLength(3);
    expect(prepararParejas([DATOS[0]])).toEqual([]);
    expect(prepararParejas([])).toEqual([]);
  });
});

describe('partida', () => {
  it('empieza con todas las respuestas y una pista', () => {
    const e = juego();
    expect(respuestasLibres(e)).toHaveLength(3);
    expect(pistaActual(e)).toBeTruthy();
    expect(terminado(e)).toBe(false);
  });

  it('la respuesta correcta desaparece y avanza a la pista siguiente', () => {
    const e = juego();
    const pista = pistaActual(e);
    const r = elegir(e, pista.id);
    expect(r.acierto).toBe(true);
    expect(respuestasLibres(r.estado).map((p) => p.id)).not.toContain(pista.id);
    expect(pistaActual(r.estado).id).not.toBe(pista.id);
  });

  it('una respuesta equivocada no quita nada, solo se anota el fallo', () => {
    const e = juego();
    const pista = pistaActual(e);
    const otra = respuestasLibres(e).find((p) => p.id !== pista.id);
    const r = elegir(e, otra.id);
    expect(r.acierto).toBe(false);
    expect(r.estado.fallo).toBe(true);
    expect(respuestasLibres(r.estado)).toHaveLength(3);
    expect(pistaActual(r.estado).id).toBe(pista.id);
    expect(elegir(r.estado, pista.id).estado.fallo).toBe(false);
  });

  it('termina cuando se resuelven todas, y después no hay pista', () => {
    let e = juego();
    while (!terminado(e)) e = elegir(e, pistaActual(e).id).estado;
    expect(pistaActual(e)).toBeNull();
    expect(respuestasLibres(e)).toEqual([]);
    expect(elegir(e, 'p0').acierto).toBe(false);
  });

  it('una respuesta ya resuelta no se puede volver a elegir', () => {
    const e = juego();
    const pista = pistaActual(e);
    const r = elegir(e, pista.id);
    expect(elegir(r.estado, pista.id).acierto).toBe(false);
  });
});
