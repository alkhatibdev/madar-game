import { cx } from "./cx";

/**
 * The "raised" style: an ink outline over a lapis ledge, pressed down into the
 * ledge on tap. Button and IconButton wear it; links that should look like
 * buttons use raisedClass() directly.
 */

/**
 * gold: the main action on screen. paper: everything else on a sheet or card.
 * surface: quiet controls that sit on the sky, like the header's.
 */
export type Tone = "gold" | "paper" | "surface";
/** sm is for the header; md and lg for everything else. */
export type Size = "sm" | "md" | "lg";
type Shape = "label" | "icon";

const BASE =
  "inline-flex shrink-0 items-center justify-center border-ink font-bold transition-transform duration-75 active:shadow-none disabled:pointer-events-none disabled:border-disabled disabled:bg-transparent disabled:text-disabled disabled:shadow-none";

// Each tone sets its own text colour: cx() cannot settle two text-* classes.
const TONES: Record<Tone, string> = {
  gold: "bg-gold text-ink",
  paper: "bg-paper text-ink",
  surface: "bg-surface text-paper hover:bg-surface-raised",
};

// Small buttons look 36px but answer taps over 44px, the comfortable minimum.
const SMALL_TARGET = "relative after:absolute after:-inset-1";

// Border width, radius and ledge grow together, so they are set per size.
const SIZES: Record<Shape, Record<Size, string>> = {
  label: {
    sm: `h-9 gap-1.5 rounded-xl border-2 px-3 text-sm shadow-ledge-sm active:translate-y-[3px] ${SMALL_TARGET}`,
    md: "h-11 gap-2 rounded-[14px] border-[2.5px] px-4 text-[15px] shadow-ledge-sm active:translate-y-[3px]",
    lg: "h-14 gap-2 rounded-[18px] border-[3px] px-5 text-[17px] shadow-ledge active:translate-y-1",
  },
  icon: {
    sm: `size-9 rounded-full border-2 shadow-ledge-sm active:translate-y-[3px] ${SMALL_TARGET}`,
    md: "size-11 rounded-full border-[2.5px] shadow-ledge-sm active:translate-y-[3px]",
    lg: "size-14 rounded-[18px] border-[3px] shadow-ledge active:translate-y-1",
  },
};

export function raisedClass({
  tone = "paper",
  size = "md",
  shape = "label",
}: { tone?: Tone; size?: Size; shape?: Shape } = {}): string {
  return cx(BASE, TONES[tone], SIZES[shape][size]);
}
