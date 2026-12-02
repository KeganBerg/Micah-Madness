import { describe, expect, it } from 'vitest';
import { openAdvent } from './advent';
import { COSTUMES } from './costumes';
import { ADVENT_STAR, NEW_YEAR_HAT, adventOpened, claimWrapUp, newYearNight, wrapSeason, wrapUpDue } from './newyear';
import { freshSave, mergeSaves } from './save';
import { yardScene } from './yard';

const at = (y: number, m: number, d: number, h = 10) => new Date(y, m, d, h);

describe("New Year's wrap-up", () => {
  it('has fireworks on 31 December and 1 January only', () => {
    expect(newYearNight(at(2026, 11, 30))).toBe(false);
    expect(newYearNight(at(2026, 11, 31))).toBe(true);
    expect(newYearNight(at(2027, 0, 1))).toBe(true);
    expect(newYearNight(at(2027, 0, 2))).toBe(false);
    expect(newYearNight(at(2026, 11, 2), true)).toBe(true);
  });

  it('belongs to the winter that just ended, from New Year’s Eve until the next one', () => {
    expect(wrapSeason(at(2026, 11, 31))).toBe(2026);
    expect(wrapSeason(at(2027, 0, 1))).toBe(2026);
    expect(wrapSeason(at(2027, 5, 1))).toBe(2026);
    expect(wrapSeason(at(2027, 11, 30))).toBe(2026);
  });

  it('waits for New Year’s Eve and skips players who sat the winter out', () => {
    const s = freshSave();
    expect(wrapUpDue(s, at(2027, 0, 1))).toBeNull();
    openAdvent(s, at(2026, 11, 3));
    expect(wrapUpDue(s, at(2026, 11, 30))).toBeNull(); // still the 2025 winter's wrap-up, which this player missed
    expect(wrapUpDue(s, at(2026, 11, 31))?.opened).toBe(1);
  });

  it('shows on the next visit if they missed New Year’s, and only once', () => {
    const s = freshSave();
    openAdvent(s, at(2026, 11, 1));
    openAdvent(s, at(2026, 11, 2));
    s.winter = { season: 2026, won: [1, 2, 3] };
    const w = wrapUpDue(s, at(2027, 1, 14))!;
    expect(w).toMatchObject({ season: 2026, opened: 2, won: 3, biscuits: 10, star: false });
    const before = s.biscuits;
    expect(claimWrapUp(s, w)).toEqual({ hat: true, star: false });
    expect(s.biscuits).toBe(before + 10);
    expect(s.wardrobe).toContain(NEW_YEAR_HAT);
    expect(s.wardrobe).not.toContain(ADVENT_STAR);
    expect(wrapUpDue(s, at(2027, 1, 15))).toBeNull();
    expect(claimWrapUp(s, w)).toBeNull();
    // Seen on one device, not shown again on another after a cloud merge.
    expect(wrapUpDue(mergeSaves(freshSave(), s), at(2027, 2, 1))).toBeNull();
  });

  it('gives the Tree Topper for opening all 24 presents', () => {
    const s = freshSave();
    for (let d = 1; d <= 24; d++) openAdvent(s, at(2026, 11, d));
    expect(adventOpened(s, 2026)).toBe(24);
    expect(adventOpened(s, 2025)).toBe(0);
    const w = wrapUpDue(s, at(2026, 11, 31, 23))!;
    expect(w.star).toBe(true);
    expect(w.biscuits).toBe(120);
    expect(claimWrapUp(s, w)).toEqual({ hat: true, star: true });
    expect(s.wardrobe).toContain(ADVENT_STAR);
  });

  it('has both outfits in the Closet', () => {
    expect(COSTUMES.find((c) => c.id === NEW_YEAR_HAT)?.front).toBeTruthy();
    expect(COSTUMES.find((c) => c.id === ADVENT_STAR)?.front).toBeTruthy();
  });

  it('draws fireworks after dark only, and not over the porch house', () => {
    const o = { ate: [], snowy: true, fireworks: true };
    expect(yardScene([], '', { ...o, area: 'back', time: 'night' })).toContain('class="fireworks"');
    expect(yardScene([], '', { ...o, area: 'garden', time: 'dusk' })).toContain('class="fireworks"');
    expect(yardScene([], '', { ...o, area: 'back', time: 'day' })).not.toContain('class="fireworks"');
    expect(yardScene([], '', { ...o, area: 'porch', time: 'night' })).not.toContain('class="fireworks"');
    expect(yardScene([], '', { ...o, area: 'back', time: 'night', fireworks: false })).not.toContain('class="fireworks"');
  });
});
