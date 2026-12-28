import { STARS, STAR_TILE } from "./stars";

/** The sky's glow and its star field, for the map to fill shapes with by id. */
export function SkyDefs() {
  return (
    <defs>
      {/* The only light in the scene: one glow behind the centre of the map. */}
      <radialGradient id="orbit-glow">
        <stop offset="0" style={{ stopColor: "var(--color-sky-center)" }} />
        <stop offset="0.4" style={{ stopColor: "var(--color-sky)" }} />
        <stop offset="1" style={{ stopColor: "var(--color-sky-edge)" }} />
      </radialGradient>
      <pattern
        id="orbit-stars"
        width={STAR_TILE.width}
        height={STAR_TILE.height}
        patternUnits="userSpaceOnUse"
      >
        {STARS.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.r}
            opacity={star.opacity}
            className="fill-paper"
          />
        ))}
      </pattern>
    </defs>
  );
}
