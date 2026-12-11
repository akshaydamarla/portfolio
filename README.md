# Akshay Damarla — Minimal Editorial Portfolio (`v3`)

A streamlined, photo-free personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **SCSS Modules**, **GSAP (`ScrollTrigger`, `SplitText`, `@gsap/react`)**, **Anime.js**, **Lenis**, and **Three.js / GLSL**.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build & Performance Audit

```bash
npm run typecheck
npm run lint
npm run analyze
npm run build && npm run start
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` before deploying.

## What Was Refined in `v3`
- **Zero Photographs:** Strictly typographic + architectural 3D presentation (including a pure-type dynamic `opengraph-image.tsx`).
- **Preserved Editorial Typography:** Kept the exact `Space Grotesk` + italic `Instrument Serif` + `Inter` + `IBM Plex Mono` hierarchy from `v2`.
- **Replaced the 3D Torus-Knot Loop:** Swapped for a calm GLSL **3D Ripple-Horizon Field** in the Hero and an interactive **Three.js Perspective Artifact Stage** (`STRUCTURE` floating architectural monolith slabs, `LOGIC` icosahedral nodal graph, and `RIPPLES` concentric 3D harmonic rings).
- **Minimal, De-Bloated Architecture:** Condensed from 8 heavy sections down to 6 airy, scannable chapters (`Intro`, `Perspective`, `Work`, `Toolkit`, `Journey`, `Connect`) with expandable case studies, a Swiss typographic capability list, and zero marquee clutter.
