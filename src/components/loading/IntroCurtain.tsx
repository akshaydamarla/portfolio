"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/animations/gsap";
import { MOTION_EASE } from "@/animations/animationConfig";
import { prefersReducedMotion } from "@/lib/performance";
import styles from "./IntroCurtain.module.scss";

export default function IntroCurtain() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }

    ensureGsapRegistered();
    const bar = barRef.current;
    if (!bar) {
      setDone(true);
      return;
    }

    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.fromTo(
      bar,
      { scaleX: 0, transformOrigin: "left center", opacity: 1 },
      { scaleX: 1, duration: 0.55, ease: MOTION_EASE.chromeHeavy }
    ).to(bar, { opacity: 0, duration: 0.22, ease: "power2.out" });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div className={styles.overlay} aria-hidden="true">
      <div ref={barRef} className={styles.hairline} />
    </div>
  );
}
