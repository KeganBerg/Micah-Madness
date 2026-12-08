import { describe, expect, it } from 'vitest';
import { sceneryHTML } from './scenery';
import { applyTime } from './nightlight';
import { ZONES, LEVELS } from './levels';

// Same map geometry as showMap() in main.ts.
const spacing = 112, top = 120, height = top + LEVELS.length * spacing + 140;
const nodePos = (i: number) => ({ x: 180 + Math.sin(i * 0.95) * 105, y: height - 110 - i * spacing });
const bands = ZONES.map((_, zi) => ({
  top: zi === ZONES.length - 1 ? 0 : nodePos(zi * 5 + 4).y - spacing / 2,
  bottom: zi === 0 ? height : nodePos(zi * 5).y + spacing / 2,
}));

describe('warm night lighting', () => {
  const w = 390;
  const nodes = LEVELS.map((_, i) => { const p = nodePos(i); return { x: (p.x * w) / 360, y: p.y }; });
  const html = sceneryHTML({ width: w, height, bands, banners: [], nodes });
  const layers = html.split('<svg class="zone-layer"').slice(1);

  it('gives every area a night tint, drawn after its props so it dims them', () => {
    for (const layer of layers) {
      const tint = layer.indexOf('class="nite-tint"');
      expect(tint).toBeGreaterThan(0);
      expect(layer.lastIndexOf('class="p"')).toBeLessThan(tint);
    }
  });

  it('lights windows and lamps across the map, with the warm glow defined once', () => {
    expect(html.match(/id="warm-pool"/g)?.length).toBe(1);
    const lit = layers.filter((l) => /class="nite-light"><g transform/.test(l)).length;
    expect(lit).toBeGreaterThan(ZONES.length / 3);
    // Lights never take taps away from the props underneath.
    expect(html).not.toMatch(/nite-light"[^>]*data-poke/);
  });

  it('only sets the time attribute when it changes', () => {
    const el = { dataset: {} as Record<string, string> } as unknown as HTMLElement;
    applyTime('night', el);
    expect(el.dataset.time).toBe('night');
    applyTime('day', el);
    expect(el.dataset.time).toBe('day');
  });
});
