# Design system

**You own the shared vocabulary. It succeeds when people reach for it without being told.**

1. Collect evidence. For an existing product, count every colour, font size, gap, radius, shadow and duration in the source, with how often each is used. For a new one, design three real screens first and extract from those.
2. Sort the values into three groups: roles in use, near-duplicates to merge, accidents to delete. Show the counts.
3. Run **tokens** to define the roles, light and dark together. Every token names a job.
4. List components by how often they are used and how much they vary. Build in that order. Stop when the next one appears on fewer than three screens.
5. For each component, write when to use it, when not to, its states, its limits on content, and its keyboard behaviour. Build all of its states.
6. Build one specimen page that shows every token and component with real content, in both themes. This is the page people will copy from, so design it.
7. Migrate one real screen completely. Whatever does not fit is a fault in the system. Fix it there.
8. Replace old values across the agreed scope and delete them in the same change.
9. Add a guard so that drift is caught by a machine: a lint rule if the project has a linter, or `check.mjs --tokens <file>`.
10. Run **look** on the specimen page and the migrated screen, then **critique** on the screen.

**Add to the reply:** counts before and after, the roles, what was merged or removed, the specimen page, the migrated screen before and after, and how drift is caught.
