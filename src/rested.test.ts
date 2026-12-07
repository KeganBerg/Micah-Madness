import { describe, expect, it } from 'vitest';
import type { Goal } from './levels';
import { MAX_PCT, cleanRest, clearSome, headStart, restAfterLoss, washSome } from './rested';

const collect: Goal = { type: 'collect', kind: 0, count: 30 };
const mud: Goal = { type: 'mud' };
const score: Goal = { type: 'score', target: 5000 };
const boxes: Goal = { type: 'boxes' };

describe('restAfterLoss', () => {
  it('keeps half of the progress made', () => {
    expect(restAfterLoss([collect, mud], [30, 20], [15, 10])).toEqual([25, 25]);
  });
  it('never covers more than MAX_PCT of a goal', () => {
    expect(restAfterLoss([collect], [30], [0])).toEqual([MAX_PCT]);
  });
  it('gives nothing for score goals or parcels', () => {
    expect(restAfterLoss([score, boxes], [5000, 6], [0, 0])).toEqual([0, 0]);
  });
  it('never shrinks between tries', () => {
    expect(restAfterLoss([collect], [30], [30], [20])).toEqual([20]);
    expect(restAfterLoss([collect], [30], [3], [20])).toEqual([MAX_PCT]);
  });
  it('treats overshoot as the whole goal', () => {
    expect(restAfterLoss([collect], [30], [-5])).toEqual([MAX_PCT]);
  });
});

describe('headStart', () => {
  it('takes a share off and always leaves one to do', () => {
    expect(headStart(30, 40)).toBe(12);
    expect(headStart(2, 40)).toBe(0);
    expect(headStart(1, 40)).toBe(0);
    expect(headStart(3, 40)).toBe(1);
    expect(headStart(10, 999)).toBe(4);
  });
});

describe('cleanRest', () => {
  it('keeps sensible entries only', () => {
    expect(cleanRest({ 5: [20, 0], x: [10], 6: [0], 7: 'no', 8: [55, -3, 'a'] })).toEqual({ 5: [20, 0], 8: [MAX_PCT, 0, 0] });
    expect(cleanRest(null)).toEqual({});
    expect(cleanRest([1])).toEqual({});
  });
});

describe('board head starts', () => {
  it('washes mud one layer at a time', () => {
    const m = [
      [2, 0],
      [1, 0],
    ];
    expect(washSome(m, 2, () => 0)).toBe(2);
    expect(m.flat().reduce((a, b) => a + b)).toBe(1);
    expect(washSome(m, 5)).toBe(1);
  });
  it('clears on/off cells', () => {
    const l = [
      [true, false],
      [true, true],
    ];
    expect(clearSome(l, 2)).toBe(2);
    expect(l.flat().filter(Boolean).length).toBe(1);
    expect(clearSome(l, 9)).toBe(1);
  });
});
