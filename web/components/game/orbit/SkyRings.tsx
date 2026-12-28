"use client";

import { motion } from "framer-motion";
import { ENTRANCE, SPRING, stagger } from "@/lib/motion";
import type { Orbit } from "@/lib/orbit";
import { RINGS } from "./rings";

/** The rings around the word, opening one after another from the centre outwards. */
export function SkyRings({ orbit }: { orbit: Orbit }) {
  return (
    <g fill="none" strokeWidth="1.5">
      {RINGS.map((ring, i) => (
        <motion.circle
          key={ring.fraction}
          cx={orbit.cx}
          cy={orbit.cy}
          r={ring.fraction * orbit.radius}
          className={ring.stroke}
          strokeOpacity={ring.opacity}
          strokeDasharray={ring.dash}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...SPRING.panel, delay: stagger(i, ENTRANCE.map) }}
        />
      ))}
    </g>
  );
}
