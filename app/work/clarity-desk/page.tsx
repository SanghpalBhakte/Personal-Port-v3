import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ContactSection } from "@/components/ContactSection";
import { clarityClassmateShot, clarityStepSize, clarityTodayShot, projects, siteConfig } from "@/lib/data";

// Facts here come from the project data, the live app and the GitHub repo. Don't invent numbers or users.
const project = projects.find((p) => p.id === "clarity-desk");
const liveUrl = project?.link ?? "https://claritydesk.web.app";
const repoUrl = project?.repo ?? "https://github.com/SanghpalBhakte/Clarity-Desk";

const title = "Clarity Desk case study";
const description =
  "Why Clarity Desk lets one student scan the class timetable and send it to classmates as a link, and what else the app does.";

export const metadata: Metadata = {
  title: `${title} | ${siteConfig.name}`,
  description,
  alternates: { canonical: "/work/clarity-desk" },
  openGraph: {
    type: "article",
    title: `${title} | ${siteConfig.name}`,
    description,
    url: "/work/clarity-desk",
    siteName: siteConfig.name,
  },
};

// Real screens from the app, captured with made-up sample data (no real students, no live link).
const steps = [
  {
    src: "/projects/clarity-desk/review.webp",
    alt: "Scan review on a phone: the timetable read from the photo, filtered for lab group A2, with each class marked Ready and a Confirm & Save button",
    caption: "2. The student who scanned it checks every class against the photo, then saves.",
  },
  {
    src: "/projects/clarity-desk/send.webp",
    alt: "A Send to your class sheet: classmates open the link and check the classes before saving; your attendance and name are not in it",
    caption: "3. They send it to the class. The link carries the timetable only: no name, no attendance.",
  },
  {
    src: clarityClassmateShot.src,
    alt: clarityClassmateShot.alt,
    caption: "4. A classmate opens it, picks their lab group and checks the classes. Nothing is saved until they press Save.",
  },
];

const features = [
  "Today: what’s on now, what’s next and what’s due, with one tap to mark each class",
  "Tasks and deadlines, including deadlines pulled from a pasted or shared WhatsApp message. You check what it found before anything is saved",
  "Attendance: mark each class, and start from your college’s official figures by typing them in or scanning a photo of them. The photo reading is tested on sample screenshots laid out like an ERP attendance table",
  "Quick check: fast answers about your own classes, tasks and attendance, like what’s next or whether you can skip",
  "Works offline and installs on your phone. Logging in to sync is optional",
];

const nextSteps = [
  "Add the study timer and analytics I left out of the first version.",
  "Test the attendance photo reading on real ERP screens, from my college and others.",
];

export default function ClarityDeskCaseStudy() {
  return (
    <>
      <Header basePath="/" />
      <main id="top" className="case">
        <Link href="/#work" className="case-back">
          <span aria-hidden="true">←</span> All work
        </Link>

        <section className="case-hero case-hero-split section-rule" aria-labelledby="case-title">
          <div className="case-hero-copy">
            <p className="eyebrow">Case study · Personal project</p>
            <h1 id="case-title">Clarity Desk</h1>
            <p className="case-lede">
              A phone app for Indian college students that keeps today&rsquo;s classes, deadlines and attendance in one
              place. The decision that shaped it: one student scans the class timetable, and everyone else opens a link.
            </p>
            <dl className="case-facts">
              <div>
                <dt>My role</dt>
                <dd>Product, design &amp; testing</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>JavaScript, Firebase</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>Installable web app (PWA)</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>In development, active testing</dd>
              </div>
            </dl>
            <div className="case-actions">
              <a className="case-cta" href={liveUrl} target="_blank" rel="noreferrer">
                Open the app <span aria-hidden="true">↗</span>
              </a>
              <a className="case-text-link" href={repoUrl} target="_blank" rel="noreferrer">
                Code on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <figure className="case-phone">
            <Image
              src={clarityTodayShot.src}
              alt="Clarity Desk’s Today screen on a phone, with sample data: Data Structure in class now with 40 minutes left, the rest of the day’s classes, and an assignment due today"
              width={clarityTodayShot.width}
              height={clarityTodayShot.height}
              sizes="280px"
              priority
            />
            <figcaption>Today, with sample data</figcaption>
          </figure>
        </section>

        <section className="case-section section-rule" aria-labelledby="case-problem">
          <p className="eyebrow">01 / The problem</p>
          <div>
            <h2 id="case-problem">My week was in a photo and a chat.</h2>
            <p>
              Our timetable came as a photo in the class WhatsApp group. Deadlines were buried in the same
              chat, between everything else. When the college ERP was offline, I couldn&rsquo;t check my
              attendance either. Planning one day meant jumping between WhatsApp, the ERP and a task app.
            </p>
            <p>
              I wanted to open one app and see today&rsquo;s classes, what&rsquo;s due, and how my attendance
              would change if I missed a class. I found similar apps only after I started. This is the one I
              wanted for my own college week.
            </p>
          </div>
        </section>

        <section className="case-section section-rule" aria-labelledby="case-decision">
          <p className="eyebrow">02 / The decision</p>
          <div>
            <h2 id="case-decision">One scan for the whole class.</h2>
            <p>
              Everyone in a class has the same timetable, so every student scanning the same photo is wasted
              effort, and every scan is another chance for a mistake. So one student scans it and checks it,
              then sends the class a link.
            </p>
            <p>
              Labs are the catch: each lab group has its own lab sessions. Sent straight after the scan, the link
              holds every group&rsquo;s labs (if it only has the sender&rsquo;s, the app says so), and each classmate picks their own lab group and checks the classes before saving.
            </p>
            <figure className="case-photo">
              <Image
                src="/projects/clarity-desk/photo.webp"
                alt="Photo of a printed college timetable grid: days down the side, periods across the top, with lab sessions for different groups like A2, B2 and C2 in the same cell"
                width={1200}
                height={477}
                sizes="(max-width: 900px) 90vw, 600px"
              />
              <figcaption>
                1. The timetable as it arrives: a photo, with several lab groups in one cell. (A test photo: faculty
                initials only.)
              </figcaption>
            </figure>
            {/* Step 1 is the photo above, so the list starts at 2 to match the printed numbers. */}
            <ol className="case-steps" start={2}>
              {steps.map((step) => (
                <li key={step.src}>
                  <figure>
                    <Image src={step.src} alt={step.alt} width={clarityStepSize.width} height={clarityStepSize.height} sizes="(max-width: 560px) 70vw, 200px" />
                    <figcaption>{step.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ol>
            <p className="case-note">Screens 2 to 4: the real app with sample data.</p>
            <figure className="case-video">
              {/* Click to play: no autoplay, no sound. The stills above tell the same story without it. */}
              <video
                controls
                muted
                playsInline
                preload="none"
                poster="/projects/clarity-desk/share-flow-poster.webp"
                width={390}
                height={844}
                aria-label="20-second screen recording: Riya checks a scanned timetable and sends it to her class; Asha opens the link on her own phone, picks lab group C2 and saves"
              >
                <source src="/projects/clarity-desk/share-flow.mp4" type="video/mp4" />
              </video>
              <figcaption>
                The whole flow in 20 seconds. Real app, sample data; the labels were added for this video.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="case-section section-rule" aria-labelledby="case-what">
          <p className="eyebrow">03 / What else it does</p>
          <div>
            <h2 id="case-what">The rest of a college week.</h2>
            <ul className="case-list">
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-section section-rule" aria-labelledby="case-built">
          <p className="eyebrow">04 / How I built it</p>
          <div>
            <h2 id="case-built">Who did what.</h2>
            <p>
              I built the early version. I now use AI tools to help with the code, and I decide what to
              change and test the result.
            </p>
            <p>
              It&rsquo;s plain JavaScript with Firebase for optional sync, and a service worker so it installs
              and works offline. Playwright tests check the main flows, including the timetable link.
            </p>
          </div>
        </section>

        <section className="case-section section-rule" aria-labelledby="case-next">
          <p className="eyebrow">05 / What&rsquo;s next</p>
          <div>
            <h2 id="case-next">What I would do next.</h2>
            <ul className="case-list">
              {nextSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </section>

        <nav className="case-end" aria-label="Case study navigation">
          <a className="case-cta" href={liveUrl} target="_blank" rel="noreferrer">
            Open the app <span aria-hidden="true">↗</span>
          </a>
          <Link href="/#work" className="case-back">
            <span aria-hidden="true">←</span> Back to all work
          </Link>
        </nav>
      </main>
      <ContactSection />
    </>
  );
}
