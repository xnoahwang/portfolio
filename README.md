# Portfolio

Static one-page site for Xujun (Noah) Wang, built with Next.js 15 (App Router, `output: "export"`). No backend, no forms.

Desktop is a split: a sticky left column (name, section links, contact icons) and a scrolling right column. Below 900px the section links become a sticky top bar. Color tokens, including the single accent, live in `app/globals.css`.

## Scripts

| Command                                   | What it does                                  |
| ----------------------------------------- | --------------------------------------------- |
| `npm run dev`                             | Local dev server at http://localhost:3000     |
| `npm run build`                           | Static export to `out/`                       |
| `npm run lint`                            | ESLint (Next.js core-web-vitals + TypeScript) |
| `npm run typecheck`                       | `tsc --noEmit` (strict)                       |
| `npm run format` / `npm run format:check` | Prettier write / check                        |

Before a commit, run `npm run typecheck && npm run lint && npm run format:check && npm run build`.

## Content

- Project cards (STAR fields, hard part, links, walkthrough transcript): `content/projects.ts`. Wrap a phrase in `**` to bold it.
- Name, About, education, and contact links: `content/profile.ts`.
- Resume PDF: `public/Xujun_Noah_Wang_master_v4.pdf` (exported from the Word master; it includes the phone number).
- Diploma image: `assets/diploma.png` (imported at build time, so a missing file fails the build).

## Walkthrough videos

Every project card has a Walkthrough button that opens a panel from the right edge with the video and its transcript. Without a video file the panel shows "Walkthrough coming soon" above the transcript.

To add a video, put the file at the path in that project's `video.src`, then rebuild (the check runs at build time):

| Project                 | File                           |
| ----------------------- | ------------------------------ |
| Calgary School Map      | `public/vids/school-maps.mp4`  |
| EcoSphere               | `public/vids/ecosphere.mp4`    |
| cursor-prime            | `public/vids/cursor-prime.mp4` |
| SharkRoom               | `public/vids/sharkroom.mp4`    |
| Voice-Enabled C2 System | `public/vids/redteam.mp4`      |

## Deploy

1. Copy `.env.example` to `.env.local` (or set the variable in the host) with `NEXT_PUBLIC_SITE_URL` set to the public origin. It is only used for the canonical URL, Open Graph, robots.txt, and the sitemap (read in `lib/site.ts`). `npm run build` stops with an error when it is missing, so a build never ships localhost URLs.
2. `npm run build`.
3. Upload `out/` to any static host (Vercel, Netlify, GitHub Pages, S3). On Vercel, the default Next.js preset works as is.

External links open in a new tab. Email is copied to the clipboard by the envelope icon; there is no mail link and no phone number on the page.
