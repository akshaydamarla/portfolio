"use client";

import { PROFILE } from "@/data/profile";
import SectionShell from "@/components/layout/SectionShell";
import { useTextReveal } from "@/animations/hooks/useTextReveal";
import styles from "./ToolkitSection.module.scss";

export default function ToolkitSection() {
  const headingRef = useTextReveal();

  return (
    <SectionShell
      id="toolkit"
      chapterIndex="03"
      chapterLabel="CAPABILITIES · ENGINEERING TOOLKIT"
      headingId="toolkit-heading"
    >
      <div className={styles.header}>
        <h2 id="toolkit-heading" ref={headingRef} className="display-lg">
          Built around <span className="editorial-serif">clarity</span> and system fit.
        </h2>
      </div>

      <dl className={styles.specList}>
        {PROFILE.skills.map((row) => (
          <div key={row.code} className={styles.specRow}>
            <dt className={styles.specKey}>
              <span className={styles.code}>{row.code}</span>
              <span>{row.category}</span>
            </dt>
            <dd className={styles.specVal}>{row.items.join("  ·  ")}</dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  );
}
