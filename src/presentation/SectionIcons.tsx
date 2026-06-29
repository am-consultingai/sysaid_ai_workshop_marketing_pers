/**
 * Section motif icons — one memorable line-icon per workshop section (the four
 * "moves"). Shown big on each section opener and as a small badge on every slide
 * in that section. Line-icon style, inherits color via `currentColor`.
 */
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const svg = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

/** Align — speech bubble: speak the same language. */
function AlignIcon(props: IconProps) {
  return (
    <svg {...svg(props)}>
      <path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-1L3 20l1.5-4a8.5 8.5 0 0 1-1-4 8.5 8.5 0 0 1 9-8 8.5 8.5 0 0 1 8.5 8z" />
      <path d="M8.5 11h7" />
      <path d="M8.5 14h4" />
    </svg>
  );
}

/** Reframe — chain link: work as input→output chains. */
function ReframeIcon(props: IconProps) {
  return (
    <svg {...svg(props)}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

/** Build — wrench: assemble it. */
function BuildIcon(props: IconProps) {
  return (
    <svg {...svg(props)}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

/** Run — play: prove it live. */
function RunIcon(props: IconProps) {
  return (
    <svg {...svg(props)}>
      <path d="M7 4v16l13-8z" />
    </svg>
  );
}

export type SectionKey = "align" | "reframe" | "build" | "run";

export const SECTION: Record<SectionKey, { label: string; Icon: ComponentType<IconProps> }> = {
  align: { label: "Align", Icon: AlignIcon },
  reframe: { label: "Reframe", Icon: ReframeIcon },
  build: { label: "Build", Icon: BuildIcon },
  run: { label: "Run", Icon: RunIcon },
};
