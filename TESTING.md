# Rive accessibility testing checklist

Run through this before you call a Rive graphic accessible.

- [ ] **Reduced motion:** turn on Reduce Motion in your OS (or emulate `prefers-reduced-motion` in devtools) and reload. Nothing decorative should move on the first frame.
- [ ] **Screen reader:** step through the graphic with VoiceOver (macOS, iOS), TalkBack (Android), or Narrator or NVDA (Windows). Check labels, roles, values, states and order.
- [ ] **Semantic tree:** in devtools, look for the `rive-a11y-...` element right after your canvas, or inspect the browser's accessibility tree.
- [ ] **Keyboard:** tab through the page with the keyboard only. Can you enter, use and leave the graphic, and can you always see where focus is?

## For the designer (in the .riv)

- [ ] Every meaningful image has a label. Unlabeled images are treated as decorative.
- [ ] Switch and slider states are bound to View Model properties, so what's announced matches what's on screen.
- [ ] A Semantic Action listener (Tap) sits next to every Click listener. Sliders also handle Increase and Decrease.
- [ ] Elements still in the scene at 0% opacity have the Hidden state.
- [ ] Dynamic text (score, status) is marked as a live region.
- [ ] Every focus node has a visible focused state. The runtime doesn't draw a focus ring.
- [ ] Reduced-motion versions keep meaningful feedback (success, loading) using opacity or color instead of movement.
