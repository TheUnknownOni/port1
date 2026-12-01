# Shehroz Khan — 3D Holographic Portfolio

A scroll-driven, WebGL portfolio for **Shehroz Khan** — Full Stack Developer
evolved into an AI-Native Builder. One persistent 3D canvas sits behind a
glassmorphic DOM; a single GSAP master timeline, fed by Lenis scroll
progress, choreographs the camera through seven chapters.

## Design rationale

White light enters a precision prism and splits into a spectrum — the
metaphor for one developer splitting into many disciplines. The prism is a
real refractive glass object (transmission, dispersion, iridescence), the
beam is an additive shader fan, and every UI surface is frosted glass with
a spectral 1px border. Scrolling is a continuous camera journey: the prism
drifts, rotates and re-converges its beam into pure white at the contact
chapter. Nothing decorative exists without narrative purpose.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node 18+. No API keys or environment variables needed — the 3D
environment is procedural (Lightformers), so the site works fully offline
after install (except Google Fonts and Simple Icons CDN assets).

## Structure

```
src/
  app/          App shell helpers (Lenis singleton)
  canvas/       Scene, Prism, Beam, CameraRig, GlassShards, Effects, choreo
  sections/     Hero, About, Services, TechStack, Projects, Certification, Contact, Footer
  components/   GlassCard, Nav, Cursor, Loader, MagneticButton, Toast, Reveal
  data/         site.ts, services.ts, techStack.ts, projects.ts  ← edit content here
  hooks/        useScrollProgress, useReducedMotion, useIsMobile
  assets/       Project preview images
```

## Editing content

All copy lives in `src/data/`:

- `site.ts` — name, intro, email, WhatsApp number, nav links, certification
- `services.ts` — the six disciplines (title, tagline, accent colour)
- `techStack.ts` — arsenal categories; `slug` pulls the official Simple
  Icons SVG, no slug = typographic tile
- `projects.ts` — live projects (title, URL, description, tags)

## Swapping project screenshots

Replace the JPGs in `src/assets/projects/` (keep the filenames) or update
the imports in `src/data/projects.ts`. Recommended: 16:9 screenshots at
≥1600px wide, saved as WebP/JPG under ~300 KB each.

## Performance & accessibility

- DPR clamped to [1, 1.75]; post-processing and transmission samples are
  reduced on mobile / low-power devices; `prefers-reduced-motion` disables
  scrub-heavy motion, the custom cursor and the loader animation.
- If WebGL is unavailable, an elegant static CSS glass + gradient fallback
  renders with all content intact.
- Semantic landmarks, keyboard focus rings, aria labels and live regions
  are built in; all content is readable without the 3D layer.

## Deploy to Vercel

```bash
npm i -g vercel
vercel          # follow the prompts; framework preset: Vite
```

`vercel.json` is included (SPA rewrite + long-cache headers). Any static
host works too — just serve the `dist/` folder.
