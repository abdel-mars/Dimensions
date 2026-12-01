# Dimension Explorer — Final QA Checklist

## Content

- [ ] All interface strings exist in EN, FR, AR.
- [ ] Arabic uses RTL layout (`dir="rtl"`) for `/ar`.
- [ ] No mixed languages inside one interface.
- [ ] Language selection persisted locally; EN default.

## Dimensions 0D–4D

- [ ] 0D: point can be moved; no size implied; memory sentence correct.
- [ ] 1D: line; movement constrained to forward/backward.
- [ ] 2D: flat plane; sphere cross-section animation sequence.
- [ ] 3D: cube rotation and comparison with 2D square.
- [ ] 4D: tesseract uses 16 vertices / 32 edges; genuine 4D rotation; projection; no 4D=time confusion.

## Interaction

- [ ] Mouse, touch, keyboard supported.
- [ ] Controls appear only when needed.
- [ ] Reduced-motion respected for animations.
- [ ] Captions/labels present.

## Quality gates

- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] 7-year-old usability test passed for 0D.
- [ ] Mobile/tablet/desktop rendering verified.
- [ ] No placeholder interactions.

## Release readiness

- [ ] Documentation updated.
- [ ] All phases committed with plan steps.
