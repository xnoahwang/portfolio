/** Project cards. One record is the only copy for the card, the drawer, and the transcript. */

import type { Segment } from "./profile";

export type Project = {
  id: string;
  eyebrow: string;
  title: string;
  problem: Segment[];
  approach: Segment[];
  stack: string[];
  result: Segment[];
  links: { label: string; href: string }[];
  video: { src: string; transcript: string };
  screenshots: { src: string; alt: string }[];
  code?: string;
};

export const projects: Project[] = [
  {
    id: "school-maps",
    eyebrow: "Personal · Solo · 2026",
    title: "Calgary School Map",
    problem: [
      { text: "Newcomer families pick a Calgary community " },
      { text: "without a single view of school results", strong: true },
      { text: "." },
    ],
    approach: [
      { text: "One page ranks " },
      { text: "400+ schools", strong: true },
      { text: " and draws attendance zones on a Leaflet map, loaded only when asked." },
    ],
    stack: ["Python", "JavaScript", "Leaflet"],
    result: [
      { text: "223 communities", strong: true },
      { text: ", PAT and diploma rankings, UI in 6 languages. A failed fetch keeps the last good file. Missing data is never stored as zero." },
    ],
    links: [
      { label: "Live", href: "https://school-maps-beta.vercel.app" },
      { label: "GitHub", href: "https://github.com/xnoahwang/school-maps" },
    ],
    video: {
      src: "/vids/school-maps.mp4",
      transcript:
        "Newcomer families pick a Calgary community without a single view of school results. One page ranks 400+ schools and draws attendance zones on a Leaflet map. The pipeline joins Open Calgary and Alberta Education data. 223 communities, PAT and diploma rankings, UI in 6 languages. A failed fetch keeps the last good file.",
    },
    screenshots: [],
  },
  {
    id: "ecosphere",
    eyebrow: "Capstone · Team of 4 · 2025–2026",
    title: "EcoSphere",
    problem: [
      { text: "GBTAC had " },
      { text: "7+ years of building energy data", strong: true },
      { text: " spread across 900+ tables and could not monitor it cleanly." },
    ],
    approach: [
      { text: "As Key Developer & Technical Architect, I narrowed the database to the " },
      { text: "29 tables in use", strong: true },
      { text: " and rebuilt the queries and the REST API around that set." },
    ],
    stack: ["React", "Node.js", "SQL Server", "Gemini"],
    result: [
      { text: "Queries became about " },
      { text: "10x faster", strong: true },
      { text: ". Forecasts use only days that have all 96 quarter-hour readings." },
    ],
    links: [],
    video: {
      src: "/vids/ecosphere.mp4",
      transcript:
        "GBTAC needed to monitor energy, water, and carbon across seven years of building data. I narrowed 900+ tables to the 29 in use, then upgraded SQL Server and rewrote the queries. Queries became about 10x faster. There is no public live link on this page.",
    },
    screenshots: [
      { src: "/images/ecosphere-1.jpg", alt: "EcoSphere energy chart" },
      { src: "/images/ecosphere-2.jpg", alt: "EcoSphere data check" },
    ],
  },
  {
    id: "cursor-prime",
    eyebrow: "Open source · Solo · 2026",
    title: "cursor-prime",
    problem: [
      { text: "AI coding sessions changed files " },
      { text: "before the plan was written down", strong: true },
      { text: "." },
    ],
    approach: [
      { text: "A global rules package. " },
      { text: "Plan Gate", strong: true },
      { text: " requires a written plan before edits. A Delta Report closes each task." },
    ],
    stack: ["PowerShell", "Markdown"],
    result: [
      { text: "One script installs or removes the package " },
      { text: "for every project", strong: true },
      { text: "." },
    ],
    links: [{ label: "GitHub", href: "https://github.com/xnoahwang/cursor-prime" }],
    code: "Plan Gate\nWrite the plan.\nWait for GO.\nThen change only the listed files.",
    video: {
      src: "/vids/cursor-prime.mp4",
      transcript:
        "AI coding sessions were changing files before a plan existed. cursor-prime is a global rules package. Plan Gate stops edits until the plan is written. A Delta Report lists what changed and how it was checked. One script installs or removes it for every project.",
    },
    screenshots: [],
  },
  {
    id: "sharkroom",
    eyebrow: "Hackathon · 1st of 38 teams · 2026",
    title: "SharkRoom",
    problem: [
      { text: "Founders practice a pitch " },
      { text: "with no fact-check", strong: true },
      { text: "." },
    ],
    approach: [
      { text: "Pitch video goes to Gemini. Five judges stream scores over server-sent events. The public demo needs a Gemini key, so " },
      { text: "this page uses the walkthrough video", strong: true },
      { text: "." },
    ],
    stack: ["Next.js", "TypeScript", "Gemini"],
    result: [
      { text: "1st place", strong: true },
      { text: " of 38 teams, Cursor Community Hackathon Calgary." },
    ],
    links: [{ label: "GitHub", href: "https://github.com/xnoahwang/SharkRoom" }],
    video: {
      src: "/vids/sharkroom.mp4",
      transcript:
        "SharkRoom helps founders practice a pitch in front of AI judges that fact-check claims. I built the AI features and the back end. Judges stream scores to the browser. The team placed first of 38. The live demo needs a Gemini API key, so the recording is the walkthrough.",
    },
    screenshots: [],
  },
];
