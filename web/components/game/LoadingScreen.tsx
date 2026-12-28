import { LogoMark } from "@/components/ui/LogoMark";
import { copy } from "@/lib/copy";

/** Shown while a challenge loads. */
export function LoadingScreen() {
  return (
    <div
      role="status"
      className="flex h-dvh flex-col items-center justify-center gap-4 bg-sky-glow"
    >
      <LogoMark size={56} orbiting />
      <p className="text-sm text-muted">{copy.status.loading}</p>
    </div>
  );
}
