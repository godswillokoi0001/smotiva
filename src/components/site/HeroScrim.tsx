type MobileScrim = {
  left?: string;
  top?: string;
  width?: string;
  height?: string;
  rotate?: string;
  /** Extra flat tint Figma stacks under the mobile gradient (e.g. Services). */
  tint?: string;
};

type HeroScrimProps = {
  /** Top of the gradient rectangle, as a percentage of the hero card height. */
  top: string;
  /** Height of the gradient rectangle, as a percentage of the hero card height. */
  height: string;
  /** Mobile layer geometry, taken from each page's 390px Figma frame. */
  mobile?: MobileScrim;
};

/** Figma's mobile heroes all fade from a 17% navy to solid #061026. */
const MOBILE_GRADIENT = "linear-gradient(180deg, rgba(2,5,13,0.17) 0%, #061026 100%)";

/**
 * The navy gradient Figma lays over every hero photo. Desktop is a 1409x1751
 * rectangle rotated -3.13deg that is transparent at the top and fades into
 * solid #02050d; the 390px frames use their own, untinted variant so the
 * headline stays readable on phones.
 */
export const HeroScrim = ({ top, height, mobile }: HeroScrimProps): JSX.Element => (
  <>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-[1] lg:hidden"
      style={{
        left: mobile?.left ?? "-36%",
        width: mobile?.width ?? "178%",
        top: mobile?.top ?? "-132%",
        height: mobile?.height ?? "272%",
        transform: `rotate(${mobile?.rotate ?? "-3.13deg"})`,
        background: mobile?.tint
          ? `linear-gradient(${mobile.tint}, ${mobile.tint}), ${MOBILE_GRADIENT}`
          : MOBILE_GRADIENT,
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-[1] hidden lg:block"
      style={{
        left: "-1%",
        width: "105%",
        top,
        height,
        transform: "rotate(-3.13deg)",
        background:
          "linear-gradient(180.2deg, rgba(2,5,13,0) 8.9%, #02050d 55%, #061026 100%)",
      }}
    />
  </>
);
