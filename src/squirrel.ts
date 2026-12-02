// The fence squirrel: every so often a squirrel runs along the Backyard fence and Micah gives chase.
// Tap it to boop it back the other way. Each boop pays a biscuit; boop it enough and it gives up.
// roam.ts runs the chase; this file holds the rules and the art.
import type { SaveData } from './save';
import { bump } from './badges';

/** Boops it takes to chase the squirrel off for good. */
export const MAX_BOOPS = 8;
/** Extra biscuits for chasing it all the way off. */
export const CHASE_BONUS = 5;
/** How long a chase lasts before the squirrel bolts for the end of the fence (ms). */
export const CHASE_MS = 12000;
/** Where its feet go: the top of the Backyard fence. */
export const FENCE_TOP = 61;

export const squirrelPay = (boops: number): number => {
  const n = Math.max(0, Math.min(MAX_BOOPS, Math.floor(boops)));
  return n + (n >= MAX_BOOPS ? CHASE_BONUS : 0);
};

/** Pays out a finished chase. Returns the biscuits paid (0 if it got away untouched). */
export function finishChase(s: SaveData, boops: number): number {
  const pay = squirrelPay(boops);
  if (!pay) return 0;
  s.biscuits += pay;
  bump(s, 'squirrels');
  if (boops > (s.tally.squirrelBest ?? 0)) s.tally.squirrelBest = Math.min(MAX_BOOPS, boops);
  return pay;
}

export function chaseText(boops: number): string {
  const pay = squirrelPay(boops);
  if (!pay) return 'It got away!';
  if (boops >= MAX_BOOPS) return `Chased it off! +${pay}`;
  return `${boops} boop${boops === 1 ? '' : 's'}! +${pay}`;
}

/** A little red squirrel facing right, feet on (0,0). */
export const SQUIRREL_SVG = `<g transform="scale(1.6) translate(0 -6.5)">
  <g class="fs-tail"><path d="M-6 2 Q-18 -2 -14 -14 Q-8 -20 -4 -12 Q-8 -6 -2 -2 Z" fill="#a8622f" stroke="#6e3e14" stroke-width=".8"/></g>
  <ellipse cx="2" cy="1" rx="7" ry="5.5" fill="#c9773a" stroke="#6e3e14" stroke-width=".8"/>
  <ellipse cx="3.5" cy="2.6" rx="3.4" ry="2.8" fill="#f1d2a6"/>
  <circle cx="8" cy="-4" r="4.2" fill="#c9773a" stroke="#6e3e14" stroke-width=".8"/>
  <path d="M6 -8 l1 -3 l2 3 Z" fill="#c9773a" stroke="#6e3e14" stroke-width=".6"/>
  <circle cx="9.5" cy="-5" r="1" fill="#111"/><circle cx="12" cy="-3.5" r=".9" fill="#5b3a1c"/>
</g>`;
