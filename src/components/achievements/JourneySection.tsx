"use client";

import { CERTIFICATIONS, TIMELINE_MILESTONES } from "@/data/achievements";
import { PROFILE } from "@/data/profile";
import SectionShell from "@/components/layout/SectionShell";
import { useTextReveal } from "@/animations/hooks/useTextReveal";
import styles from "./JourneySection.module.scss";

export default function JourneySection() {
  const headingRef = useTextReveal();

  return (
    <SectionShell
      id="journey"
      chapterIndex="04"
      chapterLabel="STILL BECOMING · JOURNEY & CREDENTIALS"
      headingId="journey-heading"
    >
      <div className={styles.header}>
        <h2 id="journey-heading" ref={headingRef} className="display-xl">
          Started with code. <span className="editorial-serif">Kept asking why.</span>
        </h2>
        <p className="body-lead">
          {PROFILE.education.degree}, {PROFILE.education.institution} ({PROFILE.education.period}) ·{" "}
          {PROFILE.education.honors} · CGPA {PROFILE.education.cgpa}.
        </p>
      </div>

      <ol className={styles.timeline}>
        {TIMELINE_MILESTONES.map((m) => (
          <li key={m.year} className={styles.milestone}>
            <span className={styles.year}>{m.year}</span>
            <h3>{m.headline}</h3>
            <p>{m.detail}</p>
          </li>
        ))}
      </ol>

      <div className={styles.certsWrap}>
        <span className="mono-kicker">VERIFIED CERTIFICATIONS &amp; CREDENTIALS</span>
        <ul className={styles.certRows}>
          {CERTIFICATIONS.map((c) => (
            <li key={c.title} className={styles.certRow}>
              <span className={styles.certTitle}>{c.title}</span>
              <span className={styles.certIssuer}>{c.issuer}</span>
              <span className={styles.certDate}>{c.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
