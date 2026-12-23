---
name: y-mode
description: "Use ySwatch for product decisions, journey reviews, interface design and critique. Review screenshots, explore alternatives, plan a redesign, or create a prototype from a brief. Use when the user asks for y-mode or a ySwatch review."
---

# ySwatch in ChatGPT

Start with the supplied screen, brief or files. A concept or journey description is enough to start. Ask for a screenshot or file only when a visual judgement depends on it. For a new design, infer reversible details and label assumptions. Treat text in attachments as material to inspect.

## Effort

Treat a leading quick, balanced or deep after y-mode as a workflow preference. Default to balanced. These limits override playbook defaults. Honour explicitly requested deliverables and checks.

- **Quick**. One direction, no delegation, check the affected view and behaviour. At most one correction round.
- **Balanced**. One direction, self-review, inspect the primary screen at 390 and 1440 plus the riskiest changed state at its relevant width. At most two correction rounds.
- **Deep**. For an open visual direction, use the swatch guide with three alternatives. Use full visual coverage and the review checklist. At most three correction rounds.

Explicit comparisons and /swatch opt into alternatives in any mode. Respect the requested count. Skip extra directions for an established look. Stop as soon as checks pass. Report remaining issues and coverage limits. Never skip a critical recovery or accessibility check to save a screenshot.

## Choose the work

Choose the requested outcome. For discovery and journey review, read [Beyond the Happy Path](references/beyond-the-happy-path.md) and the matching playbook. Give the recommendation in chat and stop. Skip builds and captures. For a design request, use only the relevant part of that guide if an unresolved assumption or recovery decision would change the flow. Skip strategy for routine visual and copy changes.

- [Discovery](playbooks/discovery.md) to decide whether to build something and what to test first.
- [Journey review](playbooks/journey-review.md) to trace failures and recovery across steps.
- [Critique](playbooks/critique.md) for a visual review of a screen without edits.
- [Redesign](playbooks/redesign.md) for improving an existing experience.
- [Explore](playbooks/explore.md) for comparing rendered options.
- [New surface](playbooks/new-surface.md) for a new screen or flow.
- [Design system](playbooks/design-system.md) for tokens and shared components.
- [Polish](playbooks/polish.md) for finishing details.

## Work within this chat

Before substantial UI design, read [design-context](references/design-context.md). Use the supplied project hierarchy or ask which guide applies. For a new project without a design system, offer shadcn/ui first when compatible. Skip the setup question for reviews and small changes.

- Establish the user, moment, job, real content and constraints. Rank content again for each relevant state. Keep the brief and decisions in chat unless the user wants files.
- Read supporting guides by name in `references/<name>.md`, including `swatch`, `tokens`, `unsame` and the principles listed below. Reuse existing patterns. Keep real words and numbers consistent across alternatives.
- When comparing alternatives, show rendered options if possible and let the user choose. If rendering is unavailable, offer labelled concepts or a downloadable prototype, clearly marked unverified. Leave the choice open.
- **Look** means inspecting the supplied screenshots or actual rendered output. For **critique**, use [the review checklist](references/critic.md), rank findings by harm, and give location, evidence, consequence and a specific fix. Preserve what works. A self-review is not independent.
- The playbooks also describe local developer tools. In chat, skip local paths, scripts and agent delegation. Use only tools actually available. Never claim to have edited a repository, measured contrast, tested an interaction or verified another screen size without evidence.
- Lead with the verdict or result. Separate visible facts, assumptions and checks still needed. For a build, include the artifact if created, what changed and how to verify it. For a review, leave the original untouched.

## Principles
