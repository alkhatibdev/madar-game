import type { SVGProps } from "react";
import { Icon } from "./Icon";

/** Points right: "previous" in a right-to-left layout. */
export function IconChevronRight(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon strokeWidth={3} {...props}>
      <path d="M9 5l7 7-7 7" />
    </Icon>
  );
}
