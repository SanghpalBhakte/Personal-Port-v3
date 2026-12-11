import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Workbench palette (mirrors the :root tokens in app/globals.css)
const paper = "#efe4c9";
const ink = "#2b2013";
const muted = "#655a3f";
const accent = "#a83d1a";
const highlight = "#ffd54a";

// The top of Clarity Desk's Today screen (sample data), cut from public/projects/clarity-desk/today.webp
// as a PNG because the image renderer doesn't read WebP.
const phoneSrc = path.join(process.cwd(), "public", "og", "clarity-today.png");

export default async function OpengraphImage() {
  const words = siteConfig.tagline.split(" ");
  const phone = `data:image/png;base64,${(await readFile(phoneSrc)).toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: paper,
        color: ink,
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            fontSize: 22,
            letterSpacing: 1,
            color: muted,
          }}
        >
          <span>{siteConfig.name.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: -2.5,
              lineHeight: 1.08,
              maxWidth: 700,
            }}
          >
            {words.map((word, i) => (
              <span
                key={i}
                style={{
                  marginRight: 18,
                  ...(word === "college"
                    ? {
                        padding: "0 6px",
                        backgroundImage: `linear-gradient(180deg, transparent 58%, ${highlight} 58%)`,
                      }
                    : {}),
                }}
              >
                {word}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 44, height: 3, background: accent }} />
            <div style={{ display: "flex", fontSize: 22, color: muted }}>
              AI &amp; Data Science student · India
            </div>
          </div>
        </div>
      </div>
      {/* Taped phone screenshot, like the site's hero */}
      <div style={{ display: "flex", alignItems: "center", marginLeft: 40 }}>
        <div
          style={{
            display: "flex",
            position: "relative",
            padding: 6,
            background: "#fff",
            border: "1px solid rgba(43, 32, 19, 0.14)",
            boxShadow: "0 10px 24px rgba(43, 32, 19, 0.16)",
            transform: "rotate(2deg)",
          }}
        >
          <img src={phone} width={280} height={377} alt="" />
          <div
            style={{
              display: "flex",
              position: "absolute",
              top: -12,
              left: 108,
              width: 76,
              height: 22,
              background: "rgba(216, 201, 163, 0.9)",
              transform: "rotate(-3deg)",
            }}
          />
        </div>
      </div>
    </div>,
    { ...size }
  );
}
