"use client";

import { RollingNumber } from "@/components/ui/RollingNumber";
import { cx } from "@/lib/cx";
import type { GameView } from "@/lib/game";
import { ProximityMeter } from "./ProximityMeter";
import { ScoreSummaryHeadline } from "./ScoreSummaryHeadline";
import { copy } from "@/lib/copy";

/**
 * The headline numbers: the best score so far (or the word, once the game is
 * over) and how many attempts it took, over a meter showing how near the best
 * guess has come. A new best counts up to its score, and its word and band
 * come in with it.
 */
export function ScoreSummary({ view, className }: { view: GameView; className?: string }) {
  const best = view.outcome === "won" ? 100 : view.closest?.similarity_score;

  return (
    <div className={cx("flex flex-col gap-2.5", className)}>
      <div className="flex items-end justify-between gap-4">
        <ScoreSummaryHeadline view={view} />
        <div className="flex flex-col items-center gap-0.5 pb-1.5">
          <span className="text-xs font-medium text-muted">{copy.summary.guesses}</span>
          <RollingNumber
            value={view.attempts}
            className="text-[26px] leading-tight font-bold tabular-nums"
          />
        </div>
      </div>
      <ProximityMeter score={best} />
    </div>
  );
}
