import type { SVGProps } from "react";
import { Icon } from "./Icon";

export function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon strokeWidth={3} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}
