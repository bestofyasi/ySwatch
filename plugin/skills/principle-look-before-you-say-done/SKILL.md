---
name: principle-look-before-you-say-done
description: "Apply before any claim about a visual result. Open the rendered screen at several sizes, look at it properly, and report what you saw."
disable-model-invocation: true
---

# Look before you say done

CSS that reads correctly renders wrongly every day. Only the picture counts.

- Capture with **look**, then open the images. A capture nobody opened proves nothing.
- Look three times, for one thing each time. First the whole composition, then edges and alignment, then the words.
- Check the places where layouts fail: just below each breakpoint, the longest string, the last item, the bottom of the page, the sticky element over content.
- Do the job once. Click it, type in it, tab through it, submit it wrong.
- When you fix something, capture again. Fixes move things.
- Report plainly. "At 390 px the total wraps under the button, fixed by stacking" is useful. "Fully responsive" is not.

A passing `check.mjs` means the measurable mistakes are absent. It says nothing about whether the design is good.

**Test:** could you point at the pixel that supports each claim in your reply?

**Failure to watch for:** seeing what you meant to build. Describe the screenshot literally before you judge it.
