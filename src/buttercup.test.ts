import { describe, expect, it } from 'vitest';
import { sceneryHTML } from './scenery';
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

  for (const w of [320, 390, 430]) {
    it(`shows up on the map in the Backyard (width ${w})`, () => {
      const nodes = LEVELS.map((_, i) => { const p = nodePos(i); return { x: (p.x * w) / 360, y: p.y }; });
      const html = sceneryHTML({ width: w, height, bands, banners: [], nodes });
      const layers = html.split('<svg class="zone-layer"').slice(1);
      const withBunny = layers.filter((l) => l.includes('Grace’s favourite bunny')).map((l) => Number(l.match(/data-zone="(\d+)"/)![1]));
      expect(withBunny).toContain(0);
    });
  }

  it('has a collar tag for visiting her', () => {
    const b = BADGES.find((x) => x.id === 'buttercup')!;
    expect(b.progress({ tally: { buttercup: 4 } } as never)).toEqual([4, 10]);
  });

  it('keeps her lines short and sweet', () => {
    for (const l of [...BUTTERCUP_LINES, ...BUTTERCUP_YARD]) expect(l.split(' ').length).toBeLessThanOrEqual(8);
  });
});
