// Level definitions for the Micah Madness map.

export type Goal =
  | { type: 'collect'; kind: number; count: number }
  | { type: 'mud' } // clean every muddy cell
  | { type: 'yarn' } // untangle every yarn-wrapped cell
  | { type: 'leaves' } // rake every fallen leaf (they spread on any move that rakes none)
  | { type: 'bubbles' } // pop every soap bubble (a match on it or right next to it pops it)
  | { type: 'junk'; count: number } // let Micah eat this much junk (it has to reach the bottom row)
  | { type: 'burrs' } // pick out every burr (they pin a piece down, and spread to the next piece if a move picks none)
  | { type: 'boxes' } // tear open every parcel (a match right beside it, or a blast, tears off a layer)
  | { type: 'boss' } // chase the area's boss off: match right beside it until its health runs out
  | { type: 'merge'; kind: number; tier: number; count: number } // merge pieces of one kind up to this size, this many times
  | { type: 'yoshi'; count: number } // bring Yoshi down to the bottom row this many times
  | { type: 'thief'; count: number } // shoo the squirrel off this many times (a match on her piece or beside it)
  | { type: 'score'; target: number }
  | { type: 'power'; power: Power; count: number }; // make this many power-ups of one kind

export type Power = 'zoomies' | 'bark' | 'micah';

/** Who guards the end of an area. Each one has a nuisance it throws at the board every few moves. */
export type BossId = 'raccoon' | 'squirrel' | 'tub' | 'postbox';

export interface Boss {
  who: BossId;
  /** Health: one point per piece cleared right beside it, three per power-up that blasts into it. */
  hp: number;
  /** Top-left cell of the 2x2 block it sits on. */
  at: [number, number];
  /** It throws something every this many moves. */
  every: number;
}

export interface Level {
  id: number;
  zone: number;
  moves: number;
  kinds: number; // how many piece kinds appear (fewer = easier)
  goals: Goal[];
  stars: [number, number, number]; // score thresholds
  mud?: string[]; // 8 rows, 'm' marks a muddy cell, 'M' deep mud that takes two washes
  yarn?: string[]; // 8 rows, 'y' marks a cell wrapped in yarn (its piece can't be swapped)
  leaves?: string[]; // 8 rows, 'l' marks a cell under fallen leaves
  bubbles?: string[]; // 8 rows, 'b' marks a soapy cell (its piece can't be swapped; a match beside it pops it)
  /** Noah's Ark: most pieces of junk on the board at once (the raccoons throw more as Micah eats). */
  junk?: number;
  /** 8 rows, 'x' marks a parcel, 'X' a taped parcel that takes two tears. Parcels fall like pieces. */
  boxes?: string[];
  /** 8 rows, 'r' marks a burr stuck to that piece. */
  burrs?: string[];
  /** Micah's Winter: mud is drawn as snow drifts to shovel. */
  snow?: boolean;
  /** 8 rows: '#' is part of the board, '.' is cut out. A level without one is a full square. */
  shape?: string[];
  /** The area finale's boss. */
  boss?: Boss;
  /** Merge level: tap a piece, then one just like it anywhere, to merge them into a bigger one. */
  merge?: boolean;
  /** Bring Yoshi down: how many Yoshis are on the board at once. */
  yoshi?: number;
  /** Two-part level: when the goals are done, a new board rolls in with these goals and more moves. */
  stage2?: Stage;
  /** Something happens partway through (after this many moves). */
  surprise?: Surprise;
}

/** The second board of a two-part level. Moves left from part 1 carry over, plus `moves`. */
export interface Stage {
  goals: Goal[];
  moves: number;
  mud?: string[];
  yarn?: string[];
  leaves?: string[];
  bubbles?: string[];
  boxes?: string[];
  burrs?: string[];
  shape?: string[];
}

/** A mid-level surprise: treats (2 Zoomies), bark (a Big Bark), moves (+3), micah (a Micah piece), mud (muddy paws). */
export type SurpriseKind = 'treats' | 'bark' | 'moves' | 'micah' | 'mud';
export interface Surprise {
  at: number;
  kind: SurpriseKind;
}

export interface Zone {
  name: string;
  blurb: string;
  sky: string;
  ground: string;
}

export const ZONES: Zone[] = [
  { name: 'The Backyard', blurb: 'Where it all begins: sniff, dig, nap.', sky: '#bfe6ff', ground: '#7db86a' },
  { name: 'Dog Park', blurb: 'Tennis balls everywhere. Pure chaos.', sky: '#ffe2b8', ground: '#5c9f5a' },
  { name: 'Lobster Beach', blurb: 'Micah suits up in the lobster costume.', sky: '#9fdcf5', ground: '#e4c98f' },
  { name: 'Muddy Trails', blurb: 'Every walk ends with a bath.', sky: '#d7e8c8', ground: '#9a7a5a' },
  { name: 'Costume Party', blurb: 'Caps, claws and a basket of knitting yarn.', sky: '#e8d4ff', ground: '#d99a8f' },
  { name: 'Snow Day', blurb: 'Zoomies in the snow, then a towel.', sky: '#eef6fb', ground: '#b9d3e2' },
  { name: 'The Big Dog Show', blurb: 'Brushed, bowed and ready to strut.', sky: '#dbe7ff', ground: '#86a9d6' },
  { name: 'Micah’s Birthday', blurb: 'Cake, candles and every toy she owns.', sky: '#ffe0ea', ground: '#e7a3b8' },
  { name: 'Rainy Walk', blurb: 'Puddles, wellies and mud so deep it takes two washes.', sky: '#c9d6e3', ground: '#6f8a7a' },
  { name: 'Camping Trip', blurb: 'Tents, campfire snacks and a tree to sniff for every power-up.', sky: '#ffd9a8', ground: '#4f8a4b' },
  { name: 'Pumpkin Patch', blurb: 'Crunchy leaves and pumpkins bigger than Micah.', sky: '#ffe6c2', ground: '#d9884a' },
  { name: 'Starry Sleepover', blurb: 'A big night under the stars, then the comfiest nap.', sky: '#c7c3f0', ground: '#5b5a9e' },
  { name: 'Neighbourhood Walk', blurb: 'Leaves on every lawn, and they spread if you leave them.', sky: '#ffe3c4', ground: '#8fae5e' },
  { name: 'Noah\u2019s Ark Lane', blurb: 'The falling-down house is still standing. The raccoons say hi.', sky: '#d9d2c4', ground: '#7d8f5a' },
  { name: 'The Long Way Home', blurb: 'Every hydrant, every mailbox, every single sniff.', sky: '#f7c9a0', ground: '#a7834e' },
  { name: 'Front Porch', blurb: 'Almost home. One last pile of leaves, then dinner.', sky: '#f2b48a', ground: '#9c6b45' },
  { name: 'Bath Day', blurb: 'Suds everywhere. Pop the bubbles with a match right beside them.', sky: '#c8ecf5', ground: '#8fc9c4' },
  { name: 'Backyard Barbecue', blurb: 'Micah will eat anything. Keep an eye on the hot dogs.', sky: '#ffd8a8', ground: '#7fb35e' },
  { name: 'Sprinkler Party', blurb: 'Run through, shake off, run through again.', sky: '#a8e0f5', ground: '#5fae6a' },
  { name: 'Moonlight Walk', blurb: 'One last stroll under the moon, then the comfiest nap of all.', sky: '#9fa6d9', ground: '#4f5d8a' },
  // Levels 101-150
  { name: 'Lighthouse Cliffs', blurb: 'Sea spray, seagulls and a lighthouse in lobster red.', sky: '#b9dcef', ground: '#8fb07a' },
  { name: 'Noah\u2019s Ark Yard Sale', blurb: 'The raccoons are selling junk. Micah wants all of it.', sky: '#e6dcc8', ground: '#a39a6a' },
  { name: 'Desert Road Trip', blurb: 'Cactus, red rocks and one very long road.', sky: '#ffd9a0', ground: '#e0a05a' },
  { name: 'Farm Visit', blurb: 'A red barn, nosy goats and hay in her ears.', sky: '#cfeaff', ground: '#9cc35a' },
  { name: 'Under the Sea', blurb: 'Micah dreams she\u2019s a real lobster.', sky: '#2c6f96', ground: '#1f557a' },
  { name: 'Delivery Day', blurb: 'Parcels on every step. Micah signs for all of them.', sky: '#d8e4ee', ground: '#b8bcc4' },
  { name: 'Cherry Blossom Park', blurb: 'Pink petals, a red bridge and very fat fish.', sky: '#ffe4ee', ground: '#a9cf8a' },
  { name: 'Mountain Hike', blurb: 'Rocky trails, wildflowers and snow on the peaks.', sky: '#a8d4f0', ground: '#7f9a6a' },
  { name: 'County Fair', blurb: 'A Ferris wheel, corn dogs and a prize ribbon.', sky: '#ffe8b0', ground: '#d9c27a' },
  { name: 'Lake Cabin', blurb: 'A dock, a canoe and loons calling at dusk.', sky: '#f2b8a8', ground: '#4f7a62' },
  // Levels 151-200
  { name: 'Sunflower Fields', blurb: 'Flowers taller than Micah, and burrs in her fur.', sky: '#bfe4ff', ground: '#a7b84a' },
  { name: 'The Greenhouse', blurb: 'Warm, misty and full of leaves bigger than her head.', sky: '#d8f0e4', ground: '#3f8a5a' },
  { name: 'Canyon River', blurb: 'Red rock walls and a very cold river.', sky: '#ffcf9a', ground: '#b5653a' },
  { name: 'Northern Lights', blurb: 'Green skies, crunchy snow and one curious fox.', sky: '#1d2f4f', ground: '#5f7d99' },
  { name: 'The Bakery', blurb: 'Flour on the floor. Micah will eat anything.', sky: '#ffe9d0', ground: '#e8d6c0' },
  { name: 'Dinosaur Museum', blurb: 'The biggest bone Micah has ever seen.', sky: '#e8e2d6', ground: '#cfc6b8' },
  { name: 'Construction Site', blurb: 'Diggers, dirt piles and a hard hat that fits.', sky: '#cfe4f2', ground: '#b08a5a' },
  { name: 'Train Station', blurb: 'All aboard. Micah has the window seat.', sky: '#c9d8e8', ground: '#8f97a3' },
  { name: 'Kite Hill', blurb: 'Windy, green and full of kites to chase.', sky: '#a8dcff', ground: '#6fbf5a' },
  { name: 'Fireworks Night', blurb: 'Big bangs, bright sparks, one brave dog.', sky: '#1a1440', ground: '#3a2f6a' },  // Levels 201-250
  { name: 'Hot Air Balloons', blurb: 'Up above the clouds. Micah is not a fan of heights.', sky: '#cfeaff', ground: '#e8f2fa' },
  { name: 'Moon Dream', blurb: 'Micah dreams she\u2019s the first dog on the moon.', sky: '#1b1d3a', ground: '#9a98a8' },
  { name: 'Lavender Fields', blurb: 'Purple rows, sleepy bees and a stone windmill.', sky: '#e6dcff', ground: '#8f7cc4' },
  { name: 'Bayou Boardwalk', blurb: 'Moss on the trees and frogs on every log.', sky: '#cfe0c0', ground: '#4f6a3e' },
  { name: 'Lobster Wharf', blurb: 'Traps, buoys and real lobsters. Micah is jealous.', sky: '#bfe0f2', ground: '#9a7a5a' },
  { name: 'Apple Orchard', blurb: 'Apples on the trees, apples on the ground, apples in Micah.', sky: '#ffe2b8', ground: '#7fae4e' },
  { name: 'Hot Springs', blurb: 'Warm pools, red maples and a lot of steam.', sky: '#f2d8c8', ground: '#8a8f7a' },
  { name: 'Mini Golf', blurb: 'Hole 9 has a windmill. Micah keeps stealing the ball.', sky: '#bfe8ff', ground: '#3fbf5a' },
  { name: 'Yoshi\u2019s Sleepover', blurb: 'Yoshi stays the night. Nobody sleeps.', sky: '#3a3160', ground: '#c99a7a' },
  { name: 'Home Sweet Home', blurb: 'Past the Ark, through the gate, straight to her bed.', sky: '#ffc89a', ground: '#7db86a' },
];

const BONE = 0, BALL = 1, PAW = 2, BOWL = 3, LOBSTER = 4, CAP = 5;

const MUD_CENTER = ['........', '........', '..mmmm..', '..mmmm..', '..mmmm..', '..mmmm..', '........', '........'];
const MUD_BOTTOM = ['........', '........', '........', '........', '........', 'mmmmmmmm', 'mmmmmmmm', 'mmmmmmmm'];
const MUD_X = ['m......m', '.m....m.', '..m..m..', '...mm...', '...mm...', '..m..m..', '.m....m.', 'm......m'];
const MUD_FRAME = ['mmmmmmmm', 'm......m', 'm......m', 'm......m', 'm......m', 'm......m', 'm......m', 'mmmmmmmm'];
const MUD_PAW = ['.mm..mm.', '.mm..mm.', '........', 'mm.mm.mm', '...mm...', '..mmmm..', '..mmmm..', '...mm...'];
const MUD_ALL = Array(8).fill('mmmmmmmm');
const MUD_TOP = ['mmmmmmmm', 'mmmmmmmm', 'mmmmmmmm', '........', '........', '........', '........', '........'];
const MUD_SIDES = ['mm....mm', 'mm....mm', 'mm....mm', 'mm....mm', 'mm....mm', 'mm....mm', 'mm....mm', 'mm....mm'];

const YARN_PAIR = ['........', '........', '........', '...yy...', '...yy...', '........', '........', '........'];
const YARN_ROW = ['........', '........', '........', 'yyyyyyyy', '........', '........', '........', '........'];
const YARN_POSTS = ['........', '........', '..y..y..', '..y..y..', '..y..y..', '..y..y..', '........', '........'];
const YARN_CORNERS = ['yy....yy', 'y......y', '........', '........', '........', '........', 'y......y', 'yy....yy'];
const YARN_CROSS = ['...yy...', '...yy...', '...yy...', 'yyyyyyyy', 'yyyyyyyy', '...yy...', '...yy...', '...yy...'];
const YARN_RING = ['........', '.yyyyyy.', '.y....y.', '.y....y.', '.y....y.', '.y....y.', '.yyyyyy.', '........'];
const YARN_CHECK = ['y.y.y.y.', '.y.y.y.y', '........', '........', '........', '........', 'y.y.y.y.', '.y.y.y.y'];
const YARN_DIAMOND = ['...yy...', '..y..y..', '.y....y.', 'y......y', 'y......y', '.y....y.', '..y..y..', '...yy...'];
const YARN_CAKE = ['........', '........', '..yyyy..', '.yyyyyy.', '.yyyyyy.', 'yyyyyyyy', '........', '........'];

// Deep mud ('M') takes two washes: the first turns it into ordinary mud.
const DEEP_PUDDLE = ['........', '........', '..mmmm..', '..mMMm..', '..mMMm..', '..mmmm..', '........', '........'];
const DEEP_PUDDLES = ['........', '.MM..MM.', '.MM..MM.', '........', '........', '.MM..MM.', '.MM..MM.', '........'];
const DEEP_RIVER = ['........', '........', '........', 'mmmmmmmm', 'MMMMMMMM', 'mmmmmmmm', '........', '........'];
const DEEP_BOTTOM = ['........', '........', '........', '........', 'mmmmmmmm', 'mMMMMMMm', 'mmmmmmmm', '........'];
const DEEP_SIDES = ['m......m', 'mM....Mm', 'mM....Mm', 'mM....Mm', 'mM....Mm', 'mM....Mm', 'mM....Mm', 'm......m'];
const DEEP_PUMPKIN = ['...mm...', '..mMMm..', '.mMMMMm.', 'mMMMMMMm', 'mMMMMMMm', '.mMMMMm.', '..mmmm..', '........'];
const DEEP_MOON = ['...mm...', '..mMm...', '.mMm....', '.mMm....', '.mMm....', '.mMm....', '..mMm...', '...mm...'];
const DEEP_ALL = ['mmmmmmmm', 'mmmmmmmm', 'mmMMMMmm', 'mmMMMMmm', 'mmMMMMmm', 'mmMMMMmm', 'mmmmmmmm', 'mmmmmmmm'];
const MUD_LEAVES = ['m.m.m.m.', '........', '.m.m.m.m', '........', 'm.m.m.m.', '........', '.m.m.m.m', '........'];

const YARN_TENT = ['...yy...', '..y..y..', '.y....y.', 'yyyyyyyy', '........', '........', '........', '........'];
const YARN_VINES = ['y......y', '.y....y.', '..y..y..', '........', '........', '..y..y..', '.y....y.', 'y......y'];
const YARN_STARS = ['.y....y.', 'yyy..yyy', '.y....y.', '........', '........', '.y....y.', 'yyy..yyy', '.y....y.'];
const YARN_BAND = ['........', '........', 'yyyyyyyy', '........', '........', 'yyyyyyyy', '........', '........'];

// Fallen leaves ('l'): rake them with a match on top. Any move that rakes none blows one more in.
const LEAF_CORNER = ['ll......', 'll......', 'l.......', '........', '........', '........', '........', '........'];
const LEAF_TWO = ['........', '.ll.....', '.ll.....', '........', '........', '.....ll.', '.....ll.', '........'];
const LEAF_STRIP = ['........', '........', '........', '........', '........', '........', 'llllllll', '........'];
const LEAF_PILE = ['........', '........', '...ll...', '..llll..', '..llll..', '...ll...', '........', '........'];
const LEAF_TOP = ['llllllll', '.llllll.', '........', '........', '........', '........', '........', '........'];
const LEAF_SCATTER = ['l...l...', '........', '..l...l.', '........', 'l...l...', '........', '..l...l.', '........'];
const LEAF_GATE = ['........', '........', '........', '........', '........', '........', '........', 'llllllll'];
const LEAF_DUSK = ['........', '.....ll.', '.....ll.', '........', '........', '.....ll.', '.....ll.', '........'];

// Soap bubbles ('b'): the piece inside is too slippery to swap. A match on it or right beside it pops it.
const BUB_FEW = ['........', '........', '..b..b..', '........', '........', '..b..b..', '........', '........'];
const BUB_ROW = ['........', '........', '........', 'bbbbbbbb', '........', '........', '........', '........'];
const BUB_CORNERS = ['bb....bb', 'b......b', '........', '........', '........', '........', 'b......b', 'bb....bb'];
const BUB_TUB = ['........', '........', '.bbbbbb.', '.b....b.', '.b....b.', '.bbbbbb.', '........', '........'];
const BUB_DOTS = ['b.b.b.b.', '........', '.b.b.b.b', '........', 'b.b.b.b.', '........', '.b.b.b.b', '........'];
const BUB_GRILL = ['........', 'b.b.b.b.', '........', '.b.b.b.b', '........', '........', '........', '........'];
const BUB_COLS = ['.b....b.', '.b....b.', '.b....b.', '.b....b.', '.b....b.', '.b....b.', '.b....b.', '.b....b.'];
const BUB_FOAM = ['bbbbbbbb', 'bbbbbbbb', 'b.b..b.b', '........', '........', '........', '........', '........'];
const BUB_HEART = ['........', '.bb..bb.', 'bbbbbbbb', 'bbbbbbbb', '.bbbbbb.', '..bbbb..', '...bb...', '........'];
const BUB_SIDES = ['........', 'b......b', 'b......b', 'b......b', 'b......b', 'b......b', 'b......b', '........'];
const BUB_INSIDE = ['........', '........', '...bb...', '..bbbb..', '..bbbb..', '...bb...', '........', '........'];
const BUB_LEFT = ['........', '........', 'bb......', 'bb......', 'bb......', 'bb......', '........', '........'];
const BUB_MOON = ['....bb..', '.....bb.', '......b.', '......b.', '......b.', '......b.', '.....bb.', '....bb..'];
// Levels 81-100 retune (2026-12-09): more bubble layouts so Bath Day to Moonlight Walk don't repeat.
const BUB_DUCKS = ['........', '.b....b.', '........', '...bb...', '........', '.b....b.', '........', '...bb...'];
const BUB_RING = ['..bbbb..', '.b....b.', 'b......b', 'b......b', 'b......b', 'b......b', '.b....b.', '..bbbb..'];
const BUB_X = ['b......b', '.b....b.', '..b..b..', '........', '........', '..b..b..', '.b....b.', 'b......b'];
const BUB_DRAIN = ['........', '........', '........', '........', '........', 'b......b', 'bb....bb', 'bbb..bbb'];
const BUB_STRIPES = ['bbbb....', '........', '....bbbb', '........', '........', 'bbbb....', '........', '....bbbb'];
const BUB_STARS = ['.b....b.', 'bbb..bbb', '.b....b.', '........', '........', '........', '.b....b.', 'bbb..bbb'];

const MUD_DRIVE = ['........', '........', '........', '...mm...', '...mm...', '...mm...', '...mm...', '...mm...'];
const MUD_GUTTER = ['........', '........', '........', '........', 'm......m', 'm......m', 'm......m', 'm......m'];
const YARN_FENCE = ['........', '........', '........', '........', 'y.y.y.y.', 'yyyyyyyy', '........', '........'];
const YARN_ARC = ['...yy...', '..yyyy..', '.y....y.', '.y.yy.y.', '.y.yy.y.', '........', '........', '........'];
const YARN_DOOR = ['........', '........', '........', '...yy...', '..y..y..', '..y..y..', '..y..y..', '........'];

// Parcels ('x', or 'X' taped up twice): too heavy to swap, they fall like pieces. A match beside one tears it.
const BOX_FEW = ['........', '........', '........', '..x..x..', '..x..x..', '........', '........', '........'];
const BOX_PAIRS = ['........', '.xx..xx.', '........', '........', '........', '........', '.xx..xx.', '........'];
const BOX_ROW = ['........', '........', '........', '........', 'xxxxxxxx', '........', '........', '........'];
const BOX_STACKS = ['........', '...xx...', '...xx...', '...xx...', '........', '........', '........', '........'];
const BOX_TOP = ['xxxxxxxx', 'x......x', '........', '........', '........', '........', '........', '........'];
const BOX_CENTER = ['........', '........', '...xx...', '..xxxx..', '..xxxx..', '...xx...', '........', '........'];
const BOX_PORCH = ['........', '........', '........', '........', '........', '........', 'x.x..x.x', 'xxxxxxxx'];
const TAPE_MIX = ['........', '.X....X.', '........', '...xx...', '...xx...', '........', '.X....X.', '........'];
const TAPE_ROW = ['........', '........', 'XxXxXxXx', '........', '........', '........', '........', '........'];
const TAPE_CORNERS = ['XX....XX', 'X......X', '........', '........', '........', '........', 'X......X', 'XX....XX'];
const TAPE_LOW = ['........', '........', '........', '........', '........', '........', '.XxXXxX.', '........'];
// Burrs ('r'): pin a piece down like yarn, and stick to the next piece over if a move picks none.
const BURR_TWO = ['........', '........', '..r.....', '........', '........', '.....r..', '........', '........'];
const BURR_CORNERS = ['r......r', '........', '........', '........', '........', '........', '........', 'r......r'];
const BURR_CENTER = ['........', '........', '........', '...rr...', '...rr...', '........', '........', '........'];
const BURR_ROW = ['........', '........', '........', '........', '........', '........', 'r.r.r.r.', '........'];
const BURR_SCATTER = ['...r....', '......r.', '.r......', '........', '......r.', '........', '...r....', 'r.......'];
const TAPE_CENTER = ['........', '........', '...XX...', '..xXXx..', '..xXXx..', '...XX...', '........', '........'];

const L = (
  id: number,
  moves: number,
  kinds: number,
  goals: Goal[],
  stars: [number, number, number],
  mud?: string[],
  yarn?: string[],
  leaves?: string[],
  bubbles?: string[],
): Level => ({
  id,
  zone: Math.floor((id - 1) / 5),
  moves,
  kinds,
  goals,
  stars,
  mud,
  yarn,
  leaves,
  bubbles,
});
const Y: Goal = { type: 'yarn' };
const M: Goal = { type: 'mud' };
const C = (kind: number, count: number): Goal => ({ type: 'collect', kind, count });
const P = (power: Power, count: number): Goal => ({ type: 'power', power, count });
const S = (target: number): Goal => ({ type: 'score', target });
const F: Goal = { type: 'leaves' };
const B: Goal = { type: 'bubbles' };
const _ = undefined;
const X: Goal = { type: 'boxes' };
const R: Goal = { type: 'burrs' };
const J = (count: number): Goal => ({ type: 'junk', count });
interface Extra { mud?: string[]; yarn?: string[]; leaves?: string[]; bubbles?: string[]; boxes?: string[]; burrs?: string[]; junk?: number }
/** Levels 101 on: the same as L, with the board layouts named. */
const N = (id: number, moves: number, kinds: number, goals: Goal[], stars: [number, number, number], o: Extra = {}): Level => ({
  ...L(id, moves, kinds, goals, stars, o.mud, o.yarn, o.leaves, o.bubbles),
  ...(o.boxes ? { boxes: o.boxes } : {}),
  ...(o.burrs ? { burrs: o.burrs } : {}),
  ...(o.junk ? { junk: o.junk } : {}),
});

const BASE_LEVELS: Level[] = [
  L(1, 20, 5, [{ type: 'collect', kind: BONE, count: 15 }], [1500, 3000, 4500]),
  L(2, 20, 5, [{ type: 'score', target: 3000 }], [3000, 5000, 7000]),
  L(3, 22, 5, [{ type: 'collect', kind: BALL, count: 18 }, { type: 'collect', kind: PAW, count: 18 }], [2500, 4500, 6500]),
  L(4, 20, 5, [{ type: 'mud' }], [2500, 4500, 6500], MUD_CENTER),
  L(5, 25, 6, [{ type: 'collect', kind: BOWL, count: 25 }, { type: 'score', target: 4000 }], [4000, 6000, 7500]),

  L(6, 26, 6, [{ type: 'collect', kind: BALL, count: 30 }], [3000, 5500, 8000]),
  L(7, 39, 6, [{ type: 'mud' }], [3800, 8300, 10500], MUD_BOTTOM),
  L(8, 25, 6, [{ type: 'score', target: 6000 }], [6000, 7000, 8000]),
  L(9, 22, 6, [{ type: 'collect', kind: BALL, count: 25 }, { type: 'collect', kind: BONE, count: 25 }], [3500, 6000, 7500]),
  L(10, 32, 6, [{ type: 'mud' }, { type: 'collect', kind: PAW, count: 20 }], [4500, 7500, 9500], MUD_X),

  L(11, 27, 6, [{ type: 'collect', kind: LOBSTER, count: 30 }], [3500, 6500, 8000]),
  L(12, 42, 6, [{ type: 'mud' }], [4500, 7500, 10500], MUD_FRAME),
  L(13, 22, 6, [{ type: 'collect', kind: LOBSTER, count: 25 }, { type: 'collect', kind: CAP, count: 25 }], [3500, 6000, 7500]),
  L(14, 28, 6, [{ type: 'score', target: 7000 }], [7000, 8000, 9000]),
  L(15, 27, 6, [{ type: 'mud' }, { type: 'collect', kind: LOBSTER, count: 30 }], [4000, 6500, 8500], MUD_PAW),

  L(16, 30, 5, [{ type: 'mud' }], [5100, 11300, 15000], MUD_ALL),
  L(17, 27, 6, [{ type: 'collect', kind: BOWL, count: 30 }, { type: 'collect', kind: PAW, count: 30 }], [4500, 7500, 9000]),
  L(18, 37, 6, [{ type: 'mud' }, { type: 'score', target: 7000 }], [7000, 9000, 10600], MUD_X),
  L(19, 29, 6, [{ type: 'collect', kind: CAP, count: 35 }, { type: 'collect', kind: BONE, count: 30 }], [4500, 8000, 9500]),
  L(20, 43, 6, [{ type: 'mud' }, { type: 'collect', kind: LOBSTER, count: 30 }, { type: 'collect', kind: CAP, count: 30 }], [6000, 10000, 11500], MUD_ALL),

  // Costume Party: yarn arrives from the knitting basket.
  L(21, 20, 5, [Y], [2500, 4500, 6500], undefined, YARN_PAIR),
  L(22, 23, 6, [Y, { type: 'collect', kind: BONE, count: 20 }], [3000, 5000, 7000], undefined, YARN_ROW),
  L(23, 18, 6, [Y], [2500, 4000, 5500], undefined, YARN_POSTS),
  L(24, 21, 6, [Y, M], [3000, 5000, 6500], MUD_CENTER, YARN_ROW),
  L(25, 35, 6, [Y, { type: 'collect', kind: PAW, count: 20 }], [4500, 8000, 9500], undefined, YARN_CROSS),

  // Snow Day: big sweeps, more mud (slush).
  L(26, 27, 6, [{ type: 'score', target: 6000 }], [6000, 7000, 8000]),
  L(27, 25, 6, [M], [3000, 4500, 6500], MUD_TOP),
  L(28, 33, 6, [Y, { type: 'collect', kind: BALL, count: 20 }], [4500, 7000, 9000], undefined, YARN_RING),
  L(29, 41, 6, [M, { type: 'collect', kind: BOWL, count: 18 }], [5000, 8500, 10500], MUD_SIDES),
  L(30, 45, 6, [Y, M], [6000, 9500, 12000], MUD_FRAME, YARN_CROSS),

  // The Big Dog Show: everything is judged.
  L(31, 24, 6, [{ type: 'collect', kind: CAP, count: 25 }, { type: 'collect', kind: LOBSTER, count: 25 }], [4000, 6500, 8000]),
  L(32, 45, 6, [Y], [5500, 9000, 12500], undefined, YARN_CHECK),
  L(33, 28, 6, [{ type: 'score', target: 7000 }], [7000, 8000, 9000]),
  L(34, 45, 6, [M, Y], [6000, 10000, 12000], MUD_PAW, YARN_CORNERS),
  L(35, 35, 6, [Y, { type: 'collect', kind: BONE, count: 28 }, { type: 'collect', kind: BALL, count: 28 }], [5000, 8500, 10500], undefined, YARN_DIAMOND),

  // Micah's Birthday: everything at once.
  L(36, 30, 5, [M, { type: 'score', target: 6500 }], [6500, 11400, 15000], MUD_ALL),
  L(37, 37, 6, [Y, { type: 'collect', kind: LOBSTER, count: 28 }], [5000, 8000, 10000], undefined, YARN_RING),
  L(38, 45, 6, [Y, M], [6000, 10000, 12500], MUD_CENTER, YARN_DIAMOND),
  L(39, 30, 6, [{ type: 'collect', kind: CAP, count: 26 }, { type: 'collect', kind: PAW, count: 26 }, { type: 'score', target: 7000 }], [7000, 8000, 9000]),
  L(40, 39, 6, [Y, M, { type: 'collect', kind: LOBSTER, count: 30 }], [5000, 8500, 10500], MUD_TOP, YARN_CAKE),

  // Rainy Walk: deep mud takes two washes.
  L(41, 22, 5, [M], [3000, 5500, 8000], DEEP_PUDDLE),
  L(42, 22, 6, [C(BALL, 24), C(BOWL, 24)], [3500, 6000, 7000]),
  L(43, 25, 6, [M], [3500, 5500, 7500], DEEP_RIVER),
  L(44, 36, 6, [M, Y], [5000, 7900, 10500], DEEP_PUDDLES, YARN_BAND),
  L(45, 24, 6, [M, C(PAW, 24)], [3500, 6100, 7900], DEEP_BOTTOM),

  // Camping Trip: goals that ask for power-ups.
  L(46, 22, 5, [P('zoomies', 4)], [3000, 5500, 7500]),
  L(47, 39, 6, [P('bark', 3), C(BONE, 20)], [5000, 8000, 11000]),
  L(48, 24, 6, [Y, P('zoomies', 4)], [3500, 5500, 7000], undefined, YARN_TENT),
  L(49, 45, 6, [M, P('bark', 2)], [6000, 10000, 12500], DEEP_SIDES),
  L(50, 44, 6, [P('micah', 1), Y, M], [6000, 10000, 12000], MUD_LEAVES, YARN_VINES),

  // Pumpkin Patch: leaves everywhere and bigger mixes.
  L(51, 30, 6, [M, C(CAP, 20)], [4000, 6500, 8000], MUD_LEAVES),
  L(52, 31, 6, [P('zoomies', 3), P('bark', 2), S(7000)], [7000, 8500, 9500]),
  L(53, 27, 6, [M], [4000, 6600, 8300], DEEP_PUMPKIN),
  L(54, 42, 6, [Y, C(LOBSTER, 22), C(BALL, 22)], [5500, 9000, 11500], undefined, YARN_VINES),
  L(55, 43, 6, [M, Y, P('bark', 3)], [6000, 10000, 12000], DEEP_PUMPKIN, YARN_BAND),

  // Starry Sleepover: the grand finale.
  L(56, 45, 6, [P('micah', 1), C(BOWL, 22)], [5000, 8200, 10700]),
  L(57, 45, 6, [Y, M], [6000, 10000, 12500], DEEP_MOON, YARN_STARS),
  L(58, 31, 6, [S(8000), P('zoomies', 4)], [8000, 9000, 10000]),
  L(59, 45, 6, [M, C(CAP, 26), C(PAW, 26)], [6000, 10000, 12500], DEEP_ALL),
  L(60, 45, 6, [M, Y, P('micah', 1), C(LOBSTER, 26)], [6000, 10500, 13000], DEEP_MOON, YARN_STARS),

  // Neighbourhood Walk: fallen leaves, which spread if a move rakes none.
  L(61, 22, 5, [F], [2500, 4500, 6500], undefined, undefined, LEAF_CORNER),
  L(62, 22, 6, [F, C(BONE, 20)], [3000, 5000, 6100], undefined, undefined, LEAF_TWO),
  L(63, 26, 6, [F], [3500, 4900, 6900], undefined, undefined, LEAF_STRIP),
  L(64, 24, 6, [F, M], [4000, 5200, 6700], MUD_DRIVE, undefined, LEAF_TWO),
  L(65, 23, 6, [F, P('zoomies', 5), C(BOWL, 30)], [4000, 6600, 8100], undefined, undefined, LEAF_PILE),

  // Noah's Ark Lane: leaves, yarn and the deep puddles out front.
  L(66, 37, 6, [F, Y], [4000, 6500, 8500], undefined, YARN_ARC, LEAF_TWO),
  L(67, 25, 6, [F, C(BALL, 22), C(PAW, 22)], [4000, 5800, 7400], undefined, undefined, LEAF_CORNER),
  L(68, 32, 6, [F, M], [5000, 6900, 9400], MUD_GUTTER, undefined, LEAF_PILE),
  L(69, 35, 6, [S(7500), F], [7500, 9000, 10500], undefined, undefined, LEAF_SCATTER),
  L(70, 41, 6, [F, Y, P('bark', 2)], [5500, 8800, 11000], undefined, YARN_FENCE, LEAF_TOP),

  // The Long Way Home: everything Micah has met so far, all on one street.
  L(71, 42, 6, [F, C(BOWL, 24)], [4500, 8100, 10100], undefined, undefined, LEAF_STRIP),
  L(72, 45, 6, [M, F], [5000, 9700, 12400], DEEP_BOTTOM, undefined, LEAF_GATE),
  L(73, 44, 6, [P('micah', 1), F], [5000, 8600, 11500], undefined, undefined, LEAF_SCATTER),
  L(74, 44, 6, [Y, F, C(CAP, 22)], [5500, 9000, 10900], undefined, YARN_BAND, LEAF_SCATTER),
  L(75, 44, 6, [M, Y, F], [6000, 9300, 11800], DEEP_SIDES, YARN_DOOR, LEAF_PILE),

  // Front Porch: the last stretch home.
  L(76, 34, 6, [F, P('zoomies', 3), P('bark', 2)], [5500, 7300, 9600], undefined, undefined, LEAF_PILE),
  L(77, 45, 6, [M, F, C(LOBSTER, 20)], [6000, 9400, 12400], DEEP_PUDDLE, undefined, LEAF_GATE),
  L(78, 35, 6, [Y, F], [5500, 8200, 9800], undefined, YARN_DIAMOND, LEAF_PILE),
  L(79, 42, 6, [S(9000), F, P('micah', 1)], [9000, 11100, 11900], undefined, undefined, LEAF_PILE),
  L(80, 41, 6, [M, Y, F, P('micah', 1)], [6500, 8900, 11500], DEEP_MOON, YARN_DOOR, LEAF_DUSK),

  // Bath Day: soap bubbles arrive.
  L(81, 24, 5, [B], [2000, 3900, 5300], _, _, _, BUB_DUCKS),
  L(82, 25, 6, [B, C(BONE, 32)], [2500, 6800, 8200], _, _, _, BUB_ROW),
  L(83, 23, 6, [B, C(BOWL, 28)], [2000, 5900, 7100], _, _, _, BUB_CORNERS),
  L(84, 21, 6, [B, M, C(PAW, 34)], [2000, 5400, 6900], DEEP_PUDDLE, _, _, BUB_TUB),
  L(85, 21, 6, [B, P('zoomies', 7), C(BALL, 28)], [2000, 6100, 7400], _, _, _, BUB_DOTS),

  // Backyard Barbecue: Micah will eat anything.
  L(86, 23, 6, [B, S(6000)], [2500, 5900, 7500], _, _, _, BUB_X),
  L(87, 23, 6, [B, Y], [3000, 5100, 6800], _, YARN_DOOR, _, BUB_DRAIN),
  L(88, 23, 6, [B, P('bark', 2)], [3500, 5200, 6600], _, _, _, BUB_COLS),
  L(89, 21, 6, [B, F, C(PAW, 34)], [2500, 5300, 6600], _, _, LEAF_PILE, BUB_SIDES),
  L(90, 28, 6, [B, M, P('bark', 3)], [2500, 7100, 9200], DEEP_PUDDLE, _, _, BUB_TUB),

  // Sprinkler Party: everything gets wet, then sudsy.
  L(91, 27, 6, [B, P('zoomies', 8)], [2500, 6500, 8300], _, _, _, BUB_FOAM),
  L(92, 45, 6, [B, F, C(BALL, 40)], [5000, 9000, 11300], _, _, LEAF_PILE, BUB_RING),
  L(93, 32, 6, [B, C(CAP, 34)], [3500, 6000, 7900], _, _, _, BUB_HEART),
  L(94, 26, 6, [B, Y, C(PAW, 34)], [3000, 6200, 7900], _, YARN_DOOR, _, BUB_SIDES),
  L(95, 45, 6, [M, B, F], [5000, 9600, 11600], DEEP_PUDDLES, _, LEAF_GATE, BUB_ROW),

  // Moonlight Walk: the last stroll of the night.
  L(96, 34, 6, [B, P('zoomies', 3), P('bark', 2)], [3500, 7000, 9000], _, _, _, BUB_STRIPES),
  L(97, 27, 6, [B, M, C(CAP, 30)], [2500, 6900, 8500], MUD_CENTER, _, _, BUB_STARS),
  L(98, 33, 6, [Y, B], [4000, 7400, 9700], _, YARN_DIAMOND, _, BUB_INSIDE),
  L(99, 31, 6, [B, P('micah', 1), C(LOBSTER, 26)], [5000, 6900, 8600], _, _, _, BUB_DOTS),
  L(100, 45, 6, [M, Y, F, B], [5500, 10300, 13300], MUD_DRIVE, YARN_CORNERS, LEAF_DUSK, BUB_LEFT),

  // Lighthouse Cliffs: sea foam, fishing nets and sandy puddles.
  N(101, 28, 6, [C(LOBSTER, 32)], [3300, 7300, 8800]),
  N(102, 25, 6, [B, C(BALL, 30)], [2900, 6400, 8200], { bubbles: BUB_CORNERS }),
  N(103, 44, 6, [Y, F], [3800, 8500, 10800], { yarn: YARN_RING, leaves: LEAF_CORNER }),
  N(104, 22, 6, [M, P('zoomies', 3)], [2500, 5600, 7500], { mud: DEEP_RIVER }),
  N(105, 27, 6, [M, B, C(CAP, 26)], [2800, 6300, 7700], { mud: DEEP_PUDDLES, bubbles: BUB_ROW }),

  // Noah's Ark Yard Sale: the raccoons' junk comes to the main map.
  N(106, 40, 5, [J(4)], [5900, 13200, 18000], { junk: 2 }),
  N(107, 28, 5, [J(5), C(BONE, 22)], [5100, 11200, 14200], { junk: 2 }),
  N(108, 27, 5, [J(5), Y], [5000, 11000, 14000], { junk: 2, yarn: YARN_POSTS }),
  N(109, 34, 5, [J(6), M], [6200, 13900, 17500], { junk: 2, mud: MUD_BOTTOM }),
  N(110, 33, 5, [J(6), F, P('bark', 2)], [6000, 13300, 16800], { junk: 2, leaves: LEAF_TOP }),

  // Desert Road Trip: dusty mud, cactus yarn and tumbleweeds.
  N(111, 25, 6, [C(PAW, 26), C(BOWL, 26)], [3000, 6600, 8100]),
  N(112, 28, 5, [M, J(4)], [5200, 11500, 15500], { mud: DEEP_BOTTOM, junk: 2 }),
  N(113, 33, 6, [Y, C(CAP, 24)], [3400, 7700, 9700], { yarn: YARN_DIAMOND }),
  N(114, 31, 5, [F, J(5)], [5600, 12500, 17300], { leaves: LEAF_SCATTER, junk: 2 }),
  N(115, 43, 6, [M, Y, P('micah', 1)], [4100, 9200, 11300], { mud: DEEP_SIDES, yarn: YARN_PAIR }),

  // Farm Visit
  N(116, 28, 5, [J(4), C(BONE, 24)], [4700, 10500, 13900], { junk: 2 }),
  N(117, 24, 6, [M, C(BALL, 24)], [2600, 5800, 7700], { mud: MUD_PAW }),
  N(118, 29, 6, [F, Y], [3000, 6600, 8400], { leaves: LEAF_PILE, yarn: YARN_FENCE }),
  N(119, 28, 5, [B, J(5)], [5500, 12100, 15200], { bubbles: BUB_DOTS, junk: 2 }),
  N(120, 28, 5, [M, F, J(5), P('bark', 2)], [5000, 11000, 14600], { mud: MUD_DRIVE, leaves: LEAF_CORNER, junk: 2 }),

  // Under the Sea: bubbles everywhere, and junk sinking to the sea floor.
  N(121, 31, 6, [B, C(LOBSTER, 36)], [3400, 7500, 9200], { bubbles: BUB_HEART }),
  N(122, 22, 6, [B, C(LOBSTER, 28)], [2600, 5700, 7200], { bubbles: BUB_COLS }),
  N(123, 31, 5, [J(6), B], [5500, 12300, 16700], { bubbles: BUB_GRILL, junk: 2 }),
  N(124, 43, 6, [Y, B, P('zoomies', 4)], [4300, 9500, 12400], { yarn: YARN_CORNERS, bubbles: BUB_INSIDE }),
  N(125, 28, 5, [M, B, J(6)], [5700, 12700, 16100], { mud: DEEP_PUDDLE, bubbles: BUB_SIDES, junk: 2 }),

  // Delivery Day: parcels arrive.
  N(126, 22, 5, [X, C(PAW, 20)], [2800, 6300, 8400], { boxes: BOX_PAIRS }),
  N(127, 22, 6, [X, C(BOWL, 26)], [2700, 5900, 7300], { boxes: BOX_CENTER }),
  N(128, 42, 6, [X, Y], [4100, 9100, 11500], { boxes: BOX_ROW, yarn: YARN_CORNERS }),
  N(129, 29, 6, [X, M], [3000, 6700, 8600], { boxes: BOX_STACKS, mud: MUD_BOTTOM }),
  N(130, 36, 6, [X, F, P('bark', 2)], [3800, 8400, 10800], { boxes: BOX_PORCH, leaves: LEAF_TOP }),

  // Cherry Blossom Park
  N(131, 26, 6, [F, C(PAW, 30)], [3000, 6700, 8300], { leaves: LEAF_PILE }),
  N(132, 23, 6, [X, B, C(BONE, 24)], [2600, 5700, 7300], { boxes: BOX_CENTER, bubbles: BUB_CORNERS }),
  N(133, 25, 5, [J(5), X], [4900, 10800, 15300], { boxes: BOX_FEW, junk: 2 }),
  N(134, 30, 6, [Y, X, C(CAP, 22)], [3300, 7300, 9200], { yarn: YARN_BAND, boxes: BOX_PAIRS }),
  N(135, 29, 6, [M, X, P('micah', 1)], [3100, 6900, 8700], { mud: DEEP_PUDDLES, boxes: BOX_ROW }),

  // Mountain Hike
  N(136, 33, 6, [X, S(8000)], [8000, 9200, 10100], { boxes: BOX_PAIRS }),
  N(137, 26, 6, [M, X], [2600, 5800, 7600], { mud: DEEP_RIVER, boxes: BOX_TOP }),
  N(138, 24, 6, [F, X, C(BALL, 26)], [2600, 5900, 7500], { leaves: LEAF_TWO, boxes: BOX_ROW }),
  N(139, 33, 5, [J(6), X, Y], [6200, 13800, 18600], { junk: 2, boxes: BOX_PAIRS, yarn: YARN_POSTS }),
  N(140, 38, 6, [M, Y, F, X], [3900, 8700, 10500], { mud: DEEP_RIVER, yarn: YARN_TENT, leaves: LEAF_CORNER, boxes: BOX_PORCH }),

  // County Fair: taped-up parcels take two tears.
  N(141, 25, 6, [X, C(BALL, 20)], [2400, 5300, 6600], { boxes: TAPE_MIX }),
  N(142, 22, 6, [X, C(CAP, 26)], [2600, 5900, 7500], { boxes: TAPE_ROW }),
  N(143, 21, 6, [X, B], [2100, 4700, 6100], { boxes: TAPE_CENTER, bubbles: BUB_CORNERS }),
  N(144, 33, 5, [X, J(5)], [5800, 12900, 17500], { boxes: TAPE_CORNERS, junk: 2 }),
  N(145, 33, 6, [X, P('zoomies', 4), P('bark', 3)], [3700, 8300, 10000], { boxes: TAPE_ROW }),

  // Lake Cabin: the last stop of the trip.
  N(146, 27, 6, [B, F, C(CAP, 22)], [2500, 5600, 7300], { bubbles: BUB_MOON, leaves: LEAF_CORNER }),
  N(147, 25, 6, [X, M], [2700, 6000, 7700], { boxes: TAPE_ROW, mud: DEEP_BOTTOM }),
  N(148, 35, 5, [J(6), B, Y], [6400, 14300, 18900], { junk: 2, bubbles: BUB_FEW, yarn: YARN_CORNERS }),
  N(149, 41, 6, [S(10000), X], [10000, 11100, 12500], { boxes: TAPE_CORNERS }),
  N(150, 44, 6, [M, Y, B, X], [4600, 10200, 12500], { mud: DEEP_RIVER, yarn: YARN_CORNERS, bubbles: BUB_FEW, boxes: TAPE_LOW }),

  // Sunflower Fields: burrs arrive.
  N(151, 23, 6, [R, C(BONE, 20)], [2400, 5300, 6800], { burrs: BURR_TWO }),
  N(152, 22, 6, [R, C(BALL, 26)], [2400, 5300, 6800], { burrs: BURR_CORNERS }),
  N(153, 30, 6, [R, M], [3000, 6700, 8900], { burrs: BURR_CENTER, mud: MUD_BOTTOM }),
  N(154, 41, 6, [R, Y], [4100, 9200, 11100], { burrs: BURR_TWO, yarn: YARN_CORNERS }),
  N(155, 31, 6, [R, F, P('bark', 2)], [3300, 7200, 8300], { burrs: BURR_ROW, leaves: LEAF_TOP }),

  // The Greenhouse
  N(156, 28, 6, [B, C(PAW, 30)], [3100, 6900, 8300], { bubbles: BUB_DOTS }),
  N(157, 25, 6, [R, B, C(PAW, 30)], [2900, 6400, 7800], { burrs: BURR_CENTER, bubbles: BUB_CORNERS }),
  N(158, 26, 6, [M, R], [2700, 6000, 7300], { mud: DEEP_PUDDLES, burrs: BURR_ROW }),
  N(159, 31, 6, [Y, R, C(LOBSTER, 24)], [2900, 6500, 8700], { yarn: YARN_BAND, burrs: BURR_CORNERS }),
  N(160, 35, 6, [B, R, F], [3400, 7600, 10100], { bubbles: BUB_SIDES, burrs: BURR_CENTER, leaves: LEAF_GATE }),

  // Canyon River
  N(161, 31, 6, [M, C(CAP, 26)], [3300, 7300, 8800], { mud: DEEP_RIVER }),
  N(162, 27, 5, [J(5), R], [4700, 10500, 15300], { junk: 2, burrs: BURR_TWO }),
  N(163, 25, 6, [X, R, C(BALL, 30)], [3000, 6700, 7900], { boxes: BOX_ROW, burrs: BURR_CORNERS }),
  N(164, 27, 6, [M, X, C(BOWL, 24)], [2700, 6100, 8600], { mud: MUD_TOP, boxes: TAPE_LOW }),
  N(165, 32, 5, [R, J(6), Y], [6300, 14000, 18000], { burrs: BURR_CENTER, junk: 2, yarn: YARN_CORNERS }),

  // Northern Lights
  N(166, 35, 6, [R, S(8000)], [8200, 9500, 10500], { burrs: BURR_TWO }),
  N(167, 45, 6, [M, R], [4700, 10400, 12400], { mud: DEEP_ALL, burrs: BURR_CENTER }),
  N(168, 25, 6, [B, X, C(BONE, 32)], [3000, 6600, 8000], { bubbles: BUB_ROW, boxes: TAPE_ROW }),
  N(169, 32, 6, [R, P('micah', 1)], [2600, 5800, 8100], { burrs: BURR_SCATTER }),
  N(170, 36, 6, [M, R, B, Y], [3800, 8500, 10600], { mud: DEEP_SIDES, burrs: BURR_ROW, bubbles: BUB_FEW, yarn: YARN_PAIR }),

  // The Bakery: Micah will eat anything.
  N(171, 31, 5, [J(5), C(BONE, 22)], [5200, 11600, 15900], { junk: 2 }),
  N(172, 28, 5, [X, J(5)], [4700, 10400, 14400], { boxes: BOX_PAIRS, junk: 2 }),
  N(173, 25, 6, [R, X, C(LOBSTER, 30)], [2800, 6300, 7600], { burrs: BURR_SCATTER, boxes: BOX_CENTER }),
  N(174, 30, 5, [B, J(6), R], [5500, 12200, 16100], { bubbles: BUB_CORNERS, junk: 2, burrs: BURR_CENTER }),
  N(175, 34, 6, [M, X, R, P('bark', 2)], [3800, 8400, 10500], { mud: MUD_BOTTOM, boxes: BOX_TOP, burrs: BURR_CENTER }),

  // Dinosaur Museum
  N(176, 27, 6, [R, C(BONE, 34)], [3200, 7000, 8700], { burrs: BURR_TWO }),
  N(177, 32, 6, [Y, X], [3400, 7600, 9200], { yarn: YARN_DIAMOND, boxes: BOX_CENTER }),
  N(178, 27, 6, [M, R, C(CAP, 24)], [3200, 7100, 8500], { mud: DEEP_PUMPKIN, burrs: BURR_CORNERS }),
  N(179, 41, 6, [S(11000), R], [11000, 12100, 13100], { burrs: BURR_ROW }),
  N(180, 42, 6, [M, Y, R, X], [4400, 9700, 12800], { mud: DEEP_RIVER, yarn: YARN_CORNERS, burrs: BURR_TWO, boxes: TAPE_LOW }),

  // Construction Site
  N(181, 45, 6, [M, C(BALL, 28)], [4100, 9200, 12200], { mud: MUD_FRAME }),
  N(182, 43, 6, [X, M], [4200, 9300, 11600], { boxes: TAPE_CENTER, mud: MUD_FRAME }),
  N(183, 34, 5, [J(6), M], [6100, 13600, 18100], { junk: 2, mud: MUD_BOTTOM }),
  N(184, 27, 6, [R, X, F], [2600, 5700, 7100], { burrs: BURR_CORNERS, boxes: BOX_ROW, leaves: LEAF_TOP }),
  N(185, 30, 5, [M, X, R, J(6)], [5800, 12900, 17100], { mud: MUD_GUTTER, boxes: BOX_PAIRS, burrs: BURR_CENTER, junk: 2 }),

  // Train Station
  N(186, 25, 6, [Y, C(CAP, 26)], [2800, 6100, 7500], { yarn: YARN_ROW }),
  N(187, 28, 6, [R, B, C(CAP, 34)], [3200, 7100, 8700], { burrs: BURR_SCATTER, bubbles: BUB_ROW }),
  N(188, 35, 6, [X, Y, R], [3600, 8000, 10400], { boxes: TAPE_CORNERS, yarn: YARN_PAIR, burrs: BURR_TWO }),
  N(189, 31, 5, [J(6), X, B], [5800, 13000, 17800], { junk: 2, boxes: BOX_PAIRS, bubbles: BUB_INSIDE }),
  N(190, 23, 6, [M, R, X, C(LOBSTER, 26)], [2800, 6300, 7700], { mud: DEEP_PUDDLE, burrs: BURR_CORNERS, boxes: TAPE_LOW }),

  // Kite Hill
  N(191, 28, 6, [F, C(BOWL, 28)], [2900, 6400, 8000], { leaves: LEAF_TWO }),
  N(192, 26, 6, [R, F, C(BALL, 30)], [2700, 6000, 7400], { burrs: BURR_CENTER, leaves: LEAF_CORNER }),
  N(193, 22, 6, [X, P('zoomies', 7)], [2700, 6000, 7300], { boxes: TAPE_MIX }),
  N(194, 33, 5, [R, Y, J(6)], [6000, 13300, 16700], { burrs: BURR_TWO, yarn: YARN_TENT, junk: 2 }),
  N(195, 33, 6, [M, R, F, B], [3300, 7200, 9000], { mud: DEEP_BOTTOM, burrs: BURR_CORNERS, leaves: LEAF_TOP, bubbles: BUB_FEW }),

  // Fireworks Night: the end of the second trip.
  N(196, 36, 6, [S(9000), C(LOBSTER, 26)], [9000, 10200, 11100]),
  N(197, 21, 6, [R, X, C(PAW, 24)], [2400, 5300, 6600], { burrs: BURR_CENTER, boxes: TAPE_ROW }),
  N(198, 40, 6, [M, Y, B], [4000, 9000, 10700], { mud: DEEP_MOON, yarn: YARN_STARS, bubbles: BUB_INSIDE }),
  N(199, 30, 5, [J(6), R, P('micah', 1)], [5800, 13000, 17000], { junk: 2, burrs: BURR_CENTER }),
  N(200, 23, 6, [M, B, X, R], [2300, 5100, 7300], { mud: MUD_TOP, bubbles: BUB_FEW, boxes: TAPE_LOW, burrs: BURR_CENTER }),

  // Hot Air Balloons
  N(201, 29, 6, [C(BALL, 36), P('zoomies', 4)], [3500, 7700, 9000]),
  N(202, 28, 6, [B, C(CAP, 34)], [3100, 6800, 8400], { bubbles: BUB_HEART }),
  N(203, 24, 6, [R, B, C(CAP, 30)], [2700, 6000, 7700], { burrs: BURR_TWO, bubbles: BUB_CORNERS }),
  N(204, 45, 6, [X, Y], [4500, 10000, 12100], { boxes: TAPE_CENTER, yarn: YARN_CORNERS }),
  N(205, 30, 6, [B, R, X, C(BALL, 40)], [3500, 7800, 9800], { bubbles: BUB_FEW, burrs: BURR_ROW, boxes: BOX_TOP }),
  // Moon Dream
  N(206, 27, 6, [M, C(BONE, 26)], [3000, 6600, 8500], { mud: DEEP_MOON }),
  N(207, 42, 6, [Y, P('zoomies', 4)], [4100, 9200, 11800], { yarn: YARN_VINES }),
  N(208, 35, 5, [J(6), M], [6300, 14100, 18300], { junk: 2, mud: DEEP_PUDDLES }),
  N(209, 34, 6, [M, R, Y], [3500, 7800, 9900], { mud: MUD_BOTTOM, burrs: BURR_CORNERS, yarn: YARN_PAIR }),
  N(210, 40, 6, [M, Y, B, S(9000)], [9000, 10500, 12100], { mud: DEEP_MOON, yarn: YARN_STARS, bubbles: BUB_FEW }),
  // Lavender Fields
  N(211, 35, 6, [F, C(PAW, 28)], [3300, 7400, 9400], { leaves: LEAF_SCATTER }),
  N(212, 21, 6, [R, F], [1800, 3900, 5300], { burrs: BURR_SCATTER, leaves: LEAF_CORNER }),
  N(213, 25, 6, [R, C(LOBSTER, 28), P('bark', 2)], [3000, 6700, 8100], { burrs: BURR_CENTER }),
  N(214, 27, 6, [F, X, Y], [2400, 5400, 7200], { leaves: LEAF_TOP, boxes: BOX_FEW, yarn: YARN_PAIR }),
  N(215, 40, 6, [R, F, M, P('zoomies', 3)], [3600, 8100, 10600], { burrs: BURR_ROW, leaves: LEAF_TOP, mud: MUD_BOTTOM }),
  // Bayou Boardwalk
  N(216, 31, 6, [M, C(CAP, 28)], [3300, 7400, 9200], { mud: DEEP_RIVER }),
  N(217, 25, 6, [M, B], [2500, 5500, 7200], { mud: DEEP_BOTTOM, bubbles: BUB_FEW }),
  N(218, 42, 6, [M, R, F], [4100, 9100, 11200], { mud: MUD_BOTTOM, burrs: BURR_CENTER, leaves: LEAF_TOP }),
  N(219, 30, 5, [J(6), M, R], [5900, 13100, 16700], { junk: 2, mud: DEEP_PUDDLE, burrs: BURR_TWO }),
  N(220, 41, 6, [M, Y, R, B], [3900, 8700, 10300], { mud: DEEP_SIDES, yarn: YARN_CORNERS, burrs: BURR_CENTER, bubbles: BUB_FEW }),
  // Lobster Wharf
  N(221, 27, 6, [C(LOBSTER, 32), X], [3200, 7300, 8700], { boxes: BOX_FEW }),
  N(222, 29, 6, [X, C(LOBSTER, 36)], [3500, 7900, 9500], { boxes: BOX_STACKS }),
  N(223, 35, 5, [X, J(6), R], [6100, 13500, 18100], { boxes: TAPE_CORNERS, junk: 2, burrs: BURR_CENTER }),
  N(224, 28, 6, [X, B, C(LOBSTER, 34)], [3200, 7200, 9100], { boxes: TAPE_ROW, bubbles: BUB_CORNERS }),
  N(225, 32, 6, [X, M, R, C(LOBSTER, 24)], [3200, 7200, 8900], { boxes: TAPE_ROW, mud: MUD_BOTTOM, burrs: BURR_CORNERS }),
  // Apple Orchard
  N(226, 26, 6, [F, C(BALL, 30)], [2900, 6400, 7900], { leaves: LEAF_PILE }),
  N(227, 39, 5, [J(7), F], [6900, 15200, 21100], { junk: 2, leaves: LEAF_TWO }),
  N(228, 28, 6, [F, R, C(BALL, 24)], [2600, 5800, 7500], { leaves: LEAF_STRIP, burrs: BURR_CORNERS }),
  N(229, 44, 6, [F, X, M], [4300, 9500, 11600], { leaves: LEAF_TOP, boxes: BOX_ROW, mud: MUD_BOTTOM }),
  N(230, 36, 5, [J(7), F, R, X], [6800, 15100, 18100], { junk: 2, leaves: LEAF_CORNER, burrs: BURR_CENTER, boxes: BOX_FEW }),
  // Hot Springs
  N(231, 24, 6, [B, C(BOWL, 28)], [2600, 5800, 7400], { bubbles: BUB_TUB }),
  N(232, 24, 6, [B, M], [2200, 4800, 6200], { bubbles: BUB_COLS, mud: MUD_TOP }),
  N(233, 39, 6, [B, F, P('bark', 2)], [3700, 8300, 10700], { bubbles: BUB_FOAM, leaves: LEAF_STRIP }),
  N(234, 43, 6, [B, R, Y], [4400, 9700, 11600], { bubbles: BUB_FEW, burrs: BURR_CENTER, yarn: YARN_CORNERS }),
  N(235, 37, 6, [B, M, F, X], [3600, 8000, 10900], { bubbles: BUB_SIDES, mud: MUD_BOTTOM, leaves: LEAF_TOP, boxes: BOX_FEW }),
  // Mini Golf
  N(236, 28, 6, [P('zoomies', 5), C(BALL, 34)], [3400, 7500, 9200]),
  N(237, 28, 6, [Y, C(BALL, 28)], [3100, 6900, 8300], { yarn: YARN_FENCE }),
  N(238, 39, 6, [S(10000), X], [10000, 11400, 12000], { boxes: TAPE_ROW }),
  N(239, 40, 6, [Y, R, C(PAW, 24)], [4100, 9000, 10600], { yarn: YARN_CORNERS, burrs: BURR_TWO }),
  N(240, 41, 6, [Y, X, R, C(BALL, 26)], [4200, 9400, 11100], { yarn: YARN_CORNERS, boxes: TAPE_CENTER, burrs: BURR_TWO }),
  // Yoshi's Sleepover
  N(241, 33, 5, [J(6), C(BOWL, 26)], [5900, 13100, 17200], { junk: 2 }),
  N(242, 34, 6, [Y, B], [3300, 7400, 9100], { yarn: YARN_RING, bubbles: BUB_CORNERS }),
  N(243, 37, 5, [J(6), X, R], [6800, 15200, 19600], { junk: 2, boxes: BOX_TOP, burrs: BURR_ROW }),
  N(244, 41, 6, [M, Y, R], [4400, 9700, 11600], { mud: MUD_BOTTOM, yarn: YARN_CORNERS, burrs: BURR_CENTER }),
  N(245, 34, 5, [J(7), Y, B, R], [6800, 15100, 20000], { junk: 2, yarn: YARN_CORNERS, bubbles: BUB_FEW, burrs: BURR_CENTER }),
  // Home Sweet Home
  N(246, 28, 6, [M, C(BONE, 30)], [3000, 6800, 8000], { mud: MUD_PAW }),
  N(247, 39, 5, [J(7), X, F], [6600, 14800, 18400], { junk: 2, boxes: BOX_PORCH, leaves: LEAF_CORNER }),
  N(248, 44, 6, [M, Y, B, R], [4400, 9900, 12300], { mud: DEEP_BOTTOM, yarn: YARN_CORNERS, bubbles: BUB_FEW, burrs: BURR_CENTER }),
  N(249, 39, 6, [X, R, F, P('micah', 1)], [3600, 8000, 9900], { boxes: TAPE_LOW, burrs: BURR_TWO, leaves: LEAF_TOP }),
  N(250, 42, 5, [J(8), M, X, R], [7400, 16400, 20200], { junk: 2, mud: MUD_TOP, boxes: TAPE_LOW, burrs: BURR_CENTER }),
];

// ───────────────────────────── Board shapes ─────────────────────────────
// Up to three levels in every area (from area 3 on) are cut into a shape, so the board itself changes.
// '#' is board, '.' is cut away. Pieces fall straight past the gaps.
export const SHAPES: Record<string, string[]> = {
  heart: ['.##..##.', '########', '########', '########', '########', '.######.', '..####..', '...##...'],
  bone: ['##....##', '###..###', '.######.', '.######.', '.######.', '.######.', '###..###', '##....##'],
  ball: ['..####..', '.######.', '########', '########', '########', '########', '.######.', '..####..'],
  donut: ['########', '########', '########', '###..###', '###..###', '########', '########', '########'],
  hourglass: ['########', '########', '.######.', '..####..', '..####..', '.######.', '########', '########'],
  plus: ['..####..', '..####..', '########', '########', '########', '########', '..####..', '..####..'],
  twins: ['###..###', '###..###', '###..###', '###..###', '###..###', '###..###', '###..###', '###..###'],
  doghouse: ['...##...', '..####..', '.######.', '########', '########', '########', '###..###', '###..###'],
  stairs: ['####....', '#####...', '######..', '#######.', '.#######', '..######', '...#####', '....####'],
  claws: ['##....##', '##....##', '.##..##.', '.######.', '########', '########', '.######.', '..####..'],
  bowl: ['##....##', '##....##', '###..###', '########', '########', '########', '.######.', '..####..'],
};
const SHAPE_ORDER = Object.keys(SHAPES);

/** Every cell a level's layouts put something on (mud, yarn, leaves, bubbles, parcels, burrs). */
function usedCells(lv: Level): Set<number> {
  const used = new Set<number>();
  for (const layer of [lv.mud, lv.yarn, lv.leaves, lv.bubbles, lv.boxes, lv.burrs]) {
    layer?.forEach((row, r) => [...row].forEach((ch, c) => ch !== '.' && used.add(r * 8 + c)));
  }
  return used;
}

const fits = (shape: string[], used: Set<number>) => [...used].every((k) => shape[Math.floor(k / 8)][k % 8] === '#');

// ───────────────────────────── Area bosses ─────────────────────────────
// The last level of every area is a boss: chase it off the board, plus one of the area's goals.
const BOSS_ORDER: BossId[] = ['squirrel', 'raccoon', 'tub', 'postbox'];
/** Areas with an obvious boss. Index = zone. */
const ZONE_BOSS: Record<number, BossId> = { 13: 'raccoon', 16: 'tub', 21: 'raccoon', 25: 'postbox', 49: 'raccoon' };
/** The goal a boss level keeps from the old finale, where the first one isn't the best fit. */
const KEEP: Record<number, Goal['type']> = { 85: 'power', 150: 'mud', 210: 'bubbles', 250: 'boxes' };
/** What each boss throws would muddle a goal that counts the same thing, so they never share a level. */
const BOSS_CLASH: Record<BossId, Goal['type']> = { raccoon: 'junk', squirrel: 'junk', tub: 'bubbles', postbox: 'boxes' };
const LAYER_OF: Partial<Record<Goal['type'], keyof Level>> = { mud: 'mud', yarn: 'yarn', leaves: 'leaves', bubbles: 'bubbles', boxes: 'boxes', burrs: 'burrs' };
// Near the top in the middle looks best; any free 2x2 block will do if those are taken.
const BOSS_SPOTS: [number, number][] = [[1, 3], [2, 3], [0, 3], [1, 1], [1, 5], [3, 3], [4, 3],
  ...Array.from({ length: 49 }, (_, i): [number, number] => [Math.floor(i / 7), i % 7])];

/** Tuned with scripts/tune.test.ts: move limits and star thresholds for shaped and boss levels. */
const TUNED: Record<number, { moves: number; stars: [number, number, number]; hp?: number }> = {
  5: { moves: 22, stars: [2600, 5700, 7100] },
  10: { moves: 38, stars: [3800, 8500, 10500] },
  13: { moves: 29, stars: [2500, 5600, 7000] },
  14: { moves: 42, stars: [7000, 7900, 8700] },
  15: { moves: 24, stars: [2800, 6200, 7800] },
  17: { moves: 40, stars: [2900, 6500, 7600] },
  19: { moves: 45, stars: [2900, 6500, 7400] },
  20: { moves: 43, stars: [4400, 9700, 12000] },
  22: { moves: 26, stars: [2200, 4900, 6000] },
  23: { moves: 18, stars: [1200, 2700, 3700] },
  24: { moves: 25, stars: [1900, 4300, 5300] },
  25: { moves: 44, stars: [4100, 9100, 11300] },
  27: { moves: 25, stars: [1800, 4100, 5100] },
  28: { moves: 39, stars: [3300, 7300, 8700] },
  29: { moves: 45, stars: [2300, 5200, 6100] },
  30: { moves: 43, stars: [4100, 9200, 11200] },
  33: { moves: 36, stars: [3600, 8000, 8800] },
  35: { moves: 35, stars: [3700, 8200, 10000] },
  37: { moves: 39, stars: [3500, 7800, 9500] },
  39: { moves: 45, stars: [7000, 7900, 8700] },
  40: { moves: 33, stars: [3300, 7400, 8900] },
  42: { moves: 29, stars: [2400, 5400, 6400] },
  43: { moves: 33, stars: [2500, 5600, 6900] },
  44: { moves: 45, stars: [3800, 8500, 10300] },
  45: { moves: 34, stars: [3400, 7600, 9400] },
  48: { moves: 37, stars: [2700, 5900, 7200] },
  50: { moves: 43, stars: [4100, 9100, 12000] },
  53: { moves: 28, stars: [2700, 5900, 7100] },
  55: { moves: 31, stars: [3400, 7500, 9000] },
  60: { moves: 42, stars: [4500, 9900, 12000] },
  63: { moves: 45, stars: [2900, 6300, 8400] },
  65: { moves: 23, stars: [2500, 5600, 7300] },
  67: { moves: 30, stars: [2400, 5300, 6700] },
  70: { moves: 34, stars: [2900, 6400, 8100] },
  75: { moves: 28, stars: [2900, 6500, 7600], hp: 33 },
  78: { moves: 40, stars: [3700, 8200, 10100] },
  80: { moves: 28, stars: [3000, 6700, 7900], hp: 34 },
  81: { moves: 24, stars: [2200, 4900, 6800] },
  82: { moves: 29, stars: [3000, 6700, 8300] },
  84: { moves: 31, stars: [3000, 6700, 8000] },
  85: { moves: 32, stars: [3500, 7700, 9200], hp: 38 },
  86: { moves: 27, stars: [6000, 7100, 8200] },
  87: { moves: 33, stars: [2300, 5100, 6600] },
  89: { moves: 28, stars: [3200, 7200, 8900] },
  90: { moves: 31, stars: [2900, 6500, 8000], hp: 32 },
  91: { moves: 28, stars: [3100, 6800, 8200] },
  92: { moves: 37, stars: [3700, 8200, 9900] },
  94: { moves: 29, stars: [3400, 7500, 9400] },
  95: { moves: 29, stars: [3100, 7000, 8100], hp: 40 },
  96: { moves: 32, stars: [3100, 7000, 8700] },
  97: { moves: 31, stars: [2900, 6300, 7900] },
  99: { moves: 28, stars: [2900, 6500, 8400] },
  100: { moves: 42, stars: [4400, 9800, 11800] },
  102: { moves: 45, stars: [2800, 6200, 7600] },
  104: { moves: 29, stars: [2600, 5800, 7600] },
  105: { moves: 27, stars: [2500, 5500, 6800], hp: 35 },
  107: { moves: 29, stars: [4600, 10200, 12700] },
  108: { moves: 29, stars: [4200, 9300, 12300] },
  109: { moves: 45, stars: [5800, 12800, 15700] },
  110: { moves: 33, stars: [5700, 12600, 16200] },
  113: { moves: 35, stars: [3200, 7100, 8700] },
  115: { moves: 28, stars: [3100, 6800, 7700], hp: 40 },
  117: { moves: 45, stars: [3600, 7900, 9800] },
  118: { moves: 34, stars: [2900, 6400, 8400] },
  120: { moves: 28, stars: [4500, 10100, 12900], hp: 54 },
  122: { moves: 38, stars: [2500, 5500, 6700] },
  125: { moves: 28, stars: [4300, 9600, 12200], hp: 50 },
  127: { moves: 26, stars: [2300, 5200, 6400] },
  130: { moves: 27, stars: [2900, 6400, 7800] },
  132: { moves: 41, stars: [2600, 5700, 6800] },
  133: { moves: 28, stars: [4100, 9100, 12100] },
  134: { moves: 35, stars: [2900, 6500, 8000] },
  135: { moves: 28, stars: [3100, 6800, 8100], hp: 40 },
  139: { moves: 34, stars: [5100, 11200, 15000] },
  140: { moves: 28, stars: [3100, 6800, 8400] },
  142: { moves: 25, stars: [2300, 5100, 6100] },
  143: { moves: 40, stars: [2400, 5300, 6700] },
  144: { moves: 39, stars: [4900, 11000, 13400] },
  145: { moves: 31, stars: [2900, 6500, 8100] },
  150: { moves: 36, stars: [3200, 7100, 8400], hp: 30 },
  152: { moves: 29, stars: [2600, 5700, 7000] },
  154: { moves: 45, stars: [3600, 7900, 9600] },
  155: { moves: 28, stars: [2800, 6100, 7900], hp: 38 },
  157: { moves: 33, stars: [3000, 6600, 8100] },
  158: { moves: 27, stars: [2300, 5000, 6600] },
  159: { moves: 42, stars: [3400, 7400, 9000] },
  160: { moves: 27, stars: [2900, 6500, 8200] },
  162: { moves: 29, stars: [4100, 9100, 12000] },
  164: { moves: 32, stars: [2600, 5800, 7200] },
  165: { moves: 23, stars: [3800, 8300, 11100], hp: 46 },
  168: { moves: 30, stars: [2900, 6400, 7700] },
  170: { moves: 27, stars: [2800, 6100, 7200] },
  172: { moves: 29, stars: [4400, 9600, 12400] },
  174: { moves: 35, stars: [4500, 10200, 13600] },
  175: { moves: 27, stars: [3000, 6500, 8300] },
  177: { moves: 34, stars: [3100, 6800, 8300] },
  180: { moves: 42, stars: [4300, 9500, 11600] },
  183: { moves: 43, stars: [5500, 12300, 15100] },
  185: { moves: 27, stars: [4200, 9400, 11300], hp: 52 },
  188: { moves: 44, stars: [3500, 7700, 9400] },
  189: { moves: 36, stars: [4800, 10600, 13700] },
  190: { moves: 29, stars: [2800, 6200, 7800] },
  193: { moves: 36, stars: [2700, 6000, 7000] },
  194: { moves: 34, stars: [5000, 11100, 14200] },
  195: { moves: 27, stars: [2900, 6400, 7500] },
  197: { moves: 22, stars: [2100, 4800, 6000] },
  199: { moves: 34, stars: [5300, 11900, 14800] },
  200: { moves: 24, stars: [2600, 5900, 7100] },
  202: { moves: 34, stars: [3000, 6600, 8000] },
  203: { moves: 30, stars: [2600, 5800, 7400] },
  205: { moves: 29, stars: [2900, 6400, 8100] },
  208: { moves: 39, stars: [5100, 11300, 15000] },
  210: { moves: 34, stars: [3100, 6800, 8200], hp: 44 },
  212: { moves: 26, stars: [1900, 4100, 5200] },
  213: { moves: 28, stars: [2900, 6400, 7700] },
  215: { moves: 28, stars: [3000, 6600, 8600] },
  219: { moves: 33, stars: [4600, 10300, 13400] },
  220: { moves: 45, stars: [4500, 10100, 12200] },
  222: { moves: 36, stars: [3500, 7700, 9400] },
  223: { moves: 44, stars: [5700, 12700, 16600] },
  224: { moves: 37, stars: [3200, 7200, 8300] },
  225: { moves: 40, stars: [3700, 8200, 9500] },
  230: { moves: 38, stars: [6400, 14300, 18500] },
  232: { moves: 25, stars: [1900, 4100, 5300] },
  235: { moves: 30, stars: [3100, 6800, 8300] },
  237: { moves: 37, stars: [2600, 5700, 6900] },
  239: { moves: 45, stars: [3600, 7900, 9700] },
  240: { moves: 45, stars: [4400, 9900, 11800] },
  242: { moves: 41, stars: [3100, 6900, 8400] },
  243: { moves: 45, stars: [5700, 12600, 16000] },
  245: { moves: 38, stars: [6100, 13600, 17300] },
  250: { moves: 28, stars: [4400, 9700, 12000], hp: 56 },
};

/** Merge levels, tuned with scripts/tune.test.ts once merging was added. */
const MERGE_TUNED: Record<number, { moves: number; stars: [number, number, number]; hp?: number }> = {
  8: { moves: 20, stars: [1600, 3500, 4700] },
  13: { moves: 32, stars: [2700, 6100, 7400] },
  18: { moves: 41, stars: [7000, 9100, 10800] },
  23: { moves: 23, stars: [1600, 3500, 4300] },
  28: { moves: 40, stars: [3600, 7900, 9500] },
  33: { moves: 37, stars: [7000, 8000, 8800] },
  38: { moves: 36, stars: [3500, 7800, 10100] },
  43: { moves: 36, stars: [2900, 6400, 8100] },
  48: { moves: 38, stars: [2700, 6100, 7400] },
  53: { moves: 33, stars: [3100, 6800, 8400] },
  58: { moves: 34, stars: [8000, 9200, 10300] },
  63: { moves: 45, stars: [2900, 6400, 8300] },
  68: { moves: 39, stars: [3800, 8400, 10800] },
  73: { moves: 20, stars: [2200, 4800, 6300] },
  78: { moves: 41, stars: [3800, 8400, 10000] },
  83: { moves: 38, stars: [2300, 5100, 6200] },
  88: { moves: 31, stars: [3100, 6900, 8500] },
  93: { moves: 37, stars: [3600, 8100, 9400] },
  98: { moves: 43, stars: [3500, 7900, 9700] },
  103: { moves: 45, stars: [4200, 9400, 11400] },
  108: { moves: 39, stars: [5400, 11900, 14400] },
  113: { moves: 43, stars: [3700, 8200, 10800] },
  118: { moves: 41, stars: [3500, 7800, 9400] },
  123: { moves: 42, stars: [6800, 15100, 19100] },
  128: { moves: 45, stars: [4700, 10500, 12600] },
  133: { moves: 35, stars: [4700, 10500, 13300] },
  138: { moves: 26, stars: [2500, 5600, 7000] },
  143: { moves: 43, stars: [2600, 6000, 6800] },
  148: { moves: 34, stars: [6200, 13900, 20200] },
  153: { moves: 37, stars: [3800, 8500, 10900] },
  158: { moves: 37, stars: [3000, 6700, 8100] },
  163: { moves: 24, stars: [2300, 5200, 6800] },
  168: { moves: 22, stars: [1800, 3900, 4800] },
  173: { moves: 24, stars: [2400, 5300, 6700] },
  178: { moves: 37, stars: [3800, 8500, 10700] },
  183: { moves: 45, stars: [5600, 12500, 14900] },
  188: { moves: 45, stars: [3600, 7900, 9900] },
  193: { moves: 41, stars: [3100, 6800, 7900] },
  198: { moves: 44, stars: [4500, 10100, 12200] },
  203: { moves: 22, stars: [1800, 4000, 5500] },
  208: { moves: 45, stars: [6100, 13500, 16400] },
  213: { moves: 28, stars: [2700, 5900, 7100] },
  218: { moves: 38, stars: [3800, 8400, 10500] },
  223: { moves: 45, stars: [5600, 12500, 15500] },
  228: { moves: 32, stars: [3000, 6700, 8500] },
  233: { moves: 38, stars: [3300, 7300, 9600] },
  238: { moves: 42, stars: [10000, 11500, 12700] },
  243: { moves: 42, stars: [5200, 11700, 14100] },
  248: { moves: 43, stars: [4400, 9800, 11800] },
};
function bossLevel(lv: Level): Level {
  const zone = lv.zone;
  const area = Math.floor((lv.id - 1) / 5);
  // Keep the finale's most interesting goal: an obstacle first, then mud or a collect goal.
  const keep =
    lv.goals.find((g) => g.type === KEEP[lv.id]) ??
    lv.goals.find((g) => !['score', 'mud', 'collect', 'power'].includes(g.type)) ??
    lv.goals.find((g) => g.type !== 'score');
  let who = ZONE_BOSS[zone] ?? BOSS_ORDER[zone % BOSS_ORDER.length];
  for (let i = 0; keep && BOSS_CLASH[who] === keep.type && i < 4; i++) who = BOSS_ORDER[(BOSS_ORDER.indexOf(who) + 1) % BOSS_ORDER.length];
  const out: Level = { id: lv.id, zone, moves: lv.moves, kinds: lv.kinds, goals: [{ type: 'boss' }], stars: lv.stars };
  if (keep) {
    out.goals.push(keep);
    const layer = LAYER_OF[keep.type];
    if (layer) (out as unknown as Record<string, unknown>)[layer] = lv[layer];
    if (keep.type === 'junk') out.junk = lv.junk;
  }
  const used = usedCells(out);
  const at = BOSS_SPOTS.find(([r, c]) => [0, 1].every((dr) => [0, 1].every((dc) => !used.has((r + dr) * 8 + c + dc)))) ?? [1, 3];
  out.boss = { who, hp: Math.round(14 + area * 0.6), at, every: area < 4 ? 4 : 3 };
  // A layer that covers the whole board (L20's mud) has no free spot: clear it from under the boss.
  if (keep && LAYER_OF[keep.type]) {
    const layer = LAYER_OF[keep.type] as 'mud';
    out[layer] = out[layer]!.map((row, r) => [...row].map((ch, c) => (r - at[0] >= 0 && r - at[0] < 2 && c - at[1] >= 0 && c - at[1] < 2 ? '.' : ch)).join(''));
  }
  return out;
}

/** Shaped levels that played too hard (sim bot) stay square. */
const NO_SHAPE = new Set<number>([12, 148, 169, 228, 18, 38, 58, 88, 103, 138, 233, 238, 32, 47, 49, 52, 54, 62, 64, 77, 79, 124, 149, 179, 204, 207, 214, 227, 234, 247, 249]);

function shapedLevel(lv: Level): Level {
  if (NO_SHAPE.has(lv.id)) return lv;
  const used = usedCells(lv);
  // Leaves and burrs spread and junk has to reach the bottom, so those levels only get the roomier shapes.
  const roomy = lv.goals.some((g) => g.type === 'leaves' || g.type === 'burrs' || g.type === 'junk');
  const cells = (sh: string[]) => sh.join('').split('').filter((ch) => ch === '#').length;
  const start = (lv.id * 7) % SHAPE_ORDER.length;
  for (let i = 0; i < SHAPE_ORDER.length; i++) {
    const name = SHAPE_ORDER[(start + i) % SHAPE_ORDER.length];
    if (fits(SHAPES[name], used) && (!roomy || cells(SHAPES[name]) >= 52)) return { ...lv, shape: SHAPES[name] };
  }
  return lv;
}

// ───────────────────────────── Merge levels ─────────────────────────────
// One level in every area (from level 8) lets you merge as well as swap: tap a piece, then one just
// like it, and they become one bigger piece. Two big ones make a golden one; two golden ones make Micah.
export const isMergeId = (id: number) => id >= 8 && id % 5 === 3;
/** The first merge level, where the tip explains it. */
export const FIRST_MERGE = 8;
/** Merge levels that played too hard with a full merge goal on top (sim bot). */
const MERGE_LIGHT = new Set<number>([38, 63, 83, 98, 103, 128, 143, 148, 183, 188, 198, 208, 218, 223, 233, 243, 248]);
/** ...and the ones that were still too hard with that. */
const MERGE_LIGHTER = new Set<number>([223, 243, 248]);
function mergeLevel(lv: Level): Level {
  const area = Math.floor((lv.id - 1) / 5);
  const taken = new Set(lv.goals.flatMap((g) => (g.type === 'collect' ? [g.kind] : [])));
  // A kind the level doesn't also ask you to collect, so the two goals don't fight over it.
  let kind = (lv.id * 5) % lv.kinds;
  for (let i = 0; i < lv.kinds && taken.has(kind); i++) kind = (kind + 1) % lv.kinds;
  const goal: Goal = area < 6 ? { type: 'merge', kind, tier: 2, count: 4 } : area < 16 ? { type: 'merge', kind, tier: 3, count: 2 } : { type: 'merge', kind, tier: 3, count: 3 };
  let goals = [...lv.goals];
  // Levels that were already long: a smaller merge goal, in place of a score, collect or power goal.
  if (MERGE_LIGHT.has(lv.id) && goal.type === 'merge') {
    goal.count = Math.max(1, goal.count - (MERGE_LIGHTER.has(lv.id) ? 2 : 1));
    const drop = goals.findIndex((g) => g.type === 'score' || g.type === 'collect' || g.type === 'power');
    if (drop >= 0 && goals.length > 1) goals.splice(drop, 1);
  }
  // Three goals is plenty: the merge goal takes the place of a score or collect goal.
  if (goals.length >= 3) {
    const drop = goals.findIndex((g) => g.type === 'score') >= 0 ? goals.findIndex((g) => g.type === 'score') : goals.findIndex((g) => g.type === 'collect');
    if (drop >= 0) goals.splice(drop, 1);
  }
  // The first one just teaches merging.
  goals = lv.id === FIRST_MERGE ? [{ ...goal, count: 8 }] : [goal, ...goals];
  const out: Level = { ...lv, goals, merge: true };
  // Still more than three: the last board goal goes, and its layer with it.
  while (out.goals.length > 3) {
    const g = out.goals.pop()!;
    const layer = LAYER_OF[g.type];
    if (layer) delete out[layer];
    if (g.type === 'junk') delete out.junk;
  }
  return out;
}
// ───────────────────────────── More variety ─────────────────────────────
// Characters on the board (Yoshi to bring down, a squirrel thief), two-part boards and mid-level surprises.
/** Levels that teach something new keep to it: no characters or second board on top. */
const TEACHES = new Set<number>([21, 41, 46, 61, 81, 101, 106, 126, 141, 151]);
export const isYoshiId = (id: number) => id >= 12 && id % 10 === 2 && !TEACHES.has(id);
export const isThiefId = (id: number) => id >= 16 && id % 10 === 6 && !TEACHES.has(id);
export const isStagedId = (id: number) => id >= 24 && id % 10 === 4 && !TEACHES.has(id);
export const isSurpriseId = (id: number) => id >= 11 && (id % 10 === 1 || id % 10 === 9);
/** The first level of each, where a tip explains it. */
export const FIRST_YOSHI = 12, FIRST_THIEF = 16, FIRST_STAGED = 24, FIRST_SURPRISE = 11;

const LAYERS = ['mud', 'yarn', 'leaves', 'bubbles', 'boxes', 'burrs'] as const;
const areaOf = (id: number) => Math.floor((id - 1) / 5);

/** Keep at most three goals: a score goal goes first, then a collect goal, then the last one (with its layer). */
function trimGoals(out: Level, keep: Goal['type'][], max = 3): void {
  while (out.goals.length > max) {
    let i = out.goals.findIndex((g) => g.type === 'score');
    if (i < 0) i = out.goals.findIndex((g) => g.type === 'collect' && !keep.includes('collect'));
    if (i < 0) i = out.goals.map((g) => !keep.includes(g.type)).lastIndexOf(true);
    const [g] = out.goals.splice(i, 1);
    const layer = LAYER_OF[g.type];
    if (layer) delete out[layer];
    if (g.type === 'junk') delete out.junk;
  }
}

/** Yoshi levels that were easy even at 18 moves (sim bot): she comes down more times. */
const YOSHI_MORE: Record<number, number> = { 32: -1, 52: 4, 82: 5, 92: 4, 112: 2, 142: 1, 162: 6, 172: 6, 192: 4, 202: 1, 222: 1, 232: 1 };
/** Bring Yoshi down: she replaces any junk (both need the bottom row). */
function yoshiLevel(lv: Level): Level {
  const area = areaOf(lv.id);
  const count = (area < 20 ? 3 : 4) + (YOSHI_MORE[lv.id] ?? 0);
  const out: Level = { ...lv, goals: [{ type: 'yoshi', count }, ...lv.goals.filter((g) => g.type !== 'junk')], yoshi: 2 };
  delete out.junk;
  // Bringing Yoshi down takes a while, so she shares the level with one other goal.
  trimGoals(out, ['yoshi', 'merge'], 2);
  return out;
}

/** Thief levels that were easy even at 18 moves (sim bot): more squirrels. */
const THIEF_MORE: Record<number, number> = { 26: 3, 86: 2, 96: 2 };
/** The squirrel thief steals pieces you need, so the level always has a collect goal for her to steal from. */
function thiefLevel(lv: Level): Level {
  const area = areaOf(lv.id);
  const count = (area < 6 ? 3 : area < 20 ? 4 : 5) + (THIEF_MORE[lv.id] ?? 0);
  const goals = lv.goals.filter((g) => g.type !== 'score' || lv.goals.length === 1);
  if (!goals.some((g) => g.type === 'collect')) goals.push({ type: 'collect', kind: (lv.id * 3) % lv.kinds, count: 14 + Math.floor(area / 4) });
  const out: Level = { ...lv, goals: [{ type: 'thief', count }, ...goals.filter((g) => g.type !== 'score')] };
  trimGoals(out, ['thief', 'collect']);
  return out;
}

const shrink = (g: Goal, f: number): Goal =>
  g.type === 'collect' ? { ...g, count: Math.max(6, Math.round(g.count * f)) } : g.type === 'score' ? { ...g, target: Math.round((g.target * f) / 100) * 100 } : g.type === 'power' ? { ...g, count: Math.max(1, Math.round(g.count * f)) } : g;
const NOT_STAGED: Goal['type'][] = ['junk', 'yoshi', 'thief', 'boss', 'merge'];
/** Two-part levels whose part 2 played too hard (sim bot): extra moves for part 2. */
const STAGE_EXTRA: Record<number, number> = { 34: 12, 44: 6, 84: -12, 154: 6, 204: 4, 234: -8, 244: 16 };
/** ...and ones that were easy even at 18 moves: part 2 keeps two goals. */
const STAGE_FULL = new Set<number>([84, 184, 234]);
/** ...and ones whose part 1 was the hard part: part 1 keeps one goal. */
const STAGE_LIGHT = new Set<number>([34]);

/** Two-part level: part 1 is the level itself, a bit shorter; part 2 borrows the board of a nearby level. */
function stagedLevel(lv: Level): Level {
  if (lv.goals.some((g) => NOT_STAGED.includes(g.type))) return lv;
  let donor: Level | undefined;
  for (const d of [-2, -3, -1, -4, 2, 3]) {
    const cand = BASE_LEVELS[lv.id - 1 + d];
    if (cand && !cand.goals.some((g) => NOT_STAGED.includes(g.type)) && LAYERS.some((k) => cand[k])) { donor = cand; break; }
  }
  if (!donor) return lv;
  // Part 2 is a short, sharp board: one goal (its first obstacle, or a smaller collect goal).
  const goals2 = donor.goals.filter((g) => g.type !== 'score').map((g) => shrink(g, 0.6)).slice(0, STAGE_FULL.has(lv.id) ? 2 : 1);
  if (!goals2.length) return lv;
  const stage2: Stage = { goals: goals2, moves: Math.max(12, Math.round(donor.moves * 0.8)) + (STAGE_EXTRA[lv.id] ?? 0) };
  for (const k of LAYERS) if (donor[k]) (stage2 as unknown as Record<string, unknown>)[k] = donor[k];
  // A square part 1 gets a shaped part 2 (when one fits), so the new board looks new.
  if (!lv.shape) {
    const sh = shapedLevel({ ...donor, id: lv.id }).shape;
    if (sh) stage2.shape = sh;
  }
  // Part 1 keeps two goals at most: two boards' worth of goals is plenty.
  const out: Level = { ...lv, goals: lv.goals.map((g) => shrink(g, 0.6)), stage2 };
  trimGoals(out, [], STAGE_LIGHT.has(lv.id) ? 1 : 2);
  return out;
}

const SURPRISES: SurpriseKind[] = ['treats', 'bark', 'moves', 'micah'];
function surpriseFor(lv: Level): Surprise {
  const kind = lv.goals.some((g) => g.type === 'mud') && lv.id % 3 === 0 ? 'mud' : SURPRISES[lv.id % SURPRISES.length];
  return { at: Math.max(3, Math.round(lv.moves * 0.4)), kind };
}

/** Sim-tuned moves and stars for the levels above (wins over MERGE_TUNED and TUNED). */
const VARIETY_TUNED: Record<number, { moves: number; stars: [number, number, number]; hp?: number }> = {
  11: { moves: 23, stars: [2900, 6500, 7900] },
  12: { moves: 44, stars: [4300, 9600, 12000] },
  16: { moves: 30, stars: [5000, 11100, 16100] },
  19: { moves: 44, stars: [3100, 6800, 7900] },
  22: { moves: 21, stars: [1900, 4200, 5400] },
  24: { moves: 29, stars: [4000, 8900, 11100] },
  26: { moves: 18, stars: [2300, 5100, 6400] },
  29: { moves: 45, stars: [2400, 5300, 6000] },
  31: { moves: 21, stars: [2900, 6400, 7800] },
  32: { moves: 45, stars: [4700, 10500, 12500] },
  34: { moves: 36, stars: [6700, 14900, 17300] },
  36: { moves: 29, stars: [5100, 11300, 14700] },
  39: { moves: 43, stars: [7000, 7800, 8800] },
  42: { moves: 27, stars: [2300, 5100, 6100] },
  44: { moves: 45, stars: [5900, 13100, 15100] },
  49: { moves: 45, stars: [4500, 9900, 12500] },
  51: { moves: 33, stars: [3200, 7100, 8200] },
  52: { moves: 22, stars: [2900, 6400, 8200] },
  54: { moves: 45, stars: [6600, 14700, 17500] },
  56: { moves: 45, stars: [4100, 9200, 11300] },
  59: { moves: 35, stars: [4200, 9400, 11600] },
  62: { moves: 18, stars: [2000, 4500, 6300] },
  64: { moves: 34, stars: [4500, 10100, 12300] },
  66: { moves: 27, stars: [2800, 6200, 8200] },
  69: { moves: 33, stars: [7500, 8900, 9600] },
  71: { moves: 29, stars: [3200, 7000, 9200] },
  72: { moves: 26, stars: [2800, 6200, 8200] },
  74: { moves: 45, stars: [7400, 16400, 19800] },
  76: { moves: 20, stars: [2400, 5400, 6800] },
  79: { moves: 37, stars: [9000, 10800, 11900] },
  82: { moves: 25, stars: [2900, 6500, 7900] },
  84: { moves: 18, stars: [2700, 6000, 7600] },
  86: { moves: 22, stars: [2800, 6200, 7300] },
  89: { moves: 26, stars: [3200, 7000, 8400] },
  91: { moves: 25, stars: [3200, 7100, 8600] },
  92: { moves: 24, stars: [2800, 6100, 7500] },
  94: { moves: 19, stars: [4300, 9600, 11600] },
  96: { moves: 21, stars: [2600, 5900, 7000] },
  99: { moves: 27, stars: [3200, 7100, 8400] },
  102: { moves: 43, stars: [2700, 6000, 7400] },
  104: { moves: 30, stars: [4200, 9400, 11500] },
  109: { moves: 44, stars: [5900, 13000, 16000] },
  111: { moves: 21, stars: [3000, 6600, 8200] },
  112: { moves: 18, stars: [4000, 8900, 11200] },
  114: { moves: 31, stars: [5500, 12100, 16400] },
  116: { moves: 29, stars: [5400, 12000, 15500] },
  119: { moves: 22, stars: [4600, 10200, 14200] },
  121: { moves: 31, stars: [3400, 7500, 9200] },
  122: { moves: 29, stars: [2100, 4600, 5600] },
  124: { moves: 43, stars: [5600, 12400, 14800] },
  129: { moves: 35, stars: [3500, 7700, 9800] },
  131: { moves: 21, stars: [2900, 6400, 8000] },
  132: { moves: 24, stars: [1800, 3900, 4600] },
  134: { moves: 35, stars: [4300, 9500, 11300] },
  136: { moves: 20, stars: [2800, 6200, 7500] },
  139: { moves: 32, stars: [4900, 10800, 13700] },
  142: { moves: 18, stars: [2000, 4400, 5400] },
  144: { moves: 38, stars: [5100, 11300, 13900] },
  146: { moves: 21, stars: [2700, 6000, 7500] },
  149: { moves: 43, stars: [10000, 11100, 12200] },
  152: { moves: 18, stars: [1800, 4100, 5000] },
  154: { moves: 45, stars: [5300, 11800, 14200] },
  156: { moves: 30, stars: [3600, 8000, 9600] },
  159: { moves: 29, stars: [2700, 6000, 7600] },
  161: { moves: 28, stars: [3100, 6900, 8500] },
  162: { moves: 23, stars: [4600, 10300, 12700] },
  164: { moves: 36, stars: [5300, 11700, 13700] },
  166: { moves: 21, stars: [2700, 6100, 7400] },
  169: { moves: 31, stars: [2600, 5700, 8000] },
  171: { moves: 25, stars: [4800, 10700, 14400] },
  172: { moves: 24, stars: [4500, 10100, 13000] },
  174: { moves: 36, stars: [5000, 11200, 14100] },
  176: { moves: 30, stars: [3900, 8600, 10500] },
  179: { moves: 39, stars: [11000, 12200, 13300] },
  181: { moves: 45, stars: [4400, 9800, 12100] },
  182: { moves: 24, stars: [2500, 5600, 6900] },
  184: { moves: 26, stars: [5800, 13000, 15200] },
  186: { moves: 28, stars: [3400, 7700, 9000] },
  189: { moves: 34, stars: [4600, 10300, 12700] },
  191: { moves: 21, stars: [2700, 6000, 7500] },
  192: { moves: 25, stars: [3300, 7400, 9200] },
  194: { moves: 34, stars: [5000, 11100, 14900] },
  196: { moves: 22, stars: [2900, 6500, 8200] },
  199: { moves: 30, stars: [4700, 10500, 13500] },
  201: { moves: 29, stars: [3400, 7600, 9800] },
  202: { moves: 18, stars: [1800, 4000, 4900] },
  204: { moves: 45, stars: [5900, 13100, 14500] },
  206: { moves: 28, stars: [3500, 7900, 9700] },
  209: { moves: 35, stars: [3100, 6900, 9500] },
  211: { moves: 28, stars: [3100, 6900, 8800] },
  212: { moves: 18, stars: [1700, 3800, 4500] },
  214: { moves: 24, stars: [3200, 7200, 9500] },
  216: { moves: 32, stars: [3900, 8600, 10300] },
  219: { moves: 37, stars: [5100, 11300, 14000] },
  221: { moves: 25, stars: [3000, 6800, 8200] },
  222: { moves: 18, stars: [2000, 4400, 5500] },
  224: { moves: 20, stars: [3000, 6600, 7900] },
  226: { moves: 28, stars: [3400, 7500, 9500] },
  229: { moves: 40, stars: [4100, 9200, 10800] },
  231: { moves: 20, stars: [2600, 5700, 7200] },
  232: { moves: 20, stars: [2000, 4500, 5400] },
  234: { moves: 18, stars: [2700, 5900, 7400] },
  236: { moves: 30, stars: [4000, 8800, 10500] },
  239: { moves: 32, stars: [3000, 6600, 8000] },
  241: { moves: 32, stars: [6100, 13500, 16400] },
  242: { moves: 39, stars: [3300, 7300, 8200] },
  244: { moves: 45, stars: [7400, 16500, 19200] },
  246: { moves: 30, stars: [3800, 8400, 10200] },
  249: { moves: 39, stars: [3500, 7900, 10300] },
};

/** Which levels get a boss or a shape. */
export const isBossId = (id: number) => id % 5 === 0;
export const isShapedId = (id: number) => id > 10 && id % 5 >= 2;

export const LEVELS: Level[] = BASE_LEVELS.map((lv) => {
  let out = isBossId(lv.id) ? bossLevel(lv) : isShapedId(lv.id) ? shapedLevel(lv) : lv;
  if (isMergeId(lv.id)) out = mergeLevel(out);
  if (isYoshiId(lv.id)) out = yoshiLevel(out);
  else if (isThiefId(lv.id)) out = thiefLevel(out);
  else if (isStagedId(lv.id)) out = stagedLevel(out);
  const t = VARIETY_TUNED[lv.id] ?? MERGE_TUNED[lv.id] ?? TUNED[lv.id];
  if (t) {
    out.moves = t.moves;
    out.stars = t.stars;
    if (t.hp && out.boss) out.boss.hp = t.hp;
  }
  if (isSurpriseId(lv.id) && !out.boss) out.surprise = surpriseFor(out);
  return out;
});

/** Washes needed at one cell: 0, 1 for mud, 2 for deep mud. */
export function mudDepth(level: Level, r: number, c: number): number {
  const ch = level.mud?.[r]?.[c];
  return ch === 'M' ? 2 : ch === 'm' ? 1 : 0;
}

/** Total washes the level needs (deep mud counts twice). */
export function mudCount(level: Level): number {
  return (level.mud ?? []).join('').split('').reduce((n, ch) => n + (ch === 'M' ? 2 : ch === 'm' ? 1 : 0), 0);
}

export function leafCount(level: Level): number {
  return (level.leaves ?? []).join('').split('').filter((ch) => ch === 'l').length;
}

export function bubbleCount(level: Level): number {
  return (level.bubbles ?? []).join('').split('').filter((ch) => ch === 'b').length;
}

export function burrCount(level: Level): number {
  return (level.burrs ?? []).join('').split('').filter((ch) => ch === 'r').length;
}

/** Parcels on the board at the start (a taped parcel counts once). */
export function boxTotal(level: Level): number {
  return (level.boxes ?? []).join('').split('').filter((ch) => ch === 'x' || ch === 'X').length;
}

export function yarnCount(level: Level): number {
  return (level.yarn ?? []).join('').split('').filter((ch) => ch === 'y').length;
}
