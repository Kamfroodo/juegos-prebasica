import { crearPares } from './logica.js';

const lista = [
  { palabra: 'sol', dibujo: '☀️' },
  { palabra: 'pan', dibujo: '🍞' },
  { palabra: 'luna', dibujo: '🌙' },
  { palabra: 'gato', dibujo: '🐱' },
  { palabra: 'oso', dibujo: '🐻' },
];

describe('unirImagenPalabra: lógica', () => {
  it('crearPares usa entradas distintas y cada imagen comparte id con su palabra', () => {
    const p = crearPares(lista, 4);
    expect(p.imagenes).toHaveLength(4);
    expect(p.textos).toHaveLength(4);
    expect(new Set(p.imagenes.map((i) => i.id)).size).toBe(4);
    expect(new Set(p.textos.map((t) => t.palabra)).size).toBe(4);
    for (const t of p.textos) {
      const esperado = lista.find((e) => e.palabra === t.palabra).dibujo;
      expect(p.imagenes.find((i) => i.id === t.id).dibujo).toBe(esperado);
    }
  });

  it('crearPares con una lista de 2 y n=4 devuelve 2 pares', () => {
    const p = crearPares(lista.slice(0, 2), 4);
    expect(p.imagenes).toHaveLength(2);
    expect(p.textos).toHaveLength(2);
  });

  it('crearPares con lista vacía devuelve listas vacías', () => {
    expect(crearPares([], 4)).toEqual({ imagenes: [], textos: [] });
  });

  it('crearPares no modifica la lista original', () => {
    const copia = JSON.stringify(lista);
    crearPares(lista, 4);
    expect(JSON.stringify(lista)).toBe(copia);
  });
});
