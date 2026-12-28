import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import { raisedClass, type Size, type Tone } from "@/lib/raised";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: Tone;
  size?: Size;
}

/** A labelled button in the raised style (lib/raised.ts). */
export function Button({ tone, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cx(raisedClass({ tone, size }), className)} {...props} />;
}
