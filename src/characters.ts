// Characters on the board, inside match levels. Pure logic, no DOM, so scripts/sim.ts can use it too.
//
// Yoshi (goal 'yoshi'): she sits on the board like a piece and falls as pieces clear under her.
// When she reaches the bottom row she hops home to her hidey. A blast that catches her sends
// her home too. A new Yoshi drops in at the top until the goal is done.
//
// The squirrel thief (goal 'thief'): she sits on a piece, so it can't be swapped. A match on her
// piece or right beside it shoos her off (and another one comes). Every STEAL_EVERY moves she isn't
// shooed she pockets her piece, which puts one back on a collect goal for that kind, and hops on.
import { MICAH_KIND, YOSHI_KIND, bottomRow, newTile, isFixed, isYoshi, key, newYoshi, unkey, type Drop, type Grid, type Pos, type Rng, type Tile } from './board';

/** Moves a squirrel sits still before she steals. */
export const STEAL_EVERY = 2;

/** Yoshi in the bottom row, ready to hop home. */
export function yoshiAtBottom(grid: Grid): Pos[] {
  const out: Pos[] = [];
  for (let c = 0; c < grid[0].length; c++) {
    const r = bottomRow(grid, c);
    if (r >= 0 && isYoshi(grid[r][c])) out.push([r, c]);
  }
  return out;
}

/** How many of the cleared cells held Yoshi (a blast bounces her home). */
export function yoshiIn(grid: Grid, cleared: Iterable<number>): number {
  let n = 0;
  for (const k of cleared) {
    const [r, c] = unkey(k);
    if (isYoshi(grid[r][c])) n++;
  }
  return n;
}

export const yoshiCount = (grid: Grid): number => grid.reduce((n, row) => n + row.filter((t) => isYoshi(t)).length, 0);

/**
 * A fresh Yoshi drops in: turns a freshly fallen piece into Yoshi until `want` are on the board.
 * She lands as high as she can, so there's a long way to bring her down.
 */
export function dropYoshi(grid: Grid, drops: Drop[], want: number, rng: Rng = Math.random): Tile[] {
  const fresh = drops.filter((d) => d.from[0] < 0 && d.tile.special === 'none' && d.to[0] < bottomRow(grid, d.to[1]) - 2);
  const out: Tile[] = [];
  let have = yoshiCount(grid);
  while (have < want && fresh.length) {
    const high = Math.min(...fresh.map((d) => d.to[0]));
    const top = fresh.filter((d) => d.to[0] === high);
    const d = top[Math.floor(rng() * top.length)];
    fresh.splice(fresh.indexOf(d), 1);
    d.tile.kind = YOSHI_KIND;
    out.push(d.tile);
    have++;
  }
  return out;
}

/** Put Yoshi on a new board: in the top row, away from the edges, in different columns. */
export function placeYoshi(grid: Grid, count: number, rng: Rng = Math.random): void {
  const cols = [1, 2, 3, 4, 5, 6].filter((c) => c < grid[0].length);
  for (let i = 0; i < count && cols.length; i++) {
    const c = cols.splice(Math.floor(rng() * cols.length), 1)[0];
    let r = 0;
    while (r < grid.length && isFixed(grid[r][c])) r++;
    if (r >= bottomRow(grid, c) - 2 || (grid[r][c]?.kind ?? 0) < 0) continue;
    grid[r][c] = newYoshi();
  }
}

/**
 * Yoshi can't sit still: every other move she hops down one row, swapping with the plain piece under her.
 * Returns the cells she hopped from (none if nothing below can move).
 */
export function yoshiHops(grid: Grid, locked: (r: number, c: number) => boolean = () => false): Pos[] {
  const out: Pos[] = [];
  for (let r = grid.length - 2; r >= 0; r--)
    for (let c = 0; c < grid[r].length; c++) {
      if (!isYoshi(grid[r][c]) || r >= bottomRow(grid, c)) continue;
      // The next row of the board below her (past any holes or the boss).
      let rr = r + 1;
      while (rr < grid.length && isFixed(grid[rr][c])) rr++;
      const below = grid[rr]?.[c];
      if (!below || below.kind < 0 || locked(rr, c)) continue;
      grid[rr][c] = grid[r][c];
      grid[r][c] = below;
      out.push([r, c]);
    }
  return out;
}

/** Where the squirrel is (her piece), or null. */
export function thiefAt(grid: Grid): Pos | null {
  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[r].length; c++) if (grid[r][c]?.thief) return [r, c];
  return null;
}

/** A match on her piece or right beside it shoos her. */
export function thiefShooed(at: Pos | null, cleared: Set<number>): boolean {
  if (!at) return false;
  const [r, c] = at;
  return [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dr, dc]) => cleared.has(key(r + dr, c + dc)));
}

const plain = (t: Tile | null | undefined): t is Tile => !!t && t.kind >= 0 && t.special === 'none' && !t.thief && (t.tier ?? 1) === 1;

/** A new squirrel scampers on: onto a plain piece in the top half, preferring kinds you still need. */
export function thiefArrives(grid: Grid, wanted: number[], blocked: (r: number, c: number) => boolean = () => false, rng: Rng = Math.random): Pos | null {
  const spots: Pos[] = [];
  const rows = Math.max(1, Math.floor(grid.length / 2));
  for (let r = 0; r < rows; r++) for (let c = 0; c < grid[r].length; c++) if (plain(grid[r][c]) && !blocked(r, c)) spots.push([r, c]);
  if (!spots.length) return null;
  const good = spots.filter(([r, c]) => wanted.includes(grid[r][c]!.kind));
  const pool = good.length ? good : spots;
  const p = pool[Math.floor(rng() * pool.length)];
  grid[p[0]][p[1]]!.thief = true;
  return p;
}

/**
 * She pockets her piece (the cell empties, ready to refill) and hops onto a plain piece next door,
 * preferring kinds you still need. Returns the kind she stole and where she went (null if she's boxed in and leaves).
 */
export function thiefSteals(grid: Grid, at: Pos, wanted: number[], blocked: (r: number, c: number) => boolean = () => false, rng: Rng = Math.random): { kind: number; to: Pos | null } {
  const [r, c] = at;
  const kind = grid[r][c]!.kind;
  grid[r][c] = null;
  const next: Pos[] = [];
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const rr = r + dr, cc = c + dc;
    if (rr >= 0 && cc >= 0 && rr < grid.length && cc < grid[0].length && plain(grid[rr][cc]) && !blocked(rr, cc)) next.push([rr, cc]);
  }
  if (!next.length) return { kind, to: null };
  const good = next.filter(([rr, cc]) => wanted.includes(grid[rr][cc]!.kind));
  const pool = good.length ? good : next;
  const to = pool[Math.floor(rng() * pool.length)];
  grid[to[0]][to[1]]!.thief = true;
  return { kind, to };
}

// ───────────────────────────── Mid-level surprises ─────────────────────────────

/** Treats (two Zoomies), a Big Bark or a Micah piece pop up on plain pieces. Returns where. */
export function surprisePieces(grid: Grid, kind: 'treats' | 'bark' | 'micah', blocked: (r: number, c: number) => boolean = () => false, rng: Rng = Math.random): Pos[] {
  const spots: Pos[] = [];
  grid.forEach((row, r) => row.forEach((t, c) => plain(t) && !blocked(r, c) && spots.push([r, c])));
  const out: Pos[] = [];
  for (let i = 0; i < (kind === 'treats' ? 2 : 1) && spots.length; i++) {
    const p = spots.splice(Math.floor(rng() * spots.length), 1)[0];
    const t = grid[p[0]][p[1]]!;
    if (kind === 'micah') grid[p[0]][p[1]] = newTile(MICAH_KIND, 'micah');
    else t.special = kind === 'bark' ? 'bark' : i % 2 ? 'zoomCol' : 'zoomRow';
    out.push(p);
  }
  return out;
}

/** Muddy paws: Micah tracks mud onto `n` clean cells (never under leaves, which must not sit on mud). */
export function muddyPaws(grid: Grid, mud: number[][], blocked: (r: number, c: number) => boolean = () => false, n = 3, rng: Rng = Math.random): Pos[] {
  const spots: Pos[] = [];
  grid.forEach((row, r) => row.forEach((t, c) => !isFixed(t) && !mud[r][c] && !blocked(r, c) && spots.push([r, c])));
  const out: Pos[] = [];
  for (let i = 0; i < n && spots.length; i++) {
    const p = spots.splice(Math.floor(rng() * spots.length), 1)[0];
    mud[p[0]][p[1]] = 1;
    out.push(p);
  }
  return out;
}
