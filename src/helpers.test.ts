import { describe, expect, it } from 'vitest';
import { createGrid, unkey } from './board';
import { CHARGE, addCharge, helperCells, helperTurn, helpersOpen } from './helpers';
import { play } from '../scripts/sim';
import { LEVELS } from './levels';

describe('level helpers', () => {
  it('friends join at levels 13 and 15', () => {
    expect(helpersOpen(12)).toEqual([]);
    expect(helpersOpen(13)).toEqual(['buttercup']);
    expect(helpersOpen(15)).toEqual(['buttercup', 'yoshi']);
  });
  it('take turns', () => {
    const open = helpersOpen(20);
    expect([0, 1, 2].map((n) => helperTurn(n, open))).toEqual(['buttercup', 'yoshi', 'buttercup']);
    expect(helperTurn(5, [])).toBeNull();
  });
  it('Buttercup hops a whole row, Yoshi bathes a round patch', () => {
    const g = createGrid(8, 8, Math.random, 5);
    const row = helperCells('buttercup', g, 3, 6).map(unkey);
    expect(row).toHaveLength(8);
    expect(row.every(([r]) => r === 3)).toBe(true);
    expect(helperCells('yoshi', g, 4, 4)).toHaveLength(13);
    expect(helperCells('yoshi', g, 0, 0)).toHaveLength(6); // clipped at the corner
  });
  it('the heart fills up to full and stops', () => {
    expect(addCharge(0, 40)).toBe(40);
    expect(addCharge(CHARGE - 5, 40)).toBe(CHARGE);
  });
  it('the bot still plays a level with helpers on', () => {
    const o = play({ ...LEVELS[19], moves: 150 }, true, true);
    expect(o.won).toBe(true);
  });
});
