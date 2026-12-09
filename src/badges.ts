// Collar tags: achievements that reward biscuits. Each one is a pure check on the save,
// so they also unlock for older saves that already did the work.

import { LEVELS } from './levels';
import { DECOR } from './yard';
import { ALL_ITEMS } from './craft';
import type { SaveData } from './save';

export type TallyKey = 'mud' | 'yarn' | 'leaves' | 'zoomies' | 'bark' | 'micah' | 'treats' | 'wins' | 'bestStreak' | 'saves' | 'gulps' | 'yoshi' | 'buttercup' | 'junk' | 'digs' | 'boxes' | 'burrs' | 'bosses' | 'merges' | 'photos' | 'squirrels' | 'squirrelBest' | 'dailies' | 'endless' | 'cares' | 'helps' | 'yoshiHome' | 'shoos' | `ate:${string}`;

export interface Badge {
  id: string;
  name: string;
  desc: string;
  reward: number;
  /** Progress toward the badge as [current, target]. */
  progress: (s: SaveData) => [number, number];
  /** Colour of the tag on the collar. */
  color: string;
}

const t = (s: SaveData, k: TallyKey) => s.tally[k] ?? 0;
const cleared = (s: SaveData) => Object.values(s.stars).filter((n) => n > 0).length;
const threeStars = (s: SaveData) => Object.values(s.stars).filter((n) => n >= 3).length;
const stars = (s: SaveData) => Object.values(s.stars).reduce((a, b) => a + b, 0);

export const BADGES: Badge[] = [
  { id: 'first', name: 'First Fetch', desc: 'Clear your first level.', reward: 25, color: '#e8352f', progress: (s) => [cleared(s), 1] },
  { id: 'half', name: 'Halfway Home', desc: 'Clear 20 levels.', reward: 50, color: '#f08a24', progress: (s) => [cleared(s), 20] },
  { id: 'top', name: 'Top Dog', desc: `Clear all ${LEVELS.length} levels.`, reward: 150, color: '#ffc12e', progress: (s) => [cleared(s), LEVELS.length] },
  { id: 'pupil', name: 'Star Pupil', desc: 'Get 3 stars on 10 levels.', reward: 50, color: '#7a5af5', progress: (s) => [threeStars(s), 10] },
  { id: 'gazer', name: 'Stargazer', desc: 'Earn 75 stars.', reward: 75, color: '#3f7be0', progress: (s) => [stars(s), 75] },
  { id: 'bath', name: 'Bath Time', desc: 'Wash 100 mud patches.', reward: 40, color: '#7a5233', progress: (s) => [t(s, 'mud'), 100] },
  { id: 'knot', name: 'Untangler', desc: 'Untangle 50 balls of yarn.', reward: 40, color: '#e86aa6', progress: (s) => [t(s, 'yarn'), 50] },
  { id: 'zoom', name: 'Zoomies Champ', desc: 'Make 40 Zoomies.', reward: 40, color: '#23925a', progress: (s) => [t(s, 'zoomies'), 40] },
  { id: 'bark', name: 'Big Barker', desc: 'Make 25 Big Barks.', reward: 40, color: '#173a52', progress: (s) => [t(s, 'bark'), 25] },
  { id: 'micah', name: 'Micah Mania', desc: 'Make 10 Micah pieces.', reward: 60, color: '#a3201c', progress: (s) => [t(s, 'micah'), 10] },
  { id: 'streak', name: 'Hot Streak', desc: 'Win 5 levels in a row.', reward: 50, color: '#ff6a3d', progress: (s) => [Math.max(t(s, 'bestStreak'), s.winStreak), 5] },
  { id: 'snack', name: 'Snack Attack', desc: 'Feed Micah 10 treats.', reward: 30, color: '#e3a64e', progress: (s) => [t(s, 'treats'), 10] },
  { id: 'loyal', name: 'Loyal Friend', desc: 'Claim all 7 daily treats in a row.', reward: 50, color: '#5c9f5a', progress: (s) => [s.daily.day, 7] },
  { id: 'drop', name: 'Drop It!', desc: 'Grab 25 falling things before Micah eats them.', reward: 40, color: '#2f8fe0', progress: (s) => [t(s, 'saves'), 25] },
  { id: 'gulp', name: 'Bottomless Pit', desc: 'Let Micah eat 10 things she shouldn\u2019t.', reward: 20, color: '#8a5a26', progress: (s) => [t(s, 'gulps'), 10] },
  { id: 'yoshi', name: 'Yoshi\u2019s Bestie', desc: 'Visit Yoshi the chinchilla in Micah\u2019s Yard 10 times.', reward: 30, color: '#a9b3bc', progress: (s) => [t(s, 'yoshi'), 10] },
  { id: 'buttercup', name: 'Buttercup\u2019s Buddy', desc: 'Visit Buttercup the bunny in Micah\u2019s Yard 10 times.', reward: 30, color: '#d9d2c8', progress: (s) => [t(s, 'buttercup'), 10] },
  { id: 'junk', name: 'Will Eat Anything', desc: 'Let Micah eat 40 pieces of junk.', reward: 40, color: '#6b6f78', progress: (s) => [t(s, 'junk'), 40] },
  { id: 'parcel', name: 'Parcel Shredder', desc: 'Tear open 50 parcels.', reward: 40, color: '#c98f52', progress: (s) => [t(s, 'boxes'), 50] },
  { id: 'burr', name: 'Burr Picker', desc: 'Pick out 60 burrs.', reward: 40, color: '#9a8a2e', progress: (s) => [t(s, 'burrs'), 60] },
  { id: 'boss', name: 'Boss Chaser', desc: 'Chase 10 area bosses off the board.', reward: 50, color: '#2f6fd0', progress: (s) => [t(s, 'bosses'), 10] },
  { id: 'merger', name: 'Golden Touch', desc: 'Merge 50 times on merge levels.', reward: 40, color: '#e0a21a', progress: (s) => [t(s, 'merges'), 50] },
  { id: 'dig', name: 'Treasure Hunter', desc: 'Dig up 10 things Micah buried in her Yard.', reward: 40, color: '#b07a3c', progress: (s) => [t(s, 'digs'), 10] },
  { id: 'care', name: 'Well Loved', desc: 'Care for Micah 20 times in her Yard.', reward: 40, color: '#e57a9a', progress: (s) => [t(s, 'cares'), 20] },
  { id: 'squirrel', name: 'Squirrel Patrol', desc: 'Chase 10 squirrels along the Yard fence.', reward: 40, color: '#c9773a', progress: (s) => [t(s, 'squirrels'), 10] },
  { id: 'taxi', name: 'Yoshi\u2019s Taxi', desc: 'Bring Yoshi down 25 times in levels.', reward: 40, color: '#8d969f', progress: (s) => [t(s, 'yoshiHome'), 25] },
  { id: 'shoo', name: 'Shoo!', desc: 'Shoo 25 thieving squirrels off the board.', reward: 40, color: '#a8622f', progress: (s) => [t(s, 'shoos'), 25] },
  { id: 'crafty', name: 'Crafty Paws', desc: 'Make 100 merges in Micah’s Workshop.', reward: 40, color: '#d9643a', progress: (s) => [s.craft?.merges ?? 0, 100] },
  { id: 'maker', name: 'Master Crafter', desc: 'Discover everything in Micah’s Workshop.', reward: 75, color: '#7a4ab0', progress: (s) => [s.craft?.found.length ?? 0, ALL_ITEMS] },
  { id: 'daily', name: 'Daily Walker', desc: 'Win 7 Daily Walks.', reward: 50, color: '#3aa0a0', progress: (s) => [t(s, 'dailies'), 7] },
  { id: 'endless', name: 'Long Way Round', desc: 'Reach stage 10 of the Endless Walk.', reward: 60, color: '#5a4ab0', progress: (s) => [t(s, 'endless'), 10] },
  { id: 'yard', name: 'Dream Yard', desc: 'Build everything in Micah’s Yard.', reward: 75, color: '#86a9d6', progress: (s) => [s.decor.length, DECOR.length] },
];

export function isEarned(b: Badge, s: SaveData): boolean {
  const [cur, target] = b.progress(s);
  return cur >= target;
}

/** Marks newly earned badges as owned, pays their biscuits, and returns them. */
export function awardBadges(s: SaveData): Badge[] {
  const fresh = BADGES.filter((b) => !s.badges.includes(b.id) && isEarned(b, s));
  for (const b of fresh) {
    s.badges.push(b.id);
    s.biscuits += b.reward;
  }
  return fresh;
}

export function bump(s: SaveData, k: TallyKey, by = 1): void {
  s.tally[k] = (s.tally[k] ?? 0) + by;
}
