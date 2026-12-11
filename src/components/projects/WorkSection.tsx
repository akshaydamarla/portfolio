"use client";

import { useState } from "react";
import { ArrowUpRight, FileText, GitBranch, Minus, Plus } from "lucide-react";
import { FEATURED_PROJECTS, SUPPORTING_PROJECTS } from "@/data/projects";
import SectionShell from "@/components/layout/SectionShell";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { useTextReveal } from "@/animations/hooks/useTextReveal";
import styles from "./WorkSection.module.scss";

export default function WorkSection() {
  const headingRef = useTextReveal();
  const [openCaseId, setOpenCaseId] = useState<string | null>(FEATURED_PROJECTS[0].id);

  return (
    <SectionShell
      id="work"
      chapterIndex="02"
      chapterLabel="SELECTED WORK"
      headingId="work-heading"
    >
      <div className={styles.header}>
        <h2 id="work-heading" ref={headingRef} className="display-xl">
          Ideas are a start. <span className="editorial-serif">This is the work.</span>
        </h2>
        <p className="body-lead">
          Scannable by default—expand any project to inspect the full 7-part product case study and
          system diagram.
        </p>
      </div>

      {/* Featured Case Studies (Progressive Disclosure Keeps Page Minimal & Unbloated) */}
      <div className={styles.list}>
        {FEATURED_PROJECTS.map((project) => {
          const isOpen = openCaseId === project.id;
          return (
            <article key={project.id} id={`project-${project.slug}`} className={styles.item}>
              <div className={styles.summaryRow}>
                <span className={styles.indexNum} aria-hidden="true">
                  {project.index}
                </span>

                <div className={styles.summaryMain}>
                  <div className={styles.metaLine}>
                    <span className={styles.domain}>{project.domain}</span>
                    <span
                      className={`${styles.status} ${
                        project.status === "COMPLETED & DEPLOYED"
                          ? styles.statusLive
                          : styles.statusWip
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className={styles.period}>{project.period}</span>
                  </div>

                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.summary}>{project.summary}</p>
                  <p className={styles.attribution}>{project.attribution}</p>

                  <div className={styles.actionRow}>
                    <button
                      type="button"
                      className={styles.toggleBtn}
                      aria-expanded={isOpen}
                      aria-controls={`case-${project.id}`}
                      onClick={() => setOpenCaseId(isOpen ? null : project.id)}
                    >
                      <span>{isOpen ? "Hide case study" : "Read case study"}</span>
                      {isOpen ? <Minus size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkBtn}
                      >
                        <GitBranch size={13} aria-hidden="true" />
                        <span>Repository</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : null}

                    <a href={project.markdownUrl} className={styles.linkBtn}>
                      <FileText size={13} aria-hidden="true" />
                      <span>.md brief</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Expandable Full 7-Part Product Case Study (Remains in SSR HTML for SEO/LLMs) */}
              <div
                id={`case-${project.id}`}
                className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ""}`}
              >
                <div className={styles.drawerInner}>
                  <ArchitectureDiagram type={project.diagramType} />

                  <div className={styles.caseGrid}>
                    <div className={styles.col}>
                      <div className={styles.block}>
                        <h4>01 / The Problem</h4>
                        <p>{project.caseStudy.problem}</p>
                      </div>
                      <div className={styles.block}>
                        <h4>02 / The Idea</h4>
                        <p>{project.caseStudy.idea}</p>
                      </div>
                      <div className={styles.block}>
                        <h4>03 / The Solution</h4>
                        <p>{project.caseStudy.solution}</p>
                      </div>
                      <div className={styles.block}>
                        <h4>07 / Outcome &amp; Status</h4>
                        <p className={styles.highlightText}>{project.caseStudy.statusAndImpact}</p>
                        {project.caseStudy.plannedRoadmap ? (
                          <ul className={styles.roadmapList}>
                            {project.caseStudy.plannedRoadmap.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>

                    <div className={styles.col}>
                      <div className={styles.block}>
                        <h4>04 / My Role</h4>
                        <ul className={styles.bullets}>
                          {project.caseStudy.myRole.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div className={styles.block}>
                        <h4>05 / Technical Architecture</h4>
                        <ul className={styles.bullets}>
                          {project.caseStudy.architecture.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      </div>
                      <div className={styles.block}>
                        <h4>06 / Key Implementation Decisions</h4>
                        <div className={styles.decisions}>
                          {project.caseStudy.decisions.map((d) => (
                            <div key={d.title}>
                              <strong>{d.title}</strong>
                              <p>{d.rationale}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.stackLine}>
                    <span>STACK:</span>
                    <ul>
                      {project.technologies.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                      {project.plannedTechnologies?.map((t) => (
                        <li key={`plan-${t}`} className={styles.plannedTag}>
                          {t} (planned)
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Supporting Academic Work */}
      <div className={styles.supporting}>
        <span className="mono-kicker">MORE WAYS I BUILD</span>
        <div className={styles.supportingGrid}>
          {SUPPORTING_PROJECTS.map((item) => (
            <article key={item.id} className={styles.supportingCard}>
              <div className={styles.metaLine}>
                <span className={styles.domain}>
                  {item.index} · {item.role}
                </span>
                <span className={styles.status}>{item.status}</span>
              </div>
              <h3>{item.title}</h3>
              <p className={styles.supportingDesc}>{item.summary}</p>
              <div className={styles.supportingFooter}>
                <span className={styles.techText}>{item.technologies.join(" · ")}</span>
                {item.githubUrl ? (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkBtn}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
