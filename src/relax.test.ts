import { describe, expect, it } from 'vitest';
import { rainWanted, setBedroomMusic, setHolidayMusic, setRain, setRelaxMusic, trackFor } from './sound';
import { rainyDay } from './living';
import { yardScene } from './yard';

describe('relax music and rain', () => {
  it('plays one calm track everywhere while Relax is on, even in winter', () => {
    const map = trackFor('map');
    const fetch = trackFor('level', 0);
    setHolidayMusic(true);
    setRelaxMusic(true);
    const calm = trackFor('map');
    expect(calm).toContain('relax');
    expect(trackFor('level', 0)).toBe(calm);
    expect(trackFor('level', 6)).toBe(calm);
    setRelaxMusic(false);
    setHolidayMusic(false);
    expect(trackFor('map')).toBe(map);
    expect(trackFor('level', 0)).toBe(fetch);
  });

  it('plays the lo-fi tune in Grace’s Room, over Relax and holiday music, then switches back', async () => {
    const map = trackFor('map');
    setHolidayMusic(true);
    setRelaxMusic(true);
    setBedroomMusic(true);
    expect(trackFor('map')).toContain('bedroom');
    // Levels keep their own music.
    expect(trackFor('level', 0)).toContain('relax');
    setBedroomMusic(false);
    await new Promise((r) => setTimeout(r, 80));
    expect(trackFor('map')).toContain('relax');
    setRelaxMusic(false);
    setHolidayMusic(false);
    expect(trackFor('map')).toBe(map);
  });

  it('remembers whether rain is wanted, even before audio is unlocked', () => {
    setRain(true);
    expect(rainWanted()).toBe(true);
    setRain(false);
    expect(rainWanted()).toBe(false);
  });

  it('rains about one day in three, the same all day', () => {
    let wet = 0;
    for (let i = 0; i < 365; i++) if (rainyDay(new Date(2026, 0, 1 + i, 9))) wet++;
    expect(wet).toBeGreaterThan(80);
    expect(wet).toBeLessThan(160);
    expect(rainyDay(new Date(2026, 11, 8, 7))).toBe(rainyDay(new Date(2026, 11, 8, 23)));
  });

  it('draws a tappable window with rain ready on the glass', () => {
    const svg = yardScene([], 'm.png', { area: 'living', time: 'night', ate: [] });
    expect(svg).toContain('class="lr-window"');
    expect(svg).toContain('class="lr-rain"');
  });
});
