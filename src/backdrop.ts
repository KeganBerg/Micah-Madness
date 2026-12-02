// The living scene behind a level: Micah's own world for the area you're playing in.
// Sky and weather fill the screen behind the board; a little landscape strip sits in the
// space under the item bar, where Micah runs back and forth chasing something, jumping
// over whatever is in her way.
//
// Built for older phones: every moving part is an HTML box animated with transform or
// opacity only (no filters, no shadows), so the browser can slide them on the GPU without
// repainting. The only SVG-internal animation is Micah's legs, a small area.
import { backdropProps, isGreen, mixHex, surfaceOf } from './scenery';

type Chase = 'butterfly' | 'ball' | 'crab' | 'squirrel' | 'yarn' | 'snowball' | 'frisbee' | 'balloon' | 'frog' | 'firefly' | 'leaf' | 'star' | 'bubble';
type Weather = 'snow' | 'rain' | 'confetti' | 'leaves' | 'stars' | '';
type Outfit = 'bandana' | 'cap' | 'lobster' | 'mud' | 'party' | 'scarf' | 'rosette' | 'raincoat' | 'nightcap' | '';

interface Look {
  sky: string;
  far: string;   // distant hills (or the sea at the beach)
  hill: string;  // nearer hills
  ground: string;
  path: string;  // the strip Micah runs along
  speck: [string, string]; // ground texture: dark, light
  sun: 'sun' | 'sunset' | 'moon' | '';
  cloud: string; // '' = no clouds
  weather: Weather;
  chase: Chase;
  outfit: Outfit;
  /** What sits on the horizon: rolling hills by default. */
  horizon?: 'sea' | 'mesa' | 'peaks' | 'reef' | 'city' | 'lake' | 'aurora' | 'wall' | 'canyon' | 'clouds' | 'craters' | 'swamp';
}

/** One look per area, in the order of ZONES in levels.ts. Skies are a shade deeper than the map's so the white cards stand out. */
export const LOOKS: Look[] = [
  { sky: '#8ccff2', far: '#a9dc9a', hill: '#6fb35f', ground: '#7db86a', path: '#dcbf8e', speck: ['#5f9c4f', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'butterfly', outfit: 'bandana' },
  { sky: '#f2bf86', far: '#a7cf8a', hill: '#4f914e', ground: '#5c9f5a', path: '#e6dfcf', speck: ['#3f7f40', '#7fbd78'], sun: 'sun', cloud: '#fff4e4', weather: '', chase: 'ball', outfit: 'cap' },
  { sky: '#7fcdee', far: '#2f8fe0', hill: '#58b4ec', ground: '#e9cf98', path: '#f6e6c0', speck: ['#cba762', '#fff6e0'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'crab', outfit: 'lobster' },
  { sky: '#a5c9ad', far: '#86b07f', hill: '#5e8a55', ground: '#9a7a5a', path: '#c9a679', speck: ['#6f8a3e', '#b49572'], sun: '', cloud: '#eef5ea', weather: '', chase: 'squirrel', outfit: 'mud' },
  { sky: '#b59ae6', far: '#cbb3f1', hill: '#9f84d6', ground: '#d99a8f', path: '#ffe9a8', speck: ['#ffe9a8', '#fff'], sun: '', cloud: '', weather: 'confetti', chase: 'yarn', outfit: 'party' },
  { sky: '#a6cfe8', far: '#e8f2f9', hill: '#cfe2ee', ground: '#e4eff6', path: '#ffffff', speck: ['#c4dae7', '#ffffff'], sun: '', cloud: '#f4f9fc', weather: 'snow', chase: 'snowball', outfit: 'scarf' },
  { sky: '#8fb4e8', far: '#b4d39f', hill: '#6aa35e', ground: '#7fa3d4', path: '#f4efe2', speck: ['#ffffff', '#9fbde6'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'frisbee', outfit: 'rosette' },
  { sky: '#f4adc4', far: '#ffd3e0', hill: '#ee9db5', ground: '#e7a3b8', path: '#fff3c4', speck: ['#fff3c4', '#fff'], sun: '', cloud: '#fff2f6', weather: 'confetti', chase: 'balloon', outfit: 'party' },
  { sky: '#8799ad', far: '#7d9286', hill: '#5f7a6a', ground: '#6f8a7a', path: '#b9a888', speck: ['#55705f', '#9fc3d6'], sun: '', cloud: '#c3ccd6', weather: 'rain', chase: 'frog', outfit: 'raincoat' },
  { sky: '#f0a46a', far: '#b9806a', hill: '#3a6e37', ground: '#4f8a4b', path: '#d2b98a', speck: ['#3a6e37', '#7a5233'], sun: 'sunset', cloud: '#ffd6b0', weather: '', chase: 'firefly', outfit: 'bandana' },
  { sky: '#f5c07a', far: '#e2a160', hill: '#c97a3a', ground: '#c9884a', path: '#f1d9a8', speck: ['#e07a1f', '#ffc12e'], sun: 'sun', cloud: '#fff1dc', weather: 'leaves', chase: 'leaf', outfit: 'scarf' },
  { sky: '#2e2b6a', far: '#3b3880', hill: '#46448e', ground: '#5b5a9e', path: '#8e8acb', speck: ['#ffffff', '#8e8acb'], sun: 'moon', cloud: '', weather: 'stars', chase: 'star', outfit: 'nightcap' },
  { sky: '#f7c99a', far: '#c9b48a', hill: '#8fae5e', ground: '#8fae5e', path: '#d8d2c4', speck: ['#e8892f', '#ffc12e'], sun: 'sun', cloud: '#fff1dc', weather: 'leaves', chase: 'leaf', outfit: 'bandana' },
  { sky: '#c9c0b0', far: '#a7a08c', hill: '#7d8f5a', ground: '#7d8f5a', path: '#c9bfa8', speck: ['#c96a1f', '#ffc12e'], sun: '', cloud: '#e8e2d6', weather: 'leaves', chase: 'squirrel', outfit: 'scarf' },
  { sky: '#f0b07a', far: '#c98a5a', hill: '#a7834e', ground: '#a7834e', path: '#e3d7bd', speck: ['#e8892f', '#d9541f'], sun: 'sunset', cloud: '#ffd6b0', weather: 'leaves', chase: 'ball', outfit: 'scarf' },
  { sky: '#e89a6a', far: '#b9806a', hill: '#9c6b45', ground: '#9c6b45', path: '#f1d9a8', speck: ['#ffc12e', '#d9541f'], sun: 'sunset', cloud: '#ffd6b0', weather: 'leaves', chase: 'leaf', outfit: 'bandana' },
  { sky: '#8fd2ea', far: '#bfe6c8', hill: '#7fc4b0', ground: '#8fc9c4', path: '#eaf6f4', speck: ['#ffffff', '#bfeaf7'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'bubble', outfit: 'lobster' },
  { sky: '#f6b97a', far: '#b9cf8a', hill: '#5f9f4e', ground: '#7fb35e', path: '#e6d6b8', speck: ['#5f9f4e', '#ffe9a8'], sun: 'sun', cloud: '#fff1dc', weather: '', chase: 'ball', outfit: 'bandana' },
  { sky: '#7fcdee', far: '#a9dc9a', hill: '#4fa55a', ground: '#5fae6a', path: '#dff2f8', speck: ['#3f8f4a', '#bfeaf7'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'frog', outfit: 'cap' },
  { sky: '#2a3366', far: '#38427a', hill: '#3f4c82', ground: '#4f5d8a', path: '#8f97c9', speck: ['#ffffff', '#8f97c9'], sun: 'moon', cloud: '', weather: 'stars', chase: 'firefly', outfit: 'nightcap' },
  // Levels 101-150
  { sky: '#8fc9ea', far: '#2f8fc4', hill: '#58b4ec', ground: '#8fb07a', path: '#ece3cc', speck: ['#6f9060', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'crab', outfit: 'raincoat', horizon: 'sea' },
  { sky: '#d6c9ad', far: '#b0a77e', hill: '#8f8a5e', ground: '#a39a6a', path: '#d9cfb4', speck: ['#7d7650', '#c9bf98'], sun: '', cloud: '#eee6d6', weather: '', chase: 'squirrel', outfit: 'bandana' },
  { sky: '#ffbf70', far: '#c8572a', hill: '#d6844a', ground: '#e0a05a', path: '#f6dfb4', speck: ['#c8803c', '#f6dfb4'], sun: 'sun', cloud: '', weather: '', chase: 'ball', outfit: 'cap', horizon: 'mesa' },
  { sky: '#9fd6f5', far: '#b9db8a', hill: '#7fb04a', ground: '#9cc35a', path: '#e3c993', speck: ['#6f9a3a', '#ffd23f'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'butterfly', outfit: 'bandana' },
  { sky: '#12466a', far: '#1b5a80', hill: '#2f8f5a', ground: '#1f557a', path: '#e9d6a6', speck: ['#7fd0ec', '#2f6f96'], sun: '', cloud: '', weather: '', chase: 'bubble', outfit: 'lobster', horizon: 'reef' },
  { sky: '#b9cadb', far: '#8a95a6', hill: '#a5aab3', ground: '#b8bcc4', path: '#e8e9ec', speck: ['#9a9fa8', '#d4d7dc'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'ball', outfit: 'cap', horizon: 'city' },
  { sky: '#ffd0e0', far: '#ffc0d6', hill: '#9cc37d', ground: '#a9cf8a', path: '#f6e9e0', speck: ['#86b06a', '#ffc0d6'], sun: 'sun', cloud: '#fff2f6', weather: '', chase: 'butterfly', outfit: 'bandana' },
  { sky: '#7fbde6', far: '#7b8794', hill: '#738e5f', ground: '#7f9a6a', path: '#cfc6b2', speck: ['#5f7a4f', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'squirrel', outfit: 'scarf', horizon: 'peaks' },
  { sky: '#ffd88a', far: '#e8a3b8', hill: '#cfb76d', ground: '#d9c27a', path: '#fff3d6', speck: ['#c4a54a', '#e8352f'], sun: 'sun', cloud: '#fff4e4', weather: 'confetti', chase: 'balloon', outfit: 'rosette' },
  { sky: '#e8907a', far: '#3a6f8f', hill: '#2f5a46', ground: '#4f7a62', path: '#d9c4a8', speck: ['#3a6a50', '#f2b8a8'], sun: 'sunset', cloud: '#ffc8b0', weather: '', chase: 'firefly', outfit: 'scarf', horizon: 'lake' },
  // Levels 151-200
  { sky: '#9fd6f5', far: '#d9c24a', hill: '#8fa53a', ground: '#a7b84a', path: '#e9d9a6', speck: ['#7f9a3a', '#ffc12e'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'butterfly', outfit: 'cap' },
  { sky: '#cfeadf', far: '#9fd3b4', hill: '#3f8a5a', ground: '#3f8a5a', path: '#c9a66b', speck: ['#2f6a45', '#bfeaf7'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'butterfly', outfit: 'bandana' },
  { sky: '#ffcf8a', far: '#a8462a', hill: '#3f8fc4', ground: '#b5653a', path: '#f0c89a', speck: ['#8a4a2a', '#e0a06a'], sun: 'sun', cloud: '', weather: '', chase: 'ball', outfit: 'raincoat', horizon: 'canyon' },
  { sky: '#14213f', far: '#2a3d5a', hill: '#4f6a85', ground: '#5f7d99', path: '#dcebf5', speck: ['#ffffff', '#9fd8ec'], sun: 'moon', cloud: '', weather: 'snow', chase: 'snowball', outfit: 'scarf', horizon: 'aurora' },
  { sky: '#f6e3c8', far: '#e8c9a0', hill: '#c9b28a', ground: '#e8d6c0', path: '#fff4e6', speck: ['#d9c2a6', '#ffffff'], sun: '', cloud: '', weather: '', chase: 'ball', outfit: 'party', horizon: 'wall' },
  { sky: '#e2dbcf', far: '#cfc6b8', hill: '#a3201c', ground: '#cfc6b8', path: '#a3201c', speck: ['#bdb4a4', '#ffffff'], sun: '', cloud: '', weather: '', chase: 'ball', outfit: 'rosette', horizon: 'wall' },
  { sky: '#a9d3ee', far: '#8a95a6', hill: '#d9a03a', ground: '#b08a5a', path: '#d9c4a0', speck: ['#6b4529', '#d9c4a0'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'ball', outfit: 'cap', horizon: 'city' },
  { sky: '#c9d6e3', far: '#6f7782', hill: '#5d6f7c', ground: '#8f97a3', path: '#d9dde2', speck: ['#7a828d', '#ffc12e'], sun: '', cloud: '#eef2f6', weather: 'rain', chase: 'ball', outfit: 'raincoat', horizon: 'city' },
  { sky: '#7fd0f5', far: '#a9e08a', hill: '#5fb34a', ground: '#6fbf5a', path: '#f2ead0', speck: ['#4f9a3f', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'balloon', outfit: 'bandana' },
  { sky: '#1a1640', far: '#2a2458', hill: '#33295e', ground: '#3a2f6a', path: '#9f93d6', speck: ['#ffffff', '#2f2558'], sun: 'moon', cloud: '', weather: 'confetti', chase: 'star', outfit: 'party' },  // Levels 201-250
  { sky: '#8fc9f2', far: '#ffffff', hill: '#e8f2fa', ground: '#e8f2fa', path: '#ffffff', speck: ['#cfe2f1', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'balloon', outfit: 'cap', horizon: 'clouds' },
  { sky: '#0f1030', far: '#6f6d80', hill: '#8f8d9e', ground: '#9a98a8', path: '#c9c7d6', speck: ['#7a7888', '#c9c7d6'], sun: '', cloud: '', weather: 'stars', chase: 'star', outfit: 'nightcap', horizon: 'craters' },
  { sky: '#d6c4f5', far: '#a58fd6', hill: '#8462c4', ground: '#8f7cc4', path: '#efe6d0', speck: ['#6a56a8', '#d9c9ff'], sun: 'sunset', cloud: '#f2e8ff', weather: '', chase: 'butterfly', outfit: 'bandana' },
  { sky: '#a9bf98', far: '#5f7a4a', hill: '#3f5a32', ground: '#4f6a3e', path: '#a7845a', speck: ['#3f5a32', '#7fae5a'], sun: '', cloud: '#d6e0cc', weather: '', chase: 'frog', outfit: 'raincoat', horizon: 'swamp' },
  { sky: '#9fd2ee', far: '#2f7fb4', hill: '#7a5a3a', ground: '#9a7a5a', path: '#d9c4a0', speck: ['#7a5a3a', '#c9a066'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'crab', outfit: 'lobster', horizon: 'sea' },
  { sky: '#ffd49a', far: '#9cc35a', hill: '#5f8f3a', ground: '#7fae4e', path: '#e3c993', speck: ['#5f8f3a', '#e8352f'], sun: 'sun', cloud: '#fff1dc', weather: 'leaves', chase: 'ball', outfit: 'scarf' },
  { sky: '#e8c4b0', far: '#7a7f6a', hill: '#c8321f', ground: '#8a8f7a', path: '#d9cdb8', speck: ['#6f7466', '#e85a2f'], sun: '', cloud: '#f4e8e0', weather: 'leaves', chase: 'leaf', outfit: 'scarf', horizon: 'peaks' },
  { sky: '#9fdcff', far: '#5fcf7a', hill: '#36b250', ground: '#3fbf5a', path: '#f2ead0', speck: ['#2f9f48', '#ffffff'], sun: 'sun', cloud: '#ffffff', weather: '', chase: 'ball', outfit: 'cap' },
  { sky: '#2a2448', far: '#5a4a78', hill: '#8a5a3a', ground: '#c99a7a', path: '#f2dcc4', speck: ['#b38668', '#e8c0a0'], sun: 'moon', cloud: '', weather: '', chase: 'yarn', outfit: 'nightcap', horizon: 'wall' },
  { sky: '#ffb877', far: '#a9dc9a', hill: '#6fb35f', ground: '#7db86a', path: '#dcbf8e', speck: ['#5f9c4f', '#ffc12e'], sun: 'sunset', cloud: '#ffd6b0', weather: 'confetti', chase: 'butterfly', outfit: 'party' },
];

// ───────────────────────────── Micah, side on ─────────────────────────────

const FUR = '#22252b';
const FUR_FAR = '#15171b';
const MUZZLE = '#8c9198';

/** Outfit layers: drawn under the body (capes, tails), on the body, and on the head. */
function outfit(o: Outfit): { body?: string; over: string; head: string } {
  switch (o) {
    case 'bandana':
      return { over: `<path d="M62 28 L76 30 L70 42 Z" fill="#e8352f"/><circle cx="69" cy="33" r="1.2" fill="#fff"/>`, head: '' };
    case 'cap':
      return { over: '', head: `<path d="M64 12 Q76 -4 90 10 Z" fill="#f08a24"/><path d="M86 9 Q96 8 101 12 L88 13 Z" fill="#d9731a"/><circle cx="77" cy="2" r="2" fill="#d9731a"/>` };
    case 'lobster':
      return {
        body: '#e8352f',
        over: `<path d="M30 30 Q34 44 30 48 M40 26 Q44 42 40 50 M50 26 Q54 42 50 50" stroke="#b8241f" stroke-width="2" fill="none"/>`,
        head: `<path d="M62 20 Q62 2 78 2 Q90 3 92 12 Q80 8 70 16 Z" fill="#e8352f"/>
          <path d="M74 4 Q76 -10 90 -14 M80 5 Q86 -6 98 -6" stroke="#b8241f" stroke-width="2" fill="none" stroke-linecap="round"/>
          <circle cx="76" cy="3" r="2.4" fill="#fff"/><circle cx="76.6" cy="3" r="1.2" fill="#1b1b1b"/>`,
      };
    case 'mud':
      return { over: `<ellipse cx="34" cy="44" rx="5" ry="3" fill="#7a5233"/><ellipse cx="54" cy="46" rx="4" ry="2.5" fill="#7a5233"/><circle cx="44" cy="30" r="2" fill="#7a5233"/>`, head: `<circle cx="70" cy="12" r="1.8" fill="#7a5233"/>` };
    case 'party':
      return { over: '', head: `<path d="M66 8 L74 -16 L84 6 Z" fill="#2f8fe0"/><path d="M68.5 1 L80 -2 M71 -6 L78 -8" stroke="#ffc12e" stroke-width="2.4"/><circle cx="74" cy="-16" r="3" fill="#ffc12e"/>` };
    case 'scarf':
      return { over: `<path d="M60 26 Q70 34 80 28 L80 34 Q70 40 60 32 Z" fill="#e8352f"/><g class="bd-flap"><path d="M64 32 L52 40 L55 44 L66 36 Z" fill="#e8352f"/><path d="M53 41 l-2 3 M56 43 l-2 3" stroke="#e8352f" stroke-width="1.4"/></g>`, head: '' };
    case 'rosette':
      return { over: `<circle cx="70" cy="36" r="5.5" fill="#2f8fe0"/><circle cx="70" cy="36" r="2.6" fill="#ffc12e"/><path d="M68 40 L66 48 M72 40 L74 48" stroke="#2f8fe0" stroke-width="2.4"/>`, head: '' };
    case 'raincoat':
      return {
        body: '#ffc12e',
        over: `<path d="M30 26 V48 M48 24 V50" stroke="#e0a21a" stroke-width="1.5"/>`,
        head: `<path d="M62 22 Q60 2 78 2 Q92 3 92 14 Q82 6 70 18 Z" fill="#ffc12e"/><path d="M90 12 Q96 14 98 18" stroke="#e0a21a" stroke-width="2" fill="none"/>`,
      };
    case 'nightcap':
      return { over: '', head: `<path d="M64 12 Q74 -6 88 8 Z" fill="#2f8fe0"/><path d="M66 8 Q58 -6 50 -2 L52 2 Q60 0 66 12 Z" fill="#2f8fe0"/><circle cx="50" cy="0" r="3.4" fill="#fff"/><path d="M64 12 Q76 6 88 8" stroke="#fff" stroke-width="3" fill="none"/>` };
    default:
      return { over: '', head: '' };
  }
}

/** Micah galloping to the right, feet on y=64. Legs swing from the hip and shoulder. */
export function runnerSVG(o: Outfit): string {
  const fit = outfit(o);
  const body = fit.body ?? FUR;
  const leg = (x: number, y: number, cls: string, fill: string) =>
    `<g transform="translate(${x} ${y})"><g class="bd-leg ${cls}"><rect x="-4" y="-2" width="8.5" height="24" rx="4.2" fill="${fill}"/><ellipse cx="0.5" cy="21" rx="5" ry="3" fill="${fill}"/></g></g>`;
  return `<svg class="bd-runner" viewBox="-6 -22 112 90" width="84" height="68" aria-hidden="true">
    <g class="bd-bob">
      <g transform="translate(22 30)"><g class="bd-tail"><path d="M0 0 Q-10 -6 -14 -18" stroke="${body}" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>
      ${leg(28, 40, 'b2', FUR_FAR)}${leg(64, 40, 'f2', FUR_FAR)}
      <ellipse cx="46" cy="36" rx="27" ry="14" fill="${body}"/>
      ${fit.over}
      ${leg(32, 40, 'b1', FUR)}${leg(68, 40, 'f1', FUR)}
      <g class="bd-head">
        <circle cx="76" cy="18" r="14" fill="${FUR}"/>
        <ellipse cx="90" cy="24" rx="11" ry="7.5" fill="${MUZZLE}"/>
        <ellipse cx="100" cy="21" rx="3.6" ry="3" fill="#111"/>
        <path d="M88 30 Q90 40 95 38 Q96 33 94 30 Z" fill="#ff8fa3"/>
        <circle cx="81" cy="13" r="3" fill="#fff"/><circle cx="82" cy="13" r="1.9" fill="#111"/><circle cx="82.6" cy="12.3" r=".6" fill="#fff"/>
        <g transform="translate(70 8)"><g class="bd-ear"><path d="M0 0 C-8 0 -12 12 -8 20 C-4 21 0 14 3 4 Z" fill="${FUR}" stroke="${FUR_FAR}" stroke-width="1.4"/></g></g>
        ${fit.head}
      </g>
    </g>
  </svg>`;
}

// ───────────────────────────── what she chases ─────────────────────────────

const CHASE: Record<Chase, { svg: string; move: 'hop' | 'flutter' | 'roll' | 'tumble' | 'scuttle' | 'glide'; air: boolean; trail?: string }> = {
  butterfly: { move: 'flutter', air: true, svg: `<g class="bd-wings"><ellipse cx="-5" cy="-3" rx="5" ry="6.5" fill="#ffc12e"/><ellipse cx="5" cy="-3" rx="5" ry="6.5" fill="#ffc12e"/><ellipse cx="-4" cy="4" rx="3.6" ry="3.6" fill="#ff8fb1"/><ellipse cx="4" cy="4" rx="3.6" ry="3.6" fill="#ff8fb1"/></g><rect x="-1" y="-7" width="2" height="13" rx="1" fill="#2b2b2b"/>` },
  ball: { move: 'hop', air: false, svg: `<circle r="8" fill="#cde33b" stroke="#87981c" stroke-width="1.5"/><path d="M-5.5 -5.5 Q-1.5 0 -5.5 5.5 M5.5 -5.5 Q1.5 0 5.5 5.5" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/>` },
  crab: { move: 'scuttle', air: false, svg: `<path d="M-9 2 l-5 4 M-8 4 l-4 5 M9 2 l5 4 M8 4 l4 5" stroke="#c42a25" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#e8352f"/><path d="M-9 -3 Q-16 -8 -12 -13 M9 -3 Q16 -8 12 -13" stroke="#e8352f" stroke-width="2.6" fill="none"/><circle cx="-12" cy="-13" r="3.2" fill="#e8352f"/><circle cx="12" cy="-13" r="3.2" fill="#e8352f"/><circle cx="-3" cy="-6" r="1.8" fill="#fff"/><circle cx="3" cy="-6" r="1.8" fill="#fff"/><circle cx="-3" cy="-6" r=".9" fill="#111"/><circle cx="3" cy="-6" r=".9" fill="#111"/>` },
  squirrel: { move: 'hop', air: false, svg: `<path d="M-6 2 Q-18 -2 -14 -14 Q-8 -20 -4 -12 Q-8 -6 -2 -2 Z" fill="#a8622f"/><ellipse cx="2" cy="1" rx="7" ry="5.5" fill="#c9773a"/><circle cx="8" cy="-4" r="4.2" fill="#c9773a"/><path d="M6 -8 l1 -3 l2 3 Z" fill="#c9773a"/><circle cx="9.5" cy="-5" r="1" fill="#111"/><circle cx="12" cy="-3.5" r=".9" fill="#5b3a1c"/>` },
  yarn: { move: 'roll', air: false, trail: '#8e5bd6', svg: `<circle r="8" fill="#8e5bd6"/><path d="M-6 -5 Q0 0 -6 5 M-2 -8 Q5 0 -2 8 M3 -7 Q8 0 3 7 M-8 0 Q0 -3 8 0" stroke="#6a3fb0" stroke-width="1.3" fill="none"/>` },
  snowball: { move: 'roll', air: false, svg: `<circle r="8" fill="#fff" stroke="#c7dbe8" stroke-width="1.5"/><circle cx="-2.5" cy="-2.5" r="1.4" fill="#dbe9f2"/><circle cx="3" cy="2" r="1.8" fill="#dbe9f2"/>` },
  frisbee: { move: 'glide', air: true, svg: `<ellipse rx="11" ry="4" fill="#e8352f"/><ellipse rx="6.5" ry="2.1" fill="#fff" opacity=".4"/>` },
  balloon: { move: 'flutter', air: true, svg: `<path d="M0 10 Q-4 18 0 26" stroke="#fff" stroke-width="1.2" fill="none"/><ellipse cx="0" cy="-2" rx="9" ry="11" fill="#e8352f"/><path d="M-1.6 9 L1.6 9 L0 7 Z" fill="#e8352f"/><ellipse cx="-3" cy="-6" rx="2.4" ry="3.6" fill="#fff" opacity=".45"/>` },
  frog: { move: 'hop', air: false, svg: `<ellipse cx="0" cy="1" rx="9" ry="6" fill="#5fae4f"/><path d="M-9 4 Q-13 6 -9 7 M9 4 Q13 6 9 7" stroke="#4a9440" stroke-width="2.4" fill="none"/><circle cx="-4" cy="-5" r="3.4" fill="#5fae4f"/><circle cx="4" cy="-5" r="3.4" fill="#5fae4f"/><circle cx="-4" cy="-5.5" r="1.4" fill="#111"/><circle cx="4" cy="-5.5" r="1.4" fill="#111"/><path d="M-3 2 Q0 4 3 2" stroke="#2f6a2a" stroke-width="1" fill="none"/>` },
  firefly: { move: 'flutter', air: true, svg: `<circle r="10" fill="#fff3a0" opacity=".35" class="bd-glow"/><circle r="4.5" fill="#ffe14d"/><ellipse cx="-3" cy="-4" rx="3" ry="2" fill="#fff" opacity=".7"/>` },
  leaf: { move: 'tumble', air: true, svg: `<path d="M-9 0 Q-2 -9 9 0 Q-2 9 -9 0 Z" fill="#e8892f"/><path d="M-9 0 H9" stroke="#b85a1a" stroke-width="1.2"/>` },
  bubble: { move: 'flutter', air: true, svg: `<circle r="8" fill="#d8f4ff" fill-opacity=".35" stroke="#7fd0ec" stroke-width="1.6"/><path d="M-4.5 -2.5 Q-3.5 -5.5 -0.5 -6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="12" cy="-8" r="3.5" fill="#d8f4ff" fill-opacity=".35" stroke="#7fd0ec" stroke-width="1"/>` },
  star: { move: 'glide', air: true, trail: '#fff3a0', svg: `<path d="M0 -9 L2.6 -2.8 L9 -2.6 L4 1.6 L5.6 8 L0 4.4 L-5.6 8 L-4 1.6 L-9 -2.6 L-2.6 -2.8 Z" fill="#ffe14d"/>` },
};

function chaseSVG(c: Chase): string {
  const t = CHASE[c];
  // A thread of yarn or a star's tail trails behind it (to the left, since it runs right).
  const trail = !t.trail ? '' : c === 'star'
    ? `<path d="M-6 -2 L-34 -8 L-6 3 Z" fill="${t.trail}" opacity=".7"/>`
    : `<path d="M-6 5 Q-20 9 -30 6 T-52 8" stroke="${t.trail}" stroke-width="1.6" fill="none"/>`;
  return `<span class="bd-chase-art mv-${t.move}">${trail ? `<svg class="bd-trail" viewBox="-56 -14 70 28" width="70" height="28" aria-hidden="true">${trail}</svg>` : ''}<svg class="bd-thing" viewBox="-14 -14 28 28" width="28" height="28" aria-hidden="true" style="overflow:visible">${t.svg}</svg></span>`;
}

// ───────────────────────────── sky and weather ─────────────────────────────

/** A 120px tile as a CSS url(), safe inside a double-quoted style attribute. */
const enc = (s: string, size = 120, height = size) =>
  `url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${height}'>${s}</svg>`)}&quot;)`;

/** Speckles on the ground below the path, in the ground's own darker and lighter shades. */
const groundTile = (dark: string, light: string) =>
  enc(`<path d='M8 14 q1 -5 -1 -7 M12 14 q0 -6 1.5 -8' stroke='${dark}' stroke-width='1.6' fill='none' stroke-linecap='round'/><circle cx='40' cy='32' r='1.6' fill='${light}'/><path d='M50 52 q1 -5 -1 -7 M54 52 q0 -6 1.5 -8' stroke='${dark}' stroke-width='1.6' fill='none' stroke-linecap='round'/><circle cx='20' cy='50' r='1.3' fill='${dark}'/>`, 64);

function weatherTile(w: Weather): string {
  // Fixed positions so every visit looks the same; each tile is 120px and repeats seamlessly.
  const spots = [[12, 8], [70, 20], [40, 46], [100, 58], [18, 78], [80, 94], [54, 108], [104, 4], [6, 40], [62, 70]];
  switch (w) {
    case 'snow':
      return enc(spots.map(([x, y], i) => `<circle cx='${x}' cy='${y}' r='${1.4 + (i % 3) * 0.8}' fill='#fff' opacity='.9'/>`).join(''));
    case 'rain':
      return enc(spots.map(([x, y]) => `<path d='M${x} ${y} l-2 9' stroke='#e3edf5' stroke-width='1.4' stroke-linecap='round' opacity='.75'/>`).join(''));
    case 'confetti': {
      const c = ['#e8352f', '#ffc12e', '#2f8fe0', '#23925a', '#fff', '#8e5bd6'];
      return enc(spots.map(([x, y], i) => `<rect x='${x}' y='${y}' width='6' height='2.6' rx='1' fill='${c[i % c.length]}' transform='rotate(${(i * 47) % 180} ${x} ${y})'/>`).join(''));
    }
    case 'leaves': {
      const c = ['#e8892f', '#d9541f', '#ffc12e', '#b8401a'];
      return enc(spots.slice(0, 6).map(([x, y], i) => `<path d='M${x - 5} ${y} q4 -5 10 0 q-6 5 -10 0z' fill='${c[i % c.length]}' transform='rotate(${(i * 61) % 180} ${x} ${y})'/>`).join(''));
    }
    case 'stars':
      return enc(spots.map(([x, y], i) => `<circle cx='${x}' cy='${y}' r='${0.8 + (i % 3) * 0.5}' fill='#fff' opacity='${0.5 + (i % 2) * 0.4}'/>`).join(''));
    default:
      return '';
  }
}

const cloud = (c: string) =>
  `<svg viewBox="0 0 90 40" width="90" height="40" aria-hidden="true"><path d="M14 36 Q0 36 2 26 Q4 16 16 18 Q20 4 36 6 Q48 0 58 10 Q72 6 76 18 Q90 18 88 28 Q86 36 74 36 Z" fill="${c}"/></svg>`;

function sky(look: Look): string {
  let s = '';
  if (look.sun === 'sun') s += `<span class="bd-sun"><span class="bd-rays"></span></span>`;
  if (look.sun === 'sunset') s += `<span class="bd-sun bd-sunset"></span>`;
  if (look.sun === 'moon') s += `<span class="bd-sun bd-moon"></span>`;
  if (look.cloud) {
    // Each cloud rides a full-width track so it can drift across any screen width.
    s += [0, 1, 2].map((i) => `<div class="bd-cloud c${i}">${cloud(look.cloud)}</div>`).join('');
  }
  const tile = weatherTile(look.weather);
  if (tile) s += `<div class="bd-weather bd-${look.weather}" style="background-image:${tile}"></div>`;
  if (look.weather === 'stars') s += `<div class="bd-weather bd-twinkle" style="background-image:${tile};background-position:60px 60px"></div>`;
  return s;
}

function hills(look: Look, zone: number): string {
  const h = look.horizon;
  if (h === 'mesa') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V40 H30 L40 18 H96 L104 40 H190 L198 26 H232 L240 40 H300 L310 12 H372 L380 40 H400 V60 Z" fill="${look.far}"/><path d="M0 46 Q100 36 200 44 T400 42 V60 H0 Z" fill="${look.hill}"/></svg>`;
  if (h === 'peaks') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V40 L50 8 L90 36 L140 2 L200 38 L250 14 L300 34 L350 4 L400 30 V60 Z" fill="${look.far}"/><path d="M40 14.5 L50 8 L60 14 L54 13 L50 16 Z M130 8.5 L140 2 L152 9.5 L145 8 L140 12 Z M340 10.5 L350 4 L360 10 L354 9 L350 12 Z" fill="#fff"/><path d="M0 46 Q70 30 150 44 T300 40 T400 42 V60 H0 Z" fill="${look.hill}"/>${ridgeTrees(look, 'peaks')}</svg>`;
  if (h === 'reef') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V36 Q30 28 60 38 T140 34 T240 38 T330 32 T400 36 V60 Z" fill="${look.far}"/><path d="M30 60 V40 Q26 30 32 22 M70 60 V44 Q76 32 70 24 M180 60 V42 Q174 30 182 20 M300 60 V40 Q306 28 300 18 M360 60 V44 Q356 34 362 28" stroke="${look.hill}" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  if (h === 'city') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V34 H24 V20 H50 V30 H70 V14 H96 V36 H120 V24 H150 V40 H176 V18 H206 V30 H230 V10 H252 V32 H280 V22 H310 V38 H330 V16 H360 V30 H400 V60 Z" fill="${look.far}"/><path d="M0 48 H400 V60 H0 Z" fill="${look.hill}"/></svg>`;
  if (h === 'clouds') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V34 Q20 18 44 30 Q60 12 86 28 Q110 14 130 30 Q156 16 180 30 Q204 10 232 28 Q256 16 280 30 Q304 14 330 28 Q356 12 380 30 Q392 24 400 28 V60 Z" fill="${look.far}"/><path d="M0 60 V46 Q40 36 80 46 T160 44 T240 46 T320 42 T400 46 V60 Z" fill="${look.hill}"/></svg>`;
  if (h === 'craters') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true" style="overflow:visible"><circle cx="330" cy="-10" r="16" fill="#2f8fe0"/><path d="M322 -18 Q330 -16 328 -10 Q322 -8 320 -12 Z M334 -6 Q340 -8 339 -2 Q334 0 333 -3 Z" fill="#4fae5a"/><path d="M0 60 V36 Q60 26 120 34 T240 30 T400 34 V60 Z" fill="${look.far}"/><ellipse cx="80" cy="44" rx="26" ry="5" fill="#0002"/><ellipse cx="260" cy="42" rx="34" ry="6" fill="#0002"/><path d="M0 60 V48 Q100 42 200 48 T400 46 V60 Z" fill="${look.hill}"/></svg>`;
  if (h === 'swamp') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">${[20, 90, 170, 250, 330, 390].map((x, i) => `<path d="M${x - 3} 60 V${20 + (i % 3) * 4} H${x + 3} V60 Z" fill="${look.hill}"/><ellipse cx="${x}" cy="${18 + (i % 3) * 4}" rx="22" ry="9" fill="${look.far}"/>`).join('')}<rect x="0" y="46" width="400" height="14" fill="#3f5a3a"/></svg>`;
  if (h === 'canyon') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 V6 H40 V16 H70 V28 H110 V40 H290 V28 H330 V14 H360 V4 H400 V60 Z" fill="${look.far}"/><path d="M0 18 H40 M0 30 H70 M330 26 H400 M360 14 H400" stroke="#0002" stroke-width="2"/><path d="M110 48 Q200 40 290 48 V60 H110 Z" fill="${look.hill}"/><path d="M130 52 q15 -3 30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/></svg>`;
  if (h === 'aurora') return `<svg class="bd-hills bd-aurora" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true" style="overflow:visible"><path d="M0 -30 Q60 -60 120 -36 T240 -40 T400 -34" stroke="#5fe0a8" stroke-width="14" fill="none" opacity=".45" stroke-linecap="round"/><path d="M0 -16 Q80 -44 170 -22 T320 -30 T400 -18" stroke="#b38df0" stroke-width="10" fill="none" opacity=".4" stroke-linecap="round"/><path d="M0 60 V40 L50 12 L90 36 L140 6 L200 38 L250 18 L300 34 L350 8 L400 30 V60 Z" fill="${look.far}"/><path d="M40 18 L50 12 L60 18 L50 20 Z M130 12 L140 6 L152 13 L140 15 Z M340 14 L350 8 L360 14 L350 16 Z" fill="#fff"/><path d="M0 46 Q70 32 150 44 T300 40 T400 42 V60 H0 Z" fill="${look.hill}"/></svg>`;
  // Indoors: a wall with tall windows and a skirting board.
  if (h === 'wall') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="400" height="60" fill="${look.far}"/>${[30, 130, 230, 330].map((x) => `<rect x="${x}" y="8" width="40" height="34" rx="3" fill="#bfe3f5" stroke="#fff" stroke-width="3"/><path d="M${x + 20} 8 V42 M${x} 25 H${x + 40}" stroke="#fff" stroke-width="2"/>`).join('')}<rect x="0" y="50" width="400" height="10" fill="${look.hill}"/></svg>`;
  // The beach, the clifftop and the lake get water on the horizon instead of distant hills.
  if (h === 'sea' || h === 'lake') return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="22" width="400" height="40" fill="${look.far}"/><path d="M0 24 q12 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${h === 'lake' ? `<path d="M0 30 Q40 12 90 24 T200 20 T300 26 T400 22 V30 H0 Z" fill="${look.hill}"/>` : ''}</svg>`;
  // The beach gets the sea on the horizon instead of distant hills.
  const far = zone === 2
    ? `<rect x="0" y="22" width="400" height="40" fill="${look.far}"/><path d="M0 24 q12 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>`
    : `<path d="M0 30 Q50 6 110 24 T230 18 T340 22 T400 16 V60 H0 Z" fill="${look.far}"/>`;
  const near = zone === 2 ? '' : `<path d="M0 44 Q70 22 150 40 T300 34 T400 38 V60 H0 Z" fill="${look.hill}"/>${ridgeTrees(look, 'hills')}`;
  return `<svg class="bd-hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">${far}${near}</svg>`;
}


// ───────────────────────────── depth and detail ─────────────────────────────

const rgb = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lum = (c: string) => { const [r, g, bl] = rgb(c); return (0.299 * r + 0.587 * g + 0.114 * bl) / 255; };
const isNight = (look: Look) => look.sun === 'moon' || lum(look.sky) < 0.3;

/** The sky pales toward the horizon by day and glows a little at night, so it reads as distance, not a flat wall. */
export function horizonColour(look: Look): string {
  return isNight(look) ? mixHex(look.sky, look.far, 0.4) : mixHex(look.sky, '#ffffff', 0.38);
}

/** y on a chain of quadratic curves (T segments reflect the last control point), for planting trees on a ridge. */
function ridgeY(start: [number, number], segs: [number, number][], firstCtl: [number, number], x: number): number {
  let p0 = start, c = firstCtl;
  for (const p1 of segs) {
    if (x <= p1[0]) {
      // Solve x(t) by bisection; curves here are monotonic in x.
      let lo = 0, hi = 1;
      for (let i = 0; i < 18; i++) {
        const t = (lo + hi) / 2, u = 1 - t;
        if (u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0] < x) lo = t; else hi = t;
      }
      const t = (lo + hi) / 2, u = 1 - t;
      return u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
    }
    c = [2 * p1[0] - c[0], 2 * p1[1] - c[1]];
    p0 = p1;
  }
  return p0[1];
}

/** A row of small trees along the near hilltop: round ones, autumn ones or snowy pines to suit the area. */
function ridgeTrees(look: Look, kind: 'hills' | 'peaks'): string {
  const y = kind === 'hills'
    ? (x: number) => ridgeY([0, 44], [[150, 40], [300, 34], [400, 38]], [70, 22], x)
    : (x: number) => ridgeY([0, 46], [[150, 44], [300, 40], [400, 42]], [70, 30], x);
  const snowy = look.weather === 'snow';
  const pines = snowy || kind === 'peaks';
  const autumn = look.weather === 'leaves';
  const base = mixHex(look.hill, '#000000', 0.2);
  // Snowy hills are near white, so their pines take a cool evergreen instead of a grey shade of the snow.
  const pine = snowy ? mixHex('#2f6a58', look.hill, 0.3) : base;
  const trunk = mixHex(snowy ? pine : base, '#000000', 0.35);
  const spots: [number, number][] = [[14, 1], [34, 0.75], [112, 0.9], [176, 1.1], [196, 0.8], [272, 0.95], [356, 1], [378, 0.7]];
  return spots.map(([x, s], i) => {
    const top = y(x) + 3;
    const leaf = autumn ? ['#d9541f', '#e8892f', '#c9733a'][i % 3] : base;
    if (pines) {
      const h = 13 * s, w = 5 * s;
      return `<rect x="${x - 0.8}" y="${top - 2.5}" width="1.6" height="3" fill="${trunk}"/><path d="M${x} ${top - h} L${x + w} ${top - 2} H${x - w} Z" fill="${pine}"/>${snowy ? `<path d="M${x} ${top - h} L${x + w * 0.4} ${top - h * 0.6} H${x - w * 0.4} Z" fill="#fff"/>` : ''}`;
    }
    const r = 4.6 * s;
    return `<rect x="${x - 0.8}" y="${top - r}" width="1.6" height="${r}" fill="${trunk}"/><circle cx="${x}" cy="${top - r * 1.3}" r="${r}" fill="${leaf}"/>`;
  }).join('');
}

/** A paler, farther range behind the hills, so the land has three depths instead of two. */
function distant(look: Look, zone: number): string {
  const h = look.horizon;
  const c = mixHex(look.far, horizonColour(look), 0.55);
  let d = '';
  if (!h && zone !== 2) d = 'M0 40 V24 Q30 10 60 20 Q90 6 130 18 Q170 4 210 16 Q250 8 290 18 Q330 2 370 14 Q390 10 400 16 V40 Z';
  else if (h === 'peaks' || h === 'aurora') d = 'M0 40 V22 L30 8 L64 24 L104 4 L150 22 L196 10 L236 24 L280 2 L326 20 L366 8 L400 18 V40 Z';
  else if (h === 'city') d = 'M0 40 V22 H14 V12 H26 V20 H44 V6 H52 V2 H56 V6 H62 V22 H88 V14 H110 V24 H136 V8 H156 V20 H184 V16 H200 V4 H214 V22 H246 V12 H262 V24 H290 V10 H312 V20 H340 V6 H348 V0 H352 V6 H360 V22 H384 V14 H400 V40 Z';
  else if (h === 'mesa' || h === 'canyon') d = 'M0 40 V26 H40 L46 16 H90 L96 26 H170 L176 12 H236 L242 26 H320 L326 18 H372 L378 26 H400 V40 Z';
  if (!d) return '';
  return `<svg class="bd-haze" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="${c}"/></svg>`;
}

type Flyer = 'birds' | 'gulls' | 'shoot' | 'fish' | 'plane' | '';

/** Something small crossing the sky now and then: birds, gulls by the water, a shooting star at night, fish under the sea. */
export function flyerFor(look: Look, zone: number): Flyer {
  if (look.horizon === 'reef') return 'fish';
  if (look.horizon === 'wall' || look.weather === 'rain') return '';
  if (isNight(look)) return 'shoot';
  if (zone === 6 || zone === 28) return 'plane';
  if (look.horizon === 'sea' || look.horizon === 'lake' || zone === 2) return 'gulls';
  return 'birds';
}

function flyerHTML(kind: Flyer): string {
  const bird = (x: number, y: number, c: string, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><g class="bd-flap-w"><path d="M-7 -1 Q-3.5 -5 0 0 Q3.5 -5 7 -1" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  const fish = (x: number, y: number, c: string) =>
    `<g transform="translate(${x} ${y})"><path d="M-7 0 Q0 -5 6 0 Q0 5 -7 0 Z M-7 0 L-11 -3.5 V3.5 Z" fill="${c}"/><circle cx="3" cy="-0.8" r=".9" fill="#12304a"/></g>`;
  switch (kind) {
    case 'birds':
      return `<div class="bd-fly"><svg viewBox="-12 -14 64 30" width="64" height="30" aria-hidden="true">${bird(0, 0, '#2c3e50', 1)}${bird(16, -8, '#2c3e50', 0.8)}${bird(28, 4, '#2c3e50', 0.7)}</svg></div>`;
    case 'gulls':
      return `<div class="bd-fly"><svg viewBox="-12 -14 50 30" width="50" height="30" aria-hidden="true">${bird(0, 0, '#ffffff', 1.2)}${bird(22, -6, '#ffffff', 0.9)}</svg></div>`;
    case 'fish':
      return `<div class="bd-fly bd-swim"><svg viewBox="-12 -12 60 30" width="60" height="30" aria-hidden="true">${fish(30, 0, '#ffb347')}${fish(14, 8, '#ffc96b')}${fish(4, -4, '#ff9f3a')}</svg></div>`;
    case 'shoot':
      return `<div class="bd-shoot"><svg viewBox="-60 -6 70 12" width="70" height="12" aria-hidden="true"><path d="M-58 -1 L0 -2.4 L0 2.4 Z" fill="#fff3a0" opacity=".6"/><circle r="2.6" fill="#fff"/></svg></div>`;
    case 'plane':
      return `<div class="bd-fly bd-plane"><svg viewBox="-108 -14 140 28" width="140" height="28" aria-hidden="true">
        <path d="M-40 0 H-8" stroke="#5b6b7a" stroke-width="1"/>
        <path d="M-104 -8 H-40 V8 H-104 L-99 0 Z" fill="#fff" stroke="#e0302a" stroke-width="1.4"/>
        <text x="-71" y="3.6" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e0302a" style="font-family:var(--font-display),sans-serif">GO MICAH!</text>
        <path d="M-8 -2 L-12 -11 H-6 L0 -3 Z" fill="#b8241f"/>
        <path d="M-8 -3 H16 Q25 -3 25 1 Q25 4 17 4 H-8 Z" fill="#e0302a"/>
        <ellipse cx="7" cy="1.6" rx="8" ry="2.2" fill="#b8241f"/>
        <path d="M14 -3 Q17 -7 21 -3 Z" fill="#bfe3f5"/>
        <ellipse cx="26.5" cy="0.5" rx="1.1" ry="6.5" fill="#5b6b7a" opacity=".55"/></svg></div>`;
    default:
      return '';
  }
}

/** The running path's surface, matching the map's trail for the area: planks, paving, stepping stones, a rug, or paw prints and pebbles. */
const pathTile = (path: string, surface: ReturnType<typeof surfaceOf>) => {
  const c = mixHex(path, '#000000', 0.16), l = mixHex(path, '#ffffff', 0.45);
  switch (surface) {
    case 'planks':
      return enc(`<path d='M5.5 0 V20' stroke='${mixHex(path, '#000000', 0.18)}' stroke-width='1.2'/>`, 11, 20);
    case 'slabs':
      return enc(`<path d='M15 0 V20 M0 10 H30 M30 0 V10' stroke='${c}' stroke-width='1.2'/>`, 32, 20);
    case 'stones':
      return enc(`<ellipse cx='8' cy='8' rx='6' ry='4' fill='${l}' stroke='${c}'/><ellipse cx='24' cy='12' rx='6' ry='4' fill='${l}' stroke='${c}'/>`, 32, 20);
    case 'rug':
      return enc(`<path d='M0 4 H40 M0 16 H40' stroke='${mixHex(path, '#000000', 0.2)}' stroke-width='1.2' stroke-dasharray='3 2.5'/>`, 40, 20);
    default: {
      // Micah's own paw prints, toes pointing the way she runs, with a pebble or two.
      const paw = (x: number, y: number) => `<circle cx='${x}' cy='${y}' r='2.3'/><circle cx='${x + 2.6}' cy='${y - 2.6}' r='.95'/><circle cx='${x + 3.9}' cy='${y - 0.9}' r='.95'/><circle cx='${x + 3.9}' cy='${y + 0.9}' r='.95'/><circle cx='${x + 2.6}' cy='${y + 2.6}' r='.95'/>`;
      const ink = surface === 'snow' ? '#8fb3cc' : mixHex(path, '#000000', 0.24);
      return enc(`<g fill='${ink}' opacity='.8'>${paw(10, 7)}${paw(34, 13)}</g><ellipse cx='52' cy='6' rx='2.2' ry='1.3' fill='${c}'/><circle cx='60' cy='15' r='.9' fill='${l}'/>`, 64, 20);
    }
  }
};

/** A fringe in front of the path: grass on green ground, small stones anywhere else. */
const foreTile = (ground: string, speck: string) => {
  const c = mixHex(ground, '#000000', 0.22);
  // A wide tile with uneven clumps, so the fringe never reads as a repeating pattern.
  if (isGreen(ground)) {
    const clump = (x: number, h: number) => `M${x} 14 q1 -${h} -2 -${h + 3} M${x + 4} 14 q0 -${h + 1} 3 -${h + 4} M${x + 8} 14 q0 -${h - 2} 2 -${h}`;
    return enc(`<path d='${clump(6, 7)} ${clump(41, 4)} ${clump(58, 8)} ${clump(104, 5)} ${clump(139, 7)}' stroke='${c}' stroke-width='2' fill='none' stroke-linecap='round'/>`, 160, 14);
  }
  return enc(`<ellipse cx='12' cy='10' rx='3' ry='2' fill='${c}'/><ellipse cx='19' cy='12' rx='1.6' ry='1.1' fill='${c}'/><ellipse cx='64' cy='11' rx='2' ry='1.4' fill='${speck}'/><ellipse cx='111' cy='9' rx='2.8' ry='1.8' fill='${c}'/><ellipse cx='138' cy='12' rx='1.4' ry='1' fill='${speck}'/>`, 160, 14);
};

/** The whole backdrop for a level in `zone`. Goes first inside the game screen. */
export function backdropHTML(zone: number): string {
  const look = LOOKS[zone % LOOKS.length];
  const props = backdropProps(zone);
  const xs = [5, 27, 69, 86, 99]; // the middle stays clear for the hurdle
  const back = props.back
    .map((svg, i) => `<svg class="bd-prop" style="left:${xs[i]}%" viewBox="-50 -90 100 92" width="80" height="74" aria-hidden="true">${svg}</svg>`)
    .join('');
  const chase = CHASE[look.chase];
  return `<div class="backdrop" aria-hidden="true" style="--sky:${look.sky};--sky2:${horizonColour(look)};--ground:${look.ground};--path:${look.path}">
    ${sky(look)}
    ${flyerHTML(flyerFor(look, zone))}
    <div class="bd-land">
      ${distant(look, zone)}
      ${hills(look, zone)}
      <div class="bd-ground" style="background-image:${groundTile(...look.speck)}"></div>
      <div class="bd-props">${back}</div>
      <div class="bd-path" style="background-image:${pathTile(look.path, surfaceOf(zone))}"></div>
      <div class="bd-fore" style="background-image:${foreTile(look.ground, look.speck[0])}"></div>
      <svg class="bd-hurdle" viewBox="-30 -40 60 42" width="54" height="38" aria-hidden="true">${props.hurdle}</svg>
      <div class="bd-track bd-lead"><div class="bd-face"><div class="bd-chase${chase.air ? ' air' : ''}">${chaseSVG(look.chase)}</div></div></div>
      <div class="bd-track"><div class="bd-face"><span class="bd-shadow"></span><div class="bd-hop">${runnerSVG(look.outfit)}</div></div></div>
    </div>
  </div>`;
}
