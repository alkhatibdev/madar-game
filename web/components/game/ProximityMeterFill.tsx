"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { cx } from "@/lib/cx";
import { segmentFill, type BandId, type ScaleSegment } from "@/lib/proximity";
import { BAND_BG } from "./bandStyles";

interface ProximityMeterFillProps {
  segment: ScaleSegment;
  score: MotionValue<number>;
  band: BandId;
}

/** One of ProximityMeter's cells, filled up to the score as it moves. */
export function ProximityMeterFill({ segment, score, band }: ProximityMeterFillProps) {
  const width = useTransform(score, (s) => `${segmentFill(segment, s) * 100}%`);
  return (
    <motion.span className={cx("absolute inset-y-0 start-0", BAND_BG[band])} style={{ width }} />
  );
}
