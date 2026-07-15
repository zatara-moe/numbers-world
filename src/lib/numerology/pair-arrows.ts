/**
 * pair-arrows.ts — compute the arrow reading for a pair of birth charts.
 *
 * For each of Phillips' eight lines, decide its status across two grids:
 *   'a'          the line is complete in A's chart alone
 *   'b'          the line is complete in B's chart alone
 *   'partnership' the line completes only in the union (neither has it alone)
 *   'shared-gap'  the line is empty in BOTH charts (a shared absence)
 *   null          none of the above (e.g. one person has it, mixed) -> not shown
 *
 * Sourcing: the filled and empty arrow meanings are Phillips (see arrows.ts).
 * Reading arrows across a PAIR (partnership, shared-gap) is our extension, and
 * every partnership / shared-gap result is flagged as such at render time.
 */

import { ARROWS, type ArrowDef } from '../../data/arrows';

export type ArrowStatus = 'a' | 'b' | 'shared' | 'partnership' | 'shared-gap';

export interface PairArrow {
  def: ArrowDef;
  status: ArrowStatus;
  /** which of the three cells each side supplies, for the "who completes it" line */
  aCells: number[];
  bCells: number[];
  /** cells present in neither chart (only meaningful for shared-gap) */
  missing: number[];
}

const has = (grid: Record<number, number>, n: number) => (grid[n] || 0) > 0;

/**
 * Classify all eight arrows for a pair. Returns only arrows with a displayable
 * status (individual A, individual B, partnership, or shared-gap), grouped in a
 * stable order: partnership first, then A, then B, then shared gaps last.
 */
export function computePairArrows(
  gridA: Record<number, number>,
  gridB: Record<number, number>,
): PairArrow[] {
  const out: PairArrow[] = [];

  for (const def of ARROWS) {
    const cells = def.cells;
    const aHasAll = cells.every((n) => has(gridA, n));
    const bHasAll = cells.every((n) => has(gridB, n));
    const unionHasAll = cells.every((n) => has(gridA, n) || has(gridB, n));
    const unionHasNone = cells.every((n) => !has(gridA, n) && !has(gridB, n));

    let status: ArrowStatus | null = null;
    if (aHasAll && bHasAll) status = 'shared';        // both carry the whole line independently
    else if (aHasAll) status = 'a';                   // A's own arrow
    else if (bHasAll) status = 'b';                   // B's own arrow
    else if (unionHasAll) status = 'partnership';     // completes only when combined
    else if (unionHasNone) status = 'shared-gap';     // empty in both charts

    if (!status) continue;

    out.push({
      def,
      status,
      aCells: cells.filter((n) => has(gridA, n)),
      bCells: cells.filter((n) => has(gridB, n)),
      missing: cells.filter((n) => !has(gridA, n) && !has(gridB, n)),
    });
  }

  // stable display order: partnership first (the interesting extension), then
  // lines both carry, then each person's own, then shared gaps last.
  const rank: Record<ArrowStatus, number> = { partnership: 0, shared: 1, a: 2, b: 3, 'shared-gap': 4 };
  out.sort((x, y) => rank[x.status] - rank[y.status]);
  return out;
}

/**
 * Cells that every 20th-century birth date carries (1 and 9). A "shared" cell
 * drawn from this set is common to the whole century, not distinctive to the
 * pair. Used to keep the synthesis line honest.
 */
export const UNIVERSAL_CELLS = [1, 9];

/** True when a shared cell is only shared because both dates are 20th-century. */
export function isUniversalShare(n: number, yearA: number, yearB: number): boolean {
  return UNIVERSAL_CELLS.includes(n) && yearA < 2000 && yearB < 2000;
}
