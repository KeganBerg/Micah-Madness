// Little care moments in Micah's Yard: fill her water bowl, brush her, tuck her in at night.
// Always optional. Each one pays a few biscuits the first time it's done on a day, and nothing
// is lost by skipping a day. Bedtime follows the yard's real clock (dusk and night).
import { localDay, type SaveData } from './save';
import type { YardTime } from './yard';

export type CareId = 'water' | 'brush' | 'tuck';

export interface CareMoment {
  id: CareId;
  name: string;
  /** Toast the first time today (biscuits are added after it). */
  first: string;
  /** Toast for doing it again the same day. */
  again: string[];
}

export const CARE: CareMoment[] = [
  { id: 'water', name: 'Fill water bowl', first: 'Fresh water!', again: ['Slurp.', 'Still thirsty.', 'Splashy chin.'] },
  { id: 'brush', name: 'Brush Micah', first: 'So shiny!', again: ['Extra fluffy.', 'She leans in.', 'More, please.'] },
  { id: 'tuck', name: 'Tuck Micah in', first: 'Night night, Micah.', again: ['Sweet dreams.', 'Snug as a bug.', 'One more tuck.'] },
];

/** Biscuits for each care moment, once a day. */
export const CARE_PAY = 5;

/** Bedtime is after sunset on the player's own clock. */
export const careOpen = (id: CareId, time: YardTime): boolean => id !== 'tuck' || time !== 'day';

/** Care moments already done today. */
export function careToday(s: SaveData, now = new Date()): CareId[] {
  return s.care.day === localDay(now) ? (s.care.done.filter((d) => CARE.some((c) => c.id === d)) as CareId[]) : [];
}

/**
 * Does a care moment. Returns the biscuits it paid: CARE_PAY the first time today, 0 after that
 * (or if it isn't open yet, like a tuck-in by day).
 */
export function doCare(s: SaveData, id: CareId, time: YardTime, now = new Date()): number {
  if (!careOpen(id, time)) return 0;
  const today = localDay(now);
  if (s.care.day !== today) s.care = { day: today, done: [] };
  s.tally.cares = (s.tally.cares ?? 0) + 1;
  if (s.care.done.includes(id)) return 0;
  s.care.done.push(id);
  s.biscuits += CARE_PAY;
  return CARE_PAY;
}

/** The toast after a care moment: the first-time line, or a rotating short one. */
export function careLine(id: CareId, paid: number, n: number): string {
  const c = CARE.find((m) => m.id === id)!;
  return paid ? c.first : c.again[n % c.again.length];
}

// ───────────────────────────── art ─────────────────────────────

/** Tray button icons, 24x24. */
export const CARE_ICONS: Record<CareId, string> = {
  water: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 C9 8 6.5 11 6.5 14.5 a5.5 5.5 0 0 0 11 0 C17.5 11 15 8 12 3 Z" fill="#7cc4f0" stroke="#173a52" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.6 14.6 a2.6 2.6 0 0 0 2.4 2.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
  brush: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="6" rx="3" fill="#c98a4b" stroke="#173a52" stroke-width="1.8"/><path d="M15 10 H21" stroke="#173a52" stroke-width="2.6" stroke-linecap="round"/><path d="M5 13 v5 M7.6 13 v5 M10.2 13 v5 M12.8 13 v5" stroke="#173a52" stroke-width="1.6" stroke-linecap="round"/></svg>',
  tuck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3.5 a8.5 8.5 0 1 0 5 13.5 a7 7 0 0 1 -5 -13.5 Z" fill="#ffd56a" stroke="#173a52" stroke-width="1.8" stroke-linejoin="round"/><circle cx="18.5" cy="6" r="1.1" fill="#173a52"/></svg>',
};

/** A steel water bowl, base centred on (0,0). The water rises when it has class "fill". */
export const WATER_BOWL = `<ellipse cx="0" cy="1" rx="17" ry="4" fill="#000" opacity=".16"/>
  <path d="M-16 -9 L-12 0 H12 L16 -9 Z" fill="#aeb8bf" stroke="#5d6f7c" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-9" rx="16" ry="4.2" fill="#d5dde2" stroke="#5d6f7c" stroke-width="1.6"/>
  <ellipse class="care-water" cx="0" cy="-9" rx="12.6" ry="2.8" fill="#4fb0e8"/>
  <path d="M-7 -5 Q-3 -3.6 1 -4.4" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>
  <g class="care-drops" fill="#7cc4f0"><circle cx="-4" cy="-18" r="1.6"/><circle cx="3" cy="-22" r="1.3"/><circle cx="6" cy="-16" r="1.5"/></g>`;

/** A wooden pet brush, centred on (0,0), bristles down. */
export const BRUSH = `<rect x="-13" y="-6" width="20" height="8" rx="3.5" fill="#c98a4b" stroke="#7a4f25" stroke-width="1.4"/>
  <path d="M6 -2 H16" stroke="#7a4f25" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M-10 2 v4 M-6.5 2 v4 M-3 2 v4 M0.5 2 v4 M4 2 v4" stroke="#3a2a1a" stroke-width="1.2" stroke-linecap="round"/>`;

/** Micah's red plaid blanket, pulled up to her chin as she lies tucked in (her face peeks out above it). */
export const BLANKET = `<path d="M-38 -4 Q0 -11 38 -4 Q43 6 40 16 H-40 Q-43 6 -38 -4 Z" fill="#e0302a" stroke="#8f1f1a" stroke-width="1.8" stroke-linejoin="round"/>
  <g stroke="#ffffff" stroke-width="2.4" opacity=".55"><path d="M-20 -7 V16 M4 -8 V16 M26 -6 V16 M-41 9 H41"/></g>
  <g stroke="#173a52" stroke-width="1.1" opacity=".45"><path d="M-8 -8 V16 M16 -7 V16"/></g>
  <path d="M-39 -3 Q0 -11 39 -3" fill="none" stroke="#f6e7c8" stroke-width="5" stroke-linecap="round"/>`;
