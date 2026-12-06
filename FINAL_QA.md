# Dimension Explorer — Final QA Checklist

Evidence: browser QA on `/en`, `/fr`, `/ar`, dimensions `0d`–`4d`, viewports 375 / 768 / 1440 px; `npm run lint`, `npm run test`, `npx tsc --noEmit`, `npm run build`.

## Content and languages
- [x] All interface strings exist in EN, FR, AR (typed dictionaries).
- [x] Arabic uses `dir="rtl"` and mirrors header/progression/controls.
- [x] No mixed languages inside one interface; language switch replaces the locale segment.
- [x] Language selection persisted locally and preserved across journey URLs (`?journey=1`).
- [x] EN is the default.

## Dimensions 0D–4D
- [x] 0D: point can be moved by drag/keyboard; no size implied; memory sentence correct.
- [x] 1D: movement constrained to one axis; coordinate readout and width 0.
- [x] 2D: sphere-through-plane sequence point → growing circle → largest → shrinking → point → none; flatlander inset.
- [x] 3D: square extrudes to cube; orbit; faces/edges/vertices inspection.
- [x] 4D: tesseract with 16 vertices / 32 edges (24 + 8); genuine XW/YW/ZW rotations; perspective, orthographic, and ignore-W projections; no 4D=time confusion.

## Interaction
- [x] Mouse, touch (pointer events), and keyboard supported; arrow keys orbit 3D/4D scenes.
- [x] See scenes are animated and scrub-able; Explore controls appear with the experiment.
- [x] Reduced motion: playback stops at a static frame; 4D rotation and cube auto-rotation pause.
- [x] Captions and labels present; tracked vertex W is a polite live region.
- [x] Guided journey: `/journey` → 0D, step indicator, Continue through 4D, exit, completion state.

## Quality gates
- [x] `npm run lint` passes.
- [x] `npm run test` passes — 14 tests covering 4D math and tesseract geometry.
- [x] `npx tsc --noEmit` passes.
- [x] `npm run build` passes (26 prerendered pages).
- [x] No horizontal overflow at 375 / 768 / 1440 px in EN/FR/AR (27 route checks).
- [x] No console errors or failed network requests in browser QA (only headless WebGL screenshot warnings).
- [x] No placeholder interactions.

## Performance
- [x] Dimension route initial JS reduced from 344 kB to 95.7 kB via dynamic imports.
- [x] Offscreen canvases mount on approach (verified: 1 canvas before scroll, 2 after).
- [x] See canvases use lower DPR than Explore canvases.

## Release readiness
- [x] Documentation updated (README, PLAN, FINAL_QA).
- [x] All phases committed; working tree clean.

## Known limitations / future work
- No pre-recorded narration (captions and labels only).
- 5-cell and 3-torus viewers are not included.
- Projection-mode changes are instant rather than animated.
