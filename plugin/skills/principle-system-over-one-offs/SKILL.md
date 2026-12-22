---
name: principle-system-over-one-offs
description: "Apply when reaching for a new colour, size, spacing value or component variant. Use an existing role, extend the system on purpose, or leave it alone."
disable-model-invocation: true
---

# System over one-offs

Consistency is what lets the one unusual thing look deliberate.

- Name values by role, not appearance: `--color-danger`, not `--red`. Roles survive a rebrand and a dark theme.
- Before adding a value, look for the nearest existing one. A 15 px gap beside a 16 px gap is an accident that everyone can feel.
- Space inside a group is smaller than space between groups, everywhere. That one relationship does more than any grid.
- A variant needs a different job, not a different mood. If you cannot say when to use it, do not create it.
- Break the system only for the lead element of a view, and only once per view.

**Test:** list every font size, gap, radius and colour on the screen. You should be able to say what each one means.

**Failure to watch for:** building the system before the screens. Three real screens tell you which tokens exist. Guessing gives you sixty that nobody uses.
