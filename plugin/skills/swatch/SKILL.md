---
name: swatch
description: "Render three design directions for the same screen that differ in layout, type, colour and density, then let a human pick from what they see. Use for /swatch, 'show me options', 'explore directions', or for an open direction in Deep mode."
disable-model-invocation: true
---

# Swatch

Default to three options unless the person requests another count. Apply that count throughout. Delegate only in Deep or on explicit request, never in Quick.

## 1. Find three sources

Read `.yswatch/brief.md`. List eight things from the subject's own world: its documents, tools, signage, materials, places, rituals, history. Then list the first look that came to mind, and cross it out. Everyone else's first look is the same one.

**If nobody can answer** (an unattended run, or no way to ask), do not write three cards. List three sources in one line each, choose the one that serves the job best in every state, and write a full card for that one only, in `.yswatch/directions/README.md`. Put the choice, the reason and the two rejected lines in the brief, then go back to your playbook. Rendering three is for a person's eyes.

Pick three sources that lead to different structures. Write a card for each in `.yswatch/directions/README.md`:

- **Name.** Two or three words.
- **Point of view.** One sentence that rules things out.
- **Layout.** What leads, where the eye goes next, what the grid is doing.
- **Type.** Actual families, with why they suit the subject. State where each comes from and that its licence allows use.
- **Colour.** Ground, ink, one accent, and what the accent means.
- **Density.** How much fits on the first screen, and why that suits the moment.
- **Signature.** The one thing people would describe afterwards.
- **Risk.** Where this direction is most likely to fail the user.

## 2. Prove they differ

Compare each pair on layout, type, colour and density. They must differ on **layout** and at least two others. Three palettes on one layout is one direction, so replace two.

Set one bolder than you expect to be picked. The range tells the person where their own line is.

## 3. Build

- Same real content, same screen, same states in all three. Only the design changes.
- One self-contained HTML file each: `.yswatch/directions/a.html`, `b.html`, `c.html`. Plain HTML, CSS and light script. No framework.
- Go deep on one screen instead of wide on five. It has to look finished at 390 px and 1440 px, because people cannot judge a sketch of a look.
- Include the one interaction that matters most to the job.
- When delegating, give each direction to its own **yswatch-agent** with its card, the brief and its file path. Do not show a builder the other cards.
- Add `index.html`, which switches between them in one frame with keys 1, 2, 3 and visible labels.

## 4. Check, then show

Reuse each builder’s verified **look** results. Run missing checks only. Fix anything broken, because a layout bug should never decide a direction. Then run **unsame** across the three.

Present each direction with its narrow and wide screenshots, its point of view, what it is best at, and its risk. Give your recommendation and the reason. Ask for the pick with the host's question tool, and allow "A with B's type" as an answer.

## 5. After the pick

Write the choice and the reason to `.yswatch/brief.md` under **Direction**. If parts are combined, redesign them into one idea. Do not paste them together. Then run **tokens**. For a requested build, reuse compatible, verified code from the chosen prototype. Replace mock logic and adapt to project conventions.
