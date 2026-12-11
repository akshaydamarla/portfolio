import type { Metric } from "web-vitals";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isLowPowerDevice(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (navigator.hardwareConcurrency ?? 4) <= 2 || (nav.deviceMemory ?? 4) <= 2;
}

export function initWebVitalsReporter(): void {
  if (typeof window === "undefined") return;
  const logMetric = (metric: Metric) => {
    if (process.env.NODE_ENV === "development") {
      console.info(
        `[WebVitals] ${metric.name}: ${metric.value.toFixed(metric.name === "CLS" ? 4 : 1)} (${metric.rating})`
      );
    }
  };

  void import("web-vitals").then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
    onLCP(logMetric);
    onFCP(logMetric);
    onINP(logMetric);
    onCLS(logMetric);
    onTTFB(logMetric);
  });
}
