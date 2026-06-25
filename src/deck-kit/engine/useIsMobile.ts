import { useSyncExternalStore } from "react";

/** The viewport width below which the deck switches from the fixed 16:9 stage
 *  to the reflowed, vertically-scrolling mobile layout. Matches Tailwind's `md`. */
export const MOBILE_BREAKPOINT = 768;

function subscribe(cb: () => void) {
  const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * True when the viewport is narrow enough to use the mobile reflow layout.
 * Shared by the Deck engine, SlideShell, and the slide decorations so they all
 * agree on which mode is active. Uses a media query (not a resize listener) so
 * it only re-renders when crossing the breakpoint.
 */
export function useIsMobile(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`).matches,
    () => false,
  );
}
