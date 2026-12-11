"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "../gsap";
import { animationRegistry } from "../animationRegistry";
import { MEDIA_QUERIES } from "../animationConfig";
import { useAnimationState } from "@/providers/AnimationProvider";

export function useGsapTimeline(
  id: string,
  builder: (tl: gsap.core.Timeline, container: HTMLElement) => void
) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useAnimationState();

  useGSAP(
    () => {
      if (!motionEnabled) return;
      ensureGsapRegistered();
      const container = scopeRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add({ desktop: MEDIA_QUERIES.desktop, mobile: MEDIA_QUERIES.mobile }, () => {
        const tl = gsap.timeline();
        animationRegistry.register(id, tl);
        builder(tl, container);
        return () => animationRegistry.unregister(id);
      });

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [motionEnabled] }
  );

  return scopeRef;
}
