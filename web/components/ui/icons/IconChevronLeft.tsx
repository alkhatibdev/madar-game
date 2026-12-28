import type { SVGProps } from "react";
import { Icon } from "./Icon";

/** Points left: "next" in a right-to-left layout. */
export function IconChevronLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon strokeWidth={3} {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Icon>
  );
}
