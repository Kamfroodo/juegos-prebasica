import { separar, prepararFrases, crearFrase, colocar, sueltas, estaCompleta, fraseCompleta } from './logica.js';

describe('separar', () => {
  it('parte el texto en lo escrito y los huecos', () => {
    expect(separar('El [gato] dice [miau].').partes).toEqual([
      { texto: 'El ' }, { hueco: 'gato' }, { texto: ' dice ' }, { hueco: 'miau' }, { texto: '.' },
    ]);
  });

  it('quita los espacios de dentro del hueco', () => {
    expect(separar('Un [ sol ]').partes[1]).toEqual({ hueco: 'sol' });
  });

  it('detecta corchetes mal puestos', () => {
    expect(separar('El [sol').error).toBe('sin-cerrar');
    expect(separar('El [so[l]]').error).toBe('sin-cerrar');
    expect(separar('El sol]').error).toBe('sin-abrir');
    expect(separar('El [ ] brilla').error).toBe('hueco-vacio');
  });
});

describe('prepararFrases', () => {
  it('deja solo las frases con corchetes bien puestos y de 1 a 4 huecos', () => {
    const frases = prepararFrases([
      { texto: 'El [sol] brilla' },
      { texto: 'Sin huecos' },
      { texto: 'Mal [puesto' },
      { texto: '[a] [b] [c] [d] [e]' },
      { texto: 5 },
      null,
    ]);
    expect(frases).toHaveLength(1);
    expect(frases[0].partes[1]).toEqual({ hueco: 'sol' });
  });
});

describe('juego', () => {
  const frase = () => crearFrase(prepararFrases([{ texto: 'El [gato] dice [miau].' }])[0], () => 0.5);

  it('ofrece una palabra por hueco', () => {
    const e = frase();
    expect(e.piezas.map((p) => p.palabra)).toEqual(['gato', 'miau']);
    expect(sueltas(e)).toHaveLength(2);
  });

  it('una palabra en su hueco se coloca; en otro hueco no cambia nada', () => {
    const e = frase();
    const mala = colocar(e, 'p0', 1);
    expect(mala.acierto).toBe(false);
    expect(mala.estado).toBe(e);
    const buena = colocar(e, 'p0', 0);
    expect(buena.acierto).toBe(true);
    expect(sueltas(buena.estado)).toEqual(['p1']);
  });

  it('no se puede llenar un hueco ocupado ni usar dos veces una palabra', () => {
    const { estado: e } = colocar(frase(), 'p0', 0);
    expect(colocar(e, 'p0', 0).acierto).toBe(false);
    expect(colocar(e, 'p1', 0).acierto).toBe(false);
    expect(colocar(e, 'nada', 1).acierto).toBe(false);
  });

  it('si una palabra se repite, sirve en cualquiera de sus huecos', () => {
    const e = crearFrase(prepararFrases([{ texto: '[Sí], [sí] quiero' }])[0], () => 0.5);
    expect(colocar(e, 'p1', 0).acierto).toBe(true);
  });

  it('se completa cuando todas las palabras están puestas, y se lee entera', () => {
    let e = frase();
    expect(estaCompleta(e)).toBe(false);
    e = colocar(colocar(e, 'p0', 0).estado, 'p1', 1).estado;
    expect(estaCompleta(e)).toBe(true);
    expect(fraseCompleta(e.partes)).toBe('El gato dice miau.');
  });
});
