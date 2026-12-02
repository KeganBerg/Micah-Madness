import { describe, expect, it } from 'vitest';
import { seasonPreview, yardSeason } from './season';
import { DECOR, yardScene } from './yard';
import { captionsFor } from './photo';

const day = (m: number, d: number) => new Date(2027, m - 1, d, 12);

describe('yard seasons', () => {
  it('follows the real date', () => {
    expect(yardSeason(day(3, 1))).toBe('spring');
    expect(yardSeason(day(5, 31))).toBe('spring');
    expect(yardSeason(day(7, 4))).toBe('summer');
    expect(yardSeason(day(9, 1))).toBe('fall');
    expect(yardSeason(day(11, 30))).toBe('fall');
    expect(yardSeason(day(12, 1))).toBe('winter');
    expect(yardSeason(day(1, 6))).toBe('winter');
    expect(yardSeason(day(1, 7))).toBe('summer');
  });

  it('previews from the address', () => {
    expect(seasonPreview('?fall')).toBe('fall');
    expect(seasonPreview('?spring&yardtime=dusk')).toBe('spring');
    expect(seasonPreview('')).toBeNull();
    expect(yardSeason(day(12, 10), 'spring')).toBe('spring');
  });

  it('draws a leaf pile in fall and tulips in spring, only in the Backyard', () => {
    const all = DECOR.map((d) => d.id);
    const fall = yardScene(all, 'm.png', { area: 'back', time: 'day', ate: [], season: 'fall' });
    expect(fall).toContain('data-id="leafpile"');
    expect(fall).toContain('ground-bits');
    expect(fall).not.toContain('snowman');
    // The Ark and the taco sign are there in every season.
    expect(fall).toContain('yard-ark');
    expect(fall).toContain('yard-taco');
    const spring = yardScene(all, 'm.png', { area: 'back', time: 'night', ate: [], season: 'spring' });
    expect(spring).toContain('data-id="tulips"');
    expect(spring).not.toContain('leafpile');
    expect(yardScene(all, 'm.png', { area: 'garden', time: 'day', ate: [], season: 'fall' })).not.toContain('leafpile');
    // Snow wins over the season, and summer is plain.
    expect(yardScene(all, 'm.png', { area: 'back', time: 'day', ate: [], season: 'fall', snowy: true })).not.toContain('leafpile');
    const summer = yardScene(all, 'm.png', { area: 'back', time: 'day', ate: [] });
    expect(summer).not.toContain('ground-bits');
    expect(summer).not.toContain('tulips');
  });

  it('suggests a seasonal caption', () => {
    expect(captionsFor({ area: 'back', areaName: 'Backyard', snowy: false, season: 'fall', date: day(10, 1) })).toContain('Leaf day!');
    expect(captionsFor({ area: 'back', areaName: 'Backyard', snowy: false, season: 'spring', date: day(4, 1) })).toContain('Spring sniffs');
  });
});
