/** Project cards. One record is the only copy for the card, the drawer, and the transcript. */

import type { Segment } from "./profile";
import { realTurn, type RealTurn } from "./realTurn";
import { s } from "./segments";

/** One step of a turn, as shown in the card's flow strip. */
export type FlowStep = { step: string; caption: string };

export type Project = {
  id: string;
  eyebrow: string;
  title: string;
  /** One line under the title: what it is. */
  tagline: string;
  role: string;
  situation: Segment[];
  task: Segment[];
  /** Each item is "what I did, and why". */
  actions: Segment[][];
  /** The problem-solving story: the problem, the options, and the choice with its reason. */
  hardPart: { problem: Segment[]; options: Segment[]; choice: Segment[] };
  results: Segment[][];
  stack: string[];
  links: { label: string; href: string }[];
  video: { src: string; transcript: string };
  /** Prompt to delta report at a glance, shown where a code sample would go. */
  flow?: FlowStep[];
  /** Opens the "See a real turn" drawer. */
  realTurn?: RealTurn;
};

export const projects: Project[] = [
  {
    id: "school-maps",
    eyebrow: "Personal project · Solo · 2026",
    title: "Calgary School Map",
    tagline:
      "Most school finders start from an address. This one starts from the school: parents who put education first pick a strong school, then choose a community in its area to rent or buy. Live in six languages.",
    role: "Solo developer, end to end, in Cursor with Grok 4.7 as the coding agent: data pipeline, ranking logic, map, and UI",
    situation: s(
      "Newcomer parents who put education first don’t ask **“which school is near this house?”** They ask **“which school is best, and where should we live to get in?”** Tools like CBE School Finder start from an address, so working backward from the school meant stitching together exam results, attendance zones, and community facts from **separate government files and PDFs**.",
    ),
    task: s(
      "Build one page that starts from the school, ranks it on the exam it actually writes, and then shows the communities in its area, using only data a parent can trust.",
    ),
    actions: [
      s(
        "**Ranked on the right test.** Three lists: elementary and junior high by Alberta PAT (Grades 6 and 9), high school by diploma exam, so a high school is never scored on a test it doesn’t write.",
      ),
      s(
        "**School first, then the area.** I matched each CBE school to its attendance and walk zones from CBE School Finder data, then joined every community inside to its 2026 assessed values and its calgary.ca community profile (2021 census). A school with no published CBE zone outlines the community it sits in and says so, instead of guessing a zone.",
      ),
      s(
        "**Python data pipeline.** Joins Open Calgary and Alberta Education data into prebuilt JSON/GeoJSON, parses community-profile PDFs, and reads CBE survey tables with OCR, so opening the page does not call a city or province API.",
      ),
      s(
        "**Safe weekly refresh.** A failed fetch keeps the last good file (CBE directory, Alberta contacts, and CBE zones). Every change passes pytest, Node ranking tests, and a data-verify script locally before it ships to Vercel; GitHub Actions reruns them on every push to main.",
      ),
      s(
        "**Smooth zoom.** Leaflet’s default wheel zoom reset the view on every notch and flashed the basemap. I wrote a wheel handler with zoomSnap 0 for fractional levels, kept the zoom centered on the cursor, and committed the new level about 280 ms after the wheel went quiet, then saved the behavior as the project rule map-zoom.mdc.",
      ),
    ],
    hardPart: {
      problem: s(
        "Public data is messy: school names don’t match across files, and OCR misreads survey tables. **A list that looks complete can be quietly wrong.**",
      ),
      options: s(
        "Fill the gaps with zeros or fuzzy guesses so every school gets a rank, or show the gap.",
      ),
      choice: s(
        "Show the gap. A school links to its PAT result only by board and normalized name (**372 of 423 matched**); the rest say \u201cno data\u201d and sit unranked at the bottom. An OCR cell is kept only if it validates as a clean percentage, and a second read recovers cells that were mislabeled. **Missing data is never stored as zero.**",
      ),
    },
    results: [
      s(
        "**Answers the question parents actually ask.** Pick a school, see how it ranks, and for CBE schools open its attendance and walk zones with every community inside, each with 2026 home values and 2021 census facts such as income, rent, and languages spoken at home. For other schools, the map shows the community the school sits in.",
      ),
      s(
        "**Every school a parent might consider.** 474 Calgary schools across CBE, Catholic, charter, francophone, other public, and private: 386 elementary, 203 junior high, and 114 high school listings. Ranked on Grade 6 and 9 PAT and diploma exams, refreshed weekly, and a missing result says “no data”, never zero.",
      ),
      s(
        "**Shaped by real parents.** After I shared it on LinkedIn, a parent wrote that finding a school and neighborhood for his son had meant checking several websites, and asked for high schools. High school rankings by diploma exam are now live.",
      ),
      s(
        "**For families from anywhere.** **Live** in English, French, Simplified and Traditional Chinese, Japanese, and Korean, so a parent who just landed can use it in their own language.",
      ),
    ],
    stack: ["Python", "JavaScript", "Leaflet", "pytest", "GitHub Actions", "Vercel"],
    links: [
      { label: "Live", href: "https://school-maps-beta.vercel.app" },
      { label: "GitHub", href: "https://github.com/xnoahwang/school-maps" },
    ],
    video: {
      src: "/vids/school-maps.mp4",
      transcript:
        "Most school finders start from an address. This one starts from the school: parents who put education first pick a strong school, then choose a community inside its attendance zone to rent or buy. One page ranks schools on the exam they actually write — PAT for elementary and junior high, the diploma exam for high school — then » opens the communities in that school’s attendance zone, with 2026 assessed values and calgary.ca community-profile data. The lists cover 386 elementary, 203 junior high, and 114 high schools across 223 communities, with 78 of 114 high schools showing a published diploma result. The UI is in six languages. Every change is tested locally before it ships to Vercel.",
    },
  },
  {
    id: "ecosphere",
    eyebrow: "Capstone · Client: SAIT GBTAC · Team of 4 · 2025–2026",
    title: "EcoSphere",
    tagline:
      "At GBTAC, only the people who could write SQL could reach seven years of building data, so everyone else waited in line. EcoSphere turns it into interactive data visualization dashboards anyone with permission can use, plus an AI analyst that answers plain-English questions with charts.",
    role: "Key Developer & Technical Architect: core dashboards, front end, role-based access, the AI Analyst, 4-tier forecasting, and on-premises deployment to the client’s internal servers",
    situation: s(
      "SAIT’s Green Building Technology Access Centre (GBTAC) had **7+ years** of electricity, water, thermal, and natural gas readings in a **900+ table** SQL Server database, and no data visualization. **Only staff who knew SQL could get at it.** Anyone else who wanted to see something had to ask one of them to write the query, and wait.",
    ),
    task: s(
      "Let anyone in the building with the right permissions find answers on their own, without SQL, on the systems GBTAC already runs.",
    ),
    actions: [
      s(
        "**Dashboards instead of SQL.** I built the React front end and the core data visualization dashboards (Chart.js) for electricity, water, thermal, natural gas, and carbon footprint, so staff pick what to look at, such as a whole floor’s temperature sensors, electricity by phase or by equipment, or the hot water or rainwater system, then a date range, and get an interactive time-series chart, with no query to write.",
      ),
      s(
        "**Then a step further: the AI Analyst.** Once the dashboards were live, we found their limit: each one shows only its own kind of data, so nobody could put **water next to electricity**, or temperature next to power. The standard dashboards cover everyday lookups, so I built the AI Analyst for deeper analysis and cross-module comparison: natural-language-to-SQL with an LLM, open to anyone with permission, turning one plain-English question into a custom or dual-axis chart.",
      ),
      s(
        "**The AI never sees the data.** The database is far too large and must stay on-site, so I send Google Gemini only the database schema (table names and structure) and the question, and Gemini returns a SQL query and a chart spec as JSON. EcoSphere runs the query locally and draws the chart, and the schema the model sees is limited to the modules the user is allowed to access.",
      ),
      s(
        "**Cut 900+ tables to 29.** With GBTAC staff, I narrowed the database to the **29 tables actually in use**, migrated the cleaned data into SQL Server with row counts checked against the source, indexed the time and sensor columns for query performance, and moved to SQL Server 2025, with a rollback script for every index change.",
      ),
      s(
        "**Forecasts that know how much data they have.** Sensors go quiet for days, so I built a **4-tier time-series forecast** that picks the best method the data supports: Holt-Winters with two years of data at 70%+ completeness, then a seasonal weighted model, then a trend line, then a 7-day moving average. Each forecast shows its confidence and a warning when it falls back, and with too little data it says so instead of guessing.",
      ),
      s(
        "**A secure, layered API.** I built a Node.js/Express REST API with input validation, caching, rate limiting, and role-based access control (RBAC), and wrote Jest/Supertest security tests for it.",
      ),
      s(
        "**Ran the team’s Git workflow.** Four Agile sprints in Jira. I set up the feature-branch and pull-request workflow and did code review for the team.",
      ),
    ],
    hardPart: {
      problem: s(
        "We built on current versions, but **GBTAC runs SQL Server 2014**, and its IT security **blocked esbuild.exe**, which our Vite dev server needs to start. The app had to run on their machine, not ours.",
      ),
      options: s(
        "Ask the client to upgrade its server and relax its security policy, or change our app to fit the environment it already has.",
      ),
      choice: s(
        "Fit the client. I made the database layer compatible with SQL Server 2014 by dropping connection flags that only newer ODBC drivers accept, and switched the launcher to serve a **prebuilt bundle** committed to the repo, so nothing has to compile on their machine.",
      ),
    },
    results: [
      s(
        "**No more waiting on the SQL person.** Anyone in the building with permission can look up their own data in a few clicks, or ask the AI Analyst in one plain-English sentence.",
      ),
      s(
        "**Deeper analysis for advanced users.** For the first time, they can compare data types on one chart, such as water against electricity.",
      ),
      s(
        "**Deployed on-premises,** as an internal system on GBTAC’s own servers rather than a hosted SaaS, and handed over with a user manual, API docs, and a troubleshooting guide. Date-range queries got about **10x faster** after the index and upgrade work.",
      ),
      s(
        "Won a **$2,400 SAIT Innovative Student Project Fund (ISPF) grant** in a competitive round. At delivery, GBTAC staff called us a **\u201cdream team.\u201d**",
      ),
    ],
    stack: ["React", "Material-UI", "Chart.js", "Node.js/Express", "REST API", "SQL Server", "Google Gemini", "RBAC", "Jest/Supertest"],
    links: [],
    video: {
      src: "/vids/ecosphere.mp4",
      transcript:
        "At GBTAC, only staff who knew SQL could reach seven years of building data, so everyone else had to ask and wait. I built dashboards for each module, then the AI Analyst, so anyone with permission can look things up or ask in plain English, even comparing water against electricity. Gemini sees only the schema and returns a query; EcoSphere runs it locally, so the data never leaves their servers.",
    },
  },
  {
    id: "cursor-prime",
    eyebrow: "Open source · Solo · 2026",
    title: "cursor-prime",
    tagline:
      "A machine-wide rules package that makes AI coding agents plan first and prove their work.",
    role: "Solo author",
    situation: s(
      "AI coding agents would start editing before the direction was agreed, drift outside the task, and report \u201cdone\u201d **without proof**, which wasted credits and review time.",
    ),
    task: s("Give every project on my machine the same discipline, with no per-project setup."),
    actions: [
      s(
        "**Plan Gate.** On non-trivial tasks the agent writes a plan and waits for my GO before it changes code.",
      ),
      s(
        "**Delta Report.** Each task ends with the files changed, anything done off-plan, and the verify output, so drift shows up without reading every diff.",
      ),
      s(
        "**Bounded retries.** After GO, a fix-and-retry loop runs against a hard verifier (test, lint, or build) and stops at an iteration cap.",
      ),
      s(
        "**Safe install.** Slash commands (/plan, /delta, /verify, /debug, /handoff), an optional hook that blocks destructive commands, and scripts that back up existing files, record a manifest, and uninstall only what they added.",
      ),
    ],
    hardPart: {
      problem: s(
        "Cursor has **no reliable global rules file**, so rules saved in one place are not guaranteed to load in every project.",
      ),
      options: s(
        "Copy the rules into each project, or rely on the global rules file and hope it loads.",
      ),
      choice: s(
        "Layer it. A one-time User Rules paste carries the core rules, global slash commands always load, and a global rules file is installed as a best effort. The README has a table showing which parts are reliable.",
      ),
    },
    results: [
      s("**One script** installs it for every project, and one removes it."),
      s(
        "I use it daily: Calgary School Map was built under it, and I used it in a timed technical assessment.",
      ),
    ],
    stack: ["PowerShell", "Markdown"],
    links: [{ label: "GitHub", href: "https://github.com/xnoahwang/cursor-prime" }],
    flow: [
      { step: "Prompt", caption: "Split the score into three sortable columns." },
      { step: "Plan", caption: "Goal, out of scope, done-when, files, verify." },
      { step: "Approval", caption: "\u201cgo. Build it first so the result can be seen.\u201d" },
      { step: "Delivered", caption: "Files changed, signature change, 10 tests passed." },
    ],
    realTurn,
    video: {
      src: "/vids/cursor-prime.mp4",
      transcript:
        "AI coding sessions were changing files before a plan existed. cursor-prime is a global rules package. Plan Gate stops edits until the plan is written. A Delta Report lists what changed and how it was checked. One script installs or removes it for every project.",
    },
  },
  {
    id: "sharkroom",
    eyebrow: "Hackathon · 1st of 38 teams · Team of 2 · 2026",
    title: "SharkRoom",
    tagline:
      "Upload a pitch video. AI judges fact-check your numbers, score you, then question you.",
    role: "Back end and AI features (team project; this card lists the parts I built)",
    situation: s(
      "Founders rehearse with friends who are too kind or chatbots that agree with them. **Nobody checks whether the market size they quote is real.**",
    ),
    task: s(
      "At the Cursor Community Hackathon Calgary, build the back end and AI pipeline for a pitch simulator whose judges know which claims held up.",
    ),
    actions: [
      s(
        "**Fact-check first.** Verifiable claims are checked with Google Search grounding before judging, so each judge scores knowing which facts survived.",
      ),
      s(
        "**Persona judges, streamed live.** Five judges drawn from nine personas run through the pipeline and stream progress to the browser over Server-Sent Events.",
      ),
      s(
        "**Q&A practice.** Each judge asks a follow-up, the user records a 30-second video answer, MediaPipe tracks eye contact in real time, and the judge checks whether the question was actually answered.",
      ),
      s(
        "**Video analysis.** Pitch videos go to Google Gemini for transcript, content, delivery, and body-language analysis.",
      ),
    ],
    hardPart: {
      problem: s(
        "A live demo depends on an AI model that sometimes returns **malformed JSON** and can burn through tokens fast.",
      ),
      options: s("Trust JSON.parse and the default limits, or harden the boundary with the model."),
      choice: s(
        "Harden it. I wrote a tolerant parser that handles code fences, single quotes, trailing commas, and unquoted keys, and added token tracking with an editable cap that survives a page refresh and blocks new calls once the cap is reached.",
      ),
    },
    results: [
      s(
        "**1st place of 38 teams** (126 participants), Cursor Community Hackathon Calgary at SAIT.",
      ),
    ],
    stack: ["Next.js", "TypeScript", "Google Gemini", "Server-Sent Events", "MediaPipe"],
    links: [{ label: "GitHub", href: "https://github.com/xnoahwang/SharkRoom" }],
    video: {
      src: "/vids/sharkroom.mp4",
      transcript:
        "SharkRoom helps founders practice a pitch in front of AI judges that fact-check claims. I built the AI features and the back end. Judges stream scores to the browser. The team placed first of 38. The live demo needs a Gemini API key, so the recording is the walkthrough.",
    },
  },
  {
    id: "redteam",
    eyebrow: "Hackathon · 3rd place · CAD $1,000 prize · 2026",
    title: "Voice-Enabled C2 System",
    tagline:
      "One operator commands several simulated drones by voice, with a friend-or-foe check before anything moves. Built at the Red Team DefTech Hackathon.",
    role: "UI, voice control, command parsing, drone controller, safety check, and encrypted log",
    situation: s(
      "At the Red Team DefTech Hackathon in Calgary, teams got a skeleton codebase on the day, with drones running in an ArduPilot SITL/Gazebo simulation over MAVLink.",
    ),
    task: s("Let a single operator command **multiple drones by voice**, quickly and safely."),
    actions: [
      s(
        "**Voice in the browser.** Web Speech API input with a wake word, multi-part commands, and an IFF confirmation step before a command runs.",
      ),
      s(
        "**Understanding messy speech.** A NameResolver with a 68-keyword synonym library and phonetic fixes, then a Python compound-command parser that splits one sentence into per-drone tasks, with a local LLM (Ollama) fallback for phrases the rules miss.",
      ),
      s(
        "**Safety you can test.** An IFF (Identification Friend or Foe) safety check covered by **12 unit tests**, and an AES-256-encrypted SQLite command log.",
      ),
      s(
        "**Command screen.** A React/TypeScript UI with a map, a 3D GPS status panel, live status messages, and a command log.",
      ),
      s(
        "**Drone control.** A pymavlink controller that sends the parsed commands to the simulated drones.",
      ),
    ],
    hardPart: {
      problem: s(
        "The use case was a battlefield, where networks are unreliable and **every second can be life or death**. Speech recognition sits in the middle of every command.",
      ),
      options: s(
        "Send the audio to an advanced AI or high-end recognition service for better accuracy, or use the speech recognition built into the browser for the fastest response.",
      ),
      choice: s(
        "Speed. We knew a high-end recognizer would hear more accurately, but in this scenario a slow command costs more than a misheard one. I used the browser’s built-in Web Speech API: **no model to load, no extra round-trip through our back end**, and live partial results drive the wake word and the command countdown. The synonym library and phonetic fixes cover the lower accuracy, and the IFF check still runs before anything moves.",
      ),
    },
    results: [
      s(
        "Ours was the **only demo where one voice command sent two drones on different tasks at the same time**.",
      ),
      s("**3rd place**, with a **CAD $1,000 prize**."),
    ],
    stack: ["React", "TypeScript", "Python", "Web Speech API", "pymavlink", "SQLite"],
    links: [{ label: "GitHub", href: "https://github.com/felix101930/Kinetic_RedTeamHack" }],
    video: {
      src: "/vids/redteam.mp4",
      transcript:
        "At the Red Team DefTech Hackathon, one operator commands several simulated drones by voice. The use case was a battlefield with unreliable networks, where every second matters, so we chose the browser’s built-in speech recognition for the fastest response over a more accurate but slower service, and covered the accuracy gap with a synonym library and phonetic fixes. A parser splits one sentence into tasks for each drone, and a friend-or-foe check runs before anything moves. Ours was the only demo where one voice command sent two drones on different tasks at the same time. We placed third and won a CAD $1,000 prize.",
    },
  },
];
