"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { CHAPTERS } from "@/data/socialLinks";
import { bindChapterObserver } from "@/animations/scrollAnimations";
import { animationRegistry } from "@/animations/animationRegistry";
import { initWebVitalsReporter, prefersReducedMotion } from "@/lib/performance";

interface AnimationContextValue {
  activeChapterId: string;
  motionEnabled: boolean;
  toggleMotion: () => void;
}

const AnimationContext = createContext<AnimationContextValue>({
  activeChapterId: "intro",
  motionEnabled: true,
  toggleMotion: () => {},
});

export function useAnimationState() {
  return useContext(AnimationContext);
}

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [activeChapterId, setActiveChapterId] = useState("intro");
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    initWebVitalsReporter();
    setMotionEnabled(!prefersReducedMotion());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = (e: MediaQueryListEvent) => setMotionEnabled(!e.matches);
    mq.addEventListener("change", onMqChange);

    const cleanupObserver = bindChapterObserver(
      CHAPTERS.map((c) => c.id),
      (id) => setActiveChapterId(id)
    );

    return () => {
      mq.removeEventListener("change", onMqChange);
      cleanupObserver();
      animationRegistry.clearAll();
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? "on" : "off";
  }, [motionEnabled]);

  const toggleMotion = useCallback(() => setMotionEnabled((prev) => !prev), []);

  return (
    <AnimationContext.Provider value={{ activeChapterId, motionEnabled, toggleMotion }}>
      {children}
    </AnimationContext.Provider>
  );
}
