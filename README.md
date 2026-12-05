# Insyya Nadir — Portfolio

A personal portfolio for **Insyya Nadir**, Full-Stack (React/Next.js) Developer & AI/LLM Engineer.
It uses a white-toned, minimal design with gentle ease-out animations.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion
(Framer Motion) · Lenis · Lucide + React Icons (Simple Icons) · Geist via `next/font` ·
`next/image` · React Hook Form + Zod · Formspree · next-themes · ESLint + Prettier · Vercel

---

## Quick start

Requires **Node.js 18.18+** (20 LTS recommended).

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command             | What it does                     |
| ------------------- | -------------------------------- |
| `npm run build`     | Production build                 |
| `npm start`         | Serve the production build       |
| `npm run lint`      | ESLint (Next.js + TypeScript)    |
| `npm run typecheck` | TypeScript, no emit              |
| `npm run format`    | Prettier (+ Tailwind class sort) |

## What you still need to add

All links live in **one `links` object at the top of [`src/lib/data.ts`](src/lib/data.ts)**.
Anything set to `""` is a placeholder (marked `// TODO`), and its button or icon stays **hidden on
the live site** until you fill it in.

| What                | Where                                                                  | Until then                          |
| ------------------- | ---------------------------------------------------------------------- | ----------------------------------- |
| GitHub profile      | `links.github`                                                         | GitHub icon hidden                  |
| Repo links          | `links.projects.resumeGenieRepo`, `whispriaRepo`, `studentManagerRepo` | "GitHub" buttons hidden             |
| FractureVision demo | `links.projects.fractureVision`                                        | Disabled "Coming Soon" button       |
| Formspree endpoint  | `links.formspree` or env `NEXT_PUBLIC_FORMSPREE_ENDPOINT`              | Form opens the visitor's email app  |
| CV                  | add `public/cv.pdf`                                                    | "Download CV" button hidden         |
| Project screenshots | add `public/projects/<slug>.png` (see below)                           | Soft gradient placeholder with name |

### Project screenshots and video

Each card has a 16:9 media area. Drop a file named after the project's `slug` into
`public/projects/`. It is detected automatically at build time:

| Project          | File name                                   |
| ---------------- | ------------------------------------------- |
| B4iGO            | `b4igo.png`                                 |
| FractureVision   | `fracturevision.mp4` (or `.gif`, or `.png`) |
| ServeUs          | `serveus.png`                               |
| ResumeGenie      | `resumegenie.png`                           |
| Whispria         | `whispria.png`                              |
| Evolutionary NAS | `evolutionary-nas.png`                      |
| Student Manager  | `student-manager.png`                       |

`.jpg`, `.jpeg` and `.webp` also work. Videos autoplay muted and looped while on screen, and they
don't autoplay for visitors who prefer reduced motion. If a file fails to load, the card falls back
to the placeholder. Use 1600×900 (16:9) images. **Rebuild or redeploy after adding files.**

## Editing content

Everything else is in `src/lib/data.ts` too: hero, about and stats, experience (set `compact`
for one-line roles), projects (`categories` drive the filter tabs; `highlights` holds at most 3
card bullets, with full text in `description`/`details` for "Read more"), skills, education,
certifications and contact. Skill icons are mapped by name in `src/components/sections/skills.tsx`.

Theme colours are CSS variables at the top of `src/app/globals.css` (`--primary` is the single
indigo accent).

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, Metadata API (SEO + Open Graph), providers
│   ├── page.tsx              # single page, JSON-LD, detects public/cv.pdf
│   ├── globals.css           # theme tokens, hero keyframes, .lift hover, Lenis CSS
│   ├── icon.svg · apple-icon.tsx · opengraph-image.tsx · sitemap.ts · robots.ts
├── components/
│   ├── sections/             # navbar, hero, about, experience, projects, skills,
│   │                         # education, contact, footer
│   ├── ui/                   # shadcn/ui: button, badge, input, textarea, label
│   ├── motion/reveal.tsx     # Reveal / Stagger / TextReveal scroll animations
│   ├── providers/            # next-themes, Motion config, Lenis
│   ├── projects-grid.tsx     # filter tabs + animated grid (client)
│   ├── project-card.tsx      # project card (server-rendered)
│   ├── project-media.tsx     # 16:9 image / GIF / MP4 / placeholder
│   ├── project-details.tsx   # "Read more" dialog (lazy-loaded)
│   ├── project-parts.tsx     # badges, labels, action buttons, tags
│   ├── timeline-track.tsx    # scroll-drawn experience line
│   ├── mobile-menu.tsx       # mobile nav sheet (lazy-loaded)
│   ├── contact-form.tsx · lazy-contact-form.tsx
│   ├── section.tsx · social-links.tsx · theme-toggle.tsx
└── lib/
    ├── data.ts               # ← all content and links
    ├── motion-features.ts    # Motion feature bundle (loaded async)
    ├── use-scroll-to.ts      # Lenis-aware scroll to sections
    ├── use-lenis-lock.ts     # pauses Lenis while a dialog is open
    └── utils.ts
```

## Animation notes

- **Framer Motion + Lenis only.** Lenis moves the _native_ scroll position, so Motion's
  `whileInView` and `useScroll` see real scroll values and work with no extra syncing. Lenis
  pauses while dialogs are open.
- Ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`), 0.3–0.6s durations, 20–24px movements, and cards
  staggered by 0.08s.
- **Only `transform` and `opacity` are animated.** Card hover lifts use `translate` plus a shadow
  layer that fades in (`.lift` in `globals.css`). The navbar's blurred background also fades in by
  opacity.
- The hero headline reveals word by word with CSS keyframes, so it runs on first paint without
  waiting for JavaScript.
- **`prefers-reduced-motion`:** movement is turned off everywhere, and simple fades remain.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new). Next.js is detected automatically, so no
   settings need changing.
3. (Optional) Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` under _Settings →
   Environment Variables_, then redeploy.

Or use the CLI: `npm i -g vercel && vercel --prod`.

## Lighthouse

Measured locally on the production build with Lighthouse 12:

| Preset  | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Desktop | 99–100      | 100           | 100            | 100 |
| Mobile  | 88–96\*     | 100           | 100            | 100 |

\* Local mobile scores depend heavily on how busy the machine is. Runs where the host CPU
benchmark was normal (~1400–1600) scored 88–96; runs on a throttled host (~400) scored ~75.
Check the deployed URL with [PageSpeed Insights](https://pagespeed.web.dev) for representative
numbers.

> Full-page screenshot tools may show off-screen sections as blank because of
> `content-visibility: auto` (a performance optimization). Visitors scrolling the page,
> find-in-page and printing are unaffected.
