import type { ReactNode } from "react";
import styles from "./SectionShell.module.scss";

interface SectionShellProps {
  id: string;
  chapterIndex: string;
  chapterLabel: string;
  headingId: string;
  children: ReactNode;
}

export default function SectionShell({
  id,
  chapterIndex,
  chapterLabel,
  headingId,
  children,
}: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.chapterBar}>
          <span className={styles.chapterNumber}>{chapterIndex}</span>
          <span className={styles.chapterLabel}>{chapterLabel}</span>
          <span className={styles.chapterRule} aria-hidden="true" />
        </div>
        {children}
      </div>
    </section>
  );
}
