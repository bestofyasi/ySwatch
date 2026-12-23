---
name: look
description: "Capture a page at 390, 768 and 1440 px in light, dark and reduced motion, measure what can be measured, then open the images and describe what is there. Use for /look, before any claim that a screen is finished, or to collect evidence for a critique."
disable-model-invocation: true
---

# Look

`<scripts>` is `../../scripts` from this file. Run from the project folder, so that its own Playwright is found.

## Scoped review

For y-mode, run **Measure** first and fix confirmed issues before capturing. Use `capture.mjs <target> --mode balanced` for 390 and 1440 light first screens, or `--mode quick --widths 390` for a single affected view. Override width or theme as needed. Inspect below-fold changes directly or request a targeted full capture. Deep and standalone /look follow the full procedure below.

Reuse current captures across reviews. After edits, recheck affected states and dependent layouts only. Run keyboard, pointer and failure checks without capturing every step. Open only relevant evidence. Stop at the mode's correction limit and report unresolved findings.

## 1. Capture (full procedure)

```bash
node <scripts>/capture.mjs <url or html file> --out .yswatch/shots
```

Do the full set once, for the default state. For the other states, keep it light:

```bash
node <scripts>/capture.mjs "<url>?state=empty" "<url>?state=error" --widths 390,1440 --themes light --no-motion-shot
```

- If the design is light only, add `--themes light` everywhere.
- Layouts break between the standard sizes. Capture once just above and once just below each breakpoint in the CSS, such as `--widths 320,899,901,1200`.
- `-fold.png` is the first screen exactly as the user lands on it. It is the most important image of each state.
- `-part-1.png` onwards are readable slices of a tall phone page. Read these, because the full image is too small.
- Dark and reduced motion images are saved only when they differ from light.
- A full-page image shows sticky and fixed elements once, at their first position. A pinned bar in the middle of the page, or a sticky panel that ends early, is the camera's doing. Check it in the fold image or by scrolling before you fix it.
- `--do steps.mjs` runs your own steps first, to open a dialog or submit an empty form: `export default async (page) => { await page.getByRole("button", { name: "Pay" }).click(); }`

If the script exits with code 3, Playwright is missing. Use the host's browser tools: open the page, set each width, take a full-page screenshot, and emulate dark and reduced motion. Say in your reply which method you used. Offer to add Playwright, but do not install it unasked.

## 2. Measure

```bash
node <scripts>/check.mjs <url or html file> [each state...]
```

It checks contrast, horizontal overflow, colliding text, target size, visible focus, accessible names, zoom, and values that bypass the tokens. It reads tokens from `:root`. Add `--tokens <file>` when they are defined somewhere else, and `--do` to measure what opens on a click.

- **fail** gets fixed. If you believe one is wrong, open the page, confirm it, and say so in the reply.
- **warn** gets a decision: fix it or give the reason you left it.
- **note** is something only eyes can settle. Settle it.

## 3. Open the images

Start with the first screens. For each image, identify what is visible before you judge it. Then check:

- **First screen.** What does this user need right now, in this state? Is it here, and is the next action here too?
- **Composition.** What did you see first? Was it meant to lead?
- **Edges.** What nearly lines up? What touches, clips, overlaps or leaves a strange hole?
- **Words.** Bad breaks, single words on a last line, cut-off text, leftover placeholders.
- **Between sizes.** Does the wide layout use its width? Does the narrow one keep the lead first?
- **Dark.** Is it designed, or inverted? Shadows, images and greys usually give it away.
- **Bottom of the page.** It gets the least attention, and it shows.

## 4. Use it

Do the job once with only the keyboard, then once by pointer. Submit something wrong. Stills cannot show focus order, jumps or lag. A `--do` script can drive this and capture the result.

## 5. Fix and repeat

Fix, then capture again **into a new folder**, such as `--out .yswatch/shots/2`. Some hosts cache images by path and will show you the old one. Stop when a full round finds nothing you would change. After three rounds on the same problem, the layout is wrong, not the details. Go back to the ranking.

**Report:** the images that matter, what you found and fixed, what check reported, and what you could not check.
