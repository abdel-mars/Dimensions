# Dimension Explorer

Interactive educational platform for exploring dimensions (0D → 4D).

**Tagline:** Explore what you cannot see.

## Vision

Learn by seeing. Understand by exploring.

Understandable to a child aged 7, while remaining mathematically meaningful and interesting to adults.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Three.js / React Three Fiber / Drei
- Framer Motion

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm run start
```

## Routes

- `/[lang]` — Home (dimension progression, independent access, "Start the journey").
- `/[lang]/dimension/[id]` — Dimension level (`0d`–`4d`).
- `/[lang]/journey` — Guided journey (currently redirects into the 0D level).

Languages: `en` (default), `fr`, `ar`.

## Architecture

- `src/types/content.ts` — shared content and dictionary types.
- `src/content/dictionaries/` — English, French, Arabic dictionaries.
- `src/lib/i18n/` — locale config and dictionary access.
- `src/components/layout/` — site header, language switcher, root layout pieces.
- `src/components/navigation/` — dimension progress.
- `src/components/lesson/` — lesson shell (Discover / See / Explore / Understand / Continue).
- `src/components/experiments/` — interactive experiments (point, line, plane, cube, tesseract).
- `src/lib/math/` — 4D vector/rotation/projection math.
- `src/lib/geometry/` — tesseract construction (16 vertices, 32 edges).

## Math notes

- Tesseract vertices: all sign combinations of (±1, ±1, ±1, ±1) → 16 vertices.
- Edges: pairs of vertices differing in exactly one coordinate → 32 edges.
- Rotation: 4D rotations via planes (XW, YW, ZW) using 4D rotation matrices.
- Projection: 4D → 3D via perspective division.

## Status

Early implementation. Content and experiments for dimensions 0D–4D are in progress; guided journey polish, full accessibility QA, and performance pass remain.

See [PLAN.md](./PLAN.md).
