# Polish

**You own the last ten percent. The idea is settled, so do not reopen it.**

1. Run **look** at all sizes and themes. Open each image at full size.
2. If the hierarchy or the idea is wrong, stop and say so. Polish on a wrong layout is wasted. Offer **redesign**.
3. Make one pass per layer, in this order, capturing between passes.
   - **Space.** Gaps inside a group are smaller than gaps between groups. Edges line up. Optical centre beats measured centre for icons and capitals.
   - **Type.** Few sizes, clear steps. Line length 45 to 75 characters for reading. Tighter tracking on large text. Tabular figures in columns. No single word alone on a heading's last line.
   - **Colour.** One accent with one meaning. Greys share the palette's temperature. Contrast holds in both themes.
   - **States.** Hover, focus, active, busy, empty, error. Give the weakest one the most attention.
   - **Words.** Buttons name the outcome. Errors say what to do next. Capitalisation and punctuation follow one rule.
   - **Motion.** Remove what explains nothing. Match durations across similar moves. Check reduced motion.
   - **Edges.** 320 px wide, 200% zoom, the longest string, a slow image, the sticky element over content.
4. Fix causes in tokens or shared components, so that the fix reaches every screen.
5. Run **unsame** for leftovers, then `check.mjs`.
6. Compare before and after side by side. Revert any change you cannot justify by looking.

**Add to the reply:** before and after, the changes grouped by layer, and any fix that reaches other screens. Keep the list short. If a change needs explaining to be noticed, leave it out.
