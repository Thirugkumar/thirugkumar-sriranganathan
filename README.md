# Thirugkumar · Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Motion**.
Every page is prerendered at build time, so it is fast and cheap to host.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Folder structure

```
src/
├─ app/                      # Routes only (thin files that compose components)
│  ├─ layout.tsx             # Fonts, theme, header/footer, SEO metadata, JSON-LD
│  ├─ page.tsx               # Home: Hero → Work → Experience → Skills → Contact
│  ├─ projects/[slug]/       # Case-study page per project (static params)
│  ├─ not-found.tsx
│  ├─ sitemap.ts / robots.ts # SEO
│  └─ globals.css            # Design tokens (light/dark) + Tailwind theme
│
├─ content/                  # ✏️ ALL TEXT LIVES HERE — edit these to update the site
│  ├─ profile.ts             # Name, tagline, stats, socials, education, languages
│  ├─ experience.ts          # Work history
│  ├─ projects.ts            # Projects (featured flag, stack, highlights, demos)
│  └─ skills.ts              # Skill groups + AI section
│
├─ components/
│  ├─ ui/                    # Generic building blocks (Button, Badge, Section, Reveal…)
│  ├─ layout/                # Header, footer, theme toggle
│  ├─ sections/              # One file per home-page section
│  ├─ demos/                 # Interactive rebuilds of real work (sample data)
│  │  └─ index.tsx           # Registry: demo id → component
│  └─ providers/             # Client-side context providers (theme)
│
├─ lib/                      # Helpers (cn) and site config (nav, URL)
└─ types/                    # Shared TypeScript types for the content layer
```

**Rules of thumb**

- **Content is separate from UI.** To change text, edit `src/content/*`. Components never hard-code CV data.
- **Server components by default.** Only interactive parts (`"use client"`) ship JavaScript: header, theme toggle, `Reveal` animation and demos.
- **Design tokens in one place.** Colours are CSS variables in `globals.css`. Change `--accent` to re-theme the whole site.

## Common tasks

| Task | Where |
|---|---|
| Add a project | Add an object to `src/content/projects.ts`. Its page is generated automatically. |
| Add an interactive demo | Create `src/components/demos/my-demo.tsx`, register it in `demos/index.tsx`, add its id to `DemoId` in `src/types`, then list it in a project's `demos`. |
| Update the CV download | Replace `public/resume.pdf`. |
| Change the accent colour | `--accent` / `--accent-soft` in `src/app/globals.css` (light and dark). |

## Logo font licence

The `thirugkumar.dev` wordmark ([src/components/ui/wordmark.tsx](src/components/ui/wordmark.tsx)) is made from the
full **Sparling** font by Say Studio (https://sayfont.com/product/sparling/), shaped with kerning and converted to
SVG outlines, so the font file itself is not shipped. Keep the purchase receipt as proof of licence. If the font
files are ever loaded on the site directly (e.g. for headings), make sure the licence covers web embedding.

## Deploy (free)

1. Push this folder to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new). No configuration is needed.
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to your domain (for example, `https://thirugkumar.dev`) so the sitemap and social previews use the right URL.
