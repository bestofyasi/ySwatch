# ySwatch

A design plugin for ChatGPT, Codex, Cursor and Claude Code. Explore directions, design the states that matter and review the result.

| Without ySwatch | With ySwatch |
| --- | --- |
| ![Declined card screen where a pinned bar cuts through the payment buttons](evals/runs/02/checkout/baseline/judged/index-state-error-390-light-fold.png) | ![Declined card screen that says no money was taken and keeps every way to pay in reach](evals/runs/02/checkout/yswatch/judged/index-state-error-390-light-fold.png) |

Same brief, same model: a ferry checkout, just after the card is declined.

## Install

**ChatGPT on the web**. [Download the ySwatch ZIP](https://github.com/bestofyasi/yswatch/raw/refs/heads/main/site/public/yswatch.zip). In **Plugins → Add ZIP file**, select the unopened ZIP. [Availability depends on your workspace](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt). Select ySwatch with `@`, attach a screenshot and ask for a review. The chat package includes all eight playbooks. For a product decision or journey review, a description is enough. Browser checks and repository edits require a coding environment.

**Codex**, in your terminal:

```sh
codex plugin marketplace add bestofyasi/yswatch &&
codex plugin add yswatch@yswatch-plugins
```

For a local checkout, replace `bestofyasi/yswatch` with the absolute path to this repository. Open a new Codex thread after installation.

**Claude Code**, in your terminal:

```sh
claude plugin marketplace add bestofyasi/yswatch &&
claude plugin install yswatch@yswatch-plugins
```

**Cursor**, in your terminal, then restart Cursor:

```sh
git clone https://github.com/bestofyasi/yswatch ~/yswatch &&
mkdir -p ~/.cursor/plugins/local &&
ln -s ~/yswatch/plugin ~/.cursor/plugins/local/yswatch
```

The capture and check scripts need [Playwright](https://playwright.dev) and a browser. They use your installed Chrome if Playwright has none of its own.

## First task

Say what you need, the way you'd say it:

```
/y-mode people can't find billing. fix the settings page
```

The example above is for Cursor. In Claude Code, use `/yswatch:y-mode`. In Codex, use `$yswatch:y-mode`. In ChatGPT, select `@yswatch` and try “Use y-mode to review this settings screenshot. Why might someone miss billing?”

It picks one of eight playbooks:

| You say | Playbook | You get |
| --- | --- | --- |
| should we remind people who leave a booking unfinished? | `discovery` | A recommendation, the assumption behind it and the smallest useful test |
| review checkout from Pay to ticket delivery. what if the connection drops? | `journey-review` | The risks in order of harm, how to recover and what to verify |
| design the stock desk for a blood bank. the brief is in brief.md | `new-surface` | A brief, a direction, then the screen in every state |
| people can't find billing. fix the settings page | `redesign` | Before and after, and what people will have to relearn |
| should the queue be a list or a board? show me both | `explore` | Both, with the same content, and which one to build |
| what's wrong with this checkout? don't change anything | `critique` | A verdict and findings in order of harm. No edits |
| we have 41 greys. sort it out | `design-system` | A count, the few roles that replace them, one screen moved over |
| it's nearly right. finish it | `polish` | One pass each for space, type, colour, states, words, motion and edges |

### Beyond the Happy Path

For product decisions and journey reviews, y-mode uses [Beyond the Happy Path](plugin/skills/beyond-the-happy-path/SKILL.md) from [ySkills](https://github.com/bestofyasi/ySkills). You can start with an idea. A journey review separates what the evidence shows from what still needs testing. Neither playbook edits your project.

For example, a declined card and a lost response after payment call for different advice. After a confirmed decline, offer another way to pay. If the outcome is unknown, help the person find out whether the booking exists before asking them to retry.

### Choosing a design system

Your explicit choice comes first. For work in `products/booking/`, ySwatch reads the workspace `DESIGN.md` followed by `products/booking/DESIGN.md`. Booking can override typography while retaining shared colour roles. A sibling loyalty guide stays out of scope.

ySwatch checks existing code and tokens, then available Figma guidance. Without an established system, it asks what to use. [shadcn/ui](https://ui.shadcn.com/docs/skills) is the default for compatible new React web projects. The product guide controls the visual direction. In ChatGPT, supply the relevant guides and their paths.

## Use one piece

In Codex, Cursor and Claude Code, you can also use individual skills.

| Skill | What it does |
| --- | --- |
| `design-context` | Identify the design system for each target and explain what to reuse |
| `beyond-the-happy-path` | Pressure-test a product idea, assumption or recovery path before building |
| `swatch` | Renders different directions from your real content, so you can pick one |
| `look` | Captures the page at several sizes and states, and checks what can be measured |
| `critique` | Gives the pictures to a critic who never hears the builder's reasons |
| `unsame` | Finds the habits that make generated pages look alike |
| `tokens` | Turns scattered values into a small set of named ones |

Ten one-rule principles sit underneath, in `plugin/skills/principle-*`.

## Does it work?

In the last run, three AI judges compared screens made with and without ySwatch on three briefs, without knowing which was which. All nine votes went to ySwatch. The first version won only two of the three briefs, and lost the ferry checkout 3 to 0. The plugin was changed because of that.

Read that with care:

- The judges were AI agents on the same model as the builders.
- The plugin was tuned on the same three briefs it was tested on.
- These results predate discovery and journey review. The original evaluation covers rendered screens only.

Every brief, screen and verdict is in [`evals/`](evals/README.md).

## In this repository

The source for Beyond the Happy Path lives in ySkills. Run `python3 scripts/sync-yskill.py /path/to/ySkills` to import the local archive, update its checksums and rebuild the ChatGPT ZIP. Edit the original in ySkills. The plugin includes its own copy for offline use.

Run `python3 scripts/package-chatgpt.py` after changing shared guides or the ChatGPT instructions. The site serves the generated archive from `site/public/yswatch.zip`.

```
plugin/   the plugin
site/     the showcase page
evals/    briefs, runs and verdicts
```

```sh
pnpm install
pnpm validate      # manifests, links, imported skill and ChatGPT ZIP (uses Python 3)
pnpm test          # capture and check, against good and bad pages
cd site && pnpm install && pnpm dev
```

The public address is set in `site/src/config.js`.

MIT licence.
