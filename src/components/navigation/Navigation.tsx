"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CHAPTERS } from "@/data/socialLinks";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";
import { useAnimationState } from "@/providers/AnimationProvider";
import { navigateToSection } from "@/animations/pageTransitions";
import { runTelemetryScramble } from "@/animations/textAnimations";
import KineticRollLink from "@/components/layout/KineticRollLink";
import styles from "./Navigation.module.scss";

const PRIMARY_NAV_IDS = ["perspective", "work", "toolkit", "journey"];

export default function Navigation() {
  const { lenis, scrollProgress } = useSmoothScroll();
  const { activeChapterId, motionEnabled, toggleMotion } = useAnimationState();
  const [menuOpen, setMenuOpen] = useState(false);
  const telemetryRef = useRef<HTMLSpanElement | null>(null);

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];
  const primaryLinks = CHAPTERS.filter((c) => PRIMARY_NAV_IDS.includes(c.id));

  useEffect(() => {
    const el = telemetryRef.current;
    if (!el) return;
    let cancel: (() => void) | undefined;

    void runTelemetryScramble(
      el,
      `${activeChapter.index} / ${activeChapter.shortTitle}`,
      motionEnabled
    ).then((stop) => {
      cancel = stop;
    });

    return () => cancel?.();
  }, [activeChapter.index, activeChapter.shortTitle, motionEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateToSection(id, lenis, motionEnabled);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.inner} aria-label="Primary navigation">
        {/* Zero Logo / Zero Brand Mark — Live Telemetry + Motion Control */}
        <div className={styles.leftCluster}>
          <a
            href="#intro"
            onClick={(e) => handleLinkClick(e, "intro")}
            className={styles.telemetry}
            aria-label="Scroll to top"
          >
            <span className={styles.dot} aria-hidden="true" />
            <span ref={telemetryRef} className={styles.telemetryText}>
              {`${activeChapter.index} / ${activeChapter.shortTitle}`}
            </span>
          </a>

          <button
            type="button"
            onClick={toggleMotion}
            className={styles.motionBtn}
            aria-pressed={!motionEnabled}
          >
            {motionEnabled ? "MOTION ON" : "MOTION OFF"}
          </button>
        </div>

        <ul className={styles.navList}>
          {primaryLinks.map((item) => (
            <li key={item.id}>
              <KineticRollLink
                href={`#${item.id}`}
                label={item.label}
                variant="nav"
                active={item.id === activeChapterId}
                onClick={(e) => handleLinkClick(e, item.id)}
                suffix={<ArrowUpRight size={13} strokeWidth={1.6} />}
              />
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <KineticRollLink
            href="#connect"
            label="Let's talk"
            variant="outline"
            onClick={(e) => handleLinkClick(e, "connect")}
            className={styles.talkCta}
          />

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={19} strokeWidth={1.6} /> : <Menu size={19} strokeWidth={1.6} />}
          </button>
        </div>
      </nav>

      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <div
        id="mobile-nav-drawer"
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.drawerList}>
          {CHAPTERS.map((chapter) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => handleLinkClick(e, chapter.id)}
                className={`${styles.drawerLink} ${
                  chapter.id === activeChapterId ? styles.drawerLinkActive : ""
                }`}
              >
                <span className={styles.drawerIndex}>{chapter.index}</span>
                <span className={styles.drawerLabel}>{chapter.label}</span>
                <span className={styles.drawerSub}>{chapter.shortTitle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
