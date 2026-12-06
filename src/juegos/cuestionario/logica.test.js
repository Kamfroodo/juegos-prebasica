import { preguntaValida, prepararPreguntas, estadoInicial, elegir, siguiente, terminado } from './logica.js';

const datos = [
  { pregunta: ' ¿2 + 2? ', dibujo: '➕', opciones: ['3', '4', '5'], correcta: 1 },
  { pregunta: '¿Color del cielo?', opciones: ['Azul', 'Rojo'], correcta: 0 },
];

describe('cuestionario: lógica', () => {
  it('preguntaValida acepta una pregunta completa', () => {
    expect(preguntaValida(datos[0])).toBe(true);
    expect(preguntaValida(datos[1])).toBe(true);
  });

  it('preguntaValida rechaza texto vacío, pocas o demasiadas opciones, opciones vacías y correcta inexistente', () => {
    const base = { pregunta: 'x', opciones: ['a', 'b'], correcta: 0 };
    expect(preguntaValida({ ...base, pregunta: ' ' })).toBe(false);
    expect(preguntaValida({ ...base, opciones: ['a'] })).toBe(false);
    expect(preguntaValida({ ...base, opciones: ['a', 'b', 'c', 'd', 'e'] })).toBe(false);
    expect(preguntaValida({ ...base, opciones: ['a', ' '] })).toBe(false);
    expect(preguntaValida({ ...base, correcta: 2 })).toBe(false);
    expect(preguntaValida({ ...base, correcta: -1 })).toBe(false);
    expect(preguntaValida({ ...base, correcta: '0' })).toBe(false);
    expect(preguntaValida(null)).toBe(false);
  });

  it('prepararPreguntas omite las que no sirven, recorta textos y marca exactamente una correcta', () => {
    const lista = prepararPreguntas([...datos, { pregunta: '', opciones: ['a', 'b'], correcta: 0 }]);
    expect(lista).toHaveLength(2);
    expect(lista[0].pregunta).toBe('¿2 + 2?');
    expect(lista[0].dibujo).toBe('➕');
    expect(lista[1].dibujo).toBe('');
    for (const p of lista) expect(p.opciones.filter((o) => o.correcta)).toHaveLength(1);
    expect(lista[0].opciones.find((o) => o.correcta).texto).toBe('4');
  });

  it('prepararPreguntas mezcla las opciones pero conserva cuál es la correcta', () => {
    const azar = () => 0; // mezcla determinista
    const lista = prepararPreguntas(datos, azar);
    expect(lista[0].opciones.map((o) => o.texto).sort()).toEqual(['3', '4', '5']);
    expect(lista[0].opciones.find((o) => o.correcta).texto).toBe('4');
  });

  it('una opción incorrecta se descarta y se puede seguir intentando', () => {
    const [p] = prepararPreguntas(datos);
    const mala = p.opciones.find((o) => !o.correcta);
    let e = elegir(estadoInicial(), p, mala.id);
    expect(e.descartadas).toEqual([mala.id]);
    expect(e.resuelta).toBe(false);
    expect(e.fallo).toBe(true);
    expect(elegir(e, p, mala.id)).toBe(e); // repetir la misma no cambia nada
  });

  it('acertar a la primera suma un punto; acertar después de fallar, no', () => {
    const [p] = prepararPreguntas(datos);
    const buena = p.opciones.find((o) => o.correcta);
    const mala = p.opciones.find((o) => !o.correcta);
    expect(elegir(estadoInicial(), p, buena.id).aciertos).toBe(1);
    expect(elegir(elegir(estadoInicial(), p, mala.id), p, buena.id).aciertos).toBe(0);
  });

  it('una vez resuelta, no se puede elegir otra opción', () => {
    const [p] = prepararPreguntas(datos);
    const resuelta = elegir(estadoInicial(), p, p.opciones.find((o) => o.correcta).id);
    expect(elegir(resuelta, p, p.opciones.find((o) => !o.correcta).id)).toBe(resuelta);
  });

  it('siguiente solo avanza si ya se acertó, y limpia lo de la pregunta anterior', () => {
    const [p] = prepararPreguntas(datos);
    const inicial = estadoInicial();
    expect(siguiente(inicial)).toBe(inicial);
    const e = siguiente(elegir(inicial, p, p.opciones.find((o) => o.correcta).id));
    expect(e).toMatchObject({ indice: 1, descartadas: [], resuelta: false, fallo: false, aciertos: 1 });
  });

  it('terminado cuando el índice llega al total', () => {
    expect(terminado({ indice: 1 }, 2)).toBe(false);
    expect(terminado({ indice: 2 }, 2)).toBe(true);
  });
});
