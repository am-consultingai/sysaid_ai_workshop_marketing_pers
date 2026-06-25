/**
 * 700 vs 14,000,000 books — an honest size comparison.
 * Books pack a sphere at equal density, so count ∝ volume ∝ radius³ → the LLM
 * sphere is the cube-root of 20,000 ≈ 27× the human sphere's radius. We render
 * only a few books for flavour; the 27× size ratio + the numbers carry the truth.
 *
 * Two beats (split across two slides for a click-driven reveal):
 *   <BookSpheres/>          — zoomed INTO the human sphere (700). Static.
 *   <BookSpheres zoomOut/>  — the click that advances pulls the camera back to
 *                             reveal the human sphere as a speck beside the giant.
 * Pure CSS + Motion, no 3D engine.
 */
import { useMemo } from "react";
import { motion } from "motion/react";

const BOOKS = ["📕", "📗", "📘", "📙", "📚"];

/** Even sunflower (phyllotaxis) packing inside a disc of radius R. */
function disc(n: number, R: number) {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const r = R * Math.sqrt((i + 0.5) / n);
    const a = i * 2.399963229; // golden angle
    out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
  }
  return out;
}

function Sphere({ d, count, bookPx }: { d: number; count: number; bookPx: number }) {
  const pts = useMemo(() => disc(count, (d / 2) * 0.84), [count, d]);
  return (
    <div
      className="relative rounded-full"
      style={{
        width: d,
        height: d,
        background: "radial-gradient(circle at 36% 30%, rgba(56,189,248,0.30), rgba(13,19,33,0.96) 72%)",
        boxShadow: "inset 0 0 50px rgba(0,0,0,0.55), 0 0 80px rgba(56,189,248,0.20)",
        border: "1px solid rgba(255,255,255,0.09)",
        overflow: "hidden",
      }}
    >
      {pts.map((p, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%,-50%) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`,
            fontSize: bookPx,
            lineHeight: 1,
          }}
        >
          {BOOKS[i % BOOKS.length]}
        </span>
      ))}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{ inset: 0, background: "radial-gradient(circle at 34% 26%, rgba(255,255,255,0.18), transparent 42%)" }}
      />
    </div>
  );
}

const DBIG = 432;
const DSMALL = DBIG / 27; // ≈ 16 — the honest cube-root ratio
const SX = 360;
const BX = 820;
const CY = 318;
const Z = 27;

function Spheres() {
  return (
    <>
      <div style={{ position: "absolute", left: BX, top: CY, transform: "translate(-50%,-50%)" }}>
        <Sphere d={DBIG} count={84} bookPx={11} />
      </div>
      <div style={{ position: "absolute", left: SX, top: CY, transform: "translate(-50%,-50%)" }}>
        <Sphere d={DSMALL} count={40} bookPx={DSMALL * 0.16} />
      </div>
    </>
  );
}

function Eyebrow() {
  return (
    <div className="absolute left-20 top-16 font-mono text-sm uppercase tracking-[0.25em] text-cyan">
      It is not under-read
    </div>
  );
}

export function BookSpheres({ zoomOut = false }: { zoomOut?: boolean }) {
  // Beat 1: held, zoomed inside the human sphere.
  if (!zoomOut) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <Eyebrow />
        <div className="absolute inset-0" style={{ transform: `scale(${Z})`, transformOrigin: `${SX}px ${CY}px` }}>
          <Spheres />
        </div>
        <div className="absolute w-full text-center" style={{ bottom: 72 }}>
          <div className="font-display text-3xl font-bold text-ink">700</div>
          <div className="font-mono text-xs uppercase tracking-widest text-subtle">books in a human lifetime</div>
        </div>
        <div
          className="absolute w-full text-center font-mono text-[11px] uppercase tracking-[0.3em] text-subtle/60"
          style={{ bottom: 36 }}
        >
          click to zoom out ▸
        </div>
      </div>
    );
  }

  // Beat 2: the click pulls the camera back to reveal the giant.
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Eyebrow />
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: `${SX}px ${CY}px` }}
        initial={{ scale: Z }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.0, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
      >
        <Spheres />
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 3.1 }}>
        <div className="absolute text-center" style={{ left: SX, top: CY + 18, transform: "translateX(-50%)" }}>
          <div className="font-display text-2xl font-bold text-ink">700</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">a human lifetime</div>
        </div>
        <div className="absolute text-center" style={{ left: BX, top: CY + DBIG / 2 + 18, transform: "translateX(-50%)" }}>
          <div className="font-display text-3xl font-bold brand-gradient-text">14,000,000</div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-subtle">an LLM's training</div>
        </div>
        <div className="absolute w-full text-center" style={{ bottom: 36 }}>
          <p className="font-light text-subtle md:text-lg">
            It has already read every book you could — in <span className="text-ink">20,000 lifetimes.</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
