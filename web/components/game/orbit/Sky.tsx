"use client";

import { motion } from "framer-motion";
import type { Orbit, ZoneName } from "@/lib/orbit";
import { SkyDefs } from "./SkyDefs";
import { SkyRings } from "./SkyRings";
import { SkyZoneNames } from "./SkyZoneNames";

/** The sky's glow reaches this many outer-ring radii from the centre. */
const GLOW_REACH = 2.07;

interface SkyProps {
  orbit: Orbit;
  scale: number;
  /** The zone names to write; see visibleZoneNames in lib/orbit.ts. */
  zoneNames: ZoneName[];
}

/**
 * Everything on the map that is not a guess: the one glow, the stars, a ring
 * at each band boundary and the names of the zones between them. When the map
 * first appears the sky fades up and the rings open from the centre outwards.
 */
export function Sky({ orbit, scale, zoneNames }: SkyProps) {
  return (
    <>
      <SkyDefs />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <circle cx={orbit.cx} cy={orbit.cy} r={orbit.radius * GLOW_REACH} fill="url(#orbit-glow)" />
        <rect width="100%" height="100%" fill="url(#orbit-stars)" />
      </motion.g>
      <SkyRings orbit={orbit} />
      <SkyZoneNames names={zoneNames} scale={scale} />
    </>
  );
}
