import { barajar, barajarDistinto } from './barajar.js';
import { hablar } from './voz.js';
import { sonarAcierto, sonarSuave, sonarPop, sonarFiesta } from './sonidos.js';
import { nombreNumero, cuentaEnVoz } from './numeros.js';

// Generador de azar repetible para las pruebas.
const azarFijo = (semilla) => {
  let s = semilla;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

describe('barajar', () => {
  it('conserva los elementos y no muta', () => {
    const original = [1, 2, 3, 4, 5];
    const copia = [...original];
    const r = barajar(original, azarFijo(7));
    expect([...r].sort()).toEqual([1, 2, 3, 4, 5]);
    expect(original).toEqual(copia);
  });

  it('barajarDistinto devuelve un orden distinto del original', () => {
    const original = ['m', 'a', 'm', 'a'];
    for (const semilla of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const r = barajarDistinto(original, azarFijo(semilla));
      expect(r.join('')).not.toBe('mama');
      expect([...r].sort()).toEqual(['a', 'a', 'm', 'm']);
    }
  });

  it('barajarDistinto no se cuelga con listas sin variación posible', () => {
    expect(barajarDistinto(['a', 'a'])).toEqual(['a', 'a']);
    expect(barajarDistinto([])).toEqual([]);
    expect(barajarDistinto(['a'])).toEqual(['a']);
  });

  it('barajarDistinto usa la clave para comparar', () => {
    const objetos = [{ l: 'a' }, { l: 'a' }, { l: 'b' }];
    const r = barajarDistinto(objetos, azarFijo(3), (o) => o.l);
    expect(r.map((o) => o.l).join('')).not.toBe('aab');
  });
});

describe('voz', () => {
  it('hablar no falla sin speechSynthesis', () => {
    delete globalThis.speechSynthesis;
    hablar('hola');
  });

  it('hablar usa lang que empieza por es', () => {
    const hablado = [];
    globalThis.SpeechSynthesisUtterance = class {
      constructor(texto) { this.text = texto; }
    };
    globalThis.speechSynthesis = {
      cancel() {},
      getVoices: () => [],
      speak: vi.fn((u) => hablado.push(u)),
    };
    try {
      hablar('sol');
      expect(globalThis.speechSynthesis.speak).toHaveBeenCalledTimes(1);
      expect(hablado[0].text).toBe('sol');
      expect(hablado[0].lang.startsWith('es')).toBe(true);
    } finally {
      delete globalThis.speechSynthesis;
      delete globalThis.SpeechSynthesisUtterance;
    }
  });
});

describe('sonidos', () => {
  it('sonarAcierto y sonarSuave no fallan sin AudioContext', () => {
    sonarAcierto();
    sonarSuave();
    sonarPop();
    sonarFiesta();
  });
});

describe('números', () => {
  it('nombreNumero', () => {
    expect(nombreNumero(0)).toBe('cero');
    expect(nombreNumero(15)).toBe('quince');
    expect(nombreNumero(20)).toBe('veinte');
    expect(nombreNumero(21)).toBe('21');
  });

  it('cuentaEnVoz', () => {
    expect(cuentaEnVoz(3)).toBe('uno, dos, tres');
    expect(cuentaEnVoz(1)).toBe('uno');
    expect(cuentaEnVoz(0)).toBe('cero');
  });
});
