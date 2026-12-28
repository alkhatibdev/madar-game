import type { SVGProps } from "react";
import { Icon } from "./Icon";

export function IconFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M5 21V4h11l-2 4 2 4H5" />
    </Icon>
  );
}
