/**
 * Categorías y ligas del Club Embajador de los Andes — fuente única.
 *
 * El club tiene DOS deportes (fútbol y escalada) y en fútbol compite en DOS
 * ligas: LIFUSMA (San Martín de los Andes) y LIFUNE (Neuquén provincial).
 *
 * Estructura confirmada por el club (2026-11-30): cada categoría numerada se
 * divide en primer y segundo año, y LIFUNE no nombra por número sino por
 * ventanas de dos años que cruzan el segundo año de una categoría con el
 * primer año de la siguiente.
 *
 * Regla del proyecto: lo que no está confirmado va en `null` con comentario.
 * Nunca inventar edades, años de nacimiento ni equivalencias.
 */

export type Division = '10ma' | '9na' | '8va' | '7ma' | '6ta' | '5ta';
export type DivisionYear = 1 | 2;
export type League = 'LIFUSMA' | 'LIFUNE';
export type LifuneBracket = 'pre-decima' | 'sub-13' | 'sub-15';

/** De más chicos a más grandes. Los nombres son los que usa el club/LIFUSMA. */
export const DIVISIONS: readonly Division[] = [
  '10ma',
  '9na',
  '8va',
  '7ma',
  '6ta',
  '5ta',
];

/** Etiqueta legible de cada ventana LIFUNE. */
export const LIFUNE_BRACKET_LABELS: Record<LifuneBracket, string> = {
  'pre-decima': 'Pre décima',
  'sub-13': 'Sub 13',
  'sub-15': 'Sub 15',
};

export interface DivisionYearRef {
  division: Division;
  year: DivisionYear;
}

/**
 * Composición confirmada de cada ventana LIFUNE.
 *
 * Nota: sub 15 absorbe tres años (6ta 2° + 5ta 1° + 5ta 2°). Es lo que informó
 * el club; si en algún momento se define una sub 17, esto cambia.
 */
export const LIFUNE_BRACKETS: Record<
  LifuneBracket,
  readonly DivisionYearRef[]
> = {
  'pre-decima': [
    { division: '8va', year: 2 },
    { division: '7ma', year: 1 },
  ],
  'sub-13': [
    { division: '7ma', year: 2 },
    { division: '6ta', year: 1 },
  ],
  'sub-15': [
    { division: '6ta', year: 2 },
    { division: '5ta', year: 1 },
    { division: '5ta', year: 2 },
  ],
};

/**
 * Categorías que todavía NO tienen ventana LIFUNE confirmada.
 *
 * 10ma y 9na existen en el club, pero no se informó a qué ventana
 * corresponden ni si juegan LIFUNE. `null` = hueco declarado, no "sin liga".
 */
export const DIVISIONS_WITHOUT_CONFIRMED_BRACKET: readonly Division[] = [
  '10ma',
  '9na',
];

/**
 * Devuelve la ventana LIFUNE de una categoría + año, o `null` si no está
 * confirmada. No adivina: 10ma y 9na devuelven `null` a propósito.
 */
export function getLifuneBracket(
  division: Division,
  year: DivisionYear
): LifuneBracket | null {
  for (const [bracket, refs] of Object.entries(LIFUNE_BRACKETS)) {
    if (refs.some((r) => r.division === division && r.year === year)) {
      return bracket as LifuneBracket;
    }
  }
  return null;
}

/**
 * Años en que se divide cada categoría.
 *
 * Confirmado que las categorías involucradas en las ventanas LIFUNE (8va a 5ta)
 * tienen primer y segundo año. Para 10ma y 9na no se informó la subdivisión:
 * se dejan como `null` en vez de asumir que también se dividen.
 */
export function getDivisionYears(
  division: Division
): readonly DivisionYear[] | null {
  if (DIVISIONS_WITHOUT_CONFIRMED_BRACKET.includes(division)) {
    return null;
  }
  return [1, 2];
}
