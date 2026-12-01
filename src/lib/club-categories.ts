/**
 * Categorías y ligas del Club Embajador de los Andes — fuente única.
 *
 * El club tiene DOS deportes (fútbol y escalada) y en fútbol compite en DOS
 * ligas: LIFUSMA (San Martín de los Andes) y LIFUNE (Neuquén provincial).
 *
 * Hay que separar dos conceptos que NO son lo mismo:
 *
 * 1. CATEGORÍA DEL CLUB — siempre la numerada (10ma → 5ta), y se divide en
 *    primer y segundo año.
 * 2. VENTANA DE LIGA — sólo existe en LIFUNE, y es un CRUCE de dos años: el
 *    segundo año de una categoría con el primer año de la siguiente.
 *
 * LIFUNE arranca con los chicos más grandes. Las categorías y años por debajo
 * de `LIFUNE_FIRST_DIVISION_YEAR` NO compiten en LIFUNE y NO tienen cruce:
 * cada una es su propio equipo.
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
 * La primera categoría+año con ventana LIFUNE: 8va segundo año (pre décima).
 * Todo lo más chico que esto juega sin cruce, fuera de LIFUNE.
 */
export const LIFUNE_FIRST_DIVISION_YEAR: DivisionYearRef = {
  division: '8va',
  year: 2,
};

/**
 * Composición confirmada de cada ventana LIFUNE (cruce de dos años).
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
 * Devuelve la ventana LIFUNE de una categoría + año.
 *
 * `null` NO significa "pendiente": significa que esa categoría+año **no
 * compite en LIFUNE** (es más chica que 8va 2° y juega sin cruce). Los huecos
 * de información están marcados aparte, en `getDivisionYears`.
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

/** ¿Esa categoría+año compite en LIFUNE? */
export function playsLifune(division: Division, year: DivisionYear): boolean {
  return getLifuneBracket(division, year) !== null;
}

/**
 * Años en que se divide cada categoría.
 *
 * Confirmado que 8va a 5ta tienen primer y segundo año (de ahí salen los
 * cruces de LIFUNE). Para 10ma y 9na NO se informó la subdivisión: se devuelve
 * `null` en vez de asumir. Ese `null` sí es un hueco a confirmar.
 */
export function getDivisionYears(
  division: Division
): readonly DivisionYear[] | null {
  if (division === '10ma' || division === '9na') {
    return null;
  }
  return [1, 2];
}
