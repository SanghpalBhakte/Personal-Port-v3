"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, archives, archiveDesign } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";

export const NowAndArchive: React.FC = () => {
  const now = useReveal<HTMLElement>(0);
  const archiveReveal = useReveal<HTMLElement>(0);

  return (
    <>
      <section
        ref={now.ref}
        className={`now section-rule ${now.className}`}
        style={now.style}
        aria-labelledby="now-title"
      >
        <div className="section-meta">
          <p className="eyebrow">05 / Now</p>
          <span className="section-subtext">What I’m up to</span>
        </div>
        <div>
          <h2 id="now-title">
            Currently building<br />
            <em>Clarity Desk</em> and <em>Sweep.</em>
          </h2>
          <p>{siteConfig.nowBio}</p>
        </div>
      </section>

      <section
        ref={archiveReveal.ref}
        className={`archive section-rule ${archiveReveal.className}`}
        style={archiveReveal.style}
        aria-labelledby="archive-title"
      >
        <div className="section-meta">
          <p className="eyebrow">06 / Archive</p>
          <span className="section-subtext">Older work, kept as links</span>
        </div>
        <div>
          <h2 id="archive-title">
            Earlier<br />
            work.
          </h2>
          <p>
            Gaming thumbnails I made in 2020 and 2021, and my earlier portfolio sites. I&rsquo;ve kept them up so
            you can see how my work has changed.
          </p>
          <ul className="archive-design" aria-label="Older design work on Behance">
            {archiveDesign.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noreferrer">
                  <Image src={item.image} alt="" width={1920} height={1080} sizes="160px" className="archive-thumb" />
                  <span className="archive-design-title">
                    {item.title} <span aria-hidden="true">↗</span>
                  </span>
                  <span className="archive-design-year">{item.year} · Behance</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="archive-links">
            {archives.map((archive) => (
              <a
                key={archive.url}
                href={archive.url}
                target="_blank"
                rel="noreferrer"
              >
                <span>{archive.title}</span>
                <span className="archive-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
