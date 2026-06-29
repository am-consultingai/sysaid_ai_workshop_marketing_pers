/**
 * THE DECK CONTENT — the only file edited to build this presentation.
 *
 * SysAid · "AI for Marketing" build workshop — using Claude Cowork.
 * Built incrementally, slide by slide.
 */
import { Fragment, useContext, useEffect, useState, type ReactNode, type SVGProps } from "react";
import { motion } from "motion/react";
import { Deck, DeckStepContext } from "../deck-kit/engine/Deck";
import type { Slide } from "../deck-kit/engine/types";
import { BulletSlide, Eyebrow, GradientText, Item, ProcessSlide, SlideShell, Stagger } from "../deck-kit/slides";
import { SECTION, type SectionKey } from "./SectionIcons";
import { AgentBuild } from "./AgentBuild";
import { CoworkBot } from "./CoworkBot";
import { AgentHub } from "./AgentHub";
import { SERVICES, ServiceChip } from "./services";
import { FaGithub } from "react-icons/fa";
import sysaidLogo from "./assets/sysaid-logo.svg";
import claudeBurst from "./assets/claude_trans.gif";

// ── Section motif helpers ────────────────────────────────────────────────────

/** Small section badge pinned top-right — the recurring motif on every slide of
 *  a section. */
function SectionBadge({ section }: { section: SectionKey }) {
  const { label, Icon } = SECTION[section];
  return (
    <div className="pointer-events-none absolute right-16 top-12 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-tile px-3 py-1.5">
      <Icon className="h-4 w-4 text-cyan" />
      <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-subtle">{label}</span>
    </div>
  );
}

/** Wrap any slide to stamp the section badge in the corner. */
function Section({ section, children }: { section: SectionKey; children: ReactNode }) {
  return (
    <div className="relative h-full w-full">
      {children}
      <SectionBadge section={section} />
    </div>
  );
}

// ── The build chain — a "whole" that assembles one node per term slide ────────

const iconBase = (p: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

function CoworkIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </svg>
  );
}
function SkillIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </svg>
  );
}
function McpIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5V2M12 22v-3M5 12H2M22 12h-3M6.3 6.3 4.2 4.2M19.8 19.8l-2.1-2.1M17.7 6.3l2.1-2.1M4.2 19.8l2.1-2.1" />
    </svg>
  );
}
function ConnectorIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <path d="M9 2v5M15 2v5" />
      <path d="M6 7h12v3a6 6 0 0 1-12 0z" />
      <path d="M12 16v6" />
    </svg>
  );
}
function AgentIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 4v5h-5" />
    </svg>
  );
}
function ArtifactIco(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconBase(p)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
    </svg>
  );
}

const CHAIN = [
  { key: "cowork", label: "Cowork", Icon: CoworkIco },
  { key: "skill", label: "Skill", Icon: SkillIco },
  { key: "mcp", label: "MCP", Icon: McpIco },
  { key: "connector", label: "Connector", Icon: ConnectorIco },
  { key: "agent", label: "Agent", Icon: AgentIco },
  { key: "artifact", label: "Artifact", Icon: ArtifactIco },
];

/** The recurring assembly visual. `active` lights one node; earlier nodes are
 *  "done" (solid), later nodes are ghosted — so the whole fills in across slides. */
function BuildChain({ active }: { active: number }) {
  return (
    <div className="flex items-center justify-center">
      {CHAIN.map((n, i) => {
        const isActive = i === active;
        const done = i < active;
        const nodeClass = isActive
          ? "border-cyan/70 bg-tile ring-2 ring-cyan/25 scale-105 shadow-lg shadow-cyan/10"
          : done
          ? "border-cyan/30 bg-tile"
          : "border-dashed border-white/10 bg-transparent opacity-50";
        const iconClass = isActive ? "text-cyan" : done ? "text-cyan/70" : "text-subtle";
        const labelClass = isActive ? "text-ink" : done ? "text-muted" : "text-subtle";
        return (
          <Fragment key={n.key}>
            <div className={`flex w-[92px] flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 transition-all ${nodeClass}`}>
              <n.Icon className={`h-5 w-5 ${iconClass}`} />
              <span className={`font-mono text-[11px] uppercase tracking-wider ${labelClass}`}>{n.label}</span>
            </div>
            {i < CHAIN.length - 1 && (
              <div className={`h-[2px] w-5 shrink-0 rounded-full md:w-8 ${i < active ? "brand-gradient" : "bg-white/10"}`} />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/** A single term slide: definition + 3 points, with the assembling chain pinned
 *  at the bottom (this term's node lit). */
function TermSlide({
  active,
  eyebrow,
  title,
  lead,
  points,
  visual,
}: {
  active: number;
  eyebrow: string;
  title: string;
  lead: string;
  points: { title: string; desc: string }[];
  visual?: ReactNode;
}) {
  return (
    <Section section="align">
      <SlideShell>
        <Stagger className="flex h-full flex-col">
          <Item className="mb-2">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Item>
          <Item>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">{title}</h2>
          </Item>
          <Item>
            <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">{lead}</p>
          </Item>
          {visual ? (
            <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-8 md:grid-cols-5">
              <div className="flex flex-col gap-3 md:col-span-2">
                {points.map((p, i) => (
                  <Item key={i}>
                    <div className="rounded-xl border border-white/10 bg-tile p-3.5">
                      <div className="text-base font-medium text-ink md:text-lg">{p.title}</div>
                      <p className="mt-1 text-sm font-light text-subtle">{p.desc}</p>
                    </div>
                  </Item>
                ))}
              </div>
              <Item className="flex items-center justify-center md:col-span-3">{visual}</Item>
            </div>
          ) : (
            <div className="mt-8 grid flex-1 content-start grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {points.map((p, i) => (
                <Item key={i}>
                  <div className="h-full rounded-xl border border-white/10 bg-tile p-4">
                    <div className="text-lg font-medium text-ink">{p.title}</div>
                    <p className="mt-1 text-sm font-light text-subtle md:text-base">{p.desc}</p>
                  </div>
                </Item>
              ))}
            </div>
          )}
          <Item className="mt-6">
            <BuildChain active={active} />
          </Item>
        </Stagger>
      </SlideShell>
    </Section>
  );
}

// ── Term-slide visuals ───────────────────────────────────────────────────────

/** Slide 5 — a Skill is a Markdown file. */
function SkillMd() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-tile font-mono text-sm shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-xs text-subtle">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        ugc-script-builder / <span className="text-ink">SKILL.md</span>
      </div>
      <div className="p-4 leading-relaxed">
        <div className="text-subtle">---</div>
        <div>
          <span className="text-cyan">name</span>: ugc-script-builder
        </div>
        <div>
          <span className="text-cyan">description</span>: <span className="text-muted">turn a brief into on-brand UGC scripts</span>
        </div>
        <div className="text-subtle">---</div>
        <div className="mt-3 text-ink"># UGC Script Builder</div>
        <div className="mt-1 text-muted">1. Extract persona, pain points &amp; 3 angles</div>
        <div className="text-muted">2. Draft three ~20s scripts</div>
        <div className="text-muted">3. Add 5 hook variants to A/B test</div>
        <div className="mt-2 text-muted">Always write in the brand voice.</div>
      </div>
    </div>
  );
}

/** A slanted gold margin note — reads as an annotation, not part of the UI. */
function GoldNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`font-mono text-[11px] italic leading-snug ${className}`}
      style={{ transform: "skewX(-8deg)", color: "#d9b75e" }}
    >
      {children}
    </div>
  );
}

/** Skill-create slide — the plan-mode loop that turns a described routine into a skill. */
function PlanModeFlow() {
  return (
    <div className="flex w-full items-end justify-center gap-3">
      {/* you */}
      <div className="flex w-[252px] shrink-0 flex-col rounded-xl border border-white/10 bg-tile p-4">
        <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">you</div>
        <p className="mt-2 text-sm leading-snug text-ink">
          “Turn how I build UGC scripts each week into a skill.”
        </p>
      </div>

      <div className="mb-12 shrink-0">
        <FlowArrow w={36} />
      </div>

      {/* plan mode — proposes, waits for approval */}
      <div className="flex w-[280px] shrink-0 flex-col items-center">
        <GoldNote className="mb-1 px-1 text-center">
          plan mode = plans first,<br />changes nothing until you approve ↓
        </GoldNote>
        <FlowArrowDown h={14} />
        <div className="mt-1 w-full rounded-xl border-2 border-cyan/50 bg-tile p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-cyan">Plan mode · read-only</div>
          <div className="mt-2 text-sm font-medium text-ink">Proposes the skill</div>
          <ul className="mt-1.5 space-y-0.5 text-xs text-muted">
            <li>· name + description</li>
            <li>· the steps</li>
            <li>· any files it needs</li>
          </ul>
          <div className="mt-3 rounded-lg border border-cyan/50 bg-cyan/10 px-3 py-1.5 text-center text-xs font-semibold text-cyan">
            Approve plan
          </div>
        </div>
      </div>

      <div className="mb-12 shrink-0">
        <FlowArrow w={36} />
      </div>

      {/* the written skill */}
      <div className="w-[244px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-tile font-mono text-xs shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[10px] text-subtle">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          ugc-script-builder / <span className="text-ink">SKILL.md</span>
        </div>
        <div className="p-3 leading-relaxed">
          <div className="text-subtle">---</div>
          <div><span className="text-cyan">name</span>: ugc-script-builder</div>
          <div><span className="text-cyan">description</span>: <span className="text-muted">on-brand UGC scripts</span></div>
          <div className="text-subtle">---</div>
          <div className="mt-2 text-ink"># UGC Script Builder</div>
          <div className="text-muted">1. Extract persona + angles</div>
          <div className="text-muted">2. Draft 3 scripts…</div>
        </div>
      </div>
    </div>
  );
}

/** Skill-call slide — a mock Cowork Skills panel (personal / team) + how a skill is invoked. */
function SkillPanelCall() {
  const rows = [
    { name: "ugc-script-builder", desc: "on-brand UGC scripts" },
    { name: "build-dashboard", desc: "daily brief → dashboard" },
    { name: "brand-voice", desc: "rewrite in our voice" },
  ];
  return (
    <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2">
      {/* where it lives — Cowork Skills panel */}
      <div className="flex flex-col items-center">
        <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-tile shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="text-sm font-semibold text-ink">Skills</span>
            <span className="flex overflow-hidden rounded-lg border border-white/10 font-mono text-[10px]">
              <span className="bg-cyan/15 px-2.5 py-1 font-semibold text-cyan">Personal</span>
              <span className="px-2.5 py-1 text-subtle">Team</span>
            </span>
          </div>
          <div className="divide-y divide-white/5">
            {rows.map((r) => (
              <div key={r.name} className="flex items-center gap-3 px-4 py-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-cyan/40 bg-canvas-deep font-mono text-xs text-cyan">›_</span>
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs text-ink">{r.name}</div>
                  <div className="truncate text-[11px] text-subtle">{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-subtle">
          <span className="text-cyan">Personal</span> = just you · <span className="text-cyan">Team</span> = shared with the workspace
        </p>
      </div>

      {/* how it's called */}
      <div className="flex flex-col items-center">
        <div className="w-full max-w-sm rounded-xl border border-white/10 bg-tile p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">you</div>
          <p className="mt-2 text-sm text-ink">“Draft this week's UGC scripts.”</p>
        </div>
        <FlowArrowDown h={20} />
        <p className="my-1 text-center text-xs text-muted">Claude scans skill <span className="text-ink">descriptions</span> → match</p>
        <FlowArrowDown h={20} />
        <div className="mt-1 flex items-center gap-2 rounded-lg border-2 border-cyan/50 bg-cyan/10 px-3 py-2 font-mono text-xs text-cyan">
          <span>›_</span> ugc-script-builder
        </div>
        <GoldNote className="mt-4 max-w-xs text-center">
          You never invoke it by name — Claude picks the skill whose description fits. Want to force it? Just mention it.
        </GoldNote>
      </div>
    </div>
  );
}

/** Slide 6 — MCP bridges plain language to a real API call. */
function McpBridge() {
  return (
    <div className="w-full max-w-xl">
      <div className="flex items-stretch justify-center gap-3">
        <div className="flex flex-1 flex-col justify-center rounded-xl border border-white/10 bg-tile p-4 text-center">
          <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">You say</div>
          <p className="mt-2 text-sm text-ink md:text-base">“Email this draft to Sam.”</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-lg text-cyan">▶</span>
          <span className="rounded-lg border-2 border-cyan/60 bg-tile px-3 py-2 font-mono text-base font-bold text-cyan">MCP</span>
          <span className="font-mono text-lg text-cyan">▶</span>
        </div>
        <div className="flex-1 rounded-xl border border-white/10 bg-tile p-4 text-left font-mono text-xs">
          <div className="text-[10px] uppercase tracking-widest text-subtle">API call</div>
          <div className="mt-2 text-cyan">POST /messages</div>
          <div className="text-muted">{`{ to: "sam@…",`}</div>
          <div className="text-muted">{`  body: draft }`}</div>
        </div>
      </div>
      <p className="mt-4 text-center text-sm font-light text-subtle">
        MCP turns your words into the exact API call — and the reply back into words.
      </p>
    </div>
  );
}

/** Slide 7 — connectors are services plugged in over MCP. */
function ConnectorServices() {
  return (
    <div className="w-full max-w-lg">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SERVICES.map((s) => (
          <ServiceChip key={s.name} s={s} />
        ))}
      </div>
      <p className="mt-4 text-center text-sm font-light text-subtle">
        …and hundreds more — all plug in over <span className="text-cyan">MCP</span>.
      </p>
    </div>
  );
}

function SupportingCard() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-white/10 bg-tile p-5 font-mono text-sm leading-relaxed shadow-2xl">
      <div className="text-xs uppercase tracking-widest text-subtle">context window</div>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] brand-gradient" />
        </div>
        <span className="text-subtle">62%</span>
      </div>
      <div className="mt-4 text-xs uppercase tracking-widest text-subtle">models</div>
      <div className="mt-2 text-muted">Opus · deepest</div>
      <div className="text-muted">Sonnet · fast workhorse</div>
      <div className="text-muted">Haiku · cheapest</div>
    </div>
  );
}

// ── Section opener + cascade helpers (Reframe) ───────────────────────────────

/** Section opener — big motif icon + section title (used between major sections). */
/** GitHub repo links to the workshop's skill prompts + skills, for the Build opener. */
const REPO_URL = "https://github.com/am-consultingai/sysaid_ai_workshop_marketing_pers";
function RepoLinks() {
  const links = [
    { name: "skill-prompts", sub: "prompts that generate the skills", href: `${REPO_URL}/tree/main/skill-prompts` },
    { name: "skills", sub: "ready-to-install SKILL.md files", href: `${REPO_URL}/tree/main/skills` },
  ];
  return (
    <div className="w-full">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">Build along — grab the skills on GitHub</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        {links.map((l) => (
          <a
            key={l.name}
            data-deck-interactive=""
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-xl border border-white/10 bg-tile px-4 py-3 transition hover:border-cyan/50"
          >
            <FaGithub className="h-6 w-6 shrink-0 text-ink" />
            <span className="flex flex-col">
              <span className="font-mono text-sm text-ink group-hover:text-cyan">/{l.name}</span>
              <span className="text-xs text-subtle">{l.sub}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionOpener({
  section,
  number,
  title,
  highlight,
  subtitle,
  extra,
}: {
  section: SectionKey;
  number: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  extra?: ReactNode;
}) {
  const { label, Icon } = SECTION[section];
  return (
    <SlideShell bg="deep" className="justify-center">
      <span className="pointer-events-none absolute right-4 top-4 select-none font-display text-[110px] font-bold leading-none text-white/[0.04] md:right-16 md:top-6 md:text-[280px]">
        {number}
      </span>
      <Stagger>
        <Item className="mb-7">
          <div className="grid h-20 w-20 place-items-center rounded-2xl border border-cyan/40 bg-tile text-cyan md:h-24 md:w-24">
            <Icon className="h-10 w-10 md:h-12 md:w-12" />
          </div>
        </Item>
        <Item className="mb-4">
          <Eyebrow>{label} · Move {number}</Eyebrow>
        </Item>
        <Item>
          <h2 className="max-w-4xl font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-6xl">
            {title} {highlight && <GradientText>{highlight}</GradientText>}
          </h2>
        </Item>
        {subtitle && (
          <Item>
            <p className="mt-6 max-w-2xl text-lg font-light text-muted md:text-xl">{subtitle}</p>
          </Item>
        )}
        {extra && <Item className="mt-8 w-full">{extra}</Item>}
      </Stagger>
    </SlideShell>
  );
}

/** A small arrow used between cascade/atom boxes. */
function FlowArrow({ w = 56 }: { w?: number }) {
  return (
    <svg width={w} height="20" viewBox="0 0 56 20" fill="none" className="shrink-0">
      <path d="M2 10h44" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42 4l8 6-8 6" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A small downward arrow (instruction feeding into a sub-process box). */
function FlowArrowDown({ h = 18 }: { h?: number }) {
  return (
    <svg width="20" height={h} viewBox="0 0 20 18" fill="none" className="shrink-0">
      <path d="M10 2v9" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M5 9l5 5 5-5" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One labelled cell (input / step / output) in the clean-step example diagram. */
function StepCell({ kind, label, value, vague }: { kind: "data" | "step"; label: string; value: string; vague?: boolean }) {
  const isStep = kind === "step";
  const box = isStep
    ? `border-2 ${vague ? "border-dashed border-white/20" : "border-cyan/50 bg-canvas"}`
    : `border ${vague ? "border-dashed border-white/15" : "border-white/10 bg-canvas"}`;
  return (
    <div className={`flex min-w-[88px] flex-col items-center gap-1 rounded-xl px-3 py-2.5 text-center ${box}`}>
      <span className="font-mono text-[8px] uppercase tracking-widest text-subtle">{label}</span>
      <span className={`text-xs font-medium ${vague ? "text-subtle" : isStep ? "font-semibold text-ink" : "text-muted"}`}>{value}</span>
    </div>
  );
}

/** input → step → output, the deck's sub-process shape inline. */
function StepTriple({ input, step, output, vague }: { input: string; step: string; output: string; vague?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <StepCell kind="data" label="input" value={input} vague={vague} />
      <FlowArrow w={22} />
      <StepCell kind="step" label="step" value={step} vague={vague} />
      <FlowArrow w={22} />
      <StepCell kind="data" label="output" value={output} vague={vague} />
    </div>
  );
}

/** A skill is a sequence of sections of actual SKILL.md text. A section may carry
 *  a margin `note` — rendered off to the side with an arrow pointing at it, so it
 *  reads as an annotation, not part of the skill. */
type SkillSection = { lines: string[]; note?: string[] };
type SkillDoc = { slug: string; sections: SkillSection[] };

type Step = { name: string; tool?: string; instruction: string; output: string; skill?: SkillDoc };

/** One sub-process: an instruction comes in from the top; data flows in the left
 *  and out the right (handled by the surrounding DataConn arrows). */
function SubProcessBox({
  name,
  tool,
  instruction,
  blank,
  skill,
  onOpenSkill,
}: Step & { blank?: boolean; onOpenSkill?: (s: SkillDoc) => void }) {
  return (
    <div className="flex w-[132px] shrink-0 flex-col items-center">
      {skill && onOpenSkill ? (
        <div className="flex min-h-[40px] flex-col items-center justify-end">
          {/* slanted comment marking this instruction as a skill */}
          <div
            className="mb-0.5 font-mono text-[8px] italic leading-none"
            style={{ transform: "skewX(-12deg)", color: "#d9b75e" }}
          >
            // a skill ↓
          </div>
          <button
            data-deck-interactive=""
            onClick={() => onOpenSkill(skill)}
            className="group relative flex items-end px-1 pr-3 text-center text-[10px] font-medium leading-tight text-cyan underline decoration-cyan/40 decoration-dotted underline-offset-2 transition hover:text-cyan hover:decoration-cyan"
          >
            {instruction}
            {/* sonar ping — signals the instruction is clickable */}
            <span className="absolute -right-0.5 top-0 inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
          </button>
        </div>
      ) : (
        <div className={`flex min-h-[40px] items-end px-1 text-center text-[10px] font-medium leading-tight ${blank ? "text-subtle" : "text-cyan"}`}>
          {instruction}
        </div>
      )}
      <FlowArrowDown h={16} />
      <div className={`mt-1 flex min-h-[60px] w-full flex-col items-center justify-center rounded-xl border-2 px-2 text-center ${blank ? "border-dashed border-white/20 bg-transparent" : "border-cyan/50 bg-tile"}`}>
        {tool && <div className="font-mono text-[9px] uppercase tracking-wide text-subtle">{tool}</div>}
        <div className={`text-xs font-semibold leading-tight ${blank ? "text-subtle" : "text-ink"}`}>{name}</div>
      </div>
    </div>
  );
}

/** The data arrow between boxes — carries an output that is the next box's input. */
function DataConn({ label, blank }: { label: string; blank?: boolean }) {
  return (
    <div className="flex w-[58px] shrink-0 flex-col items-center justify-end pb-[20px]">
      <div className={`mb-1 text-center text-[9px] leading-tight ${blank ? "text-subtle/70" : "text-muted"}`}>{label}</div>
      <FlowArrow w={40} />
    </div>
  );
}

/** A build flow: sub-process boxes chained left→right. Each box gets input data
 *  from the left and an instruction from the top; its output feeds the next. */
function BuildFlow({
  start,
  steps,
  blank,
  onOpenSkill,
}: {
  start: string;
  steps: Step[];
  blank?: boolean;
  onOpenSkill?: (s: SkillDoc) => void;
}) {
  return (
    <div className="flex w-full items-end justify-center">
      <DataConn label={start} blank={blank} />
      {steps.map((s, i) => (
        <Fragment key={i}>
          <SubProcessBox {...s} blank={blank} onOpenSkill={onOpenSkill} />
          <DataConn label={s.output} blank={blank} />
        </Fragment>
      ))}
    </div>
  );
}

/** Detailed anatomy of a single sub-process — IDEF0 style: a filled box with the
 *  instruction arrowing in from the top, input data from the left, output right. */
function BuildAtom() {
  return (
    <svg viewBox="0 0 1000 400" className="mx-auto block w-full max-w-5xl" role="img" aria-label="A sub-process box fed by input data, an instruction, producing output data">
      <defs>
        <marker id="atom-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#22d3ee" />
        </marker>
      </defs>

      {/* input data → box (left) — balanced with the output arrow */}
      <line x1="110" y1="225" x2="379" y2="225" stroke="#22d3ee" strokeWidth="4" markerEnd="url(#atom-arrow)" />
      {/* box → output data (right) */}
      <line x1="621" y1="225" x2="890" y2="225" stroke="#22d3ee" strokeWidth="4" markerEnd="url(#atom-arrow)" />
      {/* instruction → box (top) */}
      <line x1="500" y1="62" x2="500" y2="144" stroke="#22d3ee" strokeWidth="4" markerEnd="url(#atom-arrow)" />

      {/* the sub-process box — deck visual language: tile fill, cyan border */}
      <rect x="385" y="150" width="230" height="150" rx="20" fill="#0f1422" stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="2.5" />
      <text x="500" y="236" textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="31" fontWeight="600" fill="#e7ecf3">
        Sub-process
      </text>

      {/* labels (generic) + a small grounded example beneath each */}
      <text x="244" y="199" textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="26" fontWeight="600" fill="#e7ecf3">Input data</text>
      <text x="244" y="252" textAnchor="middle" fontFamily='"JetBrains Mono", monospace' fontSize="16" fill="#7e8ca0">campaign brief</text>

      <text x="756" y="199" textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="26" fontWeight="600" fill="#e7ecf3">Output data</text>
      <text x="756" y="252" textAnchor="middle" fontFamily='"JetBrains Mono", monospace' fontSize="16" fill="#7e8ca0">3 angles + personas</text>

      <text x="500" y="32" textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="26" fontWeight="600" fill="#e7ecf3">Instruction</text>
      <text x="500" y="54" textAnchor="middle" fontFamily='"JetBrains Mono", monospace' fontSize="16" fill="#7e8ca0">your prompt</text>
    </svg>
  );
}

/** Slide 14 — three generic sub-processes cascaded; deck visual language, large. */
function CascadeDiagram() {
  const cx = [220, 500, 780];
  const names = ["Sub-process A", "Sub-process B", "Sub-process C"];
  const instr = ["do step 1", "do step 2", "do step 3"];
  const half = 90;
  const BY = 196;
  const BH = 94;
  const midY = BY + BH / 2; // 243
  const hsegs = [
    { x1: 40, x2: cx[0] - half - 6, label: "raw input" },
    { x1: cx[0] + half + 6, x2: cx[1] - half - 6, label: "output A" },
    { x1: cx[1] + half + 6, x2: cx[2] - half - 6, label: "output B" },
    { x1: cx[2] + half + 6, x2: 960, label: "final output" },
  ];
  return (
    <svg viewBox="0 0 1000 360" className="mx-auto block w-full max-w-5xl" role="img" aria-label="Three sub-processes cascaded, each output feeding the next">
      <defs>
        <marker id="casc-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#22d3ee" />
        </marker>
      </defs>

      {/* instruction arrows from the top + the sub-process boxes (drawn first) */}
      {cx.map((x, i) => (
        <g key={i}>
          <line x1={x} y1={116} x2={x} y2={BY - 6} stroke="#22d3ee" strokeWidth="4" markerEnd="url(#casc-arrow)" />
          <text x={x} y={102} textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="19" fontWeight="600" fill="#22d3ee">
            {instr[i]}
          </text>
          <rect x={x - half} y={BY} width={half * 2} height={BH} rx="16" fill="#0f1422" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="2.5" />
          <text x={x} y={midY + 8} textAnchor="middle" fontFamily='"Space Grotesk", system-ui, sans-serif' fontSize="23" fontWeight="600" fill="#e7ecf3">
            {names[i]}
          </text>
        </g>
      ))}

      {/* horizontal data arrows on top — output of one is the input to the next */}
      {hsegs.map((s, i) => (
        <g key={i}>
          <line x1={s.x1} y1={midY} x2={s.x2} y2={midY} stroke="#22d3ee" strokeWidth="4" markerEnd="url(#casc-arrow)" />
          <text x={(s.x1 + s.x2) / 2} y={midY - 22} textAnchor="middle" fontFamily='"JetBrains Mono", monospace' fontSize="17" fill="#8a99ad">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** The whole process as one big box (the thing we zoom into). */
function BigProcessBox({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex h-[160px] w-[360px] flex-col items-center justify-center rounded-2xl border-2 border-cyan/60 bg-tile text-center shadow-2xl">
      <div className="font-display text-2xl font-bold text-ink">{title}</div>
      <div className="mt-2 font-mono text-xs uppercase tracking-widest text-subtle">{subtitle}</div>
    </div>
  );
}

/** Animated zoom: the big process box grows + fades as the camera moves into it,
 *  while the inner sub-processes (slide-16 format — arrows from all directions)
 *  scale up from its centre and appear. Loops. */
/** The big-process → sub-processes zoom, driven by the deck's next/prev (treated
 *  as an in-slide step): it opens zoomed out (one box); pressing next plays the
 *  zoom-in; pressing back (while zoomed) plays the zoom-out; pressing next again
 *  moves to the following slide. Same visual as before — just controlled by
 *  navigation, not auto-run or a click. */
function ZoomReveal({
  title,
  subtitle,
  start,
  steps,
  revealScale = 1,
}: {
  title: string;
  subtitle: string;
  start: string;
  steps: Step[];
  revealScale?: number;
}) {
  const [zoomed, setZoomed] = useState(false);
  const stepRef = useContext(DeckStepContext);
  useEffect(() => {
    if (!stepRef) return;
    const interceptor = {
      next: () => {
        if (!zoomed) {
          setZoomed(true);
          return true; // consume: zoom in instead of advancing
        }
        return false; // already zoomed → let the deck advance
      },
      prev: () => {
        if (zoomed) {
          setZoomed(false);
          return true; // consume: zoom out instead of going back
        }
        return false; // zoomed out → let the deck go back
      },
    };
    stepRef.current = interceptor;
    return () => {
      if (stepRef.current === interceptor) stepRef.current = null;
    };
  }, [zoomed, stepRef]);

  return (
    <div className="relative flex h-[360px] w-full items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6"
        initial={false}
        animate={zoomed ? { scale: [0.12, 0.12, revealScale], opacity: [0, 0, 1] } : { scale: 0.12, opacity: 0 }}
        transition={zoomed ? { duration: 2.4, times: [0, 0.25, 1], ease: "easeInOut" } : { duration: 0.4, ease: "easeInOut" }}
      >
        <BuildFlow start={start} steps={steps} />
      </motion.div>
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={zoomed ? { scale: [1, 1, 7], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
        transition={zoomed ? { duration: 2.2, times: [0, 0.18, 1], ease: "easeInOut" } : { duration: 0.4, ease: "easeInOut" }}
      >
        <BigProcessBox title={title} subtitle={subtitle} />
      </motion.div>
    </div>
  );
}

// ── Build section (the five builds, from the Builds sheet) ───────────────────

// Build a single-goal SKILL.md from a compact spec: standard sections plus a
// frontmatter margin note (and an optional example/output note).
function makeSkill(s: {
  slug: string;
  description: string[];
  title: string;
  goal: string[];
  input: string[];
  steps: string[];
  output: string[];
  outputNote?: string[];
  rules: string[];
  frontNote?: string[];
}): SkillDoc {
  return {
    slug: s.slug,
    sections: [
      {
        lines: [
          "---",
          `name: ${s.slug}`,
          ...s.description.map((l, i) => (i === 0 ? `description: ${l}` : `  ${l}`)),
          "---",
          "",
          `# ${s.title}`,
        ],
        note: s.frontNote ?? ["Claude reads only the name and", "description up front — it loads", "the rest when a task matches."],
      },
      { lines: ["", "## Goal", ...s.goal] },
      { lines: ["", "## Input", ...s.input.map((x) => `- ${x}`)] },
      { lines: ["", "## Steps", ...s.steps.map((x, i) => `${i + 1}. ${x}`)] },
      { lines: ["", "## Output", ...s.output], note: s.outputNote },
      { lines: ["", "## Rules", ...s.rules.map((x) => `- ${x}`)] },
    ],
  };
}

const BUILDS = [
  {
    emoji: "🎬",
    name: "Creative Engine",
    forYou: "Demand Gen · Social · Content · Design",
    tagline: "Brief → ready-to-shoot video, fast.",
    payoff: "A $10k, month-long vendor video — done in 15 minutes, on brand, with variants to test.",
    tools: ["Google Docs", "Claude", "Make UGC", "Figma"],
    start: "campaign brief",
    steps: [
      {
        name: "Angle Extraction", tool: "Claude", instruction: "Extract persona + 3 angles", output: "structured brief",
        skill: makeSkill({
          slug: "angle-extraction",
          description: ["From a campaign brief, extract the", "persona, pain points, creative angles, and CTAs."],
          title: "Angle Extraction",
          goal: ["Read the campaign brief and the brand voice guide", "and produce a structured brief: one target persona,", "their top three pain points, three distinct creative", "angles, and a call-to-action for each."],
          input: ["The raw campaign brief", "The brand voice guidelines"],
          steps: ["Identify the single primary persona.", "List their top three pain points, most acute first.", "Propose three creative angles, one per pain point.", "Write one clear call-to-action for each angle."],
          output: ["A structured brief: persona, three pain points,", "three angles, and three CTAs."],
          outputNote: ["Example — persona: demand-gen lead;", "pains: manual reporting, slow content;", "angles: reclaim your week / ship more."],
          rules: ["Stay in the brand voice at all times.", "Do not invent product claims not in the brief."],
        }),
      },
      {
        name: "Script Generation", tool: "Claude", instruction: "Write 3 UGC scripts", output: "3 scripts",
        skill: makeSkill({
          slug: "script-generation",
          description: ["Turn the chosen angle into three short", "UGC video scripts."],
          title: "Script Generation",
          goal: ["Take the strongest creative angle and write three", "UGC video scripts, about 20 seconds each, in a", "natural spoken-word style."],
          input: ["The structured brief", "The chosen creative angle"],
          steps: ["Pick the angle to run with.", "Draft three ~20s scripts, varying the framing.", "Keep the language spoken, not written.", "End each on the angle's call-to-action."],
          output: ["Three UGC video script options, ~20s each."],
          outputNote: ["Each ~45-55 words; opens on the pain,", "lands on the CTA."],
          rules: ["Spoken-word style — short sentences.", "Stay on the chosen angle and brand voice."],
        }),
      },
      {
        name: "Hook Multiplication", tool: "Claude", instruction: "Spin up 5 hooks", output: "5 hooks",
        skill: makeSkill({
          slug: "hook-multiplication",
          description: ["Generate alternative opening hooks for a", "chosen script to A/B test."],
          title: "Hook Multiplication",
          goal: ["Take a chosen UGC script and produce five", "alternative opening hooks — the first three", "seconds — for A/B testing."],
          input: ["The chosen UGC script"],
          steps: ["Identify the script's core promise.", "Write five distinct opening hooks.", "Vary the angle: question, stat, bold claim,", "story, pattern-break.", "Keep each under three seconds to read."],
          output: ["Five opening hook variants for the script."],
          outputNote: ['e.g. "Still building reports by hand?"', '/ "6 hours of work. Now it takes 6 minutes."'],
          rules: ["First three seconds only — no full rewrite.", "Each hook must fit the same script."],
        }),
      },
      {
        name: "Format-for-Tool", tool: "Make UGC", instruction: "Format for Make-UGC", output: "shoot doc",
        skill: makeSkill({
          slug: "format-for-tool",
          description: ["Reformat a script and hook into a", "Make-UGC shoot sheet."],
          title: "Format-for-Tool",
          goal: ["Convert the final script and chosen hook into a", "Make-UGC ready shoot sheet: scene-by-scene lines,", "visual notes, and voice direction."],
          input: ["The final script", "The chosen hook"],
          steps: ["Break the script into scenes.", "Write the spoken line for each scene.", "Add a short visual note per scene.", "Add voice direction (tone, pace)."],
          output: ["A Make-UGC shoot sheet, ready to generate from."],
          rules: ["Match Make-UGC's expected fields.", "Do not change the script's words."],
        }),
      },
      {
        name: "Generate & Polish", tool: "Figma", instruction: "Render + polish", output: "🎬 video variants",
        skill: makeSkill({
          slug: "generate-and-polish",
          description: ["Render the UGC variants and finish them", "on brand."],
          title: "Generate & Polish",
          goal: ["Generate the video variants from the shoot sheet,", "then pick the top cuts and add branded captions", "and thumbnails."],
          input: ["The Make-UGC shoot sheet"],
          steps: ["Render the variants in Make-UGC.", "Review and select the strongest cuts.", "Add on-brand captions and a thumbnail.", "Export ready-to-test files."],
          output: ["Finished, on-brand UGC video variants,", "ready to test."],
          rules: ["Keep captions on brand.", "Export in the formats each channel needs."],
        }),
      },
    ],
  },
  {
    emoji: "♻️",
    name: "Repurposing Machine",
    forYou: "Content · PR/AR · Events · Social · BDR",
    tagline: "One asset → a week of content.",
    payoff: "One webinar → a LinkedIn post, an X thread, a nurture email, a one-pager, and a blurb. Every time.",
    tools: ["Zoom", "Claude", "Google Docs", "Asana"],
    start: "webinar / call",
    steps: [
      {
        name: "Source Intake", tool: "Claude", instruction: "Clean the transcript", output: "clean transcript",
        skill: makeSkill({
          slug: "source-intake",
          description: ["Clean a recording or transcript into a", "tidy source for repurposing."],
          title: "Source Intake",
          goal: ["Take a webinar recording, sales call, or blog", "transcript and produce a clean, timestamped", "transcript with session metadata."],
          input: ["The raw recording or transcript"],
          steps: ["Transcribe if needed.", "Strip filler words and fix names.", "Add timestamps and session metadata.", "Flag the highest-signal moments."],
          output: ["A clean, timestamped transcript."],
          rules: ["Do not paraphrase — keep the speaker's words.", "Mark anything inaudible clearly."],
        }),
      },
      {
        name: "Insight Extraction", tool: "Claude", instruction: "Pull quotes + insights", output: "insight outline",
        skill: makeSkill({
          slug: "insight-extraction",
          description: ["Pull the quotes, insights, and metrics", "from a clean transcript."],
          title: "Insight Extraction",
          goal: ["From the clean transcript, extract the high-value", "quotes, key insights, hard metrics, and the main", "narrative arcs."],
          input: ["The clean transcript"],
          steps: ["Log the strongest verbatim quotes.", "Summarise the key insights.", "Capture any hard numbers or metrics.", "Note the narrative arcs worth retelling."],
          output: ["A structured insight outline."],
          outputNote: ["Quotes kept verbatim with timestamps", "so they're easy to cite later."],
          rules: ["Quote verbatim; never invent numbers.", "Keep the source's meaning intact."],
        }),
      },
      {
        name: "Channel Fan-out", tool: "Claude", instruction: "Draft per-channel", output: "channel drafts",
        skill: makeSkill({
          slug: "channel-fan-out",
          description: ["Draft channel-native posts from an", "insight outline."],
          title: "Channel Fan-out",
          goal: ["Turn the insight outline into first drafts for", "each channel: a LinkedIn post, an X thread, a", "nurture email, and a campaign blurb."],
          input: ["The insight outline", "The channel templates"],
          steps: ["Map each insight to the channel it fits best.", "Draft a LinkedIn post.", "Draft an X thread.", "Draft a nurture email and a short blurb."],
          output: ["A set of channel-native draft assets."],
          rules: ["Match each channel's length and tone.", "Reuse the source's real quotes and numbers."],
        }),
      },
      {
        name: "On-Brand Pass", tool: "Claude", instruction: "Match brand voice", output: "on-brand assets",
        skill: makeSkill({
          slug: "on-brand-pass",
          description: ["Rewrite channel drafts to match the", "brand voice."],
          title: "On-Brand Pass",
          goal: ["Rewrite each channel draft so it matches the", "brand voice and each channel's best practices."],
          input: ["The channel draft set", "The brand voice parameters"],
          steps: ["Read each draft against the brand voice.", "Tighten the language and fix the tone.", "Apply each channel's best practices.", "Leave a clean, publish-ready version."],
          output: ["Polished, on-brand assets."],
          rules: ["Voice first — do not change the facts.", "Keep each channel's format."],
        }),
      },
      {
        name: "Package & Route", tool: "Asana", instruction: "Create tasks + route", output: "♻️ week of content",
        skill: makeSkill({
          slug: "package-and-route",
          description: ["Create publishing tasks and route the", "finished assets."],
          title: "Package & Route",
          goal: ["Create a publishing task per asset, assign owners,", "and post a summary to the team channel."],
          input: ["The polished assets"],
          steps: ["Create one Asana task per asset.", "Attach the asset and assign an owner.", "Set a publish date.", "Post a summary to the team Slack channel."],
          output: ["Publishing tasks created, owners notified."],
          rules: ["One task per asset.", "Always include the publish date."],
        }),
      },
    ],
  },
  {
    emoji: "🎯",
    name: "Account & Customer Intelligence",
    forYou: "SDR/BDR · ABM · PR/AR · Product Mktg",
    tagline: "A call → an outreach kit + a story.",
    payoff: "Hours of prospect prep down to minutes — and marketing gets a story from the same call.",
    tools: ["Gong", "Claude", "Google Workspace", "Salesforce"],
    start: "Gong sales call",
    steps: [
      {
        name: "Signal Extraction", tool: "Claude", instruction: "Pull pains + signals", output: "account profile",
        skill: makeSkill({
          slug: "signal-extraction",
          description: ["Extract account signals from a sales call", "and CRM context."],
          title: "Signal Extraction",
          goal: ["From the Gong call and the Salesforce context,", "extract the account's pain points, buying signals,", "objections, and key stakeholders."],
          input: ["The Gong sales call", "The Salesforce account context"],
          steps: ["Pull the stated pain points.", "Note the buying signals and intent.", "Capture objections and risks.", "List the key stakeholders and roles."],
          output: ["A comprehensive account profile."],
          rules: ["Quote the prospect's own words.", "Separate facts from inference."],
        }),
      },
      {
        name: "Message Matching", tool: "Claude", instruction: "Match value props", output: "matched messaging",
        skill: makeSkill({
          slug: "message-matching",
          description: ["Match value props and proof points to", "an account's signals."],
          title: "Message Matching",
          goal: ["Match our value propositions and proof points to", "this account's specific signals."],
          input: ["The account profile", "The core messaging library"],
          steps: ["Map each pain point to a value prop.", "Attach a proof point to each.", "Drop anything that doesn't fit.", "Rank by relevance to this account."],
          output: ["Matched value props with supporting", "proof points."],
          rules: ["Only use approved proof points.", "Tie every claim to a real signal."],
        }),
      },
      {
        name: "Outreach Build", tool: "Claude", instruction: "Draft 3-email sequence", output: "email sequence",
        skill: makeSkill({
          slug: "outreach-build",
          description: ["Draft a personalized email sequence and", "a caller prep summary."],
          title: "Outreach Build",
          goal: ["Draft a hyper-personalized three-email sequence", "plus a concise caller prep summary."],
          input: ["The matched messaging", "The account profile"],
          steps: ["Write email 1: open on the account's signal.", "Write emails 2 and 3 to build the case.", "Personalize with profile details.", "Write a short caller prep summary."],
          output: ["A three-email sequence and a caller", "prep summary."],
          rules: ["Personalize every email — no templates.", "Keep each email under 120 words."],
        }),
      },
      {
        name: "Story-Angle Harvest", tool: "Claude", instruction: "Draft case-study angle", output: "story seed",
        skill: makeSkill({
          slug: "story-angle-harvest",
          description: ["Draft a case-study angle from the same", "sales call."],
          title: "Story-Angle Harvest",
          goal: ["From the same call, draft a case-study outline", "with a problem-to-solution narrative and real", "customer quotes."],
          input: ["The account profile", "The call quotes"],
          steps: ["Find the before/after story in the call.", "Outline problem, solution, and result.", "Pull two or three quotable lines.", "Draft a short case-study seed."],
          output: ["A customer story seed."],
          rules: ["Use only quotes the customer actually said.", "Get approval before publishing."],
        }),
      },
      {
        name: "Personalize & Review", tool: "Salesforce", instruction: "Edit + log to CRM", output: "🎯 outreach kit",
        skill: makeSkill({
          slug: "personalize-and-review",
          description: ["Finalize the outreach kit and log it to", "the CRM."],
          title: "Personalize & Review",
          goal: ["Apply a final human edit, then load the sequence", "into the CRM and notify the account owner."],
          input: ["The outreach kit", "The story seed"],
          steps: ["Do a final human edit for tone.", "Load the sequence into Salesforce.", "Attach the story seed for marketing.", "Notify the account executive."],
          output: ["A production-ready outreach kit, logged", "in the CRM."],
          rules: ["A human signs off before send.", "Log everything to the right account."],
        }),
      },
    ],
  },
  {
    emoji: "📊",
    name: "Performance Narrator",
    forYou: "Demand Gen · Web/Email · Ops",
    tagline: "Export → a clear story + dashboard.",
    payoff: "A day of reporting becomes minutes — and the wins flow back into our messaging.",
    tools: ["Mixpanel", "Google Workspace", "Claude"],
    start: "Mixpanel export",
    steps: [
      {
        name: "Data Intake", tool: "Claude", instruction: "Normalize the data", output: "clean dataset",
        skill: makeSkill({
          slug: "data-intake",
          description: ["Pull and normalize campaign data into one", "clean dataset."],
          title: "Data Intake",
          goal: ["Pull the campaign data from Mixpanel and any CSV", "exports and normalize it into one clean,", "de-duplicated dataset."],
          input: ["Mixpanel events", "Any CSV exports"],
          steps: ["Pull the relevant events and exports.", "Align the schemas and field names.", "De-duplicate and fix data types.", "Output one tidy dataset."],
          output: ["A standardized campaign performance dataset."],
          rules: ["Never drop rows silently — log what's removed.", "Keep the source units consistent."],
        }),
      },
      {
        name: "Insight Extraction", tool: "Claude", instruction: "Find wins + anomalies", output: "findings",
        skill: makeSkill({
          slug: "find-insights",
          description: ["Find the wins, losses, and anomalies in", "a clean dataset."],
          title: "Insight Extraction",
          goal: ["From the clean dataset, find the winning", "creative, the underperforming assets, and any", "anomalies versus our benchmarks."],
          input: ["The clean dataset", "Our goals and benchmarks"],
          steps: ["Compare each asset to its benchmark.", "Flag the top performers and the laggards.", "Spot anomalies worth explaining.", "Quantify each finding."],
          output: ["A statistical findings log."],
          rules: ["Show the numbers behind each claim.", "Call out low-sample results."],
        }),
      },
      {
        name: "Narrative Generation", tool: "Claude", instruction: "Write exec read-out", output: "read-out",
        skill: makeSkill({
          slug: "narrative-generation",
          description: ["Turn the findings into an executive", "read-out."],
          title: "Narrative Generation",
          goal: ["From the findings, write an executive read-out:", "a TL;DR, the top wins, the top losses, and an", "immediate actions list."],
          input: ["The findings log"],
          steps: ["Write a one-line TL;DR.", "List the top three wins.", "List the top three losses.", "End with the next actions."],
          output: ["An executive read-out draft."],
          rules: ["Lead with the takeaway.", "Every claim cites a number."],
        }),
      },
      {
        name: "Dashboard Build", tool: "Claude", instruction: "Build the dashboard", output: "📊 dashboard",
        skill: makeSkill({
          slug: "dashboard-build",
          description: ["Build an interactive dashboard from the", "dataset and insights."],
          title: "Dashboard Build",
          goal: ["Generate an interactive dashboard that", "visualizes the key metrics from the dataset", "and insights."],
          input: ["The clean dataset", "The findings"],
          steps: ["Pick the metrics that matter most.", "Choose the right chart per metric.", "Lay out the dashboard.", "Make it refresh from live data where possible."],
          output: ["An interactive dashboard with the key charts."],
          rules: ["Chart only what drives a decision.", "Label axes and units clearly."],
        }),
      },
      {
        name: "Feedback-Loop Note", tool: "Claude", instruction: "Summarize for the Lake", output: "update package",
        skill: makeSkill({
          slug: "feedback-loop-note",
          description: ["Summarize the winning patterns for the", "Content Lake."],
          title: "Feedback-Loop Note",
          goal: ["Summarize the winning hooks and messaging shifts", "in a structured update for the Content Lake."],
          input: ["The read-out and dashboard"],
          steps: ["Pull the patterns that won.", "Note the messaging shifts to make.", "Format as a structured update.", "File it to the Content Lake."],
          output: ["A structured update package for the", "Content Lake."],
          rules: ["Only include proven patterns.", "Keep it short and actionable."],
        }),
      },
    ],
  },
  {
    emoji: "☀️",
    name: "Morning Briefing",
    forYou: "Anyone with a packed calendar",
    tagline: "A scheduled agent that preps your day.",
    payoff: "Walk in already prepped — every morning, before you've finished your coffee.",
    tools: ["Google Workspace", "Asana", "Claude", "Artifact"],
    start: "calendar + Asana",
    steps: [
      {
        name: "Calendar Sweep", tool: "Claude", instruction: "Read today's calendar", output: "meetings",
        skill: makeSkill({
          slug: "calendar-sweep",
          description: ["Read today's calendar and pull the", "meetings."],
          title: "Calendar Sweep",
          goal: ["Read today's Google Calendar and pull every", "meeting with its time, attendees, agenda, and", "any attached docs."],
          input: ["Today's Google Calendar"],
          steps: ["List today's meetings in time order.", "Capture the attendees for each.", "Pull the agenda and attached docs.", "Flag anything missing a clear purpose."],
          output: ["A structured list of today's meetings."],
          rules: ["Today only.", "Keep times in the user's timezone."],
        }),
      },
      {
        name: "Task Pull", tool: "Claude", instruction: "Read Asana tasks", output: "task list",
        skill: makeSkill({
          slug: "task-pull",
          description: ["Pull the day's due and overdue tasks", "from Asana."],
          title: "Task Pull",
          goal: ["Read Asana and pull the tasks due today and any", "overdue, with project, priority, and status."],
          input: ["The user's Asana tasks"],
          steps: ["Pull the tasks due today.", "Add any overdue tasks.", "Capture project, priority, and due time.", "Sort by priority."],
          output: ["A prioritized task list for today."],
          rules: ["Only the user's own tasks.", "Flag anything blocked."],
        }),
      },
      {
        name: "Meeting Prep", tool: "Claude", instruction: "Prep each meeting", output: "prep notes",
        skill: makeSkill({
          slug: "meeting-prep",
          description: ["Prepare a short brief for each meeting", "on the calendar."],
          title: "Meeting Prep",
          goal: ["For each meeting, summarize the purpose, who's", "attending, the status of related work, and two", "or three talking points or decisions needed."],
          input: ["Today's meetings", "Related Asana tasks"],
          steps: ["For each meeting, state the purpose.", "Note who's attending and why.", "Pull the latest on related work.", "List two or three talking points."],
          output: ["Per-meeting prep notes."],
          rules: ["Keep each prep to a few lines.", "Surface decisions that need the user."],
        }),
      },
      {
        name: "Brief Synthesis", tool: "Claude", instruction: "Write the brief", output: "daily brief",
        skill: makeSkill({
          slug: "brief-synthesis",
          description: ["Combine tasks and meeting prep into one", "daily brief."],
          title: "Brief Synthesis",
          goal: ["Write a tight daily brief: today's top priorities,", "a time-ordered schedule, and a prep block for", "each meeting."],
          input: ["The prioritized task list", "The per-meeting prep notes"],
          steps: ["Lead with today's top three priorities.", "Lay out the schedule in time order.", "Attach the prep block to each meeting.", "Keep the whole thing skimmable."],
          output: ["A daily brief: priorities, schedule, and", "meeting prep."],
          rules: ["One screen, skimmable.", "Priorities first."],
        }),
      },
      {
        name: "Build Dashboard", tool: "Artifact", instruction: "Build the dashboard · 7:30am", output: "☀️ live dashboard",
        skill: makeSkill({
          slug: "build-dashboard",
          description: ["Turn the daily brief into an interactive", "dashboard the user can click through."],
          title: "Build Dashboard",
          goal: ["Render the finished brief as an interactive", "dashboard Artifact — schedule, tasks, and meeting", "prep the user can open, filter, and check off —", "ready every morning at 7:30 on a Cowork schedule."],
          input: ["The finished daily brief"],
          steps: ["Lay out the day as cards: schedule, priorities, prep.", "Make tasks checkable and meetings expandable.", "Add a filter for what's still open.", "Publish it as an Artifact and link it.", "Schedule the run for 7:30 each morning."],
          output: ["A live dashboard, refreshed each morning."],
          outputNote: ["An Artifact is a live mini-app — the user", "interacts with it, not a static message."],
          frontNote: ["This skill runs on a Cowork schedule —", "no one has to trigger it."],
          rules: ["Runs unattended on schedule.", "Interactive, not a static post.", "If a connector fails, retry then alert."],
        }),
      },
    ],
  },
];

/** Toolchain chips, deck style. */
function ToolChips({ tools }: { tools: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">toolchain</span>
      {tools.map((t) => (
        <span key={t} className="rounded-lg border border-cyan/30 bg-tile px-2.5 py-1 font-mono text-xs text-cyan">
          {t}
        </span>
      ))}
    </div>
  );
}

/** The 5-build menu (the "choose 1 of 5"). */
function BuildMenu() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-5">
      {BUILDS.map((b, i) => (
        <div key={b.name} className="flex flex-col rounded-2xl border border-white/10 bg-tile p-4 transition hover:border-cyan/50">
          <div className="flex items-start justify-between">
            <span className="text-3xl">{b.emoji}</span>
            <span className="font-mono text-[9px] text-subtle">0{i + 1}</span>
          </div>
          <div className="mt-3 text-base font-bold leading-tight text-ink">{b.name}</div>
          <p className="mt-1.5 flex-1 text-xs font-light leading-snug text-subtle">{b.tagline}</p>
          <div className="mt-3 border-t border-white/10 pt-2 font-mono text-[9px] uppercase leading-snug tracking-wide text-cyan/70">{b.forYou}</div>
        </div>
      ))}
    </div>
  );
}

/** One line of SKILL.md text, lightly coloured (frontmatter keys, headings). */
function SkillLine({ line }: { line: string }) {
  if (line.trim() === "") return <div>&nbsp;</div>;
  if (line.startsWith("#")) return <div className="font-semibold text-ink">{line}</div>;
  if (line.startsWith("---")) return <div className="text-subtle">{line}</div>;
  const fm = line.match(/^(name|description):(.*)$/);
  if (fm) {
    return (
      <div>
        <span className="text-cyan">{fm[1]}</span>:<span className="text-muted">{fm[2]}</span>
      </div>
    );
  }
  return <div className="text-muted">{line}</div>;
}

/** The SKILL.md review overlay for a single sub-process. A section's `note` is
 *  shown in the right margin with an arrow pointing back at the section. */
function SkillView({ skill, onBack }: { skill: SkillDoc; onBack: () => void }) {
  return (
    <motion.div
      data-deck-interactive=""
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-30 flex flex-col bg-canvas-deep px-12 py-8"
    >
      <button
        data-deck-interactive=""
        onClick={onBack}
        className="flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-tile px-4 py-2 text-sm text-muted transition hover:border-cyan/50 hover:text-ink"
      >
        ← Back to the flow
      </button>
      <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-tile shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5 font-mono text-xs text-subtle">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          {skill.slug}/<span className="text-ink">SKILL.md</span>
        </div>
        <div data-deck-scroll className="min-h-0 flex-1 overflow-y-auto px-6 py-5 font-mono text-sm leading-relaxed">
          {skill.sections.map((s, si) => (
            <div key={si} className="flex items-start gap-2">
              <div className="w-[460px] shrink-0">
                {s.lines.map((l, i) => (
                  <SkillLine key={i} line={l} />
                ))}
              </div>
              {s.note && (
                <div className="flex shrink-0 items-start gap-1.5 pt-2.5">
                  <svg width="24" height="14" viewBox="0 0 24 14" className="mt-1 shrink-0">
                    <path d="M22 7H6" stroke="#d9b75e" strokeWidth="2" strokeLinecap="round" />
                    <path d="M12 2 6 7l6 5" stroke="#d9b75e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  <div
                    className="rounded-md border border-dashed px-3 py-2 text-xs italic leading-snug"
                    style={{
                      borderColor: "rgba(217,183,94,0.5)",
                      background: "rgba(217,183,94,0.06)",
                      color: "rgba(228,205,140,0.92)",
                      transform: "skewX(-4deg)",
                    }}
                  >
                    {s.note.map((l, i) => (
                      <div key={i}>{l}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/** One build deep-dive: title + payoff + the BuildFlow + toolchain. Click any
 *  instruction to open the build's SKILL.md for review. */
function BuildSlide({ index, b }: { index: number; b: (typeof BUILDS)[number] }) {
  const [skill, setSkill] = useState<SkillDoc | null>(null);
  return (
    <Section section="build">
      <SlideShell>
        <Stagger className="flex h-full flex-col">
          <Item className="mb-2">
            <Eyebrow>
              Build 0{index + 1} · {b.forYou}
            </Eyebrow>
          </Item>
          <Item>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              {b.emoji} {b.name}
            </h2>
          </Item>
          <Item>
            <p className="mt-2 max-w-3xl text-base font-light text-muted md:text-lg">{b.payoff}</p>
          </Item>
          <div className="flex flex-1 items-center justify-center">
            <Item className="w-full">
              <BuildFlow start={b.start} steps={b.steps} onOpenSkill={setSkill} />
            </Item>
          </div>
          <Item>
            <ToolChips tools={b.tools} />
          </Item>
        </Stagger>
      </SlideShell>
      {skill && <SkillView skill={skill} onBack={() => setSkill(null)} />}
    </Section>
  );
}

// ── The deck ─────────────────────────────────────────────────────────────────

const slides: Slide[] = [
  // 1 · Title
  <SlideShell bg="grid" className="justify-center">
    <Stagger className="flex h-full flex-col items-center justify-center text-center">
      <Item>
        <img src={sysaidLogo} alt="SysAid" className="h-12 w-auto md:h-14" />
      </Item>
      <Item className="mt-10">
        <img src={claudeBurst} alt="" className="h-36 w-auto md:h-44" />
      </Item>
      <Item className="mt-8">
        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink md:text-7xl">
          AI for <GradientText>Marketing</GradientText>
        </h1>
      </Item>
      <Item>
        <p className="mt-5 text-xl font-light text-muted md:text-2xl">Using Claude Cowork</p>
      </Item>
    </Stagger>
  </SlideShell>,

  // 2 · What we'll cover today — the arc
  <ProcessSlide
    eyebrow="What we'll cover today"
    title="Four moves to a build you run Monday."
    steps={[
      { title: "Align — Speak Cowork", desc: "The handful of terms you actually need: Skill · Connector · Agent · Cowork" },
      { title: "Reframe — The Builder Mindset", desc: "See any routine as Input → Output chains you feed" },
      { title: "Build — Pick your build", desc: "Choose 1 of 5, then wire it together in Cowork across three sprints" },
      { title: "Run — Prove it live", desc: "A real run on real inputs — value you can use Monday" },
    ]}
  />,

  // ===== MOVE 1 · ALIGN — Speak Cowork =====

  // 3 · Section opener — the agent (robot) bursts into its parts and makes an artifact
  <Section section="align">
    <SlideShell bg="deep">
      <div className="pointer-events-none absolute inset-0">
        <AgentBuild />
      </div>
      <div className="relative z-10 max-w-md">
        <Eyebrow>Align · Move 01</Eyebrow>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-6xl">
          Speak <GradientText>Cowork.</GradientText>
        </h2>
        <p className="mt-5 text-lg font-light text-muted md:text-xl">
          An agent is a robot built from a few parts. Watch it come apart — then make something.
        </p>
      </div>
    </SlideShell>
  </Section>,

  // 4 · Cowork
  <TermSlide
    active={0}
    eyebrow="The engine · where it all runs"
    title="Cowork"
    lead="The agentic mode in Claude Desktop — point it at a goal and it runs the whole job across your files and tools, start to finish."
    points={[
      { title: "Works on your real files", desc: "Unlike chat, Cowork opens, edits, and saves the actual files on your computer — no more copy-paste in and out." },
      { title: "Plans and executes", desc: "Point it at a goal; it runs the whole multi-step job on its own — no babysitting each step." },
      { title: "Even on a schedule", desc: "Kick a build off on demand, or every morning at 7:30 — like your daily Briefing." },
    ]}
    visual={<CoworkBot />}
  />,

  // 5 · Skill — it's a Markdown file
  <TermSlide
    active={1}
    eyebrow="The process you author"
    title="Skill"
    lead="A Skill is just a Markdown file — a SKILL.md that teaches Claude how you do a task."
    points={[
      { title: "Plain text, no code", desc: "Frontmatter (name + description) and your steps, written in Markdown." },
      { title: "Loads when relevant", desc: "Claude reads it only when the task actually needs it." },
      { title: "Yours or shared", desc: "User-level for you, or project-level for the whole team." },
    ]}
    visual={<SkillMd />}
  />,

  // 5a · Create a skill — let Claude write it (plan mode)
  <Section section="align">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>Create a Skill · let Claude write it</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Don't write it — <GradientText>describe it.</GradientText>
          </h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            You never hand-author the file. Describe your routine, and{" "}
            <span className="text-ink">plan mode</span> lets Claude propose the whole skill before it writes a thing.
          </p>
        </Item>
        <Item className="flex flex-1 items-center justify-center">
          <PlanModeFlow />
        </Item>
        <Item>
          <p className="text-center text-sm font-light text-subtle">
            Describe it → review the plan → approve, and Claude writes the files. <span className="text-muted">(Shift+Tab toggles plan mode.)</span>
          </p>
        </Item>
      </Stagger>
    </SlideShell>
  </Section>,

  // 5b · Where it lives + how it's called (Cowork Skills panel)
  <Section section="align">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>Save it · and it just shows up</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Where it lives — and <GradientText>how it's called.</GradientText>
          </h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            Skills live in Cowork — personal to you, or shared with your team. You don't run them; Claude reaches for the right one on its own.
          </p>
        </Item>
        <Item className="flex flex-1 items-center justify-center">
          <SkillPanelCall />
        </Item>
      </Stagger>
    </SlideShell>
  </Section>,

  // 6 · MCP — bridge from language to API
  <TermSlide
    active={2}
    eyebrow="The standard underneath"
    title="MCP"
    lead="Model Context Protocol — the bridge from plain language to a real API call."
    points={[
      { title: "You speak; it calls", desc: "Say what you want; MCP turns it into the right API request." },
      { title: "One open standard", desc: "The same socket for every tool — you never touch it directly." },
      { title: "Under every connector", desc: "It's what lets Claude talk to outside services at all." },
    ]}
    visual={<McpBridge />}
  />,

  // 7 · Connector — services that speak MCP
  <TermSlide
    active={3}
    eyebrow="The plug to your tools"
    title="Connector"
    lead="A connector is a service plugged into Claude over MCP — flip it on, and Claude can use it."
    points={[
      { title: "Flip it on", desc: "Enable a service; Claude can read from it and act in it." },
      { title: "Most tools you use", desc: "Gmail, Canva, Slack, Asana — and hundreds more." },
      { title: "Acts on your behalf", desc: "Sends the email, creates the task, posts the message." },
    ]}
    visual={<ConnectorServices />}
  />,

  // 8 · Agent — the sun of services
  <TermSlide
    active={4}
    eyebrow="The orchestrator"
    title="Agent"
    lead="The agent talks to all your tools at once — pulling and pushing across services — and generates a result."
    points={[
      { title: "Plan → act → verify", desc: "Runs the loop until the goal is actually done." },
      { title: "Many tools at once", desc: "Exchanges information with each connected service." },
      { title: "Generates an artifact", desc: "The finished deliverable it produces for you." },
    ]}
    visual={<AgentHub />}
  />,

  // 9 · Synthesis — the whole chain assembled
  <Section section="align">
    <SlideShell bg="grid" className="justify-center">
      <Stagger className="flex h-full flex-col items-center justify-center text-center">
        <Item className="mb-2">
          <Eyebrow>How it all fits</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            One sentence, <GradientText>all the words.</GradientText>
          </h2>
        </Item>
        <Item className="mt-10 w-full">
          <BuildChain active={CHAIN.length} />
        </Item>
        <Item>
          <p className="mt-10 max-w-3xl text-lg font-light text-muted md:text-xl">
            <span className="font-semibold" style={{ color: "#22d3ee" }}>Cowork</span> runs a{" "}
            <span className="font-semibold" style={{ color: "#34c5f4" }}>Skill</span> that reaches your tools through{" "}
            <span className="font-semibold" style={{ color: "#38bdf8" }}>Connectors</span> (over{" "}
            <span className="font-semibold" style={{ color: "#5aa9f9" }}>MCP</span>), works as an{" "}
            <span className="font-semibold" style={{ color: "#6e9cf9" }}>Agent</span>, and produces{" "}
            <span className="font-semibold" style={{ color: "#818cf8" }}>Artifacts</span>.
          </p>
        </Item>
      </Stagger>
    </SlideShell>
  </Section>,

  // 11 · Supporting cast — two terms off the chain
  <Section section="align">
    <BulletSlide
      eyebrow="Two more, off the chain"
      title="Two more terms decide chat vs. Cowork."
      lead="Two practical terms that decide how you work."
      bullets={[
        { title: "Context window & tokens", desc: "Claude's working memory per chat has a size limit (tokens). Long chats fill it — quick asks stay in chat, big jobs go to Cowork." },
        { title: "Model tiers", desc: "Opus (deepest reasoning) · Sonnet (fast workhorse) · Haiku (fastest & cheapest). The default is fine for most building." },
        { title: "Rule of thumb", desc: "Quick question → Chat. Full job, many steps → Cowork." },
      ]}
      aside={<SupportingCard />}
    />
  </Section>,

  // ===== MOVE 2 · REFRAME — The Builder Mindset =====

  // R1 · Section opener
  <SectionOpener
    section="reframe"
    number="02"
    title="The"
    highlight="Builder Mindset."
    subtitle="Every process is a chain of smaller steps — each with an input and an output."
  />,

  // R2 · Any process zooms into its sub-processes (zoom driven by next/prev)
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>The builder mindset</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Any process breaks into smaller <GradientText>sub-processes.</GradientText>
          </h2>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <ZoomReveal
              title="A process"
              subtitle="input → output"
              start="raw input"
              revealScale={1.55}
              steps={[
                { name: "Sub-process 1", instruction: "step 1", output: "output 1" },
                { name: "Sub-process 2", instruction: "step 2", output: "output 2" },
                { name: "Sub-process 3", instruction: "step 3", output: "output 3" },
              ]}
            />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // R3 · The unit — a sub-process
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>The unit</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            A sub-process is input + instruction → <GradientText>output.</GradientText>
          </h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            Input data comes in from the left, an instruction you write comes in from the top — and an output flows out the right.
          </p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <BuildAtom />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // R4 · The cascade
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>The cascade</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Each output becomes the next step's <GradientText>input.</GradientText>
          </h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            Chain the sub-processes — every output is the next one's input — and you've described the whole process.
          </p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <CascadeDiagram />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // R5 · A real process — Creative Engine as one box (zoomed out)
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>A real one</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            A real campaign is just a chain of <GradientText>sub-processes.</GradientText>
          </h2>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <ZoomReveal
              title="Creative Engine"
              subtitle="campaign brief → 🎬 video"
              start="campaign brief"
              revealScale={1.1}
              steps={[
                { name: "Angle Extraction", tool: "Claude", instruction: "Extract persona + 3 angles", output: "structured brief" },
                { name: "Script Generation", tool: "Claude", instruction: "Write 3 UGC scripts", output: "3 scripts" },
                { name: "Hook Multiplication", tool: "Claude", instruction: "Spin up 5 hooks", output: "5 hooks" },
                { name: "Format-for-Tool", tool: "Make UGC", instruction: "Format for Make-UGC", output: "shoot doc" },
                { name: "Generate & Polish", tool: "Figma", instruction: "Render + polish", output: "🎬 video variants" },
              ]}
            />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // R6 · Broken down — the dissection
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>The build · Creative Engine</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            You feed each step an input and an <GradientText>instruction.</GradientText>
          </h2>
        </Item>
        <Item>
          <p className="mt-2 max-w-3xl text-sm font-light text-muted md:text-base">
            Data flows in from the left; you write the instruction on top. The build is writing those instructions, one box at a time.
          </p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <BuildFlow
              start="campaign brief"
              steps={[
                { name: "Angle Extraction", tool: "Claude", instruction: "Extract persona + 3 angles", output: "structured brief" },
                { name: "Script Generation", tool: "Claude", instruction: "Write 3 UGC scripts", output: "3 scripts" },
                { name: "Hook Multiplication", tool: "Claude", instruction: "Spin up 5 hooks", output: "5 hooks" },
                { name: "Format-for-Tool", tool: "Make UGC", instruction: "Format for Make-UGC", output: "shoot doc" },
                { name: "Generate & Polish", tool: "Figma", instruction: "Render + polish", output: "🎬 video variants" },
              ]}
            />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // R7 · What a clean sub-process looks like
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>What makes a clean step</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">Clear input in, clear output out.</h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            A step you can build names exactly what goes in and what comes out. A goal that can't is just a goal — until you break it down.
          </p>
        </Item>
        <div className="mt-7 grid flex-1 grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <Item className="h-full">
            <div className="flex h-full flex-col rounded-2xl border-2 border-cyan/40 bg-tile p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan">✓ A clean step</div>
              <h3 className="mt-2 text-lg font-semibold text-ink md:text-xl">“Pull the weekly numbers into a deck”</h3>
              <div className="flex flex-1 items-center justify-center py-4">
                <StepTriple input="analytics export" step="pull into deck" output="status slide" />
              </div>
              <p className="text-sm font-light text-muted">Every slot is filled — so you can build it.</p>
            </div>
          </Item>
          <Item className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-tile p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-subtle">✕ Not a step yet</div>
              <h3 className="mt-2 text-lg font-semibold text-ink md:text-xl">“Be more creative”</h3>
              <div className="flex flex-1 items-center justify-center py-4">
                <StepTriple input="?" step="?" output="?" vague />
              </div>
              <p className="text-sm font-light text-subtle">A great goal — but no input, no output. Break it into steps that each have both.</p>
            </div>
          </Item>
        </div>
        <Item className="mt-6">
          <div className="rounded-xl border border-cyan/30 bg-cyan/[0.06] px-5 py-3 text-center">
            <span className="text-sm text-muted md:text-base">
              The test — <span className="font-semibold text-cyan">name what goes in and what comes out, and it's a step you can build.</span>
            </span>
          </div>
        </Item>
      </Stagger>
    </SlideShell>
  </Section>,

  // R8 · Map your own → bridge to Build
  <Section section="reframe">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>Your turn</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">Map a process you run every week.</h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            Pick something you do every week and outline its sub-processes — from the first input to the final output.
          </p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <div className="origin-center scale-[1.6]">
              <BuildFlow
                blank
                start="your input"
                steps={[
                  { name: "?", instruction: "step 1", output: "…" },
                  { name: "?", instruction: "step 2", output: "…" },
                  { name: "?", instruction: "step 3", output: "your deliverable" },
                ]}
              />
            </div>
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // ===== MOVE 3 · BUILD — Pick your build =====

  // B1 · Section opener
  <SectionOpener
    section="build"
    number="03"
    title="Pick your"
    highlight="build."
    subtitle="Choose one of five, then wire it together in Cowork — across three sprints."
    extra={<RepoLinks />}
  />,

  // B2 · The menu — choose 1 of 5
  <Section section="build">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>Choose 1 of 5</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">Five builds — pick the one that fits your work.</h2>
        </Item>
        <Item>
          <p className="mt-2 max-w-3xl text-base font-light text-muted md:text-lg">Each turns a real Monday task into a build you can run. Pick the one that fits your work.</p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item className="w-full">
            <BuildMenu />
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // B3–B7 · One deep-dive per build (same BuildFlow language as slide 16)
  ...BUILDS.map((b, i) => <BuildSlide key={b.name} index={i} b={b} />),

  // B8 · Form your team
  <Section section="build">
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>Team up</Eyebrow>
        </Item>
        <Item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">Form a small, mixed team.</h2>
        </Item>
        <Item>
          <p className="mt-3 max-w-3xl text-base font-light text-muted md:text-lg">
            Teams of 3–4 from different disciplines — so every part of the chain has an owner. A floating champion keeps you unblocked.
          </p>
        </Item>
        <div className="flex flex-1 items-center justify-center">
          <Item>
            <div className="flex flex-col items-center gap-6">
              <div className="flex flex-wrap items-center justify-center gap-3">
                {["Content", "Design", "BDR", "Demand Gen"].map((r) => (
                  <div key={r} className="rounded-xl border border-cyan/40 bg-tile px-5 py-3 text-base font-semibold text-ink">
                    {r}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-tile px-4 py-2 text-sm text-muted">
                <span className="text-cyan">★</span> + a floating champion mentor
              </div>
            </div>
          </Item>
        </div>
      </Stagger>
    </SlideShell>
  </Section>,

  // B9 · The three build sprints
  <Section section="build">
    <ProcessSlide
      eyebrow="How you'll build · 3 sprints"
      title="From by-hand to a clean live run."
      steps={[
        { title: "Sprint 1 · Manual first", desc: "Deconstruct your process by hand; get the first sub-processes working on real campaign inputs." },
        { title: "Sprint 2 · Connect the chain", desc: "Wire the steps together in Cowork — clean handoffs where each output feeds the next." },
        { title: "Sprint 3 · Finalize & run", desc: "Polish for brand, test a clean full run on fresh inputs, and draft your live demo." },
      ]}
    />
  </Section>,
];

/** The question each slide leaves open — shown in the same fixed spot on every
 *  slide; the next slide's header answers it. One entry per slide, in order. */
const questions: string[] = [
  "What will I actually leave with?", // 1 Title
  "What do I need to understand first?", // 2 Agenda
  "What's the engine it all runs in?", // 3 Align opener
  "What do I hand it to do a task?", // 4 Cowork
  "Do I have to write that file myself?", // 5 Skill
  "Where does it live, and how does it run?", // 6 Create skill
  "How does a skill reach my tools?", // 7 Where it lives
  "Which tools can it reach?", // 8 MCP
  "What ties them into actual work?", // 9 Connector
  "So how does the whole stack fit?", // 10 Agent
  "What else shapes how I work day to day?", // 11 Synthesis
  "How do I turn my own work into a build?", // 12 Supporting cast
  "What does that chain look like up close?", // 13 Reframe opener
  "What is one sub-process made of?", // 14 Process (zoom)
  "How do sub-processes connect?", // 15 Anatomy
  "Does this hold for real marketing work?", // 16 Cascade
  "How do I drive each step?", // 17 Creative Engine (zoom)
  "What makes a step actually buildable?", // 18 Feed each step
  "Can I map my own work this way?", // 19 Clean step
  "Which one should I build first?", // 20 Map your own
  "What are my choices?", // 21 Build opener
  "What does each one actually deliver?", // 22 Menu
  "What if my asset already exists?", // 23 Creative Engine
  "What about turning conversations into pipeline?", // 24 Repurposing
  "What about proving what worked?", // 25 Account Intelligence
  "What about staying ahead every day?", // 26 Performance Narrator
  "Who do I build this with?", // 27 Morning Briefing
  "How do we go from idea to a live run?", // 28 Form team
  "What's stopping us from starting Monday?", // 29 Three sprints
];

/** Root of the presentation — English, left-to-right, then the deck. */
export function Presentation() {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }, []);
  return <Deck slides={slides} questions={questions} />;
}
