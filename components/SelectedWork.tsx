"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import type { Project } from "@/types";

const marks: Record<string, React.ReactNode> = {
  "clarity-desk": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 12.2l2.7 2.8L16.5 9" />
    </svg>
  ),
  "scheme-matching": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="7.5" r="2.6" />
      <circle cx="18" cy="16.5" r="2.6" />
      <path d="M8.3 9.3l7.4 5.4" />
    </svg>
  ),
  sweep: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.2" />
      <path d="M7.8 12h8.4" />
    </svg>
  ),
  "janai-tours": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 16.5c4-1.7 4-9.7 8-9.7s3.3 7.7 8 6.2" strokeDasharray="0.5 3.3" />
      <circle cx="19.2" cy="13.2" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  ),
};

// Default size for a desktop screenshot when a project doesn't give one.
const SHOT_WIDTH = 1280;
const SHOT_HEIGHT = 800;

// A phone screenshot is much taller than wide; it gets a narrower frame on the card.
const isPhoneShot = (width: number, height: number) => height > 1.4 * width;

const ProjectCard: React.FC<{ project: Project; idx: number }> = ({ project, idx }) => {
  const shotWidth = project.imageWidth ?? SHOT_WIDTH;
  const shotHeight = project.imageHeight ?? SHOT_HEIGHT;
  const reveal = useReveal<HTMLElement>(Math.min(idx * 80, 240));

  return (
    <article
      ref={reveal.ref}
      className={`project ${idx === 0 ? "featured" : ""} ${reveal.className}`}
      style={reveal.style}
    >
      <div className="project-rail">
        <div className="project-number">
          <span className="project-mark" aria-hidden="true">
            {marks[project.id]}
          </span>
          <span>{project.number}</span>
        </div>
        <p className="project-kind">{project.kind}</p>
        <p className="project-status">{project.status}</p>
      </div>

      <div className="project-copy">
        {idx === 0 && <span className="featured-label">Featured</span>}
        <h3>
          {project.title.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < project.title.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h3>
        <p>{project.description}</p>
        {project.note && <p className="project-note">{project.note}</p>}

        <div className="project-actions">
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag-badge">
                {tag}
              </span>
            ))}
          </div>
          <div className="project-links">
            {project.caseStudy && (
              <Link href={project.caseStudy} className="project-link primary">
                <span>Read the case study</span>
                <span className="project-link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            )}
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                <span>{project.linkText}</span>
                <span className="project-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ) : (
              project.linkText && <p className="project-note">{project.linkText}</p>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="project-link">
                <span>View on GitHub</span>
                <span className="project-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}
          </div>
        </div>
      </div>

      {project.image && project.link && (() => {
        const shotClass = `project-shot${isPhoneShot(shotWidth, shotHeight) ? " is-phone" : ""}`;
        const shot = (
          <>
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              width={shotWidth}
              height={shotHeight}
              sizes="(max-width: 900px) 90vw, 440px"
            />
            {project.imageCaption && <span className="shot-caption">{project.imageCaption}</span>}
          </>
        );
        // A case study opens in place (client-side); a live app opens in a new tab.
        return project.caseStudy ? (
          <Link href={project.caseStudy} className={shotClass} tabIndex={-1}>
            {shot}
          </Link>
        ) : (
          <a href={project.link} target="_blank" rel="noreferrer" className={shotClass} tabIndex={-1}>
            {shot}
          </a>
        );
      })()}
    </article>
  );
};

export const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="work section-rule" aria-labelledby="work-title">
      <div className="section-heading">
        <div className="section-meta">
          <p className="eyebrow">01 / Selected work</p>
          <span className="section-subtext">Things I’m building</span>
        </div>
        <h2 id="work-title">
          A few things<br />
          I’m working on.
        </h2>
      </div>
      <div className="project-list">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} idx={idx} />
        ))}
      </div>
    </section>
  );
};
