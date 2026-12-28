import { BAND_RINGS } from "@/lib/orbit";
import { BAND_STROKE } from "../bandStyles";

/**
 * Rings from the centre outwards. Each band boundary takes the colour of the
 * band inside it, so the map warms up towards the word just like the meter:
 * gold inside 85, orange inside 70, then blues out to the edge. SkyRings draws
 * them; the zone names wait for the last one to open.
 */
export const RINGS: { fraction: number; stroke: string; opacity: number; dash?: string }[] = [
  ...BAND_RINGS.map(({ band, fraction }) => ({
    fraction,
    stroke: BAND_STROKE[band],
    opacity: band === "close" || band === "near" ? 0.75 : 0.5,
  })),
  // The edge (25 points: an unrelated word), then two rings that only decorate.
  { fraction: 1, stroke: BAND_STROKE.far, opacity: 0.5, dash: "2 6" },
  { fraction: 1.25, stroke: "stroke-paper", opacity: 0.08, dash: "1 8" },
  { fraction: 1.54, stroke: "stroke-paper", opacity: 0.06, dash: "1 10" },
];
