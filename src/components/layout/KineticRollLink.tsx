"use client";

import type { MouseEvent, ReactNode } from "react";
import styles from "./KineticRollLink.module.scss";

interface KineticRollLinkProps {
  href: string;
  label: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
  variant?: "primary" | "outline" | "nav" | "inline";
  active?: boolean;
  suffix?: ReactNode;
  className?: string;
}

export default function KineticRollLink({
  href,
  label,
  onClick,
  external = false,
  variant = "inline",
  active = false,
  suffix,
  className = "",
}: KineticRollLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      aria-current={active ? "location" : undefined}
      className={`${styles.root} ${styles[variant]} ${active ? styles.active : ""} ${className}`}
    >
      <span className={styles.viewport} aria-hidden="true">
        <span className={styles.primaryText}>{label}</span>
        <span className={styles.cloneText}>{label}</span>
      </span>
      {suffix ? (
        <span className={styles.suffix} aria-hidden="true">
          {suffix}
        </span>
      ) : null}
    </a>
  );
}
