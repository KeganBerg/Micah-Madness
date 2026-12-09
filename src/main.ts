import { standaloneHeight } from './viewport';
import './style.css';
import {
  applyClear,
  applyGravity,
  cloneGrid,
  comboClears,
  computeClear,
  createGrid,
  dustTarget,
  findMove,
  findRuns,
  hasMove,
  isAdjacent,
  isLegalSwap,
  key,
  newTile,
  popBubbles,
  shuffle,
  swap,
  transformKind,
  spreadLeaf,
  unkey,
  type ClearResult,
  type Grid,
  type Pos,
  type Special,
  type Tile,
  isJunk,
  canMerge,
  mergePartners,
  mergePieces,
  findMerge,
  tierOf,
  MAX_TIER,
  isBox,
  placeBoxes,
  hitBoxes,
  burrsHit,
  junkAtBottom,
  junkIn,
  junkMove,
  placeJunk,
  throwJunk,
  placeHoles,
  placeBoss,
  removeBoss,
  bossDamage,
  isFixed,
  JUNK_KIND,
  isBossCell,
  isHole,
  newBox,
  isYoshi,
} from './board';
import { STEAL_EVERY, dropYoshi, muddyPaws, placeYoshi, surprisePieces, thiefArrives, thiefAt, thiefShooed, thiefSteals, yoshiAtBottom, yoshiHops, yoshiIn } from './characters';
import { BOSSES, bossSvg } from './bosses';
import { BOOSTER_ICONS, BUBBLE_OVERLAY, BURR_OVERLAY, KINDS, UI, YARN_OVERLAY, parcelSVG, svg } from './art';
import { backdropHTML } from './backdrop';
import { COSTUMES, costumeById, costumeUrl, isUnlocked, unlockText, type Costume } from './costumes';
import { startYard } from './roam';
import { rainyDay } from './living';
import { startArrange } from './arrange';
import { noahsArk, owlSVG, sceneryHTML, wireScenery } from './scenery';
import { canRest, carries, clearSome, headStart, restAfterLoss, washSome } from './rested';
import { FIRST_MERGE, FIRST_STAGED, FIRST_THIEF, FIRST_YOSHI, LEVELS, ZONES, boxTotal, burrCount, bubbleCount, leafCount, mudCount, mudDepth, yarnCount, type BossId, type Goal, type Level, type Power } from './levels';
import {
  BOOSTERS,
  DAILY_REWARDS,
  claimDaily,
  dailyClaimable,
  exportCode,
  freshSave,
  importCode,
  load,
  onSavedElsewhere,
  mergeSaves,
  persist,
  requestDurableStorage,
  starsToSpend,
  totalStars,
  unlockedUpTo,
  type BoosterId,
  type SaveData,
} from './save';
import { startNightLight } from './nightlight';
import { AREAS, DECOR, areaOpen, museum, placeDecor, yardScene, yardTime, type YardArea, type YardTime } from './yard';
import { SNACKS } from './snacks';
import { adventReady, adventText, openAdvent } from './advent';
import { ADVENT_STAR, NEW_YEAR_HAT, PER_PRESENT, claimWrapUp, newYearNight, wrapUpDue, type WrapUp } from './newyear';
import { SQUIRREL_SVG, chaseText, finishChase } from './squirrel';
import { claimDig, digSpot, digState, ensureBuried, moundSVG, prizeText } from './dig';
import { CARE, CARE_ICONS, careLine, careOpen, careToday, doCare } from './care';
import { YOSHI_YARD } from './yoshi';
import { BUTTERCUP_YARD } from './buttercup';
import { CHARGE, FRIEND_HEART as HEART, HELPERS, HELPS_PER_LEVEL, YOSHI_SVG, addCharge, helperCells, helperFace, helperSvg, helperTurn, helpersOpen } from './helpers';
import { runLaunch } from './launch';
import { floatLabel, installTapFx, pop, pressDown, pressUp, replay } from './tap';
import { BADGES, awardBadges, bump, isEarned, type Badge } from './badges';
import { playMusic, setTension, setHolidayMusic, setMusic, setRain, setRelaxMusic, setSound, sfx } from './sound';
import { callout, calm, confetti, confettiRain, countUp, fallMs, glow, hearts, hype, ring, shakeBoard } from './juice';
import { canVibrate, haptic, setHaptics } from './haptics';
import { shareCard } from './share';
import { FRAMES, canSharePhoto, captionsFor, defaultFrame, framePhoto, savePhoto, snapScene, type PhotoFrame } from './photo';
import { cleanCode, download, newCode, prettyCode, progressOf, startAutoSync, upload, validCode, whenCloudIsNewer } from './cloud';
import { DAILY_BISCUITS, STAGE_BISCUITS, claimDailyWalk, claimStage, dailyLevel, dailyStreak, dailyWonToday, endWalk, endlessLevel, endlessStage, isDailyLevel, isEndlessLevel, puzzlesOpen, stageRate, startWalk } from './puzzles';
import { STAMPS_FOR_COAT, WEEKLY_BISCUITS, WEEKLY_ID, claimWeekly, weeklyLevel, weeklyOpen, weeklyWonThisWeek } from './weekly';
import { STICKERS, freshStickers, markStickersSeen, stickerEarned, stickerHint, stickersEarned, type Sticker } from './stickers';
import { startSnow } from './snow';
import { seasonPreview, yardSeason } from './season';
import { ANTLERS_AT, WINTER_BISCUITS, WINTER_COUNT, WINTER_GIFT, WINTER_LEVELS, WINTER_UNLOCK, claimWinter, giveWinterGift, isWinterLevel, winterHello, winterNext, winterNumber, winterOpen, winterSnowing, winterWon } from './winter';
import { ARK_BISCUITS, ARK_COUNT, ARK_LEVELS, ARK_TIPS, ARK_UNLOCK_LEVEL, JUNK_ITEMS, MASK_AT, arkNext, arkNumber, arkOpen, claimArk, isArkLevel } from './ark';
// The Workshop loads on demand (preloaded once the map is up), keeping it out of the launch bundle.
const loadWorkshop = () => import('./workshop');
import { cleanCraft, orderReady } from './craft';
import { canPrompt, installSteps, isInstalled, promptInstall, setupInstall } from './install';

const ROWS = 8;
const COLS = 8;
const app = document.querySelector<HTMLDivElement>('#app')!;
let save: SaveData = load();
// Every button gives a soft tap; the board and Micah have their own sounds.
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (b && !b.disabled && !b.matches('.map-micah, .buy, .claim, .play, .tool')) sfx.tap();
});
const canSave = persist(save, false);
requestDurableStorage();
setupInstall();
window.addEventListener('pagehide', () => persist(save));
// Phones often close a backgrounded app without a pagehide, so save whenever the game is hidden.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') persist(save);
});
// Another tab saved: adopt its save so this tab never writes stale progress back over it.
onSavedElsewhere((data) => {
  save = data;
  setSound(save.sound);
  setRelaxMusic(save.relax);
  setMusic(save.music);
});
setSound(save.sound);
setRelaxMusic(save.relax);
setMusic(save.music);
setHaptics(save.haptics);
installTapFx();
startAutoSync(() => save);

/** Waits scale with this: a tap during the victory lap fast-forwards it. */
let timeScale = 1;
const wait = (ms: number) => new Promise<void>((res) => setTimeout(res, ms * timeScale));
const h = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
/** Clean-up for whatever screen is showing (timers, observers), run before the next one replaces it. */
let leaveScreen: (() => void) | null = null;
function mount(screen: HTMLElement, onLeave?: () => void): void {
  leaveScreen?.();
  leaveScreen = onLeave ?? null;
  app.replaceChildren(screen);
}
const icon = (id: string, cls = 'icon') => svg(BOOSTER_ICONS[id], cls);
/** Micah, in whatever she's wearing today. */
const micahImg = (cls: string, alt = '') =>
  `<img src="${costumeUrl(save.costume)}" class="${cls}" alt="${alt}" draggable="false">`;
const micahAlt = () => `Micah in her ${costumeById(save.costume).name.toLowerCase()}`;
const stars3 = (n: number) => [1, 2, 3].map((s) => `<i class="${s <= n ? 'on' : ''}">${UI.star}</i>`).join('');

/** ?winter in the address opens Micah's Winter early, to try it before December. */
const WINTER_PREVIEW = (() => {
  try {
    return new URLSearchParams(location.search).has('winter');
  } catch {
    return false;
  }
})();
/** ?newyear in the address previews New Year's: fireworks in the Yard at night, and the winter wrap-up card. */
const NEWYEAR_PREVIEW = (() => {
  try {
    return new URLSearchParams(location.search).has('newyear');
  } catch {
    return false;
  }
})();
/** ?spring, ?fall, ?summer or ?winter previews that season in the Yard. */
const SEASON_PREVIEW = seasonPreview() ?? (WINTER_PREVIEW || NEWYEAR_PREVIEW ? 'winter' : null);

/** ?advent=N shows that day's present in the Yard; ?winter shows today's. */
const ADVENT_PREVIEW: number | boolean = (() => {
  try {
    const n = Number(new URLSearchParams(location.search).get('advent'));
    return n >= 1 && n <= 24 ? n : WINTER_PREVIEW;
  } catch {
    return WINTER_PREVIEW;
  }
})();
/** ?endless in the address opens the Daily and Endless Walks before the map is finished. */
const WALKS_PREVIEW = (() => {
  try {
    return new URLSearchParams(location.search).has('endless');
  } catch {
    return false;
  }
})();
const walksOpen = () => puzzlesOpen(save.stars, WALKS_PREVIEW);
/** ?rain in the address makes it rain in the Living Room window. */
const RAIN_PREVIEW = (() => {
  try {
    return new URLSearchParams(location.search).has('rain');
  } catch {
    return false;
  }
})();
/** Rain turned on or off by tapping the Living Room window (until the page reloads). */
let rainPick: boolean | null = null;
// Micah's Winter: the map and the Yard play the holiday track.
setHolidayMusic(winterSnowing(new Date(), WINTER_PREVIEW));
/** Weekly and winter levels sit outside the map. */
/** Levels that remember a head start after running out of moves (not the Daily, Weekly or Endless walks). */
const restableLevel = (lv: Level) => canRest(lv, { daily: isDailyLevel(lv), weekly: lv.id === WEEKLY_ID, endless: isEndlessLevel(lv) });
const isSpecial = (lv: Level) => lv.id === WEEKLY_ID || isDailyLevel(lv) || isEndlessLevel(lv) || isWinterLevel(lv) || isArkLevel(lv);
const levelTitle = (lv: Level) =>
  lv.id === WEEKLY_ID ? 'Weekly Walk' : isDailyLevel(lv) ? 'Daily Walk' : isEndlessLevel(lv) ? `Stage ${endlessStage(lv)}` : isWinterLevel(lv) ? `Winter ${winterNumber(lv)}` : isArkLevel(lv) ? `Noah\u2019s Ark ${arkNumber(lv)}` : `Level ${lv.id}`;

/** Set while a winter level is on screen: mud is drawn and described as snow. */
let snowy = false;
/** The boss of the level being shown, for its goal chip and text. */
let bossNow: BossId = 'raccoon';
function goalIcon(goal: Goal): string {
  if (goal.type === 'collect') return svg(KINDS[goal.kind].svg, 'goal-icon');
  if (goal.type === 'mud') return svg(BOOSTER_ICONS[snowy ? 'snow' : 'mud'], 'goal-icon');
  if (goal.type === 'leaves') return svg(BOOSTER_ICONS.leaves, 'goal-icon');
  if (goal.type === 'yarn') return svg(BOOSTER_ICONS.yarn, 'goal-icon');
  if (goal.type === 'bubbles') return svg(BOOSTER_ICONS.bubbles, 'goal-icon');
  if (goal.type === 'junk') return svg(JUNK_ITEMS[0].svg, 'goal-icon');
  if (goal.type === 'boxes') return svg(BOOSTER_ICONS.boxes, 'goal-icon');
  if (goal.type === 'burrs') return svg(BOOSTER_ICONS.burrs, 'goal-icon');
  if (goal.type === 'power') return svg(BOOSTER_ICONS[goal.power], 'goal-icon');
  if (goal.type === 'boss') return bossSvg(bossNow, 'goal-icon boss-icon');
  if (goal.type === 'yoshi') return `<span class="goal-char">${helperFace('yoshi')}</span>`;
  if (goal.type === 'thief') return `<span class="goal-char">${THIEF_FACE}</span>`;
  if (goal.type === 'merge') return `<span class="goal-tier tier-${goal.tier}">${svg(KINDS[goal.kind].svg, 'goal-icon')}</span>`;
  return `<span class="goal-score">${UI.star}</span>`;
}
/** The squirrel thief's face, for her goal chip. */
const THIEF_FACE = `<svg viewBox="-12 -26 34 32" aria-hidden="true">${SQUIRREL_SVG}</svg>`;
/** Merge levels: what a piece is called at each size. */
const TIER_NAMES = ['', '', 'Big', 'Golden'];
const POWER_NAMES: Record<Power, [string, string]> = {
  zoomies: ['Zoomies', 'Zoomies'],
  bark: ['Big Bark', 'Big Barks'],
  micah: ['Micah piece', 'Micah pieces'],
};
const powerOf = (s: Special): Power => (s === 'bark' ? 'bark' : s === 'micah' ? 'micah' : 'zoomies');
function goalText(goal: Goal): string {
  if (goal.type === 'collect') return `Collect ${goal.count} ${KINDS[goal.kind].plural.toLowerCase()}`;
  if (goal.type === 'mud') return snowy ? 'Shovel every snow drift' : 'Wash away every mud patch';
  if (goal.type === 'leaves') return 'Rake up every fallen leaf';
  if (goal.type === 'yarn') return 'Untangle every ball of yarn';
  if (goal.type === 'bubbles') return 'Pop every soap bubble';
  if (goal.type === 'junk') return `Let Micah eat ${goal.count} pieces of junk`;
  if (goal.type === 'boxes') return 'Tear open every parcel';
  if (goal.type === 'burrs') return 'Pick out every burr';
  if (goal.type === 'boss') return `Chase off ${BOSSES[bossNow].name}`;
  if (goal.type === 'yoshi') return `Bring Yoshi down ${goal.count} times`;
  if (goal.type === 'thief') return `Shoo the squirrel ${goal.count} times`;
  if (goal.type === 'power') return `Make ${goal.count} ${POWER_NAMES[goal.power][goal.count === 1 ? 0 : 1]}`;
  if (goal.type === 'merge') return `Merge ${goal.count} ${TIER_NAMES[goal.tier].toLowerCase()} ${(goal.count === 1 ? KINDS[goal.kind].name : KINDS[goal.kind].plural).toLowerCase()}`;
  return `Score ${goal.target.toLocaleString()} points`;
}

const PAW_POINTER = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="20" ry="17" fill="#fff" stroke="#173a52" stroke-width="5"/><ellipse cx="24" cy="40" rx="9" ry="11" fill="#fff" stroke="#173a52" stroke-width="5"/><ellipse cx="40" cy="25" rx="9" ry="11" fill="#fff" stroke="#173a52" stroke-width="5"/><ellipse cx="60" cy="25" rx="9" ry="11" fill="#fff" stroke="#173a52" stroke-width="5"/><ellipse cx="76" cy="40" rx="9" ry="11" fill="#fff" stroke="#173a52" stroke-width="5"/></svg>`;

/** One tip the first time a mechanic appears, so the difficulty ramps with the teaching. */
const TIPS: Record<number, string> = {
  [FIRST_YOSHI]: 'Bring Yoshi down! Clear the pieces under her. At the bottom she hops home.',
  [FIRST_THIEF]: 'A squirrel steals pieces you need! Match right beside her to shoo her off.',
  [FIRST_STAGED]: 'Two-part level! Finish the goals and a new board rolls in.',
  [FIRST_MERGE]: 'Merge level! Tap a piece, then tap one just like it. They join into a bigger one.',
  33: 'Two big pieces merge into a golden one. Two golden ones make Micah!',
  1: 'Drag a piece onto a neighbour to swap them. Three or more in a line clears them.',
  2: 'Line up four in a row to make Zoomies, which clears its whole row or column.',
  3: 'Make an L or T shape to get a Big Bark, which clears the 3×3 area around it.',
  4: 'Mud sits under pieces. Make a match on top of a muddy square to wash it.',
  5: 'Five in a row makes a Micah piece. Swap her with any piece to clear every one of that kind.',
  6: 'Swap two power-ups into each other for a bigger blast.',
  81: 'Bath day! A piece in a bubble is too slippery to swap. Make a match right beside it, or through it, to pop it.',
  86: 'Bubbles pop from the side too, so one match can pop two or three at once.',
  96: 'The last area. Power-ups pop every bubble they touch.',
  100: 'Level 100! Mud, yarn, leaves and bubbles, all at once. Micah believes in you.',
  101: 'A brand new trip. Every trick from the first 100 levels comes along.',
  106: 'Junk! Get it down to the bottom row and Micah eats it.',
  126: 'Parcels are too heavy to swap. Match right beside one to tear it open.',
  141: 'Red tape means a parcel takes two tears.',
  151: 'Burrs pin a piece. Match next to one to pick it out, or it spreads.',
  21: 'Yarn ties a piece down so you can\u2019t swap it. Make a match through it, or blast it, to untangle it.',
  26: 'Big score goals: chain power-ups together and let the cascades do the work.',
  31: 'Fewer moves from here on. Save your power-ups for the hardest corner.',
  36: 'Micah\u2019s birthday! Every trick you\u2019ve learned comes together.',
  41: 'Dark mud is deep mud. Wash it once to make it ordinary mud, then once more to clean it.',
  46: 'New goal: make power-ups! Four in a row makes Zoomies, an L or T makes a Big Bark, five makes Micah.',
  1001: 'Snow drifts sit under pieces. Match on top of a drift to shovel it away.',
  1004: 'Scarves tie a piece down so you can\u2019t swap it. Match through it, or blast it, to untangle it.',
  1006: 'Deep snow is darker. Shovel it once to make it ordinary snow, then once more to clear it.',
  1007: 'Make power-ups! Four in a row makes Zoomies, an L or T makes a Big Bark, five makes Micah.',
  1015: 'The very last winter level. The Santa Hat is waiting!',
  56: 'Look for five in a row: some goals need a Micah piece.',
  61: 'Fallen leaves! Match on top of them to rake them up. If a move rakes none, the wind blows one more in, so keep at them.',
  66: 'That\u2019s Noah\u2019s Ark up ahead. Rake the leaves before they bury the porch.',
  76: 'The last street before home. Every trick you know, all at once.',
  ...ARK_TIPS,
};
const streakZoomies = () => Math.min(3, save.winStreak);

/** In-level tools arrive one at a time, so level 1 is just the board. */
const TOOL_UNLOCK: Record<'treat' | 'squirrel' | 'leash' | 'dust' | 'bed', number> = { treat: 3, squirrel: 5, leash: 7, dust: 9, bed: 11 };
const TOOL_ORDER = ['treat', 'squirrel', 'leash', 'dust', 'bed'] as const;
/** A tool is available from its level on, or anywhere once the player has got that far. */
const toolOpen = (id: keyof typeof TOOL_UNLOCK, levelId: number) => Math.max(levelId, unlockedUpTo(save)) >= TOOL_UNLOCK[id];

// ───────────────────────────── Workshop (merge and craft) ─────────────────────────────

const CRAFT_ICON = `<svg viewBox="0 0 24 24" class="ui-icon" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m13.5 10.5-9 9a1.6 1.6 0 0 1-2.2-2.2l9-9"/><path d="m9.8 6.6 4.1-4.1 3.3 1.2 1.6 1.6 2.7.6 1 1-3.9 3.9-1-1-.6-1.4-1.9-.7-1.6 1.6z"/></svg>`;
/** An order is ready to hand over: the Craft button gets a dot. */
const craftReady = () => {
  const c = cleanCraft(save.craft);
  return !!c && c.orders.some((o) => orderReady(c, o));
};

async function openWorkshop(): Promise<void> {
  playMusic('map');
  const { showWorkshop } = await loadWorkshop();
  showWorkshop({
    save: () => save,
    persist: () => persist(save),
    h,
    mount,
    modal,
    toast,
    micahImg,
    tags: () => {
      const t = awardBadges(save);
      if (t.length) (persist(save), celebrate(t));
    },
    back: () => showMap(),
    toYard: (area) => {
      yardArea = area;
      showYard();
    },
  });
}

// ───────────────────────────── Map screen ─────────────────────────────

type EventChip = { cls: string; act: string; done: boolean; icon: string; name: string; short: string; note: string };

/** The map's event buttons (Weekly Walk, Noah's Ark, Micah's Winter) share one row at the bottom of the map.
 *  One event gets a full chip with its note; two or more shrink to short names so they fit side by side. */
function eventTray(list: (EventChip | false)[]): string {
  const chips = list.filter((c): c is EventChip => !!c);
  if (!chips.length) return '';
  return `<div class="event-tray ${chips.length > 1 ? 'multi' : ''}">${chips
    .map(
      (c) => `<button class="event-chip ${c.cls} ${c.done ? 'done' : ''}" data-act="${c.act}" aria-label="${c.name}. ${c.note}">${c.icon}<span><b><span class="full">${c.name}</span><span class="short">${c.short}</span></b><small>${c.note}</small></span></button>`,
    )
    .join('')}</div>`;
}

/** The map's scenery only depends on its size and layout, and takes a while to draw, so the
 * last drawing is kept: closing a pop-up or leaving a level redraws the map without redoing it. */
let sceneryCache: { key: string; html: string } | null = null;
function cachedScenery(input: Parameters<typeof sceneryHTML>[0]): string {
  const key = JSON.stringify(input);
  if (sceneryCache?.key !== key) sceneryCache = { key, html: sceneryHTML(input) };
  return sceneryCache.html;
}

function showMap(scrollTo?: number, walkFrom?: number, after?: () => void): void {
  playMusic('map');
  const unlocked = Math.min(unlockedUpTo(save), LEVELS.length);
  const spacing = 112;
  const width = 360;
  const top = 120;
  const height = top + LEVELS.length * spacing + 140;
  const nodePos = (i: number) => {
    const y = height - 110 - i * spacing;
    const x = width / 2 + Math.sin(i * 0.95) * 105;
    return { x, y };
  };

  // Area bands, bottom to top (Area 1 at the bottom of the map).
  const bands = ZONES.map((_, zi) => ({
    top: zi === ZONES.length - 1 ? 0 : nodePos(zi * 5 + 4).y - spacing / 2,
    bottom: zi === 0 ? height : nodePos(zi * 5).y + spacing / 2,
  }));

  const screen = h(`
    <div class="screen map-screen">
      <header class="topbar">
        <div class="brand">${micahImg('brand-face')}<span>Micah Madness</span></div>
        <button class="wallet" data-act="shop" aria-label="${save.biscuits} biscuits. Open the Treat Shop">${icon('biscuit', 'biscuit-icon')}<b>${save.biscuits}</b><span class="add">${UI.plus}</span></button>
        <button class="round-btn" data-act="settings" aria-label="Settings and how to play">${UI.settings}</button>
      </header>
      <div class="map-stage ${winterSnowing(new Date(), WINTER_PREVIEW) ? 'snowy' : ''}">
      ${winterSnowing(new Date(), WINTER_PREVIEW) ? '<canvas class="map-snow" aria-hidden="true"></canvas>' : ''}
      <div class="map-scroll ${Object.keys(save.stars).length === 0 ? 'has-welcome' : ''}">
        <div class="map" style="height:${height}px">
          <div class="scenery" aria-hidden="true"></div>
          ${ZONES.map((z, zi) => {
            const first = nodePos(zi * 5);
            const side = first.x < width / 2 ? 'right:16px' : 'left:16px';
            return `<div class="zone-banner" style="top:${first.y + 8}px;${side}"><small>Area ${zi + 1}</small><b>${z.name}</b></div>`;
          }).join('')}
          ${LEVELS.map((lv, i) => {
            const p = nodePos(i);
            const stars = save.stars[lv.id] ?? 0;
            const state = lv.id < unlocked || stars > 0 ? 'done' : lv.id === unlocked ? 'current' : 'locked';
            return `<button class="node ${state}" data-level="${lv.id}" aria-label="Level ${lv.id}, ${state === 'locked' ? 'locked' : `${stars} of 3 stars`}" style="left:${(p.x / width) * 100}%;top:${p.y}px" ${state === 'locked' ? 'disabled' : ''}>
                <span class="num">${state === 'locked' ? UI.lock : lv.id}</span>
                ${lv.boss && !stars ? `<span class="node-boss" aria-hidden="true">${bossSvg(lv.boss.who, '')}</span>` : ''}
                ${state === 'locked' ? '' : `<span class="node-stars">${stars3(stars)}</span>`}
              </button>`;
          }).join('')}
          <div class="map-end" style="top:${nodePos(LEVELS.length - 1).y - 196}px">
            ${save.stars[LEVELS.length] ? `<button class="map-end-sign done" data-act="finale"><b>You finished!</b><small>Tap to see Micah\u2019s big finish</small></button>` : `<div class="map-end-sign"><b>Finish line</b><small>Daily &amp; Endless Walks wait here</small></div>`}
          </div>
          <button class="map-micah" aria-label="Micah">${micahImg('micah-idle')}</button>
        </div>
      </div>
      ${canSave ? '' : '<p class="save-warning">This browser isn\u2019t saving progress, so it resets when you close the page. Private browsing usually causes this.</p>'}
      ${Object.keys(save.stars).length === 0
        ? `<div class="welcome">
            ${micahImg('micah-idle', micahAlt())}
            <div><h2>Help Micah fetch her toys</h2>
            <p>Swap two neighbouring pieces to line up three of a kind. Each level has a goal and a move limit.</p></div>
            <button class="btn" data-act="start">Start level 1</button>
          </div>`
        : ''}
      ${eventTray([
        walksOpen() && {
          cls: 'walks-chip', act: 'walks', done: dailyWonToday(save) && !save.walks.stage, icon: WALK_ICON, name: 'Daily & Endless', short: 'Endless',
          note: dailyWonToday(save) ? (save.walks.best ? `Best stage ${save.walks.best}` : 'Try the Endless Walk') : 'Today\u2019s walk is ready',
        },
        weeklyOpen(save) && Object.keys(save.stars).length > 0 && {
          cls: 'weekly-chip', act: 'weekly', done: weeklyWonThisWeek(save), icon: UI.paw, name: 'Weekly Walk', short: 'Weekly',
          note: weeklyWonThisWeek(save) ? 'Done. New one Monday' : 'New this week',
        },
        arkOpen(save) && {
          cls: 'ark-chip', act: 'ark', done: !arkNext(save), icon: svg(ARK_ICON, 'ark-icon'), name: 'Noah\u2019s Ark', short: 'Ark',
          note: arkNext(save) ? (save.ark.length ? `${save.ark.length} of ${ARK_COUNT} done` : 'The raccoons are throwing junk!') : 'Every raccoon fed. Well, Micah fed.',
        },
        winterOpen(save, new Date(), WINTER_PREVIEW) && {
          cls: 'winter-chip', act: 'winter', done: !winterNext(save), icon: svg(BOOSTER_ICONS.snow, 'snow-icon'), name: 'Micah\u2019s Winter', short: 'Winter',
          note: winterNext(save) ? `${winterWon(save).length} of ${WINTER_COUNT} done` : 'All done. Ho ho woof!',
        },
      ])}
      </div>
      <nav class="dock" aria-label="Main">
        <button class="dock-btn" data-act="yard">${UI.home}<span>Yard</span>${starsToSpend(save) ? `<em class="count">${starsToSpend(save)}</em>` : ''}</button>
        <button class="dock-btn" data-act="daily">${UI.gift}<span>Daily</span>${dailyClaimable(save) ? '<em class="count dot">1</em>' : ''}</button>
        <button class="dock-btn" data-act="collar">${UI.award}<span>Collar</span><em class="tally">${save.badges.length}/${BADGES.length}</em></button>
        <button class="dock-btn" data-act="closet">${UI.shirt}<span>Closet</span></button>
        <button class="dock-btn" data-act="album">${UI.album}<span>Album</span>${freshStickers(save).length ? '<em class="count dot">1</em>' : ''}</button>
        <button class="dock-btn" data-act="craft">${CRAFT_ICON}<span>Craft</span>${craftReady() ? '<em class="count dot">1</em>' : ''}</button>
      </nav>
    </div>`);

  screen.querySelector('[data-act="yard"]')!.addEventListener('click', () => showYard());
  screen.querySelector('[data-act="finale"]')?.addEventListener('click', () => showFinale());
  screen.querySelector('[data-act="weekly"]')?.addEventListener('click', () => showWeekly());
  screen.querySelector('[data-act="walks"]')?.addEventListener('click', () => showWalks());
  screen.querySelector('[data-act="winter"]')?.addEventListener('click', () => showWinter());
  screen.querySelector('[data-act="ark"]')?.addEventListener('click', () => showArk());
  screen.querySelector('[data-act="daily"]')!.addEventListener('click', () => showDaily());
  screen.querySelector('[data-act="collar"]')!.addEventListener('click', () => showCollar());
  screen.querySelector('[data-act="closet"]')!.addEventListener('click', () => showWardrobe(() => showMap()));
  screen.querySelector('[data-act="album"]')!.addEventListener('click', () => showAlbum());
  // The first visit each winter says hello and hands over the holiday knits.
  const hello = winterHello(save, new Date(), WINTER_PREVIEW);
  if (hello) {
    window.setTimeout(() => {
      if (screen.isConnected && !document.querySelector('.modal')) showWinterHello(hello);
    }, 1200);
  }
  // From New Year's Eve: the winter wrap-up, once, on the first visit (however late that is).
  else if (wrapUpDue(save, new Date(), NEWYEAR_PREVIEW)) {
    // It waits for the daily treat (or anything else on screen) to be closed first.
    const tryWrap = (left: number) => {
      if (!screen.isConnected) return;
      if (document.querySelector('.modal')) {
        if (left > 0) window.setTimeout(() => tryWrap(left - 1), 700);
        return;
      }
      const w = wrapUpDue(save, new Date(), NEWYEAR_PREVIEW);
      if (w) showWrapUp(w);
    };
    window.setTimeout(() => tryWrap(400), 1200);
  }
  // A freshly finished area shows off its sticker, once nothing else is on screen.
  else if (freshStickers(save).length) {
    window.setTimeout(() => {
      if (screen.isConnected && !document.querySelector('.modal')) revealSticker(freshStickers(save)[0]);
    }, 1800);
  }
  screen.querySelector('[data-act="craft"]')!.addEventListener('click', () => void openWorkshop());
  screen.querySelector('[data-act="shop"]')!.addEventListener('click', () => showShop(() => showMap()));
  screen.querySelector('[data-act="settings"]')!.addEventListener('click', () => showSettings());
  // Level 1 has no boosters or tips to show, so the welcome card's button starts it straight away.
  screen.querySelector('[data-act="start"]')?.addEventListener('click', () => (sfx.start(), startLevel(LEVELS[0], { zoomies: false, micah: false })));
  screen.querySelectorAll<HTMLButtonElement>('.node').forEach((n) =>
    n.addEventListener('click', () => showLevelIntro(LEVELS[Number(n.dataset.level) - 1])),
  );

  // Scenery is drawn at the map's real pixel width so props keep their shape on any phone,
  // and redrawn if that width changes.
  const mapEl = screen.querySelector<HTMLElement>('.map')!;
  const sceneEl = screen.querySelector<HTMLElement>('.scenery')!;
  let unwire = () => {};
  let drawnWidth = 0;
  const paintScenery = () => {
    const w = Math.round(mapEl.clientWidth);
    if (!w || w === drawnWidth) return;
    drawnWidth = w;
    unwire();
    const sx = w / width;
    const banners = ZONES.map((_, zi) => {
      const first = nodePos(zi * 5);
      const bw = 150;
      return { x: first.x < width / 2 ? w - 16 - bw : 16, y: first.y + 8, w: bw, h: 60 };
    });
    sceneEl.innerHTML = cachedScenery({
      width: w, height, bands, banners,
      nodes: LEVELS.map((_, i) => { const p = nodePos(i); return { x: p.x * sx, y: p.y }; }),
    });
    unwire = wireScenery(sceneEl, playScenerySound, (text) => toast(text));
  };
  const resizeWatch = new ResizeObserver(paintScenery);
  // The map leaves room under level 1 for the welcome card, using its real height.
  const welcomeEl = screen.querySelector<HTMLElement>('.welcome');
  const measureChrome = () => {
    if (welcomeEl) screen.style.setProperty('--welcome-h', `${Math.round(welcomeEl.offsetHeight)}px`);
  };
  const chromeWatch = new ResizeObserver(measureChrome);
  if (welcomeEl) chromeWatch.observe(welcomeEl);

  // While you decide, Micah potters about beside her level: sniffs, scratches, paces a step or two.
  let idleTimer = 0;
  let stopOwl = () => {};
  const snowEl = screen.querySelector<HTMLCanvasElement>('.map-snow');
  let stopSnow = () => {};
  mount(screen, () => (clearTimeout(idleTimer), stopOwl(), stopSnow(), resizeWatch.disconnect(), chromeWatch.disconnect(), unwire()));
  if (snowEl) stopSnow = startSnow(snowEl, screen.querySelector<HTMLElement>('.map-scroll')!);
  measureChrome();
  paintScenery();
  resizeWatch.observe(mapEl);

  // Micah stands just beside the node she is on, on the side away from the path's next bend.
  const micahEl = screen.querySelector<HTMLButtonElement>('.map-micah')!;
  const placeMicah = (lv: number) => {
    const p = nodePos(lv - 1);
    const next = nodePos(Math.min(lv, LEVELS.length - 1));
    const side = next.x >= p.x ? -1 : 1; // stand opposite the direction the path goes
    micahEl.style.left = `${((p.x + side * 52) / width) * 100}%`;
    micahEl.style.top = `${p.y - 56}px`;
    micahEl.classList.toggle('facing-left', side > 0);
    micahEl.style.translate = '';
  };
  const fidget = () => {
    idleTimer = window.setTimeout(() => {
      if (!micahEl.isConnected) return;
      if (!micahEl.matches('.walking, .pace')) {
        micahEl.classList.remove('sniff', 'scratch', 'tilt');
        void micahEl.offsetWidth;
        const r = Math.random();
        if (r < 0.4) micahEl.classList.add('sniff');
        else if (r < 0.6) micahEl.classList.add('scratch');
        else {
          // Trot a few steps away and back. She moves with `translate`, not `left`, so the
          // phone slides her on the GPU without re-laying-out the whole map every frame.
          const away = !micahEl.style.translate;
          const dx = (Math.random() < 0.5 ? -1 : 1) * 18;
          micahEl.classList.add('pace');
          micahEl.classList.toggle('facing-left', away ? dx < 0 : !micahEl.classList.contains('facing-left'));
          micahEl.style.translate = away ? `${dx}px 0` : '';
          setTimeout(() => micahEl.classList.remove('pace'), 1250);
        }
      }
      fidget();
    }, 2500 + Math.random() * 3500);
  };
  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) fidget();
  micahEl.addEventListener('click', () => {
    sfx.bark();
    micahEl.classList.remove('tilt');
    void micahEl.offsetWidth;
    micahEl.classList.add('tilt');
  });
  if (walkFrom && walkFrom !== unlocked) {
    placeMicah(walkFrom);
    void micahEl.offsetWidth;
    requestAnimationFrame(() => {
      micahEl.classList.add('walking');
      placeMicah(unlocked);
      for (let i = 0; i < 3; i++) setTimeout(() => sfx.step(), 100 + i * 220);
      setTimeout(() => {
        micahEl.classList.remove('walking');
        after?.();
      }, 750);
    });
  } else {
    placeMicah(unlocked);
    if (after) setTimeout(after, 0);
  }
  if (!after) maybeNudgeInstall();
  stopOwl = owlWatch(mapEl, micahEl, walkFrom && walkFrom !== unlocked ? 1300 : 900);

  const scroller = screen.querySelector<HTMLElement>('.map-scroll')!;
  const target = nodePos((walkFrom ?? scrollTo ?? unlocked) - 1).y;
  scroller.scrollTop = scroller.classList.contains('has-welcome') ? scroller.scrollHeight : target - scroller.clientHeight / 2;
}

/**
 * The owl who lives over Noah's Ark garage. Whenever Micah is standing near the house, the owl
 * swoops down, circles her a couple of times (passing behind and in front of her) and flies home.
 * Returns a cleanup function.
 */
const OWL_NEAR = 240; // px from Micah to the perch
const OWL_FLIGHT = 4200; // ms
type Pt = { x: number; y: number };
function owlWatch(mapEl: HTMLElement, micahEl: HTMLElement, firstDelay: number): () => void {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => {};
  let timer = 0, hootTimer = 0, layerTimers: number[] = [], flyer: HTMLElement | null = null, perch: SVGGElement | null = null;
  const centre = (el: Element, base: DOMRect, dy = 0.5) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height * dy };
  };
  const nearestPerch = () => {
    const base = mapEl.getBoundingClientRect(), m = centre(micahEl, base);
    let best: { el: SVGGElement; d: number } | null = null;
    mapEl.querySelectorAll<SVGGElement>('.owl-perch').forEach((el) => {
      const p = centre(el, base);
      const d = Math.hypot(p.x - m.x, p.y - m.y);
      if (d < OWL_NEAR && (!best || d < best.d)) best = { el, d };
    });
    return (best as { el: SVGGElement } | null)?.el ?? null;
  };
  const land = () => {
    flyer?.getAnimations({ subtree: true }).forEach((an) => an.cancel());
    flyer?.remove();
    flyer = null;
    clearTimeout(hootTimer);
    layerTimers.forEach(clearTimeout);
    if (perch) perch.style.visibility = '';
  };
  // The whole flight is worked out up front and handed to the browser as transform animations
  // on plain HTML layers, so the phone's compositor flies the owl even while the main thread is
  // busy (scenery animations, Micah fidgeting). Nothing is measured or restyled per frame.
  const swoop = (el: SVGGElement) => {
    const base = mapEl.getBoundingClientRect();
    const home = centre(el, base, 0.55);
    const m = centre(micahEl, base, 0.42);
    perch = el;
    flyer = document.createElement('div');
    flyer.className = 'map-owl';
    flyer.setAttribute('aria-hidden', 'true');
    flyer.innerHTML = `<div class="owl-face"><svg class="owl-wings" viewBox="-30 -14 60 26">${owlSVG(true, 'wings')}</svg><svg viewBox="-30 -14 60 26">${owlSVG(true, 'body')}</svg></div>`;
    mapEl.appendChild(flyer);
    el.style.visibility = 'hidden';
    sfx.hoot();
    hootTimer = window.setTimeout(() => sfx.hoot(), OWL_FLIGHT * 0.5);

    const rx = 50, ry = 24, loops = 2, exitAngle = loops * Math.PI * 2;
    const enter = { x: m.x + rx, y: m.y };
    const out = { x: m.x + rx * Math.cos(exitAngle), y: m.y + ry * Math.sin(exitAngle) };
    const lift = (a: Pt, c: Pt) => ({ x: (a.x + c.x) / 2, y: Math.min(a.y, c.y) - 70 });
    const bez = (a: Pt, c: Pt, d: Pt, t: number) => ({
      x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * d.x,
      y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * d.y,
    });
    const at = (k: number): Pt & { front: boolean } => {
      if (k < 0.22) return { ...bez(home, lift(home, enter), enter, easeInOut(k / 0.22)), front: true };
      if (k < 0.8) {
        const a = ((k - 0.22) / 0.58) * exitAngle;
        // the lower half of each loop passes in front of Micah, the upper half behind her
        return { x: m.x + rx * Math.cos(a), y: m.y + ry * Math.sin(a) - 6 * Math.sin(a * 3), front: Math.sin(a) > 0 };
      }
      return { ...bez(out, lift(out, home), home, easeInOut((k - 0.8) / 0.2)), front: true };
    };
    const N = 120; // samples: a keyframe every ~35ms, linear in between, reads as a smooth curve
    const moves: Keyframe[] = [], faces: Keyframe[] = [], layers: { at: number; z: string }[] = [];
    let left: boolean | null = null, front: boolean | null = null, prev = at(0);
    for (let i = 0; i <= N; i++) {
      const k = i / N, p = at(k);
      moves.push({ offset: k, transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)` });
      const dx = p.x - prev.x;
      if (i === 0 || (Math.abs(dx) > 0.3 && dx < 0 !== left)) {
        if (i > 0) left = dx < 0; else left = at(1 / N).x < p.x;
        faces.push({ offset: k, transform: left ? 'scaleX(-1)' : 'scaleX(1)', easing: 'steps(1, end)' });
      }
      if (p.front !== front) {
        front = p.front;
        layers.push({ at: k * OWL_FLIGHT, z: front ? '3' : '1' });
      }
      prev = p;
    }
    const end = (list: Keyframe[]) => { if (list[list.length - 1].offset !== 1) list.push({ ...list[list.length - 1], offset: 1 }); return list; };
    const opts = { duration: OWL_FLIGHT, fill: 'forwards' as const };
    const flight = flyer.animate(moves, opts);
    flyer.firstElementChild!.animate(end(faces), opts);
    // Passing behind or in front of Micah is a handful of z-index swaps, set on timers rather than
    // as an animation so the browser doesn't recalculate styles on every frame of the flight.
    const f = flyer;
    layerTimers = layers.map((l) => window.setTimeout(() => { f.style.zIndex = l.z; }, l.at));
    flight.onfinish = land;
  };
  const tick = (delay: number) => {
    timer = window.setTimeout(() => {
      if (!micahEl.isConnected) return;
      const el = !document.hidden && !flyer && !document.querySelector('.modal-wrap') && !micahEl.classList.contains('walking') ? nearestPerch() : null;
      if (el) swoop(el);
      tick(el ? 9000 + Math.random() * 6000 : 2500);
    }, delay);
  };
  tick(firstDelay);
  return () => {
    clearTimeout(timer);
    land();
  };
}
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Once a player is hooked (3 levels in), suggest the Home Screen so the phone doesn't clear their save. */
function maybeNudgeInstall(): void {
  if (isInstalled() || save.seen.includes('install') || Object.keys(save.stars).length < 3) return;
  window.setTimeout(() => {
    if (document.querySelector('.modal-wrap') || !document.querySelector('.map-screen')) return;
    save.seen.push('install');
    persist(save);
    const m = modal(`
      <header class="modal-head">
        ${micahImg('modal-avatar cheer')}
        <div><p class="eyebrow">Keep your save safe</p><h2>Put Micah on your Home Screen</h2></div>
        <button class="close" aria-label="Close">${UI.close}</button>
      </header>
      <p class="body">Phones sometimes tidy away saved games for websites you haven\u2019t opened in a while. Add Micah to your Home Screen and she stays put, opens like an app and works offline.</p>
      ${installSteps()}
      ${canPrompt() ? '<button class="btn" data-act="install">Add to Home Screen</button>' : '<button class="btn" data-act="ok">Got it</button>'}`, () => {});
    m.querySelector('.close')!.addEventListener('click', () => m.remove());
    m.querySelector('[data-act="ok"]')?.addEventListener('click', () => m.remove());
    m.querySelector('[data-act="install"]')?.addEventListener('click', async () => {
      m.remove();
      if (await promptInstall()) toast('Micah is on your Home Screen.');
    });
  }, 900);
}

/** What happens when Micah wins the race to the thing that fell. */
const GULPS = [
  'Micah ate {x}. She regrets nothing.',
  'Gulp. That was {x}. Micah would like seconds.',
  'Too slow! Micah swallowed {x} whole.',
  'Micah ate {x}. Delicious, apparently.',
  '{x}? Gone. Micah is very proud of herself.',
];

const SCENERY_SOUNDS: Record<string, () => void> = {
  boing: () => sfx.pop(2),
  pop: () => sfx.pop(6),
  rustle: () => sfx.whoosh(),
  whoosh: () => sfx.whoosh(),
  flutter: () => sfx.select(),
  tweet: () => sfx.squirrel(),
  bark: () => sfx.bark(),
  woof: () => sfx.bark(),
  knock: () => sfx.step(),
  dig: () => sfx.step(),
  scuttle: () => sfx.step(),
  splash: () => sfx.splash(),
  chime: () => sfx.coin(),
  tap: () => sfx.tap(),
};
const playScenerySound = (name: string) => SCENERY_SOUNDS[name]?.();

// ───────────────────────────── Micah's Yard ─────────────────────────────

let yardArea: YardArea = 'back';
/** Photo mode: the yard without its buttons, a frame and caption, and a shutter. */
let yardPhoto = false;
/** Move mode: drag built things around the yard. */
let yardArrange = false;
let photoFrame: PhotoFrame | null = null;
/** null = the first suggested caption; '' = none; anything else is the player's choice. */
let photoCap: string | null = null;

/** Snack ids Micah has eaten in the yard (kept as tally counters, so cloud saves merge them). */
const ateList = (): string[] => SNACKS.filter((s) => (save.tally[`ate:${s.id}`] ?? 0) > 0).map((s) => s.id);

/** The yard follows the real clock. ?yardtime=day|dusk|night previews the others. */
function currentYardTime(): YardTime {
  const q = new URLSearchParams(location.search).get('yardtime');
  return q === 'day' || q === 'dusk' || q === 'night' ? q : NEWYEAR_PREVIEW ? 'night' : yardTime();
}

const ITEM_LINES: Record<string, string[]> = {
  gnome: ['He remembers the hat.'],
  pumpkin: ['Just one more bite.'],
  mailbox: ['No mail. Bark anyway.'],
  compost: ['Lunch!'],
  pond: ['The frog wins the staring contest.'],
  snowman: ['Someone ate his carrot nose.'],
  leafpile: ['Raked. Then not raked.'],
  tulips: ['She sniffed every one.'],
  xmastree: ['Presents! Sniff, sniff.'],
  stove: ['Toasty paws.'],
};

function showYard(): void {
  playMusic('map');
  const owned = save.decor;
  const left = starsToSpend(save);
  const time = currentYardTime();
  if (!areaOpen(AREAS.find((a) => a.id === yardArea)!, save.stars)) yardArea = 'back';
  const area = AREAS.find((a) => a.id === yardArea)!;
  const here = DECOR.filter((d) => d.area === area.id);
  const builtHere = here.filter((d) => owned.includes(d.id)).length;
  if (!builtHere) yardArrange = false;
  const movedHere = here.some((d) => save.layout[d.id]);
  const done = owned.length === DECOR.length;
  const ate = ateList();
  if (ensureBuried(save)) persist(save);
  const digAt = digSpot(save.dig);
  const digReady = digState(save) === 'ready';
  const season = yardSeason(new Date(), SEASON_PREVIEW);
  const snowy = season === 'winter';
  const giftDay = adventReady(save, new Date(), ADVENT_PREVIEW);
  const newYear = newYearNight(new Date(), NEWYEAR_PREVIEW);
  const fireworks = newYear && time !== 'day' && area.id !== 'porch' && area.id !== 'living';
  const nextLocked = AREAS.find((a) => !areaOpen(a, save.stars));
  const tabs = AREAS.map((a) => {
    const open = areaOpen(a, save.stars);
    const n = DECOR.filter((d) => d.area === a.id);
    const b = n.filter((d) => owned.includes(d.id)).length;
    return `<button class="yard-tab${a.id === area.id ? ' on' : ''}" data-area="${a.id}" role="tab" aria-selected="${a.id === area.id}" ${open ? '' : 'disabled'}>
      <b>${a.name}</b><span>${open ? `${b}/${n.length}` : `Level ${a.opensAt}`}</span></button>`;
  }).join('');
  const hint =
    area.id === 'back' && giftDay
      ? '<b>A present for Micah!</b> Tap it.'
      : area.id === 'back' && digReady
      ? '<b>Micah buried something!</b> Tap the mound.'
      : fireworks
      ? '<b>Happy New Year!</b> Tap the sky for fireworks.'
      : newYear
      ? '<b>Happy New Year!</b> Fireworks tonight.'
      : area.id === 'living'
      ? 'Stay cozy. Tap the window for rain.'
      : 'Tap to play. Catch snacks before Micah does!';
  const now = new Date();
  const caps = captionsFor({ area: area.id, areaName: area.name, snowy, season, date: now });
  const frame = photoFrame ?? defaultFrame(now);
  const cap = photoCap ?? caps[0];
  const cared = careToday(save);
  const careTray = yardPhoto || yardArrange ? '' : `<div class="care-tray" role="group" aria-label="Care for Micah">${CARE.map((c) => {
    const open = careOpen(c.id, time);
    const did = cared.includes(c.id);
    return `<button class="care-btn${did ? ' done' : ''}${open ? '' : ' shut'}" data-care="${c.id}" aria-label="${c.name}${did ? ', done today' : open ? '' : ', after sunset'}">${CARE_ICONS[c.id]}</button>`;
  }).join('')}</div>`;
  const sceneHtml = `<div class="yard-frame">${careTray}${yardScene(owned, costumeUrl(save.costume), { area: area.id, time, ate, dig: { x: digAt[0], y: digAt[1], ready: digReady }, gift: giftDay, snowy, season, layout: save.layout, fireworks })}${season !== 'summer' && area.id !== 'living' ? '<canvas class="yard-snow" aria-hidden="true"></canvas>' : ''}</div>`;
  const chip = (kind: string, value: string, label: string, on: boolean) =>
    `<button class="chip${on ? ' on' : ''}" data-${kind}="${value}" aria-pressed="${on}">${label}</button>`;
  const photoPanel = `
        <div class="photo-panel">
          <button class="shutter" data-act="snap" aria-label="Take the photo">${UI.camera}</button>
          <div class="chip-row" role="group" aria-label="Frame">${FRAMES.map((f) => chip('frame', f.id, f.name, f.id === frame)).join('')}</div>
          <div class="chip-row" role="group" aria-label="Caption">${caps.map((c) => chip('cap', c, c, c === cap)).join('')}${chip('cap', '', 'No caption', cap === '')}</div>
          <input class="photo-input" maxlength="28" placeholder="Or write your own" aria-label="Your own caption" value="${caps.includes(cap) ? '' : cap.replace(/"/g, '&quot;')}">
        </div>`;
  const screen = h(`
    <div class="screen yard-screen${yardPhoto ? ' photo-on' : ''}${yardArrange ? ' arrange-on' : ''}">
      <header class="topbar">
        ${yardArrange
          ? `<button class="round-btn" data-act="arrange-done" aria-label="Done moving things">${UI.check}</button>
        <div class="brand"><span>Move things</span></div><span class="topbar-gap"></span>`
          : yardPhoto
          ? `<button class="round-btn" data-act="photo-close" aria-label="Close photo mode">${UI.close}</button>
        <div class="brand"><span>Photo mode</span></div><span class="topbar-gap"></span>`
          : `<button class="round-btn" data-act="back" aria-label="Back to map">${UI.back}</button>
        <div class="brand"><span>Micah's Yard</span></div>
        <div class="wallet star-wallet" aria-label="${left} stars to spend"><span class="star-pill">${UI.star}</span><b>${left}</b></div>`}
      </header>
      <div class="yard-body">
        <div class="yard-tabs" role="tablist" aria-label="Parts of the yard">${tabs}</div>
        ${yardArrange
          ? `${sceneHtml}
        <p class="yard-hint">Drag things to move them.</p>
        <div class="yard-actions">
          <button class="btn secondary" data-act="arrange-reset" ${movedHere ? '' : 'disabled'}>Reset</button>
          <button class="btn" data-act="arrange-done">${UI.check}Done</button>
        </div>`
          : yardPhoto
          ? `<div class="photo-card frame-${frame}">${sceneHtml}<p class="photo-cap">${cap}</p><p class="photo-date">${now.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })} \u00b7 Micah Madness</p></div>
        ${photoPanel}`
          : `${sceneHtml}
        <p class="yard-hint">${hint}</p>
        <div class="yard-actions">
          <button class="btn secondary" data-act="closet">${micahImg('')}Dress up</button>
          <button class="btn secondary" data-act="photo">${UI.camera}Photo</button>
          <button class="btn secondary" data-act="arrange" ${builtHere ? '' : 'disabled'} aria-label="Move things around">${UI.move}Move</button>
        </div>`}
        ${yardPhoto || yardArrange ? '' : `<div class="yard-progress">
          <p><b>${owned.length} of ${DECOR.length}</b> built</p>
          <div class="bar"><i style="width:${(owned.length / DECOR.length) * 100}%"></i></div>
        </div>
        <p class="notice">${
          done
            ? 'All built! Nice work.'
            : builtHere === here.length && nextLocked
              ? `All built here. ${nextLocked.name} opens at level ${nextLocked.opensAt}.`
              : left
                ? 'Spend stars from levels to build.'
                : 'No stars yet. Win levels to earn them.'
        }</p>
        <ul class="shop-list">
          ${here.map((d) => {
            const has = owned.includes(d.id);
            return `<li class="${has ? 'owned' : ''}" data-id="${d.id}">
              ${svg(d.svg, 'booster-icon')}
              <div class="shop-info"><b>${d.name}</b><span>${d.desc}</span></div>
              ${has
                ? `<span class="built">${UI.check}Built</span>`
                : `<button class="buy" data-id="${d.id}" aria-label="Build ${d.name} for ${d.cost} stars" ${left < d.cost ? 'disabled' : ''}><span class="star-pill">${UI.star}</span>${d.cost}</button>`}
            </li>`;
          }).join('')}
        </ul>`}
      </div>
    </div>`);
  screen.querySelector('[data-act="back"]')?.addEventListener('click', () => showMap());
  screen.querySelector('[data-act="closet"]')?.addEventListener('click', () => showWardrobe(() => showYard()));
  screen.querySelector('[data-act="photo"]')?.addEventListener('click', () => {
    yardPhoto = true;
    showYard();
  });
  screen.querySelector('[data-act="photo-close"]')?.addEventListener('click', () => {
    yardPhoto = false;
    showYard();
  });
  screen.querySelector('[data-act="arrange"]')?.addEventListener('click', () => {
    yardArrange = true;
    sfx.select();
    showYard();
  });
  screen.querySelectorAll('[data-act="arrange-done"]').forEach((b) =>
    b.addEventListener('click', () => {
      yardArrange = false;
      sfx.select();
      showYard();
    }),
  );
  screen.querySelector('[data-act="arrange-reset"]')?.addEventListener('click', () => {
    for (const d of here) delete save.layout[d.id];
    persist(save);
    sfx.whoosh();
    showYard();
  });
  if (yardPhoto) wirePhoto(screen, caps);
  screen.querySelectorAll<HTMLButtonElement>('.yard-tab').forEach((b) =>
    b.addEventListener('click', () => {
      if (b.disabled || b.dataset.area === yardArea) return;
      yardArea = b.dataset.area as YardArea;
      sfx.select();
      showYard();
    }),
  );
  screen.querySelectorAll<HTMLButtonElement>('.buy').forEach((b) =>
    b.addEventListener('click', () => {
      const d = DECOR.find((x) => x.id === b.dataset.id)!;
      if (starsToSpend(save) < d.cost || save.decor.includes(d.id)) return;
      save.spentStars += d.cost;
      save.decor.push(d.id);
      const tags = awardBadges(save);
      persist(save);
      sfx.build();
      showYard();
      const row = app.querySelector(`.shop-list li[data-id="${d.id}"]`);
      pop(row?.querySelector('.booster-icon'));
      pop(row?.querySelector('.built'));
      celebrate(tags);
    }),
  );
  let stopRoam: (() => void) | null = null;
  let arkLine = 0;
  const arkLines = noahsArk().say ?? [];
  mount(screen, () => {
    stopRoam?.();
    setRain(false);
  });
  const sceneEl = screen.querySelector<SVGSVGElement>('.yard-scene')!;
  // Rain on the Living Room window: some days it just rains, and Relax brings it too.
  const raining = area.id === 'living' && (rainPick ?? (RAIN_PREVIEW || save.relax || (rainyDay() && season !== 'winter')));
  sceneEl.classList.toggle('rain-on', raining);
  setRain(raining);
  if (yardArrange) {
    // Micah and Yoshi wait while things are moved; each drop is saved straight away.
    stopRoam = startArrange(sceneEl, placeDecor(save.layout).filter((d) => d.area === area.id && owned.includes(d.id)), {
      onLift: () => {
        sfx.select();
        haptic.tick();
      },
      onDrop: (id, x, y) => {
        save.layout[id] = [x, y];
        persist(save);
        sfx.step();
        screen.querySelector<HTMLButtonElement>('[data-act="arrange-reset"]')?.removeAttribute('disabled');
      },
    });
  } else stopRoam = startYard(sceneEl, owned, sfx, {
    onYoshi: () => {
      bump(save, 'yoshi');
      const tags = awardBadges(save);
      persist(save);
      haptic.tick();
      toast(YOSHI_YARD[((save.tally.yoshi ?? 1) - 1) % YOSHI_YARD.length]);
      if (tags.length) window.setTimeout(() => celebrate(tags), 1200);
    },
    onButtercup: () => {
      bump(save, 'buttercup');
      const tags = awardBadges(save);
      persist(save);
      haptic.tick();
      toast(BUTTERCUP_YARD[((save.tally.buttercup ?? 1) - 1) % BUTTERCUP_YARD.length]);
      if (tags.length) window.setTimeout(() => celebrate(tags), 1200);
    },
    onDig: () => {
      const prize = claimDig(save);
      if (!prize) {
        toast('Come back tomorrow to dig it up.');
        return null;
      }
      const tags = awardBadges(save);
      persist(save);
      sfx.build();
      haptic.tick();
      toast(prize.kind === 'booster' ? prizeText(prize) : `${icon('biscuit', 'biscuit-icon')} ${prizeText(prize)}`);
      if (tags.length) window.setTimeout(() => celebrate(tags), 1400);
      const hintEl = screen.querySelector('.yard-hint');
      if (hintEl) hintEl.textContent = 'Tap to play. Catch snacks before Micah does!';
      const [nx, ny] = digSpot(save.dig);
      const mound = sceneEl.querySelector<SVGGElement>('.dig-mound');
      if (mound) {
        // The old hole is filled in and a fresh mound appears where she buries tomorrow's.
        window.setTimeout(() => {
          mound.classList.remove('ready');
          mound.setAttribute('transform', `translate(${nx} ${ny})`);
          mound.setAttribute('aria-label', 'Micah\u2019s dig spot: freshly buried, come back tomorrow');
          mound.innerHTML = moundSVG(false);
        }, 2600);
      }
      return { x: nx, y: ny };
    },
    onGift: () => {
      const got = openAdvent(save, new Date(), ADVENT_PREVIEW);
      if (!got) return;
      persist(save);
      sfx.build();
      haptic.tick();
      const { prize } = got;
      toast(prize.kind === 'booster' ? adventText(prize) : `${icon('biscuit', 'biscuit-icon')} ${adventText(prize)}`);
      if (prize.kind === 'outfit') window.setTimeout(() => toast('It’s in Micah’s Closet.'), 2600);
      const hintEl = screen.querySelector('.yard-hint');
      if (hintEl) hintEl.innerHTML = digState(save) === 'ready' ? '<b>Micah buried something!</b> Tap the mound.' : 'Tap to play. Catch snacks before Micah does!';
    },
    onRain: (on) => {
      rainPick = on;
      setRain(on);
      haptic.tick();
    },
    onArk: () => {
      haptic.tick();
      toast(arkLines[arkLine++ % arkLines.length]);
    },
    onSquirrelSpotted: () => {
      if ((save.tally.squirrels ?? 0) < 3) toast('Squirrel! Tap it!');
    },
    onBoop: () => haptic.tick(),
    onSquirrel: (boops) => {
      const pay = finishChase(save, boops);
      const tags = awardBadges(save);
      persist(save);
      if (pay) sfx.coin();
      toast(pay ? `${icon('biscuit', 'biscuit-icon')} ${chaseText(boops)}` : chaseText(boops));
      if (tags.length) window.setTimeout(() => celebrate(tags), 1400);
    },
    onItem: (id) => {
      if (id === 'shelf') {
        const n = ateList().length;
        toast(n ? `Micah has eaten ${n} of ${SNACKS.length}.` : 'Nothing on the shelf yet.');
      } else if (ITEM_LINES[id]) toast(ITEM_LINES[id][0]);
    },
    onSnack: (snack, saved) => {
      bump(save, saved ? 'saves' : 'gulps');
      if (saved) save.biscuits += 2;
      const first = !saved && !(save.tally[`ate:${snack.id}`] ?? 0);
      if (!saved) bump(save, `ate:${snack.id}`);
      const tags = awardBadges(save);
      persist(save);
      haptic.tick();
      if (saved) toast(`${icon('biscuit', 'biscuit-icon')} Saved ${snack.name}! +2 biscuits`);
      else if (first && save.decor.includes('shelf')) toast(`New on the shelf: ${snack.name}!`);
      else {
        const line = GULPS[(save.tally.gulps ?? 1) % GULPS.length].replace('{x}', snack.name);
        toast(line[0].toUpperCase() + line.slice(1));
      }
      // Put it on the shelf right away.
      const shelf = sceneEl.querySelector('.yard-item[data-id="shelf"] .yard-item-art');
      if (first && shelf) shelf.innerHTML = museum(ateList());
      if (tags.length) window.setTimeout(() => celebrate(tags), 1200);
    },
  }, { area: area.id, time, snowy, layout: save.layout, squirrelSoon: new URLSearchParams(location.search).has('squirrel'), fireworks });
  const yardCtl = yardArrange ? null : (stopRoam as ReturnType<typeof startYard>);
  screen.querySelectorAll<HTMLButtonElement>('.care-btn').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.care as (typeof CARE)[number]['id'];
      if (!careOpen(id, time)) {
        sfx.select();
        toast('Bedtime is after sunset.');
        return;
      }
      const paid = doCare(save, id, time);
      const tags = awardBadges(save);
      persist(save);
      haptic.tick();
      yardCtl?.care(id);
      b.classList.add('done');
      b.setAttribute('aria-label', `${CARE.find((c) => c.id === id)!.name}, done today`);
      if (paid) sfx.coin();
      const line = careLine(id, paid, save.tally.cares ?? 0);
      toast(paid ? `${icon('biscuit', 'biscuit-icon')} ${line} +${paid}` : line);
      if (tags.length) window.setTimeout(() => celebrate(tags), 1400);
    }),
  );
  const snowCanvas = screen.querySelector<HTMLCanvasElement>('.yard-snow');
  if (snowCanvas) {
    const stopSnow = startSnow(snowCanvas, screen.querySelector<HTMLElement>('.yard-frame')!, season === 'fall' ? 'leaves' : season === 'spring' ? 'petals' : 'snow');
    const stopYard = stopRoam;
    stopRoam = () => { stopSnow(); stopYard(); };
  }
}

/** Photo mode controls: frame and caption change the card in place (Micah keeps doing her thing). */
function wirePhoto(screen: HTMLElement, caps: string[]): void {
  const card = screen.querySelector<HTMLElement>('.photo-card')!;
  const capEl = card.querySelector<HTMLElement>('.photo-cap')!;
  const input = screen.querySelector<HTMLInputElement>('.photo-input')!;
  const setCap = (c: string) => {
    photoCap = c;
    capEl.textContent = c;
    capEl.hidden = !c;
    screen.querySelectorAll<HTMLButtonElement>('[data-cap]').forEach((b) => {
      const on = b.dataset.cap === c && (c !== '' || !input.value.trim());
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };
  capEl.hidden = !capEl.textContent;
  screen.querySelectorAll<HTMLButtonElement>('[data-frame]').forEach((b) =>
    b.addEventListener('click', () => {
      photoFrame = b.dataset.frame as PhotoFrame;
      card.className = `photo-card frame-${photoFrame}`;
      screen.querySelectorAll<HTMLButtonElement>('[data-frame]').forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
    }),
  );
  screen.querySelectorAll<HTMLButtonElement>('[data-cap]').forEach((b) =>
    b.addEventListener('click', () => {
      input.value = '';
      setCap(b.dataset.cap!);
    }),
  );
  input.addEventListener('input', () => setCap(input.value.trim() || caps[0]));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur();
  });
  let busy = false;
  screen.querySelector('[data-act="snap"]')!.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    const frameEl = screen.querySelector<HTMLElement>('.yard-frame')!;
    sfx.shutter();
    haptic.tick();
    frameEl.classList.remove('flash');
    void frameEl.offsetWidth;
    frameEl.classList.add('flash');
    try {
      const shot = await snapScene(frameEl.querySelector<SVGSVGElement>('.yard-scene')!, frameEl.querySelector<HTMLCanvasElement>('.yard-snow'));
      const blob = await framePhoto(shot, photoFrame ?? defaultFrame(new Date()), photoCap ?? caps[0]);
      if (!blob) throw new Error('no picture');
      bump(save, 'photos');
      persist(save);
      showPhoto(blob);
    } catch (err) {
      console.warn('photo failed', err);
      toast('Couldn\u2019t take the photo on this browser.');
    } finally {
      busy = false;
    }
  });
}

/** The photo you just took, ready to share or save. */
function showPhoto(blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const share = canSharePhoto();
  const m = modal(`
    <div class="modal-head">
      <div><p class="eyebrow">Photo mode</p><h2>Nice shot!</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <img class="photo-preview" src="${url}" alt="Your photo of Micah\u2019s yard">
    <div class="photo-btns">
      <button class="btn secondary" data-act="again">Again</button>
      <button class="btn" data-act="save">${share ? `${UI.share}Share` : 'Save photo'}</button>
    </div>`, () => URL.revokeObjectURL(url));
  const close = () => {
    m.remove();
    URL.revokeObjectURL(url);
  };
  m.querySelector('.close')!.addEventListener('click', close);
  m.querySelector('[data-act="again"]')!.addEventListener('click', close);
  m.querySelector('[data-act="save"]')!.addEventListener('click', async () => {
    const r = await savePhoto(blob);
    if (r === 'cancelled') return;
    close();
    if (r === 'saved') toast('Photo saved!');
    else if (r === 'failed') toast('Couldn\u2019t save the photo on this browser.');
  });
}

// ───────────────────────────── Wardrobe ─────────────────────────────

/** Highest level cleared so far (costumes unlock as you go). */
const clearedUpTo = () => unlockedUpTo(save) - 1;

function showWardrobe(onClose: () => void): void {
  const card = (c: Costume) => {
    const open = isUnlocked(c, clearedUpTo(), save.wardrobe);
    const wearing = save.costume === c.id;
    const price = 'biscuits' in c.unlock ? c.unlock.biscuits : 0;
    const state = wearing ? 'wearing' : open ? 'open' : price && save.biscuits >= price ? 'locked affordable' : 'locked';
    const label = wearing
      ? 'Wearing'
      : open
        ? 'Wear'
        : price
          ? `${icon('biscuit', 'biscuit-icon')}${price}`
          : `${UI.lock}${unlockText(c)}`;
    return `<li><button class="${state}" data-id="${c.id}" aria-pressed="${wearing}" aria-label="${c.name}: ${open ? (wearing ? 'wearing' : 'wear') : unlockText(c)}">
      <img src="${costumeUrl(c.id)}" alt="" draggable="false"><b>${c.name}</b><small>${label}</small></button></li>`;
  };
  const render = () => {
    const c = costumeById(save.costume);
    return `
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">Micah\u2019s closet</p><h2>${c.name}</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">${c.desc} Win more outfits, or buy them. You have ${save.biscuits} biscuits.</p>
    <ul class="wardrobe">${COSTUMES.map(card).join('')}</ul>`;
  };
  const m = modal(render(), onClose);
  const close = () => (m.remove(), onClose());
  const wire = () => {
    m.querySelector('.close')!.addEventListener('click', close);
    m.querySelectorAll<HTMLButtonElement>('.wardrobe button').forEach((b) =>
      b.addEventListener('click', () => {
        const c = costumeById(b.dataset.id!);
        if (!isUnlocked(c, clearedUpTo(), save.wardrobe)) {
          if (!('biscuits' in c.unlock)) {
            sfx.warn();
            toast(`<span><b>${c.name}</b>: ${unlockText(c)}.</span>`);
            return;
          }
          if (save.biscuits < c.unlock.biscuits) {
            sfx.warn();
            toast(`<span>You need ${c.unlock.biscuits - save.biscuits} more biscuits for <b>${c.name}</b>.</span>`);
            return;
          }
          save.biscuits -= c.unlock.biscuits;
          save.wardrobe.push(c.id);
          sfx.coin();
        } else {
          sfx.select();
        }
        save.costume = c.id;
        persist(save);
        m.querySelector('.modal')!.innerHTML = render();
        wire();
        pop(m.querySelector('.modal-head .modal-avatar'));
      }),
    );
  };
  wire();
}

// ───────────────────────────── Daily treat ─────────────────────────────

function showDaily(): void {
  const day = dailyClaimable(save);
  const current = day || save.daily.day;
  const m = modal(`
    <div class="modal-head">
      ${icon('treat', 'modal-avatar')}
      <div><p class="eyebrow">Every day</p><h2>Daily treat</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">One treat a day. Bigger each day in a row.</p>
    <ol class="daily-grid">
      ${DAILY_REWARDS.map((r, i) => {
        const n = i + 1;
        const state = n < current || (!day && n === current) ? 'claimed' : n === current ? 'today' : '';
        return `<li class="${state}"><small>Day ${n}</small>${r.booster ? icon(r.booster, 'booster-icon') : icon('biscuit', 'booster-icon')}<span>${r.label}</span></li>`;
      }).join('')}
    </ol>
    ${day
      ? `<button class="btn claim">Claim day ${day}: ${DAILY_REWARDS[day - 1].label}</button>`
      : `<p class="notice">Today's treat is claimed. Come back tomorrow for day ${(save.daily.day % 7) + 1}.</p>`}`,
    () => showMap(),
  );
  m.querySelector('.close')!.addEventListener('click', () => (m.remove(), showMap()));
  m.querySelector('.claim')?.addEventListener('click', () => {
    claimDaily(save);
    const tags = awardBadges(save);
    persist(save);
    sfx.coin();
    m.remove();
    showDaily();
    const li = document.querySelectorAll('.daily-grid li')[save.daily.day - 1];
    pop(li?.querySelector('.booster-icon'));
    floatLabel(li, '+1');
    celebrate(tags);
  });
}

// ───────────────────────────── Modals ─────────────────────────────

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
const appHeight = () =>
  standaloneHeight({
    standalone: isStandalone(),
    portrait: window.matchMedia?.('(orientation: portrait)').matches ?? window.innerHeight >= window.innerWidth,
    innerWidth: window.innerWidth, innerHeight: window.innerHeight, screenW: window.screen.width, screenH: window.screen.height,
  });

// The visible height on iPhone Safari changes as its toolbars show and hide; pop-ups size to it.
const syncViewportHeight = () => {
  const root = document.documentElement.style;
  const full = appHeight();
  if (full) root.setProperty('--app-h', `${full}px`);
  else root.removeProperty('--app-h');
  document.documentElement.classList.toggle('full-app', !!full);
  root.setProperty('--vvh', `${full ?? Math.round(window.visualViewport ? window.visualViewport.height * window.visualViewport.scale : window.innerHeight)}px`);
};
syncViewportHeight();
window.visualViewport?.addEventListener('resize', syncViewportHeight);
window.addEventListener('resize', syncViewportHeight);

let dialogCount = 0;
function modal(inner: string, onClose?: () => void): HTMLElement {
  const m = h(`<div class="modal-wrap"><div class="modal">${inner}</div></div>`);
  if (onClose) {
    m.addEventListener('click', (e) => {
      if (e.target === m) {
        m.remove();
        onClose();
      }
    });
  }
  // A lone main button at the end becomes a sticky footer, so it never scrolls out of view.
  const last = m.querySelector('.modal')!.lastElementChild;
  if (last?.classList.contains('btn')) {
    const foot = document.createElement('div');
    foot.className = 'actions';
    last.replaceWith(foot);
    foot.append(last);
  }
  const box = m.querySelector<HTMLElement>('.modal')!;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  // Screen readers announce the pop-up by its heading.
  const title = box.querySelector('h2');
  if (title) {
    title.id ||= `dlg-${++dialogCount}`;
    box.setAttribute('aria-labelledby', title.id);
  }
  // Everything behind the pop-up is out of reach (tab, screen reader) until it closes,
  // then focus goes back to whatever opened it.
  const opener = document.activeElement as HTMLElement | null;
  // The screen behind may be redrawn while the pop-up is open, so remember how to find the opener again.
  const openerSel = opener?.dataset.act ? `[data-act="${opener.dataset.act}"]` : opener?.dataset.level ? `[data-level="${opener.dataset.level}"]` : '';
  const behind = [...document.body.children].filter((el): el is HTMLElement => el instanceof HTMLElement && !el.inert && !el.classList.contains('tag-card'));
  behind.forEach((el) => (el.inert = true));
  new MutationObserver((_, obs) => {
    if (m.isConnected) return;
    obs.disconnect();
    behind.forEach((el) => (el.inert = false));
    if (document.activeElement && document.activeElement !== document.body) return;
    const back = opener?.isConnected ? opener : openerSel ? document.querySelector<HTMLElement>(`#app ${openerSel}`) : null;
    back?.focus({ preventScroll: true });
  }).observe(document.body, { childList: true });
  document.body.append(m);
  // Keyboard: focus starts inside the pop-up, Escape closes it the same way the close button does.
  // Focus starts on the main action when there is one (Enter plays), otherwise on Close.
  requestAnimationFrame(() =>
    (box.querySelector<HTMLElement>('.modal > .actions:last-child .btn:not(.danger)') ?? box.querySelector<HTMLElement>('.close, button'))?.focus({ preventScroll: true }),
  );
  const onKey = (e: KeyboardEvent) => {
    if (!m.isConnected) return document.removeEventListener('keydown', onKey);
    // The top pop-up is the last .modal-wrap (a collar tag card may sit after it in the page).
    if (e.key !== 'Escape' || [...document.querySelectorAll('.modal-wrap')].pop() !== m) return;
    const close = m.querySelector<HTMLButtonElement>('.close');
    if (close) close.click();
    else if (onClose) (m.remove(), onClose());
  };
  document.addEventListener('keydown', onKey);
  return m;
}

function showLevelIntro(level: Level): void {
  snowy = !!level.snow;
  if (level.boss) bossNow = level.boss.who;
  const picks: Record<'zoomies' | 'micah', boolean> = { zoomies: false, micah: false };
  const zone = ZONES[level.zone];
  const m = modal(
    `
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">${isWinterLevel(level) ? 'Micah\u2019s Winter' : isArkLevel(level) ? 'Noah\u2019s Ark' : isDailyLevel(level) ? dailyDate() : isEndlessLevel(level) ? 'Endless Walk' : zone.name}${level.merge ? ' \u00b7 Merge level' : level.stage2 ? ' \u00b7 Two parts' : ''}</p><h2>${levelTitle(level)}</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <section>
      <h3>Goal</h3>
      <ul class="goal-list">${level.goals.map((g) => `<li>${goalIcon(g)}<span>${goalText(g)}</span></li>`).join('')}</ul>
      ${level.stage2 ? `<h3>Then part 2</h3><ul class="goal-list part2">${level.stage2.goals.map((g) => `<li>${goalIcon(g)}<span>${goalText(g)}</span></li>`).join('')}</ul>` : ''}
      <p class="meta-row">You have <b>${level.moves} moves</b>${level.stage2 ? `<span>(+${level.stage2.moves} in part 2)</span>` : ''}${save.best[level.id] ? ` · Best score <b>${save.best[level.id].toLocaleString()}</b>` : ''}</p>
    </section>
    ${TIPS[level.id] || level.merge ? `<p class="tip"><b>Tip</b>${TIPS[level.id] ?? 'Tap a piece, then one just like it, to merge them.'}</p>` : ''}
    ${restableLevel(level) && save.rest?.[level.id]?.some((p) => p > 0) ? '<p class="rest-note">Micah\u2019s rested. Goals start partly done.</p>' : ''}
    ${streakZoomies()
      ? `<p class="streak">${icon('zoomies', 'booster-icon')}<span><b>${save.winStreak} win streak:</b> ${streakZoomies()} free Zoomies to start.</span></p>`
      : ''}
    <section>
      <h3>Bring a booster</h3>
      <div class="booster-grid">
      ${(['zoomies', 'micah'] as const)
        .map(
          (id) => `<button class="pre-booster" data-id="${id}" ${save.inventory[id] ? '' : 'disabled'}>
            ${icon(id, 'booster-icon')}<b>${BOOSTERS[id].name}</b><small>${save.inventory[id] ? `${save.inventory[id]} left` : 'None left'}</small></button>`,
        )
        .join('')}
      </div>
    </section>
    <button class="btn play">${level.id === WEEKLY_ID || isDailyLevel(level) ? 'Start the walk' : isArkLevel(level) ? `Start ${levelTitle(level)}` : `Start ${levelTitle(level).toLowerCase()}`}</button>`,
    () => {},
  );
  m.querySelector('.close')!.addEventListener('click', () => m.remove());
  m.querySelectorAll<HTMLButtonElement>('.pre-booster').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.id as 'zoomies' | 'micah';
      picks[id] = !picks[id];
      b.classList.toggle('picked', picks[id]);
      b.querySelector('small')!.textContent = picks[id] ? 'Bringing it' : `${save.inventory[id]} left`;
    }),
  );
  m.querySelector('.play')!.addEventListener('click', () => {
    for (const id of ['zoomies', 'micah'] as const) if (picks[id]) save.inventory[id]--;
    persist(save);
    m.remove();
    sfx.start();
    startLevel(level, picks);
  });
}

function showShop(onClose: () => void): void {
  const render = () => `
    <div class="modal-head">
      ${icon('biscuit', 'modal-avatar')}
      <div><p class="eyebrow">Spend biscuits</p><h2>Treat Shop</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="wallet-row">${icon('biscuit', 'biscuit-icon')}${save.biscuits} biscuits</p>
    ${save.biscuits < Math.min(...Object.values(BOOSTERS).map((b) => b.price))
      ? '<p class="notice">You need more biscuits for anything here. Win a level to earn them: 10 per star, plus 20 the first time you clear it.</p>'
      : '<p class="notice">Win levels to earn biscuits: 10 per star, plus 20 the first time you clear a level.</p>'}
    <ul class="shop-list">
      ${(Object.keys(BOOSTERS) as BoosterId[])
        .map(
          (id) => `<li>
            ${icon(id, 'booster-icon')}
            <div class="shop-info"><b>${BOOSTERS[id].name}</b><span>${BOOSTERS[id].desc}</span><small>You have ${save.inventory[id]}</small></div>
            <button class="buy" data-id="${id}" aria-label="Buy ${BOOSTERS[id].name} for ${BOOSTERS[id].price} biscuits" ${save.biscuits < BOOSTERS[id].price ? 'disabled' : ''}>${icon('biscuit', 'biscuit-icon')}${BOOSTERS[id].price}</button>
          </li>`,
        )
        .join('')}
    </ul>`;
  const m = modal(render(), onClose);
  const wire = () => {
    m.querySelector('.close')!.addEventListener('click', () => {
      m.remove();
      onClose();
    });
    m.querySelectorAll<HTMLButtonElement>('.buy').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.id as BoosterId;
        if (save.biscuits < BOOSTERS[id].price) return;
        save.biscuits -= BOOSTERS[id].price;
        save.inventory[id]++;
        sfx.coin();
        persist(save);
        m.querySelector('.modal')!.innerHTML = render();
        wire();
        const row = m.querySelector(`.buy[data-id="${id}"]`)?.closest('li');
        pop(row?.querySelector('.booster-icon'));
        pop(row?.querySelector('.shop-info small'));
        pop(m.querySelector('.wallet-row .biscuit-icon'));
        floatLabel(row?.querySelector('.booster-icon'), '+1');
      }),
    );
  };
  wire();
}

// ───────────────────────────── Collar tags ─────────────────────────────

const tagSvg = (b: Badge, on: boolean) => `<svg viewBox="0 0 48 48" class="tag-icon" aria-hidden="true">
  <path d="M24 3 L41 13 V35 L24 45 L7 35 V13 Z" fill="${on ? b.color : '#d6e0e6'}" stroke="${on ? '#0f2a3d' : '#b6c3cc'}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="24" cy="11" r="3" fill="#fff" stroke="${on ? '#0f2a3d' : '#b6c3cc'}" stroke-width="2"/>
  ${on ? '<path d="M17 26 l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' : ''}
</svg>`;

function showCollar(): void {
  const owned = save.badges.length;
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">${owned} of ${BADGES.length} earned</p><h2>Micah\u2019s Collar</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">Every tag on Micah\u2019s collar pays out biscuits the moment you earn it.</p>
    <ul class="tag-list">
      ${BADGES.map((b) => {
        const on = save.badges.includes(b.id) || isEarned(b, save);
        const [cur, target] = b.progress(save);
        const pct = Math.min(100, Math.round((cur / target) * 100));
        return `<li class="${on ? 'on' : ''}">
          ${tagSvg(b, on)}
          <div class="tag-info"><b>${b.name}</b><span>${b.desc}</span>
            ${on ? '' : `<span class="tag-bar" role="progressbar" aria-label="${b.name} progress" aria-valuenow="${Math.min(cur, target)}" aria-valuemax="${target}"><i style="width:${pct}%"></i></span><small>${Math.min(cur, target)} / ${target}</small>`}
          </div>
          <span class="tag-reward">${on ? UI.check : `${icon('biscuit', 'biscuit-icon')}${b.reward}`}</span>
        </li>`;
      }).join('')}
    </ul>`, () => showMap());
  m.querySelector('.close')!.addEventListener('click', () => (m.remove(), showMap()));
}

// ───────────────────────────── Sticker book ─────────────────────────────

const stickerCard = (st: Sticker, big = false) =>
  `<figure class="sticker ${big ? 'big' : ''}" style="--tilt:${st.tilt}deg"><img src="${st.photo}" alt="Micah: ${st.title}" loading="lazy" draggable="false"><figcaption><b>${st.title}</b><span>${st.caption}</span></figcaption></figure>`;

function showAlbum(): void {
  const got = stickersEarned(save);
  markStickersSeen(save, got);
  persist(save);
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">${got.length} of ${STICKERS.length} stickers</p><h2>Micah\u2019s Album</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">Real photos of the real Micah. Finish an area of the map to stick the next one in.</p>
    <div class="album-grid">
      ${STICKERS.map((st) => (stickerEarned(save, st) ? stickerCard(st) : `<div class="sticker locked" style="--tilt:${st.tilt}deg">${UI.lock}<small>${stickerHint(st)}</small></div>`)).join('')}
      <div class="sticker soon"><small>More photos of Micah are on the way.</small></div>
    </div>`, () => showMap());
  m.querySelector('.close')!.addEventListener('click', () => (m.remove(), showMap()));
}

function revealSticker(st: Sticker): void {
  markStickersSeen(save, [st]);
  persist(save);
  sfx.star(3);
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar cheer')}
      <div><p class="eyebrow">Area ${st.area + 1} finished</p><h2>New sticker!</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <div class="sticker-reveal">${stickerCard(st, true)}</div>
    <div class="actions">
      <button class="btn" data-act="album">Open the album</button>
      <button class="btn secondary" data-act="ok">Back to the map</button>
    </div>`, () => showMap());
  const done = () => (m.remove(), showMap());
  m.querySelector('.close')!.addEventListener('click', done);
  m.querySelector('[data-act="ok"]')!.addEventListener('click', done);
  m.querySelector('[data-act="album"]')!.addEventListener('click', () => (m.remove(), showAlbum()));
}

/** Announce newly earned tags one after another. */
function celebrate(tags: Badge[]): void {
  if (!tags.length) return;
  // One card at the top for however many tags arrived, so nothing queues up over the buttons.
  document.querySelector('.tag-card')?.remove();
  const total = tags.reduce((t, b) => t + b.reward, 0);
  const names = tags.length === 1 ? tags[0].name : tags.length === 2 ? `${tags[0].name} and ${tags[1].name}` : `${tags[0].name}, ${tags[1].name} and ${tags.length - 2} more`;
  const card = h(`<div class="tag-card" role="status">
    <button class="tag-card-open" aria-label="Open Micah\u2019s Collar">
      <span class="tag-card-icons">${tags.slice(0, 3).map((b) => tagSvg(b, true)).join('')}</span>
      <span class="tag-card-text"><b>${tags.length === 1 ? 'New collar tag' : `${tags.length} new collar tags`}</b><span>${names}</span></span>
      <span class="tag-card-reward">+${total}${icon('biscuit', 'biscuit-icon')}</span>
    </button>
    <button class="tag-card-close" aria-label="Dismiss">${UI.close}</button>
  </div>`);
  const close = () => {
    card.classList.add('leaving');
    window.setTimeout(() => card.remove(), 200);
  };
  card.querySelector('.tag-card-close')!.addEventListener('click', close);
  card.querySelector('.tag-card-open')!.addEventListener('click', () => {
    card.remove();
    // Only jump to the collar from the map, never out of a level or a pop-up.
    if (document.querySelector('.map-screen') && !document.querySelector('.modal-wrap')) showCollar();
  });
  document.body.append(card);
  sfx.goal();
  window.setTimeout(close, 5000);
}

// ───────────────────────────── Settings ─────────────────────────────

const HOW_TO: [string, string][] = [
  ['Swap', 'Drag a piece onto a neighbour. Three or more in a line clears them.'],
  ['Zoomies', 'Four in a row. Clears its whole row or column.'],
  ['Big Bark', 'An L or T shape. Clears the 3×3 area around it.'],
  ['Micah', 'Five in a row. Swap her with any piece to clear every one of that kind.'],
  ['Mud', 'Make a match on a muddy square to wash it.'],
  ['Deep mud', 'Darker mud takes two washes: the first turns it into ordinary mud.'],
  ['Power-up goals', 'Some levels ask you to make Zoomies, Big Barks or Micah pieces.'],
  ['Yarn', 'A tangled piece can\u2019t be swapped. Match through it to untangle it.'],
  ['Soap bubbles', 'A piece in a bubble is too slippery to swap. A match on it or right beside it pops the bubble.'],
  ['Fallen leaves', 'Match on top of a leaf to rake it. Any move that rakes none blows one more leaf in.'],
  ['Junk', 'Get it to the bottom row and Micah eats it.'],
  ['Parcels', 'Too heavy to swap. A match beside one tears it open. Red tape takes two.'],
  ['Burrs', 'A burr pins a piece. Match next to it to pick it out. Pick none and it spreads.'],
  ['Buttercup and Yoshi', 'Clearing pieces fills a heart. Tap the friend: Buttercup hops a row, Yoshi dust-bathes a patch. Once a level.'],
  ['Stars', 'Spend them in Micah\u2019s Yard. Biscuits buy treats in the shop.'],
];

function showSettings(): void {
  const cleared = Object.keys(save.stars).length;
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">Micah Madness</p><h2>Settings</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <section>
      <button class="setting-row" data-act="sound" role="switch" aria-checked="${save.sound}">
        <span>${save.sound ? UI.soundOn : UI.soundOff}</span><b>Sound effects</b><i class="switch"></i>
      </button>
      <button class="setting-row" data-act="music" role="switch" aria-checked="${save.music}">
        <span>${save.music ? UI.musicOn : UI.musicOff}</span><b>Music</b><i class="switch"></i>
      </button>
      <button class="setting-row" data-act="relax" role="switch" aria-checked="${save.relax}">
        <span>${UI.relax}</span><b>Relax music</b><i class="switch"></i>
      </button>
      ${canVibrate() ? `<button class="setting-row" data-act="haptics" role="switch" aria-checked="${save.haptics}">
        <span>${UI.vibrate}</span><b>Vibration</b><i class="switch"></i>
      </button>` : ''}
      <p class="body setting-hint">No sound on iPhone? Check the volume and that the side switch isn\u2019t on silent.</p>
    </section>
    <section>
      <h3>Your progress</h3>
      <dl class="stat-rows">
        <dt>Levels cleared</dt><dd>${cleared} of ${LEVELS.length}</dd>
        <dt>Stars earned</dt><dd><span class="star-pill">${UI.star}</span>${totalStars(save)}</dd>
        <dt>Biscuits</dt><dd>${icon('biscuit', 'biscuit-icon')}${save.biscuits}</dd>
      </dl>
    </section>
    <section>
      <h3>How to play</h3>
      <dl class="how-to">${HOW_TO.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>
    </section>
    ${isInstalled() ? '' : `<section>
      <h3>Keep Micah on your phone</h3>
      <p class="body">Add Micah Madness to your Home Screen. It opens like an app, works offline, and your phone won\u2019t clear your progress.</p>
      ${canPrompt() ? '<button class="btn secondary" data-act="install">Add to Home Screen</button>' : installSteps()}
    </section>`}
    <section>
      <h3>Cloud save</h3>
      ${save.cloud
        ? `<p class="body">Cloud save is on. Progress saves online by itself. To play on another phone or computer, open Settings there and enter this code:</p>
           <p class="cloud-code" aria-label="Your cloud code">${prettyCode(save.cloud)}</p>
           <div class="pair"><button class="btn secondary" data-act="cloud-copy">${UI.copy}Copy code</button><button class="btn secondary" data-act="cloud-sync">Save now</button></div>
           <p class="body setting-hint">Keep this code to yourself: anyone with it can load your progress.</p>
           <button class="btn secondary" data-act="cloud-off">Turn off on this device</button>`
        : `<p class="body">Save your progress online so it follows you to any phone or computer, and is safe if this one is lost.</p>
           <button class="btn secondary" data-act="cloud-on">Turn on cloud save</button>
           <input class="code-input" data-act="cloud-code" placeholder="Enter a code" aria-label="Cloud code from another device" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14" />
           <button class="btn secondary" data-act="cloud-load">Load progress from this code</button>`}
      <p class="cloud-msg body" role="status"></p>
    </section>
    <section>
      <h3>No internet? Use a transfer code</h3>
      <p class="body">Copy your transfer code here, then paste it on the other device.</p>
      <button class="btn secondary" data-act="copy">${UI.copy}Copy transfer code</button>
      <textarea class="code-box" rows="3" placeholder="Paste a transfer code" aria-label="Transfer code" spellcheck="false" autocomplete="off"></textarea>
      <button class="btn secondary" data-act="load">Load this code</button>
      <p class="code-msg body" role="status"></p>
    </section>
    <section>
      <h3>Music by</h3>
      <p class="body setting-hint">MintoDog (map, Fetch, Birthday Zoomies), haruta (Puddle Hop), KiluaBoy (Rainy Day Sniffs), Tarush Singhal (winter) and Zane Little (relax). Rain by ylmir. All shared free on OpenGameArt.org. Thank you!</p>
    </section>
    <section>
      <h3>Start over</h3>
      <button class="btn secondary danger" data-act="reset">Erase all progress</button>
    </section>`, () => showMap());
  const msg = m.querySelector<HTMLElement>('.code-msg')!;
  const box = m.querySelector<HTMLTextAreaElement>('.code-box')!;
  m.querySelector('.close')!.addEventListener('click', () => (m.remove(), showMap()));

  const soundBtn = m.querySelector<HTMLButtonElement>('[data-act="sound"]')!;
  soundBtn.addEventListener('click', () => {
    save.sound = !save.sound;
    setSound(save.sound);
    persist(save);
    soundBtn.setAttribute('aria-checked', String(save.sound));
    soundBtn.querySelector('span')!.innerHTML = save.sound ? UI.soundOn : UI.soundOff;
    // The page-wide button listener plays the tap that confirms sound is back on.
  });
  const hapticBtn = m.querySelector<HTMLButtonElement>('[data-act="haptics"]');
  hapticBtn?.addEventListener('click', () => {
    save.haptics = !save.haptics;
    setHaptics(save.haptics);
    persist(save);
    hapticBtn.setAttribute('aria-checked', String(save.haptics));
    haptic.power();
  });
  m.querySelector('[data-act="install"]')?.addEventListener('click', async () => {
    if (await promptInstall()) toast('Micah is on your Home Screen.');
  });
  const musicBtn = m.querySelector<HTMLButtonElement>('[data-act="music"]')!;
  musicBtn.addEventListener('click', () => {
    save.music = !save.music;
    setRelaxMusic(save.relax);
    setMusic(save.music);
    persist(save);
    musicBtn.setAttribute('aria-checked', String(save.music));
    musicBtn.querySelector('span')!.innerHTML = save.music ? UI.musicOn : UI.musicOff;
  });
  const relaxBtn = m.querySelector<HTMLButtonElement>('[data-act="relax"]')!;
  relaxBtn.addEventListener('click', () => {
    save.relax = !save.relax;
    setRelaxMusic(save.relax);
    persist(save);
    relaxBtn.setAttribute('aria-checked', String(save.relax));
    if (save.relax && !save.music) toast('Turn Music on to hear it.');
  });

  const cloudMsg = m.querySelector<HTMLElement>('.cloud-msg')!;
  m.querySelector('[data-act="cloud-on"]')?.addEventListener('click', async () => {
    cloudMsg.textContent = 'Turning on\u2026';
    save.cloud = newCode();
    persist(save);
    if (await upload(save)) {
      m.remove();
      showSettings();
      toast('Cloud save is on.');
    } else {
      save.cloud = '';
      persist(save);
      cloudMsg.textContent = 'Couldn\u2019t reach the cloud. Check your internet and try again.';
    }
  });
  m.querySelector('[data-act="cloud-copy"]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prettyCode(save.cloud));
      cloudMsg.textContent = 'Code copied.';
    } catch {
      cloudMsg.textContent = 'Write the code down, or long-press it to copy.';
    }
  });
  m.querySelector('[data-act="cloud-sync"]')?.addEventListener('click', async () => {
    persist(save);
    cloudMsg.textContent = (await upload(save)) ? 'Saved to the cloud.' : 'Couldn\u2019t reach the cloud. It will try again later.';
  });
  m.querySelector('[data-act="cloud-off"]')?.addEventListener('click', () => {
    save.cloud = '';
    persist(save);
    m.remove();
    showSettings();
    toast('Cloud save is off on this device. Your online copy is still there.');
  });
  m.querySelector('[data-act="cloud-load"]')?.addEventListener('click', async () => {
    const input = m.querySelector<HTMLInputElement>('[data-act="cloud-code"]')!;
    const code = cleanCode(input.value);
    if (!validCode(code)) {
      cloudMsg.textContent = 'Cloud codes are 10 letters and numbers, like ABCDE-FGHJK.';
      sfx.bad();
      return;
    }
    cloudMsg.textContent = 'Fetching\u2026';
    const remote = await download(code);
    if (remote === 'missing') return void (cloudMsg.textContent = 'No progress is saved under that code.');
    if (!remote) return void (cloudMsg.textContent = 'Couldn\u2019t reach the cloud. Check your internet and try again.');
    adoptSave(remote);
    m.remove();
    showMap();
    const p = progressOf(remote);
    toast(`Progress loaded: ${p.levels} level${p.levels === 1 ? '' : 's'} cleared.`);
  });

  m.querySelector('[data-act="copy"]')!.addEventListener('click', async () => {
    const code = exportCode(save);
    box.value = code;
    try {
      await navigator.clipboard.writeText(code);
      msg.textContent = 'Copied. Paste it into Settings on your other device.';
    } catch {
      box.select();
      msg.textContent = 'Your code is in the box above. Select it and copy it.';
    }
  });

  m.querySelector('[data-act="load"]')!.addEventListener('click', () => {
    const incoming = importCode(box.value);
    if (!incoming) {
      msg.textContent = box.value.trim() ? 'That code didn\u2019t work. Check you copied all of it.' : 'Paste a transfer code first.';
      sfx.bad();
      haptic.bad();
      return;
    }
    const n = Object.keys(incoming.stars).length;
    save = incoming;
    setSound(save.sound);
    setRelaxMusic(save.relax);
    setMusic(save.music);
    persist(save);
    sfx.coin();
    m.remove();
    showMap();
    toast(`Progress loaded: ${n} level${n === 1 ? '' : 's'} cleared.`);
  });

  const reset = m.querySelector<HTMLButtonElement>('[data-act="reset"]')!;
  let armed = false;
  reset.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      reset.textContent = 'Tap again to erase everything';
      reset.classList.add('armed');
      window.setTimeout(() => {
        armed = false;
        reset.textContent = 'Erase all progress';
        reset.classList.remove('armed');
      }, 4000);
      return;
    }
    save = freshSave();
    setSound(save.sound);
    setRelaxMusic(save.relax);
    setMusic(save.music);
    persist(save);
    m.remove();
    showMap();
    toast('Progress erased. Micah is ready to start again.');
  });
}

function toast(html: string, cls = ''): void {
  document.querySelectorAll('.toast').forEach((old) => old.remove());
  const t = h(`<div class="toast ${cls}" role="status">${html}</div>`);
  document.body.append(t);
  window.setTimeout(() => t.remove(), 3200);
}

// ───────────────────────────── Weekly Walk ─────────────────────────────

/** Paw stamps toward the Rain Slicker; the newest one thumps down when just earned. */
function stampRow(stamps: number, fresh = false): string {
  const shown = Math.min(stamps, STAMPS_FOR_COAT);
  return Array.from({ length: STAMPS_FOR_COAT }, (_, i) => `<i class="stamp ${i < shown ? 'on' : ''} ${fresh && i === shown - 1 ? 'fresh' : ''}">${UI.paw}</i>`).join('');
}

function showWeekly(): void {
  const lv = weeklyLevel(save);
  const won = weeklyWonThisWeek(save);
  const coat = save.wardrobe.includes('raincoat');
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">New every Monday</p><h2>Weekly Walk</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">A remix of level ${lv.baseId}: the board is flipped and Micah wants different toys. Win it once this week for <b>${WEEKLY_BISCUITS} biscuits</b> and a paw stamp.</p>
    <section>
      <h3>Paw stamps</h3>
      <div class="stamp-row">${stampRow(save.weekly.stamps)}</div>
      <p class="body setting-hint">${coat ? 'You\u2019ve earned the Rain Slicker. Stamps keep counting for bragging rights.' : `Collect ${STAMPS_FOR_COAT} to win the <b>Rain Slicker</b> outfit.`}</p>
    </section>
    ${won ? '<p class="notice">This week\u2019s prize is claimed. You can still walk it again for fun.</p>' : ''}
    <button class="btn" data-act="go">${won ? 'Walk it again' : 'Let\u2019s go'}</button>`, () => {});
  m.querySelector('.close')!.addEventListener('click', () => m.remove());
  m.querySelector('[data-act="go"]')!.addEventListener('click', () => (m.remove(), showLevelIntro(lv)));
}

// ───────────────────────────── Daily and Endless Walks ─────────────────────────────

/** A little signpost: the Daily and Endless Walks. */
const WALK_ICON = `<svg class="walk-icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="14.5" y="6" width="3" height="24" rx="1.5" fill="#7a4f25"/><path d="M5 7h17l4 4-4 4H5z" fill="#ffd23f" stroke="#173a52" stroke-width="2" stroke-linejoin="round"/><path d="M27 16H10l-4 4 4 4h17z" fill="#fff" stroke="#173a52" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="11" r="1.6" fill="#e8352f"/><circle cx="15" cy="11" r="1.6" fill="#e8352f"/><circle cx="20" cy="20" r="1.6" fill="#e8352f"/><circle cx="16" cy="20" r="1.6" fill="#e8352f"/></svg>`;
const dailyDate = (now = new Date()) => now.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

/** After the map: today's puzzle, and the Endless Walk. */
function showWalks(): void {
  const today = dailyLevel();
  if (today.boss) bossNow = today.boss.who;
  const won = dailyWonToday(save);
  const streak = dailyStreak(save);
  const stage = save.walks.stage;
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">After the map</p><h2>Daily &amp; Endless</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <section class="walk-card daily-card">
      <div class="walk-top"><h3>Daily Walk</h3><small>${dailyDate()}</small></div>
      <ul class="walk-goals" aria-label="Today\u2019s goals">${today.goals.map((g) => `<li>${goalIcon(g)}</li>`).join('')}<li class="walk-moves"><b>${today.moves}</b><small>moves</small></li></ul>
      <p class="walk-note">${won ? 'Done today. New one tomorrow.' : `New every day. Win ${icon('biscuit', 'biscuit-icon')}<b>${DAILY_BISCUITS}</b>`}${streak ? ` <span class="walk-streak">${streak} day streak</span>` : ''}</p>
      <button class="btn ${won ? 'secondary' : ''}" data-act="daily-go">${won ? 'Play it again' : 'Play today\u2019s walk'}</button>
    </section>
    <section class="walk-card endless-card">
      <div class="walk-top"><h3>Endless Walk</h3>${save.walks.best ? `<small>Best: stage ${save.walks.best}</small>` : ''}</div>
      <p class="walk-note">New puzzles until you run out of moves. ${icon('biscuit', 'biscuit-icon')}<b>${STAGE_BISCUITS}</b> a stage.</p>
      <div class="pair">
        <button class="btn" data-act="walk-go">${stage ? `Go on: stage ${stage}` : 'Start walking'}</button>
        ${stage ? '<button class="btn secondary" data-act="walk-new">New walk</button>' : ''}
      </div>
    </section>`, () => {});
  m.querySelector('.close')!.addEventListener('click', () => m.remove());
  m.querySelector('[data-act="daily-go"]')!.addEventListener('click', () => (m.remove(), showLevelIntro(today)));
  const go = (fresh: boolean) => {
    if (fresh || !save.walks.stage) startWalk(save);
    persist(save);
    m.remove();
    showLevelIntro(endlessLevel(save.walks.seed, save.walks.stage));
  };
  m.querySelector('[data-act="walk-go"]')!.addEventListener('click', () => go(false));
  m.querySelector('[data-act="walk-new"]')?.addEventListener('click', () => go(true));
}

// ───────────────────────────── Micah's Winter ─────────────────────────────

function showWinter(): void {
  const won = winterWon(save);
  const next = winterNext(save);
  const prize = (id: string, at: number, name: string) => {
    const have = save.wardrobe.includes(id);
    return `<div class="winter-prize ${have ? 'have' : ''}"><img src="${costumeUrl(id)}" alt=""><span><b>${name}</b><small>${have ? 'In your Closet' : `Win ${at} levels`}</small></span></div>`;
  };
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">December only</p><h2>Micah\u2019s Winter</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">${WINTER_COUNT} snowy levels. <b>${WINTER_BISCUITS} biscuits</b> a win, and outfits to keep.</p>
    <div class="winter-grid">${WINTER_LEVELS.map((lv) => {
      const n = winterNumber(lv);
      const done = won.includes(n);
      const open = done || n === next;
      return `<button class="winter-node ${done ? 'done' : n === next ? 'current' : 'locked'}" data-n="${n}" ${open ? '' : 'disabled'} aria-label="Winter level ${n}${done ? ', won' : open ? '' : ', locked'}">${done ? UI.check : open ? n : UI.lock}</button>`;
    }).join('')}</div>
    <div class="winter-prizes">${prize('antlers', ANTLERS_AT, 'Reindeer Antlers')}${prize('santa', WINTER_COUNT, 'Santa Hat')}</div>
    ${next ? `<button class="btn" data-act="go">Play winter ${next}</button>` : '<p class="notice">You won every winter level! Tap any snowflake to play it again.</p>'}`, () => {});
  m.querySelector('.close')!.addEventListener('click', () => m.remove());
  m.querySelectorAll<HTMLButtonElement>('.winter-node').forEach((b) =>
    b.addEventListener('click', () => (m.remove(), showLevelIntro(WINTER_LEVELS[Number(b.dataset.n) - 1]))),
  );
  m.querySelector('[data-act="go"]')?.addEventListener('click', () => (m.remove(), showLevelIntro(WINTER_LEVELS[next - 1])));
}

// ───────────────────────────── Noah's Ark ─────────────────────────────

/** The falling-down house, small enough for a button. */
const ARK_ICON = `<path d="M10 48 L50 14 L90 48 Z" fill="#8a7a66" stroke="#3b2a1e" stroke-width="5" stroke-linejoin="round"/><path d="M50 14 L58 22" stroke="#3b2a1e" stroke-width="5"/><rect x="20" y="46" width="60" height="42" fill="#c9b79c" stroke="#3b2a1e" stroke-width="5" transform="rotate(3 50 67)"/><rect x="28" y="54" width="16" height="14" fill="#3b2a1e"/><path d="M25 58 L47 64 M25 64 L47 58" stroke="#d9a35a" stroke-width="4"/><rect x="56" y="60" width="14" height="28" fill="#5e4532"/><circle cx="62" cy="78" r="5" fill="#9aa0a8"/><circle cx="60" cy="77" r="1.4" fill="#111"/><circle cx="64" cy="77" r="1.4" fill="#111"/>`;

function showArk(): void {
  const next = arkNext(save);
  const prize = (id: string, at: number, name: string) => {
    const have = save.wardrobe.includes(id);
    return `<div class="winter-prize ${have ? 'have' : ''}"><img src="${costumeUrl(id)}" alt=""><span><b>${name}</b><small>${have ? 'In your Closet' : `Win ${at} levels`}</small></span></div>`;
  };
  const m = modal(`
    <div class="modal-head">
      ${micahImg('modal-avatar micah-idle')}
      <div><p class="eyebrow">Past level ${ARK_UNLOCK_LEVEL}</p><h2>Noah\u2019s Ark</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <p class="body">The raccoons living in Noah\u2019s Ark are throwing junk out the windows. Get it down to the bottom row and Micah will eat it, because Micah will eat anything. Each level you win pays <b>${ARK_BISCUITS} biscuits</b>.</p>
    <div class="winter-grid ark-grid">${ARK_LEVELS.map((lv) => {
      const n = arkNumber(lv);
      const done = save.ark.includes(n);
      const open = done || n === next;
      return `<button class="winter-node ${done ? 'done' : n === next ? 'current' : 'locked'}" data-n="${n}" ${open ? '' : 'disabled'} aria-label="Noah\u2019s Ark level ${n}${done ? ', won' : open ? '' : ', locked'}">${done ? UI.check : open ? n : UI.lock}</button>`;
    }).join('')}</div>
    <div class="winter-prizes">${prize('bandit', MASK_AT, 'Bandit Mask')}${prize('hardhat', ARK_COUNT, 'Hard Hat')}</div>
    ${next ? `<button class="btn" data-act="go">Play Noah\u2019s Ark ${next}</button>` : '<p class="notice">Every level won. The raccoons are out of junk, for now. Tap any number to play it again.</p>'}`, () => {});
  m.querySelector('.close')!.addEventListener('click', () => m.remove());
  m.querySelectorAll<HTMLButtonElement>('.winter-node').forEach((b) =>
    b.addEventListener('click', () => (m.remove(), showLevelIntro(ARK_LEVELS[Number(b.dataset.n) - 1]))),
  );
  m.querySelector('[data-act="go"]')?.addEventListener('click', () => (m.remove(), showLevelIntro(ARK_LEVELS[next - 1])));
}

/** New Year's: how Micah's Winter went, and its prizes. In the ?newyear preview nothing is saved. */
function showWrapUp(w: WrapUp): void {
  const got = NEWYEAR_PREVIEW ? { hat: !save.wardrobe.includes(NEW_YEAR_HAT), star: w.star && !save.wardrobe.includes(ADVENT_STAR) } : claimWrapUp(save, w);
  if (!got) return;
  if (!NEWYEAR_PREVIEW) persist(save);
  sfx.popper();
  window.setTimeout(() => sfx.star(3), 250);
  const gift = (id: string, name: string, line: string, missed = false) =>
    `<div class="winter-hello-gift${missed ? ' missed' : ''}"><img src="${costumeUrl(id)}" alt="Micah in the ${name}"><span><b>${name}</b><small>${line}</small></span></div>`;
  const fireworksNow = newYearNight(new Date(), NEWYEAR_PREVIEW) && currentYardTime() !== 'day';
  const m = modal(`
    <div class="modal-head">
      <img class="modal-avatar cheer" src="${costumeUrl(NEW_YEAR_HAT)}" alt="Micah in a New Year top hat">
      <div><p class="eyebrow">Happy New Year!</p><h2>Micah’s Winter, wrapped</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <div class="wrap-stats">
      <div><b>${w.opened}/24</b><small>presents opened</small></div>
      <div><b>${w.won}/${WINTER_COUNT}</b><small>snowy levels won</small></div>
    </div>
    <div class="wrap-gifts">
      ${w.biscuits ? `<div class="winter-hello-gift"><span class="wrap-biscuit">${icon('biscuit', 'booster-icon')}</span><span><b>+${w.biscuits} biscuits</b><small>${PER_PRESENT} for every present</small></span></div>` : ''}
      ${gift(NEW_YEAR_HAT, 'New Year Top Hat', got.hat ? 'New in Micah’s Closet' : 'Already in her Closet')}
      ${w.star
        ? gift(ADVENT_STAR, 'Tree Topper', got.star ? 'All 24 opened! New in her Closet' : 'Already in her Closet')
        : gift(ADVENT_STAR, 'Tree Topper', 'Open all 24 presents next December', true)}
    </div>
    <div class="actions">
      ${save.costume === NEW_YEAR_HAT ? '' : '<button class="btn" data-act="wear">Put the top hat on Micah</button>'}
      ${fireworksNow ? '<button class="btn secondary" data-act="yard">See the fireworks</button>' : '<button class="btn secondary" data-act="ok">Back to the map</button>'}
    </div>`, () => {});
  const close = () => m.remove();
  m.querySelector('.close')!.addEventListener('click', close);
  m.querySelector('[data-act="ok"]')?.addEventListener('click', close);
  m.querySelector('[data-act="yard"]')?.addEventListener('click', () => {
    m.remove();
    yardArea = 'back';
    showYard();
  });
  m.querySelector('[data-act="wear"]')?.addEventListener('click', () => {
    if (!save.wardrobe.includes(NEW_YEAR_HAT)) {
      // Preview only: the hat isn't really Micah's yet.
      m.remove();
      toast('Preview: the top hat arrives on New Year’s Eve.');
      return;
    }
    save.costume = NEW_YEAR_HAT;
    persist(save);
    m.remove();
    showMap();
    toast('<span>Micah is wearing her <b>New Year Top Hat</b>. Fancy!</span>');
  });
}

/** Once a winter: the snow has arrived, here is a gift, and here are the snowy levels. */
function showWinterHello(key: string): void {
  if (!save.seen.includes(key)) save.seen.push(key);
  const gifted = giveWinterGift(save);
  persist(save);
  sfx.star(3);
  const open = winterOpen(save, new Date(), WINTER_PREVIEW);
  const wearing = save.costume === WINTER_GIFT;
  const toGo = WINTER_UNLOCK - Object.values(save.stars).filter((v) => v > 0).length;
  const m = modal(`
    <div class="modal-head">
      <img class="modal-avatar cheer" src="${costumeUrl(WINTER_GIFT)}" alt="Micah in a red bobble hat and scarf">
      <div><p class="eyebrow">It’s snowing!</p><h2>Micah’s Winter is here</h2></div>
      <button class="close" aria-label="Close">${UI.close}</button>
    </div>
    <div class="winter-hello">
      <div class="winter-hello-gift"><img src="${costumeUrl(WINTER_GIFT)}" alt="Micah in a red bobble hat and scarf"><span><b>Holiday Knits</b><small>${gifted ? 'A gift for Micah. It’s in her Closet.' : 'Already in Micah’s Closet'}</small></span></div>
      <p class="body">${open
        ? `${WINTER_COUNT} snowy levels until 6 January. <b>${WINTER_BISCUITS} biscuits</b> each, plus outfits to win.`
        : `${WINTER_COUNT} snowy levels open after level ${WINTER_UNLOCK}. ${toGo === 1 ? 'Just 1 more to go!' : `${toGo} more to go!`}`}</p>
    </div>
    <div class="actions">
      ${wearing ? '' : '<button class="btn" data-act="wear">Put the knits on Micah</button>'}
      ${open ? `<button class="btn ${wearing ? '' : 'secondary'}" data-act="winter">See the winter levels</button>` : `<button class="btn ${wearing ? '' : 'secondary'}" data-act="ok">Back to the map</button>`}
    </div>`, () => {});
  const close = () => m.remove();
  m.querySelector('.close')!.addEventListener('click', close);
  m.querySelector('[data-act="ok"]')?.addEventListener('click', close);
  m.querySelector('[data-act="winter"]')?.addEventListener('click', () => (m.remove(), showWinter()));
  m.querySelector('[data-act="wear"]')?.addEventListener('click', () => {
    save.costume = WINTER_GIFT;
    persist(save);
    m.remove();
    showMap();
    toast('<span>Micah is wearing her <b>Holiday Knits</b>. Toasty!</span>');
  });
}

// ───────────────────────────── Sharing and the finale ─────────────────────────────

async function shareWin(card: { title: string; subtitle: string; stars: number; lines: [string, string][] }): Promise<void> {
  toast('Drawing your card\u2026');
  const result = await shareCard({ ...card, micah: costumeUrl(save.costume) });
  if (result === 'saved') toast('Saved your card. Send it to a friend!');
  else if (result === 'failed') toast('Couldn\u2019t make the card on this browser.');
}

const FINALE_BISCUITS = 300;

/** The end of the road (for now): every level done. */
function showFinale(): void {
  // Each finish has its own seen key and prize: 'finale' was level 60, 'finale80' the walk home, 'finale100' Moonlight Walk,
  // and from then on 'finale<last level>', so every new batch of levels pays out once more.
  const seenKey = `finale${LEVELS.length}`;
  const firstTime = !save.seen.includes(seenKey);
  if (firstTime) {
    save.seen.push(seenKey);
    save.biscuits += FINALE_BISCUITS;
    persist(save);
  }
  sfx.win();
  haptic.win();
  playMusic('map');
  const stars = totalStars(save);
  const confetti = Array.from({ length: 40 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.35}s;--c:${['#e8352f', '#ffd23f', '#5fc7f0', '#7ed36f', '#ff9cc8'][i % 5]}"></i>`).join('');
  const m = modal(`
    <div class="finale-top">
      <div class="finale-confetti" aria-hidden="true">${confetti}</div>
      <div class="finale-hero">
        <img class="finale-micah cheer" src="${costumeUrl('pjs')}" alt="Micah in her star-and-moon pyjamas" />
      </div>
    </div>
    <p class="eyebrow center">All ${ZONES.length} adventures done</p>
    <h2 class="center">Micah\u2019s big finish!</h2>
    <p class="body center">From the backyard all the way to ${ZONES[ZONES.length - 1].name}: all ${LEVELS.length} levels. Micah is in her pyjamas and off for a very long nap.</p>
    <dl class="stat-rows">
      <dt>Levels cleared</dt><dd>${LEVELS.length} of ${LEVELS.length}</dd>
      <dt>Stars earned</dt><dd><span class="star-pill">${UI.star}</span>${stars} of ${LEVELS.length * 3}</dd>
      ${firstTime ? `<dt>Finish prize</dt><dd>${icon('biscuit', 'biscuit-icon')}${FINALE_BISCUITS}</dd>` : ''}
    </dl>
    <p class="notice">More adventures are on their way. Replay any level for three stars.</p>
    <div class="actions">
      <button class="btn" data-act="map">Back to the map</button>
      <button class="btn secondary" data-act="share">${UI.share}Share Micah\u2019s big finish</button>
    </div>`, () => showMap(LEVELS.length));
  m.classList.add('finale-wrap');
  m.querySelector('[data-act="map"]')!.addEventListener('click', () => (m.remove(), showMap(LEVELS.length)));
  m.querySelector('[data-act="share"]')!.addEventListener('click', () =>
    shareWin({
      title: 'Every level cleared!',
      subtitle: 'Micah\u2019s big finish',
      stars: 3,
      lines: [
        ['Levels', `${LEVELS.length} of ${LEVELS.length}`],
        ['Stars', `${stars} of ${LEVELS.length * 3}`],
        ['Outfit earned', 'Cozy Pyjamas'],
      ],
    }),
  );
}

// ───────────────────────────── Game screen ─────────────────────────────

const PARCEL_LINES = ['Micah signed for it.', 'Shredded!', 'Cardboard is her favourite snack.', 'Was it for Micah? It is now.'];
/** Micah's first line in a level: short, since the goal chips already show the goals. */
const START_LINES = ['Let\u2019s go!', 'Ready, set, sniff!', 'Here we go!', 'Micah\u2019s ready!', 'Paws ready!'];
const CHEERS = ['Good match!', 'Woof!', 'Treat time!', 'Wag wag!', 'Nice!', 'Bork!'];
const BIG_CHEERS = ['ZOOMIES!', 'Micah Madness!', 'Who\u2019s a good player?', 'Bark-tastic!', 'Pawsome!'];

function startLevel(level: Level, picks: { zoomies: boolean; micah: boolean }): void {
  timeScale = 1;
  const kinds = level.kinds;
  let grid: Grid = createGrid(ROWS, COLS, Math.random, kinds);
  // Shaped levels cut cells out of the square; boss levels put the boss on a 2x2 block.
  placeHoles(grid, level.shape);
  if (level.boss) {
    bossNow = level.boss.who;
    placeBoss(grid, level.boss.at);
  }
  // Washes left at each cell: 0 clean, 1 mud, 2 deep mud.
  const mud: number[][] = Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => mudDepth(level, r, c)));
  const yarn: boolean[][] = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => (level.yarn?.[r]?.[c] ?? '.') === 'y'),
  );
  const leaf: boolean[][] = Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => level.leaves?.[r]?.[c] === 'l'));
  const leavesLeft = () => leaf.reduce((n, row) => n + row.filter(Boolean).length, 0);
  let rakedThisMove = false;
  // Burrs: like yarn they pin a piece down, and like leaves they spread if a move picks none.
  const burr: boolean[][] = Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => level.burrs?.[r]?.[c] === 'r'));
  const burrsLeft = () => burr.reduce((n, row) => n + row.filter(Boolean).length, 0);
  let pickedThisMove = false;
  let burrSaid = 0;
  let blownSaid = 0;
  snowy = !!level.snow;
  const soap: boolean[][] = Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => level.bubbles?.[r]?.[c] === 'b'));
  // Parcels sit on the board like pieces but are too heavy to swap.
  placeBoxes(grid, level.boxes);
  const locked = (r: number, c: number) => yarn[r][c] || soap[r][c] || burr[r][c] || isBox(grid[r][c]) || isFixed(grid[r][c]) || !!grid[r][c]?.thief;
  if ((level.boxes || level.burrs || level.shape || level.boss) && !hasMove(grid, locked)) shuffle(grid);
  let moves = level.moves;
  let score = 0;
  let busy = false;
  let over = false;
  let treatMode = false;
  let dustMode = false;
  // Buttercup and Yoshi (helpers.ts): clearing pieces fills a heart, then one of them helps once.
  const friends = helpersOpen(Math.max(level.id, unlockedUpTo(save)));
  const friend = helperTurn(save.tally.helps ?? 0, friends);
  /** ?friend starts every level with the heart full, to preview the helpers. */
  let friendCharge = new URLSearchParams(location.search).has('friend') ? CHARGE : 0;
  let friendUsed = 0;
  let friendMode = false;
  let friendJustReady = false;
  /** The friend's own clears (and the victory lap) don't refill the heart. */
  let friendBusy = false;
  /** The board just before the last swap, for the Orthopedic Bed's undo. */
  type Snap = { grid: Grid; mud: number[][]; yarn: boolean[][]; leaf: boolean[][]; bubble: boolean[][]; burr: boolean[][]; remaining: number[]; moves: number; score: number; goalsDone: number };
  let undoSnap: Snap | null = null;
  let selected: Pos | null = null;
  let bonusPts = 0;
  let goalsDone = 0;
  let starsLit = 0;
  let bestChain = 1;
  let lastGoalsHtml = '';
  let lastToolsHtml = '';
  let lastFriendHtml = '';
  let wasTense = false;
  let movesShown = level.moves;
  let hintTimer = 0;
  // A level counts as lost until it is won, so quitting or closing the tab ends the streak too.
  const streakAtStart = save.winStreak;
  const freeZoomies = streakZoomies();
  save.winStreak = 0;
  persist(save);
  const totalMud = mudCount(level);
  const totalYarn = yarnCount(level);
  const remaining = level.goals.map((g) =>
    g.type === 'collect' || g.type === 'power' || g.type === 'junk' || g.type === 'merge' || g.type === 'yoshi' || g.type === 'thief' ? g.count : g.type === 'mud' ? totalMud : g.type === 'yarn' ? totalYarn : g.type === 'leaves' ? leafCount(level) : g.type === 'bubbles' ? bubbleCount(level) : g.type === 'boxes' ? boxTotal(level) : g.type === 'burrs' ? burrCount(level) : g.type === 'boss' ? level.boss?.hp ?? 0 : g.target,
  );
  const syncBurrs = () => level.goals.forEach((g, i) => g.type === 'burrs' && (remaining[i] = burrsLeft()));
  const syncLeaves = () => level.goals.forEach((g, i) => g.type === 'leaves' && (remaining[i] = leavesLeft()));
  // Gentle losing: after a try that ran out of moves, Micah wakes up rested and the goals start partly done.
  // A two-part level starts from scratch each try (a head start can't tell the parts apart).
  const restable = restableLevel(level) && !level.stage2;
  const totals = [...remaining];
  const restPcts = restable ? save.rest?.[level.id] ?? [] : [];
  let rested = false;
  level.goals.forEach((g, i) => {
    const n = carries(g) ? headStart(totals[i], restPcts[i] ?? 0) : 0;
    if (!n) return;
    rested = true;
    if (g.type === 'mud') remaining[i] -= washSome(mud, n);
    else if (g.type === 'yarn') remaining[i] -= clearSome(yarn, n);
    else if (g.type === 'bubbles') remaining[i] -= clearSome(soap, n);
    else if (g.type === 'leaves') clearSome(leaf, n);
    else if (g.type === 'burrs') clearSome(burr, n);
    else remaining[i] -= n; // collect, power, junk, merge, boss health
  });
  syncLeaves();
  syncBurrs();
  // Noah's Ark: the raccoons keep junk on the board until Micah has eaten enough.
  const junkGoal = level.goals.findIndex((g) => g.type === 'junk');
  const junkWant = () => (junkGoal < 0 ? 0 : Math.min(level.junk ?? 2, Math.max(0, remaining[junkGoal])));
  if (junkGoal >= 0) placeJunk(grid, junkWant(), JUNK_ITEMS.length);
  let junkSaid = 0;
  // Bring Yoshi down: she rides the board to the bottom row, then hops home.
  const yoshiGoal = level.goals.findIndex((g) => g.type === 'yoshi');
  const yoshiWant = () => (yoshiGoal < 0 ? 0 : Math.min(level.yoshi ?? 1, Math.max(0, remaining[yoshiGoal])));
  if (yoshiGoal >= 0) placeYoshi(grid, yoshiWant());
  // The squirrel thief sits on a piece you need and pockets it if you leave her be.
  const thiefGoal = level.goals.findIndex((g) => g.type === 'thief');
  const wantedKinds = () => level.goals.flatMap((g, i) => (g.type === 'collect' && remaining[i] > 0 ? [g.kind] : []));
  const thiefBlocked = (r: number, c: number) => yarn[r][c] || soap[r][c] || burr[r][c];
  if (thiefGoal >= 0) thiefArrives(grid, wantedKinds(), thiefBlocked);
  let shooedThisMove = false;
  let sinceSteal = 0;
  let stealSaid = 0;
  // Two-part levels and mid-level surprises.
  const twoPart = !!level.stage2;
  let part = 1;
  let movesMade = 0;

  // Pre-level boosters: drop specials onto random cells.
  const randomCell = (): Pos => {
    for (;;) {
      const p: Pos = [2 + Math.floor(Math.random() * 4), Math.floor(Math.random() * COLS)];
      if ((grid[p[0]][p[1]]?.kind ?? 0) >= 0) return p; // never on junk or a parcel
    }
  };
  if (picks.zoomies) {
    for (let i = 0; i < 2; i++) {
      const [r, c] = randomCell();
      grid[r][c]!.special = i % 2 ? 'zoomCol' : 'zoomRow';
    }
  }
  for (let i = 0; i < freeZoomies; i++) {
    const [r, c] = randomCell();
    grid[r][c]!.special = i % 2 ? 'zoomCol' : 'zoomRow';
  }
  if (picks.micah) {
    const [r, c] = randomCell();
    grid[r][c] = newTile(-1, 'micah');
  }

  playMusic('level', level.zone);
  const zone = ZONES[level.zone];
  const screen = h(`
    <div class="screen game-screen">
      ${backdropHTML(level.zone)}
      <header class="hud">
        <button class="round-btn back" aria-label="Back to map">${UI.back}</button>
        <div class="stat"><small>${level.id === WEEKLY_ID ? 'Weekly' : isDailyLevel(level) ? 'Daily' : isEndlessLevel(level) ? 'Stage' : isWinterLevel(level) ? 'Winter' : isArkLevel(level) ? 'Ark' : 'Level'}</small><b>${level.id === WEEKLY_ID ? UI.paw : isDailyLevel(level) ? UI.paw : isEndlessLevel(level) ? endlessStage(level) : isWinterLevel(level) ? winterNumber(level) : isArkLevel(level) ? arkNumber(level) : level.id}</b></div>
        <div class="stat moves"><small>Moves</small><b class="moves-val">${moves}</b></div>
        <div class="stat score"><div class="score-line"><small>Score</small><b class="score-val">0</b></div>
          <div class="star-bar"><div class="star-fill"></div>${level.stars
            .map((s, i) => `<i style="left:${(s / level.stars[2]) * 100}%" data-i="${i}">${UI.star}</i>`)
            .join('')}</div>
        </div>
      </header>
      <div class="info-row">
        <div class="mascot">
          <div class="mascot-face">${micahImg('mascot-img micah-idle')}</div>
          <div class="friend-slot"></div>
          <div class="bubble" aria-live="polite"></div>
        </div>
        <div class="goals${level.goals.length > 2 ? ' many' : ''}"></div>
      </div>
      <div class="board-wrap"><div class="board ${level.snow ? 'snowy' : ''} ${level.shape ? 'shaped' : ''}"></div></div>
      <p class="sr-only board-status" aria-live="polite"></p>
      <div class="tools"></div>
    </div>`);
  // Leaving the level (back arrow, map, replay) stops its timers and resize watching.
  mount(screen, () => {
    over = true;
    setTension(false);
    clearHint();
    ro.disconnect();
  });
  const boardEl = screen.querySelector<HTMLDivElement>('.board')!;
  const bubble = screen.querySelector<HTMLDivElement>('.bubble')!;
  const mascot = screen.querySelector<HTMLDivElement>('.mascot-face')!;
  const tileSize = () => boardEl.clientWidth / COLS;
  const boardWrap = screen.querySelector<HTMLDivElement>('.board-wrap')!;
  // Size the square board to the space the HUD, goals and item bar leave free.
  const fitBoard = () => {
    const cs = getComputedStyle(screen);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const gap = parseFloat(cs.rowGap) || 0;
    const others = ['.hud', '.info-row', '.tools'].reduce((sum, sel) => sum + screen.querySelector<HTMLElement>(sel)!.offsetHeight, 0);
    const outline = 12;
    const freeH = screen.clientHeight - padY - others - gap * 3 - outline;
    const freeW = screen.clientWidth - padX - outline;
    const size = Math.max(200, Math.floor(Math.min(freeW, freeH)));
    boardEl.style.width = `${size}px`;
    boardWrap.style.height = `${size + outline}px`;
    // The backdrop's little landscape (Micah's running path) fills the space under the item bar.
    const tools = screen.querySelector<HTMLElement>('.tools')!;
    screen.style.setProperty('--lane', `${Math.max(0, screen.clientHeight - tools.offsetTop - tools.offsetHeight)}px`);
  };
  fitBoard();
  const ro = new ResizeObserver(fitBoard);
  ro.observe(screen);

  // A shaped board draws its own outline: a dark frame behind every cell that is part of it.
  if (level.shape) {
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        if (level.shape[r][c] !== '#') continue;
        const f = document.createElement('div');
        f.className = 'cell-frame';
        f.style.left = `${(c / COLS) * 100}%`;
        f.style.top = `${(r / ROWS) * 100}%`;
        boardEl.append(f);
      }
  }
  /** Part 2 of a two-part level: redraw the board's outline and every cell's mud and leaves. */
  function drawCells() {
    boardEl.querySelectorAll('.cell-frame').forEach((e) => e.remove());
    boardEl.classList.toggle('shaped', !!level.shape);
    for (let r = ROWS - 1; r >= 0; r--)
      for (let c = COLS - 1; c >= 0; c--) {
        if (level.shape && level.shape[r][c] === '#') {
          const f = document.createElement('div');
          f.className = 'cell-frame';
          f.style.left = `${(c / COLS) * 100}%`;
          f.style.top = `${(r / ROWS) * 100}%`;
          boardEl.prepend(f);
        }
        cellEls[r][c].className = `cell ${isHole(grid[r][c]) ? 'hole' : ''} ${(r + c) % 2 ? 'alt' : ''} ${mud[r][c] ? 'mud' : ''} ${mud[r][c] > 1 ? 'deep' : ''} ${leaf[r][c] ? 'leafy' : ''}`;
      }
  }
  // Cell backgrounds (including mud layer).
  const cellEls: HTMLDivElement[][] = [];
  for (let r = 0; r < ROWS; r++) {
    cellEls.push([]);
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.className = `cell ${isHole(grid[r][c]) ? 'hole' : ''} ${(r + c) % 2 ? 'alt' : ''} ${mud[r][c] ? 'mud' : ''} ${mud[r][c] > 1 ? 'deep' : ''} ${leaf[r][c] ? 'leafy' : ''}`;
      cell.style.left = `${(c / COLS) * 100}%`;
      cell.style.top = `${(r / ROWS) * 100}%`;
      boardEl.append(cell);
      cellEls[r].push(cell);
    }
  }
  // Yarn sits above the pieces, so it gets its own layer.
  const makeYarnEl = (r: number, c: number) => {
    const el = document.createElement('div');
    el.className = 'yarn';
    el.style.left = `${(c / COLS) * 100}%`;
    el.style.top = `${(r / ROWS) * 100}%`;
    el.innerHTML = YARN_OVERLAY;
    boardEl.append(el);
    return el;
  };
  const yarnEls: (HTMLDivElement | null)[][] = yarn.map((row, r) => row.map((on, c) => (on ? makeYarnEl(r, c) : null)));
  const makeBurrEl = (r: number, c: number) => {
    const el = document.createElement('div');
    el.className = 'burr';
    el.style.left = `${(c / COLS) * 100}%`;
    el.style.top = `${(r / ROWS) * 100}%`;
    el.innerHTML = BURR_OVERLAY;
    boardEl.append(el);
    return el;
  };
  const burrEls: (HTMLDivElement | null)[][] = burr.map((row, r) => row.map((on, c) => (on ? makeBurrEl(r, c) : null)));
  // Soap bubbles float over the pieces too.
  const makeBubbleEl = (r: number, c: number) => {
    const el = document.createElement('div');
    el.className = 'soap';
    el.style.left = `${(c / COLS) * 100}%`;
    el.style.top = `${(r / ROWS) * 100}%`;
    el.style.animationDelay = `${-((r * 3 + c * 5) % 7) * 0.4}s`;
    el.innerHTML = BUBBLE_OVERLAY;
    boardEl.append(el);
    return el;
  };
  const bubbleEls: (HTMLDivElement | null)[][] = soap.map((row, r) => row.map((on, c) => (on ? makeBubbleEl(r, c) : null)));

  // The area boss stands on its 2x2 block with a health bar over its head.
  const bossGoal = level.goals.findIndex((g) => g.type === 'boss');
  const bossInfo = level.boss ? BOSSES[level.boss.who] : null;
  let bossEl: HTMLDivElement | null = null;
  let movesSinceThrow = 0;
  if (level.boss) {
    bossEl = document.createElement('div');
    bossEl.className = `boss boss-${level.boss.who}`;
    bossEl.style.left = `${(level.boss.at[1] / COLS) * 100}%`;
    bossEl.style.top = `${(level.boss.at[0] / ROWS) * 100}%`;
    bossEl.innerHTML = `${bossSvg(level.boss.who)}<div class="boss-hp" role="img"><i></i><b></b></div>`;
    boardEl.append(bossEl);
  }
  const bossAlive = () => grid.some((row) => row.some((t) => isBossCell(t)));
  /** Bring the boss's picture and health bar in line with the board (also after an undo). */
  function syncBoss() {
    if (!bossEl || !level.boss) return;
    const left = Math.max(0, remaining[bossGoal]);
    bossEl.hidden = !bossAlive();
    bossEl.classList.remove('beaten');
    bossEl.querySelector<HTMLElement>('.boss-hp i')!.style.width = `${(left / level.boss.hp) * 100}%`;
    bossEl.querySelector<HTMLElement>('.boss-hp b')!.textContent = String(left);
    bossEl.querySelector<HTMLElement>('.boss-hp')!.setAttribute('aria-label', `${bossInfo!.name}: ${left} health left`);
  }
  syncBoss();
  /** The boss takes a hit: its bar drops, it flinches, and the damage floats off it. */
  function hurtBoss(dmg: number) {
    if (!bossEl || !level.boss) return;
    remaining[bossGoal] -= dmg;
    syncBoss();
    replay(bossEl, 'hit');
    const n = document.createElement('div');
    n.className = 'boss-dmg';
    n.textContent = `-${dmg}`;
    n.style.left = `${((level.boss.at[1] + 1) / COLS) * 100}%`;
    n.style.top = `${((level.boss.at[0] + 0.4) / ROWS) * 100}%`;
    boardEl.append(n);
    setTimeout(() => n.remove(), 900);
    if (remaining[bossGoal] > 0 && remaining[bossGoal] <= level.boss.hp * 0.3 && !bossEl.classList.contains('low')) {
      bossEl.classList.add('low');
      say(`${bossInfo!.name.replace(/^\w/, (ch) => ch.toUpperCase())} is nearly beaten. Keep going!`, 'big');
    }
  }
  /** Chased off: the boss runs away and the pieces above fall into its spot. */
  async function beatBoss() {
    if (!bossEl || !level.boss) return;
    bossEl.classList.add('beaten');
    sfx.popper();
    haptic.win();
    callout(boardEl, 'Chased off!', 4, '');
    confetti(boardEl, ((level.boss.at[1] + 1) / COLS) * 100, ((level.boss.at[0] + 1) / ROWS) * 100, 40, 1.1);
    hearts(mascot, 4);
    say(bossInfo!.bye, 'big');
    bump(save, 'bosses');
    score += 1000;
    removeBoss(grid);
    await wait(650);
    bossEl.hidden = true;
  }
  /** Every few moves the boss throws its nuisance onto a random piece. */
  async function bossThrows() {
    if (!bossEl || !level.boss || !bossInfo || over || !bossAlive()) return;
    if (++movesSinceThrow < level.boss.every) return;
    movesSinceThrow = 0;
    const atk = bossInfo.attack;
    const spots: Pos[] = [];
    grid.forEach((row, r) =>
      row.forEach((t, c) => {
        if (!t || t.kind < 0 || t.special !== 'none' || locked(r, c)) return;
        // Junk needs room to fall, so it never lands in a column's bottom cell.
        if (atk.kind === 'junk' && r >= ROWS - 1) return;
        spots.push([r, c]);
      }),
    );
    if (!spots.length) return;
    const [r, c] = spots[Math.floor(Math.random() * spots.length)];
    replay(bossEl, 'throw');
    say(bossInfo.throws[Math.floor(Math.random() * bossInfo.throws.length)], 'sad');
    sfx.whoosh();
    // Something flies from the boss to the piece it lands on.
    const fly = document.createElement('div');
    fly.className = `boss-fly fly-${atk.kind}`;
    fly.style.left = `${((level.boss.at[1] + 1) / COLS) * 100}%`;
    fly.style.top = `${((level.boss.at[0] + 0.6) / ROWS) * 100}%`;
    boardEl.append(fly);
    void fly.offsetWidth;
    fly.style.left = `${((c + 0.5) / COLS) * 100}%`;
    fly.style.top = `${((r + 0.5) / ROWS) * 100}%`;
    await wait(380);
    fly.remove();
    const t = grid[r][c]!;
    if (atk.kind === 'junk') {
      t.kind = JUNK_KIND;
      t.junk = atk.items[Math.floor(Math.random() * atk.items.length)];
    } else if (atk.kind === 'box') {
      grid[r][c] = newBox(1);
      tileEls.get(t.id)?.remove();
      tileEls.delete(t.id);
    } else {
      soap[r][c] = true;
      bubbleEls[r][c] = makeBubbleEl(r, c);
      bubbleEls[r][c]!.classList.add('blown');
    }
    renderAll();
    const el = tileEls.get(grid[r][c]!.id);
    el?.classList.add('born');
    ring(boardEl, ((c + 0.5) / COLS) * 100, ((r + 0.5) / ROWS) * 100, '#e8352f', 1);
    if (!hasMove(grid, locked)) {
      await wait(300);
      shuffle(grid);
      renderAll();
    }
  }

  const tileEls = new Map<number, HTMLDivElement>();
  const specialClass = (s: Special) => (s === 'none' ? '' : `sp-${s}`);
  // Micah keeps her picture even after a combo spends her power (kind -1 has no regular art).
  const tileInner = (t: Tile) =>
    (t.thief ? `<span class="thief" aria-hidden="true"><svg viewBox="-16 -24 40 32">${SQUIRREL_SVG}</svg></span>` : '') +
    (isYoshi(t) ? `<span class="piece yoshi-piece">${YOSHI_SVG}</span>` : isJunk(t) ? svg(JUNK_ITEMS[t.junk ?? 0].svg, 'piece') : isBox(t) ? svg(parcelSVG((t.box ?? 1) > 1), 'piece') : t.special === 'micah' || !KINDS[t.kind] ? micahImg('piece') : svg(KINDS[t.kind].svg, 'piece'));

  function makeTileEl(t: Tile): HTMLDivElement {
    const el = document.createElement('div');
    const tier = tierOf(t);
    el.className = `tile ${specialClass(t.special)} ${isJunk(t) ? 'junk' : ''} ${isYoshi(t) ? 'yoshi-tile' : ''} ${t.thief ? 'has-thief' : ''} ${isBox(t) ? 'parcel' : ''} ${tier > 1 ? `tier-${tier}` : ''}`;
    el.innerHTML =
      (tier > 1 ? '<span class="tier-glow"></span>' : '') +
      tileInner(t) +
      (t.special === 'zoomRow' || t.special === 'zoomCol' ? '<span class="streaks"></span>' : '') +
      (tier > 1 ? `<span class="tier-pips">${UI.star.repeat(tier - 1)}</span>` : '');
    el.dataset.tier = String(tier);
    el.dataset.special = t.special;
    el.dataset.kind = String(t.kind);
    el.dataset.box = String(t.box ?? 0);
    el.dataset.thief = t.thief ? '1' : '';
    boardEl.append(el);
    tileEls.set(t.id, el);
    return el;
  }
  function placeEl(el: HTMLElement, r: number, c: number) {
    el.style.transform = `translate(${c * 100}%, ${r * 100}%)`;
  }
  function syncTileEl(t: Tile, r: number, c: number) {
    let el = tileEls.get(t.id);
    if (!el || el.dataset.special !== t.special || el.dataset.kind !== String(t.kind) || el.dataset.box !== String(t.box ?? 0) || el.dataset.thief !== (t.thief ? '1' : '') || el.dataset.tier !== String(tierOf(t))) {
      el?.remove();
      el = makeTileEl(t);
    }
    placeEl(el, r, c);
  }
  function renderAll() {
    const live = new Set<number>();
    grid.forEach((row, r) =>
      row.forEach((t, c) => {
        if (!t || isFixed(t)) return;
        live.add(t.id);
        syncTileEl(t, r, c);
      }),
    );
    for (const [id, el] of tileEls) if (!live.has(id)) (el.remove(), tileEls.delete(id));
  }

  /** Micah's bubble never makes the row taller (that would shove the board mid-swap): long lines get a smaller font. */
  const infoRow = screen.querySelector<HTMLDivElement>('.info-row')!;
  function setBubble(text: string) {
    bubble.textContent = text;
    bubble.classList.remove('fit1', 'fit2');
    const room = infoRow.clientHeight;
    if (!room) return;
    if (bubble.offsetHeight > room) bubble.classList.add('fit1');
    if (bubble.offsetHeight > room) bubble.classList.replace('fit1', 'fit2');
  }
  function say(text: string, mood: 'happy' | 'big' | 'sad' = 'happy') {
    setBubble(text);
    bubble.classList.remove('show');
    void bubble.offsetWidth;
    bubble.classList.add('show');
    mascot.classList.remove('bounce', 'shake', 'cheer', 'sleepy');
    void mascot.offsetWidth;
    mascot.classList.add(mood === 'sad' ? 'shake' : mood === 'big' ? 'cheer' : 'bounce');
  }

  // The tool that first appears on this level gets a "New" badge and a word from Micah.
  const newTool = TOOL_ORDER.find((id) => TOOL_UNLOCK[id] === level.id && !save.seen.includes(`tool-${id}`));
  if (newTool) {
    save.seen.push(`tool-${newTool}`);
    persist(save);
  }
  // A friend's first visit gets the same: Buttercup at level 13, Yoshi at 15.
  const newFriend = friend && !newTool && HELPERS[friend].unlock <= level.id && !save.seen.includes(`friend-${friend}`) ? friend : null;
  if (newFriend) {
    save.seen.push(`friend-${newFriend}`);
    persist(save);
  }

  // Level 1, first visit: a paw shows the very first swap until the player makes it.
  let guideEl: HTMLElement | null = null;
  function showGuide() {
    if (over || busy || guideEl) return;
    const mv = findMove(grid, locked);
    if (!mv) return;
    const [a, b] = mv;
    guideEl = h(`<div class="guide-paw" aria-hidden="true"><span>${PAW_POINTER}</span></div>`);
    guideEl.style.setProperty('--dx', String(b[1] - a[1]));
    guideEl.style.setProperty('--dy', String(b[0] - a[0]));
    placeEl(guideEl, a[0], a[1]);
    boardEl.append(guideEl);
    for (const [r, c] of mv) tileEls.get(grid[r][c]!.id)?.classList.add('guided');
    say('Drag the wiggly piece the way the paw goes to make three in a row.');
  }
  function endGuide() {
    if (!guideEl) return;
    guideEl.remove();
    guideEl = null;
    boardEl.querySelectorAll('.guided').forEach((e) => e.classList.remove('guided'));
    save.seen.push('guide');
    persist(save);
  }

  function renderHud() {
    screen.querySelector('.moves-val')!.textContent = String(moves);
    screen.querySelector('.moves')!.classList.toggle('low', moves <= 5);
    // Last moves: the board's frame glows, the music picks up, and Micah counts them down.
    const tense = moves <= 5 && moves > 0 && !over;
    if (tense !== wasTense) {
      wasTense = tense;
      boardWrap.classList.toggle('tense', tense);
      setTension(tense);
    }
    if (!over && moves < movesShown) {
      if (moves === 5) callout(boardEl, '5 moves left!', 1, '');
      else if (moves === 1) (callout(boardEl, 'Last move!', 2, ''), say('Make it count!', 'big'));
    }
    movesShown = moves;
    countUp(screen.querySelector<HTMLElement>('.score-val')!, score);
    (screen.querySelector('.star-fill') as HTMLElement).style.width = `${Math.min(100, (score / level.stars[2]) * 100)}%`;
    screen.querySelectorAll<HTMLElement>('.star-bar i').forEach((s, i) => s.classList.toggle('on', score >= level.stars[i]));
    // A star on the score bar lights up: it pops, chimes, and Micah says so.
    const starsNow = level.stars.filter((s) => score >= s).length;
    if (starsNow > starsLit) {
      for (let i = starsLit; i < starsNow; i++) {
        const st = screen.querySelectorAll<HTMLElement>('.star-bar i')[i];
        replay(st, 'star-hit');
        setTimeout(() => sfx.star(i + 1), 150 + (i - starsLit) * 180);
      }
      starsLit = starsNow;
      if (!over) say(starsNow === 3 ? 'Three stars! Best girl!' : `${starsNow === 1 ? 'First' : 'Second'} star!`, 'big');
    }
    // Only rebuild the goal chips and item bar when something on them changed, so their
    // animations (a goal ticking off) can play out and phones skip needless redraws.
    if (twoPart) screen.querySelector('.hud .stat small')!.textContent = `Part ${part}/2`;
    const goalsHtml = level.goals
      .map((g, i) => {
        const left = Math.max(0, g.type === 'score' ? g.target - score : remaining[i]);
        const done = left === 0;
        const what = g.type === 'score' ? 'points to go' : g.type === 'collect' ? `${KINDS[g.kind].plural.toLowerCase()} to go` : g.type === 'mud' ? (snowy ? 'snow drifts left' : 'mud patches left') : g.type === 'yarn' ? 'yarn balls left' : g.type === 'leaves' ? 'leaves left' : g.type === 'bubbles' ? 'bubbles left' : g.type === 'junk' ? 'junk to eat' : g.type === 'boxes' ? 'parcels left' : g.type === 'burrs' ? 'burrs left' : g.type === 'boss' ? 'health left' : g.type === 'yoshi' ? 'Yoshis to bring down' : g.type === 'thief' ? 'squirrels to shoo' : g.type === 'merge' ? `${TIER_NAMES[g.tier].toLowerCase()} ${KINDS[g.kind].plural.toLowerCase()} to merge` : `${POWER_NAMES[g.power][1]} to make`;
        return `<div class="goal ${done ? 'done' : ''}" role="img" aria-label="${done ? `${goalText(g)}: done` : `${left.toLocaleString()} ${what}`}">${goalIcon(g)}<b>${done ? UI.check : g.type === 'score' ? left.toLocaleString() : left}</b></div>`;
      })
      .join('');
    if (goalsHtml !== lastGoalsHtml) {
      const goalsEl = screen.querySelector('.goals')!;
      const wasDone = [...goalsEl.children].map((g) => g.classList.contains('done'));
      goalsEl.innerHTML = lastGoalsHtml = goalsHtml;
      [...goalsEl.children].forEach((g, i) => {
        if (g.classList.contains('done') && wasDone.length && !wasDone[i] && wasDone.length === goalsEl.children.length) replay(g, 'goal-pop');
      });
    }
    const toolsHtml = TOOL_ORDER
      .map((id) =>
        !toolOpen(id, level.id)
          ? `<div class="tool locked" aria-label="${BOOSTERS[id].name} unlocks at level ${TOOL_UNLOCK[id]}">${UI.lock}<span class="label">Level ${TOOL_UNLOCK[id]}</span></div>`
          : `<button class="tool ${newTool === id ? 'spotlight' : ''} ${(id === 'treat' && treatMode) || (id === 'dust' && dustMode) ? 'active' : ''}" data-id="${id}" aria-label="${BOOSTERS[id].name}: ${BOOSTERS[id].desc} ${save.inventory[id] ? `${save.inventory[id]} left` : 'None left, tap to buy'}">
          ${icon(id, 'tool-icon')}<span class="label">${BOOSTERS[id].short ?? BOOSTERS[id].name}</span><span class="count ${save.inventory[id] ? '' : 'empty'}">${save.inventory[id] || UI.plus}</span>${newTool === id ? '<em class="new-badge">New</em>' : ''}</button>`,
      )
      .join('');
    const fh = friendHtml();
    if (fh !== lastFriendHtml) {
      const slot = screen.querySelector<HTMLElement>('.friend-slot')!;
      slot.innerHTML = lastFriendHtml = fh;
      slot.querySelector('.friend')?.addEventListener('click', callFriend);
    }
    if (toolsHtml === lastToolsHtml) return;
    screen.querySelector('.tools')!.innerHTML = lastToolsHtml = toolsHtml;
    screen.querySelectorAll<HTMLButtonElement>('.tool').forEach((b) => b.addEventListener('click', () => useTool(b.dataset.id as BoosterId)));
  }

  /** The sixth slot of the item bar: whichever friend is visiting, with a heart that fills as you clear pieces. */
  function friendHtml(): string {
    if (!friend) return '';
    const f = HELPERS[friend];
    const spent = friendUsed >= HELPS_PER_LEVEL;
    const fill = spent ? 0 : Math.round((friendCharge / CHARGE) * 20) * 5;
    const ready = !spent && friendCharge >= CHARGE;
    const state = spent ? 'helped' : ready ? 'ready' : `${fill}% there`;
    return `<button class="friend ${ready ? 'ready' : ''} ${spent ? 'spent' : ''} ${friendMode ? 'active' : ''} ${newFriend === friend ? 'spotlight' : ''}" data-friend="${friend}" style="--fill:${fill}" aria-label="${f.name}: ${f.desc} ${state}">
      <span class="friend-pic">${helperFace(friend)}</span><span class="friend-heart" aria-hidden="true">${spent ? UI.check : HEART}</span>${newFriend === friend ? '<em class="new-badge">New</em>' : ''}</button>`;
  }

  function callFriend() {
    if (busy || over || !friend) return;
    const f = HELPERS[friend];
    if (friendUsed >= HELPS_PER_LEVEL) return say(`${f.name} already helped. Next level!`);
    if (friendCharge < CHARGE) return say(`Fill the heart, then ${f.name} helps!`);
    friendMode = !friendMode;
    treatMode = dustMode = false;
    say(friendMode ? f.aim : `${f.name} will wait.`);
    lastToolsHtml = lastFriendHtml = '';
    renderHud();
  }

  /** Buttercup hops across row r, or Yoshi rolls in a dust bath at (r, c). Free: it doesn't cost a move. */
  async function friendHelps(p: Pos) {
    if (!friend) return;
    const id = friend;
    friendMode = false;
    friendUsed++;
    friendCharge = 0;
    undoSnap = null;
    bump(save, 'helps');
    persist(save);
    await runLocked(async () => {
      friendBusy = true;
      clearHint();
      const pal = document.createElement('div');
      pal.className = `pal pal-${id}`;
      pal.innerHTML = helperSvg(id);
      pal.style.setProperty('--r', String(p[0]));
      pal.style.setProperty('--c', String(p[1]));
      boardEl.append(pal);
      say(HELPERS[id].go, 'big');
      hearts(mascot, 3);
      if (id === 'buttercup') {
        sfx.hop();
        await wait(820);
      } else {
        sfx.dust();
        const [x, y] = [((p[1] + 0.5) / COLS) * 100, ((p[0] + 0.5) / ROWS) * 100];
        ring(boardEl, x, y, '#d9c6a3', 2.2);
        const cloud = document.createElement('div');
        cloud.className = 'dust-bath';
        cloud.style.setProperty('--r', String(p[0]));
        cloud.style.setProperty('--c', String(p[1]));
        boardEl.append(cloud);
        setTimeout(() => cloud.remove(), 1100);
        await wait(620);
      }
      setTimeout(() => pal.remove(), 500);
      pal.classList.add('bye');
      await cascade([], helperCells(id, grid, p[0], p[1]));
      friendBusy = false;
    });
    friendBusy = false;
    lastFriendHtml = '';
    renderHud();
    armHint();
    await checkEnd();
  }

  // Dev server only: lets a screenshot script find a legal move.
  if (import.meta.env.DEV) Object.assign(window, { __findMove: () => findMove(grid, locked), __moves: (n: number) => ((moves = n), renderHud()) });
  const goalsMet = () => level.goals.every((g, i) => (g.type === 'score' ? score >= g.target : remaining[i] <= 0));

  function clearHint() {
    window.clearTimeout(hintTimer);
    mascot.classList.remove('sleepy');
    boardEl.querySelectorAll('.hint').forEach((e) => e.classList.remove('hint'));
  }
  function armHint() {
    clearHint();
    hintTimer = window.setTimeout(() => {
      if (busy || over) return;
      // On a Noah's Ark level the hint points at a move that drops junk toward Micah.
      const mv = (junkGoal >= 0 && remaining[junkGoal] > 0 ? junkMove(grid, locked) : null) ?? mergeHint() ?? findMove(grid, locked);
      if (!mv) return;
      for (const [r, c] of mv) tileEls.get(grid[r][c]!.id)?.classList.add('hint');
      // Left alone a while longer, Micah dozes off.
      hintTimer = window.setTimeout(() => {
        if (busy || over) return;
        mascot.classList.remove('bounce', 'shake', 'cheer');
        mascot.classList.add('sleepy');
        setBubble('Zzz… psst, try the wiggling pieces.');
      }, 8000);
    }, 6000);
  }

  const shake = (strength = 2) => shakeBoard(boardEl, strength);
  /** Centre of a set of cells, in % of the board. */
  function centre(cells: Iterable<number>): [number, number] {
    let sr = 0, sc = 0, n = 0;
    for (const k of cells) {
      const [r, c] = unkey(k);
      sr += r;
      sc += c;
      n++;
    }
    return n ? [((sc / n + 0.5) / COLS) * 100, ((sr / n + 0.5) / ROWS) * 100] : [50, 50];
  }

  /** A few coloured crumbs burst from every cleared piece. */
  function burst(cells: Set<number>) {
    const frag = document.createDocumentFragment();
    let n = 0;
    for (const k of cells) {
      const [r, c] = unkey(k);
      const t = grid[r][c];
      if (!t || n > 120) continue;
      const color = t.kind >= 0 ? KINDS[t.kind].color : '#ffc12e';
      for (let i = 0; i < 3; i++, n++) {
        const p = document.createElement('i');
        p.className = 'crumb';
        const a = Math.random() * Math.PI * 2;
        const d = 18 + Math.random() * 26;
        p.style.cssText = `left:${((c + 0.5) / COLS) * 100}%;top:${((r + 0.5) / ROWS) * 100}%;background:${color};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
        frag.append(p);
      }
    }
    boardEl.append(frag);
    setTimeout(() => boardEl.querySelectorAll('.crumb').forEach((e) => e.remove()), 600);
  }

  function flashEffects(res: ClearResult) {
    burst(res.cleared);
    for (const f of res.fired) {
      const fx = document.createElement('div');
      fx.className = `fx fx-${f.special}`;
      const [r, c] = f.pos;
      fx.style.setProperty('--r', String(r));
      fx.style.setProperty('--c', String(c));
      boardEl.append(fx);
      setTimeout(() => fx.remove(), 500);
      const x = ((c + 0.5) / COLS) * 100;
      const y = ((r + 0.5) / ROWS) * 100;
      if (f.special === 'micah') {
        shake(4);
        ring(boardEl, x, y, '#ffc12e', 3);
        confetti(boardEl, x, y, 40, 1.2);
      } else if (f.special === 'bark') {
        shake(2);
        ring(boardEl, x, y, '#e8352f', 1.6);
      } else {
        shake(1);
        ring(boardEl, x, y, '#ffffff', 1.2);
      }
      if (f.special === 'bark') sfx.bark();
      else sfx.zoom();
      haptic.blast();
    }
  }

  /** The points for a wave float up from where it happened, bigger and golder as the combo grows. */
  function floatScore(points: number, cells: Set<number>, chain: number) {
    if (!cells.size) return;
    const [x, y] = centre(cells);
    const el = document.createElement('div');
    el.className = `float-score ${chain >= 3 || points >= 600 ? 'hot' : chain >= 2 || points >= 300 ? 'warm' : ''}`;
    el.textContent = `+${points.toLocaleString()}`;
    if (chain >= 2) {
      const x2 = document.createElement('small');
      x2.textContent = ` x${chain}`;
      el.append(x2);
    }
    el.style.left = `${Math.min(86, Math.max(14, x))}%`;
    el.style.top = `${Math.min(90, Math.max(10, y))}%`;
    boardEl.append(el);
    setTimeout(() => el.remove(), 1000);
  }

  async function cascade(preferred: Pos[], forced: number[] = []) {
    let chain = 1;
    let preferredNow = preferred;
    let forcedNow = forced;
    for (;;) {
      const res = computeClear(grid, preferredNow, forcedNow);
      if (res.cleared.size === 0) {
        // Once the board settles, Micah eats any junk that reached the bottom row.
        if (!(await gulpJunk()) && !(await yoshiHome())) break;
        continue;
      }
      // Parcels beside the match (or in a blast) lose a layer; torn-open ones go with the match.
      const torn = hitBoxes(grid, res.cleared);
      if (torn.broken.length) {
        level.goals.forEach((g, i) => g.type === 'boxes' && (remaining[i] -= torn.broken.length));
        bump(save, 'boxes', torn.broken.length);
        sfx.snip();
        if (Math.random() < 0.35) say(PARCEL_LINES[Math.floor(Math.random() * PARCEL_LINES.length)], 'big');
      }
      for (const [r, c] of torn.dented) {
        const t = grid[r][c]!;
        const old = tileEls.get(t.id);
        old?.remove();
        tileEls.delete(t.id);
        const el = makeTileEl(t);
        placeEl(el, r, c);
        el.classList.add('torn');
      }
      if (torn.dented.length && !torn.broken.length) sfx.snip();
      const points = res.cleared.size * 20 * chain + res.created.length * 100;
      score += points;
      if (friend && !friendBusy && !over && friendUsed < HELPS_PER_LEVEL) {
        const was = friendCharge;
        friendCharge = addCharge(friendCharge, res.cleared.size);
        if (was < CHARGE && friendCharge >= CHARGE) friendJustReady = true;
      }
      // Matches right beside the boss (and blasts into it) knock its health down.
      let bossBeaten = false;
      if (bossGoal >= 0 && remaining[bossGoal] > 0) {
        const dmg = bossDamage(grid, res.cleared, res.fired);
        if (dmg) {
          hurtBoss(dmg);
          bossBeaten = remaining[bossGoal] <= 0;
        }
      }
      let washed = false;
      let untangled = false;
      let raked = false;
      // Burrs on the match or right beside it get picked out.
      for (const [r, c] of burrsHit(burr, res.cleared)) {
        burr[r][c] = false;
        const el = burrEls[r][c];
        burrEls[r][c] = null;
        el?.classList.add('snip');
        setTimeout(() => el?.remove(), 360);
        pickedThisMove = untangled = true;
        bump(save, 'burrs');
      }
      // Junk caught in a blast flies straight to Micah.
      const caught = junkGoal >= 0 ? junkIn(grid, res.cleared) : 0;
      if (caught) {
        remaining[junkGoal] -= caught;
        bump(save, 'junk', caught);
        setTimeout(() => (sfx.crunch(), say(caught > 1 ? `Micah caught ${caught} pieces of junk mid-air!` : 'Micah caught it mid-air. Gulp!', 'big')), 150);
      }
      // A blast that catches Yoshi bounces her straight home.
      const bounced = yoshiGoal >= 0 ? yoshiIn(grid, res.cleared) : 0;
      if (bounced) {
        remaining[yoshiGoal] -= bounced;
        bump(save, 'yoshiHome', bounced);
        setTimeout(() => (sfx.hop(), say('Boing! Yoshi bounced home.', 'big')), 150);
      }
      // A match on the squirrel's piece or right beside it shoos her off.
      if (thiefGoal >= 0 && remaining[thiefGoal] > 0) {
        const at = thiefAt(grid);
        if (at && thiefShooed(at, res.cleared)) shooThief(at);
      }
      level.goals.forEach((g, i) => {
        if (g.type === 'collect') remaining[i] -= res.collected[g.kind];
        if (g.type === 'power') remaining[i] -= res.created.filter((cr) => powerOf(cr.tile.special) === g.power).length;
      });
      for (const k of res.cleared) {
        const [r, c] = unkey(k);
        if (mud[r][c]) {
          mud[r][c]--;
          cellEls[r][c].classList.remove('deep');
          if (!mud[r][c]) {
            cellEls[r][c].classList.remove('mud');
            cellEls[r][c].classList.add('cleaned');
          }
          washed = true;
          bump(save, 'mud');
          level.goals.forEach((g, i) => g.type === 'mud' && remaining[i]--);
        }
        if (yarn[r][c]) {
          yarn[r][c] = false;
          const y = yarnEls[r][c];
          y?.classList.add('snip');
          setTimeout(() => y?.remove(), 360);
          untangled = true;
          bump(save, 'yarn');
          level.goals.forEach((g, i) => g.type === 'yarn' && remaining[i]--);
        }
        if (leaf[r][c]) {
          leaf[r][c] = false;
          cellEls[r][c].classList.remove('leafy', 'blown');
          cellEls[r][c].classList.add('raked');
          setTimeout(() => cellEls[r][c].classList.remove('raked'), 600);
          rakedThisMove = raked = true;
          bump(save, 'leaves');
        }
      }
      const popped = popBubbles(soap, res.cleared);
      for (const [r, c] of popped) {
        const b = bubbleEls[r][c];
        bubbleEls[r][c] = null;
        b?.classList.add('pop');
        setTimeout(() => b?.remove(), 320);
        level.goals.forEach((g, i) => g.type === 'bubbles' && remaining[i]--);
      }
      syncLeaves();
      syncBurrs();
      if (raked) sfx.rustle();
      if (popped.length) sfx.bubble();
      sfx.pop(chain);
      haptic.pop(chain);
      if (washed) sfx.splash();
      if (untangled) sfx.snip();
      if (res.created.length) setTimeout(() => (sfx.powerUp(), haptic.power()), 120);
      const doneNow = level.goals.filter((g, i) => (g.type === 'score' ? score >= g.target : remaining[i] <= 0)).length;
      if (doneNow > goalsDone) {
        goalsDone = doneNow;
        setTimeout(() => sfx.goal(), 200);
      }
      flashEffects(res);
      floatScore(points, res.cleared, chain);
      for (const { pos } of res.created) ring(boardEl, ((pos[1] + 0.5) / COLS) * 100, ((pos[0] + 0.5) / ROWS) * 100, '#ffc12e', 1);
      // The bigger the moment, the louder the party: words, confetti, a gold flash and Micah's hearts.
      const hy = hype(chain, res.cleared.size, res.fired.some((f) => f.special === 'micah'), res.fired.length > 0);
      if (hy.tier > 0) {
        callout(boardEl, hy.text, hy.tier, chain >= 2 ? `${chain}x combo` : '');
        setTimeout(() => sfx.combo(hy.tier), 60);
        glow(boardEl, hy.tier);
        if (hy.tier >= 2) {
          const [x, y] = centre(res.cleared);
          confetti(boardEl, x, y, 8 + hy.tier * 7);
          shake(hy.tier);
        }
        hearts(mascot, hy.tier + 1);
        bestChain = Math.max(bestChain, chain);
      }
      if (res.fired.some((f) => f.special === 'micah') || res.cleared.size >= 12) say(BIG_CHEERS[Math.floor(Math.random() * BIG_CHEERS.length)], 'big');
      else if (chain >= 2) say(chain >= 3 ? `${chain}x combo! ${BIG_CHEERS[chain % BIG_CHEERS.length]}` : `Combo! ${CHEERS[Math.floor(Math.random() * CHEERS.length)]}`, 'big');
      else if (Math.random() < 0.3) say(CHEERS[Math.floor(Math.random() * CHEERS.length)]);

      for (const k of res.cleared) {
        const [r, c] = unkey(k);
        const t = grid[r][c];
        if (t) tileEls.get(t.id)?.classList.add('pop');
      }
      renderHud();
      await wait(230);
      for (const k of res.cleared) {
        const [r, c] = unkey(k);
        const t = grid[r][c];
        if (t) {
          tileEls.get(t.id)?.remove();
          tileEls.delete(t.id);
        }
      }
      applyClear(grid, res);
      if (bossBeaten) await beatBoss();
      for (const { tile } of res.created) {
        bump(save, tile.special === 'bark' ? 'bark' : tile.special === 'micah' ? 'micah' : 'zoomies');
      }
      for (const { pos, tile } of res.created) {
        const el = makeTileEl(tile);
        placeEl(el, pos[0], pos[1]);
        el.classList.add('born');
      }

      await fall();
      chain++;
      preferredNow = [];
      forcedNow = [];
    }
    if (friendJustReady && friend && !over) {
      friendJustReady = false;
      sfx.goal();
      say(`${HELPERS[friend].name} is ready! Tap her.`, 'big');
    }
    if (!hasMove(grid, locked)) {
      say('No moves left, so Micah shuffled the board.', 'big');
      await wait(400);
      shuffle(grid);
      renderAll();
      await wait(350);
    }
  }

  /** Let pieces fall into the gaps (the raccoons may throw junk in with them) and animate the drop. */
  async function fall() {
    const drops = applyGravity(grid, Math.random, kinds);
    throwJunk(grid, drops, junkWant(), JUNK_ITEMS.length);
    if (dropYoshi(grid, drops, yoshiWant()).length) setTimeout(() => say('Here comes Yoshi!'), 200);
    for (const d of drops) {
      let el = tileEls.get(d.tile.id);
      if (!el) {
        el = makeTileEl(d.tile);
        el.classList.add('no-anim');
        // On a shaped board new pieces fade in, so none slide in over a gap.
        if (level.shape) el.classList.add('drop-in');
        placeEl(el, d.from[0], d.from[1]);
      }
    }
    void boardEl.offsetWidth;
    // Pieces fall like they have weight: a longer drop takes a little longer and speeds up on the
    // way down, then each one squashes as it lands. Hurry mode keeps its quick fixed timing.
    const gravity = !boardEl.classList.contains('hurry') && !calm();
    let longest = 0;
    for (const d of drops) {
      const el = tileEls.get(d.tile.id)!;
      el.classList.remove('no-anim');
      const ms = fallMs(d.to[0] - d.from[0]);
      if (gravity) {
        el.classList.add('falling');
        el.style.transitionDuration = `${ms}ms`;
        const piece = el.querySelector<HTMLElement>('.piece');
        if (piece) setTimeout(() => (el.classList.remove('falling'), (el.style.transitionDuration = ''), replay(piece, 'land')), ms);
      }
      longest = Math.max(longest, ms);
      placeEl(el, d.to[0], d.to[1]);
    }
    await wait(gravity ? Math.max(longest, 200) + 40 : 300);
  }

  /** Micah eats every piece of junk in the bottom row. Returns how many she ate. */
  async function gulpJunk(): Promise<number> {
    const eat = junkAtBottom(grid);
    if (!eat.length) return 0;
    sfx.crunch();
    haptic.pop(1);
    for (const [r, c] of eat) {
      const t = grid[r][c]!;
      tileEls.get(t.id)?.classList.add('gulp');
      ring(boardEl, ((c + 0.5) / COLS) * 100, ((r + 0.5) / ROWS) * 100, '#ffc12e', 1);
    }
    const item = JUNK_ITEMS[grid[eat[0][0]][eat[0][1]]!.junk ?? 0];
    say(junkSaid++ === 0 || Math.random() < 0.6 ? item.line : eat.length > 1 ? `Micah ate ${eat.length} things at once!` : 'Gulp!', 'big');
    hearts(mascot, 2);
    score += eat.length * 150;
    remaining[junkGoal] -= eat.length;
    bump(save, 'junk', eat.length);
    renderHud();
    await wait(380);
    for (const [r, c] of eat) {
      const t = grid[r][c]!;
      tileEls.get(t.id)?.remove();
      tileEls.delete(t.id);
      grid[r][c] = null;
    }
    const doneNow = level.goals.filter((g, i) => (g.type === 'score' ? score >= g.target : remaining[i] <= 0)).length;
    if (doneNow > goalsDone) {
      goalsDone = doneNow;
      sfx.goal();
    }
    await fall();
    return eat.length;
  }

  /** Yoshi made it to the bottom row: she hops home to her hidey. Returns how many did. */
  async function yoshiHome(): Promise<number> {
    if (yoshiGoal < 0) return 0;
    const home = yoshiAtBottom(grid);
    if (!home.length) return 0;
    sfx.hop();
    haptic.pop(1);
    for (const [r, c] of home) {
      tileEls.get(grid[r][c]!.id)?.classList.add('hop-home');
      ring(boardEl, ((c + 0.5) / COLS) * 100, ((r + 0.5) / ROWS) * 100, '#9aa0a8', 1);
    }
    remaining[yoshiGoal] -= home.length;
    score += home.length * 200;
    bump(save, 'yoshiHome', home.length);
    hearts(mascot, 2);
    say(remaining[yoshiGoal] > 0 ? 'Yoshi made it home!' : 'All home. Good girl, Yoshi!', 'big');
    renderHud();
    await wait(420);
    for (const [r, c] of home) {
      const t = grid[r][c]!;
      tileEls.get(t.id)?.remove();
      tileEls.delete(t.id);
      grid[r][c] = null;
    }
    const doneNow = level.goals.filter((g, i) => (g.type === 'score' ? score >= g.target : remaining[i] <= 0)).length;
    if (doneNow > goalsDone) {
      goalsDone = doneNow;
      sfx.goal();
    }
    await fall();
    return home.length;
  }

  /** A match beside the squirrel: she drops her piece and scampers off the board. */
  function shooThief(at: Pos) {
    const t = grid[at[0]][at[1]]!;
    t.thief = false;
    remaining[thiefGoal]--;
    bump(save, 'shoos');
    shooedThisMove = true;
    sinceSteal = 0;
    score += 200;
    sfx.squirrel();
    const run = document.createElement('div');
    run.className = 'thief-run';
    run.innerHTML = `<svg viewBox="-16 -24 40 32">${SQUIRREL_SVG}</svg>`;
    placeEl(run, at[0], at[1]);
    boardEl.append(run);
    setTimeout(() => run.remove(), 700);
    const el = tileEls.get(t.id);
    el?.querySelector('.thief')?.remove();
    el?.classList.remove('has-thief', 'thief-eyes', 'thief-in');
    if (el) el.dataset.thief = '';
    say(remaining[thiefGoal] > 0 ? 'Shoo! Off you go!' : 'No more thieves. Good job!', 'big');
  }

  /** After each move: a new squirrel comes, or the one left alone steals her piece and hops on. */
  async function thiefTurn() {
    if (thiefGoal < 0 || remaining[thiefGoal] <= 0 || over || goalsMet()) return;
    const at = thiefAt(grid);
    if (!at) {
      sinceSteal = 0;
      const p = thiefArrives(grid, wantedKinds(), thiefBlocked);
      if (p) {
        renderAll();
        tileEls.get(grid[p[0]][p[1]]!.id)?.classList.add('thief-in');
      }
      return;
    }
    if (shooedThisMove || ++sinceSteal < STEAL_EVERY) {
      if (!shooedThisMove && sinceSteal === STEAL_EVERY - 1) tileEls.get(grid[at[0]][at[1]]!.id)?.classList.add('thief-eyes');
      return;
    }
    sinceSteal = 0;
    const old = grid[at[0]][at[1]]!;
    const oldEl = tileEls.get(old.id);
    oldEl?.classList.add('stolen');
    sfx.whoosh();
    await wait(260);
    const { kind, to } = thiefSteals(grid, at, wantedKinds(), thiefBlocked);
    oldEl?.remove();
    tileEls.delete(old.id);
    let back = false;
    level.goals.forEach((g, i) => {
      if (g.type === 'collect' && g.kind === kind && remaining[i] > 0 && remaining[i] < g.count) {
        remaining[i]++;
        back = true;
      }
    });
    if (stealSaid++ < 2 || Math.random() < 0.4) say(back ? `The squirrel stole a ${KINDS[kind].name.toLowerCase()}! +1 to go.` : 'The squirrel nabbed a piece!', 'sad');
    if (!to) say('The squirrel ran off with it.', 'sad');
    renderAll();
    renderHud();
    await fall();
    await cascade([]);
  }

  /** The mid-level surprise, once, partway through. */
  async function surpriseTurn() {
    const sp = level.surprise;
    if (!sp || movesMade !== sp.at || over || goalsMet()) return;
    await wait(150);
    if (sp.kind === 'moves') {
      moves += 3;
      callout(boardEl, 'Surprise!', 2, '+3 moves');
      say('Buttercup found 3 extra moves!', 'big');
      sfx.goal();
      renderHud();
      return;
    }
    if (sp.kind === 'mud') {
      const cells = muddyPaws(grid, mud, (r, c) => leaf[r][c]);
      for (const [r, c] of cells) cellEls[r][c].classList.add('mud', 'tracked');
      level.goals.forEach((g, i) => g.type === 'mud' && (remaining[i] += cells.length));
      callout(boardEl, 'Muddy paws!', 1, '');
      say('Oops! Micah tracked mud in.', 'sad');
      sfx.splash();
      renderHud();
      return;
    }
    const cells = surprisePieces(grid, sp.kind, locked);
    if (!cells.length) return;
    callout(boardEl, 'Surprise!', 2, sp.kind === 'treats' ? 'Treat drop' : sp.kind === 'bark' ? 'Doorbell!' : 'Micah!');
    say(sp.kind === 'treats' ? 'A treat drop! Two Zoomies.' : sp.kind === 'bark' ? 'Doorbell! A Big Bark.' : 'A Micah piece popped up!', 'big');
    sfx.powerUp();
    renderAll();
    for (const [r, c] of cells) {
      tileEls.get(grid[r][c]!.id)?.classList.add('born');
      ring(boardEl, ((c + 0.5) / COLS) * 100, ((r + 0.5) / ROWS) * 100, '#ffc12e', 1);
    }
  }

  /** Everything that happens after a move: the squirrel, a surprise, the boss. */
  async function afterMove() {
    movesMade++;
    // Every other move Yoshi hops down a row on her own.
    if (yoshiGoal >= 0 && remaining[yoshiGoal] > 0 && movesMade % 2 === 0 && !over && !goalsMet() && yoshiHops(grid, locked).length) {
      sfx.hop();
      renderAll();
      await wait(280);
      await cascade([]);
    }
    await thiefTurn();
    await surpriseTurn();
    if (!goalsMet()) await bossThrows();
  }

  /** Part 1 done: the board slides away and part 2's board rolls in, with more moves. */
  async function nextStage() {
    const st = level.stage2!;
    part = 2;
    undoSnap = null;
    clearHint();
    sfx.popper();
    callout(boardEl, 'Part 1 done!', 3, 'Here comes part 2');
    confetti(boardEl, 50, 50, 30, 1);
    say('Part 2! A new board.', 'big');
    await wait(700);
    boardEl.classList.add('stage-out');
    await wait(420);
    const { goals, moves: bonus, ...layers } = st;
    level = { ...level, mud: undefined, yarn: undefined, leaves: undefined, bubbles: undefined, boxes: undefined, burrs: undefined, ...layers, shape: st.shape, goals, stage2: undefined };
    grid = createGrid(ROWS, COLS, Math.random, kinds);
    placeHoles(grid, level.shape);
    placeBoxes(grid, level.boxes);
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        mud[r][c] = mudDepth(level, r, c);
        leaf[r][c] = level.leaves?.[r]?.[c] === 'l';
        yarn[r][c] = level.yarn?.[r]?.[c] === 'y';
        burr[r][c] = level.burrs?.[r]?.[c] === 'r';
        soap[r][c] = level.bubbles?.[r]?.[c] === 'b';
        for (const els of [yarnEls, burrEls, bubbleEls]) {
          els[r][c]?.remove();
          els[r][c] = null;
        }
        if (yarn[r][c]) yarnEls[r][c] = makeYarnEl(r, c);
        if (burr[r][c]) burrEls[r][c] = makeBurrEl(r, c);
        if (soap[r][c]) bubbleEls[r][c] = makeBubbleEl(r, c);
      }
    if (!hasMove(grid, locked)) shuffle(grid);
    drawCells();
    remaining.length = 0;
    totals.length = 0;
    for (const g of goals) {
      const n = g.type === 'collect' || g.type === 'power' ? g.count : g.type === 'mud' ? mudCount(level) : g.type === 'yarn' ? yarnCount(level) : g.type === 'leaves' ? leafCount(level) : g.type === 'bubbles' ? bubbleCount(level) : g.type === 'boxes' ? boxTotal(level) : g.type === 'burrs' ? burrCount(level) : g.type === 'score' ? g.target : 0;
      remaining.push(n);
      totals.push(n);
    }
    goalsDone = 0;
    moves += bonus;
    for (const el of tileEls.values()) el.remove();
    tileEls.clear();
    renderAll();
    for (const el of tileEls.values()) el.classList.add('born');
    screen.querySelector('.goals')!.classList.toggle('many', goals.length > 2);
    renderHud();
    boardEl.classList.remove('stage-out');
    boardEl.classList.add('stage-in');
    sfx.whoosh();
    await wait(450);
    boardEl.classList.remove('stage-in');
    say(`Part 2! +${bonus} moves.`, 'big');
  }

  /** Put the board back in a playable state: fill any holes and redraw every piece. */
  function heal() {
    if (grid.some((row) => row.some((t) => !t))) applyGravity(grid, Math.random, kinds);
    boardEl.querySelectorAll('.tile.pop, .dusted').forEach((e) => e.classList.remove('pop', 'dusted'));
    renderAll();
    renderHud();
  }
  /**
   * Runs a board action with input locked. Whatever happens inside (a bug, a sound
   * that fails to play), the lock is always released and the board is repaired,
   * so the game can never freeze with a hole in it.
   */
  async function runLocked(fn: () => Promise<void>) {
    busy = true;
    try {
      await fn();
    } catch (err) {
      console.error('Board action failed, repairing the board', err);
      try {
        heal();
      } catch (e2) {
        console.error(e2);
      }
    } finally {
      busy = false;
    }
  }

  async function trySwap(a: Pos, b: Pos) {
    if (busy || over || !isAdjacent(a, b)) return;
    if (isHole(grid[a[0]][a[1]]) || isHole(grid[b[0]][b[1]])) return selectCell(null);
    if (isBossCell(grid[a[0]][a[1]]) || isBossCell(grid[b[0]][b[1]])) {
      selectCell(null);
      sfx.bad();
      if (bossEl) replay(bossEl, 'hit');
      say('Micah can\u2019t move that! Match right beside it to chase it off.', 'sad');
      return;
    }
    if (locked(...a) || locked(...b)) {
      selectCell(null);
      sfx.bad();
      haptic.bad();
      if (isBox(grid[a[0]][a[1]]) || isBox(grid[b[0]][b[1]])) {
        say('Too heavy to move. Match right beside it.', 'sad');
        return;
      }
      if (grid[a[0]][a[1]]?.thief || grid[b[0]][b[1]]?.thief) {
        say('The squirrel won\u2019t let go! Match right beside her.', 'sad');
        return;
      }
      if (burr[a[0]][a[1]] || burr[b[0]][b[1]]) {
        say('A burr has it stuck. Match next to it to pick it out.', 'sad');
        return;
      }
      const soapy = soap[a[0]][a[1]] || soap[b[0]][b[1]];
      const y = (soapy ? bubbleEls[a[0]][a[1]] ?? bubbleEls[b[0]][b[1]] : null) ?? yarnEls[a[0]][a[1]] ?? yarnEls[b[0]][b[1]];
      y?.classList.remove('tug');
      void y?.offsetWidth;
      y?.classList.add('tug');
      say(soapy ? 'Too slippery! Make a match right beside the bubble to pop it.' : 'That piece is tangled in yarn. Match through it to free it.', 'sad');
      return;
    }
    clearHint();
    selectCell(null);
    let legal = false;
    await runLocked(async () => {
      sfx.swap();
      haptic.tick();
      legal = isLegalSwap(grid, a, b);
      const before: Snap = {
        grid: cloneGrid(grid),
        mud: mud.map((row) => [...row]),
        yarn: yarn.map((row) => [...row]),
        leaf: leaf.map((row) => [...row]),
        burr: burr.map((row) => [...row]),
        bubble: soap.map((row) => [...row]),
        remaining: [...remaining],
        moves,
        score,
        goalsDone,
      };
      swap(grid, a, b);
      renderAll();
      await wait(170);
      if (!legal) {
        swap(grid, a, b);
        renderAll();
        sfx.bad();
        haptic.bad();
        for (const p of [a, b]) {
          const piece = tileEls.get(grid[p[0]][p[1]]?.id ?? -1)?.querySelector<HTMLElement>('.piece');
          if (piece) replay(piece, 'nope');
        }
        say('That swap doesn\u2019t make a match.', 'sad');
        await wait(170);
        return;
      }
      undoSnap = before;
      endGuide();
      moves--;
      if (moves === 5) sfx.warn();
      renderHud();
      const forced = comboClears(grid, a, b) ?? [];
      if (forced.length) renderAll();
      rakedThisMove = false;
      pickedThisMove = false;
      shooedThisMove = false;
      await cascade([b, a], forced);
      if (!rakedThisMove && leavesLeft() > 0) blowLeaf();
      if (!pickedThisMove && burrsLeft() > 0) spreadBurr();
      await afterMove();
    });
    if (legal) await checkEnd();
    armHint();
  }

  function selectCell(p: Pos | null) {
    boardEl.querySelectorAll('.selected, .mergeable').forEach((e) => e.classList.remove('selected', 'mergeable'));
    selected = p;
    if (p) {
      tileEls.get(grid[p[0]][p[1]]!.id)?.classList.add('selected');
      sfx.select();
      // On a merge level every piece it could merge with lights up.
      if (level.merge) for (const [r, c] of mergePartners(grid, p, locked)) tileEls.get(grid[r][c]!.id)?.classList.add('mergeable');
    }
  }

  // ── Merge levels: tap a piece, then one just like it, to merge them ──
  const mergeGoals = level.goals.flatMap((g, i) => (g.type === 'merge' ? [{ g, i }] : []));
  /** The hint on a merge level: the next merge toward an unfinished merge goal. */
  function mergeHint(): [Pos, Pos] | null {
    if (!level.merge) return null;
    for (const { g, i } of mergeGoals) {
      if (remaining[i] <= 0) continue;
      const mv = findMerge(grid, locked, g.kind, g.tier);
      if (mv) return mv;
    }
    // A Micah goal: two golden pieces make her.
    if (level.goals.some((g, i) => g.type === 'power' && g.power === 'micah' && remaining[i] > 0)) {
      const mv = findMerge(grid, locked, undefined, MAX_TIER + 1);
      if (mv && tierOf(grid[mv[0][0]][mv[0][1]]) === MAX_TIER) return mv;
    }
    return null;
  }
  let mergeSaid = 0;
  async function tryMerge(a: Pos, b: Pos) {
    if (busy || over || !canMerge(grid, a, b, locked)) return;
    clearHint();
    selectCell(null);
    await runLocked(async () => {
      undoSnap = {
        grid: cloneGrid(grid),
        mud: mud.map((row) => [...row]),
        yarn: yarn.map((row) => [...row]),
        leaf: leaf.map((row) => [...row]),
        burr: burr.map((row) => [...row]),
        bubble: soap.map((row) => [...row]),
        remaining: [...remaining],
        moves,
        score,
        goalsDone,
      };
      endGuide();
      const from = grid[a[0]][a[1]]!;
      const into = grid[b[0]][b[1]]!;
      const kind = into.kind;
      // The first piece slides over onto the second one.
      const fromEl = tileEls.get(from.id);
      fromEl?.classList.add('merging');
      if (fromEl) placeEl(fromEl, b[0], b[1]);
      sfx.swap();
      await wait(220);
      moves--;
      shooedThisMove = false;
      if (moves === 5) sfx.warn();
      const made = mergePieces(grid, a, b);
      fromEl?.remove();
      tileEls.delete(from.id);
      tileEls.get(into.id)?.remove();
      tileEls.delete(into.id);
      const el = makeTileEl(made);
      placeEl(el, b[0], b[1]);
      el.classList.add('born', 'merged');
      const tier = tierOf(made);
      const x = ((b[1] + 0.5) / COLS) * 100, y = ((b[0] + 0.5) / ROWS) * 100;
      ring(boardEl, x, y, '#ffc12e', made.special === 'micah' ? 2.4 : 1 + tier * 0.3);
      sfx.powerUp();
      haptic.power();
      bump(save, 'merges');
      score += made.special === 'micah' ? 500 : 60 * tier;
      if (made.special === 'micah') {
        confetti(boardEl, x, y, 30, 1.1);
        callout(boardEl, 'Micah!', 3, 'Two golden ones');
        bump(save, 'micah');
        level.goals.forEach((g, i) => g.type === 'power' && g.power === 'micah' && remaining[i]--);
        say('Two golden ones made a Micah piece!', 'big');
      } else {
        level.goals.forEach((g, i) => g.type === 'merge' && g.kind === kind && g.tier === tier && remaining[i]--);
        if (tier === MAX_TIER) callout(boardEl, 'Golden!', 2, '');
        say(tier === MAX_TIER ? `A golden ${KINDS[kind].name.toLowerCase()}!` : mergeSaid++ < 1 ? `A big ${KINDS[kind].name.toLowerCase()}! Merge two of those next.` : CHEERS[Math.floor(Math.random() * CHEERS.length)], 'big');
      }
      const doneNow = level.goals.filter((g, i) => (g.type === 'score' ? score >= g.target : remaining[i] <= 0)).length;
      if (doneNow > goalsDone) {
        goalsDone = doneNow;
        setTimeout(() => sfx.goal(), 200);
      }
      renderHud();
      await wait(200);
      el.classList.remove('merged');
      // The emptied cell fills from above, which can set off matches of its own.
      // Leaves and burrs only spread after a swap, so a merge never makes them worse.
      await fall();
      await cascade([]);
      await afterMove();
    });
    await checkEnd();
    armHint();
  }

  async function useTool(id: BoosterId) {
    if (busy || over) return;
    if (!save.inventory[id]) {
      showShop(() => renderHud());
      return;
    }
    if (id === 'treat') {
      treatMode = !treatMode;
      dustMode = friendMode = false;
      say(treatMode ? 'Tap any piece and Micah will eat it.' : 'Treat put away.');
      renderHud();
      return;
    }
    if (id === 'dust') {
      dustMode = !dustMode;
      treatMode = friendMode = false;
      say(dustMode ? 'Tap a piece. Every piece like it turns into the kind you need.' : 'Magic Dust put away.');
      renderHud();
      return;
    }
    if (id === 'bed') {
      if (!undoSnap) {
        say('Make a move first. The bed remembers your last one.', 'sad');
        return;
      }
      save.inventory.bed--;
      persist(save);
      const snap = undoSnap;
      undoSnap = null;
      await runLocked(async () => {
        treatMode = dustMode = false;
        restore(snap);
        sfx.whoosh();
        say('Micah had a nap on her memory foam. Last move undone!', 'big');
        await wait(350);
      });
      armHint();
      return;
    }
    undoSnap = null;
    save.inventory[id]--;
    persist(save);
    if (id === 'leash') {
      moves += 5;
      sfx.whoosh();
      say('Long walk! +5 moves', 'big');
      renderHud();
    }
    if (id === 'squirrel') {
      await runLocked(async () => {
        sfx.squirrel();
        say('SQUIRREL!!', 'big');
        shuffle(grid);
        renderAll();
        await wait(350);
        await cascade([]);
      });
      renderHud();
      await checkEnd();
    }
  }

  /** A burr hitches a ride onto the piece next door. */
  function spreadBurr() {
    const p = spreadLeaf(burr, (r, c) => yarn[r][c] || soap[r][c] || isBox(grid[r][c]) || isFixed(grid[r][c]));
    if (!p) return;
    burrEls[p[0]][p[1]] = makeBurrEl(p[0], p[1]);
    burrEls[p[0]][p[1]]!.classList.add('blown');
    syncBurrs();
    sfx.whoosh();
    if (burrSaid++ < 2 || Math.random() < 0.2) say(burrSaid === 1 ? 'The burr stuck to the next piece. Pick one every move.' : 'Another burr!', 'sad');
    renderHud();
  }

  /** The wind blows one more leaf onto the board, next to the others. */
  function blowLeaf() {
    const p = spreadLeaf(leaf, (r, c) => mud[r][c] > 0 || yarn[r][c] || soap[r][c] || burr[r][c] || isBox(grid[r][c]) || isFixed(grid[r][c]));
    if (!p) return;
    const el = cellEls[p[0]][p[1]];
    el.classList.add('leafy', 'blown');
    syncLeaves();
    sfx.whoosh();
    if (blownSaid++ < 2 || Math.random() < 0.2) say(blownSaid === 1 ? 'Whoosh! The wind blew in another leaf. Rake some each move.' : 'More leaves blew in!', 'sad');
    renderHud();
  }

  /** Put the board back exactly as it was in a snapshot (Orthopedic Bed). */
  function restore(snap: Snap) {
    clearHint();
    selectCell(null);
    grid = cloneGrid(snap.grid);
    moves = snap.moves;
    score = snap.score;
    goalsDone = snap.goalsDone;
    starsLit = level.stars.filter((st) => score >= st).length;
    snap.remaining.forEach((v, i) => (remaining[i] = v));
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        mud[r][c] = snap.mud[r][c];
        cellEls[r][c].classList.toggle('mud', mud[r][c] > 0);
        cellEls[r][c].classList.toggle('deep', mud[r][c] > 1);
        cellEls[r][c].classList.remove('cleaned');
        leaf[r][c] = snap.leaf[r][c];
        cellEls[r][c].classList.toggle('leafy', leaf[r][c]);
        cellEls[r][c].classList.remove('blown', 'raked');
        yarn[r][c] = snap.yarn[r][c];
        if (yarn[r][c] && !yarnEls[r][c]?.isConnected) yarnEls[r][c] = makeYarnEl(r, c);
        else if (!yarn[r][c] && yarnEls[r][c]) {
          yarnEls[r][c]!.remove();
          yarnEls[r][c] = null;
        }
        burr[r][c] = snap.burr[r][c];
        if (burr[r][c] && !burrEls[r][c]?.isConnected) burrEls[r][c] = makeBurrEl(r, c);
        else if (!burr[r][c] && burrEls[r][c]) {
          burrEls[r][c]!.remove();
          burrEls[r][c] = null;
        }
        soap[r][c] = snap.bubble[r][c];
        if (soap[r][c] && !bubbleEls[r][c]?.isConnected) bubbleEls[r][c] = makeBubbleEl(r, c);
        else if (!soap[r][c] && bubbleEls[r][c]) {
          bubbleEls[r][c]!.remove();
          bubbleEls[r][c] = null;
        }
      }
    }
    for (const el of tileEls.values()) el.remove();
    tileEls.clear();
    renderAll();
    syncBoss();
    for (const el of tileEls.values()) el.classList.add('born');
    renderHud();
  }

  async function dustTile(p: Pos) {
    const t = grid[p[0]][p[1]];
    if (!t || t.kind < 0) {
      say('Sprinkle the dust on a regular piece, not Micah.', 'sad');
      return;
    }
    dustMode = false;
    undoSnap = null;
    save.inventory.dust--;
    persist(save);
    clearHint();
    selectCell(null);
    await runLocked(async () => {
      const from = t.kind;
      const wanted = level.goals.flatMap((g, i) => (g.type === 'collect' ? [{ kind: g.kind, left: remaining[i] }] : []));
      const to = dustTarget(grid, from, kinds, wanted);
      const changed = transformKind(grid, from, to);
      sfx.powerUp();
      say(`Sparkle! Every ${KINDS[from].name.toLowerCase()} became a ${KINDS[to].name.toLowerCase()}.`, 'big');
      renderAll();
      for (const k of changed) {
        const [r, c] = unkey(k);
        tileEls.get(grid[r][c]!.id)?.classList.add('born', 'dusted');
      }
      renderHud();
      await wait(450);
      boardEl.querySelectorAll('.dusted').forEach((e) => e.classList.remove('dusted'));
      await cascade([]);
    });
    renderHud();
    await checkEnd();
    armHint();
  }

  async function eatTile(p: Pos) {
    undoSnap = null;
    treatMode = false;
    save.inventory.treat--;
    bump(save, 'treats');
    persist(save);
    await runLocked(async () => {
      sfx.crunch();
      say('Nom nom nom!', 'big');
      if (isJunk(grid[p[0]][p[1]])) {
        // A treat lets Micah reach up and eat junk wherever it is.
        const t = grid[p[0]][p[1]]!;
        say(JUNK_ITEMS[t.junk ?? 0].line, 'big');
        tileEls.get(t.id)?.classList.add('gulp');
        remaining[junkGoal]--;
        bump(save, 'junk');
        score += 150;
        renderHud();
        await wait(380);
        tileEls.get(t.id)?.remove();
        tileEls.delete(t.id);
        grid[p[0]][p[1]] = null;
        await fall();
        await cascade([]);
        return;
      }
      await cascade([], [key(p[0], p[1])]);
    });
    renderHud();
    await checkEnd();
  }

  // Dev server only: finish this part's goals (to preview a two-part level's switch).
  if (import.meta.env.DEV) (window as unknown as { __finishPart: () => Promise<void> }).__finishPart = async () => {
    remaining.fill(0);
    score = Math.max(score, ...level.goals.map((g) => (g.type === 'score' ? g.target : 0)));
    await checkEnd();
  };
  async function checkEnd() {
    if (over) return;
    if (goalsMet() && level.stage2) {
      await runLocked(nextStage);
      armHint();
      return;
    }
    if (goalsMet()) {
      over = true;
      if (save.rest?.[level.id]) delete save.rest[level.id];
      sfx.win();
      haptic.win();
      sfx.popper();
      callout(boardEl, 'Level clear!', 5, moves > 0 ? 'Victory lap!' : '');
      confetti(boardEl, 50, 60, 50, 1.3);
      hearts(mascot, 5);
      await wait(700);
      // A tap anywhere fast-forwards the victory lap to the results.
      const hurry = () => {
        timeScale = 0.15;
        boardEl.classList.add('hurry');
      };
      screen.addEventListener('pointerdown', hurry);
      if (moves > 0) {
        // Victory lap: each spare move turns a random piece into Zoomies, then they all go off.
        say(`Victory lap with ${moves} spare moves! Tap to skip.`, 'big');
        const before = score;
        const laps = Math.min(moves, 12);
        const forced: number[] = [];
        for (let i = 0; i < laps; i++) {
          const r = Math.floor(Math.random() * ROWS);
          const c = Math.floor(Math.random() * COLS);
          const t = grid[r][c];
          if (!t || t.special !== 'none' || t.kind < 0) continue;
          t.special = Math.random() < 0.5 ? 'zoomRow' : 'zoomCol';
          forced.push(key(r, c));
          moves--;
          renderAll();
          renderHud();
          sfx.swap();
          await wait(120);
        }
        score += moves * 100; // any moves that couldn't become Zoomies still count
        moves = 0;
        try {
          await cascade([], forced);
        } catch (err) {
          // The level is already won: never let a hiccup here stop the win screen.
          console.error(err);
        }
        bonusPts = score - before;
        renderHud();
      } else {
        say('Level cleared. Good dog!', 'big');
      }
      await wait(500);
      screen.removeEventListener('pointerdown', hurry);
      timeScale = 1;
      boardEl.classList.remove('hurry');
      finish(true);
    } else if (moves <= 0) {
      over = true;
      // No harsh fail: Micah yawns and curls up, and the progress made turns into a head start.
      if (restable) {
        const left = level.goals.map((g, i) => (g.type === 'score' ? Math.max(0, g.target - score) : remaining[i]));
        const kept = restAfterLoss(level.goals, totals, left, save.rest?.[level.id]);
        if (kept.some((p) => p > 0)) save.rest = { ...save.rest, [level.id]: kept };
        persist(save);
      }
      clearHint();
      sfx.lose();
      setBubble('Yawn\u2026 Micah\u2019s sleepy.');
      bubble.classList.remove('show');
      void bubble.offsetWidth;
      bubble.classList.add('show');
      mascot.classList.remove('bounce', 'shake', 'cheer');
      mascot.classList.add('sleepy');
      await wait(1100);
      finish(false);
    }
  }

  function finish(won: boolean) {
    clearHint();
    if (won && level.id === WEEKLY_ID) {
      const stars = level.stars.filter((s) => score >= s).length || 1;
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      const prize = claimWeekly(save);
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      for (let s = 1; s <= stars; s++) setTimeout(() => sfx.star(s), 300 + s * 200);
      const m = modal(`
        <div class="modal-head">
          ${micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">Weekly Walk</p><h2>Walk complete!</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <div class="result-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map((s) => `<i class="${s <= stars ? 'on' : ''}" style="animation-delay:${s * 0.2}s">${UI.star}</i>`).join('')}</div>
        ${prize ? `<div class="stamp-row" aria-label="${Math.min(prize.stamps, STAMPS_FOR_COAT)} of ${STAMPS_FOR_COAT} paw stamps">${stampRow(prize.stamps, true)}</div>` : ''}
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          ${prize ? `<dt>Weekly prize</dt><dd>${icon('biscuit', 'biscuit-icon')}${prize.biscuits}</dd>` : ''}
          <dt>Win streak</dt><dd>${save.winStreak}</dd>
        </dl>
        <p class="notice">${prize?.coat ? 'Four paw stamps! The <b>Rain Slicker</b> is waiting in Micah\u2019s Closet.' : prize ? 'Paw stamp collected. A new walk starts every Monday.' : 'You\u2019ve already won this week\u2019s prize. A new walk starts on Monday.'}</p>
        <div class="actions">
          <button class="btn to-map">Back to map</button>
          <button class="btn secondary replay">Walk it again</button>
        </div>`);
      m.querySelector('.replay')!.addEventListener('click', () => (m.remove(), showLevelIntro(level)));
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap()));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({ title: 'Weekly Walk done', subtitle: ZONES[level.zone].name, stars, lines: [['Score', score.toLocaleString()], ['Paw stamps', String(save.weekly.stamps)], ['Win streak', String(save.winStreak)]] }),
      );
      return;
    }
    if (won && isDailyLevel(level)) {
      const stars = level.stars.filter((s) => score >= s).length || 1;
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      const prize = claimDailyWalk(save);
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      confettiRain(stars * 18 + 10);
      for (let st = 1; st <= stars; st++) setTimeout(() => sfx.star(st), 300 + st * 200);
      const m = modal(`
        <div class="modal-head">
          ${micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">${dailyDate()}</p><h2>Daily Walk done!</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <div class="result-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map((s) => `<i class="${s <= stars ? 'on' : ''}" style="animation-delay:${s * 0.2}s">${UI.star}</i>`).join('')}</div>
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          <dt>Day streak</dt><dd>${dailyStreak(save)}</dd>
          ${prize ? `<dt>Biscuits earned</dt><dd>${icon('biscuit', 'biscuit-icon')}${prize.biscuits}</dd>` : ''}
        </dl>
        <p class="notice">${prize ? 'A new walk is waiting tomorrow.' : 'Today\u2019s prize is already yours. New walk tomorrow.'}</p>
        <div class="actions">
          <button class="btn endless">Try the Endless Walk</button>
          <div class="pair">
            <button class="btn secondary to-map">Back to map</button>
            <button class="btn secondary replay">Play again</button>
          </div>
        </div>`);
      m.querySelectorAll<HTMLElement>('.result-stars i.on').forEach((st, i) => setTimeout(() => confetti(st, 50, 50, 14, 2.5), 380 + i * 200));
      m.querySelector('.replay')!.addEventListener('click', () => (m.remove(), showLevelIntro(level)));
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap()));
      m.querySelector('.endless')!.addEventListener('click', () => (m.remove(), showMap(), showWalks()));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({ title: 'Daily Walk done', subtitle: dailyDate(), stars, lines: [['Score', score.toLocaleString()], ['Day streak', String(dailyStreak(save))], ['Win streak', String(save.winStreak)]] }),
      );
      return;
    }
    if (won && isEndlessLevel(level)) {
      const n = endlessStage(level);
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      // Only the stage the walk is on moves it forward (not a replay from an old screen).
      const prize = save.walks.stage === n ? claimStage(save, n) : null;
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      confettiRain(prize?.best ? 50 : 24);
      setTimeout(() => sfx.popper(), 250);
      const nextUp = stageRate(n + 1) < stageRate(n);
      const m = modal(`
        <div class="modal-head">
          ${micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">Endless Walk</p><h2>Stage ${n} cleared</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          <dt>Best stage</dt><dd>${save.walks.best}${prize?.best ? ' <span class="walk-streak">New best!</span>' : ''}</dd>
          ${prize ? `<dt>Biscuits earned</dt><dd>${icon('biscuit', 'biscuit-icon')}${prize.biscuits}</dd>` : ''}
        </dl>
        ${nextUp ? '<p class="notice">The walk gets a little harder from here.</p>' : ''}
        <div class="actions">
          ${save.walks.stage ? `<button class="btn next">Stage ${save.walks.stage}</button>` : ''}
          <button class="btn secondary to-map">Back to map</button>
        </div>`);
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap()));
      m.querySelector('.next')?.addEventListener('click', () => (m.remove(), showLevelIntro(endlessLevel(save.walks.seed, save.walks.stage))));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({ title: `Endless Walk: stage ${n}`, subtitle: 'Endless Walk', stars: 3, lines: [['Stage', String(n)], ['Best stage', String(save.walks.best)], ['Score', score.toLocaleString()]] }),
      );
      return;
    }
    if (won && isArkLevel(level)) {
      const n = arkNumber(level);
      const stars = level.stars.filter((s) => score >= s).length || 1;
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      const prize = claimArk(save, n);
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      confettiRain(stars * 18 + 10);
      for (let st = 1; st <= stars; st++) setTimeout(() => sfx.star(st), 300 + st * 200);
      const next = arkNext(save);
      const outfit = prize?.hat ? 'hardhat' : prize?.mask ? 'bandit' : '';
      const m = modal(`
        <div class="modal-head">
          ${outfit ? `<img class="modal-avatar cheer" src="${costumeUrl(outfit)}" alt="">` : micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">Noah\u2019s Ark</p><h2>Ark ${n} cleared</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <div class="result-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map((s) => `<i class="${s <= stars ? 'on' : ''}" style="animation-delay:${s * 0.2}s">${UI.star}</i>`).join('')}</div>
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          <dt>Ark levels won</dt><dd>${save.ark.length} of ${ARK_COUNT}</dd>
          <dt>Junk eaten, all time</dt><dd>${save.tally.junk ?? 0}</dd>
          ${prize ? `<dt>Biscuits earned</dt><dd>${icon('biscuit', 'biscuit-icon')}${prize.biscuits}</dd>` : ''}
        </dl>
        ${prize?.hat ? '<p class="notice">Every Noah\u2019s Ark level done! The <b>Hard Hat</b> is waiting in Micah\u2019s Closet. Safety first, snacks second.</p>' : prize?.mask ? '<p class="notice">The raccoons made Micah one of their own. The <b>Bandit Mask</b> is waiting in Micah\u2019s Closet!</p>' : ''}
        <div class="actions">
          ${next ? `<button class="btn next">Play Noah\u2019s Ark ${next}</button>` : ''}
          <div class="pair">
            <button class="btn secondary to-map">Back to map</button>
            <button class="btn secondary replay">Play again</button>
          </div>
        </div>`);
      m.querySelectorAll<HTMLElement>('.result-stars i.on').forEach((st, i) => setTimeout(() => confetti(st, 50, 50, 14, 2.5), 380 + i * 200));
      m.querySelector('.replay')!.addEventListener('click', () => (m.remove(), showLevelIntro(level)));
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap()));
      m.querySelector('.next')?.addEventListener('click', () => (m.remove(), showLevelIntro(ARK_LEVELS[next - 1])));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({ title: `Ark ${n} cleared`, subtitle: 'Noah\u2019s Ark', stars, lines: [['Score', score.toLocaleString()], ['Junk eaten', String(save.tally.junk ?? 0)], ['Win streak', String(save.winStreak)]] }),
      );
      return;
    }
    if (won && isWinterLevel(level)) {
      const n = winterNumber(level);
      const stars = level.stars.filter((s) => score >= s).length || 1;
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      const prize = claimWinter(save, n);
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      confettiRain(stars * 18 + 10);
      for (let st = 1; st <= stars; st++) setTimeout(() => sfx.star(st), 300 + st * 200);
      const next = winterNext(save);
      const outfit = prize?.hat ? 'santa' : prize?.antlers ? 'antlers' : '';
      const m = modal(`
        <div class="modal-head">
          ${outfit ? `<img class="modal-avatar cheer" src="${costumeUrl(outfit)}" alt="">` : micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">Micah\u2019s Winter</p><h2>Winter ${n} cleared</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <div class="result-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map((s) => `<i class="${s <= stars ? 'on' : ''}" style="animation-delay:${s * 0.2}s">${UI.star}</i>`).join('')}</div>
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          <dt>Winter levels won</dt><dd>${winterWon(save).length} of ${WINTER_COUNT}</dd>
          ${prize ? `<dt>Biscuits earned</dt><dd>${icon('biscuit', 'biscuit-icon')}${prize.biscuits}</dd>` : ''}
        </dl>
        ${prize?.hat ? '<p class="notice">Every winter level done! The <b>Santa Hat</b> is waiting in Micah\u2019s Closet. Ho ho woof!</p>' : prize?.antlers ? '<p class="notice">The <b>Reindeer Antlers</b> are waiting in Micah\u2019s Closet!</p>' : ''}
        <div class="actions">
          ${next ? `<button class="btn next">Play winter ${next}</button>` : ''}
          <div class="pair">
            <button class="btn secondary to-map">Back to map</button>
            <button class="btn secondary replay">Play again</button>
          </div>
        </div>`);
      m.querySelectorAll<HTMLElement>('.result-stars i.on').forEach((st, i) => setTimeout(() => confetti(st, 50, 50, 14, 2.5), 380 + i * 200));
      m.querySelector('.replay')!.addEventListener('click', () => (m.remove(), showLevelIntro(level)));
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap()));
      m.querySelector('.next')?.addEventListener('click', () => (m.remove(), showLevelIntro(WINTER_LEVELS[next - 1])));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({ title: `Winter ${n} cleared`, subtitle: 'Micah\u2019s Winter', stars, lines: [['Score', score.toLocaleString()], ['Winter levels', `${winterWon(save).length} of ${WINTER_COUNT}`], ['Win streak', String(save.winStreak)]] }),
      );
      return;
    }
    if (won) {
      const stars = level.stars.filter((s) => score >= s).length || 1;
      const firstClear = !(save.stars[level.id] > 0);
      const earned = stars * 10 + (firstClear ? 20 : 0);
      const newStars = Math.max(0, stars - (save.stars[level.id] ?? 0));
      save.stars[level.id] = Math.max(save.stars[level.id] ?? 0, stars);
      save.winStreak = streakAtStart + 1;
      bump(save, 'wins');
      save.tally.bestStreak = Math.max(save.tally.bestStreak ?? 0, save.winStreak);
      save.best[level.id] = Math.max(save.best[level.id] ?? 0, score);
      save.biscuits += earned;
      const tags = awardBadges(save);
      persist(save);
      setTimeout(() => celebrate(tags), 1400);
      confettiRain(stars * 18 + 10);
      setTimeout(() => sfx.popper(), 250);
      for (let s = 1; s <= stars; s++) setTimeout(() => sfx.star(s), 300 + s * 200);
      const m = modal(`
        <div class="modal-head">
          ${micahImg('modal-avatar cheer')}
          <div><p class="eyebrow">${zone.name}</p><h2>Level ${level.id} cleared</h2></div>
          <button class="round-btn share-btn" aria-label="Share this win">${UI.share}</button>
        </div>
        <div class="result-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map((s) => `<i class="${s <= stars ? 'on' : ''}" style="animation-delay:${s * 0.2}s">${UI.star}</i>`).join('')}</div>
        <dl class="stat-rows">
          <dt>Score</dt><dd>${score.toLocaleString()}</dd>
          ${bestChain >= 2 ? `<dt>Biggest combo</dt><dd>x${bestChain}</dd>` : ''}
          ${bonusPts ? `<dt>Victory lap</dt><dd>${bonusPts.toLocaleString()}</dd>` : ''}
          ${newStars ? `<dt>New stars for Micah's Yard</dt><dd><span class="star-pill">${UI.star}</span>${newStars}</dd>` : ''}
          <dt>Win streak</dt><dd>${save.winStreak}</dd>
          <dt>Biscuits earned</dt><dd>${icon('biscuit', 'biscuit-icon')}${earned}</dd>
        </dl>
        <div class="actions">
          ${level.id < LEVELS.length ? `<button class="btn next">Play level ${level.id + 1}</button>` : `<button class="btn finale">See Micah\u2019s big finish</button>`}
          <div class="pair">
            <button class="btn secondary to-map">Back to map</button>
            <button class="btn secondary replay">Play again</button>
          </div>
        </div>`);
      // Each star bursts with a little confetti as it lands.
      m.querySelectorAll<HTMLElement>('.result-stars i.on').forEach((st, i) => setTimeout(() => confetti(st, 50, 50, 14, 2.5), 380 + i * 200));
      m.querySelector('.replay')!.addEventListener('click', () => (m.remove(), showLevelIntro(level)));
      // Going back to the map shows Micah walking on to the newly unlocked level.
      // Only a first clear unlocks a new level, so replays don't send her walking.
      const walkFrom = firstClear ? level.id : undefined;
      m.querySelector('.to-map')!.addEventListener('click', () => (m.remove(), showMap(level.id, walkFrom)));
      m.querySelector('.finale')?.addEventListener('click', () => (m.remove(), showFinale()));
      m.querySelector('.share-btn')!.addEventListener('click', () =>
        shareWin({
          title: `Level ${level.id} cleared`,
          subtitle: zone.name,
          stars,
          lines: [
            ['Score', score.toLocaleString()],
            ['Win streak', String(save.winStreak)],
            ['Stars so far', String(totalStars(save))],
          ],
        }),
      );
      m.querySelector('.next')?.addEventListener('click', () => {
        m.remove();
        showMap(level.id + 1, walkFrom, () => showLevelIntro(LEVELS[level.id]));
      });
    } else {
      const m = modal(`
        <div class="modal-head">
          <span class="nap-avatar">${micahImg('modal-avatar napping')}<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span></span>
          <div><p class="eyebrow">${isEndlessLevel(level) ? 'Endless Walk' : levelTitle(level)}</p><h2>${isEndlessLevel(level) ? `Walk ends at stage ${endlessStage(level)}` : 'Micah\u2019s sleepy'}</h2></div>
          <span></span>
        </div>
        <section>
          <h3>Still to do</h3>
          <ul class="goal-list">${level.goals
            .map((g, i) => {
              const left = g.type === 'score' ? Math.max(0, g.target - score) : Math.max(0, remaining[i]);
              return `<li class="${left === 0 ? 'done' : ''}">${goalIcon(g)}<span>${goalText(g)}</span><em>${left === 0 ? 'Done' : `${left.toLocaleString()} left`}</em></li>`;
            })
            .join('')}</ul>
        </section>
        ${restable && save.rest?.[level.id]?.some((p) => p > 0) ? '<p class="rest-note">Next try starts with a head start.</p>' : ''}
        <div class="actions">
          <button class="btn more" ${save.inventory.leash || save.biscuits >= BOOSTERS.leash.price ? '' : 'disabled'}>
            ${save.inventory.leash ? '+5 moves (1 Long Leash)' : `+5 moves (${BOOSTERS.leash.price} biscuits)`}
          </button>
          <div class="pair">
            <button class="btn secondary quit">Back to map</button>
            <button class="btn secondary retry">${isEndlessLevel(level) ? 'New walk' : 'Try again'}</button>
          </div>
        </div>`);
      m.querySelector('.more')!.addEventListener('click', () => {
        if (save.inventory.leash) save.inventory.leash--;
        else if (save.biscuits >= BOOSTERS.leash.price) save.biscuits -= BOOSTERS.leash.price;
        else return;
        persist(save);
        m.remove();
        moves += 5;
        sfx.whoosh();
        over = false;
        say('Five more moves. Make them count.', 'big');
        renderHud();
        armHint();
      });
      const endStreak = () => {
        save.winStreak = 0;
        // Out of moves on an Endless stage ends that walk (unless the leash saved it).
        if (isEndlessLevel(level) && save.walks.stage === endlessStage(level)) endWalk(save);
        persist(save);
      };
      m.querySelector('.quit')!.addEventListener('click', () => (endStreak(), m.remove(), showMap(isSpecial(level) ? undefined : level.id)));
      m.querySelector('.retry')!.addEventListener('click', () => {
        endStreak();
        m.remove();
        if (!isEndlessLevel(level)) return showLevelIntro(level);
        startWalk(save);
        persist(save);
        showLevelIntro(endlessLevel(save.walks.seed, 1));
      });
    }
  }

  // ── Input: drag to swap, or tap one piece then a neighbour ──
  let dragStart: { p: Pos; x: number; y: number } | null = null;
  const cellAt = (e: PointerEvent): Pos | null => {
    const rect = boardEl.getBoundingClientRect();
    const c = Math.floor((e.clientX - rect.left) / tileSize());
    const r = Math.floor((e.clientY - rect.top) / tileSize());
    return r >= 0 && c >= 0 && r < ROWS && c < COLS ? [r, c] : null;
  };
  let pressedPiece: Element | null = null;
  const releasePiece = () => (pressUp(pressedPiece), (pressedPiece = null));
  boardEl.addEventListener('pointerdown', (e) => {
    if (busy || over) return;
    const p = cellAt(e);
    if (!p || isFixed(grid[p[0]][p[1]])) return;
    if (treatMode) {
      void eatTile(p);
      return;
    }
    if (dustMode) {
      void dustTile(p);
      return;
    }
    if (friendMode) {
      void friendHelps(p);
      return;
    }
    dragStart = { p, x: e.clientX, y: e.clientY };
    pressedPiece = tileEls.get(grid[p[0]][p[1]]?.id ?? -1)?.querySelector('.piece') ?? null;
    pressDown(pressedPiece);
    boardEl.setPointerCapture(e.pointerId);
  });
  boardEl.addEventListener('pointermove', (e) => {
    if (!dragStart) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    const th = tileSize() * 0.35;
    if (Math.abs(dx) < th && Math.abs(dy) < th) return;
    const [r, c] = dragStart.p;
    const to: Pos = Math.abs(dx) > Math.abs(dy) ? [r, c + Math.sign(dx)] : [r + Math.sign(dy), c];
    dragStart = null;
    releasePiece();
    if (to[0] >= 0 && to[1] >= 0 && to[0] < ROWS && to[1] < COLS) {
      // Dragging a piece onto one just like it merges them.
      if (level.merge && canMerge(grid, [r, c], to, locked)) void tryMerge([r, c], to);
      else void trySwap([r, c], to);
    }
  });
  boardEl.addEventListener('pointerup', () => {
    releasePiece();
    if (!dragStart) return;
    const p = dragStart.p;
    dragStart = null;
    if (selected && level.merge && canMerge(grid, selected, p, locked)) void tryMerge(selected, p);
    else if (selected && isAdjacent(selected, p)) void trySwap(selected, p);
    else if (selected && selected[0] === p[0] && selected[1] === p[1]) selectCell(null);
    else selectCell(p);
  });

  boardEl.addEventListener('pointercancel', () => (releasePiece(), (dragStart = null)));

  // ── Keyboard and screen reader play ──
  // Arrow keys move a cursor. Enter or Space picks up the piece (or uses the chosen item on it),
  // then an arrow key swaps it with that neighbour. Escape puts it back down.
  const status = screen.querySelector<HTMLParagraphElement>('.board-status')!;
  const cursorEl = document.createElement('div');
  cursorEl.className = 'kb-cursor';
  cursorEl.hidden = true;
  boardEl.append(cursorEl);
  boardEl.tabIndex = 0;
  boardEl.setAttribute('role', 'application');
  boardEl.setAttribute('aria-roledescription', 'game board');
  boardEl.setAttribute('aria-label', `Game board, ${ROWS} by ${COLS}. Arrow keys move. Enter picks up a piece, then an arrow key swaps it.`);
  let cursor: Pos = [Math.floor(ROWS / 2) - 1, Math.floor(COLS / 2) - 1];
  const SPECIAL_NAMES: Record<Special, string> = { none: '', zoomRow: ' Zoomies, clears its row', zoomCol: ' Zoomies, clears its column', bark: ' Big Bark', micah: '' };
  const describe = ([r, c]: Pos) => {
    const t = grid[r][c];
    const what = !t ? 'empty' : isYoshi(t) ? 'Yoshi, bring her down to the bottom' : isJunk(t) ? `${JUNK_ITEMS[t.junk ?? 0].name}, junk for Micah to eat` : isBox(t) ? ((t.box ?? 1) > 1 ? 'taped parcel' : 'parcel') : t.special === 'micah' || !KINDS[t.kind] ? 'Micah piece' : (tierOf(t) > 1 ? `${TIER_NAMES[tierOf(t)]} ` : '') + KINDS[t.kind].name + SPECIAL_NAMES[t.special];
    const extra = [mud[r][c] > 1 ? (snowy ? 'deep snow' : 'deep mud') : mud[r][c] ? (snowy ? 'snow' : 'mud') : '', leaf[r][c] ? 'under leaves' : '', yarn[r][c] ? 'tangled in yarn' : '', soap[r][c] ? 'in a soap bubble' : '', burr[r][c] ? 'stuck with a burr' : '', t?.thief ? 'a squirrel is holding it' : ''].filter(Boolean).join(', ');
    return `Row ${r + 1}, column ${c + 1}: ${what}${extra ? `, ${extra}` : ''}`;
  };
  const announce = (text: string) => {
    status.textContent = '';
    requestAnimationFrame(() => (status.textContent = text));
  };
  const showCursor = () => {
    cursorEl.hidden = false;
    placeEl(cursorEl, cursor[0], cursor[1]);
  };
  boardEl.addEventListener('focus', () => {
    if (!boardEl.matches(':focus-visible')) return;
    showCursor();
    announce(describe(cursor));
  });
  boardEl.addEventListener('blur', () => (cursorEl.hidden = true));
  boardEl.addEventListener('pointerdown', () => (cursorEl.hidden = true));
  const STEPS: Record<string, Pos> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
  boardEl.addEventListener('keydown', (e) => {
    const step = STEPS[e.key];
    if (step) {
      e.preventDefault();
      const to: Pos = [Math.min(ROWS - 1, Math.max(0, cursor[0] + step[0])), Math.min(COLS - 1, Math.max(0, cursor[1] + step[1]))];
      const from = selected;
      cursor = to;
      showCursor();
      if (from && !busy && !over && isAdjacent(from, to)) {
        void trySwap(from, to).then(() => {
          if (!over) announce(`${moves} moves left. ${describe(cursor)}`);
        });
      } else {
        if (from) selectCell(null);
        announce(describe(cursor));
      }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (busy || over) return;
      showCursor();
      if (treatMode) return void eatTile(cursor);
      if (dustMode) return void dustTile(cursor);
      if (friendMode) return void friendHelps(cursor);
      if (selected && selected[0] === cursor[0] && selected[1] === cursor[1]) {
        selectCell(null);
        announce('Put down.');
      } else if (selected && level.merge && canMerge(grid, selected, cursor, locked)) {
        void tryMerge(selected, cursor).then(() => {
          if (!over) announce(`Merged. ${moves} moves left. ${describe(cursor)}`);
        });
      } else {
        selectCell(cursor);
        announce(`Picked up. ${describe(cursor)}. Press an arrow key to swap${level.merge ? ', or Enter on one just like it to merge' : ''}.`);
      }
      return;
    }
    if (e.key === 'Escape' && selected) {
      e.stopPropagation();
      selectCell(null);
      announce('Put down.');
    }
  });

  const leave = () => showMap(isSpecial(level) ? undefined : level.id);
  // One stray tap on Back shouldn't throw away a try (and the win streak), so ask once play has started.
  screen.querySelector('.back')!.addEventListener('click', () => {
    if (over) return leave();
    // Backing out before the first move costs nothing: the streak is still there.
    if (score === 0) return (save.winStreak = Math.max(save.winStreak, streakAtStart), persist(save), leave());
    const m = modal(`
      <div class="modal-head">
        ${micahImg('modal-avatar')}
        <div><h2>Leave this level?</h2></div>
      </div>
      <p class="body">This try won\u2019t count${streakAtStart ? ' and the win streak ends' : ''}.</p>
      <div class="actions">
        <button class="btn" data-act="stay">Keep playing</button>
        <button class="btn secondary" data-act="leave">Leave</button>
      </div>`, () => {});
    m.querySelector('[data-act="stay"]')!.addEventListener('click', () => m.remove());
    m.querySelector('[data-act="leave"]')!.addEventListener('click', () => (m.remove(), leave()));
  });

  renderAll();
  renderHud();
  if (bossInfo) {
    // The boss gets an entrance: a callout over the board and its own hello.
    say(bossInfo.hello, 'big');
    callout(boardEl, 'Boss level!', 3, bossInfo.name.replace(/^\w/, (ch) => ch.toUpperCase()));
    sfx.warn();
    replay(bossEl, 'throw');
  } else if (rested) say('Rested and ready! Head start.', 'big');
  else say(START_LINES[Math.floor(Math.random() * START_LINES.length)]); // the goal chips already say what to do
  armHint();
  if (level.id === 1 && !save.seen.includes('guide')) window.setTimeout(showGuide, 700);
  else if (newTool) {
    window.setTimeout(() => {
      if (over) return;
      say(`New tool: ${BOOSTERS[newTool].name.replace(/!$/, '')}! ${BOOSTERS[newTool].desc}`, 'big');
    }, bossInfo ? 4200 : 2200);
  } else if (newFriend) {
    window.setTimeout(() => {
      if (over) return;
      say(`${HELPERS[newFriend].name} is here! Fill her heart and she helps.`, 'big');
    }, bossInfo ? 4200 : 2200);
  }
  // Safety: a fresh board never starts with a match, but boosters could create none anyway.
  if (findRuns(grid).length) void runLocked(() => cascade([]));
}

/** Swap in a save from somewhere else (the cloud, another device) and apply its settings. */
function adoptSave(next: SaveData): void {
  save = next;
  setSound(save.sound);
  setRelaxMusic(save.relax);
  setMusic(save.music);
  setHaptics(save.haptics);
  persist(save, false);
}

/** Same player, two devices: fold the cloud's copy into this one so progress from both is kept. */
function mergeFromCloud(remote: SaveData): void {
  const merged = mergeSaves(save, remote);
  // Compare with keys sorted, since the merge can list the same fields in a different order.
  const stable = (v: unknown): string =>
    v && typeof v === 'object'
      ? Array.isArray(v)
        ? `[${v.map(stable).join(',')}]`
        : `{${Object.keys(v).filter((k) => k !== 'savedAt').sort().map((k) => `${k}:${stable((v as Record<string, unknown>)[k])}`).join(',')}}`
      : JSON.stringify(v);
  const gained = stable(merged) !== stable(save);
  if (gained) {
    // Mid-level, swap the save in place so the level keeps working with it.
    if (document.querySelector('.game-screen')) Object.assign(save, merged);
    else adoptSave(merged);
  }
  // Stamp it newest so the cloud accepts the merged copy, even if this device's clock runs behind.
  persist(save);
  if (save.savedAt <= remote.savedAt) {
    save.savedAt = remote.savedAt + 1;
    persist(save, false);
  }
  void upload(save);
  if (!gained) return;
  if (document.querySelector('.map-screen') && !document.querySelector('.modal-wrap')) showMap();
  toast('Picked up your progress from another device.');
}

/** On launch and whenever the game comes back on screen, pick up progress saved on another device. */
let syncing = false;
async function syncFromCloud(): Promise<void> {
  if (!save.cloud || syncing) return;
  syncing = true;
  try {
    const remote = await download(save.cloud);
    if (remote === 'missing') return void upload(save);
    if (!remote) return;
    mergeFromCloud(remote);
  } finally {
    syncing = false;
  }
}
whenCloudIsNewer(mergeFromCloud);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void syncFromCloud();
});

async function boot() {
  // Warm night lighting follows the same clock as the Yard (and its ?yardtime= preview).
  startNightLight(currentYardTime);
  app.querySelector('.launch-micah')?.setAttribute('src', costumeUrl(save.costume));
  // Returning players skip most of the splash; the first launch keeps the full intro.
  await runLaunch(app, Object.keys(save.stars).length ? 700 : 1800);
  // Tags earned before they existed (or on another device) pay out now.
  const tags = awardBadges(save);
  if (tags.length) persist(save);
  showMap();
  if (tags.length) window.setTimeout(() => celebrate(tags), 600);
  // Returning players get their daily treat offered once, when they open the game.
  if (dailyClaimable(save) && Object.keys(save.stars).length > 0) showDaily();
  void syncFromCloud();
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
  idle(() => void loadWorkshop());
}
void boot();
