---
name: y-mode
description: "Use /y-mode to decide whether to build a feature, review a journey for failure and recovery, critique a screen, or design, redesign and polish an interface."
disable-model-invocation: true
---

# ySwatch mode

Other skills live at `../<name>/SKILL.md` from this file. Scripts live at `../../scripts/`. In Claude Code, read `../../docs/claude-code.md` once first.

## Effort

Treat a leading quick, balanced or deep after y-mode as a workflow preference. Default to balanced. These limits override playbook defaults. Honour explicitly requested deliverables and checks.

- **Quick**. One direction, no delegation, check the affected view and behaviour. At most one correction round.
- **Balanced**. One direction, self-review, inspect the primary screen at 390 and 1440 plus the riskiest changed state at its relevant width. At most two correction rounds.
- **Deep**. For an open visual direction, run **swatch** with three alternatives. Use full visual coverage and independent critique when available. At most three correction rounds.

Explicit comparisons and /swatch opt into alternatives in any mode. Respect the requested count. Skip extra directions for an established look. Stop as soon as checks pass. Report remaining issues and coverage limits. Never skip a critical recovery or accessibility check to save a screenshot.

## Start here

First check scope. For a small edit, use the relevant principle, make the edit, check it once and stop. Skip the playbooks and brief.

Otherwise choose the requested outcome **before** writing files or asking for a screen. Read the matching playbook and follow its steps.

- For a product decision or journey review, read [Beyond the Happy Path](../beyond-the-happy-path/SKILL.md) and use the relevant sections. Follow the playbook's response format and stop. A concept needs no screenshot, project brief, build or capture.
- For a screen review, follow the critique playbook directly. Skip strategy for visual reviews, copy edits and polish unless explicitly requested.
- For an explicit build or redesign, keep the requested deliverable. If an unresolved product assumption or failure at commitment could change the flow, consult **beyond-the-happy-path** only for that question. Carry the decision, recovery behaviour and how to verify it into the brief. Skip a separate strategy report.

## For design work

Run [design-context](../design-context/SKILL.md) before choosing a foundation or visual direction. Resolve the target product first. For multiple products, keep a separate section in the brief for each and pass only the relevant rules to each builder. For a small edit, follow the local guide and component conventions without a setup interview.

1. Read what exists: the screen, its tokens, its components, the product's real words. Never design over something you have not opened.
2. Write the brief to `.yswatch/brief.md` in the project. Keep it to one page.
   - **User and moment.** Who opens this, where, and what just happened to them.
   - **Job.** The one thing they came to do, as a verb.
   - **Content.** The real items, words and numbers, including the longest and the emptiest.
   - **Constraints.** Stack, brand, existing tokens, devices, deadline.
   - **Ranking.** The content in order of how much it serves the job. This is the layout's argument.
   - **Point of view.** One sentence that a competitor's screen could not also claim.
3. If a brief line is missing, infer it, mark it `assumed`, and continue. Ask only when a wrong guess would waste the whole build.

## For implementation and visual exploration

- **Direction is a human choice.** Follow the brief for a single direction. For alternatives, let the person pick from renders.
- **Tokens before components.** Name colour, type, space, radius and motion roles with **tokens** before the first component. Reuse the project's tokens when they exist.
- **No filler.** No lorem ipsum, invented testimonials, made-up metrics, or stock names. A fact the screen cannot work without gets a visible `[needs: ...]` mark. Any other gap goes in your reply.
- **Every state that can occur.** Work out which ones can, then design each as its own screen. The state changes what the user needs first, so it changes what leads. Never drop a message into the happy layout.
- **The action is in reach.** On a phone, the lead and the main action are both visible on the first screen (390 x 664), in the default state and after a failure. On a finished state, the proof takes the place of the action.
- **Run unsame** on your own work before anyone else sees it.
- **Look, then speak.** Run **look** and open the screenshots yourself. Never write "done", "polished" or "responsive" about something you have not seen rendered at 390 px and 1440 px.
- **Review.** Self-review by default. Use independent critique for Deep or an explicit request when delegation is available and permitted.

## Principles

Read only the files that affect this task, once. Reuse the scoped brief and design decisions until the target, rules or source files change. In your reply, name only the principles that changed a decision, and say which decision.

- **principle-job-before-pixels.** Starting anything, or arguing about layout. Settle what the user came to do first.
- **principle-one-thing-leads.** Composing a view. Exactly one element wins the first glance.
- **principle-commit-to-a-point-of-view.** Choosing a look. Take a position and carry it through every detail.
- **principle-real-content-first.** Before layout. Design from the actual words and data, at their worst lengths.
- **principle-subtract-until-it-breaks.** A view feels busy, or you are about to add. Remove until meaning is lost, then put one thing back.
- **principle-system-over-one-offs.** Reaching for a new value or variant. Use or extend a role instead.
- **principle-design-every-state.** Anything that loads, fails, fills up or responds to input.
- **principle-motion-explains.** Adding or reviewing animation. Motion shows cause, origin or change, or it goes.
- **principle-access-is-craft.** Always. Contrast, keyboard, focus, targets and semantics are part of the drawing.
- **principle-look-before-you-say-done.** Before any claim about the result.

## Playbooks

Pick one. If two fit, take the one whose output the person asked for.

| Playbook | Use it for |
| --- | --- |
| [discovery](./playbooks/discovery.md) | Decide whether a feature solves the problem and what to test first. |
| [journey-review](./playbooks/journey-review.md) | Find where a flow could fail across steps, including commitment and recovery. |
| [new-surface](./playbooks/new-surface.md) | A screen, page or flow that does not exist yet. |
| [redesign](./playbooks/redesign.md) | A screen that exists and is not good enough. |
| [explore](./playbooks/explore.md) | Compare rendered design or interaction options side by side. |
| [critique](./playbooks/critique.md) | A judgement on a screen, with no changes made. |
| [design-system](./playbooks/design-system.md) | Tokens and components, extracted or created. |
| [polish](./playbooks/polish.md) | A good screen that needs its last ten percent. |

## Autonomy

- **Proceed** on anything reversible: files in the project, throwaway directions, local servers, captures, refactors of markup and styles in scope.
- **Pause** for the direction pick, for changes to a brand's logo or core colours, and for deploys, publishing and pushes.
- **Disagree out loud.** If the request would hurt the user's job, say so in one sentence with the reason and offer the better move. Then do what they decide.
- **Hold scope.** Fix what the brief covers. List other problems you noticed in one line each.

## Subagents

Only in Deep or on explicit request, never in Quick, and only when permitted by the host, use **yswatch-agent** for independent directions and **yswatch-critic** to judge. Pass the mode and reuse returned evidence. A builder's kickoff starts with the absolute path of this file and of `.yswatch/brief.md`, and gives it a folder of its own. The critic gets only the packet that **critique** describes, never this file or the brief. Leave the model unset so they run on the parent's model, unless the person names one. You review every result yourself. If those agent types are not registered, start a general agent and tell it to follow `../../agents/yswatch-agent.md` or `../../agents/yswatch-critic.md`. If you cannot start any, do the steps in sequence, and say in the reply that the critique was your own and not independent.

## Reply

Use this format for design work unless the playbook gives its own reply format.

Lead with what the user of the interface can now do or see. Then:

1. Link only the screenshots needed to support the result.
2. The two or three decisions that shaped it, and what each one cost.
3. What `check.mjs` reported, including anything you left and why.
4. What needs a human: missing content, open choices.

Write plainly. No praise for your own work, and no adjective a screenshot does not prove.
