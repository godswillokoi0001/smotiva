import { cn } from "../../lib/utils";

/**
 * Figma's gold brush underline is a 5px #E6AD00 stroke. The design file ships
 * three genuine exports of that stroke at different lengths, so the closest one
 * is used for each instance and scaled by width only. Rendering it at its
 * native aspect keeps the stroke as thick as the original instead of squashing
 * one asset to every size.
 */
type BrushSize = "sm" | "md" | "lg";

const sources: Record<BrushSize, string> = {
  /** 129x8 export (129px vectors). */
  sm: "/images/Brush%20underline%20%E2%80%94%20reach%20(3).svg",
  /** 170x6 export (170px vectors). */
  md: "/images/brush-underline-reach.svg",
  /** 289x8 export (289px vectors). */
  lg: "/images/Brush%20underline%20%E2%80%94%20reach.svg",
};

type BrushProps = {
  className?: string;
  size?: BrushSize;
};

export const Brush = ({ className, size = "lg" }: BrushProps): JSX.Element => (
  <img
    alt=""
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute left-1/2 top-[calc(100%+3px)] block -translate-x-1/2 select-none",
      className,
    )}
    src={sources[size]}
  />
);
