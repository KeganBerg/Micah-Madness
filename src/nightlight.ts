// Warm night lighting: after the real-clock sunset the whole game gets cosier. The map dims
// under a soft tint while windows, lamps and campfires glow amber, and menus turn a warm cream.
// It is all CSS keyed off <html data-time>, so the map is drawn once and only a class changes.

import type { YardTime } from './yard';

export function applyTime(t: YardTime, root: HTMLElement = document.documentElement): void {
  if (root.dataset.time !== t) root.dataset.time = t;
}

/** Keeps <html data-time> in step with the clock: now, every minute and on returning to the tab. */
export function startNightLight(now: () => YardTime): () => void {
  const tick = () => applyTime(now());
  tick();
  const id = window.setInterval(tick, 60_000);
  const onVis = () => { if (!document.hidden) tick(); };
  document.addEventListener('visibilitychange', onVis);
  return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
}
