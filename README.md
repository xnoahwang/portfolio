# Portfolio

Static one-page site for Xujun (Noah) Wang, built with Next.js 15 (App Router, `output: "export"`). No backend, no forms.

Desktop is a split: a sticky left column (name, section links, contact icons) and a scrolling right column. Below 900px the section links become a sticky top bar. Color tokens, including the single accent, live in `app/globals.css`.

The page order is About, Education, then Projects. A collapsed project card shows the tagline and its action links (Live, GitHub, Demo video, See a real turn, when each exists). Show more / Show less reveals the STAR fields, hard part, and stack. The toggle is plain text, not a pill.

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

- Project cards (STAR fields, hard part, stack, and links): `content/projects.ts`. Wrap a phrase in `**` to bold it. Each project also has a `video.src` path and a `transcript` string; the transcript stays in that file for later use and is not shown on the page.
- Name, About, education, and contact links: `content/profile.ts`.
- Resume PDF: `public/Xujun_Noah_Wang_master_v4.pdf` (exported from the Word master; it includes the phone number).
- Diploma image: `assets/diploma.png` (imported at build time, so a missing file fails the build).

## Demo videos

A Demo video button appears only when the file at that project's `video.src` exists under `public/` (checked at build time). It opens a centered dialog, max width 1280px. Without the file, the button is hidden; there is no “coming soon” placeholder.

To add a video, put the file at the path below, then rebuild:

| Project                 | File                           |
| ----------------------- | ------------------------------ |
| Calgary School Map      | `public/vids/school-maps.mp4`  |
| EcoSphere               | `public/vids/ecosphere.mp4`    |
| cursor-prime            | `public/vids/cursor-prime.mp4` |
| SharkRoom               | `public/vids/sharkroom.mp4`    |
| Voice-Enabled C2 System | `public/vids/redteam.mp4`      |

The only video in the repo now is `public/vids/ecosphere.mp4`. “See a real turn” on the cursor-prime card is not a video; it still opens a right-edge drawer.

The Demo video button lives in `components/Walkthrough.tsx`; the dialog is `components/VideoModal.tsx`.

## Deploy

1. Copy `.env.example` to `.env.local` (or set the variable in the host) with `NEXT_PUBLIC_SITE_URL` set to the public origin. It is only used for the canonical URL, Open Graph, robots.txt, and the sitemap (read in `lib/site.ts`). `npm run build` stops with an error when it is missing, so a build never ships localhost URLs.
2. `npm run build`.
3. Upload `out/` to any static host (Vercel, Netlify, GitHub Pages, S3). On Vercel, the default Next.js preset works as is.

External links open in a new tab. Email is copied to the clipboard by the envelope icon; there is no mail link and no phone number on the page.
