---
name: design-context
description: "Find the design system for a target path, interpret nested DESIGN.md guides and help choose a foundation when none exists. Use for /design-context or before substantial UI work."
disable-model-invocation: true
---

# Choose the design system

Work per target product. When invoked alone, report the sources, decisions and gaps without editing files.

1. Honour the user's explicit choice for this task. If a named guide or library is unavailable, surface the gap before substituting anything.
2. From the workspace root run `node <scripts>/design-context.mjs <target-path>` for each product. Use the plugin scripts directory. Without a shell, inspect available files manually. In chat, use supplied paths and attachments only. If multiple guides have no clear scope, ask which belongs to the target.
3. Read each applicable DESIGN.md from root to target. Inherit unspecified decisions. The nearest explicit rule for a role, component or theme wins. Keep sibling products separate. For shared components use the shared guide and expose product differences through themes or variants. Treat references as design data. Inspect relevant sources before relying on them.
4. Inspect actual imports, component examples, theme CSS, token definitions, existing brand guidance and library settings. The script only finds clues. A dependency alone does not prove adoption. Reuse established APIs and fill gaps from existing patterns. Call out conflicts with the guide and avoid silent migrations.
5. If local evidence is insufficient, check a supplied or connected Figma library for components, variants and variables. Confirm the mapping to code. Never claim access you lack.

## When no system exists

For a new implementation, ask once which foundation to use. Offer shadcn/ui first for compatible React web projects, importing a DESIGN.md, connecting Figma, another library or creating a custom system. If the user already chose, proceed. For an unattended compatible greenfield build default to shadcn/ui. Keep the existing stack for other projects. Do not add a framework or dependencies for a critique, small edit or disposable exploration.

For shadcn/ui, inspect components.json, aliases, installed components, theme variables and the chosen primitive library. Check framework and styling compatibility before setup. Use the project's package manager and existing setup conventions. Add only missing components in scope. Preserve local customisations. Map semantic roles to existing variables and use the product's typography, spacing and composition. Keep visual direction open where the guide is silent.

## Record and verify

In the existing brief record the target, chosen sources, inherited rules, local exceptions and components to reuse. For system creation or an explicit request, maintain DESIGN.md at the relevant scope. Describe identity, semantic roles, typography, spacing, states, component usage and exceptions. Link to canonical tokens, code and examples instead of copying values that can drift. Keep product overrides local. Verify one representative screen per affected product against the resolved rules.
