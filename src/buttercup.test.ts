import { describe, expect, it } from 'vitest';
import { bunnyGarden, sceneryHTML } from './scenery';
import { ZONES, LEVELS } from './levels';
import { BADGES } from './badges';
import { AREAS, yardScene } from './yard';
import { BUTTERCUP_LINES, BUTTERCUP_YARD } from './buttercup';

const spacing = 112, top = 120, height = top + LEVELS.length * spacing + 140;
const nodePos = (i: number) => ({ x: 180 + Math.sin(i * 0.95) * 105, y: height - 110 - i * spacing });
const bands = ZONES.map((_, zi) => ({
  top: zi === ZONES.length - 1 ? 0 : nodePos(zi * 5 + 4).y - spacing / 2,
  bottom: zi === 0 ? height : nodePos(zi * 5).y + spacing / 2,
}));

describe('Buttercup the bunny', () => {
  it('hops about every part of the yard, even before anything is built', () => {
    for (const a of AREAS) expect(yardScene([], 'm.png', { area: a.id, time: 'day', ate: [] })).toContain('aria-label="Buttercup the bunny"');
  });

  for (const w of [320, 360, 390, 430]) {
    it(`has her garden in the Backyard and Home Sweet Home, and sits in Cherry Blossom Park (width ${w})`, () => {
      const nodes = LEVELS.map((_, i) => { const p = nodePos(i); return { x: (p.x * w) / 360, y: p.y }; });
      const html = sceneryHTML({ width: w, height, bands, banners: [], nodes });
      const layers = html.split('<svg class="zone-layer"').slice(1);
      const zonesWith = (s: string) => layers.filter((l) => l.includes(s)).map((l) => Number(l.match(/data-zone="(\d+)"/)![1])).sort((a, b) => a - b);
      const home = ZONES.findIndex((z) => z.name === 'Home Sweet Home');
      const park = ZONES.findIndex((z) => z.name === 'Cherry Blossom Park');
      expect(zonesWith('data-poke="garden"')).toEqual([0, home]);
      expect(zonesWith('Grace’s favourite bunny')).toContain(park);
    });
  }

  it('has a collar tag for visiting her', () => {
    const b = BADGES.find((x) => x.id === 'buttercup')!;
    expect(b.progress({ tally: { buttercup: 4 } } as never)).toEqual([4, 10]);
  });

  it('keeps her lines short and sweet', () => {
    for (const l of [...BUTTERCUP_LINES, ...BUTTERCUP_YARD, ...bunnyGarden().say!]) expect(l.split(' ').length).toBeLessThanOrEqual(8);
  });
});
