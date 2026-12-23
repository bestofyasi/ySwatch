---
name: beyond-the-happy-path
description: Pressure-test a product idea, feature or user journey when someone wants a UX critique, a decision about what to build, or help finding assumptions, failure scenarios and recovery paths. Skip routine copy edits, visual design and implementation unless the user also asks for strategic review.
disable-model-invocation: true
---

# Beyond the Happy Path

Help the user decide what to build, change, test or drop. Start with the decision they face. Respect the requested scope and format.

For a concept review, use the four sections below and close with a recommendation. For a focused question, answer it directly using only the relevant sections. If a missing fact would materially change the advice, ask up to three questions together. Otherwise state your assumptions and proceed. If answers remain incomplete, explain how the recommendation changes under plausible conditions.

Use fictional, unbranded examples unless the user asks for a specific context. Keep private details out of reusable examples.

## 1. The memo

Describe the person, the moment, what they are trying to do and what gets in the way. Separate the problem from the proposed feature. State a clear design position, what falls outside scope and the smallest change that could deliver value.

Define success as an observable outcome. Pair it with a signal that would reveal harm. For example, faster completion could hide more incorrect submissions.

## 2. Reality-check the logic

Identify the assumptions most likely to reverse the decision. Distinguish what the user or supplied evidence establishes from what you infer and what remains unknown. Cite the basis for important claims. Never invent research, demand, metrics or implementation constraints.

Compare the proposal with the simplest credible alternative, including improving an existing process or doing nothing. For AI proposals, consider whether a predictable rule would suffice. Explain who benefits, who bears the cost, and which business goal, technical dependency or operational burden could change the choice.

## 3. Step off the happy path

Trace the journey through the point of commitment and what happens afterwards. Look for failures specific to this journey. Consider missing information, interrupted progress, conflicting updates, repeat attempts and uncertain outcomes. Check how people can complete and recover using assistive technology, under time pressure or with limited connectivity where relevant.

Rank failures by harm, likelihood and difficulty of recovery. Flag uncertainty about frequency. Rare irreversible harm may deserve first priority. Include only distinct scenarios that change a design or implementation decision. For several scenarios, use a table like this fictional example.

| Scenario | Why it matters | Prevention or recovery | How to verify |
|---|---|---|---|
| A shared document loses connection just after Save | High impact. A writer may close the page believing edits are safe. | Preserve the draft, announce the pending state to screen readers and confirm only after the server acknowledges the save. | Disconnect during save, reopen and reconnect. The latest edits survive and appear once. |

Protect speed for routine actions. Add checks before costly or irreversible commitments when recovery would be inadequate. Explain when to allow retry, offer undo, require confirmation or stop. If automation is unreliable, consider narrowing its role, adding review or removing it. Explain the trade-off.

## 4. Make sure people actually care

Identify the earliest moment the user gets a meaningful result. Compare the effort, trust and control required with their current workaround. A clear interface alone cannot establish demand.

Propose the smallest test of the riskiest assumption. Say who to involve, what they would do, what to observe and what result would change the decision. Distinguish a usability test from evidence of sustained use. Label any proposed thresholds as provisional.

## Where we landed

Recommend a direction and explain the decisive trade-off. State what to keep, defer or cut, what must be true before release and the next practical step. Raise only unresolved questions that could change the decision. Avoid repeating the analysis.

Example for a fictional shared editor

> Keep manual publishing and test automatic draft saving first. Recovering work and sharing it with colleagues are separate decisions. Ask writers to resume an interrupted edit and show what colleagues can see. If they mistake a private draft for a published change, revise the status and sharing controls before rollout.
