import { createContext, useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { brand } from "../theme/tokens";
import { STAGE_HEIGHT, STAGE_WIDTH, type Slide } from "./types";
import { useDeckNavigation, type DeckNav } from "./useDeckNavigation";
import { useIsMobile } from "./useIsMobile";

/** A slide can register a step interceptor so that pressing next/prev first
 *  advances an in-slide step (e.g. a zoom) and only moves slides once it's
 *  exhausted. `next`/`prev` return true when they consume the navigation. */
export type StepInterceptor = { next: () => boolean; prev: () => boolean };
export const DeckStepContext = createContext<MutableRefObject<StepInterceptor | null> | null>(null);

/** Tracks the viewport so the stage can scale to fit and adapt to orientation. */
function useViewport() {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useLayoutEffect(() => {
    const compute = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    compute();
    window.addEventListener("resize", compute);
    window.addEventListener("orientationchange", compute);
    return () => {
      window.removeEventListener("resize", compute);
      window.removeEventListener("orientationchange", compute);
    };
  }, []);
  return vp;
}

const transition = { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const };
// Crossfade + a hair of zoom. No horizontal translation, so a slide never
// exposes an edge against the stage mid-transition (which read as a vertical
// "seam" line when navigating). Slides always cover the full frame.
const variants = {
  enter: { opacity: 0, scale: 1.015 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.015 },
};

export function Deck({ slides, questions }: { slides: Slide[]; questions?: string[] }) {
  const stepRef = useRef<StepInterceptor | null>(null);
  const nav = useDeckNavigation(slides.length, stepRef);
  const isMobile = useIsMobile();
  return (
    <DeckStepContext.Provider value={stepRef}>
      {isMobile ? (
        <MobileDeck slides={slides} nav={nav} questions={questions} />
      ) : (
        <DesktopDeck slides={slides} nav={nav} questions={questions} />
      )}
    </DeckStepContext.Provider>
  );
}

/** Horizontal-swipe → navigation, shared by both layouts. Returns touch props
 *  plus a ref flagging that a swipe just fired (so a trailing tap is ignored). */
function useSwipeNav(nav: DeckNav) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const onTouchStart = (e: React.TouchEvent) => {
    swiped.current = false;
    const t0 = e.touches[0];
    touch.current = { x: t0.clientX, y: t0.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const t0 = e.changedTouches[0];
    const dx = t0.clientX - touch.current.x;
    const dy = t0.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true; // suppress the tap that the click-zone would fire
      if (dx < 0) nav.next();
      else nav.prev();
    }
  };
  return { swiped, onTouchStart, onTouchEnd };
}

/** Desktop / landscape: the fixed 1280×720 stage, scaled to fit and centered. */
function DesktopDeck({ slides, nav, questions }: { slides: Slide[]; nav: DeckNav; questions?: string[] }) {
  const { w, h } = useViewport();
  const scale = Math.min(w / STAGE_WIDTH, h / STAGE_HEIGHT);
  const [showHelp, setShowHelp] = useState(false);
  const { swiped, onTouchStart, onTouchEnd } = useSwipeNav(nav);
  const containerRef = useRef<HTMLDivElement>(null);
  // User zoom (mouse wheel), composed on top of the fit-to-viewport transform.
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const zoomed = view.zoom > 1.001;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?") setShowHelp((s) => !s);
      if (e.key === "Escape") {
        setShowHelp(false);
        setView({ zoom: 1, x: 0, y: 0 });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Reset the zoom whenever the slide changes.
  useEffect(() => setView({ zoom: 1, x: 0, y: 0 }), [nav.index]);

  // Mouse-wheel zoom, centred on the cursor. Non-passive so we can preventDefault.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        // Ctrl/⌘ + wheel → zoom the slide, centred on the cursor.
        e.preventDefault();
        const cx = e.clientX;
        const cy = e.clientY;
        setView((v) => {
          const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15; // up → zoom in
          const z = Math.min(6, Math.max(1, v.zoom * factor));
          if (z <= 1.001) return { zoom: 1, x: 0, y: 0 };
          const k = z / v.zoom;
          return { zoom: z, x: cx - k * (cx - v.x), y: cy - k * (cy - v.y) };
        });
        return;
      }
      // Plain wheel → scroll. The nav zones sit above the slide, so the browser's
      // native scroll never reaches a scrollable panel underneath; route it there.
      const scrollEl = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((n): n is HTMLElement => n instanceof HTMLElement && n.dataset.deckScroll !== undefined);
      if (scrollEl) {
        e.preventDefault();
        scrollEl.scrollTop += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // A click on a nav zone may land over a slide's interactive element (e.g. an
  // instruction that opens a skill). Route the click to it instead of navigating.
  const routeInteractive = (e: React.MouseEvent): boolean => {
    const hit = document
      .elementsFromPoint(e.clientX, e.clientY)
      .find((n): n is HTMLElement => n instanceof HTMLElement && n.dataset.deckInteractive !== undefined);
    if (hit) {
      hit.click();
      return true;
    }
    return false;
  };

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden bg-canvas-deep" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* User zoom layer (mouse wheel), centred on the cursor. */}
      <div
        className="absolute inset-0"
        style={{ transformOrigin: "0 0", transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
      >
        {/* Scaled, centered 16:9 stage.
            Centering is done explicitly with translate()+scale() from the top-left
            rather than via fl/grid centering: the stage box (1280×720) is far larger
            than a phone viewport, and letting a grid auto-track size to it makes the
            layout box and the scale origin disagree — the slide ends up shifted off
            to the side. Computing the offset ourselves keeps it exact at any size. */}
        <div
          style={{
            width: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            transformOrigin: "top left",
            transform: `translate(${(w - STAGE_WIDTH * scale) / 2}px, ${
              (h - STAGE_HEIGHT * scale) / 2
            }px) scale(${scale})`,
          }}
          className="absolute left-0 top-0 shrink-0 overflow-hidden bg-canvas"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={nav.index}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="absolute inset-0"
            >
              {slides[nav.index]}
            </motion.div>
          </AnimatePresence>

          {/* Persistent chrome (logo, progress, counter, leading question) */}
          <Chrome index={nav.index} total={nav.total} question={questions?.[nav.index]} />
        </div>
      </div>

      {/* Click zones: left third = back, right two-thirds = forward.
          Suppressed while zoomed in, so you can explore without navigating away. */}
      <button
        aria-label="Previous slide"
        tabIndex={-1}
        onClick={(e) => {
          e.currentTarget.blur();
          if (zoomed) return;
          if (routeInteractive(e)) return; // clicked a slide element (e.g. an instruction)
          if (swiped.current) return; // a swipe already navigated
          nav.prev();
        }}
        className="absolute inset-y-0 left-0 w-1/4 bg-transparent outline-none focus:outline-none focus-visible:outline-none"
        style={{ cursor: zoomed ? "zoom-out" : "w-resize" }}
      />
      <button
        aria-label="Next slide"
        tabIndex={-1}
        onClick={(e) => {
          e.currentTarget.blur();
          if (zoomed) return;
          if (routeInteractive(e)) return;
          if (swiped.current) return;
          nav.next();
        }}
        className="absolute inset-y-0 right-0 w-3/4 bg-transparent outline-none focus:outline-none focus-visible:outline-none"
        style={{ cursor: zoomed ? "zoom-out" : "e-resize" }}
      />

      <HelpHint onClick={() => setShowHelp((s) => !s)} />
      <AnimatePresence>{showHelp && <HelpOverlay onClose={() => setShowHelp(false)} />}</AnimatePresence>
    </div>
  );
}

/** Mobile: the SAME fixed 1280×720 stage as desktop, scaled to fit the device —
 *  so every slide looks identical and nothing reflows or breaks. Navigate by tap
 *  (left third = back, rest = forward) or horizontal swipe; pinch, drag, and
 *  double-tap to zoom and pan so dense diagrams stay readable. A hint nudges
 *  landscape for the biggest view. Desktop (DesktopDeck) is untouched. */
function MobileDeck({ slides, nav, questions }: { slides: Slide[]; nav: DeckNav; questions?: string[] }) {
  const { w, h } = useViewport();
  const scale = Math.min(w / STAGE_WIDTH, h / STAGE_HEIGHT);
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const containerRef = useRef<HTMLDivElement>(null);
  const gesture = useRef({ mode: "none", d0: 0, z0: 1, mx: 0, my: 0, x0: 0, y0: 0, sx: 0, sy: 0, moved: false, lastTap: 0 });
  const portrait = h >= w;
  const zoomed = view.zoom > 1.001;

  // Reset zoom/pan whenever the slide changes.
  useEffect(() => setView({ zoom: 1, x: 0, y: 0 }), [nav.index]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const distance = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const isZoomed = () => viewRef.current.zoom > 1.001;

    const onStart = (e: TouchEvent) => {
      const g = gesture.current;
      if ((e.target as HTMLElement | null)?.closest?.("[data-deck-controls]")) {
        g.mode = "none"; // let the on-screen buttons handle it
        return;
      }
      if (e.touches.length === 2) {
        g.mode = "pinch";
        g.d0 = distance(e.touches);
        g.z0 = viewRef.current.zoom;
        g.mx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        g.my = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        g.x0 = viewRef.current.x;
        g.y0 = viewRef.current.y;
      } else if (e.touches.length === 1) {
        g.mode = "touch";
        g.sx = e.touches[0].clientX;
        g.sy = e.touches[0].clientY;
        g.x0 = viewRef.current.x;
        g.y0 = viewRef.current.y;
        g.moved = false;
      }
    };
    const onMove = (e: TouchEvent) => {
      const g = gesture.current;
      if (g.mode === "pinch" && e.touches.length === 2) {
        e.preventDefault();
        const z = Math.min(6, Math.max(1, (g.z0 * distance(e.touches)) / g.d0));
        if (z <= 1.001) {
          setView({ zoom: 1, x: 0, y: 0 });
          return;
        }
        const k = z / g.z0;
        setView({ zoom: z, x: g.mx - k * (g.mx - g.x0), y: g.my - k * (g.my - g.y0) });
      } else if (g.mode === "touch" && e.touches.length === 1) {
        const dx = e.touches[0].clientX - g.sx;
        const dy = e.touches[0].clientY - g.sy;
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) g.moved = true;
        if (isZoomed()) {
          e.preventDefault();
          setView({ zoom: viewRef.current.zoom, x: g.x0 + dx, y: g.y0 + dy });
        }
      }
    };
    const onEnd = (e: TouchEvent) => {
      const g = gesture.current;
      if (g.mode !== "touch") {
        g.mode = "none";
        return;
      }
      g.mode = "none";
      const now = Date.now();
      if (!g.moved) {
        if (now - g.lastTap < 300) {
          // double-tap → toggle a readable zoom, centred on the tapped point
          g.lastTap = 0;
          if (isZoomed()) setView({ zoom: 1, x: 0, y: 0 });
          else {
            const Z = 2.4;
            setView({ zoom: Z, x: g.sx * (1 - Z), y: g.sy * (1 - Z) });
          }
          return;
        }
        g.lastTap = now;
        if (!isZoomed()) (g.sx < w / 3 ? nav.prev : nav.next)();
        return;
      }
      if (!isZoomed()) {
        const dx = (e.changedTouches[0]?.clientX ?? g.sx) - g.sx;
        const dy = (e.changedTouches[0]?.clientY ?? g.sy) - g.sy;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? nav.next : nav.prev)();
      }
    };
    el.addEventListener("touchstart", onStart, { passive: false });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd, { passive: false });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, [w, nav]);

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden bg-canvas-deep" style={{ touchAction: "none" }}>
      <div className="absolute inset-0" style={{ transformOrigin: "0 0", transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
        <div
          style={{
            width: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            transformOrigin: "top left",
            transform: `translate(${(w - STAGE_WIDTH * scale) / 2}px, ${(h - STAGE_HEIGHT * scale) / 2}px) scale(${scale})`,
          }}
          className="absolute left-0 top-0 shrink-0 overflow-hidden bg-canvas"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div key={nav.index} variants={variants} initial="enter" animate="center" exit="exit" transition={transition} className="absolute inset-0">
              {slides[nav.index]}
            </motion.div>
          </AnimatePresence>
          <Chrome index={nav.index} total={nav.total} question={questions?.[nav.index]} />
        </div>
      </div>

      {/* explicit controls over the letterbox — tap targets that never break */}
      <div
        data-deck-controls
        dir="ltr"
        className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-between px-5 py-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <MobileArrow dir="prev" onClick={nav.prev} disabled={nav.index === 0} />
        <div className="font-mono text-xs tracking-widest text-subtle">
          {String(nav.index + 1).padStart(2, "0")}
          <span className="text-white/25"> / {String(nav.total).padStart(2, "0")}</span>
        </div>
        <MobileArrow dir="next" onClick={nav.next} disabled={nav.index === nav.total - 1} />
      </div>

      {portrait && !zoomed && <RotateHint />}
    </div>
  );
}

function MobileArrow({ dir, onClick, disabled }: { dir: "prev" | "next"; onClick: () => void; disabled: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-panel/80 text-ink backdrop-blur transition active:scale-95 disabled:opacity-25"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev" ? <path d="M15 18 L9 12 L15 6" /> : <path d="M9 6 L15 12 L9 18" />}
      </svg>
    </button>
  );
}

/** Portrait-only nudge to rotate for a larger view; tap to dismiss. */
function RotateHint() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <button
      data-deck-controls
      onClick={() => setShow(false)}
      className="absolute left-1/2 top-4 z-40 -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 font-mono text-[11px] text-subtle backdrop-blur"
    >
      ⟳ Rotate for a bigger view · pinch to zoom
    </button>
  );
}

function Chrome({ index, total, question }: { index: number; total: number; question?: string }) {
  const progress = total > 1 ? index / (total - 1) : 1;
  return (
    <>
      {/* top progress bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-transparent">
        <motion.div
          className="brand-gradient h-full"
          animate={{ width: `${progress * 100}%` }}
          transition={transition}
        />
      </div>
      {/* leading question — same spot on every slide, sets up the next slide */}
      {question && (
        <div className="pointer-events-none absolute bottom-7 left-1/2 max-w-[560px] -translate-x-1/2 px-4 text-center leading-tight">
          <span className="font-mono text-sm text-cyan/80">→ </span>
          <span className="text-sm italic text-muted">{question}</span>
        </div>
      )}
      {/* logo mark, bottom-left */}
      <img
        src={brand.assets.logoLockup}
        alt={brand.identity.company}
        className="pointer-events-none absolute bottom-7 left-9 h-7 w-auto opacity-80"
      />
      {/* slide counter, bottom-right */}
      <div dir="ltr" className="pointer-events-none absolute bottom-7 right-9 font-mono text-sm tracking-widest text-subtle">
        {String(index + 1).padStart(2, "0")}
        <span className="text-white/25"> / {String(total).padStart(2, "0")}</span>
      </div>
    </>
  );
}

function HelpHint({ onClick }: { onClick: () => void }) {
  return (
    <button
      dir="ltr"
      onClick={onClick}
      className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-subtle backdrop-blur transition hover:text-ink"
    >
      ? keys
    </button>
  );
}

function HelpOverlay({ onClose }: { onClose: () => void }) {
  const rows: [string, string][] = [
    ["→ / Space / Click", "Next slide"],
    ["← / Click left edge", "Previous slide"],
    ["Home / End", "First / last slide"],
    ["Ctrl / ⌘ + scroll", "Zoom in / out"],
    ["Esc", "Reset zoom"],
    ["F", "Toggle fullscreen"],
    ["?", "Toggle this help"],
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 z-20 grid place-items-center bg-black/70 backdrop-blur-sm"
    >
      <div className="rounded-2xl border border-white/10 bg-panel p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="mb-4 font-display text-lg text-ink">Keyboard & navigation</h2>
        <dl className="space-y-2">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-8">
              <dt className="font-mono text-sm text-cyan">{k}</dt>
              <dd className="text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );
}
