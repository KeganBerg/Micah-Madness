// Fresh puzzles for after the map: a Daily Walk (the same new puzzle for everyone, each day) and the
// Endless Walk (one new puzzle after another until Micah runs out of moves).
// A puzzle is built from a seed out of the pieces the map already uses (mud, yarn, leaves, bubbles,
// parcels, burrs, junk, board shapes, bosses, merging). Only seeds in POOL are ever played: each one was
// played by the sim bot (scripts/puzzles.test.ts) and carries the move limits that hit set win rates.
import { CLASSIC_LAYOUTS, LEVELS, SHAPES, ZONES, type BossId, type Goal, type Level } from './levels';
import { POOL } from './puzzle-pool';
import type { SaveData } from './save';

export const DAILY_ID = 3000;
/** Endless stage n is level ENDLESS_BASE + n. */
export const ENDLESS_BASE = 3100;
export const DAILY_BISCUITS = 40;
export const STAGE_BISCUITS = 10;

export const isDailyLevel = (lv: Level) => lv.id === DAILY_ID;
export const isEndlessLevel = (lv: Level) => lv.id > ENDLESS_BASE && lv.id < ENDLESS_BASE + 10000;
export const endlessStage = (lv: Level) => lv.id - ENDLESS_BASE;

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

type Layer = 'mud' | 'yarn' | 'leaves' | 'bubbles' | 'boxes' | 'burrs';
const LAYERS: Layer[] = ['mud', 'yarn', 'leaves', 'bubbles', 'boxes', 'burrs'];
/** Every layout the map already uses, per layer (all known to play fairly). */
const LAYOUTS: Record<Layer, string[][]> = (() => {
  const out = {} as Record<Layer, string[][]>;
  for (const k of LAYERS) {
    const seen = new Map<string, string[]>();
    for (const lv of CLASSIC_LAYOUTS) if (lv[k]) seen.set(lv[k]!.join('/'), lv[k]!);
    out[k] = [...seen.values()];
  }
  return out;
})();

const cellsOf = (rows?: string[]) => {
  const s = new Set<number>();
  rows?.forEach((row, r) => [...row].forEach((ch, c) => ch !== '.' && s.add(r * 8 + c)));
  return s;
};
const mirror = (rows: string[]) => rows.map((r) => [...r].reverse().join(''));
const flip = (rows: string[]) => [...rows].reverse();

const BOSSES: BossId[] = ['squirrel', 'raccoon', 'tub', 'postbox'];
const CLASH: Record<BossId, Goal['type']> = { raccoon: 'junk', squirrel: 'junk', tub: 'bubbles', postbox: 'boxes' };

/** Builds the puzzle for a seed. Moves and stars are placeholders until the pool fills them in. */
export function makePuzzle(seed: number): Level {
  const r = rng(seed);
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)];
  const kinds = r() < 0.2 ? 5 : 6;
  const lv: Level = { id: DAILY_ID, zone: Math.floor(r() * ZONES.length), moves: 30, kinds, goals: [], stars: [3000, 6000, 8000] };
  const used = new Set<number>();
  // One or two board obstacles, never on top of each other.
  const want = r() < 0.45 ? 2 : 1;
  const order = [...LAYERS].sort(() => r() - 0.5);
  for (const k of order) {
    if (lv.goals.length >= want) break;
    // Leaves and burrs both spread: one spreader at a time is plenty.
    if ((k === 'leaves' && lv.burrs) || (k === 'burrs' && lv.leaves)) continue;
    let rows = pick(LAYOUTS[k]);
    if (r() < 0.5) rows = mirror(rows);
    // Parcels and burrs are placed for gravity, so only mud, yarn and bubbles turn upside down.
    if ((k === 'mud' || k === 'yarn' || k === 'bubbles') && r() < 0.3) rows = flip(rows);
    const cells = cellsOf(rows);
    if ([...cells].some((c) => used.has(c))) continue;
    cells.forEach((c) => used.add(c));
    lv[k] = rows;
    lv.goals.push({ type: k } as Goal);
  }
  // Something extra: raccoon junk, a boss, merging, or a toy to fetch.
  const roll = r();
  const collectKinds = () => new Set(lv.goals.flatMap((g) => (g.type === 'collect' ? [g.kind] : [])));
  if (roll < 0.12 && !lv.boxes) {
    lv.junk = 2;
    lv.goals.push({ type: 'junk', count: 4 + Math.floor(r() * 3) });
  } else if (roll < 0.32) {
    const goalTypes = lv.goals.map((g) => g.type);
    const who = [...BOSSES].sort(() => r() - 0.5).find((b) => !goalTypes.includes(CLASH[b]))!;
    const spots: [number, number][] = [[1, 3], [2, 3], [0, 3], [1, 1], [1, 5], [3, 3], ...Array.from({ length: 49 }, (_, i): [number, number] => [Math.floor(i / 7), i % 7])];
    const at = spots.find(([rr, cc]) => [0, 1].every((dr) => [0, 1].every((dc) => !used.has((rr + dr) * 8 + cc + dc))));
    if (at) {
      lv.boss = { who, hp: 20 + Math.floor(r() * 9), at, every: 3 };
      lv.goals.unshift({ type: 'boss' });
    }
  } else if (roll < 0.47) {
    lv.merge = true;
    lv.goals.unshift({ type: 'merge', kind: Math.floor(r() * kinds), tier: 3, count: 2 });
  }
  if (lv.goals.length < 3 && (lv.goals.length < 2 || r() < 0.4)) {
    const taken = collectKinds();
    if (lv.merge) lv.goals.forEach((g) => g.type === 'merge' && taken.add(g.kind));
    let kind = Math.floor(r() * kinds);
    while (taken.has(kind)) kind = (kind + 1) % kinds;
    lv.goals.push({ type: 'collect', kind, count: 18 + Math.floor(r() * 11) });
  }
  // A cut-out board now and then (not with a boss: it needs its 2x2 spot).
  if (!lv.boss && r() < 0.4) {
    const roomy = !!(lv.leaves || lv.burrs || lv.junk);
    const names = Object.keys(SHAPES).sort(() => r() - 0.5);
    const size = (sh: string[]) => sh.join('').split('#').length - 1;
    const name = names.find((n) => [...used].every((k) => SHAPES[n][Math.floor(k / 8)][k % 8] === '#') && (!roomy || size(SHAPES[n]) >= 52));
    if (name) lv.shape = SHAPES[name];
  }
  return lv;
}

/** Win rates (%) the pool stores a move limit for, easiest first. */
export const RATES = [85, 75, 65, 55, 45] as const;
export type PoolEntry = [seed: number, moves: [number, number, number, number, number], stars: [number, number, number]];

function fromPool(e: PoolEntry, id: number, rate: number): Level {
  const lv = makePuzzle(e[0]);
  let i = RATES.findIndex((x) => x <= rate);
  if (i < 0) i = RATES.length - 1;
  return { ...lv, id, moves: e[1][i], stars: e[2] };
}

/** Today's date as YYYY-MM-DD in local time. */
export function dayKey(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/** The Daily Walk: the same puzzle for everyone on a given day, tuned like a mid-area level. */
export function dailyLevel(now = new Date()): Level {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  // Walk the pool in a shuffled order that only repeats once every puzzle has had its day.
  const n = POOL.length;
  const step = [7, 11, 13, 17, 19, 23, 29, 31].find((p) => n % p !== 0) ?? 1;
  return fromPool(POOL[(day * step) % n], DAILY_ID, 65);
}

/** How hard Endless stage n is: a gentle start, then it slowly gets tougher. */
export function stageRate(stage: number): number {
  return stage <= 2 ? 85 : stage <= 5 ? 75 : stage <= 9 ? 65 : stage <= 14 ? 55 : 45;
}

/** Endless stage n of the walk started with this seed. */
export function endlessLevel(runSeed: number, stage: number): Level {
  const h = hash(`${runSeed}:${stage}`);
  // The first few stages skip puzzles that need the full 45 moves even at their easiest.
  let e = POOL[h % POOL.length];
  for (let k = 1; stage <= 5 && e[1][0] >= 45 && k < POOL.length; k++) e = POOL[(h + k) % POOL.length];
  return fromPool(e, ENDLESS_BASE + stage, stageRate(stage));
}

/** Daily and Endless open once the whole map is finished. */
export const puzzlesOpen = (stars: Record<number, number>, preview = false) => preview || (stars[LEVELS.length] ?? 0) > 0;

// ── Save bookkeeping ──
type Walks = { walks: SaveData['walks']; biscuits: number; tally: Record<string, number> };

export const dailyWonToday = (s: Pick<SaveData, 'walks'>, now = new Date()) => s.walks.won === dayKey(now);

/** The Daily streak still standing today: won today or yesterday, otherwise it has lapsed. */
export function dailyStreak(s: Pick<SaveData, 'walks'>, now = new Date()): number {
  const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return s.walks.won === dayKey(now) || s.walks.won === dayKey(y) ? s.walks.streak : 0;
}

/** Records a Daily win. Returns the prize, or null if today's was already claimed. */
export function claimDailyWalk(s: Walks, now = new Date()): { biscuits: number; streak: number } | null {
  if (s.walks.won === dayKey(now)) return null;
  const streak = dailyStreak(s, now) + 1;
  s.walks = { ...s.walks, won: dayKey(now), streak };
  s.biscuits += DAILY_BISCUITS;
  s.tally.dailies = (s.tally.dailies ?? 0) + 1;
  return { biscuits: DAILY_BISCUITS, streak };
}

/** Starts a new Endless Walk at stage 1. */
export function startWalk(s: Walks, seed = Math.floor(Math.random() * 2 ** 31)): void {
  s.walks = { ...s.walks, stage: 1, seed };
}

/** Records an Endless stage win and moves the walk on to the next stage. */
export function claimStage(s: Walks, stage: number): { biscuits: number; best: boolean } {
  const best = stage > s.walks.best;
  s.walks = { ...s.walks, stage: stage + 1, best: Math.max(s.walks.best, stage) };
  s.biscuits += STAGE_BISCUITS;
  s.tally.endless = Math.max(s.tally.endless ?? 0, stage);
  return { biscuits: STAGE_BISCUITS, best };
}

/** Out of moves on an Endless stage: the walk is over. */
export function endWalk(s: Walks): void {
  s.walks = { ...s.walks, stage: 0 };
}
