// The Living Room: the one indoor part of Micah's Yard, drawn from Grace's real living room.
// A bright window, a black ladder shelf of books and knick-knacks, a dark storage ottoman with the
// record player on it, and a warm wood floor. In Micah's Winter a little decorated tree stands by
// the window. Items are drawn in 100x100 boxes like everything else in the yard.
import type { Season } from './season';
import type { YardTime } from './yard';

const INK = '#2a2624';

// ───────────────────────────── things to build ─────────────────────────────

/** A braided oval rug, lying flat. */
export const rugArt = `
<ellipse cx="50" cy="74" rx="49" ry="19" fill="#7a3a2a"/>
<ellipse cx="50" cy="73" rx="47" ry="17.5" fill="#c0443a"/>
<ellipse cx="50" cy="73" rx="40" ry="14.5" fill="#efe2c6"/>
<ellipse cx="50" cy="73" rx="33" ry="11.5" fill="#2f4e66"/>
<ellipse cx="50" cy="73" rx="26" ry="9" fill="#d9a441"/>
<ellipse cx="50" cy="73" rx="19" ry="6.5" fill="#efe2c6"/>
<ellipse cx="50" cy="73" rx="11" ry="3.8" fill="#c0443a"/>
<g fill="none" stroke="#000" stroke-width=".9" opacity=".13" stroke-dasharray="2.2 2.2">
  <ellipse cx="50" cy="73" rx="43.5" ry="16"/><ellipse cx="50" cy="73" rx="36.5" ry="13"/><ellipse cx="50" cy="73" rx="29.5" ry="10.2"/><ellipse cx="50" cy="73" rx="22.5" ry="7.8"/><ellipse cx="50" cy="73" rx="15" ry="5.2"/>
</g>`;

/** Grace's black ladder shelf, leaning on the wall, loaded up. Drawn tall in its box. */
export const ladderShelfArt = `
<ellipse cx="50" cy="97" rx="40" ry="3" fill="#000" opacity=".14"/>
<!-- top: the decorative plate, the strawberry basket and a little plant -->
<circle cx="35" cy="13" r="10" fill="#f7f2e7" stroke="#cfc4b0" stroke-width="1.4"/>
<circle cx="35" cy="13" r="6.6" fill="none" stroke="#c0443a" stroke-width="1.2"/>
<path d="M31 12 h8 M30.5 14.6 h9" stroke="#c0443a" stroke-width="1.1" stroke-linecap="round"/>
<path d="M50 16 H64 L62 24 H52 Z" fill="#4f9a58" stroke="#2f6b3a" stroke-width="1"/>
<g fill="#e8352f"><circle cx="53" cy="15" r="2.6"/><circle cx="57.5" cy="13.6" r="2.8"/><circle cx="61.5" cy="15" r="2.5"/></g>
<g fill="#3f8a4a"><ellipse cx="69" cy="17" rx="2" ry="4" transform="rotate(-25 69 17)"/><ellipse cx="73" cy="16" rx="2" ry="4.4" transform="rotate(20 73 16)"/><ellipse cx="71" cy="14" rx="1.6" ry="3.6"/></g>
<rect x="67" y="19" width="8" height="5" rx="1" fill="#d07a46"/>
<!-- second: a candle, a little snowman, a red can, pink tulips -->
<rect x="25" y="38" width="8" height="10" rx="2" fill="#f2b8c6" stroke="#c98a9a" stroke-width=".8"/><path d="M29 38 v-2.4" stroke="#333" stroke-width=".8"/>
<circle cx="40" cy="44.5" r="3.6" fill="#fff" stroke="#c9d3da" stroke-width=".7"/><circle cx="40" cy="39.4" r="2.6" fill="#fff" stroke="#c9d3da" stroke-width=".7"/><path d="M37.6 41.8 h4.8" stroke="#e8352f" stroke-width="1.3"/>
<rect x="47" y="39" width="6" height="9" rx="1" fill="#e8352f"/><rect x="47" y="40.5" width="6" height="2" fill="#fff" opacity=".8"/>
<path d="M60 48 Q57 42 61 39 H67 Q71 42 68 48 Z" fill="#e58b3a" stroke="#b5632a" stroke-width=".8"/>
<path d="M62 39 L60 31 M64 39 V29 M66 39 L69 31" stroke="#3f8a4a" stroke-width="1"/>
<g fill="#f07aa0"><path d="M58 31 q2 -5 4 0 q-2 1.6 -4 0 Z"/><path d="M62 29 q2 -5.4 4 0 q-2 1.6 -4 0 Z"/><path d="M67 31 q2 -5 4 0 q-2 1.6 -4 0 Z"/></g>
<!-- third: a row of books -->
${[['#2f4e66', 22, 13], ['#d9a441', 26, 11], ['#efe2c6', 29.6, 14], ['#c0443a', 33.6, 12], ['#3f7d4a', 37.6, 13.5], ['#5b4a7a', 41.6, 11], ['#2f4e66', 45, 14], ['#f2b8c6', 49, 12]].map(([c, x, h]) => `<rect x="${x}" y="${72 - (h as number)}" width="3.6" height="${h}" fill="${c}" stroke="#00000033" stroke-width=".5"/>`).join('')}
<path d="M53 72 L60.5 59.5 L63.6 61.4 L56.4 72 Z" fill="#e8a13a" stroke="#00000033" stroke-width=".5"/>
<rect x="66" y="64" width="12" height="8" rx="1.5" fill="#1f1d1c"/><rect x="67.6" y="65.6" width="8.8" height="2" fill="#c9bfae"/>
<!-- bottom: a woven basket and a stack of books -->
<path d="M20 94 L22 82 H42 L44 94 Z" fill="#b98e52" stroke="#7a5a2e" stroke-width="1"/><path d="M21 86 H43 M21.4 90 H43.4" stroke="#7a5a2e" stroke-width=".8"/>
<rect x="54" y="88" width="24" height="6" fill="#2f4e66"/><rect x="56" y="83" width="21" height="5" fill="#c0443a"/><rect x="55" y="79" width="19" height="4" fill="#efe2c6"/>
<!-- the frame itself -->
<g fill="${INK}">
  <path d="M12.5 98 L24 1 H28 L17.5 98 Z"/><path d="M87.5 98 L76 1 H72 L82.5 98 Z"/>
  <rect x="22" y="23" width="56" height="2.6"/><rect x="19" y="47" width="62" height="2.6"/><rect x="16" y="71" width="68" height="2.6"/><rect x="13" y="93.6" width="74" height="2.6"/>
</g>`;

/** The dark storage ottoman, with the record player on top (an orange record on it). */
export const ottomanArt = `
<ellipse cx="50" cy="95" rx="44" ry="4" fill="#000" opacity=".16"/>
<rect x="8" y="42" width="84" height="52" rx="7" fill="#36353a" stroke="#1d1c20" stroke-width="2"/>
<rect x="8" y="42" width="84" height="12" rx="6" fill="#44434a"/>
<path d="M10 54 H90" stroke="#1d1c20" stroke-width="1.4"/>
<g fill="#26252a"><circle cx="30" cy="70" r="1.6"/><circle cx="50" cy="70" r="1.6"/><circle cx="70" cy="70" r="1.6"/><circle cx="40" cy="82" r="1.6"/><circle cx="60" cy="82" r="1.6"/></g>
<path d="M22 58 L22 90 M78 58 L78 90" stroke="#2a292e" stroke-width="1"/>
<rect x="16" y="28" width="68" height="14" rx="2.5" fill="#c79a62" stroke="#8a6338" stroke-width="1.4"/>
<circle cx="74" cy="36" r="1.8" fill="#3a2a1a"/>
<g class="record">
  <ellipse cx="44" cy="28" rx="23" ry="5" fill="#1e1e22"/>
  <ellipse cx="44" cy="27.6" rx="21" ry="4.3" fill="#e0782f"/>
  <ellipse cx="44" cy="27.6" rx="6" ry="1.4" fill="#f4d26a"/>
  <path class="record-sheen" d="M30 26 q6 -1.8 12 -1.6" stroke="#fff" stroke-width="1" fill="none" opacity=".55"/>
</g>
<path d="M76 24 L74 30 L58 30" stroke="#c9ccd0" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="76" cy="24" r="2.2" fill="#9aa3a8"/>`;

/** A black wood stove with a fire going, a lobster-red kettle on top and a pipe into the wall. */
export const stoveArt = `
<ellipse class="stove-glow" cx="50" cy="100" rx="50" ry="12" fill="url(#lr-fire)" opacity=".7"/>
<rect x="4" y="88" width="92" height="9" rx="2" fill="#9a8f86" stroke="#6d645d" stroke-width="1.4"/>
<path d="M27 88 V97 M50 88 V97 M73 88 V97" stroke="#6d645d" stroke-width="1"/>
<rect x="44" y="-22" width="12" height="48" fill="#2b2b2e"/>
<rect x="42" y="-2" width="16" height="3" fill="#1b1b1e"/>
<ellipse cx="50" cy="-24" rx="10" ry="3.4" fill="#1b1b1e"/>
<rect x="20" y="80" width="7" height="10" fill="#1b1b1e"/><rect x="73" y="80" width="7" height="10" fill="#1b1b1e"/>
<rect x="16" y="26" width="68" height="56" rx="5" fill="#2b2b2e" stroke="#151517" stroke-width="2"/>
<rect x="12" y="22" width="76" height="7" rx="2" fill="#1b1b1e"/>
<rect x="27" y="35" width="46" height="37" rx="5" fill="#151517"/>
<rect x="31" y="39" width="38" height="29" rx="3" fill="#4a1c0e"/>
<g class="stove-flames">
  <path class="flame f1" d="M38 66 Q34 56 40 48 Q41 56 45 57 Q44 50 50 43 Q53 53 57 55 Q58 50 61 49 Q66 58 62 66 Z" fill="#f08a24"/>
  <path class="flame f2" d="M42 66 Q40 59 44 54 Q46 59 49 59 Q49 54 53 50 Q56 58 58 60 Q60 63 57 66 Z" fill="#ffd23f"/>
</g>
<rect x="34" y="63" width="32" height="4" rx="2" fill="#5a3a22" transform="rotate(-6 50 65)"/><rect x="36" y="63" width="28" height="4" rx="2" fill="#6b4529" transform="rotate(7 50 65)"/>
<path d="M33 41 L41 41" stroke="#ffffff" stroke-width="1.4" opacity=".25" stroke-linecap="round"/>
<circle cx="78" cy="54" r="2.4" fill="#4a4a4f"/>
<g transform="translate(64 12)">
  <path d="M-10 10 Q-11 0 0 -1 Q11 0 10 10 Z" fill="#e8352f" stroke="#a3201c" stroke-width="1.2"/>
  <path d="M10 5 L17 1" stroke="#a3201c" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-6 0 Q0 -8 6 0" stroke="${INK}" stroke-width="1.6" fill="none"/>
  <path d="M-6 3 Q-4 1 -2 3" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>
</g>`;

/** A reading lamp. Its light (class lr-light) switches with the room and with a tap. */
export const floorLampArt = `
<ellipse cx="50" cy="96" rx="18" ry="3.4" fill="#000" opacity=".16"/>
<g class="lr-light"><path d="M34 32 L18 96 H82 L66 32 Z" fill="#ffe7a8" opacity=".22"/><ellipse cx="50" cy="95" rx="34" ry="6" fill="#ffe7a8" opacity=".35"/></g>
<path d="M38 96 Q50 86 62 96 Z" fill="${INK}"/>
<rect x="48.6" y="28" width="2.8" height="64" fill="${INK}"/>
<rect x="46" y="58" width="8" height="2.4" rx="1" fill="${INK}"/>
<path d="M30 32 L37 6 H63 L70 32 Z" fill="#efdcb6" stroke="#b98e52" stroke-width="1.8" stroke-linejoin="round"/>
<path class="lr-light" d="M30 32 L37 6 H63 L70 32 Z" fill="#ffd77a" opacity=".55"/>
<path d="M36 14 H64 M33.6 23 H66.4" stroke="#b98e52" stroke-width="1" opacity=".5"/>`;

/** A big leafy houseplant in a terracotta pot. */
export const plantArt = `
<ellipse cx="50" cy="96" rx="22" ry="3.4" fill="#000" opacity=".16"/>
<g stroke="#2f6b3a" stroke-width="1.6">
  <path d="M50 70 Q40 50 22 40" fill="none"/><path d="M50 70 Q52 44 46 18" fill="none"/><path d="M50 70 Q64 48 80 38" fill="none"/><path d="M50 70 Q58 58 70 60" fill="none"/><path d="M50 70 Q42 62 30 64" fill="none"/>
</g>
${[[22, 40, -40, 13], [46, 18, 5, 14], [80, 38, 45, 13], [70, 60, 70, 10], [30, 64, -70, 10], [36, 30, -20, 10], [64, 26, 25, 11]].map(([x, y, r, s], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 ${s} Q${-(s as number) * 0.9} 0 0 ${-(s as number)} Q${(s as number) * 0.9} 0 0 ${s} Z" fill="${i % 2 ? '#3f8a4a' : '#4f9a58'}"/><path d="M0 ${(s as number) * 0.8} V${-(s as number) * 0.7}" stroke="#2f6b3a" stroke-width="1"/></g>`).join('')}
<path d="M31 68 H69 L64 95 H36 Z" fill="#d07a46" stroke="#9a5230" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="29" y="66" width="42" height="7" rx="2" fill="#e08c55" stroke="#9a5230" stroke-width="1.6"/>`;

/** Floor cushions and blankets, room for Micah, Yoshi and Buttercup together. */
export const snugglePileArt = `
<ellipse cx="50" cy="94" rx="48" ry="5" fill="#000" opacity=".15"/>
<ellipse cx="50" cy="80" rx="46" ry="14" fill="#d9a441" stroke="#a87a26" stroke-width="2"/>
<ellipse cx="50" cy="76" rx="40" ry="9" fill="#e6b65a"/>
<path d="M14 74 Q28 60 50 64 Q66 66 76 60 Q86 66 88 78 Q70 72 52 76 Q30 80 14 74 Z" fill="#e8352f" stroke="#a3201c" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 64 L26 78 M46 64 L44 77 M62 65 L62 75 M76 61 L80 73" stroke="#fff" stroke-width="2" opacity=".7"/>
<path d="M18 72 Q40 66 60 70 Q74 70 86 74" stroke="#173a52" stroke-width="1.6" fill="none" opacity=".45"/>
<path d="M58 88 Q60 74 74 72 Q90 72 94 84 Q90 92 76 92 Q62 93 58 88 Z" fill="#f4ead6" stroke="#cfc2a6" stroke-width="1.6"/>
<path d="M64 84 q4 -3 8 0 q4 -3 8 0 q4 -3 8 0" stroke="#cfc2a6" stroke-width="1.2" fill="none"/>
<ellipse cx="22" cy="62" rx="13" ry="8" fill="#2f4e66" stroke="#1f3648" stroke-width="1.6"/><path d="M14 60 Q22 56 30 60" stroke="#fff" stroke-width="1" opacity=".35" fill="none"/>`;

// ───────────────────────────── the tree (Micah's Winter only) ─────────────────────────────

const ORNAMENTS = ['#e8352f', '#7fc8c0', '#ffd23f', '#f2b8c6', '#2f8fe0', '#ffffff'];

/** The little decorated tree from Grace's living room, with a white skirt, the snowman toy and
 * presents. Base centred on (0,0); about 150 tall. Its lights twinkle. */
export function christmasTree(time: YardTime): string {
  const tiers: [number, number, number][] = [[-132, 18, -96], [-108, 30, -66], [-80, 40, -36], [-52, 48, -10]];
  const greens = ['#2f6b3a', '#3a7a45', '#2f6b3a', '#356f40'];
  let body = '';
  tiers.forEach(([top, half, bot], i) => {
    // Apex, down the right side, a jagged hem from right to left, and back up.
    const hem = Array.from({ length: 7 }, (_, k) => {
      const x = half - (k * 2 * half) / 6;
      return `L${x.toFixed(1)} ${bot + (k % 2 ? -4 : 2)}`;
    }).join(' ');
    body += `<path d="M0 ${top} ${hem} Z" fill="${greens[i]}"/>`;
  });
  const dots: [number, number][] = [[-8, -112], [9, -100], [-16, -88], [14, -80], [-3, -74], [-24, -58], [22, -54], [6, -48], [-12, -40], [30, -26], [-32, -22], [-2, -20], [16, -14], [-20, -8]];
  const orn = dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 3.4 : 4.4}" fill="${ORNAMENTS[i % ORNAMENTS.length]}" stroke="#00000033" stroke-width=".6"/><circle cx="${x - 1}" cy="${y - 1.2}" r="1" fill="#fff" opacity=".6"/>`).join('');
  const lights: [number, number][] = [[4, -118], [-12, -104], [16, -94], [-20, -78], [0, -84], [24, -68], [-30, -46], [10, -60], [34, -40], [-14, -30], [20, -32], [-40, -16], [40, -12], [4, -6]];
  const bulbs = lights.map(([x, y], i) => `<circle class="lr-twinkle t${i % 3}" cx="${x}" cy="${y}" r="${time === 'night' ? 2.2 : 1.6}" fill="${['#fff3c4', '#ffd23f', '#ffb3a0'][i % 3]}"/>`).join('');
  return `<ellipse cx="0" cy="2" rx="52" ry="7" fill="#000" opacity=".14"/>
    <rect x="-5" y="-14" width="10" height="16" fill="#6b4529"/>
    ${body}
    <path d="M-30 -96 Q0 -86 26 -100 M-40 -66 Q0 -54 38 -70 M-48 -34 Q0 -22 46 -40" stroke="#ffd23f" stroke-width="1.4" fill="none" opacity=".7"/>
    ${orn}${bulbs}
    <path d="M0 -146 L3.4 -138 L12 -137.5 L5.4 -132 L7.6 -123.6 L0 -128.4 L-7.6 -123.6 L-5.4 -132 L-12 -137.5 L-3.4 -138 Z" fill="#ffd23f" stroke="#d9a400" stroke-width="1"/>
    <path d="M-44 0 Q-30 -12 0 -12 Q30 -12 44 0 Q30 8 0 8 Q-30 8 -44 0 Z" fill="#f7f4ee" stroke="#d8d2c6" stroke-width="1.4"/>
    <path d="M-30 -4 l3 3 M-12 -8 l3 3 M8 -8 l3 3 M26 -4 l3 3" stroke="#d8d2c6" stroke-width="1"/>
    <g transform="translate(-40 6)"><rect x="-12" y="-16" width="22" height="16" fill="#e8352f" stroke="#a3201c" stroke-width="1.2"/><rect x="-2.5" y="-16" width="3.6" height="16" fill="#fff"/><path d="M-1 -16 q-6 -6 -8 -1 q4 2 8 1 q6 -6 8 -1 q-4 2 -8 1" fill="#fff"/></g>
    <g transform="translate(-22 9)"><rect x="-9" y="-11" width="16" height="11" fill="#3f8a4a" stroke="#2f6b3a" stroke-width="1.2"/><rect x="-2.6" y="-11" width="3" height="11" fill="#ffd23f"/></g>
    <g class="lr-snowman" transform="translate(28 8)">
      <ellipse cx="0" cy="0" rx="10" ry="2.6" fill="#000" opacity=".12"/>
      <circle cx="0" cy="-8" r="9" fill="#fff" stroke="#c9d3da" stroke-width="1.2"/><circle cx="0" cy="-21" r="6.6" fill="#fff" stroke="#c9d3da" stroke-width="1.2"/>
      <path d="M-6 -16 Q0 -13 6 -16 L6.6 -13.6 Q0 -11 -6.6 -13.6 Z" fill="#e8352f"/><path d="M-6 -30 Q0 -36 6 -30 L5 -27 H-5 Z" fill="#2f4e66"/>
      <circle cx="-2.2" cy="-22" r=".9" fill="${INK}"/><circle cx="2.2" cy="-22" r=".9" fill="${INK}"/><path d="M0 -20 l3 1 l-3 .8 Z" fill="#f08a24"/>
    </g>`;
}

// ───────────────────────────── the room ─────────────────────────────

/** What shows through the window: the sky by time of day, a branch dressed for the season. */
function windowView(time: YardTime, look: Season): string {
  const night = time === 'night';
  const skyFill = night
    ? '<rect x="22" y="22" width="78" height="102" fill="#14324a"/><rect x="22" y="22" width="78" height="40" fill="#0f2537"/><circle cx="38" cy="38" r="7" fill="#f6efd8"/><circle cx="41" cy="35.6" r="6" fill="#0f2537"/>'
      + [[70, 30], [88, 46], [58, 52], [92, 28], [30, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#fff" opacity=".8"/>`).join('')
    : time === 'dusk'
      ? '<rect x="22" y="22" width="78" height="102" fill="#f4b07c"/><rect x="22" y="22" width="78" height="44" fill="#e98a6a"/><rect x="22" y="22" width="78" height="20" fill="#2b5a78"/><circle cx="74" cy="86" r="10" fill="#e8352f"/>'
      : '<rect x="22" y="22" width="78" height="102" fill="#a6daf6"/><rect x="22" y="22" width="78" height="40" fill="#7cc3ec"/><rect x="40" y="36" width="34" height="7" rx="3.5" fill="#fff" opacity=".85"/>';
  // The neighbour's roofline, low in the window.
  const roof = `<path d="M22 112 L48 96 L74 112 V124 H22 Z" fill="${night ? '#3a4652' : '#c9b79c'}"/><path d="M20 113 L48 95 L76 113" stroke="${night ? '#2a323b' : '#8f7f68'}" stroke-width="3" fill="none"/>
    <rect x="40" y="106" width="9" height="10" fill="${night ? '#ffd56a' : '#e9ebec'}" stroke="#ffffff" stroke-width="1.4"/>`;
  const snowRoof = look === 'winter' ? '<path d="M22 110 L48 94 L74 110 L72 112 L48 97.6 L24 112 Z" fill="#fff"/>' : '';
  const branch = `<path d="M100 48 Q84 52 72 64 Q64 70 54 70 M84 54 Q80 44 74 40" stroke="${night ? '#2c2420' : '#5a4030'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const dots = [[74, 40], [70, 62], [58, 70], [82, 52], [90, 48], [64, 66]];
  const leaves =
    look === 'winter'
      ? '<path d="M100 46 Q84 50 72 62" stroke="#fff" stroke-width="2" fill="none"/>'
      : look === 'fall'
        ? dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${['#d9772b', '#e8a13a', '#c0442a'][i % 3]}"/>`).join('')
        : look === 'spring'
          ? dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${i % 2 ? '#ffc2d6' : '#ffffff'}"/>`).join('')
          : dots.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3" fill="${i % 2 ? '#4f9a58' : '#3f7d4a'}"/>`).join('');
  const flakes =
    look === 'winter'
      ? `<g class="lr-flakes">${Array.from({ length: 14 }, (_, i) => `<circle class="lr-flake" cx="${24 + ((i * 37) % 74)}" cy="${18 + ((i * 23) % 30)}" r="${i % 3 ? 1.1 : 1.6}" fill="#fff" style="animation-delay:-${((i * 0.7) % 5).toFixed(1)}s"/>`).join('')}</g>`
      : '';
  return `<g clip-path="url(#lr-glass)">${skyFill}${roof}${snowRoof}${branch}${leaves}${flakes}${rainOnGlass(night)}</g>`;
}

/** Rain on the glass: a grey sky, falling streaks and drops running down. Shown when the scene has .rain-on. */
function rainOnGlass(night: boolean): string {
  const streaks = Array.from({ length: 18 }, (_, i) => {
    const x = 22 + ((i * 29) % 80);
    const y = 18 + ((i * 41) % 90);
    return `<path class="lr-drop" d="M${x} ${y} l-2 9" style="animation-delay:-${((i * 0.13) % 0.9).toFixed(2)}s"/>`;
  }).join('');
  const beads = [[30, 40], [48, 88], [72, 34], [86, 70], [38, 106], [92, 100], [56, 56], [80, 116]]
    .map(([x, y], i) => `<g class="lr-bead" style="animation-delay:-${(i * 1.7).toFixed(1)}s"><path d="M${x} ${y - 10} V${y}" stroke-width=".7" opacity=".45"/><circle cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 1.8}"/></g>`)
    .join('');
  return `<g class="lr-rain"><rect x="22" y="22" width="78" height="102" fill="${night ? '#0b1a26' : '#5d7384'}" opacity="${night ? 0.45 : 0.55}"/>
    <g stroke="#dfeaf2" stroke-width=".8" stroke-linecap="round" opacity=".7">${streaks}</g>
    <g fill="#eef5fa" stroke="#eef5fa" opacity=".8">${beads}</g></g>`;
}

/** About one day in three is a rainy day in the Living Room window (the same all day). */
export function rainyDay(d: Date = new Date()): boolean {
  const k = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
  return Math.imul(k, 2654435761) >>> 0 >= 0xaaaaaaaa;
}

/** The trailing pothos hanging from the corner, like the one in Grace's window. */
const POTHOS = `<g class="lr-pothos">
  <path d="M0 4 Q22 8 30 26 Q36 42 30 62 M12 6 Q8 26 16 44" stroke="#2f6b3a" stroke-width="1.6" fill="none"/>
  ${[[6, 6, -20], [18, 10, 30], [28, 22, 60], [32, 36, 10], [30, 50, -30], [30, 62, 20], [10, 22, -60], [14, 36, 40], [16, 44, -10]].map(([x, y, r], i) => `<path d="M0 0 Q-7 -5 -4 -10 Q0 -12 0 -8 Q0 -12 4 -10 Q7 -5 0 0 Z" transform="translate(${x} ${y}) rotate(${r + 180}) scale(1.3)" fill="${i % 2 ? '#4f9a58' : '#6bb35e'}"/>`).join('')}
</g>`;

/** The room behind everything: wall, window, wainscot, baseboard and the wood floor. */
export function livingRoom(time: YardTime, look: Season): string {
  const night = time === 'night';
  const dusk = time === 'dusk';
  const wall = night ? '#7a6556' : dusk ? '#efd6b8' : '#f3e9d6';
  const wains = night ? '#86705f' : dusk ? '#f5e2c8' : '#faf4e8';
  const trim = night ? '#b9a898' : '#ffffff';
  const panel = night ? '#6f5b4d' : '#e2d5bd';
  const planks = night ? ['#6b3f22', '#764728', '#633a1f'] : ['#b5692f', '#c27a3d', '#a85f2a'];
  const seam = night ? '#3e2414' : '#7a4220';
  const rows = [170, 178, 188, 200, 214, 231, 251, 275, 300];
  let floor = '';
  for (let r = 0; r < rows.length - 1; r++) {
    const y0 = rows[r];
    const y1 = rows[r + 1];
    floor += `<rect y="${y0}" width="360" height="${y1 - y0}" fill="${planks[r % 3]}"/>`;
    const step = 70 + r * 14;
    for (let x = ((r * 53) % step) + 10; x < 360; x += step) floor += `<path d="M${x} ${y0} V${y1}" stroke="${seam}" stroke-width="1" opacity=".6"/>`;
    floor += `<path d="M0 ${y1} H360" stroke="${seam}" stroke-width="1.2" opacity=".7"/>`;
  }
  // A long soft shine down the boards.
  floor += `<path d="M150 180 L210 180 L290 300 L190 300 Z" fill="#fff" opacity="${night ? 0.03 : 0.07}"/>`;
  const beam = time === 'day' ? '<path d="M22 124 L100 124 L232 268 L112 268 Z" fill="#fff6d6" opacity=".2"/>' : '';
  return `<defs><clipPath id="lr-glass"><rect x="22" y="22" width="78" height="102"/></clipPath>
      <radialGradient id="lr-warm"><stop offset="0" stop-color="#fff0c4" stop-opacity=".9"/><stop offset=".45" stop-color="#ffd98a" stop-opacity=".4"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <radialGradient id="lr-fire"><stop offset="0" stop-color="#ffb060" stop-opacity=".9"/><stop offset=".5" stop-color="#ff9a40" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient></defs>
    <rect width="360" height="170" fill="${wall}"/>
    <rect y="112" width="360" height="52" fill="${wains}"/>
    ${[124, 196, 268].map((x) => `<rect x="${x - 4}" y="122" width="60" height="32" rx="1" fill="none" stroke="${panel}" stroke-width="2"/>`).join('')}
    <rect x="0" y="118" width="12" height="36" fill="none" stroke="${panel}" stroke-width="2"/>
    <rect y="109" width="360" height="5" fill="${trim}"/><path d="M0 114 H360" stroke="#000" stroke-width="1" opacity=".08"/>
    <rect y="0" width="360" height="6" fill="${trim}"/><path d="M0 6 H360" stroke="#000" stroke-width="1.5" opacity=".08"/>
    <rect y="158" width="360" height="12" fill="${trim}"/><path d="M0 158 H360" stroke="#000" stroke-width="1" opacity=".1"/>
    <g class="lr-frame"><rect x="130" y="40" width="32" height="38" rx="1.5" fill="#6b4529"/><rect x="134" y="44" width="24" height="30" fill="#fbf6ec"/>
      <g fill="#2a2624" transform="translate(146 62)"><ellipse cx="0" cy="3" rx="5" ry="4"/><circle cx="-6" cy="-3" r="2"/><circle cx="-2.2" cy="-6.6" r="2"/><circle cx="2.2" cy="-6.6" r="2"/><circle cx="6" cy="-3" r="2"/></g></g>
    ${floor}
    <rect x="16" y="16" width="90" height="114" fill="${trim}"/>
    ${windowView(time, look)}
    <path d="M61 22 V124 M22 73 H100" stroke="${trim}" stroke-width="3.4"/>
    <rect x="22" y="22" width="78" height="102" fill="none" stroke="#000" stroke-width="1" opacity=".1"/>
    <rect class="lr-window" x="16" y="16" width="90" height="114" fill="transparent" role="button" aria-label="Window: tap for rain"/>
    ${look === 'winter' ? `<path d="M14 18 Q36 28 61 18 Q86 28 108 18" stroke="#2f6b3a" stroke-width="5" fill="none" stroke-linecap="round"/>${[[22, 21], [36, 24], [50, 22], [72, 22], [86, 24], [100, 21]].map(([x, y], i) => `<circle class="lr-twinkle t${i % 3}" cx="${x}" cy="${y}" r="1.8" fill="${['#e8352f', '#ffd23f', '#2f8fe0'][i % 3]}"/>`).join('')}` : ''}
    <rect x="10" y="126" width="102" height="8" rx="1.5" fill="${trim}"/><path d="M12 134 H110" stroke="#000" stroke-width="1.5" opacity=".1"/>
    ${POTHOS}
    ${beam}`;
}

/** Warm light pools drawn over the room's night shade: the lamp, the stove and the tree. */
export function roomGlow(opts: { lamp?: { x: number; y: number; w: number }; stove?: { x: number; y: number; w: number }; tree: boolean; time: YardTime }): string {
  const strong = opts.time === 'night';
  let s = '';
  if (opts.lamp) {
    const cx = opts.lamp.x + opts.lamp.w * 0.5;
    const cy = opts.lamp.y + opts.lamp.w * 0.3;
    s += `<circle class="lr-lampglow" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="90" fill="url(#lr-warm)" opacity="${strong ? 0.75 : 0.45}"/>`;
  }
  if (opts.stove && opts.time !== 'day') {
    const cx = opts.stove.x + opts.stove.w * 0.5;
    const cy = opts.stove.y + opts.stove.w * 0.6;
    s += `<g opacity="${strong ? 0.6 : 0.35}"><ellipse class="stove-room-glow" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="96" ry="80" fill="url(#lr-fire)"/></g>`;
  }
  if (opts.tree && opts.time !== 'day') s += `<circle cx="${TREE_AT[0]}" cy="${TREE_AT[1] - 70}" r="80" fill="url(#lr-warm)" opacity="${strong ? 0.4 : 0.25}"/>`;
  return `<g class="lr-glow" pointer-events="none">${s}</g>`;
}

/** Where the winter tree stands (its base). */
export const TREE_AT: [number, number] = [138, 192];
