import type { SVGProps } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

/** Spins on its own; a className passed in is added to the spin, not put in its place. */
export function IconSpinner({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <Icon className={cx("animate-spin motion-reduce:animate-none", className)} {...props}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </Icon>
  );
}
