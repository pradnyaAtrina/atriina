/**
 * The homepage picture is made of 100 capsules (a dot is a capsule with no length).
 * Each scene says where capsule `i` sits; Stage.tsx moves them from scene to scene.
 */
export const COUNT = 100;
export type Rgb = [number, number, number];
export type Cap = [x1: number, y1: number, x2: number, y2: number, width: number, color: Rgb];
export type Box = { x: number; y: number; w: number; h: number };
export type View = Box & {
  slots: Box[];
  /** Scroll progress inside the scene, 0 to 1. */ q: number;
  /** Seconds of motion so far; stands still when motion is paused. */ t: number;
  /** Like `t`, but runs faster while the demo works. */ run: number;
  picked: number;
  /** 0 to 1: how firmly the goal is held (contact scene). */ hold: number;
};

const rgb = (h: string): Rgb => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)) as Rgb;
const INK = rgb("#14153d"), COBALT = rgb("#2b45d4"), CYAN = rgb("#35c3ea"), VIOLET = rgb("#5a2bd6"), WHITE = rgb("#ffffff"), SKY = rgb("#8ea2ff"), PALE = rgb("#bfcaf2"), SLATE = rgb("#4a5cd0");

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => k * k * (3 - 2 * k);
/** A steady pseudo-random number for a capsule. */
export const rand = (i: number, salt = 0) => { const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return v - Math.floor(v); };
const TAU = Math.PI * 2;
const dot = (x: number, y: number, w: number, c: Rgb): Cap => [x, y, x, y, w, c];

/** One piece of the Atrina mark: 1 left arm, 2 right arm, 0 dot. */
function mark(piece: number, cx: number, cy: number, s: number, lift: number, [left, right, base]: Rgb[]): Cap {
  const X = (v: number) => cx + (v - 129) * s, Y = (v: number) => cy + (v - 128) * s;
  if (piece === 1) return [X(66), Y(107) - lift, X(129), Y(44) - lift, 84 * s, left];
  if (piece === 2) return [X(129), Y(44) - lift, X(191), Y(106) - lift, 84 * s, right];
  return dot(X(129), Y(211), 86 * s, base);
}

/** Point at distance share `u` around a rounded box. */
function around({ x, y, w, h }: Box, r: number, u: number): [number, number] {
  const a = w - 2 * r, b = h - 2 * r, c = (Math.PI * r) / 2;
  let d = (((u % 1) + 1) % 1) * (2 * a + 2 * b + 4 * c);
  const corner = (cx: number, cy: number, from: number): [number, number] => [cx + r * Math.cos(from + d / r), cy + r * Math.sin(from + d / r)];
  if (d < a) return [x + r + d, y]; d -= a;
  if (d < c) return corner(x + w - r, y + r, -Math.PI / 2); d -= c;
  if (d < b) return [x + w, y + r + d]; d -= b;
  if (d < c) return corner(x + w - r, y + h - r, 0); d -= c;
  if (d < a) return [x + w - r - d, y + h]; d -= a;
  if (d < c) return corner(x + r, y + h - r, Math.PI / 2); d -= c;
  if (d < b) return [x, y + h - r - d]; d -= b;
  return corner(x + r, y + r, Math.PI);
}

const beads = (colors: Rgb[]) => (i: number, v: View): Cap => {
  const gap = Math.min(24, v.x / 2), box = { x: v.x - gap, y: v.y - gap, w: v.w + 2 * gap, h: v.h + 2 * gap };
  const u = i / COUNT + v.run * 0.012, r = 44 + gap;
  const [x1, y1] = around(box, r, u), [x2, y2] = around(box, r, u + (i % 5 ? 0 : 0.006));
  return [x1, y1, x2, y2, Math.max(7, gap * 0.55), colors[i % colors.length]];
};

export const scenes: Record<string, (i: number, v: View) => Cap> = {
  /* The mark, with the first 24 pieces circling it. */
  hero(i, v) {
    const size = Math.min(v.w, v.h), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
    if (i < 24) {
      const ring = i % 2, a = (i / 24) * TAU + v.t * (ring ? 0.22 : -0.15), r = size * (ring ? 0.47 : 0.41);
      return dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, size * (0.014 + 0.026 * rand(i)), [CYAN, WHITE, SKY][i % 3]);
    }
    return mark(i % 3, cx, cy, size / 370, Math.sin(v.t * 1.6) * size * 0.022, [CYAN, SKY, WHITE]);
  },
  /* One mark for each department. */
  departments(i, v) {
    const n = Math.floor((i % 33) / 3), b = v.slots[n] ?? v, on = n === v.picked;
    const hop = Math.max(0, Math.sin(v.t * 1.5 - n * 0.55)) ** 6;
    return mark(i % 3, b.x + b.w / 2, b.y + b.h / 2, Math.min(b.w, b.h) / 268, b.h * (on ? 0.09 : 0.1 * hop), on ? [VIOLET, VIOLET, COBALT] : [WHITE, COBALT, INK]);
  },
  /* A line over each customer, with dots running along it. */
  work(i, v) {
    const b = v.slots[i % 4] ?? v, y = b.y + b.h / 2, r = b.h / 2, c = [COBALT, CYAN, VIOLET, INK][i % 4];
    if (i < 84) return [b.x + r, y, b.x + b.w - r, y, b.h, c];
    const u = (Math.floor(i / 4) / 4 + v.t * 0.14) % 1;
    return dot(b.x + r + u * (b.w - 2 * r), y, b.h * 0.5, WHITE);
  },
  /* 100 people: 80 lit, then only 37. */
  gap(i, v) {
    const s = Math.min(v.w, v.h) / 10, lit = mix(80, 37, ease(clamp((v.q - 0.2) / 0.55)));
    const on = clamp(lit - i), wave = Math.sin(v.t * 2 - (i % 10) * 0.4 - Math.floor(i / 10) * 0.4) * 0.04;
    const x = v.x + v.w / 2 + ((i % 10) - 4.5) * s, y = v.y + v.h / 2 + (Math.floor(i / 10) - 4.5) * s;
    return dot(x, y, s * (mix(0.36, 0.74, on) + wave), PALE.map((p, k) => mix(p, mix(VIOLET[k], COBALT[k], clamp((lit - 37) / 30)), on)) as Rgb);
  },
  /* Both launches start together; one stops at a quarter of the way. */
  tax(i, v) {
    const actual = i % 2, b = v.slots[actual] ?? v, months = clamp(v.q / 0.8) * 6, r = b.h / 2;
    const len = Math.max(b.h, (b.w * Math.min(months, actual ? 1.5 : 6)) / 6);
    return [b.x + r, b.y + r, b.x + len - r, b.y + r, b.h, actual ? CYAN : SLATE];
  },
  /* Loose records drift, then join one centre. */
  context(i, v) {
    const k = ease(clamp((v.q - 0.15) / 0.55)), size = Math.min(v.w, v.h), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
    const lx = v.x + v.w * rand(i, 1) + Math.sin(v.t * 0.7 + i) * 14, ly = v.y + v.h * rand(i, 2) + Math.cos(v.t * 0.6 + i * 2) * 14;
    const color = [CYAN, COBALT, VIOLET][i % 3];
    if (i === COUNT - 1) return dot(mix(lx, cx, k), mix(ly, cy, k), size * mix(0.05, 0.27, k), COBALT);
    const arm = i % 11, a = (arm / 11) * TAU + v.t * 0.12, step = Math.floor(i / 11);
    if (step < 3) {
      const r = size * 0.33;
      return [mix(lx, cx, k), mix(ly, cy, k), mix(lx + 26, cx + Math.cos(a) * r, k), mix(ly, cy + Math.sin(a) * r, k), size * mix(0.03, 0.045, k), mixRgb(color, CYAN, k)];
    }
    const spread = (step - 3) / 5, b = a + (spread - 0.5) * 0.5, r = size * (0.36 + 0.1 * (step % 2));
    return dot(mix(lx, cx + Math.cos(b) * r, k), mix(ly, cy + Math.sin(b) * r, k), size * (0.024 + 0.026 * rand(i)), color);
  },
  ask: beads([CYAN, COBALT, VIOLET]),
  screen: beads([CYAN, WHITE, SKY]),
  /* Work moves through the factory. Every fifth piece fails the test, loops back and passes. */
  factory(i, v) {
    const across = v.w > v.h, long = across ? v.w : v.h, thick = across ? v.h : v.w, r = thick * 0.13;
    if (i === 0) return [v.x + thick / 2, v.y + thick / 2, v.x + v.w - thick / 2, v.y + v.h - thick / 2, thick, WHITE];
    const bad = i % 5 === 2, loop = 0.16, p = ((i / COUNT + v.t * 0.035) % 1) * (1 + (bad ? loop : 0));
    const inLoop = bad && p > 0.5 && p < 0.5 + loop, u = !bad || p < 0.5 ? p : inLoop ? 0.5 : p - loop;
    let along = r * 1.8 + u * (long - r * 3.6), side = thick / 2 + ((i % 3) - 1) * thick * 0.27;
    if (inLoop) { const a = ((p - 0.5) / loop) * TAU, R = thick * (across ? 0.85 : 0.2); along -= Math.sin(a) * R; side -= (1 - Math.cos(a)) * R; }
    const color = bad && p > 0.42 && p < 0.5 + loop * 0.8 ? VIOLET : u < 0.5 ? SKY : u < 0.7 ? COBALT : CYAN;
    return dot(v.x + (across ? along : side), v.y + (across ? side : along), r * 2, color);
  },
  /* Three plans, drawn to scale. */
  plan(i, v) {
    const b = v.slots[i % 3] ?? v, w = Math.min(b.w, b.h), len = Math.max(w, b.w * ease(v.q));
    return [b.x + w / 2, b.y + b.h / 2, b.x + len - w / 2, b.y + b.h / 2, w, [CYAN, VIOLET, COBALT][i % 3]];
  },
  /* The goal climbs and slips, until someone holds it. */
  contact(i, v) {
    const thick = Math.min(v.w, v.h) * 0.13, R = thick * 1.15, pad = thick / 2, x1 = v.x + pad, y1 = v.y + v.h - pad, x2 = v.x + v.w - pad, y2 = v.y + R * 2 + pad;
    if (i < 50) return [x1, y1, x2, y2, thick, mixRgb(SKY, CYAN, v.hold)];
    const c = (v.t * 0.22) % 1, climb = c < 0.7 ? 0.12 + 0.66 * ease(c / 0.7) : 0.78 - 0.66 * ((c - 0.7) / 0.3) ** 2;
    const s = mix(climb, 0.93, v.hold), L = Math.hypot(x2 - x1, y2 - y1), off = R + thick / 2;
    return dot(mix(x1, x2, s) + ((y2 - y1) / L) * off, mix(y1, y2, s) - ((x2 - x1) / L) * off, R * 2, WHITE);
  },
};
export function mixRgb(a: Rgb, b: Rgb, k: number): Rgb { return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; }
