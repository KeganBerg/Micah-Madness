import { describe, expect, it } from 'vitest';
import { CHASE_BONUS, MAX_BOOPS, chaseText, finishChase, squirrelPay } from './squirrel';
import { BADGES, awardBadges } from './badges';
import { freshSave, mergeSaves } from './save';

describe('fence squirrel chase', () => {
  it('pays a biscuit a boop, plus a bonus for chasing it off', () => {
    expect(squirrelPay(0)).toBe(0);
    expect(squirrelPay(3)).toBe(3);
    expect(squirrelPay(MAX_BOOPS)).toBe(MAX_BOOPS + CHASE_BONUS);
    expect(squirrelPay(99)).toBe(MAX_BOOPS + CHASE_BONUS);
  });

  it('a chase with no boops pays and counts nothing', () => {
    const s = freshSave();
    const before = s.biscuits;
    expect(finishChase(s, 0)).toBe(0);
    expect(s.biscuits).toBe(before);
    expect(s.tally.squirrels).toBeUndefined();
  });

  it('counts chases, keeps the best, and earns Squirrel Patrol at 10', () => {
    const s = freshSave();
    const before = s.biscuits;
    finishChase(s, 5);
    finishChase(s, 2);
    expect(s.biscuits).toBe(before + 7);
    expect(s.tally.squirrels).toBe(2);
    expect(s.tally.squirrelBest).toBe(5);
    for (let i = 0; i < 8; i++) finishChase(s, 1);
    expect(awardBadges(s).map((b) => b.id)).toContain('squirrel');
    expect(BADGES.find((b) => b.id === 'squirrel')).toBeTruthy();
  });

  it('cloud merge keeps the higher counts', () => {
    const a = freshSave();
    const b = freshSave();
    finishChase(a, 6);
    finishChase(b, 2);
    finishChase(b, 2);
    const m = mergeSaves(a, b);
    expect(m.tally.squirrels).toBe(2);
    expect(m.tally.squirrelBest).toBe(6);
  });

  it('keeps toasts short', () => {
    expect(chaseText(0)).toBe('It got away!');
    expect(chaseText(1)).toBe('1 boop! +1');
    expect(chaseText(MAX_BOOPS)).toBe(`Chased it off! +${MAX_BOOPS + CHASE_BONUS}`);
    for (let i = 0; i <= MAX_BOOPS; i++) expect(chaseText(i).split(' ').length).toBeLessThanOrEqual(8);
  });
});
