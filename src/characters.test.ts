import { describe, expect, it } from 'vitest';
import { createGrid, isYoshi, key, newTile, newYoshi, placeHoles, type Grid } from './board';
import { muddyPaws, placeYoshi, surprisePieces, thiefArrives, thiefAt, thiefShooed, thiefSteals, yoshiAtBottom, yoshiHops, yoshiIn } from './characters';
import { LEVELS, isStagedId, isSurpriseId, isThiefId, isYoshiId } from './levels';

const seq = (vals: number[]) => {
  let i = 0;
  return () => vals[i++ % vals.length];
};
const plainGrid = (): Grid => Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => newTile((r * 3 + c) % 5)));

describe('Yoshi on the board', () => {
  it('starts in the top row and hops home from the bottom row', () => {
    const g = plainGrid();
    placeYoshi(g, 2, seq([0.1, 0.9]));
    expect(g[0].filter((t) => isYoshi(t)).length).toBe(2);
    expect(yoshiAtBottom(g)).toEqual([]);
    g[7][3] = newYoshi();
    expect(yoshiAtBottom(g)).toEqual([[7, 3]]);
  });

  it('counts the bottom of a shaped column as home', () => {
    const g = plainGrid();
    placeHoles(g, ['########', '########', '########', '########', '########', '########', '########', '###.####']);
    g[6][3] = newYoshi();
    expect(yoshiAtBottom(g)).toEqual([[6, 3]]);
  });

  it('hops down one row after a move, past holes, but not onto a locked piece', () => {
    const g = plainGrid();
    g[2][4] = newYoshi();
    expect(yoshiHops(g)).toEqual([[2, 4]]);
    expect(isYoshi(g[3][4])).toBe(true);
    expect(yoshiHops(g, (r, c) => r === 4 && c === 4)).toEqual([]);
    placeHoles(g, ['########', '########', '########', '########', '####.###', '########', '########', '########']);
    expect(yoshiHops(g)).toEqual([[3, 4]]);
    expect(isYoshi(g[5][4])).toBe(true);
  });

  it('a blast that catches her counts', () => {
    const g = plainGrid();
    g[3][3] = newYoshi();
    expect(yoshiIn(g, [key(3, 3), key(3, 4)])).toBe(1);
  });
});

describe('the squirrel thief', () => {
  it('sits on a wanted piece in the top half', () => {
    const g = plainGrid();
    const p = thiefArrives(g, [2])!;
    expect(p[0]).toBeLessThan(4);
    expect(g[p[0]][p[1]]!.kind).toBe(2);
    expect(thiefAt(g)).toEqual(p);
  });

  it('is shooed by a match on her piece or right beside it, not diagonally', () => {
    expect(thiefShooed([3, 3], new Set([key(3, 4)]))).toBe(true);
    expect(thiefShooed([3, 3], new Set([key(3, 3)]))).toBe(true);
    expect(thiefShooed([3, 3], new Set([key(4, 4)]))).toBe(false);
    expect(thiefShooed(null, new Set([key(3, 3)]))).toBe(false);
  });

  it('steals her piece and hops next door', () => {
    const g = plainGrid();
    g[3][3]!.thief = true;
    const kind = g[3][3]!.kind;
    const { kind: got, to } = thiefSteals(g, [3, 3], []);
    expect(got).toBe(kind);
    expect(g[3][3]).toBeNull();
    expect(to).not.toBeNull();
    expect(g[to![0]][to![1]]!.thief).toBe(true);
  });
});

describe('surprises', () => {
  it('treats make two Zoomies, bark one Big Bark, micah one Micah piece', () => {
    const g = createGrid(8, 8);
    expect(surprisePieces(g, 'treats').length).toBe(2);
    expect(g.flat().filter((t) => t!.special === 'zoomRow' || t!.special === 'zoomCol').length).toBe(2);
    surprisePieces(g, 'bark');
    expect(g.flat().filter((t) => t!.special === 'bark').length).toBe(1);
    surprisePieces(g, 'micah');
    expect(g.flat().filter((t) => t!.special === 'micah').length).toBe(1);
  });

  it('muddy paws never lands under leaves', () => {
    const g = createGrid(8, 8);
    const mud = Array.from({ length: 8 }, () => Array(8).fill(0));
    const cells = muddyPaws(g, mud, (r) => r < 7, 3);
    expect(cells.length).toBe(3);
    expect(cells.every(([r]) => r === 7)).toBe(true);
  });
});

describe('which levels get the new variety', () => {
  it('Yoshi levels have no junk and two goals; thief levels have something to steal', () => {
    for (const lv of LEVELS) {
      if (isYoshiId(lv.id) || isThiefId(lv.id) || isStagedId(lv.id)) expect(lv.goals.length).toBeLessThanOrEqual(3);
      if (isYoshiId(lv.id)) {
        expect(lv.goals[0].type).toBe('yoshi');
        expect(lv.goals.length).toBeLessThanOrEqual(2);
        expect(lv.junk).toBeUndefined();
      }
      if (isThiefId(lv.id)) {
        expect(lv.goals[0].type).toBe('thief');
        expect(lv.goals.some((g) => g.type === 'collect')).toBe(true);
      }
    }
  });

  it('two-part levels have a second board, and surprises skip bosses', () => {
    const staged = LEVELS.filter((l) => l.stage2);
    expect(staged.length).toBeGreaterThan(15);
    for (const lv of staged) {
      expect(isStagedId(lv.id)).toBe(true);
      expect(lv.stage2!.goals.length).toBeGreaterThan(0);
      expect(lv.goals.length).toBeLessThanOrEqual(2);
    }
    for (const lv of LEVELS) if (lv.surprise) expect(isSurpriseId(lv.id) && !lv.boss).toBe(true);
  });
});
