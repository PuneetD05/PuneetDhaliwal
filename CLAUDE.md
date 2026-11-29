# CLAUDE.md — Puneet's Engineering Portfolio

Project guidance for Claude Code. Read this before working in this repo.

## What this is

Puneet Dhaliwal's personal **mechanical-engineering portfolio website**. A Next.js app
with per-project detail pages, statically exported and hosted on **GitHub Pages**.

- **Repo:** https://github.com/PuneetD05/PuneetDhaliwal (GitHub user: `PuneetD05`)
- **Local path:** `C:\Users\Punee\Downloads\portfolio`
- **Live site:** https://puneetd05.github.io/PuneetDhaliwal/ (public — anyone with the link)

## ⚠️ Working rules (important)

- **Never `git push` / deploy to production without asking Puneet first.** Commit locally,
  then summarize and ask before pushing. (A push to `main` auto-deploys the live site via GitHub Actions.)
- **Address the user as "Puneet"** in responses.
- Puneet is **early in his coding journey** — explain simply, give copy-paste commands, avoid
  unexplained jargon. Priority for his work: **Design > Functionality > Features > Ease.**

## Tech stack

- **Next.js 15 (App Router)** + **React 19**
- **Plain CSS** (no framework) — all styles in `app/globals.css`, theme tokens in `:root`
- **Design: "Shop Floor"** (chosen 2026-11-28) — charcoal `#17181a` / steel / aluminum text,
  **safety orange `#ff6a13`** single accent, square industrial edges, **photo-led** (real hardware
  photos first), no gradients/glows/grid backgrounds (those read as a *software* portfolio).
  Fonts via `next/font/google`: **Archivo Black** (display, uppercase), **Inter** (body),
  **JetBrains Mono** (labels/stats). Benchmarks: zainglover.ca, andrqx.github.io/portfolio-webpage.
- **Static export** (`output: "export"`) → hosted on **GitHub Pages** via GitHub Actions

## Commands

```bash
npm install      # first time only
npm run dev      # dev server → http://localhost:3000
npm run build    # production static build → ./out (with the /PuneetDhaliwal base path)
```

## The #1 rule: content lives in ONE file

**All site content is in [`lib/data.js`](lib/data.js)** — profile, education, experience,
skills, and projects (plus a `getProject()` helper). To change what the site says, edit that
file. Components read from it; don't hardcode content.

## Project structure

```
public/            static assets served at "/" (images, resume PDF, video, favicon)
app/
  layout.jsx       root layout: <html>/<body>, metadata, Inter font, Navbar, footer
  page.jsx         home page (assembles the sections)
  globals.css      theme (:root tokens) + ALL styles
  projects/[slug]/page.jsx   per-project page (generateStaticParams pre-renders all)
components/        Navbar, Hero (name + non-clickable photo collage from profile.heroMosaic), About (headshot + spec sheet),
                   Experience (project tiles, first = big, + one-line "Roles" list),
                   Skills (rendered as "Toolkit"), Contact
lib/
  data.js          ← ALL content + getProject()
  asset.js         asset() — resolves a /public filename to its URL
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` runs on every push to `main`: `npm ci` → `npm run build`
(static export to `./out`) → publishes `./out` to GitHub Pages. Pages source is set to
"GitHub Actions". Vercel was considered and **not** used — the site needs no server features.
Migration work lives on the **`nextjs-migration`** branch until merged to `main`.

## Conventions & gotchas

- **Don't run `npm run build` while `npm run dev` is running** — both use `.next/` and the dev
  server starts returning 500s. Fix: stop dev, delete `.next`, restart `npm run dev`.
- **Every project should have `stats`** (`[{ value, label }]`, 3 items) — shown on the home tile
  and as the "by the numbers" row on the project page. Numbers > adjectives for recruiters.
- **Photos:** resize big phone photos before adding (~1400–1800px, JPEG q≈82). StrideAssist and
  CNC router images/text, and the UTSM (`utsm-*`) images, came from teammate Zain Glover's site (shared projects — Zain approved).

- **Base path `/PuneetDhaliwal` — production only.** `next.config.mjs` sets `basePath` when
  `NODE_ENV === "production"` and exposes it as `NEXT_PUBLIC_BASE_PATH`. Local dev stays at
  `localhost:3000/`. `next/link` adds the base path automatically; **plain `<img>`/`<video>`/`<a>`
  to /public files must use `asset()`** from `lib/asset.js`, or they 404 on the live site.
- **Static export limits:** no API routes, no server actions, no request-time rendering, no
  `next/image` optimization. Every page must be known at build time (`generateStaticParams`).
  `trailingSlash: true` so pages export as `folder/index.html`. `public/.nojekyll` is kept.
- **Routing is file-based.** A folder under `app/` = a route. Project pages come from
  `app/projects/[slug]/page.jsx` + `generateStaticParams()` over `projects[]` in `data.js`.
- **Adding a project:** append an object to `projects[]` in `data.js` with a unique `slug`,
  `title`, `period`, `tagline`, `overview` (array), `highlights` (array), `tags`, optional
  `images` / `videoFile`. Its page is generated automatically at `/projects/<slug>`.
- **Adding images/video:** drop the file in `public/`, reference it by filename in `data.js`
  (`images: ["foo.jpg"]`, first = cover).
- **Server vs client components:** components are React Server Components by default. Only
  `Navbar.jsx` is a client component (`"use client"`) because it uses hooks/navigation.
- **Next 15 async params:** in `app/projects/[slug]/page.jsx`, `params` is a Promise — `await`
  it (`const { slug } = await params;`). Same in `generateMetadata`.
- **Images use plain `<img>`**, not `next/image` (keeps things simple; no config needed).
- **48 MB demo video** (`public/gokart-demo.mp4`) is committed to git history. If repo bloat
  matters later, swap to a YouTube/Vimeo embed and `git rm` it.
- **Pasted-image gotcha:** the desktop client saves chat-pasted images into the **cwd** with
  millisecond-timestamp filenames (e.g. `1735547149949.jpg`), keeping the original photo date.
  A `find -newermt today` misses them — look in the cwd by name pattern.

## Status & next steps (as of 2026-11-29)

- **Everything is pushed and live** as of 2026-11-29. Puneet prefers to **batch edits and push at the end**
  of a session (still ask before every push).
- **Done this session:** power-supply (MIE346) and supermileage (UTSM) projects; "story" rows (text paired
  with images) on project pages; Projects merged into one **Experience** section (tiles + one-line Roles list);
  hero = name + 3×3 non-clickable photo collage (`profile.heroMosaic`, keep 9); stats strip, "Made by hand",
  and GitHub link removed; LinkedIn button in nav; About shows headshot + `about-nyc.jpg` (no caption).
- **Removed at Puneet's request:** `gokart-driver.jpg` (photo of him on the kart) — don't re-add it.
- **Still to do:**
  1. Swap in Puneet's **updated résumé PDF** (`public/Puneet-Dhaliwal-Resume.pdf`) when he sends it; check site
     wording still matches it.
  2. Location: site says Toronto, LinkedIn says Ajax (left as Toronto).
  3. Rocket launch + servo prototype photos are in the hero collage only — could become projects if he has details.
  4. UTSM page could use more photos of Puneet himself.
