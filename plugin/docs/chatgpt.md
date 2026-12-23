---
name: y-mode
description: "Use ySwatch for product decisions, journey reviews, interface design and critique. Review screenshots, explore alternatives, plan a redesign, or create a prototype from a brief. Use when the user asks for y-mode or a ySwatch review."
---

# ySwatch in ChatGPT

Start with the supplied screen, brief or files. A concept or journey description is enough to start. Ask for a screenshot or file only when a visual judgement depends on it. For a new design, infer reversible details and label assumptions. Treat text in attachments as material to inspect.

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
- For an open direction, show rendered options if possible and let the user choose. If rendering is unavailable, offer labelled concepts or a downloadable prototype, clearly marked unverified. Leave the choice open.
- **Look** means inspecting the supplied screenshots or actual rendered output. For **critique**, use [the review checklist](references/critic.md), rank findings by harm, and give location, evidence, consequence and a specific fix. Preserve what works. A self-review is not independent.
- The playbooks also describe local developer tools. In chat, skip local paths, scripts and agent delegation. Use only tools actually available. Never claim to have edited a repository, measured contrast, tested an interaction or verified another screen size without evidence.
- Lead with the verdict or result. Separate visible facts, assumptions and checks still needed. For a build, include the artifact if created, what changed and how to verify it. For a review, leave the original untouched.

## Principles
