// Pure board logic for Micah Madness. No DOM in here so it can be unit tested.

/** Number of regular piece kinds (bone, ball, paw, bowl, lobster, cap). */
export const KIND_COUNT = 6;
/** Kind value used by the Micah (rainbow) special, which matches nothing. */
export const MICAH_KIND = -1;
/**
 * Kind value for junk the Noah's Ark raccoons throw onto the board (a sock, a boot...).
 * Junk never matches. Micah eats it when it reaches the bottom row, or catches it when
 * a power-up blasts it loose. Which item it is lives in Tile.junk.
 */
export const JUNK_KIND = -2;
/**
 * Kind value for a delivery parcel: a cardboard box that sits on the board like a piece,
 * falls like one, but never matches and can't be swapped. A match right beside it, or a
 * blast through it, tears off one layer (Tile.box: 1 plain, 2 taped up).
 */
export const BOX_KIND = -3;

/**
 * Kind value for a cell that isn't part of the board at all (a shaped level's cut-out).
 * It never moves, never matches and pieces fall straight past it.
 */
export const HOLE_KIND = -4;
/**
 * Kind value for a cell under an area boss (a raccoon, a squirrel...). Like a hole it never
 * moves and pieces fall past it; matches right beside it knock the boss's health down.
 */
export const BOSS_KIND = -5;
/**
 * Kind value for Yoshi on a "bring Yoshi down" level. Like junk she never matches and falls
 * as pieces clear under her; when she reaches the bottom row she hops home to her hidey.
 */
export const YOSHI_KIND = -6;

export type Special = 'none' | 'zoomRow' | 'zoomCol' | 'bark' | 'micah';

export interface Tile {
  id: number;
  kind: number;
  special: Special;
  /** Which piece of junk this is (only when kind is JUNK_KIND). */
  junk?: number;
  /** Layers of cardboard left on a parcel (only when kind is BOX_KIND). */
  box?: number;
  /** Merge levels: how big the piece has grown (1 plain, 2 big, 3 golden). Missing means 1. */
  tier?: number;
  /** A thieving squirrel is sitting on this piece (it can't be swapped until she's shooed off). */
  thief?: boolean;
}

export type Cell = Tile | null;
export type Grid = Cell[][]; // grid[row][col]
export type Pos = readonly [number, number];
export type Rng = () => number;

let nextId = 1;
export function newTile(kind: number, special: Special = 'none'): Tile {
  return { id: nextId++, kind: special === 'micah' ? MICAH_KIND : kind, special };
}

export function newJunk(item: number): Tile {
  return { id: nextId++, kind: JUNK_KIND, special: 'none', junk: item };
}
export const isJunk = (t: Cell | undefined): boolean => !!t && t.kind === JUNK_KIND;
export function newYoshi(): Tile {
  return { id: nextId++, kind: YOSHI_KIND, special: 'none' };
}
export const isYoshi = (t: Cell | undefined): boolean => !!t && t.kind === YOSHI_KIND;

export const isHole = (t: Cell | undefined): boolean => !!t && t.kind === HOLE_KIND;
export const isBossCell = (t: Cell | undefined): boolean => !!t && t.kind === BOSS_KIND;
/** Cells that stay put whatever happens: holes and the boss. */
export const isFixed = (t: Cell | undefined): boolean => !!t && (t.kind === HOLE_KIND || t.kind === BOSS_KIND);

/** Cut a shaped level's board out: every '.' in the 8-row shape becomes a hole. */
export function placeHoles(grid: Grid, shape?: string[]): void {
  shape?.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === '.' && grid[r]?.[c] !== undefined) grid[r][c] = { id: nextId++, kind: HOLE_KIND, special: 'none' };
    }),
  );
}

/** Put the boss on the board: a 2x2 block with its top-left corner at `at`. */
export function placeBoss(grid: Grid, at: Pos): void {
  for (let r = at[0]; r < at[0] + 2; r++) for (let c = at[1]; c < at[1] + 2; c++) grid[r][c] = { id: nextId++, kind: BOSS_KIND, special: 'none' };
}

/** The boss is beaten: its cells become empty, ready for pieces to fall in. */
export function removeBoss(grid: Grid): void {
  grid.forEach((row, r) => row.forEach((t, c) => isBossCell(t) && (grid[r][c] = null)));
}

/**
 * How hard one step hit the boss: one point for every cleared piece right beside it
 * (up, down, left or right), and three for every power-up whose blast runs into it.
 */
export function bossDamage(grid: Grid, cleared: Set<number>, fired: { pos: Pos; special: Special }[]): number {
  const cells: Pos[] = [];
  grid.forEach((row, r) => row.forEach((t, c) => isBossCell(t) && cells.push([r, c])));
  if (!cells.length) return 0;
  const isBoss = (r: number, c: number) => cells.some((p) => p[0] === r && p[1] === c);
  let dmg = 0;
  for (const k of cleared) {
    const [r, c] = unkey(k);
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dr, dc]) => isBoss(r + dr, c + dc))) dmg++;
  }
  for (const f of fired) {
    const [r, c] = f.pos;
    const hits =
      f.special === 'micah' ||
      (f.special === 'zoomRow' && cells.some((p) => p[0] === r)) ||
      (f.special === 'zoomCol' && cells.some((p) => p[1] === c)) ||
      (f.special === 'bark' && cells.some((p) => Math.abs(p[0] - r) <= 1 && Math.abs(p[1] - c) <= 1));
    if (hits) dmg += 3;
  }
  return dmg;
}

/** The lowest row in a column that is part of the board (where Micah eats junk). */
export function bottomRow(grid: Grid, c: number): number {
  for (let r = grid.length - 1; r >= 0; r--) if (!isFixed(grid[r][c])) return r;
  return -1;
}

export function newBox(layers = 1): Tile {
  return { id: nextId++, kind: BOX_KIND, special: 'none', box: layers };
}
export const isBox = (t: Cell | undefined): boolean => !!t && t.kind === BOX_KIND;

/** Put parcels on a new board from an 8-row layout: 'x' a parcel, 'X' a taped parcel (two layers). */
export function placeBoxes(grid: Grid, layout?: string[]): void {
  layout?.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if ((ch === 'x' || ch === 'X') && grid[r]?.[c] !== undefined && !isFixed(grid[r][c])) grid[r][c] = newBox(ch === 'X' ? 2 : 1);
    }),
  );
}

/** How many parcels are on the board. */
export function boxCount(grid: Grid): number {
  return grid.reduce((n, row) => n + row.filter((t) => isBox(t)).length, 0);
}

/**
 * Parcels caught by a step: every parcel a blast reached (it's in `cleared`) or that sits
 * right beside (up, down, left, right) a cleared piece loses one layer. Each parcel is hit
 * at most once a step. Parcels torn open stay in `cleared` so they are removed; parcels
 * with a layer left are taken out of it. Returns where each kind ended up.
 */
export function hitBoxes(grid: Grid, cleared: Set<number>): { broken: Pos[]; dented: Pos[] } {
  const hit = new Set<number>();
  for (const k of cleared) {
    const [r, c] = unkey(k);
    if (isBox(grid[r]?.[c])) {
      hit.add(k);
      continue;
    }
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const rr = r + dr, cc = c + dc;
      if (inBounds(grid, rr, cc) && isBox(grid[rr][cc])) hit.add(key(rr, cc));
    }
  }
  const broken: Pos[] = [];
  const dented: Pos[] = [];
  for (const k of hit) {
    const [r, c] = unkey(k);
    const t = grid[r][c]!;
    t.box = (t.box ?? 1) - 1;
    if (t.box <= 0) {
      cleared.add(k);
      broken.push([r, c]);
    } else {
      cleared.delete(k);
      dented.push([r, c]);
    }
  }
  return { broken, dented };
}

/** Burrs picked by a clear: any burr on a cleared cell or right beside one. */
export function burrsHit(burr: boolean[][], cleared: Set<number>): Pos[] {
  const hit = new Set<number>();
  for (const k of cleared) {
    const [r, c] = unkey(k);
    for (const [dr, dc] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (burr[r + dr]?.[c + dc]) hit.add(key(r + dr, c + dc));
    }
  }
  return [...hit].map(unkey);
}

// ───────────────────────────── Merging ─────────────────────────────
// On merge levels a tap on one piece, then a tap on another just like it (same kind, same size,
// anywhere on the board), merges them: the second grows one size and the first one's cell empties.
// Two golden pieces merge into a Micah piece.

/** The biggest a piece can grow. */
export const MAX_TIER = 3;
export const tierOf = (t: Cell | undefined): number => t?.tier ?? 1;
/** How much a piece counts for when it is cleared: a big one was two pieces, a golden one four. */
export const tierWorth = (t: Cell | undefined): number => 2 ** (tierOf(t) - 1);

/** A piece that can take part in a merge: a regular piece with no power, not pinned down. */
const mergeable = (grid: Grid, p: Pos, locked: Locked): boolean => {
  const t = grid[p[0]]?.[p[1]];
  return !!t && t.kind >= 0 && t.special === 'none' && !locked(p[0], p[1]);
};

/** True if the piece at `a` can merge into the piece at `b`. */
export function canMerge(grid: Grid, a: Pos, b: Pos, locked: Locked = none): boolean {
  if (a[0] === b[0] && a[1] === b[1]) return false;
  if (!mergeable(grid, a, locked) || !mergeable(grid, b, locked)) return false;
  const ta = grid[a[0]][a[1]]!, tb = grid[b[0]][b[1]]!;
  return ta.kind === tb.kind && tierOf(ta) === tierOf(tb);
}

/** Every piece the one at `a` could merge with. */
export function mergePartners(grid: Grid, a: Pos, locked: Locked = none): Pos[] {
  const out: Pos[] = [];
  grid.forEach((row, r) => row.forEach((_, c) => canMerge(grid, a, [r, c], locked) && out.push([r, c])));
  return out;
}

/**
 * Merge the piece at `a` into the one at `b`. The cell at `a` empties (gravity fills it);
 * `b` grows one size, or turns into a Micah piece if both were golden. Returns the piece now at `b`.
 */
export function mergePieces(grid: Grid, a: Pos, b: Pos): Tile {
  const tb = grid[b[0]][b[1]]!;
  const tier = tierOf(tb);
  grid[a[0]][a[1]] = null;
  const out = tier >= MAX_TIER ? newTile(MICAH_KIND, 'micah') : { ...newTile(tb.kind), tier: tier + 1 };
  grid[b[0]][b[1]] = out;
  return out;
}

/**
 * A merge worth making, for hints and the bot: two pieces of `kind` (any kind if it's
 * missing) at the biggest size that is still under `upTo`. The lower piece is the target.
 */
export function findMerge(grid: Grid, locked: Locked = none, kind?: number, upTo = MAX_TIER + 1): [Pos, Pos] | null {
  let best: [Pos, Pos] | null = null;
  let bestTier = 0;
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++) {
      const t = grid[r][c];
      if (!mergeable(grid, [r, c], locked) || (kind !== undefined && t!.kind !== kind)) continue;
      const tier = tierOf(t);
      if (tier >= upTo || tier <= bestTier) continue;
      // Pair it with the nearest match, so the hint is easy to see.
      let near: Pos | null = null;
      let dist = Infinity;
      for (const p of mergePartners(grid, [r, c], locked)) {
        const d = Math.abs(p[0] - r) + Math.abs(p[1] - c);
        if (d < dist) (dist = d), (near = p);
      }
      if (!near) continue;
      bestTier = tier;
      best = near[0] > r ? [[r, c], near] : [near, [r, c]];
    }
  return best;
}

export function randomKind(rng: Rng, kinds = KIND_COUNT): number {
  return Math.floor(rng() * kinds);
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) => row.map((t) => (t ? { ...t } : null)));
}

export const key = (r: number, c: number) => r * 100 + c;
export const unkey = (k: number): Pos => [Math.floor(k / 100), k % 100];

export function inBounds(grid: Grid, r: number, c: number): boolean {
  return r >= 0 && c >= 0 && r < grid.length && c < grid[0].length;
}

export function isAdjacent(a: Pos, b: Pos): boolean {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
}

/** Build a board with no starting matches and at least one legal move. */
export function createGrid(rows: number, cols: number, rng: Rng = Math.random, kinds = KIND_COUNT): Grid {
  for (;;) {
    const grid: Grid = [];
    for (let r = 0; r < rows; r++) {
      const row: Cell[] = [];
      grid.push(row);
      for (let c = 0; c < cols; c++) {
        let kind: number;
        do {
          kind = randomKind(rng, kinds);
        } while (
          (c >= 2 && row[c - 1]!.kind === kind && row[c - 2]!.kind === kind) ||
          (r >= 2 && grid[r - 1][c]!.kind === kind && grid[r - 2][c]!.kind === kind)
        );
        row.push(newTile(kind));
      }
    }
    if (hasMove(grid)) return grid;
  }
}

export interface Run {
  dir: 'h' | 'v';
  cells: Pos[];
  kind: number;
}

/** Every straight line of 3+ same-kind tiles. */
export function findRuns(grid: Grid): Run[] {
  const runs: Run[] = [];
  const rows = grid.length;
  const cols = grid[0].length;
  const scan = (dir: 'h' | 'v') => {
    const outer = dir === 'h' ? rows : cols;
    const inner = dir === 'h' ? cols : rows;
    for (let o = 0; o < outer; o++) {
      let start = 0;
      for (let i = 1; i <= inner; i++) {
        const at = (j: number) => (dir === 'h' ? grid[o][j] : grid[j][o]);
        const prev = at(start);
        const cur = i < inner ? at(i) : null;
        const same = cur && prev && cur.kind === prev.kind && cur.kind >= 0;
        if (!same) {
          if (prev && prev.kind >= 0 && i - start >= 3) {
            const cells: Pos[] = [];
            for (let j = start; j < i; j++) cells.push(dir === 'h' ? [o, j] : [j, o]);
            runs.push({ dir, cells, kind: prev.kind });
          }
          start = i;
        }
      }
    }
  };
  scan('h');
  scan('v');
  return runs;
}

export function swap(grid: Grid, a: Pos, b: Pos): void {
  const t = grid[a[0]][a[1]];
  grid[a[0]][a[1]] = grid[b[0]][b[1]];
  grid[b[0]][b[1]] = t;
}

const isPowered = (t: Cell) => !!t && t.special !== 'none';

/** True if swapping a and b is a legal move (makes a match or combines specials). */
export function isLegalSwap(grid: Grid, a: Pos, b: Pos): boolean {
  if (!isAdjacent(a, b)) return false;
  const ta = grid[a[0]][a[1]];
  const tb = grid[b[0]][b[1]];
  if (!ta || !tb || isFixed(ta) || isFixed(tb)) return false;
  // Micah won't fetch junk: swapping her onto it is just an ordinary swap.
  if ((ta.special === 'micah' && (isJunk(tb) || isYoshi(tb))) || (tb.special === 'micah' && (isJunk(ta) || isYoshi(ta)))) {
    swap(grid, a, b);
    const ok = findRuns(grid).length > 0;
    swap(grid, a, b);
    return ok;
  }
  if (ta.special === 'micah' || tb.special === 'micah') return true;
  if (isPowered(ta) && isPowered(tb)) return true;
  swap(grid, a, b);
  const ok = findRuns(grid).length > 0;
  swap(grid, a, b);
  return ok;
}

/** Cells whose piece can't be moved (yarn). */
export type Locked = (r: number, c: number) => boolean;
const none: Locked = () => false;

export function hasMove(grid: Grid, locked: Locked = none): boolean {
  return findMove(grid, locked) !== null;
}

/** First legal move found, used for hints and dead-board detection. Swaps touching a locked cell don't count. */
export function findMove(grid: Grid, locked: Locked = none): [Pos, Pos] | null {
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (locked(r, c)) continue;
      if (c + 1 < grid[0].length && !locked(r, c + 1) && isLegalSwap(grid, [r, c], [r, c + 1])) return [[r, c], [r, c + 1]];
      if (r + 1 < grid.length && !locked(r + 1, c) && isLegalSwap(grid, [r, c], [r + 1, c])) return [[r, c], [r + 1, c]];
    }
  }
  return null;
}

export interface Creation {
  pos: Pos;
  tile: Tile;
}

export interface ClearResult {
  /** Cells whose tiles get removed this step. */
  cleared: Set<number>;
  /** Special tiles placed after clearing. */
  created: Creation[];
  /** Specials that fired this step, for effects. */
  fired: { pos: Pos; special: Special }[];
  /** Number of tiles of each kind removed (index = kind). */
  collected: number[];
}

/**
 * Work out what a step removes. `preferred` are the cells the player just
 * swapped, so a new special lands where the player made the move.
 * `forced` are extra cells to clear (from special combos).
 */
export function computeClear(grid: Grid, preferred: Pos[] = [], forced: Iterable<number> = [], rng: Rng = Math.random): ClearResult {
  const runs = findRuns(grid);
  const created: Creation[] = [];
  const seed = new Set<number>(forced);
  const reserved = new Set<number>();

  const pickCell = (cells: Pos[]): Pos => {
    for (const p of preferred) {
      if (cells.some((c) => c[0] === p[0] && c[1] === p[1]) && !reserved.has(key(p[0], p[1]))) return p;
    }
    const free = cells.filter((c) => !reserved.has(key(c[0], c[1])));
    return free[Math.floor((free.length - 1) / 2)] ?? cells[0];
  };
  const place = (pos: Pos, kind: number, special: Special) => {
    reserved.add(key(pos[0], pos[1]));
    created.push({ pos, tile: newTile(kind, special) });
  };

  const used = new Set<Run>();
  // 5 in a row: Micah herself.
  for (const run of runs) {
    if (run.cells.length >= 5) {
      place(pickCell(run.cells), MICAH_KIND, 'micah');
      used.add(run);
    }
  }
  // L / T shapes: a big bark that clears a 3x3 area.
  for (const h of runs) {
    if (h.dir !== 'h' || used.has(h)) continue;
    for (const v of runs) {
      if (v.dir !== 'v' || used.has(v) || v.kind !== h.kind) continue;
      const cross = h.cells.find((a) => v.cells.some((b) => a[0] === b[0] && a[1] === b[1]));
      if (cross) {
        place(cross, h.kind, 'bark');
        used.add(h);
        used.add(v);
        break;
      }
    }
  }
  // 4 in a row: zoomies that clear the whole row or column.
  for (const run of runs) {
    if (used.has(run) || run.cells.length !== 4) continue;
    place(pickCell(run.cells), run.kind, run.dir === 'h' ? 'zoomRow' : 'zoomCol');
  }

  for (const run of runs) for (const [r, c] of run.cells) seed.add(key(r, c));

  const { cleared, fired } = expandClears(grid, seed, rng);
  // Cells that receive a new special are not emptied (unless a blast hits them later).
  const collected = new Array(KIND_COUNT).fill(0);
  for (const k of cleared) {
    const [r, c] = unkey(k);
    const t = grid[r][c];
    if (t && t.kind >= 0) collected[t.kind] += tierWorth(t);
  }
  return { cleared, created, fired, collected };
}

/** Grow a set of cleared cells by firing any specials caught inside it. */
export function expandClears(grid: Grid, seed: Iterable<number>, rng: Rng = Math.random): { cleared: Set<number>; fired: { pos: Pos; special: Special }[] } {
  const cleared = new Set<number>();
  const fired: { pos: Pos; special: Special }[] = [];
  const queue = [...seed];
  const rows = grid.length;
  const cols = grid[0].length;
  while (queue.length) {
    const k = queue.pop()!;
    if (cleared.has(k)) continue;
    const [r, c] = unkey(k);
    const t = grid[r]?.[c];
    if (!t || isFixed(t)) continue;
    cleared.add(k);
    if (t.special === 'none') continue;
    fired.push({ pos: [r, c], special: t.special });
    if (t.special === 'zoomRow') for (let j = 0; j < cols; j++) queue.push(key(r, j));
    if (t.special === 'zoomCol') for (let i = 0; i < rows; i++) queue.push(key(i, c));
    if (t.special === 'bark') {
      for (let i = r - 1; i <= r + 1; i++) for (let j = c - 1; j <= c + 1; j++) if (inBounds(grid, i, j)) queue.push(key(i, j));
    }
    if (t.special === 'micah') {
      // Caught in a blast: Micah fetches every tile of a random kind.
      const kind = mostCommonKind(grid, rng);
      for (const kk of cellsOfKind(grid, kind)) queue.push(kk);
    }
  }
  return { cleared, fired };
}

export function cellsOfKind(grid: Grid, kind: number): number[] {
  const out: number[] = [];
  grid.forEach((row, r) => row.forEach((t, c) => t && t.kind === kind && out.push(key(r, c))));
  return out;
}

function mostCommonKind(grid: Grid, rng: Rng): number {
  const counts = new Array(KIND_COUNT).fill(0);
  for (const row of grid) for (const t of row) if (t && t.kind >= 0) counts[t.kind]++;
  const max = Math.max(...counts);
  const best = counts.map((n, i) => (n === max ? i : -1)).filter((i) => i >= 0);
  return best[Math.floor(rng() * best.length)];
}

/** Extra cells cleared when the swap itself is a special combo. */
export function comboClears(grid: Grid, a: Pos, b: Pos): number[] | null {
  const ta = grid[a[0]][a[1]]!;
  const tb = grid[b[0]][b[1]]!;
  if (ta.special === 'micah' && tb.special === 'micah') {
    const all: number[] = [];
    grid.forEach((row, r) => row.forEach((_, c) => all.push(key(r, c))));
    return all;
  }
  if (ta.special === 'micah' || tb.special === 'micah') {
    const [m, other] = ta.special === 'micah' ? [a, tb] : [b, ta];
    const cells = cellsOfKind(grid, other.kind);
    // Micah + a powered piece turns every match of that kind into that power.
    if (other.special !== 'none') {
      for (const k of cells) {
        const [r, c] = unkey(k);
        grid[r][c]!.special = other.special === 'bark' ? 'bark' : Math.random() < 0.5 ? 'zoomRow' : 'zoomCol';
      }
    }
    // Micah's own power is spent by the combo, so she is cleared plainly.
    grid[m[0]][m[1]]!.special = 'none';
    return [key(m[0], m[1]), ...cells];
  }
  if (isPowered(ta) && isPowered(tb)) return [key(a[0], a[1]), key(b[0], b[1])];
  return null;
}

/** Remove cleared tiles and place created specials. */
export function applyClear(grid: Grid, result: ClearResult): void {
  for (const k of result.cleared) {
    const [r, c] = unkey(k);
    grid[r][c] = null;
  }
  for (const { pos, tile } of result.created) grid[pos[0]][pos[1]] = tile;
}

export interface Drop {
  tile: Tile;
  from: Pos; // may have a negative row for freshly spawned tiles
  to: Pos;
}

/** Let tiles fall and fill the gaps from the top. Pieces drop straight past holes and the boss. */
export function applyGravity(grid: Grid, rng: Rng = Math.random, kinds = KIND_COUNT): Drop[] {
  const drops: Drop[] = [];
  const rows = grid.length;
  for (let c = 0; c < grid[0].length; c++) {
    // The rows of this column that are part of the board, top to bottom.
    const open: number[] = [];
    for (let r = 0; r < rows; r++) if (!isFixed(grid[r][c])) open.push(r);
    let write = open.length - 1;
    for (let i = open.length - 1; i >= 0; i--) {
      const r = open[i];
      const t = grid[r][c];
      if (!t) continue;
      const to = open[write];
      if (to !== r) {
        grid[to][c] = t;
        grid[r][c] = null;
        drops.push({ tile: t, from: [r, c], to: [to, c] });
      }
      write--;
    }
    const spawnCount = write + 1;
    for (let i = write; i >= 0; i--) {
      const t = newTile(randomKind(rng, kinds));
      const to = open[i];
      grid[to][c] = t;
      drops.push({ tile: t, from: [open[0] - spawnCount + i, c], to: [to, c] });
    }
  }
  return drops;
}

/** Shuffle regular tiles in place until the board has a move and no matches. */
export function shuffle(grid: Grid, rng: Rng = Math.random): void {
  const tiles = grid.flat().filter((t): t is Tile => !!t && !isFixed(t));
  for (let tries = 0; tries < 200; tries++) {
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    let n = 0;
    for (const row of grid) for (let c = 0; c < row.length; c++) if (!isFixed(row[c])) row[c] = tiles[n++];
    if (findRuns(grid).length === 0 && hasMove(grid)) return;
  }
}

/**
 * Magic Dust: which kind the tapped kind should turn into.
 * A kind the level still asks you to collect wins (most still needed first),
 * otherwise the most common other kind on the board, so the new pieces line up into matches.
 */
export function dustTarget(grid: Grid, from: number, kinds = KIND_COUNT, wanted: { kind: number; left: number }[] = []): number {
  const need = wanted.filter((w) => w.kind !== from && w.kind >= 0 && w.kind < kinds && w.left > 0).sort((a, b) => b.left - a.left);
  if (need.length) return need[0].kind;
  const counts = new Array(kinds).fill(0);
  for (const row of grid) for (const t of row) if (t && t.kind >= 0 && t.kind < kinds) counts[t.kind]++;
  let best = from === 0 ? 1 : 0;
  for (let k = 0; k < kinds; k++) if (k !== from && counts[k] > counts[best]) best = k;
  return best;
}

/** Turn every piece of one kind into another (specials keep their power). Returns the cells changed. */
export function transformKind(grid: Grid, from: number, to: number): number[] {
  const changed: number[] = [];
  if (from < 0 || from === to) return changed;
  grid.forEach((row, r) =>
    row.forEach((t, c) => {
      if (t && t.kind === from && t.special !== 'micah') {
        t.kind = to;
        changed.push(key(r, c));
      }
    }),
  );
  return changed;
}

/**
 * Fallen leaves blow in: one new leaf lands next to an existing one, on a cell that
 * has no leaf and isn't blocked (mud or yarn). Returns where it landed, or null.
 */
export function spreadLeaf(leaf: boolean[][], blocked: (r: number, c: number) => boolean = () => false, rng: Rng = Math.random): Pos | null {
  const seen = new Set<number>();
  const options: Pos[] = [];
  for (let r = 0; r < leaf.length; r++) {
    for (let c = 0; c < leaf[0].length; c++) {
      if (!leaf[r][c]) continue;
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const rr = r + dr, cc = c + dc;
        if (rr < 0 || cc < 0 || rr >= leaf.length || cc >= leaf[0].length || leaf[rr][cc] || blocked(rr, cc) || seen.has(key(rr, cc))) continue;
        seen.add(key(rr, cc));
        options.push([rr, cc]);
      }
    }
  }
  if (!options.length) return null;
  const p = options[Math.floor(rng() * options.length)];
  leaf[p[0]][p[1]] = true;
  return p;
}

/**
 * Soap bubbles pop when a match clears their own cell or any cell right beside it
 * (up, down, left or right). Pops them in place and returns where they were.
 */
export function popBubbles(bubble: boolean[][], cleared: Iterable<number>): Pos[] {
  const popped: Pos[] = [];
  for (const k of cleared) {
    const [r, c] = unkey(k);
    for (const [dr, dc] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || cc < 0 || rr >= bubble.length || cc >= bubble[0].length || !bubble[rr][cc]) continue;
      bubble[rr][cc] = false;
      popped.push([rr, cc]);
    }
  }
  return popped;
}

/** How many of the cleared cells held junk (blasted loose, so Micah catches it). */
export function junkIn(grid: Grid, cleared: Iterable<number>): number {
  let n = 0;
  for (const k of cleared) {
    const [r, c] = unkey(k);
    if (isJunk(grid[r][c])) n++;
  }
  return n;
}

/** How many pieces of junk are on the board. */
export function junkCount(grid: Grid): number {
  return grid.reduce((n, row) => n + row.filter((t) => isJunk(t)).length, 0);
}

/** Junk sitting in the bottom row, ready for Micah to eat. */
export function junkAtBottom(grid: Grid): Pos[] {
  const out: Pos[] = [];
  for (let c = 0; c < grid[0].length; c++) {
    const r = bottomRow(grid, c);
    if (r >= 0 && isJunk(grid[r][c])) out.push([r, c]);
  }
  return out;
}

/**
 * The raccoons throw more junk: turns freshly fallen pieces (from the top) into junk
 * until `want` pieces are on the board. Returns the tiles it changed.
 */
export function throwJunk(grid: Grid, drops: Drop[], want: number, items: number, rng: Rng = Math.random): Tile[] {
  // The raccoons aim for the deepest gap, so new junk lands as low as a fresh piece can.
  const fresh = drops.filter((d) => d.from[0] < 0 && d.tile.special === 'none' && d.to[0] < bottomRow(grid, d.to[1]));
  const thrown: Tile[] = [];
  let have = junkCount(grid);
  while (have < want && fresh.length) {
    const low = Math.max(...fresh.map((d) => d.to[0]));
    const deepest = fresh.filter((d) => d.to[0] === low);
    const d = deepest[Math.floor(rng() * deepest.length)];
    fresh.splice(fresh.indexOf(d), 1);
    d.tile.kind = JUNK_KIND;
    d.tile.junk = Math.floor(rng() * items);
    thrown.push(d.tile);
    have++;
  }
  return thrown;
}

/** Put junk on a new board: `count` pieces in the top three rows, on different columns. */
export function placeJunk(grid: Grid, count: number, items: number, rng: Rng = Math.random): void {
  const cols = [...grid[0].keys()];
  for (let i = 0; i < count && cols.length; i++) {
    const c = cols.splice(Math.floor(rng() * cols.length), 1)[0];
    const r = Math.floor(rng() * 3);
    if ((grid[r][c]?.kind ?? 0) < 0) continue; // a parcel or a hole is already there
    grid[r][c] = newJunk(Math.floor(rng() * items));
  }
}

/**
 * The hint on a Noah's Ark level: the legal move that drops junk the furthest
 * (each cleared cell under a piece of junk drops it one row), or null if none moves any.
 */
export function junkMove(grid: Grid, locked: Locked = none): [Pos, Pos] | null {
  let best: [Pos, Pos] | null = null;
  let bestDrop = 0;
  const rows = grid.length, cols = grid[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const a: Pos = [r, c], b: Pos = [r + dr, c + dc];
        if (b[0] >= rows || b[1] >= cols || locked(...a) || locked(...b) || !isLegalSwap(grid, a, b)) continue;
        swap(grid, a, b);
        const cleared = new Set<number>();
        for (const run of findRuns(grid)) for (const [rr, cc] of run.cells) cleared.add(key(rr, cc));
        let drop = 0;
        for (let cc = 0; cc < cols; cc++) {
          let below = 0;
          for (let rr = rows - 1; rr >= 0; rr--) {
            if (isJunk(grid[rr][cc])) drop += below;
            if (cleared.has(key(rr, cc))) below++;
          }
        }
        swap(grid, a, b);
        if (drop > bestDrop) {
          bestDrop = drop;
          best = [a, b];
        }
      }
    }
  }
  return best;
}
