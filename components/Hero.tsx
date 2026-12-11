import React from "react";
import Image from "next/image";
import Link from "next/link";
import { clarityTodayShot, siteConfig } from "@/lib/data";
import { LocalClock } from "./LocalClock";

export const Hero: React.FC = () => {
  return (
    <section className="hero section-rule" aria-labelledby="hero-title">
      <div className="hero-label">
        <div className="hero-meta-left">
          <p className="eyebrow">{siteConfig.name} / 2026</p>
          <LocalClock />
        </div>
        <p className="availability">
          <span className="status-dot" aria-hidden="true" />
          Learning by building
        </p>
      </div>
      
      <h1 id="hero-title">
        I build tools for<br />
        everyday <span className="hl">college</span> life.
      </h1>

      <div className="hero-foot">
        <div className="hero-bio-block">
          <p>{siteConfig.bio}</p>
          <div className="hero-links">
            <Link className="arrow-link primary" href="/work/clarity-desk">
              <span>See Clarity Desk</span>
              <span className="arrow-glyph" aria-hidden="true">→</span>
            </Link>
            <Link className="arrow-link" href="#work">
              <span>See all work</span>
              <span className="arrow-glyph" aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </div>

      {/* The real Today screen, so the work shows before anyone scrolls. After the intro in the DOM, so mobile reads text first. */}
      <Link href="/work/clarity-desk" className="hero-phone" tabIndex={-1} aria-hidden="true">
        <Image
          src={clarityTodayShot.src}
          alt=""
          width={clarityTodayShot.width}
          height={clarityTodayShot.height}
          sizes="(max-width: 900px) 220px, 240px"
          priority
        />
        <span className="shot-caption">Clarity Desk · sample data</span>
      </Link>
    </section>
  );
};
