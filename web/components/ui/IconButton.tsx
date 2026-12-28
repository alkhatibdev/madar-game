import { cx } from "@/lib/cx";
import { raisedClass } from "@/lib/raised";
import type { ButtonProps } from "./Button";

interface IconButtonProps extends ButtonProps {
  /** Spoken name of the button, also shown as a tooltip. */
  label: string;
}

/** A round button in the raised style (lib/raised.ts) that shows only an icon. */
export function IconButton({
  label,
  tone,
  size,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(raisedClass({ tone, size, shape: "icon" }), className)}
      {...props}
    />
  );
}
