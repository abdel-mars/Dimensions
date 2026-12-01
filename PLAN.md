# Dimension Explorer — Execution Plan

## Assumptions
- Greenfield Next.js app in `/home/abdel/Desktop/github/Dimensions`.
- Package manager: `npm` (no existing lockfile).
- Languages: `en` (default), `fr`, `ar` with proper RTL.
- Beginner-first; optional "deeper math" toggle per level. Captions/labels first, no pre-recorded audio in v1.
- 3-torus/manifolds/bonus Thinking 4D topics deferred to future advanced track; v1 focuses on 0D-4D core.
- Each step below ends with a commit. Commits should be small, reviewable, and pass lint/typecheck where applicable.

## Commit Convention
`phase(<n>): <step> - <summary>`

---

## Phase 0 — Research & Plan Baseline
- [x] **0.1 Create execution plan** — Add `PLAN.md` with phased steps, acceptance criteria, and commit strategy.  
  **Commit:** `phase(0): 0.1 - add execution plan`

## Phase 1 — Project Bootstrap
- [ ] **1.1 Initialize Next.js app** — Create Next.js App Router + TypeScript + Tailwind + ESLint app. Verify `npm run lint` and `npm run build`.  
  **Commit:** `phase(1): 1.1 - initialize next.js app`
- [ ] **1.2 Install core dependencies** — Add `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`; add `zustand`/`katex` only if needed later. Pin/verify versions.  
  **Commit:** `phase(1): 1.2 - add core visualization dependencies`
- [ ] **1.3 Establish base project structure** — Create folders: `app/[lang]/`, `components/`, `content/`, `lib/`, `hooks/`, `types/`. Add README with setup/dev commands.  
  **Commit:** `phase(1): 1.3 - scaffold project structure`

## Phase 2 — Design System & i18n Foundation
- [x] **2.1 Design tokens and global styles** — Implement palette, typography, spacing, focus styles, flat editorial UI primitives in Tailwind/theme/CSS variables.  
  **Commit:** `phase(2): 2.1 - add design tokens and base styles`
- [x] **2.2 i18n routing and dictionaries** — Add locale config (`en`,`fr`,`ar`), typed translation dictionaries, locale-aware routing/layout, default `en`.  
  **Commit:** `phase(2): 2.2 - add i18n routing and dictionaries`
- [x] **2.3 RTL/LTR layout support** — Set `dir` by locale, use logical CSS utilities, mirror layout where appropriate, keep math/visualization orientation correct.  
  **Commit:** `phase(2): 2.3 - add rtl layout support`
- [x] **2.4 Language selector and persistence** — Add unobtrusive header language switcher; persist selection in localStorage/cookie; no mixed-language UI.  
  **Commit:** `phase(2): 2.4 - add language selector persistence`

## Phase 3 — App Shell & Home
- [x] **3.1 App header and navigation shell** — Minimal header with product name, language selector, simple nav/home link; responsive and accessible.  
  **Commit:** `phase(3): 3.1 - add app shell`
- [x] **3.2 Home screen** — Title/subtitle, 0D→4D progression, independent dimension cards, “Start the journey” CTA. Calm editorial layout.  
  **Commit:** `phase(3): 3.2 - build home screen`
- [x] **3.3 Dimension progress component** — Reusable unobtrusive progression indicator usable on home and lesson pages.  
  **Commit:** `phase(3): 3.3 - add dimension progress component`

## Phase 4 — Lesson Framework
- [x] **4.1 Lesson content schema** — Typed `DimensionLesson` model with discover/see/explore/understand/continue, beginner/intermediate/advanced text, memory sentence.  
  **Commit:** `phase(4): 4.1 - add lesson content schema`
- [x] **4.2 Lesson shell component** — Reusable layout for all dimensions: question, visual, experiment, explanation, continue/home controls.  
  **Commit:** `phase(4): 4.2 - add lesson shell`
- [x] **4.3 Experiment primitives** — Shared controls (slider, toggle, reset), caption block, reduced-motion hook, accessible canvas wrapper.  
  **Commit:** `phase(4): 4.3 - add experiment primitives`

## Phase 5 — Dimension Levels (test gate per level)
### 5A — 0D Point
- [x] **5A.1 0D content** — EN/FR/AR content: point concept, memory sentence, captions.  
  **Commit:** `phase(5a): 1 - add 0d content`
- [x] **5A.2 0D experiment** — Interactive movable point; shows position, no size; mouse/touch/keyboard; reduced-motion safe.  
  **Commit:** `phase(5a): 2 - implement 0d point experiment`
- [ ] **5A.3 0D QA** — Verify accessibility, responsiveness, RTL, and “7-year-old test”.  
  **Commit:** `phase(5a): 3 - polish and qa 0d`

### 5B — 1D Line
- [x] **5B.1 1D content** — Line concept translations and memory sentence.  
  **Commit:** `phase(5b): 1 - add 1d content`
- [x] **5B.2 1D experiment** — Point traces/creates line; constrained 1-axis movement; coordinate readout.  
  **Commit:** `phase(5b): 2 - implement 1d line experiment`
- [ ] **5B.3 1D QA** — Test constraints, a11y, RTL, mobile.  
  **Commit:** `phase(5b): 3 - polish and qa 1d`

### 5C — 2D Flat Surface
- [x] **5C.1 2D content** — Flat surface/Flatland/sphere intersection content.  
  **Commit:** `phase(5c): 1 - add 2d content`
- [x] **5C.2 2D experiment** — XY movement, line-to-square visual, sphere-through-plane intersection: point→growing circle→largest→shrinking→point→none.  
  **Commit:** `phase(5c): 2 - implement 2d plane experiment`
- [ ] **5C.3 2D QA** — Validate intersection math/visual clarity.  
  **Commit:** `phase(5c): 3 - polish and qa 2d`

### 5D — 3D Spatial World
- [x] **5D.1 3D content** — Depth/cube content and translations.  
  **Commit:** `phase(5d): 1 - add 3d content`
- [x] **5D.2 3D experiment** — Square extrudes to cube; orbit/inspect faces/edges/vertices; compare 2D square vs 3D cube.  
  **Commit:** `phase(5d): 2 - implement 3d cube experiment`
- [ ] **5D.3 3D QA** — Test controls, performance, touch/orbit behavior.  
  **Commit:** `phase(5d): 3 - polish and qa 3d`

### 5E — 4D Fourth Spatial Dimension
- [x] **5E.1 4D math module** — Vec4/mat4, tesseract 16 vertices/32 edges, 4D rotation planes (XW/YW/ZW/etc.), 4D→3D projection. Unit-test core math.  
  **Commit:** `phase(5e): 1 - add 4d math module`
- [ ] **5E.2 4D content** — Accurate 4D spatial dimension content; no time/alien claims; projection/shadow language.  
  **Commit:** `phase(5e): 2 - add 4d content`
- [ ] **5E.3 4D experiment** — Interactive tesseract: true 4D rotations, projection control, vertex/edge inspection, cube comparison.  
  **Commit:** `phase(5e): 3 - implement 4d tesseract experiment`
- [ ] **5E.4 4D QA** — Math/visual review, performance, a11y, reduced motion.  
  **Commit:** `phase(5e): 4 - polish and qa 4d`

## Phase 6 — Guided Journey
- [ ] **6.1 Journey route and state** — `/[lang]/journey` starts at 0D; progress through levels with Continue; allow exit home.  
  **Commit:** `phase(6): 6.1 - add guided journey`
- [ ] **6.2 Journey polish** — Smooth transitions, preserve language, clear beginner path.  
  **Commit:** `phase(6): 6.2 - polish guided journey`

## Phase 7 — Quality, Accessibility, and Performance
- [ ] **7.1 Accessibility pass** — Keyboard, focus, semantics, ARIA labels, contrast, reduced motion, captions.  
  **Commit:** `phase(7): 7.1 - accessibility pass`
- [ ] **7.2 Responsive and RTL QA** — Mobile/tablet/desktop, EN/FR/AR, RTL layout integrity, math notation readability.  
  **Commit:** `phase(7): 7.2 - responsive rtl qa`
- [ ] **7.3 Performance pass** — Dynamic imports for heavy experiments, canvas sizing/DPR, bundle check, build/lint clean.  
  **Commit:** `phase(7): 7.3 - performance pass`

## Phase 8 — Release Readiness
- [ ] **8.1 Documentation** — Update README with architecture, content model, i18n, math notes, dev commands, and known limitations.  
  **Commit:** `phase(8): 8.1 - add documentation`
- [ ] **8.2 Final QA checklist** — Verify all acceptance criteria; confirm 7-year-old test; confirm no placeholder interactions.  
  **Commit:** `phase(8): 8.2 - final qa checklist`

## Acceptance Criteria (Global)
- Home clearly explains platform and gives access to all dimensions + guided journey.
- Every dimension has Discover/See/Explore/Understand/Continue.
- 0D-4D experiments are real, interactive, and mathematically appropriate.
- 4D uses real 4D coordinates/rotations/projection; 16 vertices, 32 edges.
- EN/FR/AR complete; Arabic is proper RTL; language persisted.
- Flat, calm, editorial UI; no forbidden visual gimmicks.
- Keyboard/touch/mouse supported; reduced-motion respected.
- `lint`, `typecheck`/build pass.

## Phase 7 — Quality, Accessibility, and Performance
- [ ] **7.1 Accessibility pass** — Keyboard, focus, semantics, ARIA labels, contrast, reduced motion, captions.
- [ ] **7.2 Responsive and RTL QA** — Mobile/tablet/desktop, EN/FR/AR, RTL layout integrity, math notation readability.
- [ ] **7.3 Performance pass** — Dynamic imports for heavy experiments, canvas sizing/DPR, bundle check, build/lint clean.

## Phase 8 — Release Readiness
- [ ] **8.1 Documentation** — Update README with architecture, content model, i18n, math notes, dev commands, and known limitations.
- [ ] **8.2 Final QA checklist** — Verify all acceptance criteria; confirm 7-year-old test; confirm no placeholder interactions.
