import { cn } from "../../lib/utils";

type CircleTone = "coral" | "paleBlue" | "blue";

type CirclePosition = {
  /** Horizontal offset of the ring, in pixels of the 1090px-wide design group. */
  left: number;
  /** Vertical offset of the ring, in pixels of the 1150px-tall design group. */
  top: number;
};

type SectionBackgroundGraphicsProps = {
  tone: CircleTone;
  positions: CirclePosition[];
  className?: string;
  transform?: string;
  /** Cluster size in design pixels of the 1440px artboard. */
  width?: number;
  height?: number;
  /** Ring opacity; the dark sections use a lower value so the rings stay subtle. */
  opacity?: number;
  /** Ring size in design pixels. */
  ringWidth?: number;
  ringHeight?: number;
};

const tones: Record<CircleTone, string> = {
  coral: "#ff5757",
  paleBlue: "#dbe7ff",
  blue: "#407ffe",
};

/**
 * Decorative ring clusters used behind a few sections. The group scales with the
 * viewport so the artwork keeps its proportions from mobile up to very wide screens.
 */
export const SectionBackgroundGraphics = ({
  tone,
  positions,
  className = "",
  transform,
  width = 1090,
  height = 1150,
  ringWidth = 892,
  ringHeight,
  opacity,
}: SectionBackgroundGraphicsProps): JSX.Element => (
  <div
    aria-hidden="true"
    className={cn("pointer-events-none absolute z-0", className)}
    style={{
      width: `clamp(320px, ${((width / 1440) * 100).toFixed(3)}vw, ${width}px)`,
      height: `clamp(338px, ${((height / 1440) * 100).toFixed(3)}vw, ${height}px)`,
      transform,
    }}
  >
    <div className="absolute inset-0 animate-orbit" style={{ animationDuration: "170s" }}>
      {positions.map((position, index) => (
        <div
          key={index}
          className="absolute aspect-square rounded-full"
          style={{
            width: `${((ringWidth / width) * 100).toFixed(3)}%`,
            height: `${(((ringHeight ?? ringWidth) / height) * 100).toFixed(3)}%`,
            left: `${((position.left / width) * 100).toFixed(3)}%`,
            top: `${((position.top / height) * 100).toFixed(3)}%`,
            backgroundColor: tones[tone],
            opacity: opacity ?? (index === 0 ? 0.18 : 0.2),
          }}
        />
      ))}
    </div>
  </div>
);
