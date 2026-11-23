/** Copy for the one-page portfolio: profile, About, education, and contact links. */

export type Segment = { text: string; strong?: boolean; code?: boolean };

export const profile = {
  name: "Xujun (Noah) Wang",
  role: "Junior software developer",
  location: "Calgary, AB, Canada",
  permit: "Open work permit · No sponsorship required",
  about: {
    lead: [
      { text: "Hello and welcome! I’m Noah, a junior software developer in Calgary. I build " },
      { text: "full-stack web apps", strong: true },
      {
        text: " with React/TypeScript, Node.js, Python, and SQL Server, and I ship AI features with checks around them.",
      },
    ] as Segment[],
    proof: [
      {
        label: "Real client",
        text: [
          {
            text: "Key developer and technical architect on EcoSphere for SAIT’s Green Building Technology Access Centre: 7+ years of building data, queries about ",
          },
          { text: "10x faster", strong: true },
          { text: ", and a client team that called us a \u201cdream team.\u201d" },
        ],
      },
      {
        label: "Hackathons",
        text: [
          { text: "1st of 38 teams", strong: true },
          { text: " at the Cursor Community Hackathon Calgary, and " },
          { text: "3rd place", strong: true },
          { text: " with a CAD $1,000 prize at the Red Team DefTech Hackathon." },
        ],
      },
    ] as { label: string; text: Segment[] }[],
    seeking: "Looking for junior full-stack, software developer, or QA roles in Canada.",
    status: ["Open work permit", "No sponsorship required", "Open to relocation"],
  },
  email: "xnoahwang@outlook.com",
  linkedin: "https://www.linkedin.com/in/xnoahwang",
  github: "https://github.com/xnoahwang",
  resumePdf: "/Xujun_Noah_Wang_master_v4.pdf",
  education: {
    school: "Southern Alberta Institute of Technology (SAIT)",
    credential: "Software Development Diploma",
    dates: "Sep 2024 – Apr 2026",
    gpa: "GPA 4.0/4.0",
  },
  languages: [
    { name: "Mandarin Chinese", level: "native" },
    { name: "English", level: "fluent" },
  ],
};
