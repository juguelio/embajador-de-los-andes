import {
  DIVISIONS,
  LIFUNE_BRACKETS,
  LIFUNE_FIRST_DIVISION_YEAR,
  getDivisionYears,
  getLifuneBracket,
  playsLifune,
} from '../../src/lib/club-categories';

describe('club-categories', () => {
  describe('ventanas LIFUNE confirmadas (cruce de dos años)', () => {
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

  describe('las categorías chicas NO cruzan ni juegan LIFUNE', () => {
    it('10ma y 9na quedan fuera de LIFUNE', () => {
      for (const year of [1, 2] as const) {
        expect(playsLifune('10ma', year)).toBe(false);
        expect(playsLifune('9na', year)).toBe(false);
      }
    });

    it('8va 1° año también queda fuera: LIFUNE arranca en 8va 2°', () => {
      expect(playsLifune('8va', 1)).toBe(false);
      expect(getLifuneBracket('8va', 1)).toBeNull();
    });

    it('la primera categoría con ventana es 8va 2° y abre pre décima', () => {
      expect(LIFUNE_FIRST_DIVISION_YEAR).toEqual({
        division: '8va',
        year: 2,
      });
      expect(getLifuneBracket('8va', 2)).toBe('pre-decima');
    });
  });

  describe('huecos declarados (no se inventan)', () => {
    it('la subdivisión por años de 10ma y 9na no está confirmada', () => {
      expect(getDivisionYears('10ma')).toBeNull();
      expect(getDivisionYears('9na')).toBeNull();
    });

    it('de 8va a 5ta sí tienen primer y segundo año', () => {
      for (const division of ['8va', '7ma', '6ta', '5ta'] as const) {
        expect(getDivisionYears(division)).toEqual([1, 2]);
      }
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

    it('toda categoría+año dentro de una ventana juega LIFUNE', () => {
      for (const refs of Object.values(LIFUNE_BRACKETS)) {
        for (const ref of refs) {
          expect(playsLifune(ref.division, ref.year)).toBe(true);
        }
      }
    });
  });
});
