// Level-balance bot used by scripts/sim.test.ts. Pure logic, no DOM.
import { boxTotal, burrCount, bubbleCount, leafCount, mudCount, mudDepth, yarnCount, type Level, type Power } from '../src/levels';
import { JUNK_ITEMS } from '../src/ark';
import { CHARGE, HELPS_PER_LEVEL, addCharge, helperCells, helperTurn, helpersOpen } from '../src/helpers';
import { BOSSES } from '../src/bosses';
import { STEAL_EVERY, dropYoshi, muddyPaws, placeYoshi, surprisePieces, thiefArrives, thiefAt, thiefShooed, thiefSteals, yoshiAtBottom, yoshiHops, yoshiIn } from '../src/characters';
import { bossDamage, isBossCell, isFixed, newBox, placeBoss, placeHoles, removeBoss, findMerge, mergePieces, tierOf, MAX_TIER, JUNK_KIND, burrsHit, hitBoxes, isBox, placeBoxes, applyClear, applyGravity, isJunk, isYoshi, junkAtBottom, junkIn, placeJunk, throwJunk, cloneGrid, comboClears, computeClear, createGrid, hasMove, isLegalSwap, key, popBubbles, shuffle, spreadLeaf, swap, unkey, type Grid, type Pos } from '../src/board';

export interface Outcome { won: boolean; movesLeft: number; score: number; left: number[]; used: number; used1?: number }

const powerOf = (sp: string): Power | null => (sp === 'bark' ? 'bark' : sp === 'micah' ? 'micah' : sp === 'zoomRow' || sp === 'zoomCol' ? 'zoomies' : null);

/**
 * `helpers`: the bot also calls Buttercup and Yoshi in whenever their heart is full (src/helpers.ts).
 * A two-part level plays part 1, then part 2 with the moves left plus the part's bonus (as in main.ts).
 */
export function play(lv: Level, smart = true, helpers = false): Outcome {
  if (!lv.stage2) return playStage(lv, smart, helpers, true, 0);
  const one = playStage({ ...lv, stage2: undefined }, smart, helpers, false, 0);
  const pad = lv.stage2.goals.map(() => 1);
  if (!one.won) return { ...one, left: [...one.left, ...pad] };
  const { goals, moves, ...layers } = lv.stage2;
  const two: Level = { id: lv.id, zone: lv.zone, kinds: lv.kinds, stars: lv.stars, goals, moves: one.movesLeft + moves, ...layers };
  const out = playStage(two, smart, helpers, true, one.score);
  return { ...out, left: [...one.left, ...out.left], used: one.used + out.used, used1: one.used };
}

function playStage(lv: Level, smart: boolean, helpers: boolean, lap: boolean, score0: number): Outcome {
  const grid: Grid = createGrid(8, 8, Math.random, lv.kinds);
  placeHoles(grid, lv.shape);
  if (lv.boss) placeBoss(grid, lv.boss.at);
  const bossGoal = lv.goals.findIndex((g) => g.type === 'boss');
  let sinceThrow = 0;
  const junkGoal = lv.goals.findIndex((g) => g.type === 'junk');
  const junkWant = () => (junkGoal < 0 ? 0 : Math.min(lv.junk ?? 2, Math.max(0, rem[junkGoal])));
  const mud = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => mudDepth(lv, r, c)));
  const yarn = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => lv.yarn?.[r]?.[c] === 'y'));
  const leaf = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => lv.leaves?.[r]?.[c] === 'l'));
  const bubble = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => lv.bubbles?.[r]?.[c] === 'b'));
  placeBoxes(grid, lv.boxes);
  const burr = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => lv.burrs?.[r]?.[c] === 'r'));
  const burrsLeft = () => burr.flat().filter(Boolean).length;
  let picked = false;
  const locked = (r: number, c: number) => yarn[r][c] || bubble[r][c] || burr[r][c] || isBox(grid[r][c]) || isFixed(grid[r][c]) || !!grid[r][c]?.thief;
  if ((lv.boxes || lv.burrs || lv.shape || lv.boss) && !hasMove(grid, locked)) shuffle(grid);
  const total = (g: Level['goals'][number]) => (g.type === 'mud' ? mudCount(lv) : g.type === 'yarn' ? yarnCount(lv) : g.type === 'leaves' ? leafCount(lv) : g.type === 'bubbles' ? bubbleCount(lv) : g.type === 'boxes' ? boxTotal(lv) : g.type === 'burrs' ? burrCount(lv) : 0);
  const leavesLeft = () => leaf.flat().filter(Boolean).length;
  let raked = false;
  const rem = lv.goals.map((g) => (g.type === 'collect' || g.type === 'power' || g.type === 'junk' || g.type === 'merge' || g.type === 'yoshi' || g.type === 'thief' ? g.count : g.type === 'score' ? g.target : g.type === 'boss' ? lv.boss?.hp ?? 0 : total(g)));
  const syncLeaves = () => lv.goals.forEach((g, i) => (g.type === 'leaves' && (rem[i] = leavesLeft())) || (g.type === 'burrs' && (rem[i] = burrsLeft())));
  if (junkGoal >= 0) placeJunk(grid, junkWant(), JUNK_ITEMS.length);
  const yoshiGoal = lv.goals.findIndex((g) => g.type === 'yoshi');
  const yoshiWant = () => (yoshiGoal < 0 ? 0 : Math.min(lv.yoshi ?? 1, Math.max(0, rem[yoshiGoal])));
  if (yoshiGoal >= 0) placeYoshi(grid, yoshiWant());
  const fall = () => {
    const drops = applyGravity(grid, Math.random, lv.kinds);
    throwJunk(grid, drops, junkWant(), JUNK_ITEMS.length);
    dropYoshi(grid, drops, yoshiWant());
  };
  // The squirrel thief steals from the collect goals.
  const thiefGoal = lv.goals.findIndex((g) => g.type === 'thief');
  const wanted = () => lv.goals.flatMap((g, i) => (g.type === 'collect' && rem[i] > 0 ? [g.kind] : []));
  const thiefBlocked = (r: number, c: number) => yarn[r][c] || bubble[r][c] || burr[r][c];
  if (thiefGoal >= 0) thiefArrives(grid, wanted(), thiefBlocked);
  let shooed = false;
  let sinceSteal = 0;
  let score = score0;
  const done = () => lv.goals.every((g, i) => (g.type === 'score' ? score >= g.target : rem[i] <= 0));

  const cascade = (pref: Pos[], forced: number[]): number => {
    let chain = 1;
    let clearedAll = 0;
    for (;;) {
      const res = computeClear(grid, pref, forced);
      if (res.cleared.size === 0) {
        // Micah eats any junk that reached the bottom row, and more falls in.
        const eat = junkGoal >= 0 ? junkAtBottom(grid) : [];
        const home = yoshiGoal >= 0 ? yoshiAtBottom(grid) : [];
        if (!eat.length && !home.length) break;
        for (const [r, c] of [...eat, ...home]) grid[r][c] = null;
        if (eat.length) rem[junkGoal] -= eat.length;
        if (home.length) { rem[yoshiGoal] -= home.length; score += home.length * 200; }
        fall();
        continue;
      }
      clearedAll += res.cleared.size;
      let beaten = false;
      if (bossGoal >= 0 && rem[bossGoal] > 0) {
        rem[bossGoal] -= bossDamage(grid, res.cleared, res.fired);
        beaten = rem[bossGoal] <= 0;
      }
      const torn = hitBoxes(grid, res.cleared).broken.length;
      lv.goals.forEach((g, i) => g.type === 'boxes' && (rem[i] -= torn));
      score += res.cleared.size * 20 * chain + res.created.length * 100;
      if (junkGoal >= 0) rem[junkGoal] -= junkIn(grid, res.cleared);
      if (yoshiGoal >= 0) rem[yoshiGoal] -= yoshiIn(grid, res.cleared);
      if (thiefGoal >= 0 && thiefShooed(thiefAt(grid), res.cleared)) {
        const at = thiefAt(grid)!;
        grid[at[0]][at[1]]!.thief = false;
        rem[thiefGoal]--; shooed = true; score += 200;
      }
      lv.goals.forEach((g, i) => {
        if (g.type === 'collect') rem[i] -= res.collected[g.kind];
        if (g.type === 'power') rem[i] -= res.created.filter((cr) => powerOf(cr.tile.special) === g.power).length;
      });
      for (const k of res.cleared) {
        const [r, c] = unkey(k);
        if (mud[r][c]) { mud[r][c]--; lv.goals.forEach((g, i) => g.type === 'mud' && rem[i]--); }
        if (yarn[r][c]) { yarn[r][c] = false; lv.goals.forEach((g, i) => g.type === 'yarn' && rem[i]--); }
        if (leaf[r][c]) { leaf[r][c] = false; raked = true; }
      }
      for (const [r, c] of burrsHit(burr, res.cleared)) { burr[r][c] = false; picked = true; }
      const popped = popBubbles(bubble, res.cleared).length;
      lv.goals.forEach((g, i) => g.type === 'bubbles' && (rem[i] -= popped));
      syncLeaves();
      applyClear(grid, res);
      if (beaten) { removeBoss(grid); score += 1000; }
      fall();
      chain++; pref = []; forced = [];
    }
    return clearedAll;
  };

  // Value of a move's first clear, the way a player reads the board.
  const value = (a: Pos, b: Pos): number => {
    const g2 = smart ? cloneGrid(grid) : grid;
    const forced = smart ? comboClears(g2, a, b) ?? [] : [];
    swap(g2, a, b);
    const res = computeClear(g2, [b, a], forced);
    if (!smart) swap(g2, a, b);
    return rate(g2, res) + (smart ? (a[0] + b[0]) * 0.1 : 0); // low moves shake loose more cascades
  };
  // How much a clear is worth toward this level's goals.
  const rate = (g2: Grid, res: ReturnType<typeof computeClear>): number => {
    const scoreLeft = lv.goals.some((g) => g.type === 'score' && score < g.target);
    let v = res.cleared.size * (scoreLeft ? 1.5 : 1) + res.created.length * 3 + Math.random();
    if (smart) v += res.fired.length * 2;
    for (const k of res.cleared) {
      const [rr, cc] = unkey(k);
      if (lv.goals.some((g, i) => g.type === 'mud' && rem[i] > 0) && mud[rr][cc]) v += smart ? 5 + mud[rr][cc] : 3;
      if (lv.goals.some((g, i) => g.type === 'yarn' && rem[i] > 0) && yarn[rr][cc]) v += smart ? 5 : 3;
      if (leaf[rr][cc]) v += smart ? 6 : 3;
    }
    const sinkJunk = junkGoal >= 0 && rem[junkGoal] > 0, sinkYoshi = yoshiGoal >= 0 && rem[yoshiGoal] > 0;
    if (thiefGoal >= 0 && rem[thiefGoal] > 0 && thiefShooed(thiefAt(g2), res.cleared)) v += smart ? 9 : 4;
    if (sinkJunk || sinkYoshi) {
      if (sinkJunk) v += junkIn(g2, res.cleared) * (smart ? 10 : 5);
      if (sinkYoshi) v += yoshiIn(g2, res.cleared) * (smart ? 10 : 5);
      // Junk (and Yoshi) drop one row for every cell cleared below; the lower they end up the better.
      for (let c = 0; c < 8; c++) {
        let below = 0;
        for (let r = 7; r >= 0; r--) {
          if ((sinkJunk && isJunk(g2[r][c])) || (sinkYoshi && isYoshi(g2[r][c]))) v += below * (smart ? 2 + r * 0.6 : 1);
          if (res.cleared.has(key(r, c))) below++;
        }
      }
    }
    if (lv.goals.some((g, i) => g.type === 'boxes' && rem[i] > 0)) {
      // A player aims matches right beside parcels (a copy, so the real board isn't torn).
      const g3 = cloneGrid(g2);
      const hits = hitBoxes(g3, new Set(res.cleared));
      v += (hits.broken.length * 6 + hits.dented.length * 4) * (smart ? 1 : 0.6);
    }
    v += burrsHit(burr, res.cleared).length * (smart ? 7 : 3);
    if (bossGoal >= 0 && rem[bossGoal] > 0) v += bossDamage(g2, res.cleared, res.fired) * (smart ? 4 : 2);
    if (lv.goals.some((g, i) => g.type === 'bubbles' && rem[i] > 0)) v += popBubbles(bubble.map((row) => [...row]), res.cleared).length * (smart ? 5 : 3);
    for (const cr of res.created) lv.goals.forEach((g, i) => { if (g.type === 'power' && rem[i] > 0 && g.power === powerOf(cr.tile.special)) v += smart ? 8 : 4; });
    lv.goals.forEach((g, i) => { if (g.type === 'collect' && rem[i] > 0) v += res.collected[g.kind] * 1.5; });
    return v;
  };

  const open = helpers ? helpersOpen(lv.id > 1000 ? 999 : lv.id) : [];
  let charge = 0;
  let uses = 0;
  const turn = Math.floor(Math.random() * 2);
  let moves = lv.moves;
  let made = 0;
  while (moves > 0 && !done()) {
    let best: [Pos, Pos] | null = null; let bestV = -1;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const b: Pos = [r + dr, c + dc]; const a: Pos = [r, c];
      if (b[0] > 7 || b[1] > 7 || locked(r, c) || locked(b[0], b[1]) || !isLegalSwap(grid, a, b)) continue;
      let v = value(a, b);
      // Swapping junk itself one row down.
      if (dr === 1 && ((junkGoal >= 0 && isJunk(grid[r][c])) || (yoshiGoal >= 0 && isYoshi(grid[r][c])))) v += smart ? 4 + r : 2;
      if (v > bestV) { bestV = v; best = [a, b]; }
    }
    // Merge levels: a merge toward a merge goal (or two golden pieces into a Micah piece) is worth a lot.
    let merge: [Pos, Pos] | null = null; let mergeV = -1;
    if (lv.merge) {
      lv.goals.forEach((g, i) => {
        if (g.type !== 'merge' || rem[i] <= 0 || merge) return;
        const mv = findMerge(grid, locked, g.kind, g.tier);
        if (!mv) return;
        merge = mv;
        mergeV = tierOf(grid[mv[0][0]][mv[0][1]]) + 1 === g.tier ? (smart ? 10 : 7) : smart ? 8 : 5;
      });
      if (!merge && lv.goals.some((g, i) => g.type === 'power' && g.power === 'micah' && rem[i] > 0)) {
        const mv = findMerge(grid, locked);
        if (mv && tierOf(grid[mv[0][0]][mv[0][1]]) === MAX_TIER) { merge = mv; mergeV = 12; }
      }
    }
    if (!best && !merge) { shuffle(grid); continue; }
    moves--;
    made++;
    raked = false;
    picked = false;
    shooed = false;
    const merging = !!merge && mergeV >= bestV;
    if (merging) {
      const [a, b]: [Pos, Pos] = merge!;
      const kind = grid[b[0]][b[1]]!.kind;
      const made = mergePieces(grid, a, b);
      const tier = tierOf(made);
      score += made.special === 'micah' ? 500 : 60 * tier;
      lv.goals.forEach((g, i) => {
        if (made.special === 'micah') { if (g.type === 'power' && g.power === 'micah') rem[i]--; }
        else if (g.type === 'merge' && g.kind === kind && g.tier === tier) rem[i]--;
      });
      fall();
      charge = addCharge(charge, cascade([], []));
    } else {
      const [a, b] = best!;
      const forced = comboClears(grid, a, b) ?? [];
      swap(grid, a, b);
      charge = addCharge(charge, cascade([b, a], forced));
    }
    // A full heart: the friend whose turn it is helps where it counts most (a free action, like in main.ts).
    const friend = helperTurn(turn, open);
    if (friend && uses < HELPS_PER_LEVEL && charge >= CHARGE && !done()) {
      let aim: number[] = []; let aimV = -1;
      for (let r = 0; r < 8; r++) for (let c = 0; c < (friend === 'buttercup' ? 1 : 8); c++) {
        const cells = helperCells(friend, grid, r, c);
        const g2 = cloneGrid(grid);
        const v = rate(g2, computeClear(g2, [], cells));
        if (v > aimV) { aimV = v; aim = cells; }
      }
      charge = 0; uses++;
      cascade([], aim);
    }
    // Yoshi hops down a row every other move (main.ts).
    if (yoshiGoal >= 0 && rem[yoshiGoal] > 0 && made % 2 === 0 && !done() && yoshiHops(grid, locked).length) cascade([], []);
    // The squirrel: a new one comes once one is shooed; one left alone steals every few moves (main.ts).
    if (thiefGoal >= 0 && rem[thiefGoal] > 0 && !done()) {
      const at = thiefAt(grid);
      if (!at) { thiefArrives(grid, wanted(), thiefBlocked); sinceSteal = 0; }
      else if (!shooed && ++sinceSteal >= STEAL_EVERY) {
        sinceSteal = 0;
        const { kind } = thiefSteals(grid, at, wanted(), thiefBlocked);
        lv.goals.forEach((g, i) => { if (g.type === 'collect' && g.kind === kind && rem[i] > 0) rem[i] = Math.min(g.count, rem[i] + 1); });
        fall();
        cascade([], []);
      }
    }
    // A mid-level surprise, once, after `at` moves.
    if (lv.surprise && made === lv.surprise.at && !done()) {
      const k = lv.surprise.kind;
      if (k === 'moves') moves += 3;
      else if (k === 'mud') {
        const n = muddyPaws(grid, mud, (r, c) => leaf[r][c]).length;
        lv.goals.forEach((g, i) => g.type === 'mud' && (rem[i] += n));
      } else surprisePieces(grid, k, locked);
    }
    // A merge never makes leaves or burrs spread (main.ts).
    if (merging) raked = picked = true;
    if (!raked && leavesLeft() > 0) { spreadLeaf(leaf, (r, c) => mud[r][c] > 0 || yarn[r][c] || bubble[r][c] || burr[r][c] || isBox(grid[r][c])); syncLeaves(); }
    if (!picked && burrsLeft() > 0) { spreadLeaf(burr, (r, c) => yarn[r][c] || bubble[r][c] || isBox(grid[r][c])); syncLeaves(); }
    // The boss throws its nuisance every few moves, as in main.ts.
    if (lv.boss && !done() && grid.some((row) => row.some((t) => isBossCell(t))) && ++sinceThrow >= lv.boss.every) {
      sinceThrow = 0;
      const atk = BOSSES[lv.boss.who].attack;
      const spots: Pos[] = [];
      grid.forEach((row, r) => row.forEach((t, c) => { if (t && t.kind >= 0 && t.special === 'none' && !locked(r, c) && !(atk.kind === 'junk' && r >= 7)) spots.push([r, c]); }));
      if (spots.length) {
        const [r, c] = spots[Math.floor(Math.random() * spots.length)];
        if (atk.kind === 'junk') { grid[r][c]!.kind = JUNK_KIND; grid[r][c]!.junk = atk.items[0]; }
        else if (atk.kind === 'box') grid[r][c] = newBox(1);
        else bubble[r][c] = true;
      }
    }
    let n = 0; while (!hasMove(grid, locked) && n++ < 20) shuffle(grid);
  }
  const won = done();
  const movesLeft = won ? moves : 0;
  const used = made;
  if (lap && won && moves > 0) {
    // Victory lap, as in main.ts.
    const forced: number[] = [];
    for (let i = 0; i < Math.min(moves, 12); i++) {
      const r = Math.floor(Math.random() * 8); const c = Math.floor(Math.random() * 8);
      const t = grid[r][c];
      if (!t || t.special !== 'none' || t.kind < 0) continue;
      t.special = Math.random() < 0.5 ? 'zoomRow' : 'zoomCol';
      forced.push(key(r, c)); moves--;
    }
    score += moves * 100;
    cascade([], forced);
  }
  const left = lv.goals.map((g, i) => (g.type === 'score' ? Math.max(0, g.target - score) / g.target : Math.max(0, rem[i]) / (g.type === 'collect' || g.type === 'power' || g.type === 'junk' || g.type === 'merge' || g.type === 'yoshi' || g.type === 'thief' ? g.count : Math.max(1, total(g)))));
  return { won, movesLeft, score, left, used };
}

export function summarize(lv: Level, n: number, smart = true, helpers = false) {
  const runs = Array.from({ length: n }, () => play(lv, smart, helpers));
  const wins = runs.filter((o) => o.won);
  const pct = (x: number) => Math.round((x / n) * 100);
  const scores = wins.map((o) => o.score).sort((a, b) => a - b);
  const q = (p: number) => scores[Math.floor(p * (scores.length - 1))] ?? 0;
  const p85 = q(0.85);
  const stuck = runs[0].left.map((_, i) => runs.filter((o) => !o.won && o.left[i] > 0).length);
  return {
    win: pct(wins.length),
    spare: wins.length ? +(wins.reduce((s, o) => s + o.movesLeft, 0) / wins.length).toFixed(1) : 0,
    p50: q(0.5),
    p85,
    stars: lv.stars.map((s) => (wins.length ? Math.round((wins.filter((o) => o.score >= s).length / wins.length) * 100) : 0)),
    stuck: stuck.map((s) => pct(s)),
  };
}


/** Moves the bot needed to finish each run when given plenty (Infinity = never finished). The bot ignores the move
 * limit, so the win rate at any limit M is the share of runs that needed M or fewer. */
export function movesNeeded(lv: Level, n: number, smart = true): number[] {
  // A two-part level's limit doesn't count part 2's bonus moves (but part 1 alone must fit it); a surprise's +3 moves don't count either.
  const roomy = { ...lv, moves: 150 };
  const bonus = lv.stage2?.moves ?? 0;
  return Array.from({ length: n }, () => { const o = play(roomy, smart); return o.won ? Math.max(1, o.used1 ?? 0, o.used - bonus) : Infinity; }).sort((a, b) => a - b);
}

/** Levels 101 on that bring in something new: kept gentle, like the early intros. */
const INTROS = [106, 126, 141, 151];

/** Target bot win rate (%) for a level: a five-level saw (breather first, area finale last) that slowly drops. */
export function targetWin(id: number): number {
  const pos = (id - 1) % 5, area = Math.floor((id - 1) / 5);
  if (INTROS.includes(id)) return 90;
  const off = area < 4 ? 0 : area < 8 ? 3 : area < 12 ? 6 : area < 16 ? 8 : area < 20 ? 10 : area < 30 ? 12 : area < 40 ? 13 : 14;
  return [75, 65, 60, 60, 50][pos] - off + batchRhythm(id);
}

/** Levels 101+: each 50-level batch opens gently and climbs toward its finish (moves +2/+1/0/-1 in levels.ts). */
export function batchRhythm(id: number): number {
  if (id <= 100) return 0;
  const pos = (id - 101) % 50;
  return pos < 10 ? 6 : pos < 25 ? 3 : pos < 40 ? 0 : -3;
}
