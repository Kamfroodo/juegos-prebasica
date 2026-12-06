import { almacenUnir, almacenCuestionario, almacenFlash } from './almacen.js';

const { cargar: cargarActividades, guardar: guardarActividad, eliminar: eliminarActividad } = almacenUnir;

const falso = () => {
  const datos = new Map();
  return { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v), _datos: datos };
};
const rondas = [{ items: [{ id: 'gato', dibujo: '🐱' }, { id: 'perro', dibujo: '🐶' }] }];

describe('almacén de actividades', () => {
  it('sin nada guardado devuelve una lista vacía', () => {
    expect(cargarActividades(falso())).toEqual([]);
  });

  it('guarda una actividad nueva con id y la vuelve a cargar', () => {
    const a = falso();
    const { ok, actividad, lista } = guardarActividad({ id: null, titulo: ' Animales ', rondas }, a);
    expect(ok).toBe(true);
    expect(actividad.id).toBeTruthy();
    expect(actividad.titulo).toBe('Animales');
    expect(lista).toHaveLength(1);
    expect(cargarActividades(a)).toEqual(lista);
  });

  it('guardar con el mismo id reemplaza en vez de duplicar', () => {
    const a = falso();
    const { actividad } = guardarActividad({ id: null, titulo: 'Uno', rondas }, a);
    const { lista } = guardarActividad({ id: actividad.id, titulo: 'Uno editado', rondas }, a);
    expect(lista).toHaveLength(1);
    expect(lista[0].titulo).toBe('Uno editado');
  });

  it('eliminar quita solo esa actividad', () => {
    const a = falso();
    const uno = guardarActividad({ id: null, titulo: 'Uno', rondas }, a).actividad;
    guardarActividad({ id: null, titulo: 'Dos', rondas }, a);
    const { lista } = eliminarActividad(uno.id, a);
    expect(lista.map((x) => x.titulo)).toEqual(['Dos']);
  });

  it('datos corruptos o con formato raro se ignoran sin caerse', () => {
    const a = falso();
    a.setItem('profejuega.actividades.unir', '{no es json');
    expect(cargarActividades(a)).toEqual([]);
    a.setItem('profejuega.actividades.unir', JSON.stringify([{ id: 1 }, { id: 'ok', titulo: 't', rondas }, 'texto']));
    expect(cargarActividades(a).map((x) => x.id)).toEqual(['ok']);
  });

  it('si el navegador no deja guardar, avisa con ok: false y no se cae', () => {
    const lleno = { getItem: () => null, setItem: () => { throw new Error('lleno'); } };
    expect(guardarActividad({ id: null, titulo: 'X', rondas }, lleno).ok).toBe(false);
    expect(eliminarActividad('x', lleno).ok).toBe(false);
  });

  it('sin localStorage disponible no se cae', () => {
    expect(cargarActividades(undefined)).toEqual([]);
  });
});

describe('almacén de cuestionarios', () => {
  const preguntas = [{ pregunta: '¿2 + 2?', dibujo: '', opciones: ['3', '4'], correcta: 1 }];

  it('guarda y vuelve a cargar, sin mezclarse con las actividades de unir', () => {
    const a = falso();
    guardarActividad({ id: null, titulo: 'Unir', rondas }, a);
    const { ok, lista } = almacenCuestionario.guardar({ id: null, titulo: ' Sumas ', preguntas }, a);
    expect(ok).toBe(true);
    expect(lista).toHaveLength(1);
    expect(almacenCuestionario.cargar(a)[0]).toMatchObject({ titulo: 'Sumas', preguntas });
    expect(cargarActividades(a)).toHaveLength(1);
  });

  it('ignora cuestionarios con formato roto (correcta fuera de rango, opciones que no son texto)', () => {
    const a = falso();
    a.setItem('profejuega.actividades.cuestionario', JSON.stringify([
      { id: 'a', titulo: 't', preguntas: [{ pregunta: 'x', opciones: ['1', '2'], correcta: 5 }] },
      { id: 'b', titulo: 't', preguntas: [{ pregunta: 'x', opciones: [1, 2], correcta: 0 }] },
      { id: 'c', titulo: 't', preguntas },
    ]));
    expect(almacenCuestionario.cargar(a).map((x) => x.id)).toEqual(['c']);
  });
});

describe('almacén de tarjetas flash', () => {
  it('guarda, carga e ignora formatos rotos', () => {
    const a = falso();
    const tarjetas = [{ frente: 'Gato', reverso: 'miau' }];
    almacenFlash.guardar({ id: null, titulo: ' Animales ', tarjetas }, a);
    expect(almacenFlash.cargar(a)[0]).toMatchObject({ titulo: 'Animales', tarjetas });
    a.setItem('profejuega.actividades.flash', JSON.stringify([{ id: 'x', titulo: 'Roto', tarjetas: [{ frente: 1 }] }]));
    expect(almacenFlash.cargar(a)).toEqual([]);
  });
});
