// The Yard's seasons, by the real date. Winter is Micah's Winter (1 December to 6 January, the snowy
// Yard). Spring and fall get their own look; the rest of the year is the plain green summer Yard.
// ?spring, ?fall, ?summer or ?winter in the address previews a season.

import { winterSnowing } from './winter';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';

const PREVIEWS: Season[] = ['spring', 'summer', 'fall', 'winter'];

/** The season the address asks to preview, if any. */
export function seasonPreview(search = typeof location === 'undefined' ? '' : location.search): Season | null {
  const q = new URLSearchParams(search);
  return PREVIEWS.find((s) => q.has(s)) ?? null;
}

/** Spring is March to May, fall is September to November, winter is Micah's Winter. */
export function yardSeason(now = new Date(), preview: Season | null = null): Season {
  if (preview) return preview;
  if (winterSnowing(now)) return 'winter';
  const m = now.getMonth();
  if (m >= 2 && m <= 4) return 'spring';
  if (m >= 8 && m <= 10) return 'fall';
  return 'summer';
}
