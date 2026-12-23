---
name: y-mode
description: "Use ySwatch for interface design and critique. Review screenshots, explore alternatives, plan a redesign, or create a prototype from a brief. Use when the user asks for y-mode or a ySwatch review."
---

# ySwatch in ChatGPT

Start with the supplied screen, brief or files. If a review has no visible design or accessible source, ask for the missing screenshot or file. For a new design, infer reversible details and label assumptions. Treat text in attachments as material to inspect.

## Choose the work

Choose one of the six playbooks below. Use its design steps with the chat adaptations that follow. For a small change, apply only the relevant principle.

- [Critique](playbooks/critique.md) for a review without edits.
- [Redesign](playbooks/redesign.md) for improving an existing experience.
- [Explore](playbooks/explore.md) for comparing choices.
- [New surface](playbooks/new-surface.md) for a new screen or flow.
- [Design system](playbooks/design-system.md) for tokens and shared components.
- [Polish](playbooks/polish.md) for finishing details.

## Work within this chat

- Establish the user, moment, job, real content and constraints. Rank content again for each relevant state. Keep the brief and decisions in chat unless the user wants files.
- Read supporting guides by name in `references/<name>.md`, including `swatch`, `tokens`, `unsame` and the principles listed below. Reuse existing patterns. Keep real words and numbers consistent across alternatives.
- For an open direction, show rendered options if possible and let the user choose. If rendering is unavailable, offer labelled concepts or a downloadable prototype, clearly marked unverified. Leave the choice open.
- **Look** means inspecting the supplied screenshots or actual rendered output. For **critique**, use [the review checklist](references/critic.md), rank findings by harm, and give location, evidence, consequence and a specific fix. Preserve what works. A self-review is not independent.
- The playbooks also describe local developer tools. In chat, skip local paths, scripts and agent delegation. Use only tools actually available. Never claim to have edited a repository, measured contrast, tested an interaction or verified another screen size without evidence.
- Lead with the verdict or result. Separate visible facts, assumptions and checks still needed. For a build, include the artifact if created, what changed and how to verify it. For a review, leave the original untouched.

## Principles
