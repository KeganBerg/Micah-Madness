import { describe, expect, test } from 'vitest';
import { freshSave } from './save';
import { POOL } from './puzzle-pool';
import { DAILY_ID, ENDLESS_BASE, RATES, claimDailyWalk, claimStage, dailyLevel, dailyStreak, endWalk, endlessLevel, makePuzzle, stageRate, startWalk } from './puzzles';

const cells = (rows?: string[]) => {
  const out: number[] = [];
  rows?.forEach((row, r) => [...row].forEach((ch, c) => ch !== '.' && out.push(r * 8 + c)));
  return out;
};

describe('generated puzzles', () => {
  test('the same seed always builds the same puzzle', () => {
    expect(makePuzzle(42)).toEqual(makePuzzle(42));
  });

  test('every pooled puzzle is well formed', () => {
    for (const [seed, moves, stars] of POOL) {
      const lv = makePuzzle(seed);
      expect(lv.goals.length, `seed ${seed}`).toBeGreaterThan(0);
      expect(lv.goals.length, `seed ${seed}`).toBeLessThanOrEqual(3);
      for (const m of moves) expect(m >= 18 && m <= 45, `seed ${seed} moves`).toBe(true);
      // Easier rates never get fewer moves than harder ones.
      for (let i = 1; i < moves.length; i++) expect(moves[i]).toBeLessThanOrEqual(moves[i - 1]);
      expect(stars[0] < stars[1] && stars[1] < stars[2], `seed ${seed} stars`).toBe(true);
      // Obstacles never stack on one cell, and a cut-out board keeps them all.
      const used = [lv.mud, lv.yarn, lv.leaves, lv.bubbles, lv.boxes, lv.burrs].flatMap(cells);
      expect(new Set(used).size, `seed ${seed} overlap`).toBe(used.length);
      if (lv.shape) for (const k of used) expect(lv.shape[Math.floor(k / 8)][k % 8], `seed ${seed} shape`).toBe('#');
      // Every layer has its goal, and every goal its layer.
      for (const k of ['mud', 'yarn', 'leaves', 'bubbles', 'boxes', 'burrs'] as const) {
        expect(!!lv[k], `seed ${seed} ${k}`).toBe(lv.goals.some((g) => g.type === k));
      }
      expect(!!lv.junk).toBe(lv.goals.some((g) => g.type === 'junk'));
      expect(!!lv.boss).toBe(lv.goals.some((g) => g.type === 'boss'));
      expect(!!lv.merge).toBe(lv.goals.some((g) => g.type === 'merge'));
      if (lv.boss) {
        const [r, c] = lv.boss.at;
        for (const k of [r * 8 + c, r * 8 + c + 1, (r + 1) * 8 + c, (r + 1) * 8 + c + 1]) expect(used.includes(k)).toBe(false);
      }
      const kinds = lv.goals.flatMap((g) => (g.type === 'collect' || g.type === 'merge' ? [g.kind] : []));
      expect(new Set(kinds).size).toBe(kinds.length);
    }
  });

  test('the pool is big enough that the Daily Walk rarely repeats', () => {
    expect(POOL.length).toBeGreaterThanOrEqual(300);
    expect(RATES.length).toBe(5);
  });
});

describe('Daily Walk', () => {
  test('is the same all day and different the next day', () => {
    const a = dailyLevel(new Date(2026, 11, 2, 8));
    expect(dailyLevel(new Date(2026, 11, 2, 23))).toEqual(a);
    expect(a.id).toBe(DAILY_ID);
    const week = Array.from({ length: 30 }, (_, i) => JSON.stringify(dailyLevel(new Date(2026, 11, 2 + i))));
    expect(new Set(week).size).toBe(30);
  });

  test('pays once a day and keeps a streak of days in a row', () => {
    const s = freshSave();
    const b = s.biscuits;
    expect(claimDailyWalk(s, new Date(2026, 11, 1))).toEqual({ biscuits: 40, streak: 1 });
    expect(claimDailyWalk(s, new Date(2026, 11, 1, 20))).toBeNull();
    expect(claimDailyWalk(s, new Date(2026, 11, 2))?.streak).toBe(2);
    expect(s.biscuits).toBe(b + 80);
    expect(s.tally.dailies).toBe(2);
    // A missed day lapses the streak.
    expect(dailyStreak(s, new Date(2026, 11, 4))).toBe(0);
    expect(claimDailyWalk(s, new Date(2026, 11, 4))?.streak).toBe(1);
  });
});

describe('Endless Walk', () => {
  test('a walk is the same puzzles in the same order, and gets harder', () => {
    expect(endlessLevel(7, 3)).toEqual(endlessLevel(7, 3));
    expect(endlessLevel(7, 3).id).toBe(ENDLESS_BASE + 3);
    for (let n = 1; n < 30; n++) expect(stageRate(n + 1)).toBeLessThanOrEqual(stageRate(n));
    expect(stageRate(1)).toBeGreaterThan(stageRate(20));
  });

  test('stages pay, move the walk on and keep the best; running out ends it', () => {
    const s = freshSave();
    startWalk(s, 99);
    expect(s.walks).toMatchObject({ stage: 1, seed: 99 });
    expect(claimStage(s, 1)).toEqual({ biscuits: 10, best: true });
    expect(claimStage(s, 2).best).toBe(true);
    expect(s.walks).toMatchObject({ stage: 3, best: 2 });
    endWalk(s);
    expect(s.walks).toMatchObject({ stage: 0, best: 2 });
    startWalk(s, 5);
    expect(claimStage(s, 1).best).toBe(false);
    expect(s.tally.endless).toBe(2);
  });
});
