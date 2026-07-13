/**
 * name-grid-classify.ts : which relationship a Name Chart has to a Birth Chart.
 *
 * Phillips (Name Chart section) reads three relationships when the two charts
 * are juxtaposed: balance, intensify, nothing. This site adds a fourth, more
 * specific label, reconnects, for the strongest concrete case of balance: when
 * the name supplies the exact cells that were isolating a corner. The prose for
 * all four lives in name-grid.ts; this module only decides which one applies,
 * from the two charts' actual cells. Nothing here recomputes a plane assignment
 * or an isolation rule; both come from the engine.
 */

import { PLANE_OF, type Plane } from './planes';
import { findIsolated } from './isolation';

type Counts = Record<number, number>;

export type NameRelation = 'reconnects' | 'balance' | 'intensify' | 'nothing';

export interface NameGridResult {
  relation: NameRelation;
  /** Corners the name reconnects (present + isolated in birth, linked by name). */
  reconnected: number[];
  /** Empty birth cells the name fills. */
  fills: number[];
  /** Planes the birth chart leans on that the name adds further weight to. */
  intensifies: Plane[];
}

function planeCounts(counts: Counts): Record<Plane, number> {
  const p: Record<Plane, number> = { phys: 0, soul: 0, mind: 0 };
  for (let n = 1; n <= 9; n++) p[PLANE_OF[n]] += counts[n] || 0;
  return p;
}

/** A birth plane is "leaned on" when >= 60% of filled digits sit on it (>= 3). */
function leanedPlanes(counts: Counts): Plane[] {
  const p = planeCounts(counts);
  const filled = p.phys + p.soul + p.mind || 1;
  return (Object.keys(p) as Plane[]).filter((k) => p[k] / filled >= 0.6 && p[k] >= 3);
}

export function classifyNameGrid(birth: Counts, name: Counts): NameGridResult {
  // Empty birth cells that the name fills.
  const fills: number[] = [];
  for (let n = 1; n <= 9; n++) if (!(birth[n] > 0) && name[n] > 0) fills.push(n);

  // Reconnected corners: isolated in the birth chart, but the name supplies at
  // least one of the corner's linking cells (verified by re-running findIsolated
  // on the merged chart).
  const birthIsolated = findIsolated(birth).map((i) => i.digit);
  const merged: Counts = {};
  for (let n = 1; n <= 9; n++) merged[n] = (birth[n] || 0) + (name[n] || 0);
  const mergedIsolated = findIsolated(merged).map((i) => i.digit);
  const reconnected = birthIsolated.filter((d) => !mergedIsolated.includes(d));

  // Planes the birth chart already leans on that the name adds further weight to.
  const birthLean = leanedPlanes(birth);
  const namePlaneCounts = planeCounts(name);
  const intensifies = birthLean.filter((pl) => namePlaneCounts[pl] > 0);

  let relation: NameRelation;
  if (reconnected.length) relation = 'reconnects';
  else if (fills.length) relation = 'balance';
  else if (intensifies.length) relation = 'intensify';
  else relation = 'nothing';

  return { relation, reconnected, fills, intensifies };
}
