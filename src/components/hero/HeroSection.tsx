"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useGsapTimeline } from "@/animations/hooks/useGsapTimeline";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "@/animations/animationConfig";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";
import { useAnimationState } from "@/providers/AnimationProvider";
import { navigateToSection } from "@/animations/pageTransitions";
import KineticRollLink from "@/components/layout/KineticRollLink";
import styles from "./HeroSection.module.scss";

const HeroFieldCanvas = dynamic(() => import("@/graphics/webgl/HeroFieldCanvas"), {
  ssr: false,
});

export default function HeroSection() {
  const { lenis } = useSmoothScroll();
  const { motionEnabled } = useAnimationState();

  const scopeRef = useGsapTimeline("hero-minimal-intro", (tl, container) => {
    const meta = container.querySelectorAll("[data-hero='meta']");
    const title = container.querySelector("[data-hero='title']");
    const lead = container.querySelector("[data-hero='lead']");
    const ctas = container.querySelectorAll("[data-hero='cta']");
    const metrics = container.querySelectorAll("[data-hero='metric']");

    if (meta.length) {
      tl.from(meta, { y: 12, opacity: 0.2, duration: 0.5, stagger: 0.08, ease: MOTION_EASE.chromeSmooth });
    }
    if (title) {
      tl.from(title, { y: 24, duration: MOTION_DURATION.base, ease: MOTION_EASE.chromeHeavy }, "-=0.3");
    }
    if (lead) {
      tl.from(lead, { y: 16, opacity: 0.3, duration: 0.6, ease: MOTION_EASE.chromeSmooth }, "-=0.45");
    }
    if (ctas.length) {
      tl.from(
        ctas,
        { y: 12, opacity: 0, duration: 0.45, stagger: MOTION_STAGGER.normal, ease: MOTION_EASE.chromeSmooth },
        "-=0.35"
      );
    }
    if (metrics.length) {
      tl.from(
        metrics,
        { y: 14, opacity: 0, duration: 0.5, stagger: MOTION_STAGGER.tight, ease: MOTION_EASE.chromeSmooth },
        "-=0.3"
      );
    }
  });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    navigateToSection(id, lenis, motionEnabled);
  };

  return (
    <section id="intro" ref={scopeRef} className={styles.hero} aria-labelledby="hero-heading">
      {/* Subtle 3D GLSL Architectural Ripple-Grid Horizon (Zero Torus-Knot Loop, Zero Photos) */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.ambientGlow} />
        <HeroFieldCanvas className={styles.canvas} />
      </div>

      <div className={styles.container}>
        <div className={styles.topMeta}>
          <span className={styles.kicker} data-hero="meta">
            {PROFILE.roleKicker}
          </span>
          <span className={styles.location} data-hero="meta">
            {PROFILE.locationTag}
          </span>
        </div>

        <div className={styles.mainStage}>
          <h1 id="hero-heading" className={styles.monolithName} data-hero="title">
            <span className={styles.lineOne}>AKSHAY</span>
            <span className={styles.lineTwo}>
              DAMARLA<span className="editorial-serif">.</span>
            </span>
          </h1>

          <div className={styles.bottomSplit}>
            <div className={styles.copyCol} data-hero="lead">
              <p className={styles.statement}>
                I design <span className="editorial-serif">systems</span>, build full-stack
                products, and turn hard problems into clarity.
              </p>
              <p className={styles.subnote}>{PROFILE.heroSubnote}</p>
            </div>

            <div className={styles.ctaCol}>
              <div data-hero="cta">
                <KineticRollLink
                  href="#work"
                  label="Explore work"
                  variant="primary"
                  onClick={(e) => handleNav(e, "work")}
                  suffix={<ArrowDownRight size={17} strokeWidth={1.75} />}
                />
              </div>
              <div data-hero="cta">
                <KineticRollLink
                  href="#connect"
                  label="Start a conversation"
                  variant="outline"
                  onClick={(e) => handleNav(e, "connect")}
                  suffix={<ArrowUpRight size={16} strokeWidth={1.75} />}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean Borderless Hairline Proof Strip */}
        <dl className={styles.metricsRow} aria-label="Key verified credentials">
          {PROFILE.heroMetrics.map((m) => (
            <div key={m.label} className={styles.metricItem} data-hero="metric">
              <dt>{m.value}</dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
