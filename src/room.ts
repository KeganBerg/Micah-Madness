// Grace's Room: an indoor part of Micah's Yard, drawn from photos of Grace's real bedroom.
// White walls, fairy lights along the ceiling and the door frame, a gold-framed beach painting,
// a neon planet, a grey-curtained window with suncatchers, a white radiator, and Micah's grey bed
// by the window where she sleeps with her white plush. Items are drawn in 100x100 boxes.
// No people anywhere: the photos on the door are of Micah, and the calendar is just scribbles.
import type { Season } from './season';
import type { YardTime } from './yard';

const INK = '#2a2624';
const WOOD = '#d8b98a';
const WOOD_DARK = '#a98656';

// ───────────────────────────── things to build ─────────────────────────────

/** Micah's grey bolster bed, with her big white plush (red socks) curled at one end. */
export const dogBedArt = `
<ellipse cx="50" cy="93" rx="49" ry="6" fill="#000" opacity=".16"/>
<path d="M4 70 Q2 54 18 50 H82 Q98 54 96 70 L94 86 Q92 94 80 94 H20 Q8 94 6 86 Z" fill="#6f747b" stroke="#4b5057" stroke-width="2"/>
<path d="M12 70 Q12 60 22 59 H78 Q88 60 88 70 L86 80 Q84 86 76 86 H24 Q15 86 14 80 Z" fill="#8a9097"/>
<path d="M18 66 Q30 62 50 63 Q70 62 82 66" stroke="#a3a9b0" stroke-width="2" fill="none" opacity=".7"/>
<g stroke="#5c6168" stroke-width=".9" opacity=".5" fill="none"><path d="M10 76 q3 -2 6 0 M24 90 q3 -2 6 0 M70 90 q3 -2 6 0 M86 76 q3 -2 6 0"/></g>
<!-- Grace's green striped quilt, pink ric-rac edge, folded over the bolster -->
<g class="gr-quilt"><path d="M8 66 Q6 54 18 52 L40 52 Q44 62 40 76 L14 78 Q8 76 8 66 Z" fill="#cfe0c4" stroke="#9bb58c" stroke-width="1"/>
  <path d="M14 53 L12 77 M21 52 L20 77 M28 52 L28 77 M35 52 L35 76" stroke="#f7f4ec" stroke-width="2.6"/>
  <path d="M40 53 q-2 3 0 6 q2 3 0 6 q-2 3 0 6 q2 3 0 5" stroke="#f2a3c0" stroke-width="1.4" fill="none"/></g>
<g class="gr-plush">
  <path d="M56 70 Q54 56 66 52 Q80 48 88 58 Q94 66 88 74 Q80 80 68 78 Q58 77 56 70 Z" fill="#f3efe8" stroke="#cfc8bc" stroke-width="1.4"/>
  <path d="M62 60 q4 -4 8 -1 M72 56 q4 -3 8 0 M64 70 q4 -3 8 0 M76 68 q4 -3 8 0" stroke="#d9d2c6" stroke-width="1.2" fill="none"/>
  <ellipse cx="86" cy="54" rx="7" ry="6" fill="#f3efe8" stroke="#cfc8bc" stroke-width="1.2"/>
  <path d="M84 49 q-4 -7 2 -8 q3 3 1 8" fill="#ece6dc" stroke="#cfc8bc" stroke-width="1"/>
  <circle cx="88" cy="53" r=".9" fill="${INK}"/>
  <path d="M58 74 q-6 4 -4 9 q5 2 8 -3 Z" fill="#d8312b" stroke="#a3201c" stroke-width="1"/>
  <path d="M70 78 q-3 6 1 9 q5 0 6 -6 Z" fill="#d8312b" stroke="#a3201c" stroke-width="1"/>
</g>`;

/** The white dresser with the TV on top: a fish knob, a gold pull, a little shell. The screen
 * (class gr-screen) glows when the TV is on. */
export const tvDresserArt = `
<ellipse cx="50" cy="94" rx="44" ry="4" fill="#000" opacity=".14"/>
<rect x="8" y="44" width="84" height="50" rx="2" fill="#fbfbf8" stroke="#cfd2d4" stroke-width="1.6"/>
<rect x="6" y="41" width="88" height="5" rx="1.5" fill="#ffffff" stroke="#cfd2d4" stroke-width="1.2"/>
<rect x="12" y="50" width="38" height="18" rx="1" fill="#ffffff" stroke="#d6d8da" stroke-width="1.2"/>
<rect x="52" y="50" width="36" height="18" rx="1" fill="#ffffff" stroke="#d6d8da" stroke-width="1.2"/>
<rect x="12" y="71" width="76" height="19" rx="1" fill="#ffffff" stroke="#d6d8da" stroke-width="1.2"/>
<path d="M24 59 q6 -3 11 0 q-5 3 -11 0 Z M35 59 l3 -2 v4 Z" fill="#2f4e8a"/>
<rect x="64" y="58" width="12" height="2.4" rx="1.2" fill="#c9a23a"/>
<rect x="42" y="79" width="16" height="2.4" rx="1.2" fill="#c9a23a"/>
<path d="M14 41 q2 -6 7 -4 q2 -4 6 -1 q-2 5 -13 5 Z" fill="#7fc8e8" stroke="#3d86b0" stroke-width=".7"/>
<path d="M78 41 q2 -5 6 -4 q3 2 1 4 Z" fill="#f4ece0" stroke="#cdbfa8" stroke-width=".7"/>
<rect x="44" y="34" width="12" height="7" fill="${INK}"/><rect x="38" y="39" width="24" height="2.4" rx="1" fill="${INK}"/>
<rect x="18" y="2" width="64" height="34" rx="1.6" fill="${INK}"/>
<g class="gr-screen">
  <rect x="21" y="5" width="58" height="28" fill="#0d1d3a"/>
  <g class="gr-tv-on">
    <rect x="21" y="5" width="58" height="28" fill="#1d4d9a"/>
    <path d="M30 33 V16 Q30 10 36 10 Q42 10 42 16 V33 Z" fill="#9fd4ff" opacity=".45"/>
    <path d="M56 33 V16 Q56 10 62 10 Q68 10 68 16 V33 Z" fill="#9fd4ff" opacity=".45"/>
    <rect x="30" y="24" width="12" height="9" fill="#8a5cf0" opacity=".85"/>
    <rect x="56" y="24" width="12" height="9" fill="#3fd0e0" opacity=".85"/>
    <g fill="#fff" opacity=".8"><circle class="gr-bub b0" cx="34" cy="28" r=".9"/><circle class="gr-bub b1" cx="39" cy="30" r=".7"/><circle class="gr-bub b2" cx="60" cy="27" r=".9"/><circle class="gr-bub b0" cx="65" cy="30" r=".7"/></g>
  </g>
  <path d="M24 8 L36 8 L26 18 Z" fill="#fff" opacity=".07"/>
</g>`;

/** The L-shaped corner bookshelf in pale wood: a woven basket on top, books, a fox picture book,
 * a white plaster paw print (Micah's), a little white instant camera, a crystal and puzzle books. */
export const cornerShelfArt = `
<ellipse cx="50" cy="96" rx="30" ry="3" fill="#000" opacity=".14"/>
<!-- the woven basket on top -->
<path d="M30 10 L33 -2 H52 L55 10 Z" fill="#c9a067" stroke="#8a6a3a" stroke-width="1"/>
<path d="M31 4 H54 M32 7 H54" stroke="#8a6a3a" stroke-width=".7"/>
<path d="M36 -2 Q42 -10 49 -2" stroke="#8a6a3a" stroke-width="1.4" fill="none"/>
<!-- the back of the shelf, then the books -->
<rect x="27" y="12" width="46" height="84" fill="#e9e4dc"/>
<path d="M50 12 V96" stroke="#d6cfc4" stroke-width="1"/>
${[['#2b2d5a', 29, 15], ['#7a4fb0', 32.4, 13], ['#3a9a7a', 35.2, 14], ['#e3a03a', 38.4, 12], ['#c0443a', 41.2, 13], ['#f2c0d0', 44.4, 11]].map(([c, x, h]) => `<rect x="${x}" y="${30 - (h as number)}" width="3" height="${h}" fill="${c}" stroke="#00000030" stroke-width=".4"/>`).join('')}
<rect x="31" y="13" width="17" height="4" fill="#fff" stroke="#cfcfcf" stroke-width=".5"/>
<rect x="53" y="19" width="10" height="11" rx=".6" fill="#7fbfe8"/><path d="M55 29 q2 -6 6 -5 l1 5 Z" fill="#e07a2f"/>
<ellipse cx="68" cy="25.6" rx="4" ry="4.4" fill="#fbfaf6" stroke="#d9d4ca" stroke-width=".7"/>
<g fill="#cfc8bc"><ellipse cx="68" cy="27" rx="1.6" ry="1.3"/><circle cx="66.2" cy="24.4" r=".7"/><circle cx="67.6" cy="23.4" r=".7"/><circle cx="69.2" cy="23.6" r=".7"/><circle cx="70.2" cy="24.8" r=".7"/></g>
${[['#f4f1ea', 29, 16], ['#e3a03a', 32, 15], ['#c0443a', 34.6, 14], ['#2f8fe0', 37, 15], ['#ffd23f', 39.6, 13], ['#7a4fb0', 42, 14], ['#3a9a7a', 44.6, 12]].map(([c, x, h]) => `<rect x="${x}" y="${52 - (h as number)}" width="2.4" height="${h}" fill="${c}" stroke="#00000030" stroke-width=".4"/>`).join('')}
<rect x="47" y="45" width="4" height="7" rx="1.4" fill="#c9a6e0"/>
<rect x="56" y="48" width="16" height="1.6" fill="#e8508a"/><rect x="57" y="49.6" width="15" height="1.4" fill="#7a3fb0"/><rect x="56" y="51" width="16" height="1.2" fill="#f2c0d0"/>
<path d="M57 48 q6 -3 13 -1 l1 1.2 H57 Z" fill="#c0443a"/>
<rect x="31" y="60" width="7" height="14" fill="#e85a3a"/><rect x="38" y="61" width="2" height="13" fill="#2f8fe0"/>
<path d="M45 74 l2 -8 l2 8 Z" fill="#fdf3f3" stroke="#d8cccc" stroke-width=".5"/>
<rect x="56" y="66" width="10" height="8" rx="1.6" fill="#f0f0f2" stroke="#b9bcc2" stroke-width=".7"/><circle cx="61" cy="70.4" r="2.4" fill="#cfd3d8" stroke="#7d828a" stroke-width=".6"/>
<circle cx="70" cy="72" r="2.2" fill="#dfe7f0" opacity=".9"/>
<rect x="52" y="88" width="18" height="5" fill="#1f1f22"/><rect x="53" y="84" width="16" height="4" fill="#f2eef6"/>
<rect x="31" y="84" width="3" height="9" fill="#e9e2c8"/><rect x="34" y="83" width="3" height="10" fill="#3f7d4a"/>
<!-- the frame: zig-zag corner shelves -->
<g fill="${WOOD}" stroke="${WOOD_DARK}" stroke-width=".8">
  <rect x="25" y="10" width="50" height="3"/>
  <path d="M25 30 H75 V33 H50 Q48 34 46 33 H25 Z"/>
  <path d="M25 52 H75 V55 H25 Z"/>
  <path d="M25 74 H75 V77 H25 Z"/>
  <rect x="25" y="93" width="50" height="3.4"/>
  <rect x="23" y="10" width="4.6" height="24"/><rect x="72.4" y="10" width="4.6" height="24"/>
  <rect x="23" y="33" width="4.6" height="22" transform="translate(4 0)"/><rect x="72.4" y="33" width="4.6" height="22" transform="translate(-4 0)"/>
  <rect x="23" y="55" width="4.6" height="22"/><rect x="72.4" y="55" width="4.6" height="22"/>
  <rect x="23" y="77" width="4.6" height="19" transform="translate(4 0)"/><rect x="72.4" y="77" width="4.6" height="19" transform="translate(-4 0)"/>
</g>`;

/** The brass gooseneck lamp with its frilly pink glass shade, on the little dark side table.
 * Its light (class gr-pinklight) switches with the room and with a tap. */
export const pinkLampArt = `
<ellipse cx="50" cy="96" rx="30" ry="3.4" fill="#000" opacity=".16"/>
<g class="gr-pinklight"><path d="M60 28 L34 92 H96 Z" fill="#ffd0dc" opacity=".2"/></g>
<rect x="22" y="56" width="56" height="5" fill="#4a2a2a" stroke="#2e1818" stroke-width=".8"/>
<rect x="24" y="61" width="4" height="34" fill="#4a2a2a"/><rect x="72" y="61" width="4" height="34" fill="#4a2a2a"/>
<rect x="28" y="78" width="44" height="3" fill="#4a2a2a"/>
<path d="M28 64 H72 M28 70 H72" stroke="#3a2020" stroke-width="1.6"/>
<rect x="54" y="38" width="9" height="18" rx="2" fill="#5fb2e8" opacity=".75" stroke="#2f7fb0" stroke-width=".7"/>
<ellipse cx="38" cy="55" rx="9" ry="2.2" fill="#b99a4a" stroke="#8a7030" stroke-width=".8"/>
<path d="M38 54 V26 Q38 14 50 12 Q60 11 64 20" stroke="#b99a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M52 22 Q64 12 76 22 L80 30 Q76 28 74 32 Q70 28 66 32 Q62 28 58 32 Q54 28 50 31 Z" fill="#f2a3b6" stroke="#c9607a" stroke-width="1" stroke-linejoin="round"/>
<path d="M56 24 L54 30 M62 20 L61 31 M68 20 L69 31 M74 23 L76 30" stroke="#e57d98" stroke-width=".8"/>
<path d="M58 20 Q64 16 70 19" stroke="#c9607a" stroke-width="2.6" fill="none"/>
<circle class="gr-pinklight" cx="65" cy="30" r="3.6" fill="#fff6e0"/>`;

/** The white wicker flower shelf, loops like daisies, a lop bunny plush on top, little jars below. */
export const wickerArt = `
<ellipse cx="50" cy="96" rx="28" ry="3" fill="#000" opacity=".14"/>
<g fill="none" stroke="#f4f1ea" stroke-width="2.2">
  <path d="M28 96 V22 Q28 6 50 6 Q72 6 72 22 V96"/>
  ${[30, 52, 74].map((y) => `<g transform="translate(36 ${y})">${[0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="0" cy="-4" rx="2" ry="4" transform="rotate(${r})"/>`).join('')}</g><g transform="translate(64 ${y + 6})">${[0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="0" cy="-4" rx="2" ry="4" transform="rotate(${r})"/>`).join('')}</g>`).join('')}
</g>
<g fill="none" stroke="#d9d3c6" stroke-width=".6" opacity=".9"><path d="M28 96 V22 Q28 6 50 6 Q72 6 72 22 V96"/></g>
<!-- the lop bunny plush on the top shelf -->
<g transform="translate(40 21)">
  <ellipse cx="0" cy="0" rx="9" ry="6" fill="#e9cfa8" stroke="#b9925e" stroke-width=".8"/>
  <circle cx="-4" cy="-6" r="6" fill="#efd8b6" stroke="#b9925e" stroke-width=".8"/>
  <path d="M-8 -9 Q-14 -4 -11 4 Q-8 3 -6 -4 Z" fill="#b98a58"/><path d="M-1 -10 Q4 -4 2 3 Q-1 2 -1 -5 Z" fill="#b98a58"/>
  <circle cx="-6" cy="-6" r=".8" fill="${INK}"/><circle cx="-2.4" cy="-6" r=".8" fill="${INK}"/><path d="M-4.6 -3.6 l.4 .5 l.4 -.5" stroke="#8a5a40" stroke-width=".6" fill="none"/>
</g>
<rect x="54" y="14" width="8" height="7" fill="${INK}"/><rect x="55.4" y="15.4" width="5.2" height="4.2" fill="#e8e2d8"/>
<!-- jars, bottles and a little cake-shaped box -->
<rect x="33" y="36" width="4" height="8" rx="1" fill="#e85a8a" opacity=".8"/><rect x="38" y="38" width="4" height="6" rx="1" fill="#2f6be0"/><g class="gr-candle"><rect x="43" y="38" width="6" height="6" rx="1" fill="#f6e2c8" stroke="#cdb38e" stroke-width=".5"/><path d="M46 38 v-1.4" stroke="#333" stroke-width=".5"/><path class="gr-flame" d="M46 33.4 q1.6 2 0 3.6 q-1.6 -1.6 0 -3.6 Z" fill="#ffc24a"/></g>
<path d="M54 44 V39 Q54 36 60 36 Q66 36 66 39 V44 Z" fill="#f6eedd" stroke="#cdbfa8" stroke-width=".6"/><g fill="#c0443a"><circle cx="58" cy="36" r="1.4"/><circle cx="62" cy="35.6" r="1.4"/></g>
<rect x="34" y="58" width="9" height="8" rx="2" fill="#6a3a7a"/><rect x="45" y="60" width="4" height="6" fill="#e9e2d8"/><circle cx="58" cy="63" r="3" fill="#f2d8c8"/><rect x="62" y="58" width="5" height="8" fill="#fff" opacity=".85"/>
<rect x="34" y="82" width="12" height="6" rx="1" fill="#5a2a1a"/><rect x="50" y="83" width="14" height="5" rx="1" fill="#c9b6e8"/>
<g stroke="#f4f1ea" stroke-width="2.4"><path d="M28 46 H72 M28 68 H72 M28 90 H72"/></g>
<g stroke="#d9d3c6" stroke-width=".5"><path d="M28 47.2 H72 M28 69.2 H72 M28 91.2 H72"/></g>`;

/** The rolling drawer cart: ten see-through drawers in rainbow order on a chrome frame. */
export const cartArt = `
<ellipse cx="50" cy="97" rx="26" ry="3" fill="#000" opacity=".15"/>
<rect x="28" y="4" width="2" height="88" fill="#b9bec4"/><rect x="70" y="4" width="2" height="88" fill="#b9bec4"/>
<path d="M28 4 H72" stroke="#b9bec4" stroke-width="2"/>
${['#e0262a', '#e0262a', '#f26a1b', '#f26a1b', '#2fb04a', '#2fb04a', '#2f5fe0', '#2f5fe0', '#6a2fc0', '#6a2fc0'].map((c, i) => {
  const y = 7 + i * 8.4;
  return `<g class="gr-drawer d${i}"><rect x="30" y="${y}" width="40" height="7.6" rx="1" fill="${c}" opacity=".88"/><rect x="31" y="${y + 0.8}" width="38" height="1.6" fill="#fff" opacity=".25"/><circle cx="50" cy="${y + 4}" r=".9" fill="#e8eaec"/></g>`;
}).join('')}
<circle cx="31" cy="94" r="2.6" fill="${INK}"/><circle cx="69" cy="94" r="2.6" fill="${INK}"/>`;

/** Grace's white desk: a stack of drawers, a pink keyboard, the laptop, blue hydrangeas in a
 * white vase, and a striped desk mat. */
export const deskArt = `
<ellipse cx="50" cy="96" rx="46" ry="3.4" fill="#000" opacity=".14"/>
<rect x="6" y="50" width="88" height="5" rx="1" fill="#fbfbf8" stroke="#cfd2d4" stroke-width="1.2"/>
<rect x="64" y="55" width="26" height="40" fill="#fbfbf8" stroke="#cfd2d4" stroke-width="1.2"/>
${[58, 67.6, 77.2, 86.8].map((y) => `<rect x="66.4" y="${y}" width="21" height="8" rx=".8" fill="#ffffff" stroke="#d6d8da" stroke-width=".9"/><rect x="72.6" y="${y + 3.4}" width="8.6" height="1.4" rx=".7" fill="#c3c7cb"/>`).join('')}
<rect x="8" y="55" width="3" height="40" fill="#e8eaec"/><rect x="58" y="55" width="3" height="40" fill="#e8eaec"/>
<rect x="22" y="48" width="48" height="2.6" fill="#f05a7a"/><rect x="22" y="48" width="48" height="1" fill="#ffd23f"/>
<!-- the laptop -->
<path d="M44 48 L46 26 H80 L80 48 Z" fill="#2a2d33"/><rect class="gr-laptop" x="47.6" y="28" width="30.6" height="18" fill="#eef2f6"/>
<g stroke="#9fb0c4" stroke-width=".8"><path d="M50 31 H62 M50 34 H72 M50 37 H68 M50 40 H74"/></g><rect x="48" y="28" width="30" height="2" fill="#c9d3de"/>
<path d="M42 48 H84 L82 50 H44 Z" fill="#b9bec4"/>
<!-- a mug of cocoa, still steaming -->
<g class="gr-mug"><rect x="86" y="42" width="6.4" height="7" rx="1.2" fill="#e8352f" stroke="#a3201c" stroke-width=".6"/><path d="M92.4 44 q2.6 0 2.6 2 q0 2 -2.6 2" stroke="#a3201c" stroke-width=".9" fill="none"/><ellipse cx="89.2" cy="42.4" rx="3" ry=".9" fill="#6b3a22"/>
  <g class="gr-steam" stroke="#ffffff" stroke-width=".9" fill="none" stroke-linecap="round"><path class="s0" d="M88 40 q-1.4 -3 0 -6 q1.4 -3 0 -6"/><path class="s1" d="M90.6 40 q1.4 -3 0 -6 q-1.4 -3 0 -6"/></g></g>
<!-- the pink keyboard -->
<rect x="20" y="44" width="24" height="5" rx="1" fill="#f7c6d4" stroke="#d98ba3" stroke-width=".6"/>
<g fill="#fde6ee">${Array.from({ length: 10 }, (_, i) => `<rect x="${21.2 + i * 2.2}" y="44.8" width="1.6" height="1.4" rx=".3"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<rect x="${21.8 + i * 2.2}" y="46.8" width="1.6" height="1.4" rx=".3"/>`).join('')}</g>
<!-- hydrangeas in a white fluted vase -->
<path d="M8 48 L6 36 Q12 33 18 36 L16 48 Z" fill="#f4f6f8" stroke="#b9c6d4" stroke-width=".8"/>
<path d="M8 38 V47 M12 37 V48 M15 38 V47" stroke="#cfd8e2" stroke-width=".7"/>
<g class="gr-hydrangea">
  ${[[6, 28, 8], [17, 26, 8.4], [11, 20, 7.6], [22, 33, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8fb4ec"/>${Array.from({ length: 7 }, (_, k) => `<circle cx="${(x as number) + Math.cos(k * 0.9) * (r as number) * 0.6}" cy="${(y as number) + Math.sin(k * 0.9) * (r as number) * 0.6}" r="${(r as number) * 0.28}" fill="${k % 2 ? '#a9c6f4' : '#6f98dc'}"/>`).join('')}`).join('')}
  <path d="M2 34 q-2 -4 2 -6 q3 3 -2 6 Z M26 38 q4 -3 6 1 q-3 3 -6 -1 Z" fill="#3f8a4a"/>
</g>`;

/** The monstera in its white pot on the rattan plant stand. */
export const monsteraArt = `
<ellipse cx="50" cy="97" rx="24" ry="3" fill="#000" opacity=".14"/>
<g fill="none" stroke="#c9a06a" stroke-width="2.2"><path d="M34 96 L38 62 M66 96 L62 62 M44 96 L46 62 M56 96 L54 62"/><ellipse cx="50" cy="62" rx="15" ry="3.2"/><path d="M36 82 Q50 86 64 82"/></g>
<path d="M36 62 L38 44 H62 L64 62 Z" fill="#fbfbf8" stroke="#cfd2d4" stroke-width="1.2"/>
<g stroke="#2f6b3a" stroke-width="1.6" fill="none"><path d="M50 46 Q44 26 24 18"/><path d="M50 46 Q56 22 72 10"/><path d="M50 46 Q62 34 86 36"/><path d="M50 46 Q36 40 14 44"/><path d="M50 46 Q50 30 48 6"/><path d="M50 46 Q40 58 22 72"/></g>
${[[24, 18, -30, 12], [72, 10, 30, 13], [86, 36, 70, 12], [14, 44, -80, 11], [48, 6, 0, 11], [22, 72, -130, 12]].map(([x, y, r, s], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 ${s} Q${-(s as number) * 1.1} ${(s as number) * 0.2} -2 ${-(s as number)} Q0 ${-(s as number) * 0.8} 2 ${-(s as number)} Q${(s as number) * 1.1} ${(s as number) * 0.2} 0 ${s} Z" fill="${i % 2 ? '#3f8a4a' : '#4f9a58'}"/><path d="M${-(s as number) * 0.9} -2 l${(s as number) * 0.5} 1 M${-(s as number) * 0.8} ${(s as number) * 0.4} l${(s as number) * 0.5} 0 M${(s as number) * 0.9} -2 l${-(s as number) * 0.5} 1 M${(s as number) * 0.8} ${(s as number) * 0.4} l${-(s as number) * 0.5} 0" stroke="${i % 2 ? '#e9ead8' : '#f4f1e4'}" stroke-width="1.5"/><path d="M0 ${(s as number) * 0.9} V${-(s as number) * 0.8}" stroke="#2f6b3a" stroke-width=".9"/></g>`).join('')}`;

// ───────────────────────────── the room ─────────────────────────────

/** A string of warm fairy lights along a path of points. Bulbs twinkle (class gr-bulb) and glow after dark. */
function fairyString(pts: [number, number][], lit: boolean, sag = 5): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  const bulbs: [number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2 + sag;
    d += ` Q${mx} ${my} ${x1} ${y1}`;
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 9));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
      bulbs.push([x, y]);
    }
  }
  const glow = lit ? bulbs.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${(y + 1.6).toFixed(1)}" r="6.4" fill="url(#gr-bulbglow)"/>`).join('') : '';
  const dots = bulbs.map(([x, y], i) => `<path class="gr-bulb t${i % 3}" d="M${x.toFixed(1)} ${y.toFixed(1)} l-1 2.4 q1 1.4 2 0 Z" fill="${lit ? '#fff3c4' : '#fbf3de'}" stroke="${lit ? 'none' : '#d9cfb4'}" stroke-width=".4"/>`).join('');
  return `<path d="${d}" stroke="#e8e4da" stroke-width=".9" fill="none"/>${glow}${dots}`;
}

/** The window by Micah's bed: blinds pulled half up, grey curtains, the stained-glass suncatchers,
 * and the street outside (bare trees and the house over the road), by time of day and season. */
function windowArt(time: YardTime, look: Season): string {
  const night = time === 'night';
  const dusk = time === 'dusk';
  const sky = night ? '#14324a' : dusk ? '#f2a77a' : '#bfe3f6';
  const sky2 = night ? '#0f2537' : dusk ? '#c9708a' : '#9fd2f0';
  const house = night ? '#3a4652' : '#e4dccb';
  const treeC = night ? '#2c2420' : '#6a5a4c';
  const leaf = look === 'fall' ? '#d9772b' : look === 'spring' ? '#ffc2d6' : look === 'winter' ? '' : '#5f9a4a';
  const X = 216;
  const Y = 24;
  const W = 66;
  const H = 116;
  let view = `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="${sky}"/><rect x="${X}" y="${Y}" width="${W}" height="40" fill="${sky2}"/>`;
  view += `<rect x="${X + 6}" y="${Y + 62}" width="40" height="54" fill="${house}"/><path d="M${X + 2} ${Y + 64} L${X + 26} ${Y + 50} L${X + 50} ${Y + 64}" fill="${house}" stroke="${night ? '#2a323b' : '#b9ad96'}" stroke-width="2"/>`;
  view += [[X + 12, Y + 72], [X + 30, Y + 72], [X + 12, Y + 92], [X + 30, Y + 92]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="11" fill="${night ? '#ffd56a' : '#f6f7f8'}" stroke="#fff" stroke-width="1"/>`).join('');
  view += `<g stroke="${treeC}" stroke-linecap="round" fill="none"><path d="M${X + 54} ${Y + H} V${Y + 50} M${X + 54} ${Y + 80} L${X + 64} ${Y + 64} M${X + 54} ${Y + 70} L${X + 44} ${Y + 54} M${X + 54} ${Y + 58} L${X + 62} ${Y + 46}" stroke-width="2.2"/></g>`;
  if (leaf) view += [[X + 64, Y + 62], [X + 44, Y + 52], [X + 62, Y + 44], [X + 50, Y + 48], [X + 58, Y + 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${leaf}" opacity=".9"/>`).join('');
  if (look === 'winter') view += `<path d="M${X + 4} ${Y + 63} L${X + 26} ${Y + 50} L${X + 48} ${Y + 63}" stroke="#fff" stroke-width="2.4" fill="none"/><rect x="${X}" y="${Y + H - 6}" width="${W}" height="6" fill="#fff"/>`;
  if (night) view += `<circle cx="${X + 16}" cy="${Y + 50}" r="5" fill="#f6efd8"/><circle cx="${X + 18}" cy="${Y + 48.4}" r="4.4" fill="${sky2}"/>`;
  // The blinds, pulled about a third of the way down.
  const slats = Array.from({ length: 9 }, (_, i) => `<path d="M${X} ${Y + 3 + i * 3.6} H${X + W}" stroke="#d9dcdf" stroke-width="1"/>`).join('');
  const slat = night ? '#6a6670' : dusk ? '#f6dcc0' : '#f7f4ee';
  const blinds = `<rect x="${X}" y="${Y}" width="${W}" height="35" fill="${slat}"/>${night ? slats.replace(/#d9dcdf/g, '#55525a') : slats}<rect x="${X - 1}" y="${Y + 34}" width="${W + 2}" height="3" rx="1" fill="${night ? '#5a5660' : '#e4e0d8'}"/>`;
  const frame = night ? '#b8aa9a' : dusk ? '#fff0de' : '#ffffff';
  // The stained-glass suncatchers: a blue moon, a dragonfly, a little round one.
  const catchers = `<g class="gr-catchers">
    <path d="M${X + 14} ${Y + 37} V${Y + 50}" stroke="#bbb" stroke-width=".5"/><path d="M${X + 14} ${Y + 50} a7 7 0 1 0 6 10 a5.4 5.4 0 1 1 -6 -10 Z" fill="#2f4fb0" stroke="#173070" stroke-width=".8"/><path d="M${X + 18} ${Y + 55} l1 2 l2 .4 l-1.6 1.2 l.4 2 l-1.8 -1 l-1.8 1 l.4 -2 l-1.6 -1.2 l2 -.4 Z" fill="#ffe27a"/>
    <path d="M${X + 34} ${Y + 37} V${Y + 44}" stroke="#bbb" stroke-width=".5"/><g transform="translate(${X + 34} ${Y + 50})"><ellipse cx="-6" cy="-2" rx="6" ry="2.4" fill="#6fc8e8" stroke="#2f7fa0" stroke-width=".6"/><ellipse cx="6" cy="-2" rx="6" ry="2.4" fill="#6fc8e8" stroke="#2f7fa0" stroke-width=".6"/><ellipse cx="-5" cy="2" rx="5" ry="2" fill="#8fd8ee" stroke="#2f7fa0" stroke-width=".6"/><ellipse cx="5" cy="2" rx="5" ry="2" fill="#8fd8ee" stroke="#2f7fa0" stroke-width=".6"/><rect x="-1" y="-5" width="2" height="16" rx="1" fill="#2f5f8a"/><path d="M0 11 v6" stroke="#bbb" stroke-width=".5"/><circle cx="0" cy="18" r="1.4" fill="#fff" opacity=".9"/></g>
    <path d="M${X + 56} ${Y + 37} V${Y + 46}" stroke="#bbb" stroke-width=".5"/><circle cx="${X + 56}" cy="${Y + 51}" r="5" fill="#f2c45a" stroke="#a8782a" stroke-width=".7"/><path d="M${X + 56} ${Y + 46} V${Y + 56} M${X + 51} ${Y + 51} H${X + 61}" stroke="#e8352f" stroke-width=".8"/>
  </g>`;
  const sillToys = [['#ffd23f', 4], ['#7fc8e8', 14], ['#f2a3b6', 50], ['#ece6dc', 58]].map(([c, dx]) => `<circle cx="${X + (dx as number)}" cy="${Y - 2}" r="2.2" fill="${c}"/>`).join('');
  return `<rect x="${X - 6}" y="${Y - 6}" width="${W + 12}" height="${H + 10}" fill="${frame}"/>
    <g clip-path="url(#gr-glass)">${view}</g>
    <rect x="${X}" y="${Y + 58}" width="${W}" height="3" fill="${frame}"/>
    <g clip-path="url(#gr-glass)" class="lr-rain"><rect x="${X}" y="${Y + 36}" width="${W}" height="${H - 36}" fill="${night ? '#0b1a26' : '#5d7384'}" opacity="${night ? 0.45 : 0.5}"/>
      <g stroke="#dfeaf2" stroke-width=".8" stroke-linecap="round" opacity=".7">${Array.from({ length: 14 }, (_, i) => `<path class="lr-drop" d="M${X + ((i * 23) % W)} ${Y + 36 + ((i * 37) % 70)} l-2 9" style="animation-delay:-${((i * 0.13) % 0.9).toFixed(2)}s"/>`).join('')}</g>
      <g fill="#eef5fa" stroke="#eef5fa" opacity=".8">${[[8, 70], [24, 100], [44, 80], [58, 110], [36, 60]].map(([x, y], i) => `<g class="lr-bead" style="animation-delay:-${(i * 1.9).toFixed(1)}s"><path d="M${X + x} ${Y + y - 10} V${Y + y}" stroke-width=".7" opacity=".45"/><circle cx="${X + x}" cy="${Y + y}" r="${i % 2 ? 1.3 : 1.7}"/></g>`).join('')}</g></g>
    ${blinds}${catchers}${sillToys}
    <rect class="lr-window" x="${X}" y="${Y + 36}" width="${W}" height="${H - 36}" fill="transparent" role="button" aria-label="Window: tap for rain"/>
    <rect x="${X - 10}" y="${Y + H + 2}" width="${W + 20}" height="6" rx="1" fill="${frame}"/><path d="M${X - 8} ${Y + H + 8} H${X + W + 8}" stroke="#000" stroke-width="1" opacity=".1"/>`;
}

/** Grey curtains each side of the window. Drawn in front of the window. */
function curtains(night: boolean): string {
  const c = night ? '#4d535a' : '#7d848c';
  const d = night ? '#3c4147' : '#646b73';
  const rod = '<rect x="198" y="16" width="102" height="2.4" rx="1.2" fill="#3a3d42"/>';
  const left = `<path d="M200 18 H218 Q216 70 220 150 H198 Q202 80 200 18 Z" fill="${c}"/><path d="M206 20 Q205 80 206 148 M212 20 Q212 80 214 148" stroke="${d}" stroke-width="1.6" fill="none"/>`;
  const right = `<path d="M280 18 H298 Q296 90 300 156 H278 Q282 80 280 18 Z" fill="${c}"/><path d="M286 20 Q286 90 288 154 M292 20 Q291 90 294 154" stroke="${d}" stroke-width="1.6" fill="none"/>`;
  return rod + left + right;
}

/** The white cast-iron radiator under the Love mirror. */
function radiator(night: boolean): string {
  const fill = night ? '#cfc8bd' : '#f7f4ee';
  const edge = night ? '#a39a8d' : '#d8d2c6';
  const fins = Array.from({ length: 7 }, (_, i) => `<rect x="${304 + i * 7}" y="104" width="6" height="66" rx="3" fill="${fill}" stroke="${edge}" stroke-width="1"/>`).join('');
  return `<rect x="302" y="112" width="52" height="4" fill="${edge}"/><rect x="302" y="160" width="52" height="4" fill="${edge}"/>${fins}
    <rect x="304" y="168" width="3" height="6" fill="${edge}"/><rect x="349" y="168" width="3" height="6" fill="${edge}"/>
    <circle cx="351" cy="114" r="3" fill="${fill}" stroke="${edge}" stroke-width="1"/>
    <g class="gr-heat" fill="none" stroke="${night ? '#ffd9a8' : '#ffffff'}" stroke-width="1.2" opacity=".5" pointer-events="none">${[312, 326, 340].map((x, i) => `<path class="h${i}" d="M${x} 100 q-3 -5 0 -10 q3 -5 0 -10"/>`).join('')}</g>`;
}

/** The round "Love" mirror: pink sunrays and little gems round the edge. */
const loveMirror = `<g transform="translate(327 44)">
  <circle r="19" fill="#f4f2ee" stroke="#e2ddd4" stroke-width="1"/>
  <circle r="15.6" fill="#f7c8d4"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M0 6 L${(Math.cos(Math.PI + (i * Math.PI) / 8) * 16).toFixed(1)} ${(6 + Math.sin(Math.PI + (i * Math.PI) / 8) * 16).toFixed(1)}" stroke="${i % 2 ? '#f6a8bd' : '#fbe0e6'}" stroke-width="3.4"/>`).join('')}
  <path d="M-15 6 H15 A15.6 15.6 0 0 1 -15 6 Z" fill="#fbe4ea"/>
  <text x="0" y="1" text-anchor="middle" font-size="9" font-style="italic" font-weight="800" fill="#e8508a" stroke="#fff" stroke-width=".6" paint-order="stroke" font-family="Georgia, serif">Love</text>
  ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(Math.cos((i * Math.PI) / 7) * 17.6).toFixed(1)}" cy="${(Math.sin((i * Math.PI) / 7) * 17.6).toFixed(1)}" r="1.5" fill="${['#e8352f', '#2f8fe0', '#7a4fb0', '#3fb04a', '#ffd23f', '#f07aa0', '#7fc8e8'][i % 7]}"/>`).join('')}
</g>`;

/** The whiteboard calendar: a month grid with scribbles (nothing readable). */
const calendar = `<g transform="translate(306 72)">
  <rect width="44" height="28" fill="#fbfbfb" stroke="${INK}" stroke-width="1.6"/>
  <path d="M3 4 h12" stroke="#3a6ac0" stroke-width="1.4"/>
  ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<rect x="${2 + c * 5.8}" y="${7 + r * 5}" width="5.8" height="5" fill="none" stroke="#c9ccd0" stroke-width=".4"/>`).join('')).join('')}
  <path d="M8 13 h4 M20 18 h3 M32 13 h4 M26 23 h5 M38 28" stroke="#7a3fb0" stroke-width=".8"/>
  <path d="M14 23 h3 M36 18 h3" stroke="#e8352f" stroke-width=".8"/>
</g>`;

/** The beach-path painting in its gold frame: a sandy path between pink flowers and leaning
 * surfboards, down to the sea. My own simple take on it. */
const painting = `<g transform="translate(90 24)">
  <rect width="48" height="58" fill="#c99a2e"/><rect x="2" y="2" width="44" height="54" fill="#e8c25a"/><rect x="4" y="4" width="40" height="50" fill="#b88a26"/>
  <rect x="6" y="6" width="36" height="46" fill="#e8e1d2"/>
  <rect x="9" y="9" width="30" height="40" fill="#8fcdea"/>
  <rect x="9" y="20" width="30" height="6" fill="#3a8ac0"/><path d="M9 26 H39" stroke="#fff" stroke-width="1"/>
  <path d="M9 26 H39 V49 H9 Z" fill="#f2e6c8"/>
  <path d="M20 49 L24 26 H26 L34 49 Z" fill="#fbf4e2"/>
  <path d="M9 49 V20 Q14 14 18 22 L22 30 L18 49 Z" fill="#4f8a4a"/>
  <g fill="#f07aa0"><ellipse cx="12.4" cy="34" rx="2" ry="9"/><ellipse cx="15.6" cy="36" rx="2" ry="9" fill="#7fc8e8"/><ellipse cx="18" cy="37" rx="1.6" ry="7" fill="#f2a3b6"/></g>
  <path d="M39 49 V30 L32 30 L28 49 Z" fill="#4f9a58"/>
  ${[[34, 34], [36, 40], [31, 44], [37, 46], [33, 39], [29, 47]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${i % 2 ? '#e8357a' : '#c02a5a'}"/>`).join('')}
  <g fill="#f4b23a"><path d="M27 23 l2 -2 l2 2 Z"/><path d="M31 24 l2 -2 l2 2 Z"/></g>
</g>`;

/** The neon planet: a white tube outline that glows after dark. Its cord runs down the wall. */
const planet = (lit: boolean, cord = true) => `<g class="gr-neon">
  ${lit ? '<ellipse cx="156" cy="34" rx="18" ry="12" fill="url(#gr-neonglow)"/>' : ''}
  <g fill="none" transform="rotate(-14 156 35)"><circle cx="156" cy="34" r="7.4" stroke="${lit ? '#ffd0e4' : '#cfc8bd'}" stroke-width="3.4"/><ellipse cx="156" cy="35" rx="15" ry="4.6" stroke="${lit ? '#ffd0e4' : '#cfc8bd'}" stroke-width="3.4"/>
  <circle cx="156" cy="34" r="7.4" stroke="${lit ? '#fffaf6' : '#f7f4ee'}" stroke-width="2"/><ellipse cx="156" cy="35" rx="15" ry="4.6" stroke="${lit ? '#fffaf6' : '#f7f4ee'}" stroke-width="2"/></g>
  ${cord ? '<path d="M163 40 Q170 50 168 62" stroke="#e2ddd4" stroke-width=".8" fill="none"/>' : ''}
</g>`;

/** The pink lettered poster: dark blue hand-lettering (too small to read). */
const pinkPoster = `<g transform="translate(58 34) rotate(-2)">
  <rect width="26" height="36" fill="#f7b8c4"/>
  <g stroke="#1f2f6a" stroke-width="2.4" stroke-linecap="round"><path d="M5 7 h16 M4 12 h18 M8 17 h10 M4 23 h18"/></g>
  <path d="M4 29 h18" stroke="#1f2f6a" stroke-width=".8"/>
</g>`;

/** The surf poster: a hot-pink and orange tin sign with a sun and one board. */
const surfPoster = `<g transform="translate(140 52) rotate(3)">
  <rect width="18" height="26" fill="#e83a8a"/><rect y="13" width="18" height="13" fill="#f29a2a"/>
  <circle cx="9" cy="13" r="5" fill="#ffd23f"/><rect y="13" width="18" height="13" fill="#f29a2a" opacity=".001"/>
  <path d="M5 20 q4 -12 8 -14 q-2 6 -8 14 Z" fill="#1d1a18"/>
  <path d="M2 3 h14" stroke="#ffd23f" stroke-width="1.4"/><path d="M4 23 h10" stroke="#1d1a18" stroke-width=".7"/>
</g>`;

/** The sardine print and the sneaker on its little mint scalloped shelf. */
const sardinesAndSneaker = `<g transform="translate(176 18)">
  <rect width="22" height="28" fill="${INK}"/><rect x="1.4" y="1.4" width="19.2" height="25.2" fill="#f4ecd4"/>
  <rect x="3" y="3" width="16" height="9" fill="#c9c690"/><rect x="3" y="12" width="16" height="10" fill="#a9c6d4"/>
  ${[[5, '#2f4fa0'], [8.6, '#2f4fa0'], [13.6, '#e04a3a'], [17.4, '#e04a3a']].map(([y, c]) => `<path d="M5 ${y} q6 -2.2 11 0 l2 -1.4 v2.8 l-2 -1.4 q-5 2.2 -11 0 Z" fill="${c}"/>`).join('')}
  <path d="M4 25 h3 M9 25 h3 M14 25 h3" stroke="#555" stroke-width=".5"/>
</g>`;
const sneakerShelf = `<g transform="translate(174 54)">
  <path d="M0 12 H24 V15 Q21 19 18 15 Q15 19 12 15 Q9 19 6 15 Q3 19 0 15 Z" fill="#a9cdb8" stroke="#86ac96" stroke-width=".6"/>
  <path d="M2 12 Q2 6 8 5 L14 3 Q17 6 20 7 Q24 8 23 12 Z" fill="#f4f2ec" stroke="#b9b6ae" stroke-width=".7"/>
  <path d="M2 11 H23" stroke="#c9b48a" stroke-width="1.4"/><path d="M9 6 l2 3 M12 5 l2 3 M15 4.6 l1 3" stroke="#b9b6ae" stroke-width=".5"/>
  <path d="M10 9 q4 -1.6 8 0" stroke="#d6d3cc" stroke-width=".7" fill="none"/>
</g>`;

/** The closet door: white panels, the fairy lights round its frame, and four little photos of Micah. */
function door(night: boolean): string {
  const white = night ? '#d9d0c4' : '#fbfbf8';
  const line = night ? '#b3a898' : '#dcdcd8';
  const pol = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-4" y="-5" width="8" height="10" fill="#fff" stroke="#d6d6d6" stroke-width=".4"/><rect x="-3.2" y="-4.2" width="6.4" height="6.4" fill="#9fd0ea"/><path d="M-2.4 2.2 q0 -3 2 -3.2 l.6 -1.4 l.8 1.4 q1.6 .6 1.4 3.2 Z" fill="${INK}"/></g>`;
  return `<rect x="2" y="34" width="56" height="140" fill="${white}" stroke="${line}" stroke-width="1"/>
    <rect x="8" y="40" width="44" height="134" fill="${white}" stroke="${line}" stroke-width="1.2"/>
    <rect x="14" y="48" width="32" height="70" fill="none" stroke="${line}" stroke-width="1.4"/>
    <rect x="14" y="126" width="32" height="42" fill="none" stroke="${line}" stroke-width="1.4"/>
    <rect x="0" y="30" width="60" height="5" fill="${white}" stroke="${line}" stroke-width=".8"/>
    <circle cx="47" cy="124" r="2.4" fill="#f4f4f2" stroke="#bdbdb8" stroke-width=".8"/>
    ${pol(22, 66, -4)}${pol(31, 64, 3)}${pol(40, 67, -2)}${pol(27, 78, 2)}
    <g transform="translate(54 90)"><path d="M0 0 q2 -6 -1 -10" stroke="${INK}" stroke-width=".8" fill="none"/><path d="M-6 0 H6 Q7 10 0 11 Q-7 10 -6 0 Z" fill="${INK}"/><path d="M-3 4 h6" stroke="#c9a23a" stroke-width=".6"/></g>`;
}

const strings = (lit: boolean) => ({
  ceilingLights: fairyString([[0, 20], [50, 14], [100, 22], [150, 12], [200, 20], [250, 14], [300, 22], [360, 14]], lit, 6),
  doorLights: fairyString([[0, 30], [30, 29], [60, 30], [61, 70], [61, 110]], lit, 1.4),
});

/** The room behind everything: the grey ceiling, white walls with the fairy lights, the wall art,
 * the window and the radiator, and the warm wood floor. */
export function gracesRoom(time: YardTime, look: Season): string {
  const night = time === 'night';
  const dusk = time === 'dusk';
  const lit = time !== 'day';
  // Warm whites: cream by day, honey at sunset, a deep cocoa at night (never a cold grey).
  const [wallTop, wallBot] = night ? ['#7a6252', '#5a463a'] : dusk ? ['#f8e0c2', '#eccaa4'] : ['#fbf6ec', '#f1e8da'];
  const ceiling = night ? '#4a3c34' : dusk ? '#e2cdb8' : '#ddd6cc';
  const trim = night ? '#c2b2a0' : dusk ? '#fff4e6' : '#ffffff';
  const planks = night ? ['#6b3a1e', '#743f22', '#62361b'] : ['#b8642c', '#c4733a', '#a95a27'];
  const seam = night ? '#3e2212' : '#7a3e1a';
  const rows = [174, 182, 192, 204, 218, 235, 255, 278, 300];
  let floor = '';
  for (let r = 0; r < rows.length - 1; r++) {
    const y0 = rows[r];
    const y1 = rows[r + 1];
    floor += `<rect y="${y0}" width="360" height="${y1 - y0}" fill="${planks[r % 3]}"/>`;
    const step = 64 + r * 15;
    for (let x = ((r * 41) % step) + 14; x < 360; x += step) floor += `<path d="M${x} ${y0} V${y1}" stroke="${seam}" stroke-width="1" opacity=".55"/>`;
    floor += `<path d="M0 ${y1} H360" stroke="${seam}" stroke-width="1.2" opacity=".6"/>`;
  }
  // Sunlight through the window lands on the boards as two bright panes (the window's cross bar
  // makes the dark gap), dappled by the leaves of the tree outside. Long and amber at sunset; at
  // night only a faint cool slip of moonlight. Furniture standing in the way hides it, like a shadow.
  if (!night) {
    const k = dusk ? 1.05 : 0.5;
    const far = dusk ? 270 : 236;
    const x0 = dusk ? 226 : 232;
    const quad = (ya: number, yb: number) => {
      const at = (y: number) => (y - 178) * k;
      return `M${(x0 + at(ya)).toFixed(1)} ${ya} L${(x0 + 58 + at(ya)).toFixed(1)} ${ya} L${(x0 + 58 + at(yb) + (yb - 178) * 0.12).toFixed(1)} ${yb} L${(x0 + at(yb) + (yb - 178) * 0.05).toFixed(1)} ${yb} Z`;
    };
    const split = 178 + (far - 178) * 0.68;
    const dapple = [[0.3, 0.35], [0.55, 0.6], [0.75, 0.25], [0.4, 0.85], [0.68, 0.9]]
      .map(([u, v], i) => {
        const y = 178 + (far - 178) * v;
        const x = x0 + (y - 178) * k + 58 * u + (y - 178) * 0.08;
        return `<ellipse class="gr-dapple d${i % 3}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${4 + (i % 2) * 2}" ry="2.4" fill="${dusk ? '#a2501f' : '#c4733a'}" opacity=".45"/>`;
      }).join('');
    floor += `<g class="gr-sunpatch" filter="url(#gr-soft)"><path d="${quad(178, split)}" fill="${dusk ? '#ffb36a' : '#ffeab8'}" opacity="${dusk ? 0.5 : 0.5}"/><path d="${quad(split + 4, far)}" fill="${dusk ? '#ffb36a' : '#ffeab8'}" opacity="${dusk ? 0.42 : 0.42}"/>${look === 'winter' ? '' : dapple}</g>`;
  } else floor += `<path d="M232 178 L290 178 L306 210 L246 210 Z" fill="#9fc0e8" opacity=".08" filter="url(#gr-soft)"/>`;
  // A soft white rug under Micah's bed.
  floor += `<ellipse cx="234" cy="262" rx="86" ry="24" fill="${night ? '#bdb5ab' : '#f4f1ea'}" opacity=".9"/><ellipse cx="234" cy="262" rx="86" ry="24" fill="none" stroke="${night ? '#9d958a' : '#ddd6ca'}" stroke-width="1.4" stroke-dasharray="2 3"/>`;
  // Daylight spilling onto the wall either side of the window, and lighting the curtains' inner edges.
  const beam = night ? '' : `<ellipse cx="249" cy="96" rx="92" ry="70" fill="url(#gr-spill)" pointer-events="none"/>
    <path d="M216 20 Q214 80 218 150" stroke="${dusk ? '#ffc890' : '#ffffff'}" stroke-width="2.4" fill="none" opacity=".45"/><path d="M282 20 Q282 90 284 154" stroke="${dusk ? '#ffc890' : '#ffffff'}" stroke-width="2.4" fill="none" opacity=".45"/>`;
  const { ceilingLights, doorLights } = strings(lit);
  return `<defs><clipPath id="gr-glass"><rect x="216" y="24" width="66" height="116"/></clipPath>
      <radialGradient id="gr-bulbglow"><stop offset="0" stop-color="#fff1b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <radialGradient id="gr-neonglow"><stop offset="0" stop-color="#ffe6f2" stop-opacity=".8"/><stop offset="1" stop-color="#ffc8e0" stop-opacity="0"/></radialGradient>
      <radialGradient id="gr-warm"><stop offset="0" stop-color="#ffd8c0" stop-opacity=".85"/><stop offset=".4" stop-color="#ffb8a0" stop-opacity=".32"/><stop offset="1" stop-color="#ffb8a0" stop-opacity="0"/></radialGradient>
      <linearGradient id="gr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wallTop}"/><stop offset="1" stop-color="${wallBot}"/></linearGradient>
      <linearGradient id="gr-shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk ? '#ffc27a' : '#fff4cc'}" stop-opacity=".55"/><stop offset="1" stop-color="${dusk ? '#ffb36a' : '#fff4cc'}" stop-opacity="0"/></linearGradient>
      <radialGradient id="gr-spill"><stop offset="0" stop-color="${dusk ? '#ffc890' : '#fff6dc'}" stop-opacity=".55"/><stop offset="1" stop-color="${dusk ? '#ffc890' : '#fff6dc'}" stop-opacity="0"/></radialGradient>
      <filter id="gr-soft" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>
      <filter id="gr-sil" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .04  0 0 0 1 0"/><feGaussianBlur stdDeviation="${night ? 4 : 2.2}"/></filter>
      <linearGradient id="gr-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a22" stop-opacity="0"/><stop offset="1" stop-color="#5a3a22" stop-opacity=".18"/></linearGradient>
      <radialGradient id="gr-tvglow"><stop offset="0" stop-color="#7fb8ff" stop-opacity=".6"/><stop offset="1" stop-color="#7fb8ff" stop-opacity="0"/></radialGradient></defs>
    <rect width="360" height="176" fill="url(#gr-wall)"/>
    <rect y="12" width="360" height="10" fill="#000" opacity=".04"/>
    <rect width="360" height="10" fill="${ceiling}"/><rect y="9" width="360" height="3" fill="${trim}"/>
    <rect y="136" width="360" height="30" fill="url(#gr-base)"/>
    ${floor}
    <rect y="166" width="360" height="9" fill="${trim}"/><path d="M0 166 H360" stroke="#000" stroke-width="1" opacity=".1"/>
    <rect y="175" width="360" height="5" fill="#3a1e0c" opacity=".16"/>
    ${door(night)}
    ${pinkPoster}${painting}${planet(lit)}${sardinesAndSneaker}${surfPoster}${sneakerShelf}
    ${windowArt(time, look)}
    ${curtains(night)}
    ${loveMirror}${calendar}${radiator(night)}
    ${ceilingLights}${doorLights}
    ${look === 'winter' ? `<path d="M200 16 Q249 30 298 16" stroke="#2f6b3a" stroke-width="4" fill="none" stroke-linecap="round"/>${[[210, 20], [228, 24], [249, 25], [270, 24], [288, 20]].map(([x, y], i) => `<circle class="gr-bulb t${i % 3}" cx="${x}" cy="${y}" r="1.8" fill="${['#e8352f', '#ffd23f', '#2f8fe0'][i % 3]}"/>`).join('')}` : ''}
    ${beam}`;
}

/** Soft cast shadows for the things built in Grace's Room: their own shapes, blurred, falling on the
 * wall away from the window by day (longer at sunset), and soft all round under the lamps at night.
 * Drawn behind the furniture. */
export function roomShadows(items: { id: string; x: number; y: number; w: number; svg: string }[], time: YardTime): string {
  if (!items.length) return '';
  const night = time === 'night';
  const out = items.map((d) => {
    const s = d.w / 100;
    const cx = d.x + d.w / 2;
    const bottom = d.y + d.w * 0.9;
    const onWall = bottom < 196;
    const dir = Math.sign(cx - 249) || 1;
    const far = Math.min(1, Math.abs(cx - 249) / 140);
    if (onWall) {
      // Against the wall: the shape itself, pushed sideways and a touch down.
      const dx = night ? 0 : dir * (time === 'dusk' ? 14 : 8) * (0.5 + far);
      const dy = night ? 3 : 2;
      return `<g transform="translate(${(d.x + dx).toFixed(1)} ${(d.y + dy).toFixed(1)}) scale(${s})">${d.svg}</g>`;
    }
    // On the floor: a squashed copy of the shape lying back from the window.
    const skew = night ? 0 : dir * (time === 'dusk' ? 50 : 32);
    return `<g transform="translate(${d.x.toFixed(1)} ${bottom.toFixed(1)}) skewX(${skew}) scale(${s} ${(-s * 0.22).toFixed(3)}) translate(0 -96)">${d.svg}</g>`;
  }).join('');
  return `<g class="gr-shadows" filter="url(#gr-sil)" opacity="${night ? 0.32 : time === 'dusk' ? 0.52 : 0.42}" pointer-events="none" aria-hidden="true">${out}</g>`;
}

/** Light pools over the room's night shade: the pink lamp, the TV, the fairy lights. */
export function grGlow(opts: { lamp?: { x: number; y: number; w: number }; tv?: { x: number; y: number; w: number }; candle?: { x: number; y: number; w: number }; time: YardTime }): string {
  const strong = opts.time === 'night';
  const defs = `<defs><radialGradient id="gr-vig" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#2a1206" stop-opacity="0"/><stop offset="1" stop-color="#2a1206" stop-opacity="${strong ? 0.55 : opts.time === 'dusk' ? 0.28 : 0.14}"/></radialGradient>
    <linearGradient id="gr-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></linearGradient>
    <radialGradient id="gr-amber"><stop offset="0" stop-color="#ffd59a" stop-opacity=".9"/><stop offset=".4" stop-color="#ffb06a" stop-opacity=".35"/><stop offset="1" stop-color="#ffb06a" stop-opacity="0"/></radialGradient></defs>`;
  // The room's tone: warm cocoa dark at night, a golden wash at sunset, nothing by day.
  let s = defs + (strong ? '<rect class="yard-dark" width="360" height="300" fill="#2b1408" opacity=".36"/>' : opts.time === 'dusk' ? '<rect width="360" height="300" fill="#ff9a50" opacity=".1"/>' : '');
  if (!strong) {
    // Sun rays: a soft wide shaft from the open window down to the floor, with a few brighter streaks
    // that breathe slowly, and dust drifting in the light. Drawn over the furniture they pass.
    const dusk = opts.time === 'dusk';
    const end = dusk ? 'L352 270 L262 270' : 'L322 236 L248 236';
    s += `<path class="gr-shaft" d="M216 62 L282 62 ${end} Z" fill="url(#gr-shaft)" opacity="${dusk ? 0.5 : 0.42}"/>`;
    s += `<g class="gr-rays" fill="${dusk ? '#ffd2a0' : '#fffbe8'}">${[[222, 6], [238, 4], [256, 7], [270, 3.4]].map(([x, w], i) => {
      const k = dusk ? 1.05 : 0.5;
      const dy = (dusk ? 270 : 236) - 64;
      return `<path class="gr-ray r${i % 3}" d="M${x} 64 L${x + w} 64 L${(x + w + dy * k + 6).toFixed(0)} ${64 + dy} L${(x + dy * k).toFixed(0)} ${64 + dy} Z" opacity=".16"/>`;
    }).join('')}</g>`;
    s += `<g class="gr-motes" fill="#fff7dc">${[[248, 110], [262, 140], [276, 96], [258, 170], [290, 150], [270, 196], [284, 124], [300, 210], [244, 150]].map(([x, y], i) => `<circle class="gr-mote m${i % 3}" cx="${x + (dusk ? (y - 64) * 0.4 : 0)}" cy="${y}" r="${i % 2 ? 0.9 : 1.2}" opacity=".8"/>`).join('')}</g>`;
  } else {
    // Moonlight: one faint cool shaft, to set off the warm lamps.
    s += '<path d="M218 64 L280 64 L306 212 L246 212 Z" fill="#a9c8f0" opacity=".05"/>';
  }
  s += '<rect width="360" height="300" fill="url(#gr-vig)"/>';
  if (opts.time !== 'day') s += `<rect width="360" height="80" fill="url(#gr-wash)" opacity="${strong ? 0.5 : 0.3}"/><path d="M40 30 H80 V170 H40 Z" fill="url(#gr-wash)" opacity="${strong ? 0.25 : 0.12}"/>`;
  if (opts.candle && opts.time !== 'day') {
    const s2 = opts.candle.w / 100;
    s += `<circle class="gr-candleglow" cx="${(opts.candle.x + 46 * s2).toFixed(1)}" cy="${(opts.candle.y + 36 * s2).toFixed(1)}" r="34" fill="url(#gr-amber)" opacity="${strong ? 0.8 : 0.45}"/>`;
  }
  if (opts.time !== 'day') {
    // The fairy lights and the neon planet shine through the dark rather than dimming with the room.
    const { ceilingLights, doorLights } = strings(true);
    s += `<rect width="360" height="40" fill="#ffe7a8" opacity="${strong ? 0.1 : 0.05}"/><g opacity="${strong ? 0.9 : 0.6}">${ceilingLights}${doorLights}${planet(true, false)}</g>`;
  }
  if (opts.lamp) {
    const cx = opts.lamp.x + opts.lamp.w * 0.65;
    const cy = opts.lamp.y + opts.lamp.w * 0.3;
    s += `<circle class="gr-lampglow" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="84" fill="url(#gr-warm)" opacity="${strong ? 0.85 : 0.45}"/><ellipse class="gr-lampglow" cx="${(cx - 6).toFixed(1)}" cy="${(opts.lamp.y + opts.lamp.w * 0.95).toFixed(1)}" rx="46" ry="12" fill="url(#gr-amber)" opacity="${strong ? 0.6 : 0.3}"/>`;
  }
  if (opts.tv && opts.time !== 'day') {
    const cx = opts.tv.x + opts.tv.w * 0.5;
    const cy = opts.tv.y + opts.tv.w * 0.2;
    s += `<ellipse class="gr-tvglow" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="70" ry="56" fill="url(#gr-tvglow)" opacity="${strong ? 0.7 : 0.35}"/>`;
  }
  return `<g class="gr-glow" pointer-events="none">${s}</g>`;
}
