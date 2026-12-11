import styles from "./ArchitectureDiagram.module.scss";

export default function ArchitectureDiagram({
  type,
}: {
  type: "student-portfolio" | "codeversus";
}) {
  if (type === "student-portfolio") {
    return (
      <figure className={styles.wrapper}>
        <figcaption className={styles.caption}>
          ARCHITECTURE · JWT / RBAC SECURITY &amp; AWS → RENDER / VERCEL MIGRATION
        </figcaption>
        <svg
          viewBox="0 0 760 220"
          className={styles.svg}
          role="img"
          aria-label="Student Portfolio Platform architecture connecting Student, Recruiter, and Admin clients via Vercel React SPA to Render Spring Boot JWT RBAC API and MySQL"
        >
          <rect x="14" y="20" width="138" height="42" rx="2" className={styles.box} />
          <text x="83" y="39" textAnchor="middle" className={styles.title}>STUDENT</text>
          <text x="83" y="53" textAnchor="middle" className={styles.sub}>Profiles &amp; Work</text>

          <rect x="14" y="88" width="138" height="42" rx="2" className={styles.box} />
          <text x="83" y="107" textAnchor="middle" className={styles.title}>RECRUITER</text>
          <text x="83" y="121" textAnchor="middle" className={styles.sub}>Explore &amp; Feedback</text>

          <rect x="14" y="156" width="138" height="42" rx="2" className={styles.box} />
          <text x="83" y="175" textAnchor="middle" className={styles.title}>ADMIN</text>
          <text x="83" y="189" textAnchor="middle" className={styles.sub}>User Management</text>

          <path d="M152 41 L208 109 M152 109 L208 109 M152 177 L208 109" className={styles.edge} />

          <rect x="208" y="70" width="136" height="78" rx="2" className={styles.box} />
          <text x="276" y="99" textAnchor="middle" className={styles.title}>REACT SPA</text>
          <text x="276" y="116" textAnchor="middle" className={styles.sub}>Vercel</text>
          <text x="276" y="133" textAnchor="middle" className={styles.tag}>Teammate UI</text>

          <path d="M344 109 L396 109" className={styles.edgeAccent} />

          <rect x="396" y="42" width="180" height="134" rx="2" className={styles.boxPrimary} />
          <text x="486" y="72" textAnchor="middle" className={styles.title}>SPRING BOOT API</text>
          <text x="486" y="91" textAnchor="middle" className={styles.sub}>Spring Security + JWT</text>
          <text x="486" y="114" textAnchor="middle" className={styles.sub}>RBAC Filter Chain</text>
          <text x="486" y="140" textAnchor="middle" className={styles.tag}>Render (from AWS)</text>

          <path d="M576 109 L622 109" className={styles.edgeAccent} />

          <rect x="622" y="70" width="124" height="78" rx="2" className={styles.box} />
          <text x="684" y="102" textAnchor="middle" className={styles.title}>MYSQL</text>
          <text x="684" y="121" textAnchor="middle" className={styles.sub}>Spring Data JPA</text>
        </svg>
      </figure>
    );
  }

  return (
    <figure className={styles.wrapper}>
      <figcaption className={styles.caption}>
        EVOLVING SYSTEM · SOLID: IN DEVELOPMENT · DASHED: PLANNED MILESTONES
      </figcaption>
      <svg
        viewBox="0 0 760 220"
        className={styles.svg}
        role="img"
        aria-label="CodeVersus architecture separating active Spring Boot Problem APIs and PostgreSQL Flyway persistence from planned WebSocket rooms, multi-language judge, and React TypeScript client"
      >
        <rect x="14" y="60" width="144" height="100" rx="2" className={styles.boxPlanned} />
        <text x="86" y="92" textAnchor="middle" className={styles.title}>1v1 CLIENTS</text>
        <text x="86" y="110" textAnchor="middle" className={styles.sub}>React + TypeScript</text>
        <text x="86" y="138" textAnchor="middle" className={styles.tagPlanned}>PLANNED</text>

        <path d="M158 110 L206 110" className={styles.edgePlanned} />

        <rect x="206" y="24" width="158" height="74" rx="2" className={styles.boxPlanned} />
        <text x="285" y="49" textAnchor="middle" className={styles.title}>MATCH &amp; ROOMS</text>
        <text x="285" y="66" textAnchor="middle" className={styles.sub}>WebSockets + Timers</text>
        <text x="285" y="84" textAnchor="middle" className={styles.tagPlanned}>PLANNED</text>

        <rect x="206" y="120" width="158" height="78" rx="2" className={styles.boxPrimary} />
        <text x="285" y="147" textAnchor="middle" className={styles.title}>PROBLEM APIs</text>
        <text x="285" y="164" textAnchor="middle" className={styles.sub}>Java · Spring Boot</text>
        <text x="285" y="183" textAnchor="middle" className={styles.tag}>IN DEVELOPMENT</text>

        <path d="M364 61 L422 61" className={styles.edgePlanned} />
        <path d="M364 159 L422 159" className={styles.edgeAccent} />

        <rect x="422" y="24" width="154" height="74" rx="2" className={styles.boxPlanned} />
        <text x="499" y="49" textAnchor="middle" className={styles.title}>CODE JUDGE</text>
        <text x="499" y="66" textAnchor="middle" className={styles.sub}>Java · Py · C · C++</text>
        <text x="499" y="84" textAnchor="middle" className={styles.tagPlanned}>PLANNED</text>

        <rect x="422" y="120" width="154" height="78" rx="2" className={styles.boxPrimary} />
        <text x="499" y="147" textAnchor="middle" className={styles.title}>POSTGRESQL</text>
        <text x="499" y="164" textAnchor="middle" className={styles.sub}>JPA + Flyway</text>
        <text x="499" y="183" textAnchor="middle" className={styles.tag}>IN DEVELOPMENT</text>

        <path d="M576 61 L622 98" className={styles.edgePlanned} />
        <path d="M576 159 L622 122" className={styles.edgePlanned} />

        <rect x="622" y="66" width="124" height="88" rx="2" className={styles.boxPlanned} />
        <text x="684" y="96" textAnchor="middle" className={styles.title}>ARBITER</text>
        <text x="684" y="114" textAnchor="middle" className={styles.sub}>Race-Safe Lock</text>
        <text x="684" y="138" textAnchor="middle" className={styles.tagPlanned}>PLANNED</text>
      </svg>
    </figure>
  );
}
