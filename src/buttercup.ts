// Buttercup the bunny: Grace's lop-eared bunny, and Grace's favourite animal.
// Drawn from a photo of the real Buttercup: a white lop with grey-and-black
// mottled patches over her back, dark floppy ears that hang down past her
// cheeks, and dark smudges round her eyes and nose.
// Drawn side-on, facing right, feet at (0,0), about 40 units tall and 52 wide.

const WHITE = '#f8f5f0';
const SHADE = '#e4ded6';
const LINE = '#4a4547';
const DARK = '#3a3537';
const GREY = '#7d777a';
const EAR_IN = '#5c5557';

/** Buttercup, drawn from a photo of the real Buttercup. */
export const BUTTERCUP = `
  <g class="bc-tail"><circle cx="-22" cy="-15" r="5.6" fill="${WHITE}" stroke="${LINE}" stroke-width="1.4"/>
    <path d="M-24 -17 q2 -2 4 0" stroke="${SHADE}" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
  <path d="M-21 -4 C-26 -16 -20 -31 -4 -32 C8 -33 16 -24 15 -12 C14 -4 10 -1 4 -1 L-16 -1 C-19 -1 -20 -2 -21 -4 Z" fill="${WHITE}" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round"/>
  <g class="bc-spots">
    <path d="M-17 -24 C-15 -30 -6 -33 1 -32 C7 -31 10 -27 8 -24 C5 -22 2 -26 -1 -23 C-4 -20 -7 -24 -10 -21 C-13 -18 -18 -20 -17 -24 Z" fill="${GREY}"/>
    <path d="M-13 -28 C-10 -31 -3 -32 1 -30 C-1 -27 -5 -26 -8 -27 C-10 -26 -12 -26 -13 -28 Z" fill="${DARK}"/>
    <ellipse cx="-20" cy="-17" rx="2.2" ry="3.4" fill="${GREY}"/>
    <ellipse cx="11" cy="-20" rx="2.6" ry="1.8" fill="${GREY}" transform="rotate(30 11 -20)"/>
    <circle cx="-6" cy="-19" r="1.7" fill="${GREY}"/><circle cx="-13" cy="-15" r="1.4" fill="${GREY}"/>
    <circle cx="2" cy="-20" r="1.2" fill="${DARK}"/><circle cx="-17" cy="-11" r="1" fill="${GREY}"/>
    <circle cx="5" cy="-17" r=".9" fill="${GREY}"/><circle cx="-9" cy="-23" r="1" fill="${DARK}"/>
  </g>
  <ellipse cx="-9" cy="-1.4" rx="9.5" ry="2.8" fill="${WHITE}" stroke="${LINE}" stroke-width="1.3"/>
  <ellipse cx="11" cy="-1.6" rx="4.2" ry="2.2" fill="${WHITE}" stroke="${LINE}" stroke-width="1.2"/>
  <g class="bc-head">
    <path d="M18 -31 C22 -33 25 -30 24 -25 C23 -22 21 -22 20 -25 Z" fill="${DARK}" stroke="${LINE}" stroke-width="1.2"/>
    <ellipse cx="17" cy="-21" rx="11.5" ry="10.5" fill="${WHITE}" stroke="${LINE}" stroke-width="1.6"/>
    <path d="M14 -30 C18 -32 23 -30 24 -26 C22 -25 19 -26 17 -24 C14 -24 12 -27 14 -30 Z" fill="${GREY}"/>
    <ellipse cx="19.5" cy="-24.4" rx="4" ry="3.6" fill="${GREY}"/>
    <path d="M24.5 -21 C27 -20.5 28.2 -18.5 27.6 -16.6 C25.4 -16 23.6 -17.4 23.4 -19.2 Z" fill="${GREY}"/>
    <g class="bc-eyes"><circle cx="19.8" cy="-24.4" r="2.5" fill="#141214"/><circle cx="20.6" cy="-25.4" r=".9" fill="#fff"/></g>
    <path d="M26.6 -19.4 q1.2 .6 1 1.8 q-1.2 .2 -1.8 -.6 Z" fill="#d79aa2"/>
    <path d="M26.6 -16.6 q-1 1.4 -2.6 1" stroke="${LINE}" stroke-width=".8" fill="none" stroke-linecap="round"/>
    <g stroke="${DARK}" stroke-width=".5" fill="none" stroke-linecap="round" opacity=".7">
      <path d="M26 -18 Q31 -20 35 -20 M26 -17.4 Q31 -17 34.5 -15.6 M26 -16.8 Q30 -14.6 32.5 -12"/>
    </g>
  </g>
  <g class="bc-ear">
    <path d="M8 -30 C9 -35 15 -35 16 -30 C17.5 -24 17 -15 15 -9.5 C13.5 -6.5 8.5 -6.5 7.6 -10 C6 -16 6.6 -24 8 -30 Z" fill="${DARK}" stroke="${LINE}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M11.4 -27 C13 -22 13 -15 11.4 -10.8" stroke="${EAR_IN}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`;

/** Things that happen when you tap Buttercup on the map. */
export const BUTTERCUP_LINES = [
  'Buttercup! Grace’s favourite bunny.',
  'Buttercup did a binky. Pure joy.',
  'Micah and Buttercup touched noses. Gently.',
  'Buttercup flopped over. Very happy bunny.',
  'Buttercup found the best clover. Of course.',
];

/** Toasts for when Micah comes over to see Buttercup in the yard. */
export const BUTTERCUP_YARD = [
  'Buttercup did a happy binky!',
  'Nose boop. Buttercup approves.',
  'Buttercup flopped next to Micah.',
  'Buttercup found the sweetest clover.',
  'Micah is very gentle with Buttercup.',
];
