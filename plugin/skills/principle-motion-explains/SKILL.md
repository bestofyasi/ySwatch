---
name: principle-motion-explains
description: "Apply when adding or reviewing animation. Motion shows cause, origin or change. Motion that explains nothing is removed."
disable-model-invocation: true
---

# Motion explains

Animation is a sentence about what just happened. If there is nothing to say, stay still.

- Good reasons: where this came from, where it went, what changed, that the press registered, that work continues.
- Weak reasons: the page felt flat, the section scrolled into view, the library made it easy.
- Keep responses fast. Press feedback within 100 ms, small changes 120 to 200 ms, large moves 200 to 350 ms. Exits are quicker than entrances.
- Ease out for things arriving, ease in for things leaving. Linear is for progress and nothing else.
- Animate `transform` and `opacity`. Animating size or position in layout stutters on ordinary phones.
- Never make people wait for motion. Input works during it, and a second action interrupts it.
- Under `prefers-reduced-motion`, replace movement with an instant change or a short fade. The information must survive.

One memorable moment, placed where the product's idea lives, beats twenty small ones.

**Test:** turn all motion off. Whatever becomes harder to understand deserved its animation. The rest did not.

**Failure to watch for:** every section fading up on scroll. It delays reading and tells the user nothing.
