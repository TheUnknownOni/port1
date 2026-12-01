/**
 * Master scroll choreography — the single source of truth for the 3D journey.
 * Each keyframe maps a scroll-progress value (0 → 1) to a camera position,
 * prism position/rotation, spectrum fan spread and beam convergence.
 * Values are interpolated with smoothstep easing — never linear.
 */

export interface ChoreoState {
  cam: [number, number, number];
  prism: [number, number, number];
  rotY: number;
  /** 0 = collapsed · 1 = full spectral fan */
  fan: number;
  /** 0 = dispersed · 1 = converged white beam */
  converge: number;
}

interface ChoreoKey extends ChoreoState {
  p: number;
}

const KEYS: ChoreoKey[] = [
  // 0 · Hero — prism centre-stage, beam dispersing
  { p: 0.0, cam: [0, 0.15, 8.4], prism: [0, 0, 0], rotY: 0.4, fan: 0.55, converge: 0 },
  { p: 0.14, cam: [0, 0.15, 8.4], prism: [0, 0, 0], rotY: 0.4, fan: 0.55, converge: 0 },
  // 1 · About / Evolution — prism drifts right, dispersion widens
  { p: 0.3, cam: [0.8, 0.3, 7.4], prism: [1.7, 0.25, -0.6], rotY: 1.6, fan: 0.8, converge: 0 },
  // 2 · Services — prism left, fan fully open (one band per discipline)
  { p: 0.45, cam: [-0.8, 0, 7.8], prism: [-1.8, 0, -1.2], rotY: 2.8, fan: 1, converge: 0 },
  // 3 · Tech Stack — prism recedes, camera pulls back for the arsenal
  { p: 0.58, cam: [0, 0.4, 9.6], prism: [0, 0.5, -2.6], rotY: 4.2, fan: 0.7, converge: 0 },
  // 4 · Projects — prism far right, camera dives toward the panels
  { p: 0.75, cam: [0.5, 0, 7.0], prism: [2.1, 0, -1.4], rotY: 5.4, fan: 0.9, converge: 0 },
  // 5 · Certification — prism returns to centre
  { p: 0.86, cam: [0, 0, 6.4], prism: [0, 0, -0.8], rotY: 6.28, fan: 0.25, converge: 0.6 },
  // 6 · Contact — spectrum re-converges into a single white beam
  { p: 1.0, cam: [0, 0, 8.0], prism: [0, 0, -1.6], rotY: 6.6, fan: 0, converge: 1 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerp3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** Sample the choreography at scroll progress `p` (clamped 0 → 1). */
export function sampleChoreo(p: number): ChoreoState {
  const clamped = Math.min(1, Math.max(0, p));
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const t = smooth((clamped - a.p) / (b.p - a.p || 1));
      return {
        cam: lerp3(a.cam, b.cam, t),
        prism: lerp3(a.prism, b.prism, t),
        rotY: lerp(a.rotY, b.rotY, t),
        fan: lerp(a.fan, b.fan, t),
        converge: lerp(a.converge, b.converge, t),
      };
    }
  }
  const last = KEYS[KEYS.length - 1];
  return {
    cam: last.cam,
    prism: last.prism,
    rotY: last.rotY,
    fan: last.fan,
    converge: last.converge,
  };
}
