// Photo mode for Micah's Yard: snaps the live scene (with whatever Micah and Yoshi are doing,
// the lights and the falling snow), puts it in a frame with a caption and hands it to the
// phone's share sheet, or downloads it.

import type { Season } from './season';
import { shareBlob } from './share';

export type PhotoFrame = 'polaroid' | 'festive' | 'plain';

export const FRAMES: { id: PhotoFrame; name: string }[] = [
  { id: 'polaroid', name: 'Snapshot' },
  { id: 'festive', name: 'Festive' },
  { id: 'plain', name: 'No frame' },
];

/** Short captions that fit the moment. The first is the default. */
export function captionsFor(opts: { area: string; areaName: string; snowy: boolean; season?: Season; date: Date }): string[] {
  const m = opts.date.getMonth();
  const d = opts.date.getDate();
  const out: string[] = [];
  if (m === 11 && d <= 25) out.push('Merry Christmas!');
  else if ((m === 11 && d > 25) || (m === 0 && d <= 6)) out.push('Happy New Year!');
  if (opts.snowy) out.push('Snow day!');
  else if (opts.season === 'fall') out.push('Leaf day!');
  else if (opts.season === 'spring') out.push('Spring sniffs');
  if (opts.area === 'yoshi') out.push('Micah and Yoshi');
  if (opts.area === 'living') out.push('Cozy night in');
  if (opts.area === 'room') out.push('Nap by the window');
  out.push(opts.area === 'yoshi' || opts.area === 'room' ? opts.areaName : `Micah’s ${opts.areaName}`, 'Micah and Buttercup', 'Good girl!', 'She ate it.');
  return [...new Set(out)];
}

/** The frame that suits today: festive in the holidays, a snapshot otherwise. */
export const defaultFrame = (date: Date): PhotoFrame =>
  date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 6) ? 'festive' : 'polaroid';

/** Style properties that animations and classes change, copied onto the snapshot so it looks
 * exactly like the frame on screen (the copy is drawn without the page's stylesheet). */
const PROPS = ['opacity', 'transform', 'transform-origin', 'transform-box', 'visibility', 'display', 'fill', 'stroke', 'stroke-width', 'paint-order'] as const;
const TEXT_PROPS = ['font-family', 'font-size', 'font-weight'] as const;

function toDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) return Promise.resolve(url);
  return fetch(url)
    .then((r) => r.blob())
    .then(
      (b) =>
        new Promise<string>((res, rej) => {
          const fr = new FileReader();
          fr.onload = () => res(String(fr.result));
          fr.onerror = rej;
          fr.readAsDataURL(b);
        }),
    );
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

/** A frozen copy of the scene as a standalone SVG document. */
export async function freezeScene(scene: SVGSVGElement, w: number, h: number): Promise<string> {
  const copy = scene.cloneNode(true) as SVGSVGElement;
  const src = [scene, ...scene.querySelectorAll('*')];
  const dst = [copy, ...copy.querySelectorAll('*')];
  src.forEach((el, i) => {
    const out = dst[i] as SVGElement;
    if (!el.hasAttribute('class') && el.tagName !== 'text') return;
    const cs = getComputedStyle(el);
    const props: readonly string[] = el.tagName === 'text' ? [...PROPS, ...TEXT_PROPS] : PROPS;
    let style = '';
    for (const p of props) {
      const v = cs.getPropertyValue(p);
      if (v) style += `${p}:${v};`;
    }
    out.setAttribute('style', style);
  });
  // Empty build spots are for playing, not for photos.
  copy.querySelectorAll('.yard-spot').forEach((n) => n.remove());
  copy.removeAttribute('class');
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', String(w));
  copy.setAttribute('height', String(h));
  // A standalone SVG can't reach other files, so pictures go in as data.
  await Promise.all(
    [...copy.querySelectorAll('image')].map(async (img) => {
      const href = img.getAttribute('href') ?? img.getAttribute('xlink:href');
      if (!href) return;
      try {
        img.setAttribute('href', await toDataUrl(href.startsWith('data:') ? href : new URL(href, location.href).href));
      } catch {
        /* leave it as is */
      }
    }),
  );
  return new XMLSerializer().serializeToString(copy);
}

/** Draws the live scene (and the snow over it) onto a canvas, `scale` times its 360x300 size. */
export async function snapScene(scene: SVGSVGElement, snow: HTMLCanvasElement | null, scale = 3): Promise<HTMLCanvasElement> {
  const vb = scene.viewBox.baseVal;
  const w = Math.round((vb?.width || 360) * scale);
  const h = Math.round((vb?.height || 300) * scale);
  const markup = await freezeScene(scene, w, h);
  const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  try {
    const img = await loadImage(url);
    await img.decode?.().catch(() => {});
    // Safari can paint an SVG's own pictures a beat late: draw once, wait, draw for real.
    ctx.drawImage(img, 0, 0, w, h);
    await new Promise((r) => setTimeout(r, 60));
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
  } finally {
    URL.revokeObjectURL(url);
  }
  if (snow && snow.width) ctx.drawImage(snow, 0, 0, w, h);
  return c;
}

const DISPLAY = "'Lilita One', 'Arial Rounded MT Bold', sans-serif";
const BODY = "'Nunito', 'Helvetica Neue', Arial, sans-serif";
const BULBS = ['#e8352f', '#ffd23f', '#3fae5a', '#2f8fe0', '#ffffff'];

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Shrinks the font until the caption fits the width. */
function fitText(ctx: CanvasRenderingContext2D, text: string, size: number, font: string, maxW: number): void {
  let s = size;
  ctx.font = `${s}px ${font}`;
  while (s > 24 && ctx.measureText(text).width > maxW) {
    s -= 4;
    ctx.font = `${s}px ${font}`;
  }
}

/** Puts the snapshot in its frame with the caption. Returns a PNG. */
export async function framePhoto(shot: HTMLCanvasElement, frame: PhotoFrame, caption: string, date = new Date()): Promise<Blob | null> {
  try {
    await document.fonts?.ready;
  } catch {
    /* fonts are a nice-to-have */
  }
  const sw = shot.width;
  const sh = shot.height;
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const when = date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  if (frame === 'plain') {
    c.width = sw;
    c.height = sh;
    ctx.drawImage(shot, 0, 0);
    ctx.textAlign = 'left';
    ctx.lineJoin = 'round';
    if (caption) {
      fitText(ctx, caption, 76, DISPLAY, sw - 80);
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#173a52';
      ctx.strokeText(caption, 40, sh - 92);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(caption, 40, sh - 92);
    }
    ctx.font = `800 30px ${BODY}`;
    ctx.lineWidth = 6;
    ctx.strokeText('Micah Madness', 40, sh - 40);
    ctx.fillText('Micah Madness', 40, sh - 40);
  } else {
    const pad = 54;
    const top = frame === 'festive' ? 110 : pad;
    const foot = 250;
    c.width = sw + pad * 2;
    c.height = top + sh + foot;
    const W = c.width;
    const H = c.height;
    if (frame === 'festive') {
      ctx.fillStyle = '#e0302a';
      ctx.fillRect(0, 0, W, H);
      // Candy-cane edge
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.rect(18, 18, W - 36, H - 36);
      ctx.clip('evenodd');
      ctx.fillStyle = '#ffffff';
      for (let x = -H; x < W + H; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 28, 0);
        ctx.lineTo(x + 28 + H, H);
        ctx.lineTo(x + H, H);
        ctx.fill();
      }
      ctx.restore();
      // A string of lights across the top
      ctx.strokeStyle = '#2d3b45';
      ctx.lineWidth = 4;
      const n = 6;
      const span = (W - 60) / n;
      ctx.beginPath();
      for (let k = 0; k < n; k++) {
        const ax = 30 + k * span;
        ctx.moveTo(ax, 40);
        ctx.quadraticCurveTo(ax + span / 2, 84, ax + span, 40);
      }
      ctx.stroke();
      let b = 0;
      for (let k = 0; k < n; k++) {
        const ax = 30 + k * span;
        for (let j = 1; j <= 3; j++) {
          const t = j / 4;
          const x = (1 - t) ** 2 * ax + 2 * (1 - t) * t * (ax + span / 2) + t * t * (ax + span);
          const y = (1 - t) ** 2 * 40 + 2 * (1 - t) * t * 84 + t * t * 40;
          const col = BULBS[b++ % BULBS.length];
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.arc(x, y + 14, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#2d3b45';
          ctx.fillRect(x - 5, y - 2, 10, 8);
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.ellipse(x, y + 14, 8, 12, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      ctx.fillStyle = '#fffdf8';
      ctx.fillRect(0, 0, W, H);
    }
    ctx.save();
    roundRect(ctx, pad, top, sw, sh, 18);
    ctx.clip();
    ctx.drawImage(shot, pad, top);
    ctx.restore();
    const ink = frame === 'festive' ? '#ffffff' : '#142330';
    const soft = frame === 'festive' ? '#ffd9d6' : '#5d6f7c';
    ctx.textAlign = 'center';
    const capY = top + sh + (caption ? 118 : 100);
    if (caption) {
      fitText(ctx, caption, 92, DISPLAY, W - 120);
      ctx.fillStyle = ink;
      ctx.fillText(caption, W / 2, capY);
    }
    ctx.font = `800 32px ${BODY}`;
    ctx.fillStyle = soft;
    ctx.fillText(`${when}  ·  Micah Madness`, W / 2, capY + (caption ? 66 : 0));
  }
  return new Promise((res) => c.toBlob((b) => res(b), 'image/png'));
}

/** Share sheet on phones, a download everywhere else. */
export const savePhoto = (blob: Blob) => shareBlob(blob, 'micah-yard.png', 'From Micah’s Yard in Micah Madness');

/** True when this browser can hand a picture to the share sheet. */
export function canSharePhoto(): boolean {
  try {
    const f = new File([new Blob()], 'x.png', { type: 'image/png' });
    return !!navigator.canShare?.({ files: [f] });
  } catch {
    return false;
  }
}
