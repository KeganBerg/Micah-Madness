import { describe, expect, it } from 'vitest';
import { CARE_PAY, careLine, careOpen, careToday, doCare } from './care';
import { freshSave, mergeSaves, migrate } from './save';

const day = (d: number, h = 21) => new Date(2026, 11, d, h);

describe('care moments', () => {
  it('pays once per moment per day, never takes anything away', () => {
    const s = freshSave();
    const b = s.biscuits;
    expect(doCare(s, 'water', 'day', day(7, 10))).toBe(CARE_PAY);
    expect(doCare(s, 'water', 'day', day(7, 11))).toBe(0);
    expect(doCare(s, 'brush', 'day', day(7, 11))).toBe(CARE_PAY);
    expect(s.biscuits).toBe(b + 2 * CARE_PAY);
    expect(careToday(s, day(7))).toEqual(['water', 'brush']);
    // A new day starts fresh; skipping days costs nothing.
    expect(careToday(s, day(10))).toEqual([]);
    expect(doCare(s, 'water', 'day', day(10, 9))).toBe(CARE_PAY);
    expect(s.tally.cares).toBe(4);
  });

  it('tuck-in is only after sunset', () => {
    const s = freshSave();
    expect(careOpen('tuck', 'day')).toBe(false);
    expect(doCare(s, 'tuck', 'day', day(7, 12))).toBe(0);
    expect(s.tally.cares ?? 0).toBe(0);
    expect(doCare(s, 'tuck', 'dusk', day(7, 18))).toBe(CARE_PAY);
    expect(doCare(s, 'tuck', 'night', day(7, 22))).toBe(0);
  });

  it('keeps short lines', () => {
    expect(careLine('water', 5, 0)).toBe('Fresh water!');
    for (let n = 0; n < 6; n++) expect(careLine('brush', 0, n).length).toBeLessThan(24);
  });

  it('survives migrate and merges across devices', () => {
    const s = freshSave();
    doCare(s, 'water', 'day', day(7, 10));
    const back = migrate(JSON.parse(JSON.stringify(s)));
    expect(back.care).toEqual(s.care);
    expect(migrate({ ...s, care: 'junk' }).care).toEqual({ day: '', done: [] });
    const other = freshSave();
    doCare(other, 'brush', 'day', day(7, 10));
    expect(mergeSaves(s, other).care.done.sort()).toEqual(['brush', 'water']);
    const later = freshSave();
    doCare(later, 'tuck', 'night', day(8, 22));
    expect(mergeSaves(s, later).care).toEqual({ day: '2026-12-08', done: ['tuck'] });
  });
});
