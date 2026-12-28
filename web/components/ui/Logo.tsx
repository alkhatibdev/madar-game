import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { copy } from "@/lib/copy";
import { LogoMark } from "./LogoMark";

/** Mark and name, linking to today's challenge. */
export function Logo() {
  return (
    <Link
      href="/"
      aria-label={copy.header.logo}
      className="flex items-center gap-2 rounded-xl lg:gap-2.5"
    >
      <LogoMark className="lg:size-9" />
      <span className="text-2xl font-bold lg:text-[28px]">{SITE_NAME}</span>
    </Link>
  );
}
