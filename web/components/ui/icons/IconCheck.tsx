import type { SVGProps } from "react";
import { Icon } from "./Icon";

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon strokeWidth={3} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </Icon>
  );
}
