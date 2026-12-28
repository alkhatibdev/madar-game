import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { IconSpinner } from "./IconSpinner";

/** The classes on an icon's <svg>, as React renders them. */
function svgClasses(icon: ReactElement): string[] {
  const match = renderToStaticMarkup(icon).match(/^<svg[^>]*\sclass="([^"]*)"/);
  return match ? match[1].split(" ") : [];
}

const SPIN = ["animate-spin", "motion-reduce:animate-none"];

describe("IconSpinner", () => {
  it("spins, except for players who ask for less motion", () => {
    expect(svgClasses(<IconSpinner />)).toEqual(expect.arrayContaining(SPIN));
  });

  // Classes passed in used to replace the spin, so the hint's wait message
  // showed a spinner that stood still.
  it("keeps spinning when it is given classes of its own", () => {
    const classes = svgClasses(<IconSpinner className="shrink-0 text-band-close" />);
    expect(classes).toEqual(expect.arrayContaining([...SPIN, "shrink-0", "text-band-close"]));
  });
});
