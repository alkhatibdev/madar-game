"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { cx } from "@/lib/cx";
import { scalePosition, type BandId } from "@/lib/proximity";
import { BAND_BG } from "./bandStyles";

interface ProximityMeterMarkerProps {
  score: MotionValue<number>;
  band: BandId;
}

/** The dot that rides along ProximityMeter's scale at the score. */
export function ProximityMeterMarker({ score, band }: ProximityMeterMarkerProps) {
  const right = useTransform(score, (s) => `${scalePosition(s) * 100}%`);
  return (
    <motion.span
      aria-hidden="true"
      className={cx(
        "absolute top-1/2 size-3.5 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper",
        BAND_BG[band]
      )}
      style={{ right }}
    />
  );
}
