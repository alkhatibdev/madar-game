"use client";

import { motion } from "framer-motion";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { cx } from "@/lib/cx";
import { pop, rise } from "@/lib/motion";
import { formatScore, getBand } from "@/lib/proximity";
import { BandChip } from "./BandChip";

interface ScoreSummaryStatProps {
  label: string;
  score: number;
  word: string;
}

/** A score, counting up to its value, with its word and band beside it. */
export function ScoreSummaryStat({ label, score, word }: ScoreSummaryStatProps) {
  const band = getBand(score);
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="text-xs font-medium text-muted">{label}</span>
      <div className="flex min-w-0 items-center gap-2.5">
        {/* Gold is the word's colour, so only the word itself gets it. */}
        <AnimatedNumber
          value={score}
          from={0}
          format={formatScore}
          className={cx(
            "text-[44px] leading-[1.1] font-bold tabular-nums transition-colors duration-500",
            score >= 100 ? "text-gold" : "text-paper"
          )}
        />
        {/* Keyed, so a new best's word and band come in rather than swap in place. */}
        <motion.span key={word} {...rise()} className="truncate text-lg font-semibold">
          {word}
        </motion.span>
        <motion.span key={band.id} {...pop(0.15)} className="flex shrink-0">
          <BandChip band={band} />
        </motion.span>
      </div>
    </div>
  );
}
