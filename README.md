# ySwatch

A design plugin for ChatGPT, Codex, Cursor and Claude Code. Explore directions, design the states that matter and review the result.

| Without ySwatch | With ySwatch |
| --- | --- |
| ![Declined card screen where a pinned bar cuts through the payment buttons](evals/runs/02/checkout/baseline/judged/index-state-error-390-light-fold.png) | ![Declined card screen that says no money was taken and keeps every way to pay in reach](evals/runs/02/checkout/yswatch/judged/index-state-error-390-light-fold.png) |

Same brief, same model: a ferry checkout, just after the card is declined.

## Install

**ChatGPT on the web**. [Download the ySwatch ZIP](https://github.com/bestofyasi/yswatch/raw/refs/heads/main/site/public/yswatch.zip). In **Plugins → Add ZIP file**, select the unopened ZIP. [Availability depends on your workspace](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt). Select ySwatch with `@`, attach a screenshot and ask for a review. The chat package includes the six playbooks and design principles. Browser checks and repository edits require a coding environment.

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

It picks one of six playbooks:

| You say | Playbook | You get |
| --- | --- | --- |
| design the stock desk for a blood bank. the brief is in brief.md | `new-surface` | A brief, a direction, then the screen in every state |
| people can't find billing. fix the settings page | `redesign` | Before and after, and what people will have to relearn |
| should the queue be a list or a board? show me both | `explore` | Both, with the same content, and which one to build |
| what's wrong with this checkout? don't change anything | `critique` | A verdict and findings in order of harm. No edits |
| we have 41 greys. sort it out | `design-system` | A count, the few roles that replace them, one screen moved over |
| it's nearly right. finish it | `polish` | One pass each for space, type, colour, states, words, motion and edges |

## Use one piece

In Codex, Cursor and Claude Code, you can also use individual skills.

| Skill | What it does |
| --- | --- |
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
- Some wording changed after the last run and has not been tested again.

Every brief, screen and verdict is in [`evals/`](evals/README.md).

## In this repository

Run `python3 scripts/package-chatgpt.py` after changing shared guides or the ChatGPT instructions. The site serves the generated archive from `site/public/yswatch.zip`.

```
plugin/   the plugin
site/     the showcase page
evals/    briefs, runs and verdicts
```

```sh
pnpm install
pnpm validate      # manifests, links and skill names
pnpm test          # capture and check, against good and bad pages
cd site && pnpm install && pnpm dev
```

`pnpm self` in `site/` rebuilds the page together with the picture it shows of itself. The public address is set in `site/src/config.js`.

MIT licence.
