export const MOTION_EASE = {
  chromeHeavy: "power4.out",
  chromeSmooth: "power3.out",
  tactile: "expo.out",
} as const;

export const MOTION_DURATION = {
  fast: 0.45,
  base: 0.8,
  cinematic: 1.05,
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.08,
  editorial: 0.11,
} as const;

export const MEDIA_QUERIES = {
  desktop: "(min-width: 860px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 859px) and (prefers-reduced-motion: no-preference)",
} as const;
