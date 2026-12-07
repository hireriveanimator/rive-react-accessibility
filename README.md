# Rive Accessibility in React

Copy-paste React examples for **accessible Rive animations**:

1. **Reduced motion** passed into the file through **Data Binding**, set before the first frame
2. **Screen reader semantics**: real ARIA roles and labels from the Rive Editor's Semantics panel
3. **Keyboard focus** with focus nodes

This repo goes with my article **[Rive Accessibility in React: Reduced Motion, Screen Readers and Keyboard Focus](https://dev.to/hireriveanimator/rive-accessibility-in-react-reduced-motion-screen-readers-and-keyboard-focus-3ono)**, which explains each part in detail.

## Files

| File | What it does |
|---|---|
| [`src/usePrefersReducedMotion.js`](src/usePrefersReducedMotion.js) | Hook that reads `prefers-reduced-motion` and listens for changes |
| [`src/HeroAnimation.jsx`](src/HeroAnimation.jsx) | Binds `prefersReducedMotion` in `onRiveReady`, before the state machine advances, and keeps it in sync |
| [`src/LoginAnimation.jsx`](src/LoginAnimation.jsx) | Turns on semantics with `SemanticMode.Enabled` and a canvas label |
| [`src/rive.css`](src/rive.css) | `position: relative` so the semantic overlay lines up with the graphic |
| [`TESTING.md`](TESTING.md) | Testing checklist for developers and designers |

## Install

```bash
npm install @rive-app/react-canvas
```

Put your `.riv` files in `public/`, then replace the View Model name (`Hero`) and state machine name with the ones in your file. Not sure what they are? Drop the file into the [.riv File Inspector](https://hireriveanimator.github.io/riv-file-inspector/).

## Nothing here is automatic

- Rive **doesn't apply reduced motion for you**. The file decides what the reduced-motion version looks like.
- **Semantics are off by default**, and elements with no semantics set in the editor are never exposed.
- **Focus nodes** are set up in the editor. The runtime connects them to the keyboard but **doesn't draw a focus ring**.

So accessibility in Rive is shared work: part of it lives in the `.riv`, part in your React code.

## Keyboard focus

No extra code is needed for the default behaviour. When the state machine has focus nodes, the canvas becomes one tab stop: Tab and Shift+Tab move between nodes, and the arrow keys move to the nearest node. A few options:

- `tabIndex: -1` keeps the canvas out of the tab order
- `focusOptions: { allowFocusInterrupt: true }` lets the graphic take browser focus (keep it for full-page experiences)
- `rive.clearFocus()` clears focus inside the graphic, for example when closing a Rive menu

## Need a Rive animator?

I'm Maxim, a Rive animator and motion designer with 10+ years of experience and 100+ projects. I build interactive mascots, animated logos and icons, and UI animations, with View Models, reduced-motion paths and a clean developer handoff built in.

**See my work and get in touch at [hireriveanimator.com](https://hireriveanimator.com/).**

## License

MIT
