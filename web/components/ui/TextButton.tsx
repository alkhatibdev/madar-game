import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

interface TextButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "muted" | "paper";
}

/** A quiet button with no outline, for secondary actions like "استسلام". */
export function TextButton({
  tone = "muted",
  className,
  type = "button",
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        "inline-flex min-h-11 items-center gap-1.5 rounded-lg transition-colors disabled:opacity-50",
        tone === "muted"
          ? "font-semibold text-muted hover:text-paper"
          : "font-bold text-paper hover:text-gold",
        className
      )}
      {...props}
    />
  );
}
