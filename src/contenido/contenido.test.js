import { palabras } from './palabras.js';
import { sumas, rondasAgrupar } from './numeros.js';
import { grupos } from './grupos.js';
import { frases } from './frases.js';
import { reto } from './reto.js';
import { cartas } from './cartas.js';
import { cajas } from './cajas.js';
import { prepararCajas } from '../juegos/cajas/logica.js';
import { oraciones } from './oraciones.js';
import { prepararOraciones } from '../juegos/ordenarOracion/logica.js';
import { elementos as elementosRueda } from './rueda.js';
import { prepararElementos } from '../juegos/rueda/logica.js';
import { parejas } from './pareja.js';
import { prepararParejas } from '../juegos/buscaPareja/logica.js';
import { prepararCartas } from '../juegos/cartas/logica.js';
import { prepararReto } from '../juegos/reto/logica.js';
import { prepararFrases } from '../juegos/completarFrase/logica.js';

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

  it('grupos: al menos 2 grupos con nombre y elementos, sin dibujos repetidos', () => {
    expect(grupos.length).toBeGreaterThanOrEqual(2);
    const dibujos = [];
    for (const g of grupos) {
      expect(typeof g.nombre === 'string' && g.nombre.length > 0).toBe(true);
      expect(g.elementos.length).toBeGreaterThanOrEqual(1);
      for (const e of g.elementos) {
        expect(typeof e.dibujo === 'string' && e.dibujo.length > 0).toBe(true);
        dibujos.push(e.dibujo);
      }
    }
    expect(new Set(dibujos).size).toBe(dibujos.length);
  });

  it('frases: todas se pueden jugar (corchetes bien puestos y de 1 a 4 huecos)', () => {
    expect(frases.length).toBeGreaterThanOrEqual(1);
    expect(prepararFrases(frases)).toHaveLength(frases.length);
  });

  it('reto: todas las preguntas se pueden jugar y sus ajustes se respetan', () => {
    const preparado = prepararReto(reto);
    expect(preparado.preguntas).toHaveLength(reto.preguntas.length);
    expect(preparado.preguntas.length).toBeGreaterThanOrEqual(2);
    expect(preparado.segundos).toBe(reto.segundos);
    expect(preparado.bonificacion).toBe(true);
  });

  it('cartas: al menos 2 y todas se pueden jugar', () => {
    expect(cartas.length).toBeGreaterThanOrEqual(2);
    expect(prepararCartas(cartas)).toHaveLength(cartas.length);
  });

  it('parejas (Busca la pareja): al menos 2, todas jugables y sin respuestas repetidas', () => {
    expect(parejas.length).toBeGreaterThanOrEqual(2);
    expect(prepararParejas(parejas)).toHaveLength(parejas.length);
  });

  it('rueda: entre 2 y 12 elementos, todos jugables', () => {
    expect(elementosRueda.length).toBeGreaterThanOrEqual(2);
    expect(elementosRueda.length).toBeLessThanOrEqual(12);
    expect(prepararElementos(elementosRueda)).toHaveLength(elementosRueda.length);
  });

  it('oraciones: todas se pueden jugar (de 2 a 8 palabras)', () => {
    expect(oraciones.length).toBeGreaterThanOrEqual(1);
    expect(prepararOraciones(oraciones)).toHaveLength(oraciones.length);
  });

  it('cajas: entre 2 y 12 y todas se pueden jugar', () => {
    expect(cajas.length).toBeGreaterThanOrEqual(2);
    expect(cajas.length).toBeLessThanOrEqual(12);
    expect(prepararCajas(cajas)).toHaveLength(cajas.length);
  });
});
