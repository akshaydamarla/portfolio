"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "../gsap";
import { MEDIA_QUERIES } from "../animationConfig";
import { createMaskedTextReveal } from "../textAnimations";
import { useAnimationState } from "@/providers/AnimationProvider";

export function useTextReveal(options?: { delay?: number; scrollTriggered?: boolean }) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const { motionEnabled } = useAnimationState();

  useGSAP(() => {
    if (!motionEnabled) return;
    ensureGsapRegistered();
    const target = headingRef.current;
    if (!target) return;

    const mm = gsap.matchMedia();
    mm.add({ desktop: MEDIA_QUERIES.desktop, mobile: MEDIA_QUERIES.mobile }, () => {
      const cleanup = createMaskedTextReveal(target, {
        trigger: options?.scrollTriggered === false ? undefined : target,
        delay: options?.delay ?? 0,
      });
      return () => cleanup();
    });

    return () => mm.revert();
  }, [motionEnabled]);

  return headingRef;
}
