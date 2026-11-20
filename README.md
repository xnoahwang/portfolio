# Portfolio

Static one-page site for Xujun (Noah) Wang. Next.js, no backend, no forms.

Desktop is a split: a sticky left column (name and section links) and a scrolling right column. Color tokens, including the single accent, live in `app/globals.css`.

## Run

```text
cd portfolio
npm install
npm run dev
```

`npm run build` writes the static site to `out/`.

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before a production deploy. That value is only the public origin for the canonical URL.

## Where files go

| Put this | Here |
|---|---|
| School Maps video | `public/vids/school-maps.mp4` |
| EcoSphere video | `public/vids/ecosphere.mp4` |
| cursor-prime video | `public/vids/cursor-prime.mp4` |
| SharkRoom video | `public/vids/sharkroom.mp4` |
| Diploma image | `public/images/diploma.png` (page 2 of `appendix/Diploma.pdf`) |
| EcoSphere screenshots | `public/images/ecosphere-1.jpg`, `public/images/ecosphere-2.jpg` |
| Resume PDF | `public/Xujun_Noah_Wang_master_v4.pdf` (already generated from the Word master) |

Copy for the cards is only in `content/projects.ts`. Name, links, and resume facts are only in `content/profile.ts`.

A missing image or video shows an empty slot with the path. The video opens in a panel from the right edge. Contact is the bottom block of the left column. Email is text, not a mail link.
