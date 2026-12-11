"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "../gsap";
import { MEDIA_QUERIES } from "../animationConfig";
import { useAnimationState } from "@/providers/AnimationProvider";

export function useScrollAnimation(
  setup: (container: HTMLElement, isDesktop: boolean) => void
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useAnimationState();

  useGSAP(
    () => {
      if (!motionEnabled) return;
      ensureGsapRegistered();
      const el = containerRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add({ desktop: MEDIA_QUERIES.desktop, mobile: MEDIA_QUERIES.mobile }, (ctx) => {
        setup(el, Boolean(ctx.conditions?.desktop));
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [motionEnabled] }
  );

  return containerRef;
}
