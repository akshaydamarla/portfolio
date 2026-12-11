"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/animations/gsap";
import { useAnimationState } from "./AnimationProvider";

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollProgress: number;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  scrollProgress: 0,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { motionEnabled } = useAnimationState();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    ensureGsapRegistered();

    const updateNativeProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    if (!motionEnabled) {
      setLenis(null);
      window.addEventListener("scroll", updateNativeProgress, { passive: true });
      updateNativeProgress();
      return () => window.removeEventListener("scroll", updateNativeProgress);
    }

    const lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    setLenis(lenisInstance);

    const onScroll = ({ progress }: { progress: number }) => {
      ScrollTrigger.update();
      setScrollProgress(progress);
    };
    lenisInstance.on("scroll", onScroll);

    const tick = (time: number) => lenisInstance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisInstance.off("scroll", onScroll);
      gsap.ticker.remove(tick);
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [motionEnabled]);

  return (
    <SmoothScrollContext.Provider value={{ lenis, scrollProgress }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
