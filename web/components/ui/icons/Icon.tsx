import type { SVGProps } from "react";

/**
 * What every icon in this folder is drawn on: a 24px line drawing in the
 * current text colour. Decorative by default; the button around an icon
 * carries its name. Props passed to an icon override these defaults.
 */
export function Icon({ strokeWidth = 2.5, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}
