# Dimension Explorer — Execution Plan

## Assumptions
- Greenfield Next.js app in `/home/abdel/Desktop/github/Dimensions`.
- Package manager: `npm`.
- Languages: `en` (default), `fr`, `ar` with proper RTL.
- Beginner-first, with optional intermediate/advanced detail. Captions and labels instead of narration.
- Thinking 4D bonus topics (3-torus, manifolds) deferred to a future advanced track.
- Each phase ends with a small, reviewable commit that passes lint/typecheck.

## Commit convention
`phase(<n>): <step> - <summary>`

---

## Phase 0 — Research & Plan Baseline
- [x] 0.1 Create execution plan.

## Phase 1 — Project Bootstrap
- [x] 1.1 Next.js App Router + TypeScript + Tailwind + ESLint.
- [x] 1.2 Core dependencies: three, R3F, Drei, Framer Motion.
- [x] 1.3 Base structure (`app/[lang]`, `components`, `content`, `lib`, `hooks`, `types`) and README.

## Phase 2 — Design System & i18n
- [x] 2.1 Design tokens, flat editorial styles, focus and reduced-motion rules.
- [x] 2.2 Locale routing and typed dictionaries for EN/FR/AR.
- [x] 2.3 RTL support via `dir` and logical utilities.
- [x] 2.4 Persisted language switcher in the header.

## Phase 3 — App Shell & Home
- [x] 3.1 Header and navigation shell.
- [x] 3.2 Home screen: progression, independent access, “Start the journey”.
- [x] 3.3 Reusable dimension progress component.

## Phase 4 — Lesson Framework
- [x] 4.1 Typed lesson content schema.
- [x] 4.2 Reusable lesson shell (Discover / See / Explore / Understand / Continue).
- [x] 4.3 Shared controls, captions, reduced-motion hook.

## Phase 5 — Dimension Levels
- [x] 5A 0D: movable point, position without size; EN/FR/AR content.
- [x] 5B 1D: point traces a line, one-coordinate movement; content.
- [x] 5C 2D: plane, sphere-through-plane slice sequence; content.
- [x] 5D 3D: square extrudes to cube, orbit and face/edge/vertex inspection; content.
- [x] 5E 4D: real 4D coordinates, plane rotations, projections, 16 vertices / 32 edges; content.
- [x] 5F Per-level QA for interaction, math, RTL, and reduced motion.

## Phase 6 — Guided Journey
- [x] 6.1 `/[lang]/journey` starts at 0D.
- [x] 6.2 Journey mode with step indicator, journey-aware Continue, exit, and language preservation.

## Phase 7 — Quality, Accessibility, Performance
- [x] 7.1 Accessibility: keyboard orbit, labelled controls, contrast token, live region, reduced motion.
- [x] 7.2 Responsive/RTL QA at 375 / 768 / 1440 px in EN/FR/AR.
- [x] 7.3 Performance: dynamic experiment imports, lazy canvas mounts, lower DPR for See scenes. Dimension route initial JS: 344 kB → 95.7 kB.

## Phase 8 — Release Readiness
- [x] 8.1 Documentation: README, PLAN, FINAL_QA.
- [x] 8.2 Final QA: lint, tests, typecheck, build, browser verification.

## Phase 9 — User refinements
- [x] 9.1 Top-right language selector.
- [x] 9.2 Home fits one screen on large screens.

## Phase 10 — Bug fixes
- [x] 10.1 Restore site header/language switcher in locale layout.
- [x] 10.2 Restart dev server cleanly after webpack cache corruption.

## Phase 11 — Animated explanations (Thinking 4D parity)
- [x] 11.1 Vitest + 4D math/geometry tests.
- [x] 11.2 Animated See scenes for all five dimensions and a shared playback timeline.
- [x] 11.3 4D controls: construction steps, three projections, rotation planes, axes, tracked vertex W, edge families.
- [x] 11.4 Lazy-loaded experiments and offscreen canvases.
- [x] 11.5 Keyboard orbit, contrast, and reduced-motion pass.
- [x] 11.6 Guided journey mode.
- [x] 11.7 Mobile/RTL QA and documentation sync.

## Acceptance criteria
- [x] Home explains the platform and provides all dimensions plus the guided journey.
- [x] Every dimension has Discover / See / Explore / Understand / Continue.
- [x] Experiments are real, interactive, and mathematically appropriate.
- [x] 4D uses genuine 4D coordinates, plane rotations, and projections (16 vertices, 32 edges).
- [x] EN/FR/AR complete; Arabic RTL; language persisted and preserved in journey mode.
- [x] Flat, calm editorial UI; no forbidden visual gimmicks.
- [x] Mouse, touch, keyboard, and reduced-motion users supported.
- [x] `lint`, `test`, `typecheck`, and `build` pass.

## Future work (not in scope)
- 5-cell and 3-torus viewers.
- Animated transitions between projection modes.
- Narrated/captioned walkthroughs.
