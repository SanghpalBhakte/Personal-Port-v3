import { Project, NoteItem, VisualWorkItem, ToolGroup, ArchiveLink, ArchiveDesign } from "@/types";

export const siteConfig = {
  name: "Sanghpal Bhakte",
  title: "Sanghpal Bhakte | Portfolio",
  description: "I’m Sanghpal, a second-year AI & Data Science student from Chhatrapati Sambhajinagar. I build web apps and small tools for students and small teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://sanghpal-portfolio.vercel.app",
  location: "CHH. SAMBHAJINAGAR / INDIA",
  locationCity: "Chhatrapati Sambhajinagar",
  coordinates: "19.8762° N, 75.3433° E",
  tagline: "I build tools for everyday college life.",
  bio: "I’m Sanghpal, a second-year AI & Data Science student at JNEC. I started Clarity Desk because my timetable was in a photo and deadlines were buried in WhatsApp.",
  nowStatus: "Currently building Clarity Desk and Sweep.",
  nowBio: "I’m also learning more about AI-assisted development, workflow automation, web apps, and product design.",
  version: "1.1.0",
  contactEmail: "sanghapal2006@gmail.com",
  socials: [
    { name: "GitHub", url: "https://github.com/SanghpalBhakte" },
    { name: "Behance", url: "https://www.behance.net/SonuGames" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/sanghpal-bhakte-054b91367/" },
    { name: "WhatsApp", url: "https://wa.me/917219000357" },
    { name: "Email", url: "mailto:sanghapal2006@gmail.com" },
  ],
};

// Clarity Desk's Today screen with sample data. Shown in the hero and on the case study.
export const clarityTodayShot = {
  src: "/projects/clarity-desk/today.webp",
  width: 780,
  height: 1690,
} as const;

// The case study's step screens (scan review, send sheet, classmate) are all this size.
export const clarityStepSize = { width: 780, height: 1688 } as const;

// What a classmate sees after opening a timetable link. On the homepage card and the case study.
export const clarityClassmateShot = {
  src: "/projects/clarity-desk/classmate.webp",
  alt: "A classmate’s phone after opening a shared timetable link: Your class timetable, shared by a classmate, filtered for lab group C2, with nothing saved until they press Save",
  ...clarityStepSize,
} as const;

export const projects: Project[] = [
  {
    id: "clarity-desk",
    number: "01",
    kind: "Personal project / Student PWA",
    title: "Clarity\nDesk",
    description: "One place for a college week: today’s classes, what’s due, and attendance. Scan the class timetable once and send it to classmates as a link. Made for Indian students who are tired of jumping between apps.",
    note: "Previously called Campus OS.",
    status: "IN DEVELOPMENT /\nACTIVE TESTING",
    tags: ["Vanilla JavaScript", "Firebase", "PWA"],
    link: "https://claritydesk.web.app",
    linkText: "View live",
    repo: "https://github.com/SanghpalBhakte/Clarity-Desk",
    image: clarityClassmateShot.src,
    imageAlt: clarityClassmateShot.alt,
    imageWidth: clarityClassmateShot.width,
    imageHeight: clarityClassmateShot.height,
    imageCaption: "Sample data",
    caseStudy: "/work/clarity-desk",
  },
  {
    id: "scheme-matching",
    number: "02",
    kind: "College hackathon project",
    title: "Scheme\nSetu",
    description: "A web app that helps first-time and marginalised entrepreneurs find government schemes they may qualify for, and shows why each one matches. I led research and product. AI tools wrote most of the code.",
    status: "SMART INDIA HACKATHON /\nTEAM OF 6",
    tags: ["Research", "Product lead", "Rule-based matching"],
    link: "https://sih-ai-scheme-matcher-v2.vercel.app/",
    linkText: "View live",
    image: "/projects/scheme-setu.webp",
    imageAlt: "Scheme Setu’s results for a demo profile: a note that these are rule-based recommendations, not an official decision, then three matched schemes, each with the reasons it matched, such as targeting SC entrepreneurs or fitting the business stage",
    imageCaption: "Demo profile",
    caseStudy: "/work/scheme-setu",
  },
  {
    id: "sweep",
    number: "03",
    kind: "Personal project / Subscription tracker",
    title: "Sweep",
    description: "A simple way to keep track of subscriptions and regular payments in one place. I’m keeping it calm and easy to read.",
    status: "IN DEVELOPMENT /\nACTIVE REDESIGN",
    tags: ["Product design", "Dashboard UX"],
    link: "https://sweep-subs.vercel.app/",
    linkText: "View live",
    image: "/projects/sweep.webp",
    imageAlt: "Sweep’s Overview with sample data: ₹396 a month across three subscriptions, a 30-day renewal timeline, and Spotify and a YouTube trial due this week",
    imageWidth: 880,
    imageHeight: 949,
    imageCaption: "Sample data",
  },
  {
    id: "janai-tours",
    number: "04",
    kind: "Family business work / Website",
    title: "Janai Tours\n& Travels",
    description: "A website for my family’s travel agency, made on Wix with help from AI tools. I also set up the Google Maps listing, basic SEO and the enquiry flow: customers call, message on WhatsApp or fill in a short form, and the agency phones back with a plan and a price. The site is in English and Marathi. It is small work for family, not a client project.",
    status: "LIVE",
    tags: ["Wix", "SEO", "Google Maps"],
    link: "https://www.janaitoursandtravels.com/",
    linkText: "View live",
    image: "/projects/janai-tours.webp",
    imageAlt: "Janai Tours & Travels home page, in English and Marathi",
  },
];

export const notes: NoteItem[] = [
  {
    number: "01",
    title: "Look closely first",
    description: "I start by noticing where something gets confusing or repetitive before deciding what to make.",
  },
  {
    number: "02",
    title: "Keep it simple",
    description: "A clear layout and good defaults matter more to me than adding extra features.",
  },
  {
    number: "03",
    title: "Learn by doing",
    description: "I build something, use it, notice what feels off and fix it. Then I do that again.",
  },
  {
    number: "04",
    title: "Use AI, stay in charge",
    description: "AI tools speed up my coding. What to build, what to change and whether it works stay my calls.",
  },
];

// Covers live in /public/design and come from `npm run covers` (scripts/fetch-covers.mjs).
// Years are the "Published" date on each Behance gallery. Captions only say what the cover shows.
export const visualWorks: VisualWorkItem[] = [
  {
    id: "campus-work",
    title: "IEEE Student Branch, JNEC",
    url: "https://www.behance.net/gallery/257518891/Campus-Design-Work-IEEE-and-T-P-Cell-JNEC",
    image: "/design/campus-work.webp",
    width: 1195,
    height: 1525,
    year: "2026",
    caption: "IEEE Day orientation poster I designed for the JNEC IEEE Student Branch. The gallery also has my posters for the T&P Cell.",
  },
  {
    id: "esummit",
    title: "E-Summit 2026, JNEC",
    url: "https://www.behance.net/gallery/252873023/E-Summit-JNEC-Social-Media-Graphic-Design-Showcase",
    image: "/design/esummit.webp",
    width: 1500,
    height: 2000,
    year: "2026",
    caption: "Guest speaker poster from the social media graphics I designed for E-Summit 2026.",
  },
];

// Older design work, kept as links in the Archive.
export const archiveDesign: ArchiveDesign[] = [
  {
    id: "valorant",
    title: "Valorant thumbnails",
    url: "https://www.behance.net/gallery/119930005/Valorant-Thumbnails",
    image: "/design/valorant.webp",
    year: "2021",
  },
  {
    id: "irl",
    title: "IRL thumbnails",
    url: "https://www.behance.net/gallery/112701177/IRL-Thumbnails",
    image: "/design/irl.webp",
    year: "2021",
  },
  {
    id: "fortnite",
    title: "Fortnite thumbnails",
    url: "https://www.behance.net/gallery/110221073/Fortnite-Thumbnails",
    image: "/design/fortnite.webp",
    year: "2020",
  },
];

export const toolGroups: ToolGroup[] = [
  {
    category: "Development and technology",
    items: "HTML · CSS · JavaScript · Firebase · Next.js · Vercel · GitHub · Wix",
  },
  {
    category: "Product and project work",
    items: "Product research · Scoping versions · Testing · AI coding tools · Notion",
  },
  {
    category: "Design",
    items: "Photoshop · Canva",
  },
];

export const archives: ArchiveLink[] = [
  {
    title: "Portfolio / Vercel",
    platform: "Vercel",
    url: "https://sanghpalport.vercel.app/",
  },
  {
    title: "Portfolio / Netlify",
    platform: "Netlify",
    url: "https://sanghpalportfolio.netlify.app/",
  },
];
