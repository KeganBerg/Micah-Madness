import { describe, expect, it } from 'vitest';
import { AREAS, DECOR, areaOpen, clampSpot, isIndoors, museum, placeDecor, yardScene, yardTime } from './yard';
import { LEVELS } from './levels';
import { SNACKS } from './snacks';

describe("Micah's Yard", () => {
  it('has unique items that fit inside the scene', () => {
    expect(new Set(DECOR.map((d) => d.id)).size).toBe(DECOR.length);
    for (const d of DECOR) {
      expect(d.x).toBeGreaterThanOrEqual(0);
      expect(d.x + d.w).toBeLessThanOrEqual(360);
      expect(d.y + d.w * 0.9).toBeLessThanOrEqual(300);
    }
  });

  it('keeps stars worth earning: the whole yard costs most, but not all, of the stars on the map', () => {
    const total = DECOR.reduce((n, d) => n + d.cost, 0);
    const max = LEVELS.length * 3;
    expect(total).toBeGreaterThan(max * 0.5);
    expect(total).toBeLessThan(max * 0.8);
  });

  it('opens Yoshi’s Corner, the Garden and the Front Porch as you clear levels further along the map', () => {
    const [back, yoshi, garden, porch] = (['back', 'yoshi', 'garden', 'porch'] as const).map((id) => AREAS.find((a) => a.id === id)!);
    expect(areaOpen(back, {})).toBe(true);
    expect(areaOpen(yoshi, { 14: 3 })).toBe(false);
    expect(areaOpen(yoshi, { 15: 1 })).toBe(true);
    expect(areaOpen(garden, { 29: 3 })).toBe(false);
    expect(areaOpen(garden, { 30: 1 })).toBe(true);
    expect(areaOpen(porch, { 30: 3 })).toBe(false);
    expect(areaOpen(porch, { 60: 2 })).toBe(true);
    for (const a of AREAS) expect(DECOR.some((d) => d.area === a.id)).toBe(true);
  });

  it('has a cozy Living Room: indoors, warm at night, a tree only in Micah’s Winter', () => {
    const living = AREAS.find((a) => a.id === 'living')!;
    expect(areaOpen(living, { 9: 3 })).toBe(false);
    expect(areaOpen(living, { 10: 1 })).toBe(true);
    const mine = DECOR.filter((d) => d.area === 'living').map((d) => d.id);
    expect(mine).toEqual(expect.arrayContaining(['rug', 'bookshelf', 'ottoman', 'stove', 'floorlamp', 'plant', 'pile']));
    const night = yardScene(mine, 'm.png', { area: 'living', time: 'night', ate: [] });
    expect(night).toContain('data-id="pile"');
    expect(night).toContain('lr-lampglow');
    expect(night).toContain('stove-flames');
    expect(night).not.toContain('firefly');
    expect(night).not.toContain('yard-ark');
    expect(night).not.toContain('data-id="xmastree"');
    // The lamp is off by day and on after dark; the rug lies under everyone.
    expect(yardScene(mine, 'm.png', { area: 'living', time: 'day', ate: [] })).toContain('lamp-off');
    expect(night).not.toContain('lamp-off');
    expect(night).toMatch(/data-id="rug" data-bottom="104"/);
    const winter = yardScene(mine, 'm.png', { area: 'living', time: 'dusk', ate: [], snowy: true });
    expect(winter).toContain('data-id="xmastree"');
    expect(winter).toContain('lr-flake');
    expect(winter).not.toContain('xmas-lights');
    // Fall leaves stay outside.
    expect(yardScene(mine, 'm.png', { area: 'living', time: 'day', ate: [], season: 'fall' })).not.toContain('ground-bits');
  });

  it('has Grace’s Room: her bedroom, Micah’s bed by the window, lights glowing after dark', () => {
    const room = AREAS.find((a) => a.id === 'room')!;
    expect(room.name).toBe('Grace’s Room');
    expect(areaOpen(room, { 19: 3 })).toBe(false);
    expect(areaOpen(room, { 20: 1 })).toBe(true);
    expect(isIndoors('room')).toBe(true);
    const mine = DECOR.filter((d) => d.area === 'room').map((d) => d.id);
    expect(mine).toEqual(expect.arrayContaining(['dogbed', 'tvdresser', 'cornershelf', 'pinklamp', 'cart', 'monstera', 'desk', 'wicker']));
    // Every item id in the yard is unique.
    expect(new Set(DECOR.map((d) => d.id)).size).toBe(DECOR.length);
    const night = yardScene(mine, 'm.png', { area: 'room', time: 'night', ate: [] });
    expect(night).toContain('data-id="dogbed"');
    expect(night).toContain('gr-lampglow');
    expect(night).toContain('gr-neonglow');
    expect(night).not.toContain('lamp-off');
    expect(night).not.toContain('firefly');
    expect(night).not.toContain('yard-ark');
    const day = yardScene(mine, 'm.png', { area: 'room', time: 'day', ate: [], season: 'fall' });
    expect(day).toContain('lamp-off');
    expect(day).not.toContain('ground-bits');
    expect(yardScene(mine, 'm.png', { area: 'room', time: 'dusk', ate: [], snowy: true })).not.toContain('xmas-lights');
  });

  it('follows the clock: day, sunset, night', () => {
    const at = (h: number) => yardTime(new Date(2026, 10, 24, h, 30));
    expect(at(6)).toBe('night');
    expect(at(7)).toBe('day');
    expect(at(16)).toBe('day');
    expect(at(17)).toBe('dusk');
    expect(at(19)).toBe('dusk');
    expect(at(20)).toBe('night');
  });

  it('gives Yoshi her own things in her corner, with Grace’s house behind', () => {
    const mine = DECOR.filter((d) => d.area === 'yoshi').map((d) => d.id);
    expect(mine).toEqual(expect.arrayContaining(['hidey', 'hayrack', 'wheel', 'ledges', 'chews', 'blanket']));
    const corner = yardScene(mine, 'm.png', { area: 'yoshi', time: 'day', ate: [] });
    expect(corner).toContain('wheel-spin');
    expect(corner).toContain('data-id="blanket"');
    expect(corner).not.toContain('yard-ark');
    for (const t of ['day', 'dusk', 'night'] as const) expect(yardScene(mine, 'm.png', { area: 'yoshi', time: t, ate: [], snowy: true })).toContain('xmas-lights');
  });

  it('shows Noah’s Ark over the back fence only', () => {
    expect(yardScene([], 'm.png', { area: 'back', time: 'day', ate: [] })).toContain('yard-ark');
    expect(yardScene([], 'm.png', { area: 'garden', time: 'day', ate: [] })).not.toContain('yard-ark');
    expect(yardScene([], 'm.png', { area: 'back', time: 'night', ate: [] })).toContain('yard-taco');
    expect(yardScene([], 'm.png', { area: 'garden', time: 'day', ate: [] })).not.toContain('yard-taco');
  });

  it('puts what Micah ate on the shelf, with a ? for the rest', () => {
    const empty = museum([]);
    expect(empty.match(/>\?</g)?.length).toBe(Math.min(10, SNACKS.length));
    const two = museum(['sock', 'duck']);
    expect(two.match(/>\?</g)?.length).toBe(Math.min(10, SNACKS.length) - 2);
  });

  it('draws only the current part of the yard, and fireflies at night', () => {
    const all = DECOR.map((d) => d.id);
    const porch = yardScene(all, 'm.png', { area: 'porch', time: 'night', ate: [] });
    expect(porch).toContain('data-id="swing"');
    expect(porch).not.toContain('data-id="doghouse"');
    expect(porch).toContain('firefly');
    expect(yardScene(all, 'm.png', { area: 'porch', time: 'day', ate: [] })).not.toContain('firefly');
  });

  it('snows in winter: a snowman in the Backyard, snow on things, no fireflies', () => {
    const all = DECOR.map((d) => d.id);
    const winter = yardScene(all, 'm.png', { area: 'back', time: 'night', ate: [], snowy: true });
    expect(winter).toContain('data-id="snowman"');
    expect(winter).toContain('snow-cap');
    expect(winter).not.toContain('firefly');
    expect(winter).toContain('xmas-lights');
    // Off by day, on from sunset.
    const day = yardScene(all, 'm.png', { area: 'back', time: 'day', ate: [], snowy: true });
    expect(day).toContain('bulb off');
    expect(day).not.toContain('xmas-lights lit');
    expect(yardScene(all, 'm.png', { area: 'back', time: 'dusk', ate: [], snowy: true })).toContain('xmas-lights lit');
    expect(winter).toContain('bulb-glow');
    const summer = yardScene(all, 'm.png', { area: 'back', time: 'day', ate: [] });
    expect(summer).not.toContain('snowman');
    expect(summer).not.toContain('snow-cap');
    expect(summer).not.toContain('xmas-lights');
    expect(yardScene(all, 'm.png', { area: 'garden', time: 'day', ate: [], snowy: true })).not.toContain('snowman');
  });
});

describe('moving things around the yard', () => {
  it('draws moved things where the player put them, and the rest where they were', () => {
    const moved = placeDecor({ doghouse: [200, 150] });
    expect(moved.find((d) => d.id === 'doghouse')).toMatchObject({ x: 200, y: 150 });
    expect(moved.find((d) => d.id === 'tree')).toMatchObject({ x: 268, y: 24 });
    const html = yardScene(['doghouse'], 'm.png', { area: 'back', time: 'day', ate: [], layout: { doghouse: [200, 150] } });
    expect(html).toContain('translate(200 150) scale(1.1)');
    expect(html).toContain(`data-bottom="${150 + 110 * 0.9}"`);
  });

  it('keeps things inside the yard', () => {
    const dog = DECOR.find((d) => d.id === 'doghouse')!;
    expect(clampSpot(dog, -500, 900)).toEqual([Math.round(-dog.w * 0.2), Math.round(300 - dog.w * 0.9)]);
    expect(clampSpot(dog, 999, -99)).toEqual([Math.round(360 - dog.w * 0.8), Math.round(-dog.w * 0.1)]);
  });

  it('moves the porch lamp glow with the lamp', () => {
    const html = yardScene(['lamp'], 'm.png', { area: 'porch', time: 'night', ate: [], layout: { lamp: [200, 100] } });
    expect(html).toContain('class="porch-glow" cx="232.0" cy="119.8"');
  });
});
