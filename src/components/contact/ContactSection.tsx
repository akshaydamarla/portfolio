"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/socialLinks";
import SectionShell from "@/components/layout/SectionShell";
import { useTextReveal } from "@/animations/hooks/useTextReveal";
import styles from "./ContactSection.module.scss";

export default function ContactSection() {
  const headingRef = useTextReveal();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <SectionShell
      id="connect"
      chapterIndex="05"
      chapterLabel="THE NEXT CHAPTER · LET'S CONNECT"
      headingId="connect-heading"
    >
      <div className={styles.grid}>
        <div className={styles.left}>
          <span className={styles.status}>{PROFILE.availability.status}</span>
          <h2 id="connect-heading" ref={headingRef} className="display-xl">
            Something great <span className="editorial-serif">starts</span> with a hello.
          </h2>
          <p className={styles.note}>
            Open to {PROFILE.availability.roles.join(", ")} internships and entry-level roles.
          </p>

          <div className={styles.actions}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.emailBtn}>
              <Mail size={16} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>

            <button type="button" onClick={handleCopy} className={styles.copyBtn} aria-live="polite">
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <nav className={styles.channels} aria-label="Public profiles">
          <ul>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={styles.channelRow}
                >
                  <div>
                    <span className={styles.channelLabel}>{link.label}</span>
                    <span className={styles.channelHandle}>{link.handle}</span>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.signature} aria-hidden="true">
        AKSHAY DAMARLA<span className="editorial-serif">.</span>
      </div>
    </SectionShell>
  );
}
