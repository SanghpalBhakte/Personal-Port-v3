"use client";

import React from "react";
import Image from "next/image";
import { archiveDesign } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";

export const Archive: React.FC = () => {
  const archiveReveal = useReveal<HTMLElement>(0);

  return (
    <section
      ref={archiveReveal.ref}
      className={`archive section-rule ${archiveReveal.className}`}
      style={archiveReveal.style}
      aria-labelledby="archive-title"
    >
      <div className="section-meta">
        <p className="eyebrow">05 / Archive</p>
        <span className="section-subtext">Older work</span>
      </div>
      <div>
        <h2 id="archive-title">
          Earlier
          <br />
          work.
        </h2>
        <p>
          Gaming thumbnails I made in 2020 and 2021. I&rsquo;ve kept them up so you can see how my
          work has changed.
        </p>
        <ul className="archive-design" aria-label="Older design work on Behance">
          {archiveDesign.map((item) => (
            <li key={item.id}>
              <a href={item.url} target="_blank" rel="noreferrer">
                <Image
                  src={item.image}
                  alt=""
                  width={1920}
                  height={1080}
                  sizes="160px"
                  className="archive-thumb"
                />
                <span className="archive-design-title">
                  {item.title} <span aria-hidden="true">↗</span>
                </span>
                <span className="archive-design-year">{item.year} · Behance</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
