import {
  MAX_GRUPOS,
  MAX_ELEMENTOS,
  borradorVacio,
  desdeActividad,
  agregarGrupo,
  quitarGrupo,
  cambiarGrupo,
  agregarElemento,
  quitarElemento,
  cambiarElemento,
  validar,
  aGrupos,
} from './creadorGrupos.js';

// Borrador válido: dos grupos con un elemento cada uno.
const completo = () => {
  let b = borradorVacio();
  const [g1, g2] = b.grupos;
  b = cambiarGrupo(b, g1.clave, { nombre: 'Frutas' });
  b = cambiarElemento(b, g1.clave, g1.elementos[0].clave, { dibujo: '🍎', nombre: ' manzana ' });
  b = cambiarGrupo(b, g2.clave, { nombre: 'Animales', dibujo: '🐾' });
  b = cambiarElemento(b, g2.clave, g2.elementos[0].clave, { dibujo: '🐶' });
  return { ...b, titulo: 'Clasificar' };
};

describe('creadorGrupos', () => {
  it('empieza con dos grupos de dos elementos vacíos', () => {
    const b = borradorVacio();
    expect(b.grupos).toHaveLength(2);
    expect(b.grupos.every((g) => g.elementos.length === 2)).toBe(true);
  });

  it('agrega y quita grupos respetando el mínimo y el máximo', () => {
    let b = borradorVacio();
    expect(quitarGrupo(b, b.grupos[0].clave)).toBe(b);
    for (let i = 0; i < 6; i++) b = agregarGrupo(b);
    expect(b.grupos).toHaveLength(MAX_GRUPOS);
    b = quitarGrupo(b, b.grupos[0].clave);
    expect(b.grupos).toHaveLength(MAX_GRUPOS - 1);
  });

  it('agrega y quita elementos de un grupo, con tope', () => {
    let b = borradorVacio();
    const clave = b.grupos[0].clave;
    for (let i = 0; i < 10; i++) b = agregarElemento(b, clave);
    expect(b.grupos[0].elementos).toHaveLength(MAX_ELEMENTOS);
    b = quitarElemento(b, clave, b.grupos[0].elementos[0].clave);
    expect(b.grupos[0].elementos).toHaveLength(MAX_ELEMENTOS - 1);
    expect(b.grupos[1].elementos).toHaveLength(2);
  });

  it('un borrador completo es válido y los vacíos se ignoran', () => {
    const b = completo();
    expect(validar(b).hayErrores).toBe(false);
    expect(aGrupos(b)).toEqual([
      { nombre: 'Frutas', dibujo: '', elementos: [{ dibujo: '🍎', nombre: 'manzana' }] },
      { nombre: 'Animales', dibujo: '🐾', elementos: [{ dibujo: '🐶', nombre: '' }] },
    ]);
  });

  it('sin nada escrito pide al menos 2 grupos; el título solo se exige al guardar', () => {
    const v = validar(borradorVacio(), { exigirTitulo: false });
    expect(v.general).toMatch(/al menos 2 grupos/);
    expect(v.titulo).toBeUndefined();
    expect(validar(borradorVacio()).titulo).toBeTruthy();
  });

  it('marca el grupo sin nombre, el grupo sin elementos y el elemento sin dibujo', () => {
    let b = completo();
    const [g1, g2] = b.grupos;
    b = cambiarGrupo(b, g1.clave, { nombre: '' });
    b = cambiarElemento(b, g2.clave, g2.elementos[0].clave, { dibujo: '', nombre: 'perro' });
    const v = validar(b);
    expect(v.grupos[g1.clave].nombre).toMatch(/Falta/);
    expect(v.elementos[g2.elementos[0].clave].dibujo).toMatch(/Falta/);
  });

  it('un grupo con nombre pero sin elementos da error en ese grupo', () => {
    let b = completo();
    const g2 = b.grupos[1];
    b = quitarElemento(b, g2.clave, g2.elementos[0].clave);
    b = quitarElemento(b, g2.clave, g2.elementos[1].clave);
    expect(validar(b).grupos[g2.clave].elementos).toMatch(/al menos un elemento/);
  });

  it('rechaza un dibujo repetido en la actividad y los que no son emoji', () => {
    let b = completo();
    const g2 = b.grupos[1];
    b = cambiarElemento(b, g2.clave, g2.elementos[0].clave, { dibujo: '🍎' });
    expect(validar(b).elementos[g2.elementos[0].clave].dibujo).toMatch(/ya está/);
    b = cambiarElemento(b, g2.clave, g2.elementos[0].clave, { dibujo: 'abc' });
    expect(validar(b).elementos[g2.elementos[0].clave].dibujo).toMatch(/emoji/);
    const otro = completo();
    const conIconoMalo = cambiarGrupo(otro, otro.grupos[0].clave, { dibujo: 'x' });
    expect(validar(conIconoMalo).grupos[otro.grupos[0].clave].dibujo).toMatch(/emoji/);
  });

  it('rechaza dos grupos con el mismo nombre', () => {
    let b = completo();
    b = cambiarGrupo(b, b.grupos[1].clave, { nombre: ' frutas ' });
    expect(validar(b).grupos[b.grupos[1].clave].nombre).toMatch(/ya está/);
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', grupos: [{ nombre: 'Frutas', elementos: [{ dibujo: '🍎' }] }] });
    expect(b.id).toBe('a1');
    expect(b.grupos[0].dibujo).toBe('');
    expect(b.grupos[0].elementos[0]).toMatchObject({ dibujo: '🍎', nombre: '' });
  });
});
