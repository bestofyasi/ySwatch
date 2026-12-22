---
name: principle-access-is-craft
description: "Apply to every interface. Contrast, keyboard use, focus, target size, text scaling and semantics are part of the design, decided while drawing rather than repaired afterwards."
disable-model-invocation: true
---

# Access is craft

A beautiful control that someone cannot use is unfinished.

- **Contrast.** 4.5:1 for text, 3:1 for text from 24 px (or bold from 18.66 px), and 3:1 for control edges, icons and focus rings. Check text over images at the worst spot.
- **Colour is never the only signal.** Pair it with a word, a shape or a position.
- **Keyboard.** Everything reachable, in reading order, with an obvious way out of every overlay. Focus returns to where it came from.
- **Focus rings** belong to the design. Give them the same attention as hover.
- **Targets.** 44 px for touch where you can, never under 24 px, with space between neighbours.
- **Text.** Body copy from 16 px on phones. The layout holds at 200% zoom, which is the same as half the width, and never disables zooming.
- **Semantics.** Real buttons, links, labels, headings in order, landmarks and `lang`. ARIA only where HTML has no element for it.
- **Images** get alt text that does the image's job, or empty alt when they only decorate.

A constraint found while drawing shapes the palette. The same constraint found at review ruins it.

**Test:** complete the job with only a keyboard, then again at 200% zoom.

**Failure to watch for:** light grey text on white because it "felt lighter". Use size, weight or space to quiet something, and keep it readable.
