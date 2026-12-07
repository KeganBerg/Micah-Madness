// Moving things around Micah's Yard: press on anything built and drag it somewhere new.
// Works with a finger or a mouse. Coordinates are the yard's 360x300 SVG space.
import { bottomOf, clampSpot, type Decor } from './yard';

export interface ArrangeHooks {
  /** Picked something up. */
  onLift?: (id: string) => void;
  /** Put it down at (x, y), its new top-left corner. */
  onDrop: (id: string, x: number, y: number) => void;
}

/** Lets the player drag the built items in `svgEl`. `placed` says where each one stands now. Returns a stop function. */
export function startArrange(svgEl: SVGSVGElement, placed: Decor[], hooks: ArrangeHooks): () => void {
  const layer = svgEl.querySelector<SVGGElement>('.yard-layer')!;
  const spots = new Map(placed.map((d) => [d.id, { d, x: d.x, y: d.y }]));
  let drag: { id: string; el: SVGGElement; inner: SVGGElement; dx: number; dy: number; pointer: number; moved: boolean } | null = null;

  const toSvg = (e: PointerEvent) => {
    const m = svgEl.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  };

  /** Where a thing touches the ground: items say so; Micah and Yoshi stand at their own spot. */
  const depth = (el: SVGGElement): number =>
    el.dataset.bottom !== undefined ? Number(el.dataset.bottom) : (el.transform?.baseVal?.consolidate()?.matrix.f ?? 0);

  /** Back-to-front by where each thing touches the ground, so things in front cover things behind. */
  const restack = () => {
    const kids = [...layer.children] as SVGGElement[];
    const sorted = [...kids].sort((a, b) => depth(a) - depth(b));
    if (sorted.every((el, i) => el === kids[i])) return;
    for (const el of sorted) layer.appendChild(el);
  };

  const down = (e: PointerEvent) => {
    if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const el = (e.target as Element).closest<SVGGElement>('.yard-item');
    const id = el?.dataset.id;
    const spot = id ? spots.get(id) : undefined;
    if (!el || !id || !spot) return;
    e.preventDefault();
    const p = toSvg(e);
    drag = { id, el, inner: el.firstElementChild as SVGGElement, dx: p.x - spot.x, dy: p.y - spot.y, pointer: e.pointerId, moved: false };
    try {
      svgEl.setPointerCapture(e.pointerId);
    } catch {
      /* some browsers refuse capture on SVG; moves still arrive while the finger is over the yard */
    }
    el.classList.add('lifted');
    hooks.onLift?.(id);
  };

  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    e.preventDefault();
    const spot = spots.get(drag.id)!;
    const p = toSvg(e);
    const [x, y] = clampSpot(spot.d, p.x - drag.dx, p.y - drag.dy);
    if (x === spot.x && y === spot.y) return;
    spot.x = x;
    spot.y = y;
    drag.moved = true;
    drag.inner.setAttribute('transform', `translate(${x} ${y}) scale(${spot.d.w / 100})`);
    drag.el.dataset.bottom = String(bottomOf(spot.d, y));
    restack();
  };

  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    const { id, el, moved } = drag;
    drag = null;
    el.classList.remove('lifted');
    const spot = spots.get(id)!;
    if (moved) hooks.onDrop(id, spot.x, spot.y);
  };

  svgEl.addEventListener('pointerdown', down);
  svgEl.addEventListener('pointermove', move);
  svgEl.addEventListener('pointerup', up);
  svgEl.addEventListener('pointercancel', up);
  return () => {
    svgEl.removeEventListener('pointerdown', down);
    svgEl.removeEventListener('pointermove', move);
    svgEl.removeEventListener('pointerup', up);
    svgEl.removeEventListener('pointercancel', up);
  };
}
