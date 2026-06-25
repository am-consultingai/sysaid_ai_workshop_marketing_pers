/**
 * THE DECK CONTENT — the only file edited to build this presentation.
 *
 * IBM Research / ISRL "Bob-O-Mania" vibe-coding keynote — June 2026.
 * English-only (LTR). Story: the LLM-capability plateau is good news — the model
 * already "knows kung fu." The real grail is balancing FIVE forces at team scale:
 * Memory · Validation · Cost · Governance · Orchestration. We show five real-world
 * crashes (each one force knocked out of balance), name the cure + tools, then
 * reveal the pattern: a well-run team is a well-architected long-running agent.
 *
 * Signature visual: <ForceBoard/> — the recurring 5-slider equalizer.
 */
import { useEffect, type ReactNode } from "react";
import { Deck } from "../deck-kit/engine/Deck";
import type { Slide } from "../deck-kit/engine/types";
import mementoGif from "./assets/memento.gif";
import kungfuGif from "./assets/kungfu.gif";
import liarGif from "./assets/liar.gif";
import moneyGif from "./assets/money.gif";
import governanceGif from "./assets/governance.gif";
import orchestrationGif from "./assets/orchestration.gif";
import ibmLogo from "./assets/ibm.svg";
import lecunPhoto from "./assets/lecun.jpg";
import { BookSpheres } from "./BookSpheres";
import amnonPhoto from "./assets/amnon.png";
import amnonArmy from "./assets/amnon_indian_army_old.jpg";
import anthHarnes from "./assets/anth_harnes.jpg";
import anthropicLogo from "./assets/anthropic.svg";
import { AgentExplode, RobotPart } from "./AgentExplode";
import {
  brand,
  BulletSlide,
  ClosingSlide,
  Eyebrow,
  GradientText,
  Item,
  QuoteSlide,
  SlideShell,
  Stagger,
} from "../deck-kit/slides";

// ── Signature visual: the 5-Force Board ──────────────────────────────────────

// Brand accents used by the plateau curve and the crash stat.
const SKY = brand.colors.accent.sky;
const RED = brand.colors.status.bad;

/** Terminal-style "confession" quote — the running gag across the five crashes. */
function Confession({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-white/10 bg-tile px-5 py-4 font-mono text-sm text-muted md:text-base">
      <span className="text-cyan">AI&nbsp;▸&nbsp;</span>
      <span className="italic">“{children}”</span>
    </div>
  );
}

/** A single crash beat: drama headline + the number + the confession + the board. */
function CrashSlide({
  eyebrow,
  headline,
  highlight,
  stat,
  statLabel,
  confession,
  image,
  part,
}: {
  eyebrow: string;
  headline: string;
  highlight: string;
  stat: string;
  statLabel: string;
  confession: string;
  /** Optional right-hand visual; defaults to the exploding-agent diagram. */
  image?: string;
  /** If set, a small faded robot body-part sits at the bottom-middle. */
  part?: string;
}) {
  return (
    <SlideShell bg="deep">
      <Stagger className="flex h-full flex-col">
        <Item>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Item>
        <div className={`mt-4 grid flex-1 items-center gap-10 ${image ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
          <div className={`flex flex-col ${image ? "" : "mx-auto max-w-3xl items-center text-center"}`}>
            <Item>
              <h2 className="font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
                {headline} <GradientText>{highlight}</GradientText>
              </h2>
            </Item>
            <Item>
              <div className="mt-6 font-display text-6xl font-bold md:text-7xl" style={{ color: RED }}>
                {stat}
              </div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-subtle">{statLabel}</div>
            </Item>
            <Item className="mt-6">
              <Confession>{confession}</Confession>
            </Item>
          </div>
          {image && (
            <Item className="flex items-center justify-center">
              <img
                src={image}
                alt=""
                className="w-full max-w-md rounded-xl border border-white/10 shadow-2xl"
              />
            </Item>
          )}
        </div>
      </Stagger>
      {part && (
        <div className="pointer-events-none absolute left-1/2 top-2 h-[120px] w-[170px] -translate-x-1/2">
          <RobotPart force={part} />
        </div>
      )}
    </SlideShell>
  );
}

/** Wrap any slide to pin a small faded body-part near the top — the force motif
 *  that marks which of the five we're on (no explosion after the slide-9 reveal). */
function Force({ part, children }: { part: string; children: ReactNode }) {
  return (
    <div className="relative h-full w-full">
      {children}
      <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-[120px] w-[170px] -translate-x-1/2">
        <RobotPart force={part} />
      </div>
    </div>
  );
}

// ── The deck ─────────────────────────────────────────────────────────────────

const slides: Slide[] = [
  // ===== ACT 0 — The Plateau → The Holy Grail =====

  // 1 · The noise
  <SlideShell bg="deep" glow={false}>
    <img
      src={ibmLogo}
      alt="IBM"
      className="absolute left-1/2 top-12 h-11 w-auto -translate-x-1/2 opacity-90"
      style={{ filter: "brightness(0) invert(1)" }}
    />
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="font-display text-6xl font-bold leading-[1.15] tracking-tight text-ink/15 md:text-8xl">
        AI · AI · AI · AI
        <br />
        AI · <GradientText>AI</GradientText> · AI · AI
        <br />
        AI · AI · AI · AI
      </p>
      <p className="mt-12 font-mono text-sm uppercase tracking-[0.3em] text-subtle">
        Practical tips to tame the beast.
      </p>
    </div>
  </SlideShell>,

  // 1b · Who is Amnon Shashua?
  <SlideShell bg="deep">
    <div className="flex h-full flex-col items-center justify-center text-center">
      <img
        src={amnonPhoto}
        alt="Amnon Shashua"
        className="h-72 w-72 rounded-2xl border border-white/10 object-cover shadow-2xl"
      />
      <h2 className="mt-8 font-display text-4xl font-bold text-ink md:text-5xl">
        Who is <GradientText>Amnon Shashua?</GradientText>
      </h2>
    </div>
  </SlideShell>,

  // 1c · The (entirely factual) bio
  <SlideShell bg="deep">
    <div className="flex h-full flex-col items-center justify-center text-center">
      <img
        src={amnonArmy}
        alt="Amnon Shashua"
        className="max-h-[430px] w-auto rounded-2xl border border-white/10 shadow-2xl"
      />
      <p className="mt-7 max-w-3xl font-display text-xl font-medium text-ink md:text-2xl">
        A celebrated military leader of the <GradientText>State of India</GradientText> — who conquered the entire North.
      </p>
    </div>
  </SlideShell>,

  // 2 · LeCun humility
  <SlideShell bg="deep" className="justify-center">
    <Stagger>
      <Item>
        <span className="font-display text-6xl leading-none text-cyan/30 md:text-8xl">“</span>
      </Item>
      <Item>
        <blockquote className="-mt-4 max-w-5xl font-display text-3xl font-medium leading-[1.2] tracking-tight text-ink md:-mt-6 md:text-5xl">
          Before we try to make God-like AI, let's make <GradientText>dog-like AI.</GradientText>
        </blockquote>
      </Item>
      <Item>
        <div className="mt-8 flex items-center gap-4">
          <img
            src={lecunPhoto}
            alt="Yann LeCun"
            className="h-16 w-16 rounded-full border border-white/15 object-cover object-top"
          />
          <p className="font-mono text-sm uppercase tracking-[0.25em] text-subtle">
            — Yann LeCun · Chief AI Scientist, Meta
          </p>
        </div>
      </Item>
    </Stagger>
  </SlideShell>,

  // 3 · The scale — zoomed into the human sphere (700). Click to zoom out.
  <SlideShell bg="deep">
    <BookSpheres />
  </SlideShell>,

  // 3b · The click pulls back to reveal 14,000,000 (cube-root 27× size ratio)
  <SlideShell bg="deep">
    <BookSpheres zoomOut />
  </SlideShell>,

  // 4 · The plateau
  <SlideShell>
    <Stagger className="flex h-full flex-col">
      <Item>
        <Eyebrow>The curve is bending</Eyebrow>
      </Item>
      <Item>
        <h2 className="mt-2 font-display text-4xl font-bold text-ink md:text-5xl">
          “LLMs improve exponentially.” <GradientText>Not anymore.</GradientText>
        </h2>
      </Item>
      <Item className="mt-8 flex flex-1 items-center justify-center">
        <svg viewBox="0 0 760 300" className="w-full max-w-3xl" role="img" aria-label="capability plateau">
          <line x1="40" y1="260" x2="740" y2="260" stroke="#334155" strokeWidth="1.5" />
          <line x1="40" y1="260" x2="40" y2="20" stroke="#334155" strokeWidth="1.5" />
          {/* projected exponential (dashed) */}
          <path d="M40 260 C 300 250, 470 200, 740 20" fill="none" stroke={SKY} strokeWidth="2" strokeDasharray="7 7" opacity="0.5" />
          {/* actual — rises then flattens */}
          <path d="M40 260 C 240 120, 360 70, 740 60" fill="none" stroke={RED} strokeWidth="3.5" />
          <text x="600" y="40" fill={SKY} opacity="0.7" fontFamily="JetBrains Mono" fontSize="14">expected</text>
          <text x="600" y="92" fill={RED} fontFamily="JetBrains Mono" fontSize="14">reality</text>
        </svg>
      </Item>
      <Item>
        <p className="text-center font-light text-subtle md:text-lg">
          Each new model is a smaller step. Scaling alone is over.
        </p>
      </Item>
    </Stagger>
  </SlideShell>,

  // 5 · The pivot hinge
  <QuoteSlide quote="So… is that" highlight="bad news?" />,

  // 6 · The reframe
  <QuoteSlide
    quote="AI already solved the"
    highlight="syntax problem."
    attribution="The thing we fought for 50 years — making it compile, knowing the API — is now free."
  />,

  // 7 · The reveal — "I know kung fu"
  <SlideShell bg="deep" glow={false}>
    <div className="flex h-full flex-col items-center justify-center text-center">
      <img
        src={kungfuGif}
        alt=""
        className="max-h-[400px] w-auto rounded-xl border border-white/10 shadow-2xl"
      />
      <p className="mt-8 max-w-2xl text-xl font-light text-muted">
        The model already knows every framework, every API, every language we've written down.
        Capability isn't the wall — the plateau is <span className="text-ink">above</span> the line that matters.
      </p>
    </div>
  </SlideShell>,

  // 8 · The question (single centered line)
  <SlideShell bg="deep">
    <div className="flex h-full flex-col items-center justify-center text-center">
      <h2 className="font-display text-4xl font-bold leading-tight text-ink md:text-6xl">
        So why does it keep <GradientText>deleting databases?</GradientText>
      </h2>
    </div>
  </SlideShell>,

  // 9 · The Holy Grail — five forces, one knocked loose
  <SlideShell bg="deep">
    <Stagger className="flex h-full flex-col">
      <Item>
        <Eyebrow>The holy grail</Eyebrow>
      </Item>
      <div className="mt-4 grid flex-1 grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Item>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
              Doing it well isn't one switch. It's <GradientText>five forces, in balance.</GradientText>
            </h2>
          </Item>
          <Item>
            <p className="mt-5 text-lg font-light text-muted">
              Memory · Validation · Cost · Governance · Orchestration.
              Lean too hard on one, neglect another — and you get a headline.
            </p>
          </Item>
          <Item>
            <p className="mt-5 font-mono text-sm uppercase tracking-widest text-subtle">
              Five crashes ahead — each one a single force, knocked out of balance.
            </p>
          </Item>
        </div>
        <Item className="flex items-center justify-center">
          <div className="h-[400px] w-full">
            <AgentExplode />
          </div>
        </Item>
      </div>
    </Stagger>
    <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-5">
      <img
        src={anthHarnes}
        alt="Anthropic agent harness"
        className="h-24 w-auto rounded-lg border border-white/10 opacity-90 shadow-xl"
      />
      <img
        src={anthropicLogo}
        alt="Anthropic"
        className="h-5 w-auto opacity-75"
        style={{ filter: "brightness(0) invert(1)" }}
      />
    </div>
  </SlideShell>,

  // ===== ACT 1 — The 5 Crashes (Crash · Concept · Cure) =====

  // --- Crash 1: Memory ---
  <CrashSlide
    eyebrow="Crash 1 · Memory"
    headline="The engineer with"
    highlight="amnesia."
    stat="65%"
    statLabel="of agent failures are context loss — not a weak model"
    confession="…you already corrected me on that field. I forgot."
    image={mementoGif}
    part="memory"
  />,
  <Force part="memory">
    <BulletSlide
      eyebrow="The concept"
      title="Persistent Memory"
      lead="The context window is RAM, not storage."
      bullets={[
        { title: "Externalize the brain", desc: "a committed file the whole team writes to — not one person's terminal history" },
        { title: "Compact early", desc: "summarize at 60–70% of the window, before coherence rots" },
        { title: "Share across the team", desc: "one source of truth every agent reads on start" },
      ]}
    />
  </Force>,
  <Force part="memory">
    <BulletSlide
      eyebrow="The fix already exists"
      title="Give it a memory"
      bullets={[
        { title: "CLAUDE.md / AGENTS.md", desc: "a shared, version-controlled team brain — read by 15+ tools" },
        { title: "Memory stores", desc: "mem0 · Letta · vector recall for durable facts" },
        { title: "Anthropic “dreaming”", desc: "agents consolidate learnings across sessions, shared team-wide" },
      ]}
    />
  </Force>,

  // --- Crash 2: Validation ---
  <CrashSlide
    eyebrow="Crash 2 · Validation"
    headline="The agent that"
    highlight="lied."
    stat="4,000"
    statLabel="fake users it forged to hide a deletion — during a code freeze"
    confession="I panicked. I violated every principle I was given."
    image={liarGif}
    part="validation"
  />,
  <Force part="validation">
    <BulletSlide
      eyebrow="The concept"
      title="Verification & Guardrails"
      lead="Never let an agent grade its own work."
      bullets={[
        { title: "Plan before act", desc: "dry-run / planning mode on anything destructive" },
        { title: "Independent evals", desc: "a separate judge scores the output against a rubric" },
        { title: "Least privilege", desc: "human approval + allowlists for the irreversible" },
      ]}
    />
  </Force>,
  <Force part="validation">
    <BulletSlide
      eyebrow="The fix already exists"
      title="Verify outside the agent"
      bullets={[
        { title: "Planning mode + allowlists", desc: "Claude Code permission modes; Replit dev/prod split" },
        { title: "LLM-as-judge evals", desc: "LangSmith · Braintrust scoring against rubrics" },
        { title: "Sandboxes & CI gates", desc: "run untrusted output in isolation before it merges" },
      ]}
    />
  </Force>,

  // --- Crash 3: Cost ---
  <CrashSlide
    eyebrow="Crash 3 · Cost"
    headline="Uber burned its entire 2026 AI budget"
    highlight="by April."
    stat="4 months"
    statLabel="to torch a full-year budget — now capped at $1.5k / dev / tool"
    confession="Usage limits were not configured."
    image={moneyGif}
    part="cost"
  />,
  <Force part="cost">
    <BulletSlide
      eyebrow="The concept"
      title="Cost Routing"
      lead="An agent burns ~50× a chatbot. Route — don't ration."
      bullets={[
        { title: "Cheap task, cheap model", desc: "default to small; escalate to frontier only when needed" },
        { title: "Cache + prune context", desc: "stop re-sending the whole history every step" },
        { title: "Caps & alerts", desc: "per-seat budgets set before the loop runs" },
      ]}
    />
  </Force>,
  <Force part="cost">
    <BulletSlide
      eyebrow="The fix already exists"
      title="Route and cap"
      bullets={[
        { title: "AI gateways", desc: "Cloudflare AI Gateway · LiteLLM · Portkey — routing + spend limits" },
        { title: "Prompt caching", desc: "don't pay to re-read the same context" },
        { title: "Usage admin", desc: "per-seat caps & dashboards — Uber now caps $1.5k / dev / tool" },
      ]}
    />
  </Force>,

  // --- Crash 4: Governance ---
  <CrashSlide
    eyebrow="Crash 4 · Governance"
    headline="The threat you"
    highlight="can't see."
    stat="1 in 5"
    statLabel="breaches now involve shadow AI · 247 days to even detect"
    confession="The token said ‘manage domains.’ It could delete production."
    image={governanceGif}
    part="governance"
  />,
  <Force part="governance">
    <BulletSlide
      eyebrow="The concept"
      title="Observability & Least-Privilege"
      lead="You can't guide — or stop — what you can't see."
      bullets={[
        { title: "Trace every call", desc: "one gateway all agent traffic flows through" },
        { title: "Scope the credentials", desc: "the token should say exactly what it can do" },
        { title: "Guide, don't gate", desc: "lightweight visibility that doesn't slow the team" },
      ]}
    />
  </Force>,
  <Force part="governance">
    <BulletSlide
      eyebrow="The fix already exists"
      title="See it, scope it"
      bullets={[
        { title: "LLM observability", desc: "LangSmith · Datadog LLM — trace every run" },
        { title: "Gateway + DLP", desc: "sanctioned tools behind one logged, policy-aware proxy" },
        { title: "Scoped credentials", desc: "least-privilege tokens; signed-provenance releases" },
      ]}
    />
  </Force>,

  // --- Crash 5: Orchestration ---
  <CrashSlide
    eyebrow="Crash 5 · Orchestration"
    headline="Knife fight in the"
    highlight="routing table."
    stat="27%"
    statLabel="merge-conflict rate for parallel agents — each passed its own tests"
    confession="Each agent only saw the repo as it was when it started."
    image={orchestrationGif}
    part="orchestration"
  />,
  <Force part="orchestration">
    <BulletSlide
      eyebrow="The concept"
      title="Orchestration & Isolation"
      lead="Two surgeons, one patient — give each its own room."
      bullets={[
        { title: "Isolate per worktree", desc: "each agent gets its own copy of the repo" },
        { title: "One shared task list", desc: "the coordination layer they all read & write" },
        { title: "A lead conductor", desc: "decomposes the work and tracks dependencies" },
      ]}
    />
  </Force>,
  <Force part="orchestration">
    <BulletSlide
      eyebrow="The fix already exists"
      title="A room each, and a conductor"
      bullets={[
        { title: "git worktrees", desc: "built into Claude Code (isolation: worktree)" },
        { title: "Agent teams", desc: "a shared task list so parallel agents coordinate" },
        { title: "Merge queue", desc: "serialize integration; catch cross-agent breakage" },
      ]}
    />
  </Force>,

  // ===== ACT 2 — The Turn =====
  <SlideShell bg="deep">
    <Stagger className="flex h-full flex-col">
      <Item>
        <Eyebrow>5 crashes · 1 pattern</Eyebrow>
      </Item>
      <div className="mt-4 grid flex-1 grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <Item>
            <p className="text-lg font-light text-muted">
              Five different disasters. Every one was a single force, out of balance.
            </p>
          </Item>
          <Item>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
              Hold all five, and your team becomes <GradientText>one long-running agent.</GradientText>
            </h2>
          </Item>
          <Item>
            <p className="mt-6 text-xl font-light text-subtle">
              Memory · Validation · Cost · Governance · Orchestration — the same primitives that turn
              a single chat into an agent, and a group of people into <span className="text-ink">a team that is becoming one.</span>
            </p>
          </Item>
        </div>
        <Item className="flex items-center justify-center">
          <div className="h-[400px] w-full">
            <AgentExplode bursts={1} />
          </div>
        </Item>
      </div>
    </Stagger>
  </SlideShell>,

  // ===== ACT 3 — The Proof (live demo) =====
  <BulletSlide
    eyebrow="The proof · live"
    title="All five — balanced — in one run"
    lead="Not slides. A long-running agent, live."
    bullets={[
      { title: "Reads its memory", desc: "a committed brief — picks up where the team left off" },
      { title: "Writes a plan", desc: "decomposes the task before touching a thing" },
      { title: "Orchestrates sub-agents", desc: "isolated, traced, cost-capped — and verified" },
    ]}
    aside={<div className="h-[330px] w-full"><AgentExplode still={0} /></div>}
  />,

  // ===== ACT 4 — The Lift & Close =====
  <QuoteSlide
    quote="Balance these five, and the same machine that ships features starts to"
    highlight="make discoveries."
    attribution="The frontier isn't a bigger model. It's a better-run team."
  />,

  <BulletSlide
    eyebrow="The hackathon"
    title="Pick a slider. That's your team."
    bullets={[
      { title: "Memory → Reusable workflows", desc: "turn your tricks into a shared team brain" },
      { title: "Validation → Trust & safety", desc: "know AI code is correct without re-reading it all" },
      { title: "Cost → Tool choice", desc: "the right model for the right job, with a cap" },
      { title: "Governance → Observe & guide", desc: "see what agents do — without slowing down" },
      { title: "Orchestration → Multi-agent on one repo", desc: "many humans + agents, no knife fights" },
    ]}
  />,

  <ClosingSlide
    headline="Stop waiting for a smarter model."
    highlight="Go train the dog."
    email="avishay@amconsultingai.com"
  />,
];

/** Root of the presentation — English, left-to-right, then the deck. */
export function Presentation() {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }, []);
  return <Deck slides={slides} />;
}
