---
name: tokens
description: "Define the colour, type, space, radius and motion roles for a project as CSS variables, in light and dark, with contrast checked. Use for /tokens, when starting a new surface, or when a codebase has too many near-identical values."
disable-model-invocation: true
---

# Tokens

A token is a decision with a name. Write few, and name them by job.

## 1. Look for what exists

Search for custom properties, a Tailwind theme, a tokens file, or component library settings. Extend what you find, in its own format and naming. Create a new file only when there is nothing. For a single-file page, put the tokens in a `:root` block at the top of its styles.

For an existing product, count the raw values first. Use **design-context** to check applicable DESIGN.md rules and existing components. Frequency reveals drift but does not override an explicit design decision.

## 2. Define roles

Start from this set and delete what the screen does not use. Add a role only when two places need it.

```css
:root {
  color-scheme: light dark;

  /* Colour: what it is for, never what it looks like */
  --color-ground: ;        /* the page */
  --color-surface: ;       /* something lifted off the page */
  --color-ink: ;           /* main text */
  --color-ink-quiet: ;     /* supporting text, still 4.5:1 on ground and surface */
  --color-line: ;          /* separators */
  --color-edge: ;          /* control borders, 3:1 on ground */
  --color-action: ;        /* the one accent: things you can do */
  --color-on-action: ;     /* text on action */
  --color-focus: ;         /* focus ring, 3:1 on every ground */
  --color-danger: ;
  --color-success: ;
  /* Charts and meters need their own roles, named for the data:
     --color-data-stock, --color-data-expiring, --color-data-under */

  /* Type: roles with size, line height and family */
  --font-text: ;
  --font-display: ;
  --text-lead: ;           /* the one thing that leads */
  --text-heading: ;
  --text-body: 1rem;
  --text-small: ;          /* never below 0.75rem */

  /* Space: inside a group, between groups, between sections */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 40px;
  --space-7: 64px;

  --radius-control: ;
  --radius-surface: ;

  --time-quick: 140ms;     /* press, hover, toggle */
  --time-move: 260ms;      /* something changes place */
  --ease-arrive: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

## 3. Choose values from the direction

- **Colour.** Work in `oklch` so that steps look even. Pull greys slightly toward the palette's temperature. Give the accent one meaning and keep it for that. Danger must not be confused with the accent.
- **Dark is its own drawing.** Lower the accent's chroma, raise its lightness, show elevation with lighter surfaces instead of shadows, and avoid pure black behind text. If the product has no reason for dark, leave it out and set `color-scheme: light`.
- **Type.** Pick steps far enough apart to be told apart. Between 1.2 and 1.35 for tools, wider for pages. Load two families at most, with a fallback of similar width. Self-host `woff2` in a product. A hosted font service is fine for a prototype or when the task allows it.
- **Space.** The jump between steps should be visible. If you cannot tell two steps apart on screen, delete one.
- **Radius.** An inner radius equals the outer radius minus the gap between them.

## 4. Check pairs

List every text and ground pair that will occur, in both themes, and check each before building. `check.mjs` measures text pairs on the real page, so run it on the first rough build. It does not measure control edges, focus rings or chart fills. Those need 3:1, so work them out here. Fix the value here, never in a component.

## 5. Hold the line

Components use roles only. Run `check.mjs --tokens <file>` to find raw colours and off-scale spacing. When something needs a value that is not here, either the design is drifting or a role is missing. Decide which.

**Report:** the file, the roles, the pairs with their ratios, and what you merged or removed.
