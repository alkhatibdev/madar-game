"use client";

import { motion } from "framer-motion";
import type { GameView } from "@/lib/game";
import { rise } from "@/lib/motion";
import { ScoreSummaryStat } from "./ScoreSummaryStat";
import { copy } from "@/lib/copy";

/**
 * ScoreSummary's big number: the word once it is found or given up, the best
 * guess while the game goes on, or a prompt before the first guess.
 */
export function ScoreSummaryHeadline({ view }: { view: GameView }) {
  if (view.outcome === "won" && view.targetWord) {
    return <ScoreSummaryStat label={copy.summary.won} score={100} word={view.targetWord} />;
  }

  if (view.outcome === "gave_up" && view.targetWord) {
    return (
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs font-medium text-muted">{copy.summary.secretWord}</span>
        <motion.span {...rise()} className="truncate text-[34px] leading-tight font-bold">
          {view.targetWord}
        </motion.span>
      </div>
    );
  }

  if (view.closest) {
    return (
      <ScoreSummaryStat
        label={copy.summary.closest}
        score={view.closest.similarity_score}
        word={view.closest.word}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-muted">{copy.summary.emptyTitle}</span>
      <span className="text-lg font-semibold">{copy.summary.emptyPrompt}</span>
    </div>
  );
}
