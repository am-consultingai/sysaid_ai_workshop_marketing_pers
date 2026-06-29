/**
 * AgentHub — the agent (a small, assembled robot) at the centre of a "sun" of
 * services. Gmail · Canva · Slack · Asana each exchange information with it
 * (two-way arrows), and the agent generates an Artifact below. The robot, arrows
 * and artifact are SVG; the service chips (real brand logos) are HTML overlaid at
 * the arrow endpoints.
 */
import { SERVICES, ServiceChip } from "./services";

const BASE = import.meta.env.BASE_URL;
const W = 1100;
const H = 1400;
const PARTS = ["legR", "legL", "torso", "armR", "armL", "handR", "handL", "head"];

const C = { x: 500, y: 280 };
// arrow targets (SVG units) + matching overlay positions (% of the box)
const NODES = [
  { x: 150, y: 150, left: "15%", top: "23.4%" }, // Gmail  (NW)
  { x: 850, y: 150, left: "85%", top: "23.4%" }, // Canva  (NE)
  { x: 150, y: 410, left: "15%", top: "64.1%" }, // Slack  (SW)
  { x: 850, y: 410, left: "85%", top: "64.1%" }, // Asana  (SE)
];

function shorten(sx: number, sy: number, padA: number, padB: number) {
  const dx = sx - C.x;
  const dy = sy - C.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: (C.x + ux * padA).toFixed(1),
    y1: (C.y + uy * padA).toFixed(1),
    x2: (sx - ux * padB).toFixed(1),
    y2: (sy - uy * padB).toFixed(1),
  };
}

export function AgentHub() {
  const hub = SERVICES.slice(0, 4); // Gmail, Canva, Slack, Asana

  return (
    <div className="relative mx-auto w-full max-w-[500px]" style={{ aspectRatio: "1000 / 640" }}>
      <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <marker id="hub-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#22d3ee" />
          </marker>
          <linearGradient id="hub-bar" x1="0" y1="1" x2="0" y2="0">
            <stop stopColor="#22d3ee" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <filter id="hub-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* two-way exchange links: agent ↔ each service */}
        {NODES.map((n, i) => {
          const e = shorten(n.x, n.y, 96, 118);
          return (
            <line
              key={i}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke="#22d3ee"
              strokeOpacity="0.55"
              strokeWidth="3"
              markerStart="url(#hub-arrow)"
              markerEnd="url(#hub-arrow)"
            />
          );
        })}
        {/* one-way: agent → artifact */}
        <line x1={C.x} y1="378" x2={C.x} y2="498" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="3" markerEnd="url(#hub-arrow)" />

        {/* the agent — small assembled robot */}
        <g transform="translate(390 130) scale(0.2)" filter="url(#hub-shadow)">
          {PARTS.map((k) => (
            <image key={k} href={`${BASE}robot/layers/${k}.png`} x="0" y="0" width={W} height={H} />
          ))}
        </g>
        <text x={C.x} y="100" textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="26" fontWeight="700" fill="#eaf2fb" stroke="rgba(6,7,13,0.9)" strokeWidth="5" paintOrder="stroke">
          Agent
        </text>

        {/* the artifact the agent generates */}
        <g filter="url(#hub-shadow)">
          <rect x={C.x - 90} y="510" width="180" height="110" rx="14" fill="#0b0f19" stroke="#22d3ee" strokeOpacity="0.5" strokeWidth="3" />
          {[34, 58, 44, 72, 52].map((h, i) => (
            <rect key={i} x={C.x - 64 + i * 28} y={600 - h} width="18" height={h} rx="3" fill="url(#hub-bar)" />
          ))}
        </g>
        <text x={C.x + 110} y="575" textAnchor="start" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="26" fontWeight="700" fill="#22d3ee" stroke="rgba(6,7,13,0.9)" strokeWidth="5" paintOrder="stroke">
          Artifact
        </text>
      </svg>

      {/* service chips (real logos) overlaid at the arrow endpoints */}
      {hub.map((s, i) => (
        <div key={s.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: NODES[i].left, top: NODES[i].top }}>
          <ServiceChip s={s} />
        </div>
      ))}
    </div>
  );
}
