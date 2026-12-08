// Level helpers: Buttercup and Yoshi lend a paw inside match levels.
// Clearing pieces fills a heart. When it's full, the friend whose turn it is
// helps once: Buttercup hops across a row, Yoshi takes a dust bath that clears
// a little round patch. One visit a level; the friends take turns level to level.
// Balance (scripts/sim.ts, SIM_HELPERS=1, L13-130): a visit lifts the bot's win rate
// by about 13 points on average (58% to 71%); more visits a level made it 80-90%.
// Pure logic, no DOM, so scripts/sim.ts can use it too.
import { BUTTERCUP } from './buttercup';
import { YOSHI } from './yoshi';
import { key, type Grid } from './board';

export type HelperId = 'buttercup' | 'yoshi';

export const HELPERS: Record<HelperId, { name: string; unlock: number; aim: string; go: string; desc: string }> = {
  buttercup: { name: 'Buttercup', unlock: 13, aim: 'Tap a row to hop!', go: 'Hop hop hop!', desc: 'Hops across a row.' },
  yoshi: { name: 'Yoshi', unlock: 15, aim: 'Tap a spot to dust!', go: 'Dust bath!', desc: 'Dust bath clears a patch.' },
};
export const HELPER_ORDER: HelperId[] = ['buttercup', 'yoshi'];

/** Pieces cleared (by your own moves) to fill the heart. */
export const CHARGE = 150;
/** Friends visit once a level. */
export const HELPS_PER_LEVEL = 1;

/** Friends who have joined by the time you reach `progress` (the furthest level open). */
export const helpersOpen = (progress: number): HelperId[] => HELPER_ORDER.filter((id) => progress >= HELPERS[id].unlock);

/** Whose turn it is, given how many visits there have been so far (all levels). */
export const helperTurn = (uses: number, open: HelperId[]): HelperId | null => (open.length ? open[uses % open.length] : null);

/** The cells a helper clears when aimed at (r, c). Holes and the boss are skipped by the clear itself. */
export function helperCells(id: HelperId, grid: Grid, r: number, c: number): number[] {
  const rows = grid.length;
  const cols = grid[0].length;
  const out: number[] = [];
  if (id === 'buttercup') {
    for (let j = 0; j < cols; j++) out.push(key(r, j));
    return out;
  }
  // Yoshi rolls around in a round dust bath: everything within two steps.
  for (let i = r - 2; i <= r + 2; i++)
    for (let j = c - 2; j <= c + 2; j++) if (i >= 0 && j >= 0 && i < rows && j < cols && Math.abs(i - r) + Math.abs(j - c) <= 2) out.push(key(i, j));
  return out;
}

/** Charge after clearing `cleared` more pieces, capped at full. */
export const addCharge = (charge: number, cleared: number): number => Math.min(CHARGE, charge + cleared);

/** Little portraits for the item bar and the hop across the board. */
export const BUTTERCUP_SVG = `<svg viewBox="-27 -38 64 40" aria-hidden="true"><g>${BUTTERCUP}</g></svg>`;
export const YOSHI_SVG = `<svg viewBox="-24 -56 54 58" aria-hidden="true"><g>${YOSHI}</g></svg>`;
export const helperSvg = (id: HelperId) => (id === 'buttercup' ? BUTTERCUP_SVG : YOSHI_SVG);
/** Closer crops for the round button beside Micah. */
export const helperFace = (id: HelperId) =>
  id === 'buttercup' ? `<svg viewBox="-12 -38 44 40" aria-hidden="true"><g>${BUTTERCUP}</g></svg>` : `<svg viewBox="-23 -57 46 50" aria-hidden="true"><g>${YOSHI}</g></svg>`;

const HEART_PATH = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2 1.8-2 3.2-3.2 5.4-3.2 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z';
/** The heart on the friend's button: the red part rises from the bottom as it fills (CSS --fill). */
export const FRIEND_HEART = `<svg viewBox="0 0 24 24" class="fh"><path class="fh-back" d="${HEART_PATH}"/><path class="fh-fill" d="${HEART_PATH}"/></svg>`;
