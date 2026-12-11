"use client";

import { ensureGsapRegistered, gsap, SplitText } from "./gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "./animationConfig";

export function createMaskedTextReveal(
  target: HTMLElement,
  options?: { trigger?: HTMLElement; delay?: number }
): () => void {
  ensureGsapRegistered();

  const originalText = target.textContent?.trim() ?? "";
  if (originalText && !target.getAttribute("aria-label")) {
    target.setAttribute("aria-label", originalText);
  }

  const split = SplitText.create(target, {
    type: "lines",
    mask: "lines",
    linesClass: "split-line-item",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 110,
        opacity: 0,
        duration: MOTION_DURATION.base,
        ease: MOTION_EASE.chromeHeavy,
        stagger: MOTION_STAGGER.editorial,
        delay: options?.delay ?? 0,
        clearProps: "transform",
        ...(options?.trigger
          ? { scrollTrigger: { trigger: options.trigger, start: "top 86%", once: true } }
          : {}),
      });
    },
  });

  return () => split.revert();
}

const SCRAMBLE_GLYPHS = "0123456789ABCDEF/_";

export async function runTelemetryScramble(
  element: HTMLElement,
  finalText: string,
  motionEnabled: boolean
): Promise<() => void> {
  if (
    typeof window === "undefined" ||
    !motionEnabled ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    element.textContent = finalText;
    return () => {};
  }

  const animeModule = await import("animejs");
  const anime = animeModule.default;
  const state = { progress: 0 };

  const instance = anime({
    targets: state,
    progress: finalText.length,
    duration: 460,
    easing: "easeOutQuart",
    update: () => {
      const settled = Math.floor(state.progress);
      let out = "";
      for (let i = 0; i < finalText.length; i += 1) {
        const ch = finalText[i];
        out +=
          ch === " " || i < settled
            ? ch
            : SCRAMBLE_GLYPHS[(i + settled * 3) % SCRAMBLE_GLYPHS.length];
      }
      element.textContent = out;
    },
    complete: () => {
      element.textContent = finalText;
    },
  });

  return () => {
    instance.pause();
    element.textContent = finalText;
  };
}
