import { palabras } from './palabras.js';
import { sumas, rondasAgrupar } from './numeros.js';

describe('contenido editable', () => {
  it('palabras: hay al menos 8, en minúsculas, solo letras, con dibujo, sin repetidas', () => {
    expect(palabras.length).toBeGreaterThanOrEqual(8);
    for (const p of palabras) {
      expect(/^[a-záéíóúüñ]+$/.test(p.palabra)).toBe(true);
      expect(typeof p.dibujo === 'string' && p.dibujo.length > 0).toBe(true);
    }
    expect(new Set(palabras.map((p) => p.palabra)).size).toBe(palabras.length);
  });

  it('sumas: al menos 8, enteros ≥ 0, resultado de 2 a 5 y dibujo', () => {
    expect(sumas.length).toBeGreaterThanOrEqual(8);
    for (const s of sumas) {
      expect(Number.isInteger(s.a) && Number.isInteger(s.b) && s.a >= 0 && s.b >= 0).toBe(true);
      expect(s.a + s.b).toBeGreaterThanOrEqual(2);
      expect(s.a + s.b).toBeLessThanOrEqual(5);
      expect(typeof s.dibujo === 'string' && s.dibujo.length > 0).toBe(true);
    }
  });

  it('rondasAgrupar: al menos 4 rondas de 2 cajas con dibujos distintos y cantidades de 1 a 5', () => {
    expect(rondasAgrupar.length).toBeGreaterThanOrEqual(4);
    for (const r of rondasAgrupar) {
      expect(r.cajas).toHaveLength(2);
      expect(new Set(r.cajas.map((c) => c.dibujo)).size).toBe(2);
      for (const c of r.cajas) {
        expect(Number.isInteger(c.cantidad)).toBe(true);
        expect(c.cantidad).toBeGreaterThanOrEqual(1);
        expect(c.cantidad).toBeLessThanOrEqual(5);
      }
    }
  });
});
