# Dimension Explorer

**Live:** https://dimensions-from-dreamland.vercel.app

Interactive educational platform for exploring dimensions (0D → 4D).

**Tagline:** Explore what you cannot see.

## Vision

Learn by seeing. Understand by exploring.

Understandable to a child aged 7, while remaining mathematically meaningful and interesting to adults. Available in English, French, and Arabic with full RTL layout.

## Stack

- Next.js 14 (App Router)
- React + TypeScript
- Tailwind CSS
- Three.js / React Three Fiber / Drei
- Framer Motion (available for future transitions)
- Vitest for math/geometry tests

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run test         # Vitest, one-shot
npm run test:watch
npx tsc --noEmit
npm run build
npm run start
npm run verify       # lint + test + build
```

## Routes

- `/[lang]` — Home: dimension progression, independent access, “Start the journey”.
- `/[lang]/dimension/[id]` — Dimension level (`0d`–`4d`).
- `/[lang]/dimension/[id]?journey=1` — Same level in guided-journey mode (step indicator, exit link, journey-aware Continue).
- `/[lang]/journey` — Enters the guided journey at 0D.

Languages: `en` (default), `fr`, `ar`. Language selection is persisted and preserved across journey navigation.

## Experience

Every dimension has Discover / See / Explore / Understand / Continue:

- **See** — an auto-playing, scrub-able animation that explains the idea.
- **Explore** — the full interactive experiment with controls.

| Dimension | See animation | Explore controls |
|---|---|---|
| 0D | A point moves but never grows | Drag or arrow keys; x/y readout; size stays 0 |
| 1D | A moving point traces a line | Play / scrub; coordinate and width readout |
| 2D | A sphere passes through a plane; its circular slice grows and shrinks | Play / scrub (sphere position), orbit by drag or arrow keys, flatlander cross-section |
| 3D | A square extrudes into a cube | Rebuild play / scrub, faces toggle, orbit by drag or arrow keys |
| 4D | A rotating tesseract shadow | Construction (cube → copy along W → connect), three projection modes, rotation planes, speed, axes, tracked vertex W |

Heavy WebGL experiments are dynamically imported, and offscreen canvases mount only when scrolled near. The dimension route ships ~96 kB of initial JS; the 3D code loads as a separate lazy chunk.

## Architecture

- `src/types/content.ts` — shared content and dictionary types.
- `src/content/dictionaries/` — English, French, Arabic dictionaries.
- `src/lib/i18n/` — locale config and dictionary access.
- `src/components/layout/` — site header, language switcher.
- `src/components/navigation/` — dimension progress.
- `src/components/lesson/` — lesson shell (Discover / See / Explore / Understand / Continue, journey mode).
- `src/components/experiments/` — experiments plus `ExperimentView` (dynamic imports) and `TesseractScene`.
- `src/components/ui/` — playback controls, segmented control, lazy mount, keyboard orbit helper.
- `src/hooks/usePlayback.ts` — shared ~30fps timeline with reduced-motion support.
- `src/lib/math/` — 4D vector/rotation/projection math and Vitest tests.
- `src/lib/geometry/` — tesseract construction and tests.

## Math notes

- Tesseract vertices: all sign combinations of (±1, ±1, ±1, ±1) → 16 vertices.
- Edges: pairs of vertices differing in exactly one coordinate → 32 edges, split into 24 cube edges (two cubes) and 8 W-connectors.
- Rotation: true 4D plane rotations (XW, YW, ZW, plus combined XW+ZW).
- Projections: perspective (`xyz / (d − w)`), orthographic (W mapped to a chosen 3D direction), and ignore-W (fourth coordinate dropped). Each explains a different aspect of the same 4D object.
- No 4D=time or “alien dimension” claims; 4D is presented as an extra spatial direction.

## Accessibility

- Keyboard: Tab to a 3D/4D canvas and use arrow keys (Shift for larger steps) to orbit.
- `prefers-reduced-motion`: See animations rest at a meaningful static frame; 4D rotation and cube auto-rotation pause.
- Small labels use a darker `--muted-strong` token for AA contrast; the original palette remains for large text.
- Every slider, toggle, and segmented control is labelled; the tracked-W value is a polite live region.

## Status

Core 0D–4D experience, animations, translations, 4D viewer, guided journey, tests, performance, and accessibility passes are complete. Future work could add 5-cell / 3-torus viewers and animated projection transitions.

See [PLAN.md](./PLAN.md) and [FINAL_QA.md](./FINAL_QA.md).
