import type { ReactNode } from "react";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { challengeHref } from "@/lib/routes";

// The arrows fill the pill's height; their tap area reaches past it to 40px.
const STEP =
  "relative inline-flex size-7 shrink-0 items-center justify-center rounded-full after:absolute after:-inset-1.5";

interface DateNavStepProps {
  /** The challenge it leads to, or null when there is none that way. */
  date: string | null;
  label: string;
  children: ReactNode;
}

/** One of DateNav's arrows: a link to the day it leads to, or greyed out when there is none. */
export function DateNavStep({ date, label, children }: DateNavStepProps) {
  if (!date) {
    return (
      <button type="button" disabled aria-label={label} className={cx(STEP, "text-disabled")}>
        {children}
      </button>
    );
  }
  return (
    <Link
      href={challengeHref(date)}
      aria-label={label}
      title={label}
      className={cx(STEP, "text-paper hover:bg-surface-raised")}
    >
      {children}
    </Link>
  );
}
