"use client";

import React from "react";
import Image from "next/image";
import { visualWorks } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";
import type { VisualWorkItem } from "@/types";

const GfxTile: React.FC<{ work: VisualWorkItem; idx: number }> = ({ work, idx }) => {
  const reveal = useReveal<HTMLElement>(idx * 90);

  return (
    <figure ref={reveal.ref} className={`gfx-tile ${reveal.className}`} style={reveal.style}>
      <a className="gfx-media" href={work.url} target="_blank" rel="noreferrer" aria-label={`${work.title}, opens on Behance`}>
        {/* Covers are shown whole: the tile takes the cover's own shape, so nothing is cropped. */}
        <Image
          src={work.image}
          alt={`${work.title}: ${work.caption}`}
          width={work.width}
          height={work.height}
          sizes="(max-width: 560px) 92vw, (max-width: 900px) 46vw, 420px"
          quality={90}
          className="gfx-img"
        />
      </a>
      <figcaption className="gfx-caption">
        <span className="gfx-caption-title">
          <a href={work.url} target="_blank" rel="noreferrer">
            {work.title} <span aria-hidden="true">↗</span>
          </a>
          {work.year && <span className="gfx-caption-year">{work.year}</span>}
        </span>
        <span className="gfx-caption-text">{work.caption}</span>
      </figcaption>
    </figure>
  );
};

export const VisualWork: React.FC = () => {
  return (
    <section id="gfx" className="gfx section-rule" aria-labelledby="gfx-title">
      <div className="section-heading">
        <div className="section-meta">
          <p className="eyebrow">02 / Visual work</p>
          <span className="section-subtext">GFX Head, IEEE Student Branch, JNEC</span>
        </div>
        <h2 id="gfx-title">
          I also do<br />
          graphic design.
        </h2>
      </div>
      <div className="gfx-gallery">
        {visualWorks.map((work, idx) => (
          <GfxTile key={work.id} work={work} idx={idx} />
        ))}
      </div>
    </section>
  );
};
