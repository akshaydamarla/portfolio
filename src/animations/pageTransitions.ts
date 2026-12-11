"use client";

import type Lenis from "lenis";

export function navigateToSection(
  sectionId: string,
  lenis: Lenis | null,
  motionEnabled: boolean
): void {
  if (typeof window === "undefined") return;
  const target = document.getElementById(sectionId);
  if (!target) return;

  const reduced = !motionEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis && !reduced) {
    lenis.scrollTo(target, {
      offset: -70,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  if (window.history?.replaceState) {
    window.history.replaceState(null, "", `#${sectionId}`);
  }
}
