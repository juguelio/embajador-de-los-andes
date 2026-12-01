import {
  DIVISIONS,
  LIFUNE_BRACKETS,
  getDivisionYears,
  getLifuneBracket,
} from '../../src/lib/club-categories';

describe('club-categories', () => {
  describe('ventanas LIFUNE confirmadas', () => {
    it('pre décima = 8va 2° + 7ma 1°', () => {
      expect(getLifuneBracket('8va', 2)).toBe('pre-decima');
      expect(getLifuneBracket('7ma', 1)).toBe('pre-decima');
    });

    it('sub 13 = 7ma 2° + 6ta 1°', () => {
      expect(getLifuneBracket('7ma', 2)).toBe('sub-13');
      expect(getLifuneBracket('6ta', 1)).toBe('sub-13');
    });

    it('sub 15 = 6ta 2° + 5ta 1° + 5ta 2°', () => {
      expect(getLifuneBracket('6ta', 2)).toBe('sub-15');
      expect(getLifuneBracket('5ta', 1)).toBe('sub-15');
      expect(getLifuneBracket('5ta', 2)).toBe('sub-15');
    });
  });

  describe('huecos declarados (no se inventan)', () => {
    it('10ma y 9na no tienen ventana LIFUNE confirmada', () => {
      expect(getLifuneBracket('10ma', 1)).toBeNull();
      expect(getLifuneBracket('10ma', 2)).toBeNull();
      expect(getLifuneBracket('9na', 1)).toBeNull();
      expect(getLifuneBracket('9na', 2)).toBeNull();
    });

    it('8va 1° año queda fuera de toda ventana confirmada', () => {
      // El club confirmó 8va 2° dentro de pre décima, pero no qué pasa con
      // el 1° año de 8va. Se deja sin ventana en vez de asumir.
      expect(getLifuneBracket('8va', 1)).toBeNull();
    });

    it('la subdivisión por años de 10ma y 9na no está confirmada', () => {
      expect(getDivisionYears('10ma')).toBeNull();
      expect(getDivisionYears('9na')).toBeNull();
    });

    it('las categorías de las ventanas sí tienen los dos años', () => {
      expect(getDivisionYears('8va')).toEqual([1, 2]);
      expect(getDivisionYears('5ta')).toEqual([1, 2]);
    });
  });

  describe('integridad de la estructura', () => {
    it('ordena las 6 categorías de más chicos a más grandes', () => {
      expect(DIVISIONS).toEqual(['10ma', '9na', '8va', '7ma', '6ta', '5ta']);
    });

    it('cada referencia de las ventanas apunta a una categoría existente', () => {
      for (const refs of Object.values(LIFUNE_BRACKETS)) {
        for (const ref of refs) {
          expect(DIVISIONS).toContain(ref.division);
          expect([1, 2]).toContain(ref.year);
        }
      }
    });

    it('cada par categoría+año aparece en una sola ventana', () => {
      const vistos = new Set<string>();
      for (const refs of Object.values(LIFUNE_BRACKETS)) {
        for (const ref of refs) {
          const clave = `${ref.division}-${ref.year}`;
          expect(vistos.has(clave)).toBe(false);
          vistos.add(clave);
        }
      }
    });
  });
});
