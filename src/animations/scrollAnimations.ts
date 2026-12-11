"use client";

import { ensureGsapRegistered, gsap, ScrollTrigger } from "./gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "./animationConfig";

export function animateStaggerReveal(
  elements: gsap.TweenTarget,
  trigger: Element,
  start = "top 86%"
): gsap.core.Tween {
  ensureGsapRegistered();
  return gsap.from(elements, {
    y: 24,
    opacity: 0,
    duration: MOTION_DURATION.base,
    ease: MOTION_EASE.chromeSmooth,
    stagger: MOTION_STAGGER.normal,
    clearProps: "transform",
    scrollTrigger: { trigger, start, once: true },
  });
}

export function bindChapterObserver(
  sectionIds: string[],
  onActiveChange: (chapterId: string) => void
): () => void {
  ensureGsapRegistered();
  const triggers: ScrollTrigger[] = [];

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    triggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onEnter: () => onActiveChange(id),
        onEnterBack: () => onActiveChange(id),
      })
    );
  });

  return () => triggers.forEach((t) => t.kill());
}
