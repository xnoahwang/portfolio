/** Project cards. One record is the only copy for the card and related UI. */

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
    eyebrow: "Capstone · Client: SAIT GBTAC · CAD $2,400 ISPF grant · Team of 4 · 2025–2026",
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
        "Won a **CAD $2,400 SAIT Innovative Student Project Fund (ISPF) grant** in a competitive round. At delivery, GBTAC staff called us a **\u201cdream team.\u201d**",
      ),
    ],
    stack: ["React", "Material-UI", "Chart.js", "Node.js/Express", "REST API", "SQL Server", "Google Gemini", "RBAC", "Jest/Supertest"],
    links: [],
    video: {
      src: "/vids/ecosphere.mp4",
      transcript:
        "At GBTAC, only staff who knew SQL could reach seven years of building data, so everyone else had to ask and wait. I built dashboards for each module, then the AI Analyst, so anyone with permission can look things up or ask in plain English, even comparing water against electricity. Gemini sees only the schema and returns a query; EcoSphere runs it locally, so the data never leaves their servers. We also won a CAD $2,400 SAIT Innovative Student Project Fund grant.",
    },
  },
  {
    id: "cursor-prime",
    eyebrow: "Open source · Solo · 2026",
    title: "cursor-prime",
    tagline:
      "Most AI coding agents start by changing files. This one starts with a plan: the agent writes what it will do, waits for a literal GO, then proves the work with a Delta Report. One install and one User Rules paste, and every project follows it.",
    role: "Solo author of a global Cursor settings package. Andrej Karpathy’s LLM coding guidance was the starting point; I then screened and fused ideas from other coding skills, keeping only what earned a place, and bundled that as Plan Gate, slash commands, a Windows installer, and a one-time User Rules paste",
    situation: s(
      "AI coding agents often **open the files first**. They edit before the direction is agreed, drift into adjacent refactors, and report **“done” with no test or build output to check**. By the time you see the wrong turn, the credits are already spent, and you are left reading every diff to find out what changed.",
    ),
    task: s(
      "Give every project on the machine the same plan-first, prove-your-work discipline, after one install and one User Rules paste, not a setup step in each repo.",
    ),
    actions: [
      s(
        "**Plan Gate.** On a non-trivial task the agent writes a plan and waits for a literal GO before it changes any code, so a wrong direction is caught before tokens go into the wrong implementation.",
      ),
      s(
        "**Delta Report.** Each of those tasks ends with the files changed, anything done off-plan, and the exact verify output, so drift shows up without reading every diff.",
      ),
      s(
        "**A capped fix-and-retry loop.** After GO, the agent fixes and re-runs a hard verifier — a test, a lint, or a build — and stops at a cap (default 8), so a failing check cannot burn credits in a silent retry spiral. `/plan`, `/verify`, and `/loop` are there when you want to force the gate, audit the work, or run that loop on demand.",
      ),
      s(
        "**Started from Karpathy, then screened and fused.** Andrej Karpathy’s LLM coding guidance was the starting point: surgical changes, simplicity first, and verifiable goals. I then tested ideas from other skills and kept only what fit: from obra/superpowers, an optional design check, workflow-scale task breakdown, and `/debug`; from mattpocock/skills, optional `/grill` and shared context; from ponytail, the least-new-code ladder only, not its hooks or commands; and from Cloudflare, a security-audit skill that installs when missing and runs only when asked. The rest was left out.",
      ),
      s(
        "**One install, one paste.** `install.ps1` places the global slash commands and copies the rules to the clipboard. Cursor has no file API for User Rules, so a one-time paste under Customize → Rules → User is still required; after that, every project follows them. `uninstall.ps1` removes only what the manifest recorded.",
      ),
    ],
    hardPart: {
      problem: s(
        "Cursor has **no reliable global rules file** — a known limitation — so rules saved in one folder are not guaranteed to load in the next project.",
      ),
      options: s(
        "Copy the same rules into every repo, or write a global rules file and hope each Cursor version picks it up.",
      ),
      choice: s(
        "Neither on its own. The reliable path is a **one-time User Rules paste**: Cursor has no file API for that, so the installer copies the text to the clipboard and still asks you to paste. Global slash commands, which do load reliably, are installed by the script, and a global rules file is written only as a best effort. **Install alone does not turn the rules on.**",
      ),
    },
    results: [
      s(
        "**One setup for the whole machine.** Run `install.ps1`, paste User Rules once, and every project — including new ones — follows the same Plan Gate. `uninstall.ps1` removes only what the manifest recorded.",
      ),
      s(
        "**I use it on real work.** Calgary School Map was built under it, and I used it in a timed technical assessment.",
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
        "Most AI coding agents start by changing files. This one starts with a plan: the agent writes what it will do, waits for a literal GO, then ends with a Delta Report of what changed and how it was checked. cursor-prime is a global Cursor settings package, starting from Karpathy’s coding guidance and then screening and fusing ideas from other skills. Run the Windows installer, paste User Rules once, and every project follows that discipline. Slash commands include /plan, /verify, and /loop, with a fix-and-retry cap so a failed verify cannot run forever.",
    },
  },
  {
    id: "sharkroom",
    eyebrow: "Hackathon · 1st of 38 teams · CAD $500 prize · Team of 2 · May 2026",
    title: "SharkRoom",
    tagline:
      "Upload a pitch and rehearse the room. AI judges modeled on Shark Tank personalities watch the video and answer in their own voice — Mark Cuban with the notes he is known for, Barbara Corcoran with hers — so you can see what failed to land and adjust.",
    role: "Back end and AI pipeline on a team of two: Gemini integration, the judge and Q&A flow, MediaPipe eye-contact tracking, fact-checking, and token tracking. This card lists the parts I built.",
    situation: s(
      "Founders rehearse with friends who are too kind, or with chatbots that agree with them. **They never get the room** — the different voices, the pointed notes, the chance to see what failed to land and try again before it matters.",
    ),
    task: s(
      "At the Cursor Community Hackathon at SAIT, build the back end and AI pipeline for a pitch practice tool whose judges watch the video and advise in character.",
    ),
    actions: [
      s(
        "**Upload, then Gemini watches.** Pitch videos go to Google Gemini for the words, the delivery, and who the product is for. Optional competition rules or a judging PDF can be attached so the panel scores against those standards.",
      ),
      s(
        "**Face the panel.** A session has five roles, and every named persona in a role weighs in: Investor (Mark Cuban, Barbara Corcoran, Kevin O’Leary), CFO (Kevin O’Leary, Warren Buffett), and Presentation Coach (Vinh Giang, Simon Sinek). A CTO panel (Jensen Huang, Elon Musk, Linus Torvalds) joins only when the pitch is for a tech product. The End User is inferred from the video and grounded in forums and reviews. Each persona scores and advises in character. Progress streams to the browser over Server-Sent Events.",
      ),
      s(
        "**Then pitch again.** After the verdict, **New pitch** clears the session so you can upload a revised video and face the panel with those notes in mind.",
      ),
      s(
        "**Answer on camera.** A judge asks about something left open. The user records a short answer, capped at 30 seconds. The Presentation Coach tracks eye contact in real time with MediaPipe FaceLandmarker, and the judge checks whether the question was actually answered.",
      ),
      s(
        "**Fact-check, in the same session.** Verifiable numbers and market claims are checked against live Google Search, and the judges are told which claims held up.",
      ),
    ],
    hardPart: {
      problem: s(
        "A live demo depends on a model that can return **JSON wrapped in code fences** and **burn through tokens** with no warning.",
      ),
      options: s(
        "Trust JSON.parse and leave usage uncapped, or harden the boundary around the model.",
      ),
      choice: s(
        "Harden it. I strip markdown fences before parsing, validate outputs with Zod, and added token tracking with an editable cap that is stored in sessionStorage and **blocks new calls once the cap is reached**.",
      ),
    },
    results: [
      s("**1st place of 38 teams**, Cursor Community Hackathon at SAIT, May 2026, with a **CAD $500 prize**."),
      s(
        "A founder can rehearse a pitch in front of a Shark-style panel, take Q&A on camera, start a new pitch after the notes, and — in the same session — see which cited numbers held up.",
      ),
      s(
        "The public repo does not ship a Gemini API key; live use needs your own key from Google AI Studio.",
      ),
    ],
    stack: ["Next.js 16", "Google Gemini", "Google Search grounding", "MediaPipe FaceLandmarker", "Tailwind", "shadcn/ui", "Zod"],
    links: [{ label: "GitHub", href: "https://github.com/xnoahwang/SharkRoom" }],
    video: {
      src: "/vids/sharkroom.mp4",
      transcript:
        "SharkRoom is a pitch practice tool. Upload a video and face a panel of AI judges modeled on Shark Tank personalities. They watch the pitch and answer in their own voice, so you can see what failed to land and try again. After the verdict you can take their questions on camera, with eye-contact tracking for the Presentation Coach. The same session can also fact-check the numbers you cite. I built the back end and the AI pipeline. We placed first of 38 teams at the Cursor Community Hackathon at SAIT and won a CAD $500 prize. The repo does not ship a Gemini key; live use needs your own, so the recording is the walkthrough.",
    },
  },
  {
    id: "redteam",
    eyebrow: "Hackathon · 3rd place · CAD $1,000 prize · Team of 3 · March 2026",
    title: "Voice-Enabled C2 System",
    tagline:
      "One operator, one sentence, two drones — and a friend-or-foe check before anything moves. Built at the Red Team DefTech Hackathon.",
    role: "Command screen, voice pipeline, command parser, IFF safety check, encrypted log, and pymavlink controller, on a team of three. This card lists the parts I built.",
    situation: s(
      "At the Red Team DefTech Hackathon in Calgary, the brief was a battlefield C2 problem: one operator has to command simulated drones by voice, under time pressure, without hitting friendly forces. Organizers provided an ArduPilot SITL and Gazebo environment and pymavlink connection examples. The command system itself was ours to build.",
    ),
    task: s(
      "Let a single operator command **two drones by voice**, quickly, and stop an unsafe command before it moves a vehicle.",
    ),
    actions: [
      s(
        "**Voice in the browser.** The Web Speech API, with a wake word, multi-part commands, and a confirmation step, so speech becomes text in the browser — no model to load on our side, and no extra round-trip through our back end.",
      ),
      s(
        "**Make messy speech usable.** A NameResolver, synonym and phonetic fixes, and a compound-command parser that splits one sentence into per-drone tasks, so “Alpha go here, Bravo go there” can be one command.",
      ),
      s(
        "**Friend or foe, before it flies.** An IFF check blocks engagement on friendly entities and requires confirmation for unknown or hostile ones, so a misheard name cannot become a move.",
      ),
      s(
        "**The command screen.** A React/TypeScript UI with a map, 3D GPS status, live feedback, and a command log, so the operator can see what was heard, what was parsed, and what each drone is doing.",
      ),
      s(
        "**From parse to the sim.** I wrote a pymavlink controller and wired it to the organizers’ SITL, including a second (Bravo) drone, so a parsed command actually flies.",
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
        "Speed. A high-end recognizer would hear more accurately, but in this scenario a slow command costs more than a misheard one. I used the browser’s built-in Web Speech API: **no model to load, no extra round-trip through our back end**, and live partial results drive the wake word and the command countdown. The synonym library and phonetic fixes cover the lower accuracy, and the IFF check still runs before anything moves.",
      ),
    },
    results: [
      s(
        "Ours was the **only demo where one voice command sent two drones on different tasks at the same time**.",
      ),
      s("**3rd place**, with a **CAD $1,000 prize**."),
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "Web Speech API", "pymavlink", "SQLite"],
    links: [{ label: "GitHub", href: "https://github.com/felix101930/Kinetic_RedTeamHack/tree/xw" }],
    video: {
      src: "/vids/redteam.mp4",
      transcript:
        "At the Red Team DefTech Hackathon, one operator commands two simulated drones by voice. The use case was a battlefield with unreliable networks, where every second matters, so I used the browser’s built-in speech recognition for the fastest response over a more accurate but slower service, and covered the accuracy gap with a synonym library and phonetic fixes. A parser splits one sentence into tasks for each drone, and a friend-or-foe check runs before anything moves. I also wrote the pymavlink controller that sends those commands to the organizers’ simulation. Ours was the only demo where one voice command sent two drones on different tasks at the same time. We placed third and won a CAD $1,000 prize.",
    },
  },
];
