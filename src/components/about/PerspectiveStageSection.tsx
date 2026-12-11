"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, type ArtifactMode } from "@/data/profile";
import SectionShell from "@/components/layout/SectionShell";
import { useTextReveal } from "@/animations/hooks/useTextReveal";
import styles from "./PerspectiveStageSection.module.scss";

const PerspectiveArtifactCanvas = dynamic(
  () => import("@/graphics/webgl/PerspectiveArtifactCanvas"),
  { ssr: false }
);

export default function PerspectiveStageSection() {
  const headingRef = useTextReveal();
  const [activeMode, setActiveMode] = useState<ArtifactMode>("structure");

  const active =
    PROFILE.perspectives.find((item) => item.id === activeMode) ?? PROFILE.perspectives[0];

  return (
    <SectionShell
      id="perspective"
      chapterIndex="01"
      chapterLabel="PERSPECTIVE · THREE DISCIPLINES"
      headingId="perspective-heading"
    >
      {/* Clean Minimal Statement */}
      <div className={styles.introGrid}>
        <h2 id="perspective-heading" ref={headingRef} className="display-xl">
          {PROFILE.origin.leadLine}{" "}
          <span className="editorial-serif">{PROFILE.origin.accentLine}</span>
        </h2>
        <p className="body-lead">{PROFILE.origin.summary}</p>
      </div>

      {/* Interactive 3D Sculpture Stage (Inspired by sarthak-sharma-portfolio-six.vercel.app) */}
      <div className={styles.stageFrame}>
        <div className={styles.stageLeft}>
          <div className={styles.stageMeta}>
            <span className="mono-kicker">CHOOSE A PERSPECTIVE</span>
            <span className={styles.counter}>{active.index}</span>
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Interactive 3D perspectives">
            {PROFILE.perspectives.map((item) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveMode(item.id)}
                  className={`${styles.tabBtn} ${selected ? styles.tabBtnActive : ""}`}
                >
                  <span>{item.tabLabel}</span>
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className={styles.monolithWord} aria-live="polite">
            {active.monolithWord}
          </div>

          <div className={styles.detailBlock} role="tabpanel">
            <h3 className="display-md">{active.headline}</h3>
            <p className={styles.desc}>{active.description}</p>

            <ol className={styles.stepStrip}>
              {active.steps.map((s) => (
                <li key={s.num}>
                  <span>{s.num}</span>
                  <strong>{s.label}</strong>
                </li>
              ))}
            </ol>

            <p className={styles.proof}>{active.proof}</p>
          </div>
        </div>

        {/* Live 3D Artifact Canvas (Morphs smoothly between Structure, Logic & Ripples) */}
        <div className={styles.stageRight}>
          <PerspectiveArtifactCanvas mode={activeMode} className={styles.canvasBox} />
          <span className={styles.canvasHint}>INTERACTIVE 3D · MOVE CURSOR</span>
        </div>
      </div>
    </SectionShell>
  );
}
