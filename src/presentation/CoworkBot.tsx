/**
 * CoworkBot — the same exploded robot as the Align opener, frozen at full burst,
 * but with the HEAD (Cowork) emphasised and the other parts (Skill · Connector ·
 * MCP) faded back. The metaphor: Cowork is the head — the engine the other parts
 * plug into. Static SVG, reuses the pre-rendered robot PNG layers and the exact
 * explosion geometry from AgentBuild.
 */
const BASE = import.meta.env.BASE_URL;
const W = 1100;
const H = 1400;
const CX = 550;
const CY = 700;
const R = 520;
const LABEL_CLEAR = 120;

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

type Group = { key: string; label: string; parts: string[]; dir: [number, number] };
const GROUPS: Group[] = [
  { key: "cowork", label: "Cowork", parts: ["head"], dir: [0, -1] },
  { key: "connector", label: "Connector", parts: ["armR", "handR"], dir: [-0.97, -0.06] },
  { key: "skill", label: "Skill", parts: ["armL", "handL"], dir: [0.97, -0.06] },
  { key: "mcp", label: "MCP", parts: ["legL", "legR"], dir: [0, 1] },
];

const PAINT = ["legR", "legL", "torso", "armR", "armL", "handR", "handL", "head"];
const groupOf = (k: string) => GROUPS.find((g) => g.parts.includes(k));
const leadCell = (g: Group): [number, number] => {
  const s = g.parts.reduce((a, k) => [a[0] + CELL[k][0], a[1] + CELL[k][1]], [0, 0]);
  return [s[0] / g.parts.length, s[1] / g.parts.length];
};

const FAINT = 0.16;

export function CoworkBot() {
  return (
    <svg viewBox="-360 -200 1820 1700" preserveAspectRatio="xMidYMid meet" className="mx-auto w-full" style={{ maxHeight: 320 }}>
      <defs>
        <filter id="cb-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#000" floodOpacity="0.5" />
        </filter>
        <radialGradient id="cb-head-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.5" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* faint links from the body centre to each part */}
      {GROUPS.map((g) => {
        const px = CX + g.dir[0] * R;
        const py = CY + g.dir[1] * R;
        const lead = g.key === "cowork";
        return (
          <line
            key={"l" + g.key}
            x1={CX}
            y1={CY}
            x2={px}
            y2={py}
            stroke="#22d3ee"
            strokeOpacity={lead ? 0.55 : 0.14}
            strokeWidth="4"
            strokeDasharray="4 14"
            strokeLinecap="round"
          />
        );
      })}

      {/* glow behind the head */}
      <circle cx={CX + 22} cy={180} r="300" fill="url(#cb-head-glow)" />

      {/* the exploded parts, frozen at full burst; head bright, the rest faded */}
      {PAINT.map((key) => {
        const g = groupOf(key);
        let tx = 0;
        let ty = 0;
        if (g) {
          const [lx, ly] = leadCell(g);
          tx = CX + g.dir[0] * R - lx;
          ty = CY + g.dir[1] * R - ly;
        }
        const emph = g?.key === "cowork";
        return (
          <g key={key} transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)})`} opacity={emph ? 1 : FAINT} filter={emph ? "url(#cb-shadow)" : undefined}>
            <image href={`${BASE}robot/layers/${key}.png`} x="0" y="0" width={W} height={H} />
          </g>
        );
      })}

      {/* labels — Cowork bright, the rest ghosted */}
      {GROUPS.map((g) => {
        const sx = CX + g.dir[0] * (R + LABEL_CLEAR);
        const sy = CY + g.dir[1] * (R + LABEL_CLEAR);
        const emph = g.key === "cowork";
        const anchor = g.dir[0] < -0.25 ? "end" : g.dir[0] > 0.25 ? "start" : "middle";
        return (
          <g key={"t" + g.key}>
            <circle cx={sx} cy={sy - (emph ? 132 : 0)} r={emph ? 0 : 10} fill="#eaf2fb" fillOpacity="0.25" />
            <text
              x={sx}
              y={emph ? sy - 150 : sy}
              textAnchor={emph ? "middle" : anchor}
              fontFamily='"Space Grotesk", system-ui, sans-serif'
              fontSize={emph ? 104 : 52}
              fontWeight="700"
              letterSpacing="-1.5"
              fill={emph ? "#22d3ee" : "#eaf2fb"}
              fillOpacity={emph ? 1 : 0.28}
              stroke="rgba(6,7,13,0.92)"
              strokeWidth={emph ? 12 : 7}
              paintOrder="stroke"
            >
              {g.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
