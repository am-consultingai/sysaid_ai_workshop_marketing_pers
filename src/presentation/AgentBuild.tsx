/**
 * AgentBuild — the whole robot IS the agent (labelled, large, above it). It bursts
 * RADIALLY into the four pieces that compose a build (Cowork ↑ · Connector ← ·
 * Skill → · MCP ↓) and reassembles on a loop — a clean, symmetric explosion. A
 * beam fires from it into the Artifact it feeds — a static bar chart on a monitor
 * sitting in the clear lower-right diagonal. Reuses the pre-rendered exploded-robot
 * PNG-layer technique on the deck's dark brand.
 */
import { useEffect, useRef } from "react";

const BASE = import.meta.env.BASE_URL;
const W = 1100;
const H = 1400;
const CX = 550; // robot-local centre
const CY = 700;
// R must exceed the parts' natural spread (legs sit ~404 from centre) so every
// part bursts OUTWARD; the 0.46 robot scale keeps it small on screen.
const R = 520; // explosion radius (local units)
const LABEL_CLEAR = 120;
const STAGGER = 0.16;
const ROBOT_CX = 1580; // scene x of the robot centre (Agent label sits above this)

const VIEWBOX = "0 0 2560 1440";
const ROBOT_TF = "translate(1327 328) scale(0.46)"; // small, centred (clear of title)

// Beam (agent → artifact) + monitor geometry, in scene coords. The robot explodes
// on the cardinal axes, so the artifact lives in the free lower-right diagonal.
const BEAM_D = "M1690 770 Q1770 875 1842 985";
const SCREEN = { x: 1820, y: 980, w: 420, h: 220 }; // inner screen
const MON_CX = SCREEN.x + SCREEN.w / 2;
const BAR_BASE_Y = SCREEN.y + SCREEN.h - 22;
const BARS = [80, 132, 102, 176, 140, 116]; // static heights
const BAR_W = 44;
const BAR_GAP = 18;
const BAR_X0 = SCREEN.x + 34;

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

// Symmetric, cardinal explosion: head up, each arm to a side, legs down.
const GROUPS: Group[] = [
  { key: "cowork", label: "Cowork", color: "#22d3ee", parts: ["head"], dir: [0, -1], delay: 0 },
  { key: "connector", label: "Connector", color: "#34d399", parts: ["armR", "handR"], dir: [-0.97, -0.06], delay: 0.07 },
  { key: "skill", label: "Skill", color: "#38bdf8", parts: ["armL", "handL"], dir: [0.97, -0.06], delay: 0.07 },
  { key: "mcp", label: "MCP", color: "#818cf8", parts: ["legL", "legR"], dir: [0, 1], delay: 0.12 },
];

const PAINT = ["legR", "legL", "torso", "armR", "armL", "handR", "handL", "head"];
const groupOf = (k: string) => GROUPS.find((g) => g.parts.includes(k));
const smoother = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const leadCell = (g: Group): [number, number] => {
  const s = g.parts.reduce((a, k) => [a[0] + CELL[k][0], a[1] + CELL[k][1]], [0, 0]);
  return [s[0] / g.parts.length, s[1] / g.parts.length];
};

export function AgentBuild() {
  const imgRefs = useRef<(SVGGElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const labelRefs = useRef<(SVGGElement | null)[]>([]);
  const beamRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const applyExplosion = (t: number) => {
      PAINT.forEach((key, i) => {
        const g = groupOf(key);
        let tx = 0;
        let ty = 0;
        if (g) {
          const e = smoother(clamp01((t - g.delay) / (1 - STAGGER)));
          const [lx, ly] = leadCell(g);
          tx = (CX + g.dir[0] * R - lx) * e;
          ty = (CY + g.dir[1] * R - ly) * e;
        }
        imgRefs.current[i]?.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);
      });

      GROUPS.forEach((g, gi) => {
        const e = smoother(clamp01((t - g.delay) / (1 - STAGGER)));
        const [lx, ly] = leadCell(g);
        const px = lx + (CX + g.dir[0] * R - lx) * e;
        const py = ly + (CY + g.dir[1] * R - ly) * e;
        const line = lineRefs.current[gi];
        if (line) {
          line.setAttribute("x2", px.toFixed(1));
          line.setAttribute("y2", py.toFixed(1));
          line.style.opacity = (e * 0.5).toFixed(3);
        }
        const lab = labelRefs.current[gi];
        if (lab) {
          const sx = CX + g.dir[0] * (R + LABEL_CLEAR);
          const sy = CY + g.dir[1] * (R + LABEL_CLEAR);
          lab.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
          lab.style.opacity = clamp01((e - 0.45) / 0.4).toFixed(3);
        }
      });
    };

    let raf = 0;
    let start = 0;
    const WARM = 0.4;
    const EXPL = 1.3;
    const HOLD = 1.7;
    const RE = 1.0;
    const GAP = 0.5;
    const CYCLE = EXPL + HOLD + RE + GAP;

    const tick = (now: number) => {
      if (!start) start = now;
      const e = (now - start) / 1000;
      let v: number;
      if (e < WARM) v = 0;
      else {
        const c = (e - WARM) % CYCLE;
        if (c < EXPL) v = c / EXPL;
        else if (c < EXPL + HOLD) v = 1;
        else if (c < EXPL + HOLD + RE) v = 1 - (c - EXPL - HOLD) / RE;
        else v = 0;
      }
      applyExplosion(v);
      beamRef.current?.setAttribute("stroke-dashoffset", (-e * 70).toFixed(1));
      raf = requestAnimationFrame(tick);
    };

    applyExplosion(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg viewBox={VIEWBOX} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <filter id="ab-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="22" floodColor="#000" floodOpacity="0.5" />
        </filter>
        <linearGradient id="ab-bar" x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>

      {/* ── PERSISTENT: "Agent" label for the whole robot (large, above it) ── */}
      <line x1={ROBOT_CX} y1="248" x2={ROBOT_CX} y2="372" stroke="#eaf2fb" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
      <text
        x={ROBOT_CX}
        y="208"
        textAnchor="middle"
        fontFamily='"Space Grotesk", system-ui, sans-serif'
        fontSize="104"
        fontWeight="700"
        letterSpacing="-2"
        fill="#eaf2fb"
        stroke="rgba(6,7,13,0.92)"
        strokeWidth="10"
        paintOrder="stroke"
      >
        Agent
      </text>

      {/* ── PERSISTENT: the artifact — a static bar chart on a computer monitor ── */}
      <g filter="url(#ab-shadow)">
        <rect x={SCREEN.x - 20} y={SCREEN.y - 20} width={SCREEN.w + 40} height={SCREEN.h + 40} rx="20" fill="#0b0f19" stroke="#22d3ee" strokeOpacity="0.5" strokeWidth="4" />
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx="8" fill="#0f1422" />
        <rect x={MON_CX - 20} y={SCREEN.y + SCREEN.h + 20} width="40" height="40" fill="#1a2233" />
        <rect x={MON_CX - 90} y={SCREEN.y + SCREEN.h + 56} width="180" height="16" rx="8" fill="#1a2233" />
      </g>
      <circle cx={SCREEN.x + 20} cy={SCREEN.y + 20} r="6" fill="#34d399" />
      <circle cx={SCREEN.x + 42} cy={SCREEN.y + 20} r="6" fill="#22d3ee" opacity="0.5" />
      <line x1={SCREEN.x + 18} y1={BAR_BASE_Y} x2={SCREEN.x + SCREEN.w - 18} y2={BAR_BASE_Y} stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="2" />
      {BARS.map((h, i) => (
        <rect key={i} x={BAR_X0 + i * (BAR_W + BAR_GAP)} y={BAR_BASE_Y - h} width={BAR_W} height={h} rx="6" fill="url(#ab-bar)" />
      ))}
      <text
        x={MON_CX}
        y={SCREEN.y + SCREEN.h + 140}
        textAnchor="middle"
        fontFamily='"Space Grotesk", system-ui, sans-serif'
        fontSize="58"
        fontWeight="700"
        letterSpacing="-1"
        fill="#22d3ee"
        stroke="rgba(6,7,13,0.92)"
        strokeWidth="10"
        paintOrder="stroke"
      >
        Artifact
      </text>

      {/* ── THE ROBOT (small, centred) ── */}
      <g transform={ROBOT_TF}>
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

        {PAINT.map((key, i) => (
          <g
            key={key}
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            filter="url(#ab-shadow)"
          >
            <image href={`${BASE}robot/layers/${key}.png`} x="0" y="0" width={W} height={H} />
          </g>
        ))}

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

      {/* ── PERSISTENT: the beam from the agent that feeds the artifact (on top) ── */}
      <path d={BEAM_D} fill="none" stroke="url(#ab-beam)" strokeWidth="22" strokeLinecap="round" opacity="0.18" />
      <path
        ref={(el) => {
          beamRef.current = el;
        }}
        d={BEAM_D}
        fill="none"
        stroke="url(#ab-beam)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="16 22"
      />
      <circle cx="1842" cy="985" r="10" fill="#22d3ee" />
    </svg>
  );
}
