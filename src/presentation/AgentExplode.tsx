/**
 * AgentExplode — the robot (an "agent") bursts apart into the FIVE forces.
 *
 * Adapted from the pre-rendered exploded-robot technique: one transparent PNG
 * per limb, stacked in an SVG, slid apart along 2D vectors. Here the 8 limbs are
 * grouped into five clusters — Memory · Validation · Cost · Governance ·
 * Orchestration — that fly out to a pentagon and label themselves. The torso
 * stays as the residual "agent core." Animated with requestAnimationFrame
 * (assemble → explode → hold → reassemble, looping). Pass `still` (0..1) to
 * freeze at a fixed explode amount (used for screenshots).
 */
import { useEffect, useRef } from "react";

const BASE = import.meta.env.BASE_URL;
const W = 1100;
const H = 1400;
const CX = 550;
const CY = 700;
const R = 540; // explosion radius
const LABEL_CLEAR = 175; // label sits this far past the ring
const STAGGER = 0.22;
const VIEWBOX = "-700 -360 2500 2120";
const AMP = 18; // drift amplitude (coord units) once settled
const DRIFT_SPEED = 1.4; // rad / s

const CELL: Record<string, [number, number]> = {
  head: [528.42, 352.82],
  torso: [541.19, 748.25],
  armL: [734.25, 761.55],
  armR: [338.55, 753.99],
  handL: [849.87, 996.36],
  handR: [247.98, 1022.09],
  legL: [708.19, 1104.16],
  legR: [370.19, 1104.09],
};

type Group = { key: string; label: string; color: string; parts: string[]; dir: [number, number]; delay: number };

// Clusters follow anatomy: head up, each arm (with its hand) out to the side,
// each leg down. The torso stays as the residual core. Parts within a cluster
// translate RIGIDLY (by the cluster centroid) so an arm never detaches its hand.
const GROUPS: Group[] = [
  { key: "memory", label: "Memory", color: "#22d3ee", parts: ["head"], dir: [0, -1], delay: 0 },
  { key: "validation", label: "Validation", color: "#38bdf8", parts: ["armR", "handR"], dir: [-0.95, -0.28], delay: 0.06 },
  { key: "orchestration", label: "Orchestration", color: "#c084fc", parts: ["armL", "handL"], dir: [0.95, -0.28], delay: 0.06 },
  { key: "governance", label: "Governance", color: "#34d399", parts: ["legR"], dir: [-0.5, 0.86], delay: 0.12 },
  { key: "cost", label: "Cost", color: "#818cf8", parts: ["legL"], dir: [0.5, 0.86], delay: 0.12 },
];

// Paint order (back → front) so the assembled robot reads correctly.
const PAINT = ["legR", "legL", "torso", "armR", "armL", "handR", "handL", "head"];
const groupOf = (k: string) => GROUPS.find((g) => g.parts.includes(k));

const smoother = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const leadCell = (g: Group): [number, number] => {
  const s = g.parts.reduce((a, k) => [a[0] + CELL[k][0], a[1] + CELL[k][1]], [0, 0]);
  return [s[0] / g.parts.length, s[1] / g.parts.length];
};

// A single faded body part, tightly framed — used as a quiet motif at the
// bottom-middle of each force's slides (no explosion after the big reveal).
// Loose windows (≈820×640 centred on each cluster) so the part reads at its
// NATURAL scale — not a tight zoomed crop — just small and faint.
const PART_VIEW: Record<string, { parts: string[]; vb: string }> = {
  memory: { parts: ["head"], vb: "118 33 820 640" },
  validation: { parts: ["armR", "handR"], vb: "-117 568 820 640" },
  orchestration: { parts: ["armL", "handL"], vb: "382 559 820 640" },
  governance: { parts: ["legR"], vb: "-40 784 820 640" },
  cost: { parts: ["legL"], vb: "298 784 820 640" },
};

export function RobotPart({ force, opacity = 0.13 }: { force: string; opacity?: number }) {
  const cfg = PART_VIEW[force];
  if (!cfg) return null;
  return (
    <svg viewBox={cfg.vb} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block", opacity }}>
      {cfg.parts.map((p) => (
        <image key={p} href={`${BASE}robot/layers/${p}.png`} x="0" y="0" width={W} height={H} />
      ))}
    </svg>
  );
}

export function AgentExplode({ still, focus, bursts = 3 }: { still?: number; focus?: string; bursts?: number }) {
  const imgRefs = useRef<(SVGGElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const labelRefs = useRef<(SVGGElement | null)[]>([]);
  const zoomRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    // wobble (only once settled): gentle in/out breathing along each cluster's dir
    const wob = (gi: number, drift: number) => {
      if (drift <= 0) return 0;
      const ramp = Math.min(1, drift / 0.6);
      return ramp * AMP * Math.sin(drift * DRIFT_SPEED + gi * 1.3);
    };

    const apply = (t: number, drift: number) => {
      PAINT.forEach((key, i) => {
        const g = groupOf(key);
        let tx = 0;
        let ty = 0;
        if (g) {
          const e = smoother(clamp01((t - g.delay) / (1 - STAGGER)));
          const w = wob(GROUPS.indexOf(g), drift);
          // rigid: every part in the cluster shifts by the SAME centroid offset
          const [lx, ly] = leadCell(g);
          tx = (CX + g.dir[0] * R - lx) * e + g.dir[0] * w;
          ty = (CY + g.dir[1] * R - ly) * e + g.dir[1] * w;
        }
        imgRefs.current[i]?.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);
      });

      GROUPS.forEach((g, gi) => {
        const e = smoother(clamp01((t - g.delay) / (1 - STAGGER)));
        const w = wob(gi, drift);
        const [lx, ly] = leadCell(g);
        const px = lx + (CX + g.dir[0] * R - lx) * e + g.dir[0] * w;
        const py = ly + (CY + g.dir[1] * R - ly) * e + g.dir[1] * w;
        const line = lineRefs.current[gi];
        if (line) {
          line.setAttribute("x2", px.toFixed(1));
          line.setAttribute("y2", py.toFixed(1));
          line.style.opacity = (e * 0.45).toFixed(3);
        }
        const lab = labelRefs.current[gi];
        if (lab) {
          const sx = CX + g.dir[0] * (R + LABEL_CLEAR) + g.dir[0] * w;
          const sy = CY + g.dir[1] * (R + LABEL_CLEAR) + g.dir[1] * w;
          lab.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
          lab.style.opacity = clamp01((e - 0.45) / 0.4).toFixed(3);
        }
      });
    };

    // FOCUS MODE: robot is already exploded; do a single zoom into one part.
    if (focus) {
      const fg = GROUPS.find((g) => g.key === focus);
      apply(1, 0);
      if (fg) {
        const P: [number, number] = [CX + fg.dir[0] * R, CY + fg.dir[1] * R];
        const C: [number, number] = [550, 700]; // viewBox center
        const F = 2.1;
        const DELAY = 0.3;
        const DUR = 1.6;
        const setZoom = (z: number) => {
          const s = 1 + (F - 1) * z;
          const tx = (C[0] - s * P[0]) * z;
          const ty = (C[1] - s * P[1]) * z;
          zoomRef.current?.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(3)})`);
        };
        if (still !== undefined) {
          setZoom(1);
          return;
        }
        let raf = 0;
        let start = 0;
        const tick = (now: number) => {
          if (!start) start = now;
          const e = (now - start) / 1000;
          const z = e < DELAY ? 0 : clamp01((e - DELAY) / DUR);
          setZoom(smoother(z));
          if (z < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      }
      return;
    }

    if (still !== undefined) {
      apply(still, 0);
      return;
    }
    // Three bursts: the first two reassemble; the third stays exploded, then a
    // slight constant drift keeps it alive.
    let raf = 0;
    let start = 0;
    const WARM = 0.35;
    const EXPL = 1.15;
    const HOLD = 0.45;
    const RE = 0.9;
    const GAP = 0.2;
    const CYCLE = EXPL + HOLD + RE + GAP;
    const BURSTS = Math.max(1, bursts);
    const finalStart = (BURSTS - 1) * CYCLE;
    const tick = (now: number) => {
      if (!start) start = now;
      const e = (now - start) / 1000;
      let v: number;
      let drift = 0;
      if (e < WARM) {
        v = 0;
      } else {
        const e2 = e - WARM;
        if (e2 < finalStart) {
          const c = e2 % CYCLE;
          if (c < EXPL) v = c / EXPL;
          else if (c < EXPL + HOLD) v = 1;
          else if (c < EXPL + HOLD + RE) v = 1 - (c - EXPL - HOLD) / RE;
          else v = 0;
        } else {
          const e3 = e2 - finalStart;
          if (e3 < EXPL) {
            v = e3 / EXPL;
          } else {
            v = 1;
            drift = e3 - EXPL; // seconds since fully settled
          }
        }
      }
      apply(v, drift);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, focus, bursts]);

  return (
    <svg viewBox={VIEWBOX} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <filter id="ax-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="22" floodColor="#000" floodOpacity="0.5" />
        </filter>
      </defs>

      <g ref={(el) => { zoomRef.current = el; }}>
      {/* leader lines: core → cluster */}
      {GROUPS.map((g, gi) => (
        <line
          key={"l" + g.key}
          ref={(el) => {
            lineRefs.current[gi] = el;
          }}
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY}
          stroke={g.color}
          strokeWidth="4"
          strokeDasharray="4 12"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
      ))}

      {/* the flat limb layers */}
      {PAINT.map((key, i) => (
        <g
          key={key}
          ref={(el) => {
            imgRefs.current[i] = el;
          }}
          filter="url(#ax-shadow)"
        >
          <image href={`${BASE}robot/layers/${key}.png`} x="0" y="0" width={W} height={H} />
        </g>
      ))}

      {/* one label per force cluster */}
      {GROUPS.map((g, gi) => {
        const anchor = g.dir[0] < -0.25 ? "end" : g.dir[0] > 0.25 ? "start" : "middle";
        return (
          <g
            key={"t" + g.key}
            ref={(el) => {
              labelRefs.current[gi] = el;
            }}
            style={{ opacity: 0 }}
          >
            <circle cx="0" cy="-66" r="12" fill={g.color} />
            <text
              x="0"
              y="0"
              textAnchor={anchor}
              fontFamily='"Space Grotesk", system-ui, sans-serif'
              fontSize="76"
              fontWeight="700"
              letterSpacing="-1.2"
              fill={g.color}
              paintOrder="stroke"
              stroke="rgba(6,7,13,0.92)"
              strokeWidth="12"
            >
              {g.label}
            </text>
          </g>
        );
      })}
      </g>
    </svg>
  );
}
