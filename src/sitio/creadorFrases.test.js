import {
  MAX_FRASES,
  borradorVacio,
  desdeActividad,
  agregarFrase,
  quitarFrase,
  cambiarFrase,
  vistaPrevia,
  validar,
  aFrases,
} from './creadorFrases.js';

const con = (...textos) => {
  let b = { ...borradorVacio(), titulo: 'T' };
  textos.forEach((t, i) => {
    if (!b.frases[i]) b = agregarFrase(b);
    b = cambiarFrase(b, b.frases[i].clave, t);
  });
  return b;
};

describe('creadorFrases', () => {
  it('empieza con dos frases vacías', () => {
    expect(borradorVacio().frases).toHaveLength(2);
  });

  it('agrega frases hasta el tope y siempre deja una', () => {
    let b = borradorVacio();
    for (let i = 0; i < 12; i++) b = agregarFrase(b);
    expect(b.frases).toHaveLength(MAX_FRASES);
    let uno = { ...b, frases: [b.frases[0]] };
    expect(quitarFrase(uno, uno.frases[0].clave)).toBe(uno);
    b = quitarFrase(b, b.frases[0].clave);
    expect(b.frases).toHaveLength(MAX_FRASES - 1);
  });

  it('una frase con huecos es válida; las vacías se ignoran', () => {
    const b = con('El [sol] brilla.');
    expect(validar(b).hayErrores).toBe(false);
    expect(aFrases(b)).toEqual([{ texto: 'El [sol] brilla.' }]);
  });

  it('sin nada escrito pide una frase; el título solo se exige al guardar', () => {
    expect(validar(borradorVacio(), { exigirTitulo: false }).general).toMatch(/al menos una frase/);
    expect(validar(borradorVacio(), { exigirTitulo: false }).titulo).toBeUndefined();
    expect(validar(borradorVacio()).titulo).toBeTruthy();
  });

  it('explica cada problema de la frase', () => {
    const b = con('Sin huecos', 'Mal [puesto', 'Otro] mal', 'Vacío [ ]', '[a] [b] [c] [d] [e]');
    const v = validar(b);
    const msg = b.frases.map((f) => v.frases[f.clave]);
    expect(msg[0]).toMatch(/entre corchetes/);
    expect(msg[1]).toMatch(/sin cerrar/);
    expect(msg[2]).toMatch(/sin su \[/);
    expect(msg[3]).toMatch(/espacio vacío/);
    expect(msg[4]).toMatch(/máximo 4/);
  });

  it('rechaza frases demasiado largas', () => {
    expect(validar(con(`[a] ${'x'.repeat(130)}`)).hayErrores).toBe(true);
  });

  it('la vista previa dibuja los huecos como rayas', () => {
    expect(vistaPrevia('El [gato] dice [miau].')).toBe('El ____ dice ____.');
    expect(vistaPrevia('mal [')).toBeNull();
  });

  it('desdeActividad recupera lo guardado para editarlo', () => {
    const b = desdeActividad({ id: 'a1', titulo: 'T', frases: [{ texto: 'El [sol]' }] });
    expect(b.id).toBe('a1');
    expect(b.frases[0].texto).toBe('El [sol]');
  });
});
