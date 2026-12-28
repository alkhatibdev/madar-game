"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ENTRANCE, TWEEN, stagger } from "@/lib/motion";
import { ZONE_NAME, type ZoneName } from "@/lib/orbit";
import { RINGS } from "./rings";

/** The zone names, each fading out when a guess lands on it. */
export function SkyZoneNames({ names, scale }: { names: ZoneName[]; scale: number }) {
  return (
    <motion.g
      className="fill-muted"
      fontSize={ZONE_NAME.fontSize * scale}
      fontWeight={500}
      textAnchor="middle"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: stagger(RINGS.length, ENTRANCE.map) }}
    >
      <AnimatePresence initial={false}>
        {names.map((name) => (
          <motion.text
            key={name.band}
            x={name.box.x + name.box.width / 2}
            y={name.box.y + name.box.height / 2}
            dominantBaseline="central"
            exit={{ opacity: 0, transition: TWEEN.fade }}
          >
            {name.label}
          </motion.text>
        ))}
      </AnimatePresence>
    </motion.g>
  );
}
