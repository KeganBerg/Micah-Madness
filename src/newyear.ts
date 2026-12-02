// New Year's: the end of Micah's Winter. On 31 December and 1 January the Yard has fireworks
// after dark (tap the sky for more). From 31 December the winter wrap-up card shows once, on the
// player's first visit, even if that is weeks later: it counts the advent presents opened and the
// winter levels won, pays 5 biscuits a present, gives the New Year Top Hat, and gives the Tree
// Topper to anyone who opened all 24 presents. ?newyear in the address previews both.
import { ADVENT } from './advent';
import type { SaveData } from './save';
import { WINTER_COUNT } from './winter';

export const NEW_YEAR_HAT = 'tophat';
export const ADVENT_STAR = 'topper';
export const PER_PRESENT = 5;

/** True on 31 December and 1 January (local time). */
export function newYearNight(now = new Date(), preview = false): boolean {
  if (preview) return true;
  return (now.getMonth() === 11 && now.getDate() === 31) || (now.getMonth() === 0 && now.getDate() === 1);
}

/** The winter the wrap-up is for: from 31 December on it is that December's year, until the next 31 December. */
export function wrapSeason(now = new Date()): number {
  return now.getMonth() === 11 && now.getDate() === 31 ? now.getFullYear() : now.getFullYear() - 1;
}

/** Advent presents opened in the given winter (seen keys advent:YYYY-12-DD). */
export function adventOpened(s: SaveData, season: number): number {
  const prefix = `advent:${season}-12-`;
  const days = new Set(s.seen.filter((k) => k.startsWith(prefix)).map((k) => Number(k.slice(prefix.length))));
  return [...days].filter((d) => d >= 1 && d <= ADVENT.length).length;
}

export interface WrapUp {
  season: number;
  key: string;
  opened: number;
  won: number;
  biscuits: number;
  /** Opened all 24 presents. */
  star: boolean;
}

/** The wrap-up waiting for this player, or null if it was shown already or they sat this winter out. */
export function wrapUpDue(s: SaveData, now = new Date(), preview = false): WrapUp | null {
  const season = preview ? (now.getMonth() === 11 ? now.getFullYear() : wrapSeason(now)) : wrapSeason(now);
  const key = `winter-wrap:${season}`;
  if (!preview && s.seen.includes(key)) return null;
  const opened = adventOpened(s, season);
  const won = s.winter.season === season ? Math.min(WINTER_COUNT, s.winter.won.length) : 0;
  const played = opened > 0 || won > 0 || s.seen.includes(`winter-hello:${season}`);
  if (!played && !preview) return null;
  return { season, key, opened, won, biscuits: opened * PER_PRESENT, star: opened >= ADVENT.length };
}

/** Pays the wrap-up out once. Returns which outfits were new. */
export function claimWrapUp(s: SaveData, w: WrapUp): { hat: boolean; star: boolean } | null {
  if (s.seen.includes(w.key)) return null;
  s.seen.push(w.key);
  s.biscuits += w.biscuits;
  const hat = !s.wardrobe.includes(NEW_YEAR_HAT);
  if (hat) s.wardrobe.push(NEW_YEAR_HAT);
  const star = w.star && !s.wardrobe.includes(ADVENT_STAR);
  if (star) s.wardrobe.push(ADVENT_STAR);
  return { hat, star };
}

// Fireworks: lobster red, gold, white and sky blue, the game's own colours.
export const FIREWORK_COLOURS = ['#e8352f', '#ffd23f', '#ffffff', '#5fc7f0', '#ff9cc8'];

/** One burst centred on (0,0): a ring of sparks, drawn once; CSS plays it. */
export function burstSVG(colour: string, r = 26, rays = 12): string {
  let s = '';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const x = +(Math.cos(a) * r).toFixed(1);
    const y = +(Math.sin(a) * r).toFixed(1);
    s += `<path d="M${(x * 0.35).toFixed(1)} ${(y * 0.35).toFixed(1)} L${x} ${y}" />`;
    s += `<circle cx="${(x * 1.12).toFixed(1)}" cy="${(y * 1.12).toFixed(1)}" r="1.6"/>`;
  }
  return `<g class="fw-burst" stroke="${colour}" fill="${colour}" stroke-width="2" stroke-linecap="round">${s}<circle r="3.4" fill="#fff" stroke="none"/></g>`;
}

/** Looping fireworks over the sky, above the horizon line `top`. */
export function fireworks(top: number): string {
  const spots: [number, number, number][] = [
    [70, 0.3, 24], [182, 0.55, 30], [288, 0.42, 22], [128, 0.75, 20], [236, 0.85, 26], [320, 0.66, 18],
  ];
  return `<g class="fireworks" pointer-events="none">${spots.map(([x, f, r], i) => {
    const y = Math.round(10 + f * Math.max(20, top - 40));
    return `<g class="fw" style="--fw-d:${(i * 0.83).toFixed(2)}s" transform="translate(${x} ${y})"><path class="fw-trail" d="M0 ${top - y} V8" stroke="${FIREWORK_COLOURS[i % FIREWORK_COLOURS.length]}" stroke-width="1.6" stroke-linecap="round"/>${burstSVG(FIREWORK_COLOURS[i % FIREWORK_COLOURS.length], r)}</g>`;
  }).join('')}</g>`;
}
