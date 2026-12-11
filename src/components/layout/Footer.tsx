import { PROFILE } from "@/data/profile";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © 2026 {PROFILE.displayName.toUpperCase()} · FORGED IN LOGIC · INDIA ↗ THE WORLD
        </p>

        <div className={styles.docs} aria-label="Machine-readable profile documents">
          <a href="/llms.txt">/llms.txt</a>
          <a href="/about.md">/about.md</a>
          <a href="/sitemap.xml">/sitemap.xml</a>
        </div>
      </div>
    </footer>
  );
}
