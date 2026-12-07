// Gentle losing: when a level runs out of moves Micah gets sleepy instead of failing,
// and the next try starts with a head start built from how far the last try got.
//
// Balance: the first try of every level is untouched (the sim and tuner only play first tries).
// A head start only exists after a try that ran out of moves, keeps at most HALF of the progress
// made, and never more than MAX_PCT of a goal, so the level still has to be played.
import type { Goal, Level } from './levels';

/** The most of any one goal a head start can cover, in %. */
export const MAX_PCT = 40;
/** The share of last try's progress that carries over, in %. */
export const KEEP_PCT = 50;

/** Goals a head start can shrink. Score goals and parcels start from scratch (score drives stars). */
export const carries = (g: Goal): boolean => g.type !== 'score' && g.type !== 'boxes';

/** Levels that remember a head start: fixed levels only, not the Daily, Weekly or Endless walks. */
export const canRest = (level: Level, special: { daily: boolean; weekly: boolean; endless: boolean }) =>
  !special.daily && !special.weekly && !special.endless && level.goals.some(carries);

/**
 * The head start (in % per goal) to save after a try that ran out of moves.
 * totals: each goal's full size; left: what was still to do. A head start never shrinks between tries.
 */
export function restAfterLoss(goals: Goal[], totals: number[], left: number[], prev: number[] = []): number[] {
  return goals.map((g, i) => {
    const total = totals[i];
    if (!carries(g) || !(total > 0)) return 0;
    const done = Math.min(total, Math.max(0, total - Math.max(0, left[i])));
    const pct = Math.min(MAX_PCT, Math.floor((done * KEEP_PCT) / total));
    return Math.max(prev[i] ?? 0, pct);
  });
}

/** How many of a goal's `total` a saved % takes off. Always leaves at least one to do. */
export const headStart = (total: number, pct: number): number =>
  total > 1 ? Math.min(total - 1, Math.floor((total * Math.min(MAX_PCT, Math.max(0, pct))) / 100)) : 0;

/** Keeps only sensible saved head starts (level id -> % per goal). */
export function cleanRest(v: unknown): Record<number, number[]> {
  const out: Record<number, number[]> = {};
  if (!v || typeof v !== 'object' || Array.isArray(v)) return out;
  for (const [k, arr] of Object.entries(v)) {
    const id = Number(k);
    if (!Number.isInteger(id) || id <= 0 || !Array.isArray(arr) || arr.length > 8) continue;
    const pcts = arr.map((x) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(MAX_PCT, Math.max(0, Math.floor(x))) : 0));
    if (pcts.some((p) => p > 0)) out[id] = pcts;
  }
  return out;
}

/** Wash `n` layers of mud, picked at random, off a board. Returns how many came off. */
export function washSome(mud: number[][], n: number, rnd = Math.random): number {
  let washed = 0;
  while (washed < n) {
    const cells: [number, number][] = [];
    mud.forEach((row, r) => row.forEach((d, c) => d > 0 && cells.push([r, c])));
    if (!cells.length) break;
    const [r, c] = cells[Math.floor(rnd() * cells.length)];
    mud[r][c]--;
    washed++;
  }
  return washed;
}

/** Clear `n` set cells, picked at random, from an on/off layer (yarn, leaves, bubbles, burrs). */
export function clearSome(layer: boolean[][], n: number, rnd = Math.random): number {
  const cells: [number, number][] = [];
  layer.forEach((row, r) => row.forEach((on, c) => on && cells.push([r, c])));
  let cleared = 0;
  while (cleared < n && cells.length) {
    const [[r, c]] = cells.splice(Math.floor(rnd() * cells.length), 1);
    layer[r][c] = false;
    cleared++;
  }
  return cleared;
}
