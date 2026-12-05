// Spring engine ported from the Motion Studies shared/motion.js.
// Same physics: semi-implicit Euler, 4 sub-steps per frame, frame time capped at 1/30 s,
// and critical damping (no overshoot) when the visitor prefers reduced motion.
// One requestAnimationFrame loop drives every registered component; it stops when none are registered.

export type Spring = { x: number; v: number; t: number; k: number; c: number };

/** A spring at value x with stiffness k and damping c ("stiffness damping" in the tokens). */
export const S = (x: number, k = 400, c = 30): Spring => ({ x, v: 0, t: x, k, c: prefersReducedMotion() ? 2 * Math.sqrt(k) : c });

export const tune = (s: Spring, k: number, c: number) => {
  s.k = k;
  s.c = prefersReducedMotion() ? 2 * Math.sqrt(k) : c;
};

export const step = (s: Spring, dt: number) => {
  const a = -s.k * (s.x - s.t) - s.c * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
};

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Component = { frame(dt: number): void; render(): void };
type Timer = { t: number; fn: () => void };

const comps = new Set<Component>();
const timers: Timer[] = [];
let raf = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min((now - last) / 1000, 1 / 30);
  last = now;
  for (let i = timers.length - 1; i >= 0; i--) {
    if ((timers[i].t -= dt) <= 0) timers.splice(i, 1)[0].fn();
  }
  const sub = 4;
  for (let k = 0; k < sub; k++) comps.forEach(c => c.frame(dt / sub));
  comps.forEach(c => c.render());
  raf = comps.size ? requestAnimationFrame(loop) : 0;
}

/** Adds a component to the shared loop. Returns the function that removes it. */
export function register(c: Component) {
  comps.add(c);
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  return () => {
    comps.delete(c);
  };
}

/** Runs fn after `sec` seconds of loop time (timers only advance while a component is registered). */
export function after(sec: number, fn: () => void) {
  const t = { t: sec, fn };
  timers.push(t);
  return t;
}

export function cancel(t: Timer | null | undefined) {
  if (!t) return;
  const i = timers.indexOf(t);
  if (i > -1) timers.splice(i, 1);
}

// Values copied from Motion Studies tokens.css and the component scripts.
export const SPRINGS = {
  // shared presets
  fade: [420, 32],
  // Side Nav: the hover pill's edges, the trailing edge makes it stretch
  navLead: [560, 34],
  navTrail: [220, 21],
  // Parallax Ticket (ticket.js + --ticket-flip)
  ticketTilt: [220, 18],
  ticketFlip: [170, 15],
  ticketGlare: [300, 26],
  ticketLift: [300, 18],
  // Fan Cards (fan.js)
  fanSpread: [220, 18],
  fanLift: [420, 20],
  fanScale: [420, 22],
} as const satisfies Record<string, readonly [number, number]>;

export const TICKET = { tilt: 14, depth: 12 } as const; // --ticket-tilt (deg), --ticket-depth (px)
